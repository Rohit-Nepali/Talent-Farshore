# Backend plan (NestJS service)

Proposed backend for the Farshore site. Nothing here is built yet. Today the
Next.js app in `redesign_full/` has no server side for forms: `/book` and
`/for-specialists` build a `mailto:` in `src/hooks/useMailForm.ts`, and all
content is static TypeScript in `src/content/`. This plan moves form
submissions and staff workflows into a **separate NestJS service** with
Prisma/PostgreSQL, Redis and a worker, while the marketing site stays static
and keeps owning its own content.

Everything below is sized for a two-form marketing site. The "when" column
marks what is needed for launch versus what is designed for and added only
when a trigger is hit.

## 1. System context

```
Visitor browser
   │  https://farshoretalent.com  (Next.js, static pages + rewritten /api)
   ▼
Next.js frontend ──rewrites /api/*──▶ NestJS API (2+ replicas, no in-memory state)
                                          │  ├─ PostgreSQL (Prisma, primary + standby)
                                          │  ├─ Redis (cache, rate limits, queues)
                                          │  ├─ BullMQ worker process (same image, different entrypoint)
                                          │  ├─ mail provider (transactional email)
                                          │  └─ calendar provider (later)
                                          ▼
                              Admin browser ── same-origin /api + /admin in Next
                                              WebSocket ticket → NestJS WS gateway
```

- **Frontend** (`redesign_full/`): stays Next.js 16 App Router, static pages.
  `next.config.ts` rewrites `/api/:path*` to the NestJS origin
  (`API_ORIGIN` env, server-side only), so the browser sees one origin: no
  CORS, cookies work, and the backend URL is never public. Alternative if a
  CDN/edge needs to call the API directly: explicit CORS allowlist + cookie on
  the API domain, documented but not the default.
- **Backend** (`backend/`): new NestJS project, its own `package.json` and
  deploy unit. It owns submissions, admin auth, jobs, webhooks and
  notifications. It does **not** serve marketing copy, talent profiles, cases
  or FAQs — those stay in `redesign_full/src/content`.
- **Worker**: same NestJS codebase, `npm run worker` entrypoint with a
  BullMQ consumer module, no HTTP port. Runs at least 2 replicas.

Out of scope until asked: visitor accounts, payments, CMS for marketing copy,
applicant accounts, live calendar two-way sync, multi-tenant organisations.

## 2. Stack and repo layout

Node 22 LTS, NestJS 11, TypeScript strict, Prisma 6, PostgreSQL 16, Redis 7,
BullMQ 5. DTO validation with `class-validator` + `class-transformer`
(Nest-idiomatic; frontend keeps its own lightweight checks as UX only).
`@nestjs/config` with schema validation at boot (fail fast on missing env).
`@nestjs/throttler` with Redis storage, `@nestjs/terminus` for health,
`@nestjs/swagger` for OpenAPI, `helmet`, `argon2`, one mail SDK, a circuit
breaker (`opossum` or `cockatiel`), OpenTelemetry or Sentry for telemetry.

```
backend/
  prisma/schema.prisma, prisma/migrations/
  src/
    main.ts                 # bootstrap: helmet, prefix api/v1, ValidationPipe, shutdown hooks
    worker.ts               # worker entrypoint (BullMQ consumers)
    config/                 # env schema, typed config
    prisma/                 # PrismaService (lifecycle, timeouts)
    redis/                  # RedisModule, cache helper, throttler storage
    common/                 # filters (RFC 7807 errors), interceptors (requestId, logging),
                            #   guards (@Roles), decorators, idempotency, timeouts
    health/                 # /health/live, /health/ready
    booking/                # controller, service, DTOs, slot policy
    applications/           # controller, service, DTOs
    admin/                  # auth controller, sessions, inbox controller, audit
    notifications/          # outbox processor, mail provider client, .ics builder,
                            #   circuit breaker, BullMQ queue
    webhooks/               # inbound provider webhook (raw body, signature verify)
    realtime/               # admin WebSocket gateway
    jobs/                   # retention, availability cache warm, stuck-outbox sweeper
  test/                     # unit + integration (testcontainers) + e2e
  docker-compose.yml        # local Postgres, Redis, mailpit, api, worker
```

