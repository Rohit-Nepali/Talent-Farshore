# redesign_full

Farshore Talent marketing site: Next.js (App Router), TypeScript, plain CSS.
The homepage reproduces `Farshore_Talent_prototype (5).html`, which is the
design source.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Where things are

- `src/app/layout.tsx`: intro, header and footer, shared by every page
- `src/app/**/page.tsx`: the sections of each page, in order: `/`, `/services`,
  `/talent`, `/how-it-works`, `/company`, `/why-farshore`, `/faq`, `/book`, `/for-specialists`
- `src/components/<section>/`: one component per file; SVG artwork that
  animates is in the section's `art/` folder
- `src/components/ui`, `icons`, `layout`: shared pieces
- `src/content/`: all copy, links, people and case studies
- `src/hooks/`: scroll, pointer, carousel, dialog and counter behaviour
- `src/styles/`: one stylesheet per section, imported by `src/app/globals.css`
- `public/assets/`: `brand`, `icons`, `illustrations`, `photos`, `clients_logo`,
  `talent` (specialist portraits, 4:5)

## Forms

There is no backend. `/book` and `/for-specialists` open the visitor's email
app with their answers filled in (`src/hooks/useMailForm.ts`); replace the
`mailto:` there to send them to a server. `/book?need=…` and
`/for-specialists?role=…` prefill the forms. The proposed backend is a
separate NestJS service, planned in `BACKEND_PLAN.md`.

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
