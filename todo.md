# SKI — todo

Check items off as they land. Each phase should end in something you can run and look at.

## Phase 0 — Scaffold ✅
- [x] `create-next-app` with TypeScript, Tailwind, App Router, `src/` off
- [x] shadcn config (`components.json` + `lib/utils.ts` written by hand; CLI was blocked)
- [x] Install `gsap` (+ clsx, tailwind-merge, cva, lucide-react, tw-animate-css)
- [x] Paste design-system CSS variables into `app/globals.css`
- [x] Font: Open Sans via `next/font`
- [x] Confirm `npm run dev` serves `/` with 200
- [x] Delete leftovers: `scaffold/`, the five debug `.html` files
- [x] `git init` at the root

## Phase 1 — Pitch + shell ✅
- [x] Home pitch built: hero, thesis, about, metrics & vision, what we offer, started date
- [x] Pitch moved to `/about` (`app/about/page.tsx`)
- [x] Full-screen phrase menu built, then deleted (`components/site-menu.tsx` removed)
- [x] Top nav for tablet/desktop/smart display (`components/top-nav.tsx`)
- [x] Bottom nav for mobile (`components/bottom-nav.tsx`)
- [x] Dark mode toggle (`components/theme-toggle.tsx`)
- [x] Back button on every sub-page (`components/back-button.tsx`)
- [x] `/` left blank; `/me` shows "Haven't seen you around" with inert Sign up / Log in
- [x] `suppressHydrationWarning` on `<html>`/`<body>` (Grammarly)
- [x] Reduced-motion fallbacks; 375px + desktop check

> `content/study-phrases.ts` is kept on purpose — the onboarding page will reuse the phrase-drift look.

## Phase 2 — Identity & access (next)
Adopted from the reference project: the 9-cell pattern, and the device model behind "Haven't seen you around".
- [x] `lib/device.ts` — random uuid in `localStorage`. No FingerprintJS. (`getDeviceLabel()` skipped until a devices list needs it.)
- [ ] `/me` gate: new device → "Haven't seen you around"; known device → profile stub
- [ ] Supabase project + `.env.local`; `lib/supabase.ts`
- [x] `components/pattern-grid.tsx` — 9 cells, ordered taps, clear button (React port)
- [ ] Sign-up: name, email, password, pattern (min 4 points)
- [ ] Pattern stored as a hash in `localStorage`, per device — it unlocks re-entry on a known device. It is **not** an auth credential and must not be sent to the server in plain text or stored in user metadata.
- [ ] Login: email + password; pattern unlock on a remembered device
- [ ] Sign out + session persistence
- [ ] Remove the `shortcut:` note from `app/me/page.tsx` once the device check is real

## Phase 3 — Home dashboard
Turns the blank `/` into the "everything readily placed" screen.
- [ ] `/` = dashboard: greeting (name + level), section tiles for the 5 sections, continue card, course shelf
- [ ] Empty states for the continue card and shelf until Phases 4 and 6
- [ ] Streak pill (local counter in `localStorage`)
- [ ] Reference `DashboardView.vue` for layout only — no XP, no leaderboard, no sidebar

## Phase 4 — Course + onboarding
- [ ] `lib/store.ts` — storage-backed context: level, primary course, extra courses
- [ ] Level prompt (100L–500L)
- [ ] Course list with expandable tree of topics per level
- [ ] Course selection locks globally; can add extra courses, never zero primary
- [ ] Onboarding page — sign up → level → course → pattern, chaining Phases 2 and 4. Phrase-drift look, no nav links (the bars already cover navigation).
- [ ] Fill the dashboard's course shelf

## Phase 5 — SQuiz
- [ ] Topic picker (max 2)
- [ ] Past-question data shape + sample set
- [ ] Quiz runner + result screen

## Phase 6 — Study
- [ ] Segmented video player
- [ ] Pause-and-ask panel
- [ ] AI guardrail prompt (outline-scoped) + API route
- [ ] Segment quiz → topic quiz → spaced repetition scheduling
- [ ] Fill the dashboard's continue card

## Phase 7 — Me
- [ ] Profile, analytics, settings

## Later (not now)
- Real video hosting/CDN
- Content pipeline for outlines + past questions
- Cross-device sync of progress