Existing frontend constraints apply unchanged (`redesign_full/AGENTS.md`,
`SKILL.md`): no cross-folder imports between `redesign_full/src` and
`backend/src`; the contract is HTTP/OpenAPI, documented DTOs mirrored in a
small typed client in the frontend.

## 3. Data model (Prisma + raw SQL where Prisma can't express it)

Use UUIDv7 (time-ordered) primary keys, `timestamptz` for time, enums for
status, and migrations only (`prisma migrate deploy` in deploy; never
`db push` in prod).

```
BookingRequest
  id            uuid pk
  name          text
  email         citext            -- normalized lower-case, unique per open request? no, just indexed
  company       text
  teamSize      enum(1_10, 11_50, 51_200, 200_PLUS)
  need          text              -- "Role, skills or project"
  startPref     enum(ASAP, ONE_TWO_MONTHS, EXPLORING)
  slotStart     timestamptz null  -- null = flexible time
  timeZone      text
  status        enum(NEW, HANDLED, CANCELLED)
  idempotencyKey uuid null
  ipHash        text null         -- salted hash, never raw IP
  createdAt, updatedAt, handledAt, cancelledAt

  @@index([status, createdAt(sort: Desc)])
  @@index([createdAt(sort: Desc)])
  @@index([email])

BookingSlot                     -- one row per held time; unique slotStart = no double booking
  slotStart     timestamptz pk
  bookingId     uuid unique fk → BookingRequest
  createdAt

SpecialistApplication
  id, name, email, role, profileUrl
  status        enum(NEW, HANDLED)
  createdAt, updatedAt, handledAt
  -- same indexes as BookingRequest

AdminUser
  id, email unique, passwordHash (argon2id), role enum(ADMIN, STAFF),
  createdAt, disabledAt null

AdminSession
  id uuid pk, tokenHash text unique, userId fk, expiresAt, lastSeenAt,
  ipHash, userAgent, createdAt
  @@index([userId]) @@index([expiresAt])

OutboxEvent                     -- transactional outbox for all external side effects
  id, type enum(BOOKING_CREATED, APPLICATION_CREATED, ADMIN_NOTIFY, ...),
  payload jsonb, status enum(PENDING, SENT, FAILED),
  attempts int default 0, availableAt timestamptz, lastError text null,
  createdAt, processedAt null
  @@index([status, availableAt])

WebhookEvent                    -- inbound provider events, dedupe + audit
  id, provider, providerEventId unique, payload jsonb, receivedAt, processedAt null

AuditLog                        -- admin actions (login, status change, cancel)
  id, actorId, action, targetType, targetId, meta jsonb, createdAt
```

- **Slot conflict handling** is a DB constraint, not a lock: within one
  `prisma.$transaction`, insert `BookingSlot` (P2002 unique violation → 409
  "time just taken") then the `BookingRequest`, then the outbox row. No
  distributed lock is needed and replicas stay stateless.
- Christmas/closed dates, call length, step, notice window and horizon remain
  in `redesign_full/src/content/booking.ts`; the backend keeps a copy of the
  same constants in `booking/slot-policy.ts` and a test asserts the two lists
  match. Move them to the backend and expose them via `GET /api/v1/booking/config`
  the first time they change without a deploy.
- **Indexing**: every list query has an index (`status, createdAt desc` for
  admin filters; `createdAt desc` for the unfiltered inbox); FK columns are
  indexed; partial/expression indexes only with a measured slow query. Add
  `pg_trgm` GIN indexes on name/email only when admin search needs them.
