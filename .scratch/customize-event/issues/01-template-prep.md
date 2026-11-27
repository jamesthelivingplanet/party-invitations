# 01: Make the repo a template others may use

**What to build:** Change `LICENSE` to MIT. Add a pointer line to `AGENTS.md` (above the Next.js block) saying that to customize the app for your own event, follow `.agents/skills/customize-event/SKILL.md`. Create `.claude/skills/customize-event` as a symlink to `../../.agents/skills/customize-event`. Mention the skill in `README.md`. Marking the GitHub repo as a template is done by the owner (outward-facing).

**Blocked by:** None

**Status:** ready-for-human

**Spec:** `.scratch/customize-event/spec.md`

- [x] `LICENSE` is MIT with the existing copyright holder.
- [x] `AGENTS.md` pointer survives a `next dev` run (it sits outside the generated block).
- [x] The symlink resolves in a fresh clone.
- [ ] GitHub repo marked as a template (owner).

Done locally: MIT licence, `AGENTS.md` pointer (next dev only rewrites between its markers), symlink, README section. Left for the owner: pushing, and marking the GitHub repo as a template.
