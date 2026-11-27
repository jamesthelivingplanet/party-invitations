# Customize-event skill

Decision record: `docs/adr/0004-customize-event-skill.md` (read it first; this spec does not repeat it).

## Goal

A non-developer Host clones the template, opens it in any coding agent, says "customize this for my event", and ends with a deployed, themed invitation app for their event, without editing code or pasting secrets into chat.

## Seams

- The skill file: `.agents/skills/customize-event/SKILL.md`, symlinked from `.claude/skills/customize-event`, pointed to from `AGENTS.md` (above the Next.js block that `next dev` rewrites).
- Everything the skill rewrites must keep `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:e2e` passing. The test suite is the safety net; the skill updates tests for features it deletes or settings it renames.
- Event-specific code map (from the 2026-11-27 survey):
  - Theme: `app/racing-car.tsx`, the `.rc-*` block in `app/globals.css`, `app/car-image.tsx` (feeds `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`), `app/car-spinner.tsx`, `app/invitation-loading.tsx`, `app/loading.tsx`, the racing stripe in `app/admin/shell.tsx`, hard-coded dark classes on public pages, Geist fonts in `app/layout.tsx`.
  - Copy: `lib/i18n.ts` (en and es), `app/layout.tsx` metadata, `birthday.ics` in `app/add-to-calendar.tsx` and `app/rsvp-form.tsx`, the UID in `lib/calendar.ts`, headings and placeholders in `app/admin/settings/page.tsx`, `guests.json` sample notes, the Jev prompt in `lib/match.ts` ("birthday child").
  - Settings fields: `lib/event.ts` (`childName`, `childFirstName`, `childAge`, `clothingSize`, `theme`, `emblem`), `app/admin/settings/*`, defaults in `lib/invitations.ts`.
  - Feature coupling: Reply deadline and calendar are isolated; Companions and languages are moderate; Children with Partner, and Shared link with Jev and Requests, are threaded through `lib/replies.ts` and are hidden, not deleted.

## Out of scope

- Multiple events per deployment (ADR 0002).
- Pulling template updates into a customized copy.
- A config-file layer.
