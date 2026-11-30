---
name: customize-event
description: Turn this party-invitations template into invitations for the Host's own event (any event with a guest list): interview the Host, redesign the look and wording, change languages, event fields and features, verify with tests and phone screenshots, and deploy it online. Use when the Host says "customize this for my event", "make this mine", "change the theme", "add or remove a feature or language", or "deploy it". Also use to re-run on an already customized copy.
---

# Customize this app for the Host's event

You are changing a copy of a working app (a car-themed birthday invitation app) into one for someone else's event, then putting it online. The Host is not a developer. Talk to them in plain language, never ask them to edit code, and never ask them to paste a password, token or key into the chat.

Supporting files in this folder (read them when the step says so):
- `code-map.md`: every file to change, step by step.
- `deploy.md`: the three ways to put the app online.

Binding decisions are in `docs/adr/0004-customize-event-skill.md`. Read it first, then `GLOSSARY.md`, `README.md` and `lib/event.ts`. This version of Next.js has breaking changes: before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` (run `npm install` first if `node_modules` is missing).

Rules for the whole run:
- Use the app's own words (Host, Guest, Invitation, Personal link, Shared link, Reply, Party size, Companion, Partner, Children, Reply deadline). See `GLOSSARY.md`.
- Do not put real names, guest lists, venues or account details in the repository. They live in the database (entered in `/admin`). Use generic placeholder text in code and tests.
- Keep every automated check passing. Update or delete tests for anything you change; never skip a test to make it pass.
- Do not use `--no-verify` or push to a remote the Host did not ask for.
- Use plain commands. If you are unsure a command or flag exists, run it with `--help` and follow that.

## Step 0: Is this a fresh copy or a re-run?

Primary signal: run `git log --oneline` and look for a commit like "Customize for ...". Secondary signals (the template markers): `lib/i18n.ts` has no `startEngines` string (or it was renamed), or `app/racing-car.tsx` is gone or no longer draws a car. Do not rely on `README.md`: a customization rewrites it.

- Fresh copy: do Steps 1 to 6 in order.
- Already customized: ask the Host in one sentence what they want to change ("What would you like to change: the look, the wording, a language, a feature, the event fields, or put it online?"). Do only the matching steps. Do not re-run the whole interview. Then verify (Step 4) and, if they want it live, redeploy (Step 5; the deploy is already set up if a `.vercel/` folder, a `fly.toml` or similar exists, so ask before creating anything new).
- Restoring a feature that was deleted: recover its files from the template's git history. Find the commit before the deletion (`git log --oneline -- <path>`), copy the old files back with `git show <commit>:<path>`, and re-apply them with the matching section of `code-map.md` in reverse. Ask the Host before bringing a feature back.

## Step 1: Interview the Host

Ask one topic at a time, in plain language, and wait for the answer before the next one. Give a suggested default with each question and say "or tell me something different". Keep each question to a couple of sentences. Write the answers down (in your own notes, not in the repository) as you go.

1. Event type. "What kind of event is this? For example a birthday, a wedding, a baby shower, a school reunion, a dinner." No default: the Host always knows this. Also ask for the event's short title as guests will see it.
2. Theme and look. "How should it look and feel? Tell me a theme, colours or mood, for example 'garden party, soft greens and gold' or 'space adventure, dark blue and orange'. Default: something that suits the event." Ask whether they have images or a logo to use (optional; drawn art is the default). Then show a quick preview before going on: propose the 10 `@theme` colours (code-map A) and the hero art. Build the preview from the real hero idea, not a mock-up: a single static HTML file in your scratch folder that uses the same SVG you plan to ship, inside a box with the real hero's width and aspect ratio (check them in `app/racing-car.tsx` and the `.rc-*` rules), on the `page` colour, screenshotted at phone width (390 px) so clipping and cropping show now rather than after the build. If you cannot show images, give a plain description with colour names and hex values. Ask "Does this feel right?" and adjust until it does. This is cheap; changing the look after the full rewrite is not.
3. Tone and wording. "How should the invitation sound: playful, warm, formal? Default: warm and friendly." Ask for any phrase they want guests to see (a motto, a greeting).
4. Languages. "Which languages do your guests read? The app comes with English and Spanish. Default: keep English, and keep Spanish only if you have Spanish-speaking guests. I can also translate to another language, for example French. At least one is needed." If they pick a language they know well, tell them a native speaker should read the translation.
5. Details to show about the event. The birthday version asks for the child's name, first name, age, clothing size, theme and a car-door emblem. Ask: "Besides the name, date, time and place, which extra details should guests see? Give only the default for the event type the Host named in Q1 (a birthday: the guest of honour's name, age and a theme line; a wedding: the couple's names; any other event: none). Do not mention the birthday default for a non-birthday event." For each extra detail, note its label, whether it is text or a number, and whether it is optional. Offer to leave the extras out completely.
6. How the Host's guests reply. Ask about their situation, not about features; never use the feature names below with the Host. Each answer decides a feature:
   - "Should replies stop on a certain date before the event, so you know your numbers in time?" Yes keeps **Reply deadline** (default: yes).
   - "Would guests like an 'Add to calendar' button?" Yes keeps **Add to calendar** (default: yes).
   - "Can guests bring people who aren't on your list, like a friend or a date? Should they tell you who?" Yes keeps **Companions** (default: yes for casual events, no for weddings).
   - "Are children coming, and do you want to know how many?" Yes keeps **Children** (default: yes for family events, no for adult events).
   - "Do couples usually reply together, one person answering for both?" Yes keeps **Partner** (default: yes).
   - "What is the most people one reply can bring, counting the person replying?" This sets `MAX_PARTY_SIZE` (code-map D). Default: 10; suggest 2 for a wedding where each invitation is for a couple.
   - "Will you post one link in a group chat or on social media, or send each person their own link?" Posting one link keeps **Shared link** (default: keep; it costs nothing when unused). Explain: anyone who types their name exactly as it is on the list is matched straight away; everyone else waits in a list in your admin page, where you choose who each reply is (the Requests screen).
   - Only if Shared link stays: "Will people often reply for someone else, like a parent replying for a child, or use nicknames?" If yes, recommend **automatic name guessing** (smarter matching, TypeSafe Jev), which recognises "Mikey's mom" and nicknames so fewer replies need placing by hand. Say plainly, in one sentence, before they decide: it needs an account with an AI service called TypeSafe (a free-or-paid account; check the price) and a secret key (the `TYPESAFE_API_KEY`), and the guest list (names and the Host's notes) is sent to TypeSafe's AI service to do the matching. Check the current price on TypeSafe's site rather than promising it is free. If no, skip it; the Host can add it later. Default: no.
   - The language switch on the page follows from the Languages answer; do not ask.

Finish by reading the whole plan back in plain words and ask "Shall I go ahead?". Do not start editing before the Host says yes.

Note for later: the event's name, date, time, place and reply deadline are not code. The Host enters them in `/admin` (the Event settings tab) after the app is online. Do not ask for them now, and do not hard-code them. Mention this again at the end (Step 6).

## Step 2: Rewrite the app

Work through `code-map.md`, in the order it gives. It covers every location: look, copy, languages, event fields, features, docs.

Feature rules (from ADR 0004):
- Delete when switched off: Reply deadline, Add to calendar, Companions, and any language. Delete the feature's UI, input parsing, e2e tests and strings. Exception: Companions. The Companion code in `lib/replies.ts` and its unit tests may stay (only what users can reach goes); see the Companions block in `code-map.md`, which also says how to keep Party size working.
- Hide when switched off (do not delete): Children, Partner and Shared link (with Jev and Requests). They run through the headcount logic in `lib/replies.ts`. Remove their admin controls, dashboard mentions and guest-facing entry points, keep the store code and its unit tests. With Shared link off, the home page (`app/page.tsx`) becomes a short "use your personal link" notice, and no TypeSafe key is needed.
- Strings in `lib/i18n.ts` that only a hidden or deleted feature used may stay as dead strings; delete them only if `typecheck` and lint are happy either way.
- Event settings: the Host's required fields are enforced in `saveEventSettings` (the store stays nullable), and `e2e/reply-deadline.spec.ts` (it saves settings) must fill them. Do not name a field after a glossary term (not "partner").
- Theming: the palette is the 10 role tokens in the `@theme` block of `app/globals.css` (`page`, `paper`, `wash`, `ink`, `muted`, `page-muted`, `line`, `accent`, `highlight`, `danger`). A re-theme changes those values, draws new art, and sets `CAR_BACKGROUND` (or its renamed successor) to the new `page` hex, since icon and share images cannot read CSS variables. Use role classes only (`bg-page`, `text-ink`, `border-highlight`). Contrast at least 4.5:1 for ink on paper, page-muted on page, and text on the accent and highlight buttons. Admin stays neutral. Re-running "change the colours" means editing the `@theme` block, that one hex and any art colours. See `code-map.md` section A.
- Time zone: remove the time zone setting only when both Reply deadline and Add to calendar are deleted (`code-map.md`, Add to calendar block).
- Tools: Python may be missing; use `node` for scripted edits. Art for icons and the share image must be static SVG with no text (fonts are not available there). With `next/font/google` give each font one weight and one style (arrays failed under Turbopack here), or check `node_modules/next/dist/docs/`.

After each group of edits, run `npm run typecheck`. The compiler is your checklist: an error after a deletion shows you the next file to fix.

## Step 3: Look at it once yourself

Run the app (`npm run dev`, with `ADMIN_PASSWORD=test` set and the Turso variables unset, which uses a throwaway `local.db`). Open the home or Invitation page and `/admin` yourself in a browser if you can. Fix anything obviously broken, such as unreadable contrast, text running off a phone screen, or leftover car or birthday wording (`grep -rniE '\bcar\b|racing|birthday|engine|checker' app lib e2e --include=*.ts --include=*.tsx`, which covers `e2e/` and every `*.test.ts` such as stale "Birthday" fixtures in `lib/invitations.test.ts` and `lib/event.test.ts`; review each hit; the old pattern `car` also matched "card"). E2E helpers hard-code button labels (`e2e/helpers.ts`, for example `reply.coming ? "Yes!"`): update them whenever answer labels change. Stop the dev server by its process ID (not `pkill -f`).

## Step 4: Verify

All four must pass, in this order:

```
npm run typecheck
npm run lint
npm test
npm run test:e2e -- --trace off
```

The end-to-end tests need a Chromium browser. If Playwright says its browser is not installed, either run `npx playwright install chromium`, or point at one already on the machine: `CHROMIUM_PATH=/path/to/chromium npm run test:e2e -- --trace off` (`playwright.config.ts` reads `CHROMIUM_PATH`). On Linux find it with `which chromium chromium-browser google-chrome`. If there is none and no way to get one, tell the Host the browser tests could not run and say so again at the end; do not claim success.

Run the e2e specs you changed first (`npx playwright test e2e/<spec>`, with the same `CHROMIUM_PATH`), then the full suite: a failing full run takes about 8 minutes because of timeouts.

If a check fails, fix the cause. If a test fails because it checks something you intentionally removed, update or delete that test. Do not weaken tests for features that are still on.

Then take phone-width screenshots for the Host:
1. Start the app: `ADMIN_PASSWORD=test npm run dev` (port 3000, or the port it prints).
2. Find a Personal link: open `/admin/guests` once while logged in (this seeds the sample guests from `guests.json`) (these sample guests stay in the Host's database and count on the dashboard; see Step 6), then read a code with a throwaway script in your scratch folder using `@libsql/client`: `SELECT personal_link_code FROM guests LIMIT 1` on `local.db`. The Invitation page is `/i/<code>`. If Shared link is on, also shoot `/`.
3. With Playwright (`import { chromium } from "@playwright/test"`, `executablePath: process.env.CHROMIUM_PATH` if set, viewport 390 by 844), take full-page screenshots of the Invitation page and of `/admin` (log in first through `/admin`, field `password`, the value you set).
Headless Chromium may lack an emoji font, so emoji show as boxes in your screenshots: tell the Host emoji will show on real phones. Full-page shots can leave gaps under the hero; avoid `fullPage` there or say so.
4. Show the images to the Host. If your tool cannot display images, save them and tell the Host the folder path, or serve them from the dev server's `public/` folder temporarily (remove afterwards). Ask: "Do you like how this looks? Anything to change?" Loop on their feedback (edit, re-verify, re-shoot) until they approve.
5. Clean up: delete `local.db*`, `e2e.db*`, `test-results/`, `playwright-report/`, your scripts and, unless the Host asks to keep them, your screenshots.

## Step 5: Deploy

Only after the Host has approved the look. Ask whether they want it online now. Then follow `deploy.md`. It ends at a free URL that you have opened and checked.

## Step 6: Hand over

Tell the Host, in a short list:
- The live link, and the admin link (`<link>/admin`).
- The admin password, shown once (see `deploy.md`), and to save it in a password manager.
- Next, in `/admin`: Event settings (name, date, time, place, reply deadline, time zone), then Guests (add the guest list), then Invitations (copy or share each Personal link).
- The sample guests from `guests.json` are on the Guests tab and are counted on the dashboard. Tell the Host to archive them (the Archive button on each row of the Guests tab; there is no delete) before adding real guests, so the counts are true.
- If Shared link is off, guests can only reply through their own link. If it is on without smarter matching, check the Requests tab: anyone who did not type their name exactly as on the guest list waits there to be placed.
- To change anything later, open this folder in an agent and ask again; the agent will see this is already customized.
- Offer a custom domain (the last section of `deploy.md`).

Commit the finished customization to git with a clear message (for example "Customize for <event>"). Do not push unless the Host asked you to.
