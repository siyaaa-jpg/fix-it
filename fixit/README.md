# FixIt — Local Home Services Marketplace

Book trusted, background-verified professionals for home services — plumbing,
electrical, cleaning, AC repair, salon at home and more.

- **Frontend:** React 18 + Vite + React Router + Axios + lucide-react
- **Backend:** Express + JWT auth, MongoDB with an automatic in-memory fallback

## Project structure

```
fixit/
├── server/   # Express API (port 5000)
└── client/   # React + Vite app (port 5173)
```

## Run it locally

You need **two terminals** — one for the API, one for the web app.

### 1. Backend (API)

```bash
cd server
npm install
npm start
```

The API runs at `http://localhost:5000/api`. It uses MongoDB if `MONGO_URI`
is set in `server/.env`, otherwise it automatically falls back to a seeded
in-memory store (no database required).

> Using MongoDB? Seed the demo data once with `npm run seed`.

### 2. Frontend (web app)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` → `http://localhost:5000`,
so no extra CORS config is needed in development.

## Demo login credentials

| Role     | Email                | Password      |
| -------- | -------------------- | ------------- |
| Customer | `customer@fixit.dev` | `password123` |
| Provider | `provider@fixit.dev` | `password123` |

The provider account is linked to the electrician profile and shows incoming
bookings in the **Provider Dashboard**.

## Features

- Browse & filter providers by category, price and rating
- Provider profiles with services, photos, badges and reviews
- Multi-step booking flow (service → date/time → address → confirm)
- Live booking status tracking + leave a review after completion
- Provider dashboard to accept and advance incoming jobs
- JWT auth with token persisted in `localStorage`
