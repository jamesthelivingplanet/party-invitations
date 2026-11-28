---
status: accepted
---

# A skill rewrites a copy of the app for someone else's event

The app was built for one child's car-themed birthday. To let other Hosts use it for any event with a guest list, this repo becomes an MIT-licensed GitHub template, and ships a skill (`customize-event`) that interviews a non-developer Host and rewrites their clone's code directly, then takes them through to a live link. There is no config refactor first: the skill edits theme, copy and settings in place. The car-themed birthday stays in as the built-in example. Each customized copy still runs one event (ADR 0002 stands).

## What the skill changes

- **Look**: palette, fonts and new SVG/CSS art drawn from the Host's description (car hero, spinner, icons, OG image). Host-supplied images are optional. The template keeps its page colours in 10 `@theme` role tokens in `app/globals.css`, so a re-theme edits that block plus the art: a deliberate small exception to "no config refactor".
- **Copy**: all wording (`lib/i18n.ts`, `app/layout.tsx`, calendar filename and UID, admin settings headings).
- **Languages**: keep, drop or add (the skill translates); at least one.
- **Event settings fields**: the birthday fields (`childName`, `childAge`, `clothingSize`, `theme`, `emblem`) are replaced with fields that suit the event. A fresh copy has an empty database, so no data is at risk.
- **Features**: Reply deadline, calendar file, Companions and a language are deleted when switched off. Children, Partner and the Shared link (with Jev and Requests) are hidden rather than deleted, because they run through the headcount logic: their admin controls are removed, and with the Shared link off the home page becomes a "use your personal link" notice. The Shared link is on by default and needs no TypeSafe key: a name typed exactly as one Guest's name (ignoring case, accents and extra spaces) is a sure Match, always checked before Jev, and without a key everyone else becomes a Request. Jev is an optional extra for nicknames and "Mikey's mom". Anyone who knows a Guest's full name can therefore see the venue, the same exposure Jev already had.
- **Docs**: `README.md` is rewritten; `GLOSSARY.md` and ADRs only change if a term changed.
- **Not touched**: event details (name, date, place, deadline) stay runtime data in `/admin`; the skill tells the Host to fill them in.

## How it runs

- **Any agent**: one canonical file at `.agents/skills/customize-event/SKILL.md`, a `.claude/skills/customize-event` symlink for Claude Code, and a pointer in `AGENTS.md`. Written as plain steps with no tool specific to one agent. Tested end to end in Claude Code and Codex; others "should work, untested".
- **Interview**: about the Host's situation (who replies, who comes, how the link is shared), not feature names, with a cheap colour and art preview before the rewrite.
- **Before deploying**: typecheck, lint, unit and e2e tests pass, and the Host approves phone-width screenshots of the Invitation page and admin.
- **Deploy**: three options, Vercel + Turso (recommended), one host with a persistent disk and a SQLite file (Railway, Render or Fly), or self-hosting (untested). The skill gives sign-up steps, connects each CLI through its browser login and checks it with a whoami-style command. Secrets go in through the CLI's env commands, never pasted into chat. Free tiers by default, with any step that could cost money named up front. Unconfirmed, awaiting the owner: none of the disk hosts may have a free persistent disk (the skill currently uses Fly.io, pay-as-you-go, card at sign-up), so the skill asks for a clear yes or falls back to Vercel + Turso. The skill generates `ADMIN_PASSWORD` and shows it once. A TypeSafe account is only suggested when the Shared link stays on and people often reply for someone else; the skill first tells the Host that the guest list is sent to TypeSafe for matching. It ends at the host's free URL and offers an optional move to the Host's own domain.
- **Re-runs** edit whatever the copy currently is. Restoring a deleted feature means re-copying it from the template's git history.

## Considered options

- **Config refactor plus a skill that fills in config**: more reliable re-runs and mergeable template updates, but a large refactor of a working app. Rejected in favour of rewriting code directly.
- **Deleting Children, Partner and the Shared link when off**: rejected, because removing them means reworking the headcount, the app's core promise, to remove features a Host would not see anyway.

## Consequences

- Customized copies cannot pull later template fixes; each event is a one-off copy.
- The skill is only as reliable as the test suite: anything it rewrites has to keep the tests passing.
- The repo's licence changes from "all rights reserved" to MIT.
