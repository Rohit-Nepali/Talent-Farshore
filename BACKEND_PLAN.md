# Backend plan (NestJS service, step by step)

Backend for the Farshore site. The repo layout is one client (`redesign_full/`,
unchanged) and one server (`server/`, NestJS). **Phase 1 and phase 2 are in
`server/`**: env validation, Prisma schema + initial migration with indexes,
helmet, request ids, RFC 7807 error filter, health checks, throttler, dev
mailer, booking availability, `POST /bookings`, `POST /applications`
(transaction + slot constraint + outbox + idempotency + honeypot) and the
outbox poller sending Mailpit mail/ICS. The phase 3 admin API is built except
the retention job, and the admin UI is at `/admin` in `redesign_full`. The public
forms are not connected yet; `/book` and `/for-specialists` still use the
`mailto:` in `src/hooks/useMailForm.ts`. Marketing pages, talent profiles and all copy stay
static in `redesign_full/src/content`.

Start with the core: database, API, validation, auth, and security
configuration. Add caching, queues, WebSockets, replication and sharding only
when a trigger in section 8 is actually hit. Development mail uses Nodemailer
to local Mailpit; production mail and infrastructure are discussed later and
deliberately not configured.

## 1. Shape

```
Visitor browser
   │  https://farshoretalent.com (Next.js static pages, /api/* rewritten)
   ▼
NestJS API (single replica at first) ──▶ PostgreSQL (Prisma)
   │                                        ▲
   └─ outbox row in same transaction ───────┘
        │
        ▼ every ~15s (in-process scheduler at first, separate worker later)
   send email → mark outbox row sent
```

- One process at first: HTTP API plus a small scheduler that processes
  pending `OutboxEvent` rows (claim with `FOR UPDATE SKIP LOCKED`). No Redis,
  no message broker until the volume or multi-replica need is real.
- Frontend reaches the API only through `next.config.ts` rewrites:
  `/api/:path*` → `${API_ORIGIN}/api/:path*` (server env, never public). Same
  origin means no CORS and cookies just work.
- Backend owns submissions, admin auth and notifications. It never serves
  marketing copy, profiles, cases or FAQs.

## 2. Stack and layout

NestJS 11, Node 22 LTS, TypeScript strict, Prisma 6, PostgreSQL 16.
`class-validator` + `class-transformer` with a global `ValidationPipe`;
`@nestjs/config` with env validation (fail fast at boot); `helmet`;
`argon2`; `nodemailer` for **development only** (local Mailpit SMTP; production
transport/provider to be decided later and throws until configured);
`@nestjs/terminus` health checks; `@nestjs/swagger` behind admin auth (off in
production, not installed yet). `@nestjs/throttler` for basic limits while
there is one replica. Tests use Vitest (`node:test`-style unit tests are fine
too).

```
server/
  prisma/schema.prisma, prisma/migrations/
  src/
    main.ts                  # helmet, prefix api/v1, ValidationPipe, shutdown hooks
    app.module.ts            # config, throttler, prisma, health, notifications
    config/env.ts            # env validation + typed values
    prisma/                  # PrismaService/Module (global)
    common/                  # requestId middleware, problem+json filter
    health/                  # /health/live, /health/ready (outside /api/v1)
    notifications/           # MailService (nodemailer → Mailpit, dev only)
    booking/                 # phase 2: public + admin controllers, services, DTOs, slot-policy
    applications/            # phase 2: public + admin controllers, services, DTOs
    admin/                   # phase 3: auth, sessions, users, roles, overview
    audit/                   # phase 3: AuditService, audit log controller
    authorization/           # phase 3: decorators, permissions, policies
  test/                      # Vitest unit tests (+ integration later)
  .env.example, README.md
```

No imports between `redesign_full/src` and `server/src`; the contract is HTTP
(OpenAPI), mirrored by a small typed client in the frontend.

## 3. Data model (phase 1)

Prisma migrations only (`prisma migrate deploy`; never `db push` on shared
databases). UUIDv7 ids, `timestamptz`, enums for status. Tables:

- `BookingRequest` — name, email, company, teamSize, need, startPref,
  slotStart (null = flexible), timeZone, status (`NEW`/`HANDLED`/`CANCELLED`),
  timestamps. IPs are not stored.
  Indexes: `(status, createdAt desc)`, `(createdAt desc)`, `(email)`.
- `BookingSlot` — `slotStart` unique, `bookingId` unique FK. The unique
  constraint is what prevents double-booking: in one transaction insert slot
  hold (P2002 → 409 "that time was just taken") + request + outbox row.
  Cancelling deletes the hold row.
- `OutboxEvent` — `type`, `payload jsonb`, `status`, `attempts`,
  `availableAt`, `lastError`, timestamps. Index `(status, availableAt)`.
- `IdempotencyKey` — key + route unique, request hash, stored response,
  expires 24h. Replay returns the stored response; same key with different
  body → 422.
- `SpecialistApplication` — name, email, role, profileUrl, status
  (`NEW`/`HANDLED`), timestamps; same indexes as bookings.
