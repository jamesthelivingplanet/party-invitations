# Code map: what to change, in order

All paths are from the repository root. Do the groups in this order, and run `npm run typecheck` after each. Everything named here exists in the template; if a name is missing, this copy was already customized, so look at what is there instead of recreating it.

## A. The look

Theming rules (owner decision): only the guest-facing pages (`app/page.tsx`, `app/i/[code]/*`, and the forms and components they use) take the new look. `/admin` keeps its own neutral light look; recolour only its accents (item 5).

- Palette: the template keeps its page colours in one `@theme` colour block in `app/globals.css`, named by role (`page`, `paper`, `ink`, `ink-soft`, `muted`, `muted-soft`, `page-muted`, `line`, `line-soft`, `wash`, `wash-hot`, `accent`, `hot`, `hot-light`, `hot-soft`, `danger`). A re-theme changes the values in that block (and draws new art); rename, add or drop roles only if the new palette needs it, keeping the set small. On guest-facing pages use the role classes (`bg-page`, `text-ink`, `border-line`, `focus:border-hot`), never hard-coded colour classes (`zinc-*`, `yellow-*`, `red-*`, `text-white`) and never `bg-[var(...)]`.
- Contrast: check text contrast at least 4.5:1 for ink on page (`text-paper` and `text-page-muted` on `bg-page`), ink on card (`text-ink`, `text-muted` on `bg-paper`) and text on accent (`text-ink` on `bg-accent`); a gold that looks fine on a card can fail on the page colour.
- Display font: load it with `next/font/google` in `app/layout.tsx` as a CSS variable (`variable: "--font-display"`) and apply it to headings. One weight and one style per font (arrays of weights or styles failed under Turbopack in this Next version; if unsure read `node_modules/next/dist/docs/`).
- Replace three things: the hero component, the spinner, and the data-URI image module (feeds the icon, apple icon and share picture). That art must be static SVG with no `<text>` (the image renderer has no fonts); draw shapes only.

The car theme is made of these pieces. Replace them with art that suits the Host's theme (inline SVG and CSS you draw from their description; use the Host's images only if they gave some). Keep the page readable on a phone (390 px wide) with no sideways scrolling.

1. `app/racing-car.tsx`: the hero (`export default RacingCar`, plus `CarDefs`, `CarBody`, `Wheel`). Replace the car with a hero picture for the event. It is used by `app/page.tsx` and `app/i/[code]/page.tsx` (`<RacingCar emblem=... initial=... />`). If the new hero does not use an emblem or initial, drop those props at both call sites.
2. `app/globals.css`: the `.rc-*` block (from "Toy-car stunt hero" to the end of the `@keyframes rc-*` rules) and the "Car spinner" rules (`.car-spinner*`). Delete what the new art does not use, and add rules for the new art. Keep the Tailwind import, and keep a `prefers-reduced-motion` rule that stops any animation you add (the template has two such blocks, one per animation group).
3. `app/car-image.tsx` (`carDataUri`, `CAR_BACKGROUND`): draws the hero as a standalone image for the three files below. Make `carDataUri` return the new art, and set `CAR_BACKGROUND` to the new page colour. Feeds:
   - `app/icon.tsx` (browser tab icon, 64 by 64)
   - `app/apple-icon.tsx` (phone home-screen icon)
   - `app/opengraph-image.tsx` (the picture shown when the link is shared; also change its `alt`, now "A racing car")
