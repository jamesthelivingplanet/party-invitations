# Party invitations

Send each guest a personalized invitation, collect their replies, and keep track of who is coming.

- **Personal links** identify the guest, so there is nothing to type. A **shared link** can be posted anywhere; a reply whose name is exactly a guest's name is matched straight away, and the rest are matched with an AI model (TypeSafe Jev, optional), with weak matches sent to the host for review. Without Jev, anyone not named exactly becomes a request for the host to place.
- **Host admin** (`/admin`, password protected): guest list, invitation messages you copy or share one by one, replies, requests from people not on the list, linked partners and children, a reply deadline, event details and a calendar file.
- **Privacy:** the venue is hidden on the shared link until a confident match who is coming replies.
- English and Spanish.

Built with Next.js, libSQL (Turso, or a local SQLite file) and Tailwind.

## Make it yours

Use this repo as a template, open your copy in a coding agent (Claude Code, Codex, Cursor or any agent that reads `AGENTS.md`) and say "customize this for my event". The agent follows `.agents/skills/customize-event/SKILL.md`: it asks about your event, redesigns the look and wording, and walks you through putting it online. No coding needed. The car-themed birthday you see here is the example.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in ADMIN_PASSWORD (TYPESAFE_API_KEY is optional)
npm run dev
```

Leave the Turso variables unset to use a throwaway local database. `npm test` runs the unit tests; `npm run test:e2e` runs the browser tests.

See `GLOSSARY.md` for the vocabulary and `docs/adr/` for design decisions.

## License

MIT; see `LICENSE`.
