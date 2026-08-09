# TickyBook Admin API

A small backend that lets the Owner Panel on the TickyBook website save
changes **directly to the live site** — no more downloading JSON files and
re-uploading them by hand.

## Why this exists

The website itself is static (plain HTML/CSS/JS) because it's hosted on
Hostinger shared hosting with no PHP/Node support. A browser alone can't
write files to a remote server, so this tiny API sits in between:

1. The Owner logs in here (real server-side password check this time —
   much stronger than the old client-side-only gate).
2. When you click "Save" in the Owner Panel, the browser sends the updated
   JSON (or image) to this API.
3. This API connects to your Hostinger account over **FTP** and writes the
   file directly into `public_html/...`, live, immediately.

Nothing about the actual website changes — it's still the same static site,
still hosted the same way on Hostinger. This API is a separate, small
service that just needs to run somewhere with outbound internet access
(see deployment below).

## Security notes — please read

- The admin password is now checked **server-side** and only its bcrypt
  hash is stored (as an environment variable, never in code). This is a
  real improvement over the previous client-side check.
- This API's FTP credentials are the "keys to the whole site." Treat the
  environment variables below as seriously as your Hostinger password —
  never commit them, never share them, only enter them into your hosting
  platform's environment variable dashboard.
- Login attempts are rate-limited, but this is still a single shared admin
  account with no per-user audit trail — fine for one owner, not meant for
  a team.
- Use a strong, unique password for `ADMIN_PASSWORD_HASH` — generate one
  with `npm run hash-password -- "your-password"`.

## Environment variables

Copy `.env.example` to `.env` for local dev. In production, set these in
your hosting platform's dashboard instead of a file.

| Variable | Description |
|---|---|
| `ADMIN_USERNAME` | Owner login username |
| `ADMIN_PASSWORD_HASH` | bcrypt hash of the owner password — generate with `npm run hash-password -- "your-password"` |
| `JWT_SECRET` | Random secret for signing login sessions — generate with `npm run gen-secret` |
| `ALLOWED_ORIGIN` | Comma-separated list of origins allowed to call this API (must include your live site's exact URL, e.g. `https://tickybook.com`) |
| `FTP_HOST` | Your Hostinger FTP hostname (from hPanel → Files → FTP Accounts) |
| `FTP_PORT` | Only set if non-standard; default is `21` |
| `FTP_USER` | FTP username |
| `FTP_PASSWORD` | FTP password |
| `FTP_SECURE` | `true` for FTPS if your host supports it, otherwise `false` |
| `REMOTE_BASE_PATH` | Web root as seen from the FTP account, usually `/public_html` |
| `PORT` | Port this server listens on (your host usually sets this for you) |

## Local development

```bash
npm install
cp .env.example .env
npm run hash-password -- "yourtestpassword"   # paste result into .env
npm run gen-secret                            # paste result into .env
```

To test without touching your real Hostinger site, run a local mock FTP
server in one terminal:

```bash
npm run dev:ftp-server
```

Then set in `.env`:
```
FTP_HOST=127.0.0.1
FTP_PORT=2121
FTP_USER=devuser
FTP_PASSWORD=devpass
FTP_SECURE=false
```

And in another terminal:

```bash
npm run dev
```

The API runs on `http://localhost:4000` by default.

## Deploying (Render — free tier)

1. Push this `backend/` folder to a GitHub repo (can be the same repo as
   the website, or its own — Render just needs a repo it can build from).
2. Go to [render.com](https://render.com) → New → Web Service → connect
   the repo, set the **root directory** to `backend` if it's in a
   monorepo.
3. Build command: `npm install` — Start command: `npm start`.
4. Under Environment, add every variable listed in the table above, using
   your **real** Hostinger FTP credentials (hPanel → Files → FTP
   Accounts) and a freshly generated `ADMIN_PASSWORD_HASH` / `JWT_SECRET`.
5. Deploy. Render gives you a URL like `https://tickybook-admin-api.onrender.com`.
6. Set `ALLOWED_ORIGIN` to your live site's exact origin (e.g.
   `https://tickybook.com`) — without this, the browser will block the
   Owner Panel's requests.
7. Give that deployed URL to whoever is wiring up the frontend — it goes
   into the website's `VITE_API_BASE_URL` build setting.

(Railway, Fly.io, or any platform that runs a persistent Node process work
the same way — just avoid pure "serverless function" platforms with very
short execution limits, since FTP transfers need a bit more time than a
typical serverless timeout allows.)

## API reference

- `GET /api/health` — returns `{ ok: true }`, useful to confirm it's live.
- `POST /api/login` — `{ username, password }` → `{ token }` (JWT, valid 12h).
- `POST /api/save-json` — auth required. `{ target: "tours"|"offers"|"config"|"fares", data }` → writes `data/<target>.json`.
- `POST /api/upload-image` — auth required, multipart form: `folder` (`tours`|`offers`|`brand`), `filename`, `file` → writes to `assets/img/<folder>/<filename>`.
