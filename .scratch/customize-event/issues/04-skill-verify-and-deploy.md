# 04: Skill, part 2: verify, then deploy

**What to build:** Add the verify and deploy steps to the skill (ADR 0004, "How it runs"). Verify: typecheck, lint, unit and e2e tests pass, then phone-width screenshots of the Invitation page and admin for the Host to approve. Deploy: offer Vercel + Turso (recommended), a single host with a persistent disk and a SQLite file (Railway, Render or Fly), or self-hosting. For each: sign-up URL and choices, the CLI browser login, a whoami-style check, secrets set through the CLI's env commands, free tiers named and costs stated up front. Generate `ADMIN_PASSWORD`, show it once, tell the Host to keep it in a password manager. Ask for a TypeSafe account only when the Shared link is on. End at the free URL and offer an optional move to the Host's own domain.

**Blocked by:** 03

**Status:** resolved

**Spec:** `.scratch/customize-event/spec.md`

- [ ] The Host never pastes a token or key into the chat in any path.
- [ ] Each deploy path ends with the agent opening the live URL and confirming the Invitation page and `/admin` load.
- [ ] The single-disk path keeps the SQLite file on the persistent disk (not the app's ephemeral filesystem).

## Answer

Verify is Step 4 of `SKILL.md`; deploy is `deploy.md` (Vercel + Turso recommended, Fly.io with a volume for the single-disk path with `TURSO_DATABASE_URL=file:/data/app.db` and no code change, self-host marked untested, optional own domain). CLI commands were written from knowledge, not run; the skill tells the agent to use `--help` where unsure. Not yet tested on real accounts (issue 05).
