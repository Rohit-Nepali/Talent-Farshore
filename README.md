# redesign_full

Farshore Talent marketing site: Next.js (App Router), TypeScript, plain CSS.
The homepage reproduces `Farshore_Talent_prototype (5).html`, which is the
design source.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Where things are

- `src/app/layout.tsx`: fonts, metadata and global styles for every page
- `src/app/(public)/layout.tsx`: intro, header and footer of the public site
- `src/app/(public)/**/page.tsx`: the sections of each page, in order: `/`, `/services`,
  `/talent`, `/how-it-works`, `/company`, `/why-farshore`, `/faq`, `/book`, `/for-specialists`
- `src/components/<section>/`: one component per file; SVG artwork that
  animates is in the section's `art/` folder
- `src/app/(admin)/admin/`: the admin panel (see below)
- `src/components/ui`, `icons`, `layout`: shared pieces
- `src/content/`: all copy, links, people and case studies
- `src/hooks/`: scroll, pointer, carousel, dialog and counter behaviour
- `src/styles/`: one stylesheet per section, imported by `src/app/globals.css`
- `public/assets/`: `brand`, `icons`, `illustrations`, `photos`, `clients_logo`,
  `talent` (specialist portraits, 4:5)

## Forms

The public forms are not connected to the backend yet. `/book` and `/for-specialists` open the visitor's email
app with their answers filled in (`src/hooks/useMailForm.ts`); replace the
`mailto:` there to send them to a server. `/book?need=…` and
`/for-specialists?role=…` prefill the forms. The backend is a
separate NestJS service in `../server`, planned in `BACKEND_PLAN.md`.

## Admin panel

`/admin` is a noindex panel for the API in `../server`. Nothing on the public
site links to it. Create the first account with the server's `admin:create`
script, then sign in at `/admin/login`.

- `src/lib/admin/api.ts` reads data on the server, `request.ts` sends changes
  from the browser, and `types.ts` mirrors the API's responses
- `src/components/admin/<section>/`: one folder per page, plus `layout` and `ui`
- `src/content/admin.ts`: navigation and labels
- `src/styles/admin.css`: loaded by the admin layout only

Permissions only decide what the panel shows. The API checks every request.

| Setting | Where | Value |
| --- | --- | --- |
| `API_ORIGIN` | this app, at build **and** run time | Address of the API, default `http://localhost:8000`. Never expose it to the browser |
| `WEB_ORIGIN` | API | This site's exact origin, or sign-in and every change is refused |
| `TRUST_PROXY_HOPS` | API | Must match the proxies in front of the API. At `0`, all admins share one rate limit because pages are loaded through this server |

The API has no endpoint for these yet, so the panel works around them:

| Missing | What the panel does now | Expected contract |
| --- | --- | --- |
| Search and dates | Reads the newest 500 records per view and filters them (`lists.ts`, `walk.ts`); “Older results” carries on from there | `GET /admin/bookings?q=&from=&to=` and the same for `/admin/applications` |
| Audit filters | The same. The choices come from the newest 100 records, and “Failed” means an action ending in `_failed` | `GET /admin/audit-logs?q=&actor=&action=&from=&to=` |
| Activity chart | Counts the newest 500 of each kind by Sydney day, and says when there were more | `GET /admin/overview/activity?from=` returning counts per day |
| Permission list | Uses every permission found on the roles from `GET /admin/roles`; the built-in super admin has them all | `GET /admin/permissions` returning `{ items: [{ key, description }] }` |

## Animation timing

- CSS easings, loop lengths and keyframes: `src/styles/motion.css`
- Scroll-driven ranges and easing: `src/lib/motion.ts`

SVGs with moving parts are React components, because page CSS and scroll
position cannot reach inside an `<img>`. The files in
`public/assets/illustrations` are their reference copies; editing those does
not change the page.

## Archived sections

`src/components/legacy/` holds the previous homepage. Nothing imports it. To
see it, render `LegacyHome` from a route and import `legacy/legacy.css` there
(its Tailwind and base styles clash with the current ones, so keep it on its
own route with its own root layout). The old root layout, with the Geist fonts
and `JoinModal`, is in git history.
