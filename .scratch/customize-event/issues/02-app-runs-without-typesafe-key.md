# 02: The app runs with no TypeSafe key

**What to build:** `lib/match.ts` creates `new TypeSafeClient()` at module load. Find out whether a missing `TYPESAFE_API_KEY` crashes the app at startup or import, or only fails on the first Match. If it crashes, make the client lazy so a copy with the Shared link hidden needs no key. Personal links must work with no key set.

**Blocked by:** None

**Status:** ready-for-agent

**Spec:** `.scratch/customize-event/spec.md`

- [ ] With `TYPESAFE_API_KEY` unset, `npm run build` and `npm start` succeed and a Personal link Reply is recorded.
- [ ] A Shared-link Reply with no key behaves as "Jev unavailable" (existing behaviour), not a crash.
- [ ] Typecheck, lint and the full test suite pass.
