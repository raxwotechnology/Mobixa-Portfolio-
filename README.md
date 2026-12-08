# Mobixa Portfolio

> **Proprietary software. All rights reserved. Copyright holder to be confirmed (see [NOTICE](NOTICE)).**
> Unauthorized copying, modification, redistribution, republishing, hosting and commercial use are prohibited without prior written permission, subject to applicable law. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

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
LICENSE                    proprietary licence (all rights reserved)
NOTICE                     authors, ownership status, third-party materials
docs/REPOSITORY_ACCESS.md  GitHub access controls and backups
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

## Copyright and license

Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.

Mobixa Portfolio is proprietary and confidential. It is **not** open source.

**Ownership is not yet confirmed.** The project was written by Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara, and was developed under Raxwo (Pvt) Ltd. There is currently no written copyright assignment between them and the company, so this repository does not claim that the developers, or the company, or both, own it. That has to be settled in writing. See [NOTICE](NOTICE) for what needs confirming.

- **Not allowed without prior written permission** (subject to applicable law): copying, modifying, redistributing, republishing, hosting, selling or any commercial use of this code, design, text or documentation.
- **What is protected:** the original source code, UI design, documentation and other original materials of this project.
- **What is not covered:** third-party packages, fonts, Pexels photos and online services keep their own licences and terms. The Raxwo and Mobixa names and logos, client logos, screenshots and testimonials also need their owners' permission. See [NOTICE](NOTICE).
- **Permission requests:** Dineth Sanjula Weerakodye (primary contact), dinethsanjula647@gmail.com. The contact coordinates requests. Permission has to come from whoever holds the rights, as set out in [LICENSE](LICENSE).
- **Independent development:** the licence protects this project's code and materials. It does not stop anyone from independently building similar software without using them.
- **Governing law:** the laws of Sri Lanka, subject to legal review.

The project has not been registered with, or certified by, any copyright office. Have a lawyer review the [LICENSE](LICENSE) and [NOTICE](NOTICE).

For GitHub access controls and backups, see [docs/REPOSITORY_ACCESS.md](docs/REPOSITORY_ACCESS.md).
