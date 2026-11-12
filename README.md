# Mobixa Portfolio

An animated portfolio site for the Mobixa e-commerce project, with an admin panel to manage photos, videos and content.

**Stack:** React (Vite) · Tailwind · framer-motion · Express · MongoDB Atlas (mongoose) · local file uploads. All JavaScript.

## Structure

```
.github/workflows/ci.yml   build check
backend/                   Express API
  app.js                   middleware + routes
  routes/                  public, auth, admin, media, categories
  models/                  mongoose models
  lib/                     db, auth, validators, file storage, helpers
  .env.example             copy to .env and fill in
  scripts/seed.js          creates the admin user + default content
frontend/                  React app (Vite)
  src/pages/               home + admin pages
  src/components/          portfolio + admin components
uploads/                   photos and videos added from the admin (created automatically)
server.js                  entry point (API, and serves frontend/dist outside Vercel)
vercel.json                Vercel build + routing
```

## Run locally

```bash
npm install
npm --prefix frontend install
cp backend/.env.example backend/.env   # then fill in every value
npm run seed                # creates the admin user, default content and categories
npm run dev                 # API on http://localhost:5000
npm run dev:frontend        # site on http://localhost:5173 (proxies /api to :5000)
```

Or build once and serve everything from one port: `npm run build && npm start` → http://localhost:5000.

- `AUTH_SECRET`: at least 32 random characters (`openssl rand -base64 32`).
- `ADMIN_PASSWORD` must be at least 12 characters. Remove it from `backend/.env` after seeding.
- Sign in at `/admin/login`. Re-running `npm run seed` never overwrites existing content or the admin password.
- Without `MONGODB_URI` the public site shows built-in sample content.

## Services

**MongoDB Atlas**: free cluster, a database user, network access.

## Adding photos and videos

In **Admin → Media** choose files from your computer (JPG/PNG/WebP up to 10 MB, MP4/WebM up to 100 MB). They are saved in `uploads/` on the server and appear as drafts; add alt text, then publish. For long videos use **Add YouTube / Vimeo link**. Back up `uploads/` along with the database.

## Deploy to Vercel

Import the repo and add the variables from `backend/.env.example`. `vercel.json` builds `frontend/` as static files and runs `server.js` for `/api/*`.

**Note:** Vercel's filesystem is read-only, so uploading files from the admin does not work there (YouTube/Vimeo links still do). Run on a normal server (VPS, Render, Railway with a disk) to use file uploads.

## Security notes

- One admin account; httpOnly session cookie, 12 hours, signed out everywhere when the password changes.
- Login is rate-limited (5 failures → 15-minute pause). State-changing requests must come from the site's own origin.
- Uploads are checked for type and size before they are saved, and need an admin session.
- External videos are limited to YouTube and Vimeo.