- `AdminUser` (email unique, argon2id hash, disabledAt) and `AdminSession`
  (hashed token unique, userId, expiresAt, lastSeenAt, userAgent).
- `Role`, `Permission`, `RolePermission`, `UserRole`: roles are edited through
  the admin API; permissions mirror `server/src/authorization/permissions.ts` and
  change only with code plus a migration.

Slot constants (call length, step, notice, horizon, closed dates) stay in
`src/content/booking.ts`; `server` keeps `booking/slot-policy.ts` with the
same values and a test asserts both lists match. Add
`GET /api/v1/booking/config` if the frontend ever needs the backend's copy.

Indexing rule: every admin list/filter query has a matching composite index
(`status, createdAt desc`), lookups use unique keys, and each new column/query
ships with an index in `schema.prisma` + a migration. `IdempotencyKey` and
`OutboxEvent` also carry expiry/status indexes for cleanup and polling.

Deferred: partitioning, read replicas and sharding (triggers in section 8).

## 4. API (phase 1–2)

Prefix `/api/v1`. Errors are RFC 7807 `application/problem+json` (`type`,
`title`, `status`, `code`, `detail`, `fieldErrors?`, `requestId`) from one
global filter. Cursor pagination on admin lists.

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/v1/booking/availability?from&to` | public, limited | Server-authoritative taken/free slot starts |
| POST | `/api/v1/bookings` | public, limited, `Idempotency-Key` | 201 `{id}`; 409 slot taken; 422 validation |
| POST | `/api/v1/applications` | public, limited, `Idempotency-Key` | 201 `{id}`; 422 validation |
| POST | `/api/v1/admin/auth/login` / `logout` | public / admin | Sets/revokes session cookie |
| GET | `/api/v1/admin/auth/me`, `/admin/overview` | admin session | Current user; inbox counts |
| GET | `/api/v1/admin/bookings`, `/applications` (and `/:id`) | `*.read` | Inbox list (cursor + status filter), detail |
| PATCH | `/api/v1/admin/bookings/:id`, `/applications/:id` | `*.update` | `HANDLED` |
| POST | `/api/v1/admin/bookings/:id/cancel` | `bookings.cancel` | Cancels and frees the slot |
| GET/POST/PATCH | `/api/v1/admin/users` | `users.*` | Accounts, roles, disable, password reset |
| GET/POST/PATCH/DELETE | `/api/v1/admin/roles` | `roles.read` / `roles.manage` | Custom roles; built-in roles are read-only |
| GET | `/api/v1/admin/audit-logs` | `audit.read` | Audit log |
| GET | `/health/live`, `/health/ready` | none | Liveness; readiness checks DB |

Deferred: WebSockets (admin polls first), inbound webhooks, outbound CRM
webhooks, calendar API sync, OpenAPI-generated client.

## 5. Security baseline (do in phase 1, before any public traffic)

- **Secrets/config**: all secrets from env validated at boot, never in the
  repo or client bundle; `.env` only local; least-privilege DB roles (runtime
  role DML only, migration role DDL).
- **Transport / network**: HTTPS at the proxy, HSTS, secure cookies; Postgres
  on the private network reachable only from the API security group; no
  public DB/admin hostnames.
- **Input**: global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`),
  length caps on every field, URL restricted to http(s), control chars
  stripped; Prisma parameterized queries only (`$queryRaw` via `Prisma.sql`
  if ever needed); React escapes output; do not build HTML from user input.
- **Headers**: `helmet`, no `X-Powered-By`, no stack traces in responses,
  body size limit, trust exactly the configured proxy hops so
  `X-Forwarded-For` cannot be spoofed. Swagger off in production.
- **Admin auth**: argon2id password hash, opaque session token stored hashed
  in an HttpOnly + Secure + SameSite=Strict cookie, rotated on login, idle and
  absolute expiry, revocable; failed logins throttled. No public-user auth.
- **Admin authorization**: deny by default, explicit `@Public()`,
  `@AuthenticatedOnly()` or `@RequirePermissions()`;
  CSRF = SameSite=Strict + `Origin` check + double-submit token on mutations.
  Every admin mutation writes an `AuditLog` row (phase 2).
- **Rate limits**: per-IP + route on public POSTs and login (e.g. bookings and
  applications 5 per 10 min, login 5 per min with backoff), availability 60
  per min; 429 + `Retry-After`. With one replica, `@nestjs/throttler`
  in-memory is acceptable plus edge/proxy limits; move to a shared store when
  replicas > 1. Add a honeypot field (and Turnstile server-side only if spam
  appears).
- **Privacy**: collect only the fields the forms ask for; do not store
  IPs; logs carry ids/requestId only, never names, emails, message bodies or
  IPs; error reporting scrubs PII. A retention job deletes/anonymises
  submissions older than 24 months (configurable) once phase 2 ships.

## 6. Resilience baseline (keep small, phase 1)

