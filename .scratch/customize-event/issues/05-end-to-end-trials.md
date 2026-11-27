# 05: End-to-end trials in Claude Code and Codex

**What to build:** On fresh clones, run the skill for a non-birthday event (for example a wedding with Spanish dropped and Companions off) in Claude Code, and again in Codex. Deploy once on Vercel + Turso and once on the single-disk host. Fix whatever the skill gets wrong. Record what was tested; mark other agents and self-hosting "should work, untested" in the skill.

**Blocked by:** 04

**Status:** ready-for-human

**Spec:** `.scratch/customize-event/spec.md`

- [ ] Both agents reach a live URL with the new theme, and all checks passed before deploy.
- [ ] A re-run ("change the colours") works on an already customized copy.
- [ ] Trial deployments and accounts torn down afterwards.
