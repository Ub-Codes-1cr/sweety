# Sweety — Blood Glucose Tracker

A full-stack blood glucose tracker built with **Node.js, Express, PostgreSQL, and React 18 (Vite + Tailwind CSS)**.

### Frontend Structure (`client/`)
- `client/src/screens/LandingScreen.jsx` (`/`) — Landing page with login & registration modal (`POST /api/auth/login`, `POST /api/auth/register`)
- `client/src/screens/TodayScreen.jsx` (`/today`) — Daily readings (`GET/POST/PUT/DELETE /api/readings`)
- `client/src/screens/ReportsScreen.jsx` (`/reports`) — Daily, month-to-date, and monthly reports (`GET /api/reports`)
- `client/src/screens/ScheduleScreen.jsx` (`/schedule`) — Reminder & privacy preferences (stored in `localStorage`)
- `client/public/img/` — Local static images served directly (no base64 or external hotlinks)

## Prerequisites

- Node.js 20+
- PostgreSQL 14+

## Setup

1. **Clone and install dependencies**

   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` in `server/` (or project root) and set your values:

   | Variable | Description | Example |
   | --- | --- | --- |
   | `PORT` | Express API port | `4000` |
   | `DATABASE_URL` | PostgreSQL connection string | `postgres://postgres:postgres@localhost:5432/sweety` |
   | `JWT_SECRET` | Secret used to sign JWTs | `replace-with-a-long-random-secret` |
   | `CLIENT_ORIGIN` | Allowed CORS origin for Vite | `http://localhost:5173` |

3. **Create the database schema**

   ```bash
   cd server
   npm run db:setup
   ```

4. **Seed demo data (optional)**

   Creates `demo@sweety.app` (`demo1234`) with ~40 readings over the past 40 days, plus `empty@sweety.app` (`empty1234`) with 0 readings for testing empty states.

   ```bash
   cd server
   npm run seed
   ```

## Running Locally

Start the API and the Vite dev server in separate terminals:

```bash
# Terminal 1 — API (http://localhost:4000)
cd server
npm run dev

# Terminal 2 — Client (http://localhost:5173)
cd client
npm run dev
```

## Running Tests

```bash
cd server
npm test
```

## API Overview

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | Health check (`{ ok: true }`) |
| `POST` | `/api/auth/register` | No | Register user, returns JWT |
| `POST` | `/api/auth/login` | No | Log in, returns JWT |
| `GET` | `/api/auth/me` | Yes | Current user profile |
| `GET` | `/api/readings` | Yes | List user's readings |
| `POST` | `/api/readings` | Yes | Create reading (4/day, 1/slot, 40–600 mg/dL) |
| `PUT` | `/api/readings/:id` | Yes | Update own reading |
| `DELETE` | `/api/readings/:id` | Yes | Delete own reading |
| `GET` | `/api/reports?type=daily\|mtd\|monthly&date=YYYY-MM-DD` | Yes | Summary stats + readings for range |

## Notes on Assumptions

- **Plain calendar dates**: `reading_date` is stored as PostgreSQL `DATE` (`YYYY-MM-DD`) without timezone conversion.
- **Auth token storage**: JWTs are stored in `localStorage` under `sweety_token`.
- **Database choice**: Uses PostgreSQL with raw `pg` queries (no ORM) rather than MongoDB.
- **Four-a-day & slot uniqueness**: Enforced directly in `schema.sql` via `CHECK (slot IN (...))`, `CHECK (value BETWEEN 40 AND 600)`, and `UNIQUE (user_id, reading_date, slot)`.

## Build Time & Key Insights

**Total Build Time:** ~6 to 6.5 hours across two sessions (Dec 14 & Dec 16, 2026).

1. **Database-enforced invariants:** The 4-a-day cap, valid slot names, and `40–600 mg/dL` range are enforced directly in PostgreSQL (`schema.sql`) via `CHECK` and `UNIQUE (user_id, reading_date, slot)` constraints.
2. **Same-origin API proxy:** Vite proxies `/api` to `http://localhost:4000` in development, while Vercel routes `/api/*` to `api/index.js` in production.
3. **Serverless-safe auth:** Switched from native `bcrypt` to pure-JS `bcryptjs` so Vercel serverless functions bundle cleanly without native C++ builds.
4. **Supabase SSL handling:** Stripped `?sslmode=require` from `POSTGRES_URL` in `pool.js` so `ssl: { rejectUnauthorized: false }` applies cleanly on Vercel.
5. **Ownership on every route:** Every reading `PUT` and `DELETE` scopes the query by `WHERE id = $1 AND user_id = $2`, returning `404` for unauthorized access.
6. **Accurate date math:** Report ranges (`daily`, `mtd`, `monthly`) use plain `YYYY-MM-DD` calendar dates and handle January-to-December year rollovers.
7. **Monolith-to-React refactor:** Replaced a 10.77 MB concatenated HTML file with React 18, `react-router-dom` v6, and compiled Tailwind CSS (`0.92 kB` built `index.html`).
8. **Local static assets:** Extracted all base64 PNGs and external `lh3.googleusercontent.com` images into `client/public/img/` for fast, reliable loading.
9. **Automated test coverage:** `node --test` + `supertest` cover reading validation, report range math, and route ownership (`7/7` passing).
10. **Live deployment:** Hosted at `https://sweety-kenpath.vercel.app` backed by Supabase PostgreSQL.
