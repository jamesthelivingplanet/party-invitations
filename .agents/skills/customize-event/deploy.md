# Deploy: put the app online

Do this only after the Host approved the look (SKILL.md, Step 4). Offer the three options in plain words, recommend the first, and let the Host choose.

## Rules for every option

- The Host never types or pastes a password, token or key into the chat. You run the CLI's own login (it opens a browser page where the Host signs in), and you set secrets with the CLI's env or secrets command, reading the value from a shell variable or standard input that you generated. Do not echo secrets into the chat or into files that are committed. The files `.env*`, `.vercel` and `local.db*` are git-ignored; check `git status` before committing.
- If a CLI is not installed, install it the way its own documentation says (`npm install -g <name>` or the project's installer) after telling the Host. If you cannot install tools, give the Host the install link and wait.
- A browser login needs the Host at a screen. If the machine has no browser, the CLI prints a URL or code; give it to the Host to open on their own phone or laptop. Then run the whoami command to confirm the login worked.
- State costs before creating anything. Free tiers change: tell the Host what is written below, and that current limits are on each provider's pricing page (give the link). Never add a payment card, upgrade a plan, or buy anything on the Host's behalf. If a step asks for a card, stop and ask.
- Generate the admin password yourself: `openssl rand -base64 24`, kept in a shell variable. Show it to the Host once, in the chat, with: "Save this in a password manager now. I will not show it again." The Host types it into `/admin` to log in. Set it as `ADMIN_PASSWORD` through the CLI. (If `openssl` is missing, use `node -e "console.log(require('crypto').randomBytes(18).toString('base64'))"`.)
- TypeSafe is needed only if the Host chose smarter matching for the Shared link. Without a key the Shared link still works, matching exact names only (see `lib/stores.ts`). If they chose it, ask the Host to create an account and an API key at https://typesafe.ai (docs: https://docs.typesafe.ai/) and then set `TYPESAFE_API_KEY` by having the Host run the CLI's env command in their own terminal, where the value is typed into a hidden prompt (for example `vercel env add TYPESAFE_API_KEY production`) and never appears in the chat. Otherwise skip it: no TypeSafe account, no key.
- Environment variable names the app reads: `ADMIN_PASSWORD` (always), `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` (the database; see `lib/db.ts`, which falls back to a throwaway `file:local.db` when they are unset), `TYPESAFE_API_KEY` (optional: smarter matching on the Shared link).
- Set no secret in `vercel.json`, `fly.toml` or any committed file.
- End every option the same way, see "Final check".

## Option 1 (recommended): Vercel + Turso

What it is: Vercel hosts the website; Turso hosts the database. Both are services; nothing for the Host to run.

Cost: both have a free plan at the time of writing. Vercel's free "Hobby" plan is for personal, non-commercial use; a paid event business should use a paid plan. Turso has a free plan with a limited database size and monthly reads and writes, far more than one event needs. Neither should charge unless the Host upgrades; neither needs a card to start (if one asks, stop and check with the Host). Pricing: https://vercel.com/pricing and https://turso.tech/pricing.

Steps:
1. Sign-ups (the Host does these in a browser): https://vercel.com/signup (choose the free Hobby plan, sign up with email or GitHub) and https://turso.tech (sign up with GitHub or email).
2. Install the CLIs if missing: `npm install -g vercel`, and Turso's from https://docs.turso.tech/cli/installation.
3. Vercel login: `vercel login` (follow the browser prompt), then `vercel whoami` and show the Host the account name to confirm.
4. Turso login: `turso auth login` (browser; on a machine with no browser use `turso auth login --headless` and give the Host the URL), then `turso auth whoami`.
5. Create the database: `turso db create <short-event-name>` (lowercase letters, numbers and dashes). If it asks for a region, pick the one nearest the Host's guests (list: `turso db locations`). Get its URL: `turso db show <name> --url`. Create a token without printing it to the chat: `TOKEN=$(turso db tokens create <name>)`. Keep both in shell variables.
6. `vercel.json` pins functions to the `sfo1` (San Francisco) region. Ask the Host where most guests live, then either change `regions` to the nearest Vercel region id (see https://vercel.com/docs/regions) or delete the file to let Vercel choose. Keep the database region close to it.
7. Link the project: `vercel link` (create a new project, accept the detected Next.js settings; if it asks about a team, choose the Host's personal account). Run `vercel link --help` if a prompt looks different.
8. Set the secrets with the CLI, feeding the values from your variables on standard input (never as command-line arguments and never printed):
   - `printf %s "$ADMIN_PASSWORD" | vercel env add ADMIN_PASSWORD production`
   - `printf %s "$TURSO_URL" | vercel env add TURSO_DATABASE_URL production`
   - `printf %s "$TOKEN" | vercel env add TURSO_AUTH_TOKEN production`
   If `vercel env add` asks questions, run `vercel env add --help` and answer them. Check names with `vercel env ls` (it lists names, not values).
9. Deploy: `vercel deploy --prod`. The CLI prints the production URL (`<project>.vercel.app`).
10. Then the Final check.

## Option 2: one host with a persistent disk (Fly.io)

What it is: one small always-on server with a disk, and the SQLite database is a file on that disk. Choose this if the Host does not want to use Vercel or Turso. Railway and Render offer something similar: Railway (https://railway.com) has a CLI and volumes but only a small trial credit before a monthly fee, and Render (https://render.com) needs a paid instance to attach a disk. The steps below are for Fly because its CLI and volumes are the simplest to describe exactly; for Railway or Render, follow their own documentation using the same two ideas: mount a disk, and point `TURSO_DATABASE_URL` at a file on it.

Cost: Fly has no permanent free plan for new accounts; it is pay-as-you-go, with a small trial or credit that changes over time. A single small machine with a 1 GB volume is typically a few dollars a month. It asks for a payment card at sign-up. State this to the Host and get a clear yes before going on. If they would rather not pay, go back to Option 1. Pricing: https://fly.io/docs/about/pricing/.

Why the database path must change: `lib/db.ts` opens `process.env.TURSO_DATABASE_URL ?? "file:local.db"`. A relative `file:local.db` lives in the app's own folder, which on a server is rebuilt on every deploy and is lost. The fix needs no code change: set `TURSO_DATABASE_URL` to a file on the mounted volume, for example `file:/data/app.db`, and leave `TURSO_AUTH_TOKEN` unset. Confirm before deploying that `lib/db.ts` still has that line (`grep -n TURSO lib/db.ts`).

Steps:
1. Sign-up in a browser: https://fly.io/app/sign-up. Install `flyctl` from https://fly.io/docs/flyctl/install/ if missing.
2. `fly auth login` (browser), then `fly auth whoami`.
3. In the repository run `fly launch --no-deploy` (it detects Next.js, writes `fly.toml` and a `Dockerfile`; run `fly launch --help` if a flag is rejected). Choose a short app name, and the region nearest the Host's guests. Do not accept a Postgres, Redis or any add-on it offers. Make sure `fly.toml` and `Dockerfile` do not contain secrets, and that the build output `.next`, `node_modules` and `*.db*` files are not copied into the image (check `.dockerignore`).
4. Create the volume in the same region as the app: `fly volumes create data --size 1 --region <region>`. A volume attaches to one machine only, so keep exactly one machine: `fly scale count 1` (see `fly scale --help`).
5. Mount it and set the non-secret database path in `fly.toml`:
   ```
   [mounts]
     source = "data"
     destination = "/data"

   [env]
     TURSO_DATABASE_URL = "file:/data/app.db"
   ```
6. Set the admin password as a secret from your shell variable, so the value never enters the chat: `fly secrets set ADMIN_PASSWORD="$ADMIN_PASSWORD"`. Check names with `fly secrets list`. If the Host chose smarter matching, the Host runs `fly secrets set TYPESAFE_API_KEY=...` in their own terminal. If `fly secrets set --help` shows another form, use it.
7. Deploy: `fly deploy`. If the build fails because it cannot reach the database, tell the Host and read the error; this was not verified for the template, so read the error and tell the Host.
8. The URL is `https://<app>.fly.dev` (`fly status` or `fly open`). Then the Final check. Also check that data survives: add a test guest in `/admin/guests`, run `fly deploy` again, and confirm the guest is still there; then delete the test guest.

## Option 3: self-host (untested)

Mark this as untested to the Host. It means running the app on a computer or server the Host looks after (a home server or a rented one). The Host must keep it on, reachable from the internet (or their tailnet/network), and updated, and put HTTPS in front of it.

1. On the machine: `npm install`, `npm run build`, then run `npm start` with the environment set: `ADMIN_PASSWORD` (and `TYPESAFE_API_KEY` if the Host chose smarter matching), and `TURSO_DATABASE_URL=file:/path/outside/the/repo/event.db` (a folder that is backed up). `PORT` sets the port (Next.js reads it).
2. Keep it running with the system's service manager (for example a systemd unit or a Docker restart policy). Put a reverse proxy with HTTPS (Caddy is simple) in front.
3. Cost: whatever the machine and its internet cost. Nothing else.
4. Then the Final check against the public address.

## Final check (every option)

1. Open the live URL in a real browser (or fetch it with `curl -sSI`, then a headless browser check). Confirm the home page (`/`) loads: with Shared link on, the reply form; off, the "use your personal link" notice. Confirm `/admin` loads the login page, log in with the generated password, and confirm the Event settings tab loads.
2. Confirm a Personal link opens: add one guest in `/admin/guests`, open its link (`<url>/i/<code>`) and look at the Invitation page. Delete the test guest afterwards.
3. If anything fails, read the provider's logs (`vercel logs`, `fly logs`) and fix it before telling the Host it is live.
4. Tell the Host the URL, and that it is on the provider's free address.

## Optional: the Host's own domain

Offer once: "Your link is `<free url>`. If you own a web address (for example `ourwedding.com`) or want to buy one, I can put the invitation there. A domain costs money every year (about 10 to 20 dollars) and is bought at a registrar, not from us. Want to?" If no, stop here.

If yes:
1. The Host buys or already has the domain at a registrar of their choice (they do this themselves; never enter payment details for them).
2. Add it to the host:
   - Vercel: `vercel domains add <domain> <project>` (or `vercel alias`), then follow the DNS records it prints. Check with `vercel domains inspect <domain>`. Run `vercel domains --help` if the form differs.
   - Fly: `fly certs add <domain>`, then `fly certs show <domain>` prints the DNS records to create.
   - Self-host: point an `A` record at the machine's address and configure the reverse proxy for the name.
3. The Host adds the DNS records the CLI printed in their registrar's DNS settings (copy-paste records, no secrets). DNS can take minutes to hours.
4. When it resolves, open `https://<domain>` and `https://<domain>/admin` and confirm both load. Personal links are built from the address the admin page is opened on, so tell the Host to open `/admin` on the new address before copying or sharing invitations; links already sent keep the old address.
