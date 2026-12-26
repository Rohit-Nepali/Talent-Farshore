## Project scope

This `redesign_full/` Next.js project is the only place where features and changes are made. Everything outside it in the repo (the root HTML pages, `js/`, `css/`, `assets/`, design boards, prototypes) is reference only — read it for specs, content and patterns, never edit it unless the user explicitly asks.

Conventions and the backend proposal: `../SKILL.md` (code practices) and `BACKEND_PLAN.md` (separate NestJS service in `../server/`; the admin panel at `/admin` uses it, public forms still use `useMailForm` mailto until phase 4).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
