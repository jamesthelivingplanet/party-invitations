# 03: Skill, part 1: interview the Host and rewrite the copy

**What to build:** Write `.agents/skills/customize-event/SKILL.md` with the interview and rewrite steps from ADR 0004: ask about the event type, theme and look, wording, languages, which settings fields the event needs, and which features to keep. Then rewrite the look, the copy, the languages and the settings fields, delete the easy features that are switched off (Reply deadline, calendar, Companions, a language) along with their tests, and hide Children, Partner and the Shared link. Use the code map in the spec. Plain steps only, no tool specific to one agent. The skill must also handle a re-run on a copy that is already customized.

**Blocked by:** 01, 02

**Status:** resolved

**Spec:** `.scratch/customize-event/spec.md`

- [ ] Asks one topic at a time in plain language a non-developer understands, with a sensible default for each.
- [ ] Leaves event details (name, date, place, deadline) to `/admin` and says so at the end.
- [ ] Every code location in the spec's map is covered by a step.
- [ ] Rewrites `README.md` for the event.
- [ ] Under the skill-file size a typical agent loads comfortably (aim for under 500 lines; detail can go in sibling reference files).

## Answer

Written as `.agents/skills/customize-event/SKILL.md` (interview, rewrite overview, re-run handling) plus `code-map.md` (every location in the spec's code map, per feature rule of ADR 0004). Not yet run end to end on a real clone; that is issue 05.
