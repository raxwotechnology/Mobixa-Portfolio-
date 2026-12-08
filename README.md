# Mobixa Portfolio

> **Proprietary software. Copyright (c) 2026 Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara. All rights reserved.**
> Jointly owned by its contributors. Unauthorized copying, modification, redistribution, republishing, hosting and commercial use are prohibited without prior written permission, subject to applicable law. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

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
NOTICE                     owners, team, ownership notes and third-party materials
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

Copyright (c) 2026 Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara. All rights reserved.

Mobixa Portfolio is proprietary and confidential. It is **not** open source. It is jointly owned by the three contributors above, subject to the ownership rights they agree between themselves in writing.

- **Not allowed without prior written permission** (subject to applicable law): copying, modifying, redistributing, republishing, hosting, selling or any commercial use of this code, design, text, images or documentation.
- **Who may work on the code:** the three contributors, and anyone they authorise in writing (see [NOTICE](NOTICE)).
- **Permission requests:** Dineth Sanjula Weerakodye (primary contact), dinethsanjula647@gmail.com. The primary contact coordinates requests. Permission itself has to come from the owners as set out in [LICENSE](LICENSE).
- **Third-party materials** (npm packages, fonts, Pexels photos, online services, and client logos and media added through the admin) keep their own licences and terms. See [NOTICE](NOTICE).
- **Independent development:** the licence protects this project's code and materials. It does not stop anyone from independently building similar software without using them.
- **Governing law:** the laws of Sri Lanka, subject to legal review.

### Shared ownership needs a written agreement

Contributing code does not automatically transfer a contributor's copyright to the team or to another person, and this README, the LICENSE and the NOTICE do not transfer any rights. Each contributor's rights, who may grant permission and how decisions are made should be confirmed in a written agreement signed by all three. No ownership percentages are stated anywhere in this project, and the project has not been registered with or certified by any copyright office.

The website also says Mobixa is "a product of Raxwo (Pvt) Ltd". If any contributor built it as an employee or contractor of that company, their terms of work may affect ownership. Confirm this in writing too.

The full terms are in [LICENSE](LICENSE). Have a lawyer review them before relying on them.
