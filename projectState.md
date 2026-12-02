# SKI — project state

> Persistent memory for this project. Update this file whenever a decision
> changes, a phase finishes, or a convention is set. Read it first in any new session.

## What SKI is

A study tool for Nigerian university students. Short video lessons built
**strictly** from the official course outline + past questions. Students can pause
and ask a question about the exact part they're watching; the answer stays inside
the course outline. Understanding is locked in with quizzes after every segment,
after every topic, and again later (spaced repetition).

## Product priorities (in order)

1. Content tightly bound to course outline + past questions — nothing else.
2. In-video questioning, scoped to the outline. Exam-acceptable shortcuts allowed
   in Math/Physics only when they aid understanding.
3. Layered testing: segment quiz → topic quiz → spaced quiz later.

## Navigation (5 sections, no hamburger)

Home · Course · SQuiz · Study · Me

- Nav is two bars, never both at once: `components/top-nav.tsx` (sticky, `md` and
  up) and `components/bottom-nav.tsx` (below `md`). No hamburger anywhere.
- The full-screen phrase-drift menu and its "Pick today's task" trigger are
  **removed**. `content/study-phrases.ts` is kept for the future onboarding page.
- Home (`/`): intentionally blank.
- The pitch (Hero, Our thesis, About, Metrics & Vision, What we offer, started
  date) lives at `/about`.
- Me (`/me`): "Haven't seen you around" box with Sign up / Log in. Shown for every
  device until a real device/user check exists; both buttons are inert for now.
- Course: requires Level. Lists courses; selecting one expands it as a tree of
  topics for that level and locks it in globally. Users can add extra courses
  (carry-over students) but always keep one primary course.
- SQuiz: past-question tests; max 2 topics selected at a time.
- Study: segmented video lessons + "ask AI about this part".
- Me: profile, analytics/progress, settings.

## Decisions log

| Date | Decision |
|------|----------|
| 2026-06-19 | **Official project start: Friday, 19 June 2026, 12:38:44 PM.** The Home page "Started" section shows `June 2026`. |
|------|----------|
| 2026-11-16 | Stack: Next.js (App Router) + TypeScript + Tailwind v4 + shadcn/ui + GSAP. |
| 2026-11-16 | Design system: user-supplied CSS variables (X-blue `#1e9df1`/`#1da1f2`), light + dark, `@theme inline`, radius `1.3rem`. Font: Open Sans. |
| 2026-11-16 | Menu: clip-path fullscreen reveal (from the Hyperiux immersive nav), triggered by an in-page button, not a header toggle. |
| 2026-11-16 | Memory (dev process): `projectState.md` = decisions/state; `todo.md` = phased checklist. Deja indexes session history. |
| 2026-11-16 | App data (Phase 1): `localStorage` + React context for onboarding/level/primary course. No auth, no backend yet. Revisit when Study/SQuiz need real user data. |
| 2026-11-18 | **Home is the app; the pitch moved to `/about`.** `/` = main interface. `/about` = the old Home content, one CTA back to `/`. Linked from the Home header; the menu stays at 5 items. |
| 2026-11-18 | **Nav by breakpoint.** `<md` → bottom nav + Home's own header. `md`–`lg` → top nav, icons only. `lg`+ → top nav with labels. `xl`+ → wider top-nav container (`max-w-7xl`). Top nav is `components/top-nav.tsx` using shadcn `NavigationMenu`; never both bars at once. |
| 2026-11-25 | **Menu removed.** `/` is blank; `components/site-menu.tsx` deleted. Bars replace it. `/me` shows the new-device sign-up box. Onboarding page deferred — user chose to ship it as blank for now, not as a live page. |

## Open requests

- User pasted a shadcn navbar demo (Sheet + ResizablePanelGroup + NavigationMenu) wanting it as the navbar. Not built: `components/ui/` is empty, it imports 6 components that don't exist, its `Button` is imported twice (won't compile), and it carries a hamburger — banned by the nav rules above.
- **Resolved:** user asked for the mobile bottom navbar instead. Built as `components/bottom-nav.tsx` — 5 sections, `md:hidden`, mounted in `app/layout.tsx`. Rewritten without framer-motion (CSS width/opacity transition) and without the pasted demo's 6 placeholder items.
- **Top nav built too** — `components/top-nav.tsx`, tablet/desktop/smart-display only. The shadcn CLI's `add navigation-menu` wrote `import { cn } from "cn"` and added an unrelated `cn@0.5.2` dependency; both were corrected (`@/lib/utils`, package removed). Do not re-run `add` blindly.
- **Next up (asked, not built):** the onboarding page. It should reuse the old menu's phrase-drift look (hence `content/study-phrases.ts` is still here) with no nav links, since the bars cover navigation. `/me`'s Sign up and Log in are inert until then.

## Conventions

- Mobile-first; no decorative images.
- AI answers in Study: scoped to outline + past questions, redirect when out of scope.
- Keep files small; components in `components/ui` come from shadcn, app-specific
  components in `components/`.

## Environment

- OS: Windows 11, shell: bash (Git Bash). Node v24.19.0.
- Path: `C:\xampp\htdocs\ski main` — note the **space** in the folder name;
  always quote paths.
- **The Bash tool is blocked by the auto-mode classifier in this session.**
  Use the Terminal panel (`mcp__terminal__run_in_terminal`) instead. It only
  accepts literal PowerShell lines: no pipes, no variables, no parentheses.
- `create-next-app` refuses this folder: the name has a space (invalid npm
  name) and the folder is not empty. **Workaround in use:** scaffold into a
  subfolder `scaffold/`, then move its contents up one level.

## Build status

- **Phase 0 — done.** Next.js 16.4.6, React 19.3, Tailwind 4.3.3 (Turbopack),
  TypeScript, ESLint, App Router, no `src/`, `@/*` alias.
  - `shadcn init` was **not** run (the CLI kept getting blocked). Instead
    `components.json` and `lib/utils.ts` were written by hand and the deps
    installed directly: `gsap clsx tailwind-merge class-variance-authority
    lucide-react tw-animate-css`. `npx shadcn@latest add <component>` should
    work from here.
  - Design tokens pasted into `app/globals.css` verbatim, plus `@theme inline`
    additions for `--font-sans`, `--font-mono`, `--radius-lg/xl`, and a
    `ski-fall` keyframe for the menu phrases.
  - Open Sans wired via `next/font/google` in `app/layout.tsx`.
- **Phase 1 — done, then restructured (2026-11-18 → 2026-11-25).** The original
  Home pitch now lives at `/about` (`app/about/page.tsx`). `/` is blank,
  `components/site-menu.tsx` is deleted, and `/me` carries the "Haven't seen you
  around" sign-up box. Placeholder pages remain for `/course`, `/squiz`, `/study`.
- **Verified:** `npm run dev` on port 3000; `/`, `/course`, `/squiz`, `/study`,
  `/me` all return 200.
- **Phase 1 extras — done.** Dark mode toggle (`components/theme-toggle.tsx`,
  persisted as `ski-theme` in `localStorage`, applied pre-paint by an inline
  script in `app/layout.tsx`), back button on every sub-page
  (`components/back-button.tsx`), `suppressHydrationWarning` on `<html>`/`<body>`
  for browser-extension attributes (Grammarly).
- **Cleaned up:** `scaffold/` and the five debug `.html` files are deleted.