4. `app/car-spinner.tsx` (the loading spinner, used by `app/invitation-loading.tsx` and `app/admin/shell.tsx` through `AdminLoading`) and `app/invitation-loading.tsx`, `app/loading.tsx`: draw a spinner that suits the theme (a simple turning shape is fine). Rename the files if "car" no longer fits, and update every import (`grep -rn "car-spinner\|racing-car\|car-image" app lib`).
5. The racing stripe in `app/admin/shell.tsx`: the `div` with `bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400`, and the active-tab colour `border-red-600`. Change to the new palette.
6. The guest-facing pages already use the role classes from the `@theme` block (see Theming rules above): `app/page.tsx`, `app/i/[code]/*`, `app/rsvp-form.tsx`, `app/companion-fields.tsx`, `app/add-to-calendar.tsx`, `app/invitation-loading.tsx`, `app/car-spinner.tsx`. Change the colours in the block, not in these files. A light theme means swapping the `page`, `paper`, `ink` and `page-muted` values (and checking `text-paper` still reads on `bg-page`, and on `bg-hot`). Still hard-coded because they are art: the `checker` constant in `app/page.tsx`, `app/i/[code]/page.tsx` and `app/invitation-loading.tsx`, the spinner road stroke in `app/car-spinner.tsx`, and the `#18181b` page-dark in the `.rc-stage`/`.rc-sky` rules and `CAR_BACKGROUND` (set those to the new `page` colour). Check contrast.
7. Fonts: `app/layout.tsx` loads `Geist` and `Geist_Mono` from `next/font/google`. Swap for fonts that fit (any `next/font/google` family), and keep the `variable` names or update `app/globals.css` where they are used.
8. Admin look: see the theming rules above. Do not redesign it.

## B. The wording

1. `lib/i18n.ts`: `en` is the base dictionary and `es` is typed `typeof en`, so both change together. Rewrite every string for the event and tone. Car and race words to replace: `startEngines`, `title`, `invited`, `inRace`, `yes` ("Yes!" with the car emoji), `no`, `doneYesTitle`, `doneNo`, `relationPh`, `doneYes`, `requestIntro`, `doneReview`. `title` and `invited` take the event fields from section D; rewrite their parameters to match. Emoji that mean the birthday or car (cake, car, T-shirt in `age`, `clothingSize`) go.
2. `app/layout.tsx`: `metadata.title` and `metadata.description`.
3. Calendar file name: `birthday.ics` in `app/add-to-calendar.tsx` (the `download` attribute), `app/rsvp-form.tsx` (`link.download`) and `app/api/calendar/route.ts` (`Content-Disposition`). (Skip if the calendar is deleted.)
4. `lib/calendar.ts`: the UID `birthday-${event.date}@party-invitations` in `buildIcs` and `PRODID`. Use an event word, for example `wedding-${event.date}@party-invitations`. `lib/calendar.test.ts` checks the UID; update it.
5. `app/admin/settings/page.tsx`: headings and placeholders ("The birthday child", "Car door emblem", "e.g. Alex Morgan Smith", "e.g. Dinosaurs"). See section D.
6. `guests.json`: the five sample Guests' `notes` ("Alex's classmate, goes by Mikey"...). Replace with neutral samples for the event type (keep generic names). The file only seeds a first guest list; the Host replaces it in `/admin`. `lib/guests.test.ts` has its own fixtures, so no test changes are needed.
7. `lib/match.ts`: the Jev prompt says `rsvp_relation_to_birthday_child` and "invited guest ... a parent replying for an invited child". Reword for the event (for example "relation_to_the_couple"). The same prompt also says "The RSVP may be written in English or Spanish (e.g. \"la mamá de Mikey\" means \"Mikey's mom\")": reword it to the languages you kept and drop the Spanish example if Spanish is gone. Do this even if the Shared link is off: it is hidden, not deleted.
8. `lib/invitations.ts`: the starting message in `startingTemplates` (one per language) and `notSet`. Rewrite for the event, tone and languages. Keep the placeholders `{name}`, `{link}`, `{event}`, `{date}`, `{time}`, `{place}`, `{deadline}` (drop `{deadline}` only if the Reply deadline is deleted, in both `startingTemplates` and `placeholders`). `lib/invitations.test.ts` has template strings that may need matching.
9. Admin wording that mentions the birthday or child: `grep -rniE "birthday|child|racing|car\b" app/admin`. Careful: "Children" in the Partner and Children feature is household children, not the birthday child; leave that wording unless the feature is hidden.
10. Everything left: `grep -rniE "birthday|race|racing|engine|grid|checker|car " app lib e2e --include=*.ts --include=*.tsx`. Fix every hit that is user-visible. Test names and titles in `e2e/*.spec.ts` can stay.