- **Partitioning**: not on day 1. Trigger: either submissions table over ~5M
  rows or old rows slowing admin queries. Then convert `BookingRequest` /
  `SpecialistApplication` to monthly `RANGE` partitions on `createdAt` by raw
  SQL migration (PK becomes `(id, createdAt)`; note FKs from `BookingSlot`
  would reference a composite key — simpler to partition `AuditLog` and
  `OutboxEvent` first, archive-then-delete monthly).
- **Replication**: managed Postgres primary + standby; Prisma points at the
  primary. Read replica added only for admin/reporting reads (separate Prisma
  client or read-replica extension); booking writes and slot checks always
  primary. Failover is the managed provider's job; app uses pooled URL with
  `connection_limit` tuned and reconnects on failover.
- **Sharding**: deliberately not built (data is tiny and single-region).
  The design keeps the door open: UUID keys (no sequences), no cross-table
  transaction needs beyond booking+slot+outbox, and all queries filter by
  time/status. If it ever dominates: partition first, then Citus or a
  region-based database split for the write path. Documented so it is a
  conscious later step, not an accident.
- **Retention**: job anonymises/deletes bookings and applications older than
  24 months (configurable), deletes expired sessions and sent outbox rows;
  audit log retained longer, no message bodies where avoidable.

## 4. REST API (versioned, predictable errors)

Global prefix `api/v1`, URI versioning. Every error is RFC 7807
`application/problem+json` with `type`, `title`, `status`, `code`, `detail`,
`fieldErrors?`, `requestId`. Errors come from a global filter; controllers
never return raw Nest exception shapes. Pagination is cursor-based
(`?cursor=&limit=`) with a max limit.

| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/v1/booking/config` | public | Call length, step, notice, horizon, closed dates, time zones (phase 1 can omit; frontend already has constants) |
| GET | `/api/v1/booking/availability?from&to` | public, rate-limited | Taken/open slot starts in range (epoch ms); server-authoritative |
| POST | `/api/v1/bookings` | public, rate-limited, idempotency key | Create request + hold slot; 201 `{ id }`, 409 on taken slot, 422 validation |
| POST | `/api/v1/applications` | public, rate-limited, idempotency key | Create specialist application; 201 `{ id }` |
| POST | `/api/v1/admin/auth/login` | public, rate-limited | Set HttpOnly session cookie |
| POST | `/api/v1/admin/auth/logout` | admin | Revoke session |
| GET | `/api/v1/admin/requests?type=&status=&cursor=&limit=` | admin | Inbox list (bookings + applications) |
| GET | `/api/v1/admin/requests/:id` | admin | Full detail |
| PATCH | `/api/v1/admin/requests/:id` | admin + CSRF check | status `HANDLED`, cancel booking (frees slot) |
| POST | `/api/v1/admin/realtime/ticket` | admin | Short-lived ticket for the WS handshake |
| GET | `/health/live`, `/health/ready` | none | Orchestrator probes (not under `/api`, not cached) |
| POST | `/webhooks/mail` | signed | Provider delivery/bounce events (phase 2) |

- **Idempotency**: clients send `Idempotency-Key: <uuid>` generated once per
  submit attempt and reused on retries. Stored in DB (`IdempotencyKey` table:
  key + route unique, request hash, status, response body, expires 24h);
  replay returns the stored response, same key with different body → 422.
  Redis may front it, DB is the durable source.
- **Client retry policy**: frontend retries only network/5xx on POST with the
  same key, exponential backoff (e.g. 3 tries, 300 ms base, jitter); never
  retries 4xx; 429 shows "too many requests, try again in ..." using
  `Retry-After`.
- **Webhooks (inbound)**: verify provider signature against raw body before
  parsing (body-parser raw for that route), reject stale timestamps, dedupe on
  `providerEventId`, process idempotently. Outbound webhooks/CRM are phase 4
  and follow the same signed delivery + retry + dead-letter pattern.
- **WebSockets**: admin-only namespace `/admin` using Socket.IO or `ws`
  behind Nest gateway; handshake authenticated with a 60-second single-use
  ticket obtained over REST (cross-origin cookie-free handshake), rooms by
  role. Events: `submission.created`, `submission.updated`. Nothing is sent to
  public visitors, so no WS attack surface for the marketing site. If hosting
  cannot keep idle WS open, admin falls back to polling the inbox endpoint.
- **OpenAPI**: Swagger generated and served behind admin auth in staging,
  disabled in production; the frontend's typed API client is checked against
  it in CI (handwritten types acceptable until a generated client is worth it).

## 5. Resilience

| Concern | Decision | When |
|---|---|---|
| Stateless replicas | API runs ≥2 replicas; no in-memory rate limits/sessions/cache; all shared state in Postgres/Redis | launch |
| Health checks | `/health/live` process only; `/health/ready` checks DB (`SELECT 1`), Redis ping, queue reachability, migration applied; short timeouts; container probes wired; graceful shutdown drains HTTP and closes Prisma/Redis/BullMQ | launch |
| Timeouts | HTTP server request timeout, DB `statement_timeout` + Prisma connect timeout, Redis command timeout, mail/calendar client timeouts (e.g. 5 s connect / 10 s total), BullMQ job timeout; fetch uses AbortSignal | launch |
| Retries | Worker retries outbound mail/calendar with exponential backoff + jitter, max 5 attempts, then `FAILED` + dead-letter (kept for inspection + alert). DB serialization/deadlock failures retried once or twice; validation/4xx never retried. Frontend retry only with idempotency key | launch |
| Circuit breaker | Per external provider (mail, calendar), from the worker: open after N consecutive failures, half-open probe, while open jobs stay in outbox/queue and release later | launch |
| Idempotency | `Idempotency-Key` on POSTs + DB unique constraints; consumers idempotent (mark outbox row, provider message id dedupe) so at-least-once delivery never double-sends | launch |
| Rate limiting | Global + per-route limits in Redis by hashed IP + route: bookings/applications 5 per 10 min, login 5 per min with backoff/lockout, availability 60 per min; 429 + `Retry-After`; trust exactly configured proxy hops so `X-Forwarded-For` can't be spoofed; honeypot field + optional Turnstile verified server-side on bot traffic | launch |
| Redundancy / failover | Managed Postgres HA and Redis with replica/persistence, ≥2 API + ≥2 worker replicas, rolling deploys, strategy: DB first then async side effects (outbox) so a mail outage never loses a booking; static Next site keeps rendering with friendly error copy if the API is down | launch (managed tiers) |
| Backpressure | Queue concurrency limits, body size limit (e.g. 100 KB), DB pool size, request timeouts | launch |
| Failure drills | Staging: stop Redis, kill primary, force provider 500s, duplicate webhooks, parallel same-slot booking; verify health, 409, no lost rows, alert fires | phase 3 |
| Backups / DR | Managed automated backups + PITR, documented restore runbook, restore tested on a schedule; RPO/RTO recorded | before prod |

## 6. Security

- **Transport**: TLS everywhere (site, API, WS), HSTS at the proxy, secure
  cookies, no mixed content; TLS to managed Postgres/Redis enforced.
- **At rest**: managed disk/backup encryption; secrets in the host's secret
  manager, never in the repo; `.env` only for local. Env validated at boot.
- **Authentication**: admin only. Argon2id password hashes, opaque session
  token stored hashed (`AdminSession.tokenHash`) in an HttpOnly, Secure,
  SameSite=Strict cookie, rotated on login, idle + absolute expiry (e.g. 8 h),
  revocable; failed logins throttled and backed off. TOTP MFA added when more
  than one staff login exists. No public-user auth exists.
- **Authorization**: deny-by-default guard; `@Roles(ADMIN)` / `@Public()`
  explicit decorators; STAFF can view/mark handled, ADMIN can cancel and
  manage users; every admin mutation writes `AuditLog`.
- **CSRF**: SameSite=Strict cookie plus `Origin`/`Referer` check on mutations
  and a double-submit token on admin forms; public POST endpoints are
  CSRF-exempt by design (no ambient auth, protected by rate limit + honeypot).
- **Validation / injection**: global `ValidationPipe` with
  `whitelist: true, forbidNonWhitelisted: true`; length caps on every text
  field; `profileUrl` restricted to http(s); control characters stripped;
  Prisma parameterized queries only (`$queryRaw` via `Prisma.sql` when
  unavoidable); React escapes output; no HTML built from user input on the
  backend (ICS is generated from sanitized text).
- **Headers and exposure**: `helmet`, no `X-Powered-By`, Swagger off in prod,
  stack traces never returned, API origin not advertised in the static site.
- **Network boundaries**: Postgres/Redis only on the private network, reachable
  from API/worker security group only; API behind the load balancer/proxy;
  separate DB roles (runtime role has DML only, migration role has DDL);
  egress allowlist to mail provider (and calendar later) with static egress IPs
  where the provider requires it; no public admin hostnames.
- **Secrets and dependencies**: least-privilege provider keys, rotation plan,
  lockfile committed, `npm audit` in CI, minimal non-root container image,
  patched deployments. Provider webhook secrets verified per request.
- **Privacy**: collect only the fields the forms ask for; store salted hashed
  IP, never logs with name/email/message bodies (log ids + requestId); admin
  inbox access restricted; retention job in section 3; privacy notice covers
  the new storage and the data is deletable on request (Australian Privacy
  Principles). Error tracking scrubs PII.

## 7. Caching strategies

- **Marketing pages**: unchanged — Next.js static/server rendering in
  `redesign_full/`; the backend never caches or serves copy.
- **Cache-aside in Redis** for `/booking/availability` and `/booking/config`:
  key includes the month/timezone/step (`avail:{rangeKey}:{policyVersion}`),
  TTL 60 s with ±10% jitter to avoid stampedes, explicit invalidation of the
  affected range on booking create/cancel/handle. Cache is optional: on Redis
  miss/error, compute from Postgres and serve (degrade open); never fail a
  booking because the cache is down.
- **Stampede protection**: single-flight lock (`SET NX PX`) around recompute
  for a hot key; stale-while-revalidate acceptable for availability.
- **What is never cached**: admin session checks, inbox lists, personal
  data, idempotency responses in a shared key without scoping, anything
  authenticated (set `Cache-Control: private, no-store` on admin responses).
- **HTTP caching**: public GET responses may send short `Cache-Control:
  public, max-age=15` only if the Next rewrite doesn't add session cookies;
  otherwise no-store and rely on Redis. Admin responses always `no-store`.
- **TTL table** (documented in code): availability 60 s, config 5 min, cache
  misses negative-cached only for closed slots, rate limit windows per rule,
  WS tickets 60 s, idempotency 24 h, sessions per expiry.
- **Invalidation**: write-through invalidation on mutation (delete availability
  keys) rather than TTL-only; versioned policy key so a closed-dates change
  in code invalidates old entries automatically.
- **Client side**: optimistic slot list from the shared constants, then
  reconciled with the API response; no client caching of admin data; SWR/
  React Query only if the frontend grows polling views (see WS fallback).

## 8. Observability and operations

- Structured JSON logs (`requestId`, route, status, duration, error code;
  no PII), request-id middleware propagated to worker jobs and outbox rows.
- HTTP metrics (latency p50/p95, 4xx/5xx), queue depth, outbox failures,
  circuit state, DB pool saturation; alerts on 5xx rate, readiness failures,
  outbox FAILED > 0, queue depth growth, login failures spike.
- Traces via OpenTelemetry (HTTP → DB → queue → worker) if the host supports
  it; Sentry for exceptions with PII scrubbing.
- Admin audit log queryable; daily health report optional.
- Runbooks: restore DB, rotate secrets, replay dead-letter, pause worker,
  rotate session secret (invalidate all sessions).

## 9. Testing, CI, deployment

- Unit: slot policy, DTO validation, idempotency replay, outbox state machine,
  rate-limit keys, ICS output, pricing of time zones/closed dates.
- Integration: Prisma against a real Postgres and Redis via testcontainers;
  HTTP e2e with Nest testing module; concurrency test: two parallel
  `POST /bookings` for one slot → exactly one 201 and one 409.
- Contract: OpenAPI snapshot checked in CI; frontend typed client compiles
  against it.
- Load/soak (phase 3): k6 script on availability + booking (valid, invalid,
  conflict), verify limits and latency; failure drills in section 5.
- CI: lint, typecheck (`tsc --noEmit`), tests, Prisma migrate diff check,
  Docker build, dependency scan.
- Environments: local (docker compose: Postgres, Redis, mailpit, api, worker),
  staging (own DB/Redis/providers, seeded admin, Swagger on behind auth),
  production. Migrations are backward-compatible (expand/contract) and run as
  a release step before new replicas roll; zero-downtime rolling deploy;
  worker deploys independently.

## 10. Frontend integration (redesign_full changes, kept small)

- `next.config.ts`: rewrite `/api/:path*` → `${API_ORIGIN}/api/:path*` (and
  `/webhooks` is backend-only, never proxied). `API_ORIGIN` server env only.
- `src/hooks/useMailForm.ts` → keep `mailEntries`; replace `openMail` /
  `useMailForm` with `useSubmit(endpoint, subject)` that sends JSON with an
  idempotency key, handles pending/error/409/429/success. Callers:
  `BookingReview`, `ApplyForm`; `MailFormFooter` shows the new states and
  keeps the direct `CONTACT_EMAIL` fallback.
- `BookingFlow`: server-authoritative slot list (get from `/booking/availability`,
  client constants only for initial render), on 409 return to the time step
  and refresh, success advances to `BookingDone` with "check your inbox".
- Admin: `/admin` route in Next (client components calling the proxied admin
  API; cookie is same-origin) with login, inbox list, detail, status actions,
  live updates over the WS ticket, polling fallback; `noindex` metadata and
  no nav/footer links.
- Remove the "no backend" copy from `MailFormFooter`, `BookingDone` and
  `README.md` once phase 1 ships; the transfer is not done until the mailto
  path is gone for the two forms.

## 11. Phases (each ends lint + build + tests + manual pass)

1. **Scaffold + booking/application write path**: NestJS project, Prisma
   schema/migrations, DTOs, config validation, availability + booking +
   applications endpoints, slot constraint, idempotency, rate limiting,
   health, request timeouts, outbox + worker + mail provider + circuit
   breaker, structured logs. Frontend submit hook + booking/apply integration
   and Next rewrite.
2. **Admin**: AdminUser/AdminSession, login/logout, roles, CSRF checks, inbox
   endpoints, audit log, `/admin` UI, WebSocket gateway + ticket + polling
   fallback, inbound mail webhook (bounces/complaints).
3. **Hardening and performance**: Redis availability cache + invalidation,
   read replica if needed, load tests, failure drills, alerts/dashboards,
   backup restore test, retention job, privacy notice and PII review.
4. **Scaling / integrations, only when triggered**: calendar API sync,
   outbound CRM webhook with signed delivery, table partitioning, capacity > 1
   per slot, config moved from code to DB, sharding evaluation.
5. **Decommission mailto** for both forms; update docs and this plan.

## 12. Decisions the user must confirm

- Hosting for `backend/` (managed container host vs VPS + Docker Compose) and
  managed Postgres + Redis provider; a plain container host keeps NestJS'
  long-lived connections and WebSockets happy.
- Transactional mail provider and sending domain (DNS SPF/DKIM records needed).
- Repo location: a new top-level `backend/` folder with its own git repo (the
  plan assumes this; it is outside `redesign_full/`'s git remote).
- Admin seeded staff accounts and whether MFA is needed immediately.
- Retention period for submissions (proposed 24 months).