- **Health**: `/health/live` (process) and `/health/ready` (DB ping, migrations
  applied); graceful shutdown closes HTTP and Prisma cleanly.
- **Timeouts**: HTTP server timeout, Prisma connect/statement timeouts, mail
  client timeout (~10 s) via `AbortSignal`; queue/outbox rows never block a
  request.
- **No lost submissions**: request + slot hold + outbox row in one DB
  transaction. Mail failure never rolls back the booking; the outbox retries
  with exponential backoff (e.g. max 5 attempts), then stays `FAILED` with
  `lastError` for inspection. Process pending outbox rows on a short interval
  (claim with `SKIP LOCKED`).
- **Retries and idempotency**: client retries only network/5xx on POSTs and
  reuses the same `Idempotency-Key` (exponential backoff + jitter); never
  retries 4xx. Webhook/worker consumers idempotent (mark outbox row, unique
  keys) so at-least-once never double-sends.
- **Rate limiting / abuse** per section 5; validation errors never retried.
- **Logs**: structured JSON with `requestId`, route, status, duration, error
  code — no PII. Minimal metrics/alerts at first: 5xx rate, readiness
  failures, outbox `FAILED` > 0.
- **Backups**: managed automatic backups + a documented restore test before
  launch.

Deferred to section 8: circuit breaker, Redis/BullMQ, replicas, failure
drills, load tests, tracing, sharding.

## 7. Phases

1. **Foundation and security config** (scaffolded; DB roles, proxy trust env
   and production settings later): `server/` created, env validation, Prisma
   schema + initial migration, global
   ValidationPipe, problem+json filter, helmet, requestId, health checks,
   shutdown hooks, dev mailer. No public routes yet.
2. **Core write path** (implemented in `server/`): booking availability,
   `POST /bookings` (transaction + slot constraint + outbox + idempotency +
   honeypot), `POST /applications`, outbox poller + dev Nodemailer (Mailpit) +
   `.ics`, basic rate limits. Unit tests cover slot policy mirror, ICS and
   idempotency hashing; integration tests (parallel same-slot → one 201, one
   409; idempotent replay; availability) run when `TEST_DATABASE_URL` points
   at a migrated database.
3. **Admin**: AdminUser seeding, login/logout/sessions, CSRF/origin checks,
   RBAC, inbox endpoints, audit log, retention job.
4. **Frontend integration**: Next rewrite, `useSubmit` hook replacing
   `useMailForm` in `BookingReview` and `ApplyForm` with pending/400/409/429/
   success states, `/admin` noindex UI in Next calling the admin API, remove
   the "no backend" mailto copy for those two forms (keep direct
   `CONTACT_EMAIL` as fallback line).
5. **Later, only on triggers**: add what section 8 asks for, one at a time,
   updating this plan first.

Each phase ends with `backend` `npm run lint`, `npm run build`,
`npx tsc --noEmit`, `npx prisma validate`, `npm test`, plus in `redesign_full`
`npm run lint`, `npm run build` and a browser pass (desktop, mobile, reduced
motion).

## 8. Only when a trigger is hit

| Need | Trigger | Then add |
|---|---|---|
| Shared rate limits / cache | API replicas > 1 or repeated availability recompute | Redis for throttler storage + short cache-aside on `/booking/availability` (60 s TTL, jitter, invalidate on booking/cancel; fall back to Postgres on Redis error). Never cache admin/session/personal data |
| Job queue | Outbox polling too slow or worker must scale alone | BullMQ on Redis for mail/calendar, separate worker entrypoint, dead-letter list; outbox row remains the durable source |
| Live admin inbox | Staff refresh is not enough | WebSocket gateway with short-lived ticket from REST; polling stays as fallback |
| Provider instability | Mail provider outages cause repeated failed attempts | Circuit breaker around mail/calendar clients |
| Provider events / CRM | Bounces need handling or a CRM needs submissions | Signed inbound webhook endpoint (raw body, dedupe table); outbound webhook with retry |
| Higher availability | Uptime requirement beyond one replica | ≥2 stateless API replicas + load balancer; managed Postgres HA/failover; scheduled backup restore test |
| Larger read load | Admin/reporting queries slow on primary | Read replica for admin reads; primary for booking writes and slot checks |
| Large tables | Submissions over ~5M rows or admin queries slow | Monthly partitioning on `createdAt` (raw SQL migration), archive/delete first |
| Sharding | Not planned; data is small and single-region | Keep UUIDv7 ids and time/status-indexed queries so a region split stays possible; only act when a real threshold is measured |
| Calendar sync | Staff want bookings in Google Calendar | Google Calendar API sync job from outbox |

## 9. Decisions to confirm before phase 1

- Production infrastructure (hosting, managed Postgres/backups, mail provider
  and sending domain) is to be discussed later; dev uses a locally
  installed Postgres, a local SMTP catcher and Nodemailer only.
- Repo/remote for `server/` (new top-level folder; not inside
  `redesign_full/`'s git remote).
- Whether MFA is needed for the first admin login.