## C. Languages

The template ships `en` and `es`. The language code is a literal union in several places: search `grep -rnE '"es"|Language\b|LOCALES' app lib`. The places are: `lib/i18n.ts` (`LOCALES`, `resolveLocale`, `dictionaries`), `lib/guests.ts` (`Language`, `cleanLanguage`), `lib/invitations.ts` (`cleanLanguage`, `startingTemplates`, `notSet`), `lib/replies.ts` (imports `Language`), `app/page.tsx` and `app/i/[code]/page.tsx` (the `other` language and the switch link), `app/layout.tsx` (`lang="en"`), and the language pickers in `app/admin/controls.tsx`, `app/admin/guests/page.tsx` (new guest, edit guest, badge), `app/admin/invitations/page.tsx` (one template box per language, and the saved notice), `app/admin/invitations/guest-list.tsx`, `app/admin/invitations/send/page.tsx`, `app/admin/requests/page.tsx`, and the actions that read `language`: `app/admin/actions.ts`, `app/admin/guests/actions.ts`, `app/admin/invitations/actions.ts`, `app/admin/requests/actions.ts`.

- Drop a language (delete): remove it from the union types and from each place above, remove its dictionary, its starting template, its option in every picker, and the language switch link on the public pages when only one language is left (also drop `LangSync` and `app/lang-sync.tsx` if `<html lang>` is then fixed in `app/layout.tsx`). Delete or rewrite the tests that use it: `grep -rn '"es"' lib e2e`. Update `guests.json` if it carries a language.
- One language left: remove the language pickers entirely (they would show a single choice) and keep `language` in the data as that one value. Removing pickers makes the form field `language` missing, so the actions read `""` and `cleanLanguage` (`lib/guests.ts`, `lib/invitations.ts`) throws. Hard-code the remaining language in `addGuest` and `updateGuest` (`app/admin/guests/actions.ts`: `text(data, "language")`), in `app/admin/requests/actions.ts` (`formData.get("language") === "es" ? "es" : "en"`) and in `app/admin/actions.ts` and `app/admin/invitations/actions.ts` (`String(data.get("language") ...)`). Also:
  - `app/admin/invitations/page.tsx`: the per-language template boxes (the `["en", "English message", en]` / `["es", "Spanish message", es]` list, textarea id `body-<lang>`, the "Save ... message" button), the `saved=` notice (`saved === "en" || saved === "es"`, set by `saved=${language}` in `app/admin/invitations/actions.ts`) and the "(Spanish)/(English)" label in the guest preview select. Keep one box and one notice.
  - `data-testid="message-preview"` carries `lang={chosen.language}`; keep the test id, and update `e2e/invitations.spec.ts` (it fills `#body-es`).
  - `setGuestLanguage` (`app/admin/invitations/actions.ts`, used by `app/admin/invitations/guest-list.tsx`) is dead once the picker is gone: delete it and its import.
  - `app/i/[code]/page.tsx` and `app/page.tsx`: `resolveLocale(lang, ...)` and the switch link; fix the locale to the one language.
- Add a language: translate the whole English dictionary and the starting template into it; extend the union and every picker above; label it in the picker with its own name. Tell the Host a native speaker should read it. Mark doubtful strings with a `// TODO(native review)` comment, as the template does for Spanish.
- Never leave fewer than one language.

## D. Event settings fields

The birthday fields are `childName`, `childFirstName`, `childAge`, `clothingSize`, `theme`, `emblem`. Replace them with the fields the Host chose (possibly none). Rename or remove consistently:

1. `lib/event.ts`: the `EventSettings` type, `defaults`, `EMBLEMS` / `Emblem` / `EMBLEM_LABELS` and `cleanEmblem` (remove if no emblem), `cleanAge` (remove or reuse), the `clean...` calls inside `update`, the `CREATE TABLE event_settings` columns and the `INSERT ... ON CONFLICT` statement and its argument list, and the `for (const column of [...])` migration list (a fresh copy has an empty database, so list only columns added after the table, or remove the loop's birthday names). Keep `name`, `date`, `time`, `place`, `city`, `region`, `country`, `mapUrl`, `replyDeadlineDays`, `timeZone`. Check that the number of columns, placeholders and arguments in the INSERT match.
2. `lib/event.test.ts` and `lib/calendar.test.ts`: both build an `EventSettings` with the birthday fields. Update them to the new shape.
3. `app/admin/settings/page.tsx`: the section starting "The birthday child" (inputs `childName`, `childFirstName`, `childAge`, `clothingSize`, `theme`, `emblem`). Replace with inputs for the new fields, or delete the section. Use the same `label`, `field`, `hint` styles.
4. `app/admin/settings/actions.ts`: `saveEventSettings` reads those same form names (and `age` parsing). Update to match. The store stays nullable, so `saveEventSettings` itself must enforce the fields the Host called required (redirect to `/admin/settings?error=...` with a plain message when one is empty, as the page already shows `error`). Choose field names that do not collide with glossary terms (for example `coupleFirst`, not `partner`). `e2e/reply-deadline.spec.ts` saves the settings form (`saveSettings`), so it must fill every new required input or it will fail on the error.
5. Public use of the fields: `app/page.tsx` and `app/i/[code]/page.tsx` (`t.invited(...)`, `t.title(...)`, the `rows` array with `clothingSize`, `RacingCar` props). `app/i/[code]/household-questions.tsx` mentions `childName` only as a children-name string, not the setting.
6. `lib/i18n.ts`: `title`, `invited`, `age`, `ageValue`, `clothingSize` take or label these fields. Rewrite or delete (and the Spanish copy, `typeof en` forces both to match).
7. Defaults in `lib/invitations.ts` (starting message) refer only to `{event}`, so they need no field change; see B8.
8. Remove the field names from every test and fixture: `grep -rnE "childName|childFirstName|childAge|clothingSize|emblem|\.theme" lib app e2e`.

## E. Features

For each feature the Host switched off, apply the matching block. Run `npm run typecheck` and `npm test` after each block.

### Reply deadline: delete
- `lib/event.ts`: `replyDeadlineDays`, `cleanDeadlineDays`, `replyDeadlineDate`, `replyDeadlinePassed`, the `reply_deadline_days` column in the table and the INSERT.
- `lib/replies.ts`: `repliesOpen` (and its use in the submit path and the personal-link path, where the `"closed"` outcome is returned), the `"closed"` outcome in `SubmitOutcome`, and the `deps.now` clock if nothing else uses it. `lib/reply-http.ts`: the `closed: 403` entry. `app/api/*/route.ts`: any handling of `closed`.
- `app/page.tsx` and `app/i/[code]/page.tsx`: the `deadline` / `open` variables, the "RSVP by" row (`t.rsvpBy`) and the closed-replies branch. `app/i/[code]/personal-reply-form.tsx`: `ClosedReply` and the `closed` state. `app/i/[code]/reply-summary.tsx`: the `closed` prop. `app/rsvp-form.tsx`: the `closed` error text.
- `app/admin/settings/page.tsx` and `actions.ts`: the "Reply deadline" input and `replyDeadlineDays`. The "Time zone" input only matters for the deadline and the calendar file; keep it if the calendar stays.
- `lib/invitations.ts`: the `{deadline}` placeholder, its `values.deadline` and the sentence in each starting template.
- `lib/i18n.ts`: `rsvpBy`, `repliesClosed`, `repliesClosedNote`, `tbd` only if nothing else uses it.
- Tests: delete `e2e/reply-deadline.spec.ts`; remove the deadline cases from `lib/event.test.ts`, `lib/replies.test.ts`, `lib/invitations.test.ts` (`replyDeadlineDays: 7`, `{deadline}`), `lib/calendar.test.ts`.

### Add to calendar: delete
- Delete `app/add-to-calendar.tsx`, `app/api/calendar/route.ts`, `lib/calendar.ts` and `lib/calendar.test.ts` (first run `grep -rn "lib/calendar" app lib`: only the calendar pieces below import it. `fullPlace` lives in `lib/event.ts` and stays. The rule "the place is hidden until a confident match replies" is enforced elsewhere, in the `location` result of `app/api/rsvp/route.ts`, which stays and must keep working).
- `app/page.tsx` and `app/i/[code]/page.tsx`: the `<AddToCalendar .../>` element and its import. `app/rsvp-form.tsx`: the `ics` / `googleUrl` fields of `Location`, the blob download link (`birthday.ics`) and the buttons that use them. `app/api/rsvp/route.ts`: in the `location` it returns, drop `ics` (from `buildIcs`) and `googleUrl`; keep `place` and `mapUrl`.
- `lib/i18n.ts`: `addToCalendar`, `calendarOther`.
- Tests: remove calendar assertions from `e2e/location-privacy.spec.ts` (keep the privacy assertions about the place).
- The time zone setting stays only if something else uses it; otherwise remove `timeZone` the same way as the deadline.

### Companions: delete
- Delete `app/companion-fields.tsx` and `lib/companions-input.ts` after moving what is still needed. Party size stays (a plain number input "How many people are coming (including you)?" named `partySize`, using `clampPartySize` and `MAX_PARTY_SIZE` from `lib/party.ts`): rewrite `CompanionFields` as a small party-size-only field (or inline it), and drop `readCompanions` and the name-and-kind rows. Keep `readChildren` if Children stay.
- Callers: `app/rsvp-form.tsx`, `app/i/[code]/personal-reply-form.tsx`, `app/admin/host-reply.tsx`, `app/admin/actions.ts` (`readParty`), `app/api/rsvp/route.ts`, `app/api/reply/route.ts`, `app/api/request/route.ts`.
- Display: `app/admin/page.tsx` (`CompanionList`, the `companions` prop), `app/admin/requests/page.tsx` (the companions list), `app/i/[code]/reply-summary.tsx` (the "Coming with you" list).
- `lib/replies.ts`: the `Companion` type, companion validation and the `companion_count` / `companion_incomplete` outcomes (`CompanionProblem`), and the `companions` parameters. The `companions` database columns can stay as unused columns (the `requests` table declares `companions TEXT NOT NULL`, so keep inserting `'[]'` there). `lib/reply-http.ts`: remove the two companion entries. If this turns into rewriting headcount logic, stop at "nothing user-reachable sends or shows companions, and the tests for companions are deleted", and tell the Host nothing else changes for them.
- `lib/i18n.ts`: `errCompanionCount`, `errCompanionIncomplete`, `companionN`, `companionName`, `companionKind`, `adultOrChild`, `adult`, `child`, `companionsLabel` (`adult` and `child` may also serve Children, so grep before deleting).
- Tests: `e2e/helpers.ts` (`fillCompanions`, and the call inside the reply helper), then every e2e spec that calls it or reads `reply-companions`; companion cases in `lib/replies.test.ts` (about 60 mentions) and `lib/invitations.test.ts`.

### A language: delete
See section C.

### Children: hide
Goal: no one can mark a Guest as having children or answer about them; the store code and its tests stay.
- `app/admin/guests/page.tsx`: the "Has children" checkbox (`name="has_children"`) in the shared add/edit form and the "Has children" badge. `app/admin/guests/actions.ts`: `hasChildren` reads (set `false`). `app/admin/requests/page.tsx`: the "Has children" checkbox in the accept-request form and its action in `app/admin/requests/actions.ts`.
- `app/admin/page.tsx`: the "Children" list and "Children counted from ..." line only appear when data exists; leave them. The dashboard still prints "0 adults · 0 children" through `adultsAndChildren(...)` in the "people coming" stat card hint and in the Coming section description; drop the children part of both lines (show only the headcount). The headcount logic in `lib/replies.ts` stays.
- The guest-facing questions (`app/i/[code]/household-questions.tsx`, "And your children?") show only for a Guest with `hasChildren`, so with no checkbox they never appear. Leave the code.
- Hiding means `lib/replies.ts`, its tests and the `children` columns stay unchanged.

### Partner: hide
- `app/admin/guests/page.tsx`: the Partner picker (`name="partner_id"`) and the "Partner: ..." row; `app/admin/guests/actions.ts`: the `partner(data)` reads and `setPartner` calls (leave no partner). `app/admin/requests/page.tsx`: the Partner select in the accept-request form (and `unlinked`). `app/admin/host-reply.tsx`: the "Coming with {partnerName}" checkbox, and the `partnerName` props passed from `app/admin/page.tsx` and `app/admin/invitations/guest-list.tsx`.
- With no Partner links the guest-facing partner question ("Are you coming with ...?") never shows.
- Tests that create partners through the UI (`e2e/household.spec.ts`) cannot run: delete those cases, keep unit tests of the store.

### Smarter matching (Jev) off: nothing to change
With no `TYPESAFE_API_KEY`, `lib/stores.ts` gives the reply store no Jev, so the Shared link matches exact names only and everyone else becomes a Request. Do not set the key, and drop it from `.env.example` and `README.md`. Keep `lib/match.ts` (reword its prompt, B7) so the Host can add a key later.

### Shared link (with Jev and Requests): hide
Goal: guests reply only through their Personal link; no AI key is needed; the store and its unit tests stay.
- `app/page.tsx`: replace the body with a short notice in the theme: "This invitation is personal. Please use the link you were sent (or ask the Host for it)." Keep the hero, the language switch (if any) and the page frame. Remove the `RsvpForm` import. Add `export const dynamic = "force-dynamic";` to the replacement page, otherwise Next prerenders it at build time and the build hits the database (the event settings read).
- `app/i/[code]/personal-reply-form.tsx` imports `app/rsvp-form.tsx` for the "Not you?" button (`t.notYou`, `t.notYouIntro`, which posts to `/api/rsvp` and `/api/request`). Remove that button and its state from the personal form, then delete `app/rsvp-form.tsx` (check `grep -rn rsvp-form app`). Delete any e2e case that clicks "Not you?" (`grep -rn "Not you" e2e`; the Shared-link specs already go below).
- Make `app/api/rsvp/route.ts`, `app/api/request/route.ts` and `app/api/review-contact/route.ts` return a 404 response (`new Response(null, { status: 404 })`) for POST. `app/api/reply/route.ts` (Personal link replies) stays.
- `app/admin/shell.tsx`: remove the "Requests" entry from `tabs`. The `AdminTab` type is derived from `tabs` (`(typeof tabs)[number]["id"]`), so `"requests"` stops being a valid tab. Therefore delete `app/admin/requests/loading.tsx` (it passes `current="requests"` to `AdminLoading`) and, in `app/admin/requests/page.tsx`, call `notFound()` (from `next/navigation`) at the top and change the `current="requests"` passed to `AdminShell` after it to any remaining tab id (the page is unreachable). Leave `app/admin/requests/actions.ts` alone; let typecheck confirm.
- `app/admin/page.tsx`: remove the link "N requests from people not on the list" (to `/admin/requests`), the "Needs review" stat card (then change the summary grid's `lg:grid-cols-5` to 4), and the section "Needs your review" with "The AI couldn't confidently match these replies to the guest list..."; they are Shared link only. Keep `replyStore.listRequests()` out of the page if nothing else uses it.
- Do not touch `lib/match.ts` beyond wording (B7), and do not set `TYPESAFE_API_KEY` anywhere. The Jev client is created on first use, so a copy with no key runs normally.
- `.env.example` and `README.md`: drop the `TYPESAFE_API_KEY` line and the Shared link description.
- Tests that use the Shared link page: `e2e/shared-link.spec.ts`, `e2e/review.spec.ts`, `e2e/requests.spec.ts`, `e2e/location-privacy.spec.ts`, the Shared link cases in `e2e/layout.spec.ts`, and the helper `replyOnSharedLink` in `e2e/helpers.ts` that other specs may call. Delete the specs that are only about the Shared link, rewrite shared cases in other specs to use a Personal link (see how `e2e/personal-link.spec.ts` does it), and add one small e2e test that `/` shows the notice. Keep every unit test (`lib/replies.test.ts` covers Jev and Requests with a fake model).

## F. Docs

1. `README.md`: rewrite for the event. Say what the app is, who it is for, how guests reply, what the Host does in `/admin`, how to run it locally (`npm install`, `cp .env.example .env.local`, `npm run dev`), tests, and (if deployed) the live link is not stored here (the Host keeps it). Remove the "Make it yours" section and the car-birthday example text. Keep the MIT licence line.
2. `GLOSSARY.md` and `docs/adr/`: change only if a term changed or a feature's existence changed a definition (for example, delete the Companion entry if Companions were removed, or mention Shared link is off). If you rename a term, rename it everywhere (`grep -rn`). Do not rewrite ADR history; add a new ADR only for a real decision.
3. `CLAUDE.md` and `AGENTS.md`: leave the Next.js block in `AGENTS.md` as is. You may delete the pointer paragraph to this skill in `AGENTS.md` only if the Host asks for it (keeping it lets later agents find the re-run steps).
4. `package.json`: set `name` to the event. Its `"license"` field says `UNLICENSED` while `LICENSE` is MIT; leave the licence alone.
5. `.scratch/customize-event/` holds the template's planning notes; leave them.### Companions: delete (the user-reachable parts)
Scope in plain words: UI, input parsing and e2e tests go. The Companion code in `lib/replies.ts` and its unit tests (`lib/replies.test.ts`) may stay, apart from the one rule change below. Do not rewrite headcount logic.
- Party size stays: a plain number input named `partySize` ("How many people are coming (including you)?", using `MAX_PARTY_SIZE` from `lib/party.ts`). Replace `app/companion-fields.tsx` with a small party-size-only component (a wedding trial used `app/party-size-field.tsx`) and delete `app/companion-fields.tsx` and `lib/companions-input.ts` (`readCompanions`, name-and-kind rows). Keep `readChildren` if Children stay (move it out of the deleted file).
- Rule change: `normalizeParty` in `lib/replies.ts` requires `partySize - 1` named Companions. Make it accept an empty list: `if (given.length > 0 && given.length !== r.partySize - 1) return { ok: false, problem: "companion_count" }`. Named lists are still validated. Owner decision: with Companions off, a Party size above 1 with no names is accepted. Then fix the tests that assert `companion_count` for an empty list (`lib/replies.test.ts`; grep `companion_count` in `lib` and `e2e`) and add one test for the accepted empty list.
- Callers: `app/rsvp-form.tsx` (if the Shared link stays), `app/i/[code]/personal-reply-form.tsx`, `app/admin/host-reply.tsx`, `app/admin/actions.ts` (`readParty`), `app/api/rsvp/route.ts`, `app/api/reply/route.ts`, `app/api/request/route.ts`: stop reading or sending companions.
- Display: `app/admin/page.tsx` (`CompanionList`, the `companions` prop), `app/admin/requests/page.tsx` (the companions list), `app/i/[code]/reply-summary.tsx` (the "Coming with you" list).
- Database: the `companions` columns stay (the `requests` table declares `companions TEXT NOT NULL`, so keep inserting `'[]'`). `lib/reply-http.ts` entries for `companion_*` may stay.
- `lib/i18n.ts`: `errCompanionCount`, `errCompanionIncomplete`, `companionN`, `companionName`, `companionKind`, `adultOrChild`, `adult`, `child`, `companionsLabel` may stay as dead strings (`adult` and `child` may also serve Children, so grep before deleting any).
- E2E: `e2e/helpers.ts` (`fillCompanions` and the call inside the reply helper), then every e2e spec that calls it or reads `reply-companions` (for example `e2e/reply-deadline.spec.ts`, `e2e/personal-link.spec.ts`).


