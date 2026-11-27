# 01: Make the repo a template others may use

**What to build:** Change `LICENSE` to MIT. Add a pointer line to `AGENTS.md` (above the Next.js block) saying that to customize the app for your own event, follow `.agents/skills/customize-event/SKILL.md`. Create `.claude/skills/customize-event` as a symlink to `../../.agents/skills/customize-event`. Mention the skill in `README.md`. Marking the GitHub repo as a template is done by the owner (outward-facing).

**Blocked by:** None

**Status:** ready-for-agent

**Spec:** `.scratch/customize-event/spec.md`

- [ ] `LICENSE` is MIT with the existing copyright holder.
- [ ] `AGENTS.md` pointer survives a `next dev` run (it sits outside the generated block).
- [ ] The symlink resolves in a fresh clone.
- [ ] GitHub repo marked as a template (owner).
