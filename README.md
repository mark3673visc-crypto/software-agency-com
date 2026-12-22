# NEXORA — AI Consulting Website (React + Express)

A full-stack website for an AI / business consulting agency.

- **Frontend:** React 18 + React Router, built with Vite (`client/`)
- **Backend:** Node.js + Express REST API (`server/`)
- **Data:** content lives in `server/src/content.js`; form submissions are saved to `server/data/db.json`

```
software-agency-com/
├─ package.json            ← scripts to run everything together
├─ client/                 ← FRONTEND (React)
│  ├─ index.html
│  ├─ vite.config.js       ← forwards /api requests to the backend
│  └─ src/
│     ├─ main.jsx          ← starts React + the router
│     ├─ App.jsx           ← page routes (/, /services, /contact, ...)
│     ├─ api.js            ← fetch helper + useApi() hook
│     ├─ config.js         ← brand name, email, phone, menu links
│     ├─ styles.css        ← all the design (colors at the top)
│     ├─ components/       ← Header, Footer, Sphere, Reveal, Icon, ...
│     └─ pages/            ← one file per page
└─ server/                 ← BACKEND (Express)
   ├─ .env.example         ← PORT and ADMIN_KEY
   └─ src/
      ├─ index.js          ← API routes
      ├─ content.js        ← services, industries, steps, articles
      └─ db.js             ← saves data to a JSON file
```

## Run it

Requires Node.js 20 or newer.

```bash
npm run install:all          # installs root, server and client packages (first time only)
cp server/.env.example server/.env    # then edit ADMIN_KEY if you like
npm run dev                  # starts backend (port 5000) + frontend (port 5173)
```

Open **http://localhost:5173**.

**Windows shortcut:** double-click `start.bat`. It installs packages if needed and opens the browser.

> If PowerShell says *"running scripts is disabled on this system"*, type `npm.cmd` instead of `npm`
> (for example `npm.cmd run dev`), or run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

### Production

```bash
npm run build    # builds React into client/dist
npm start        # Express serves the API and the built site on http://localhost:5000
```

## API

| Method | URL | What it does |
|---|---|---|
| GET | `/api/services` | List of services |
| GET | `/api/services/:slug` | One service |
| GET | `/api/industries` | Industries |
| GET | `/api/steps` | The 5-step process |
| GET | `/api/concepts` | Sample project concepts |
| GET | `/api/posts?category=&q=` | Articles, filtered by category and search text |
| POST | `/api/contact` | Saves a consultation request (validated on the server) |
| POST | `/api/newsletter` | Saves a newsletter email |
| GET | `/api/admin/submissions` | All saved data — needs header `x-admin-key` |

## Admin page

Go to **/admin** (or click "Team sign-in" in the footer) and enter the `ADMIN_KEY` from `server/.env`
(default `change-me`) to see consultation requests and subscribers.

## Ideas for student exercises

1. Change the brand name and colors (`client/src/config.js`, top of `client/src/styles.css`).
2. Add a new service in `server/src/content.js` — it appears on the home page, services page, footer and contact form automatically.
3. Add an article detail page: a `GET /api/posts/:slug` route + a `/insights/:slug` React route.
4. Replace the JSON file in `db.js` with a real database (SQLite, MongoDB, PostgreSQL).
5. Send an email when a contact form is submitted (e.g. with Nodemailer).
