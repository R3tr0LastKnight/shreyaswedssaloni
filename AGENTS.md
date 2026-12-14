# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes (wedding invitation)

- Stack: Next.js 16 App Router (Turbopack), React 19, TypeScript, hand-written CSS in `app/globals.css`. No UI framework, no CSS-in-JS. Run `npm run build` then `npx next start --port 3000 --hostname 0.0.0.0` for the preview; `npm run dev` also works.
- Fonts are self-hosted in `public/fonts` (Playfair Display + Montserrat, latin subset) — do not switch back to the Google Fonts CDN; the loader waits on `document.fonts.ready`.
- Copy lives in `lib/data.ts` (functions, parents, map link, captions). Keep the Hinglish tone.
- Photos: the couple's originals were never present in the workspace. Until they are, the story carousel uses generated art in `public/story/placeholder-*.svg` and the hero uses `hero.svg`. When real photos are added to `public/story`, run `npm run photos` (needs ffmpeg) — it writes `public/story/manifest.json`, which `app/page.tsx` fetches on load and uses to swap in real images. Do not hardcode paths for photos that don't exist.
- `public/wedding-song.mp3` is a generated 48s ambient placeholder (ffmpeg). Replace it with the couple's track; keep the `/wedding-song.mp3` path because the fade-in/loop/play-pause logic depends on it.
- Deliberate design decisions: one continuous page, no section divider lines; `min-height: 100svh` hero; blur is only used on static layers (never animated on large areas); reduced-motion is intentionally ignored per client brief.
- Animation pause: `.invitation:not(.invitation-visible) *` animations pause while the book is closed; scroll handlers are rAF-throttled.
- Verify layout with the preview at 360x640, 390x844 and 1440x900 — horizontal overflow must stay 0 and the tassel reveal must fit its 294px window.
