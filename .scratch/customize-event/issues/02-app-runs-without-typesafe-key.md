# 02: The app runs with no TypeSafe key

**What to build:** `lib/match.ts` creates `new TypeSafeClient()` at module load. Find out whether a missing `TYPESAFE_API_KEY` crashes the app at startup or import, or only fails on the first Match. If it crashes, make the client lazy so a copy with the Shared link hidden needs no key. Personal links must work with no key set.

**Blocked by:** None

**Status:** resolved

**Spec:** `.scratch/customize-event/spec.md`

- [x] With `TYPESAFE_API_KEY` unset, `npm run build` and `npm start` succeed and a Personal link Reply is recorded.
- [x] A Shared-link Reply with no key behaves as "Jev unavailable" (existing behaviour), not a crash.
- [x] Typecheck, lint and the full test suite pass.

The constructor threw at import without a key, crashing every page that loads the reply store. `lib/match.ts` now creates the client on first use, so a missing key goes down the existing "Jev unavailable" path. Checked: build and start with no key, home page 200, a Shared-link Reply returns `no_match`; 164 unit tests pass.
