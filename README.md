# Mobixa Portfolio

An animated portfolio site for the Mobixa e-commerce project, with an admin panel to manage photos, videos and content.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind · framer-motion · MongoDB Atlas (mongoose) · Cloudinary · Vercel

## What you get

- **Public site** (`/`): animated hero, overview, features, filterable gallery with lightbox (images, YouTube/Vimeo, uploaded video), tech stack, contribution, optional results, contact. Without a database it shows built-in sample content, so you can preview it immediately.
- **Admin panel** (`/admin`): sign in, dashboard, media manager (drag-and-drop upload with progress, YouTube/Vimeo links, drag to reorder, edit, publish/hide, delete, featured image), categories, project content editor, settings (contact, social, SEO, change password), activity log, and a "Preview with drafts" page.

## 1. Set up services (about 15 minutes)

1. **MongoDB Atlas**: create a free cluster, a database user, and allow network access (for Vercel use `0.0.0.0/0`). Copy the connection string.
2. **Cloudinary**: create a free account. Copy the cloud name, API key and API secret from the dashboard.

## 2. Run locally

```bash
npm install
cp .env.example .env.local     # then fill in every value
npm run seed                    # creates the admin user, default content and categories
npm run dev                     # http://localhost:3000
```

- `AUTH_SECRET`: generate with `openssl rand -base64 32`.
- `ADMIN_PASSWORD` must be at least 12 characters. Remove it from `.env.local` after seeding.
- Sign in at `/admin/login` with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- Re-running `npm run seed` is safe: it never overwrites existing content or the admin password.

## 3. Deploy to Vercel

1. Push the project to GitHub and import it in Vercel.
2. Add all variables from `.env.example` in **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your final domain). You do not need the `ADMIN_*` values on Vercel; run the seed locally against the same Atlas database.
3. Deploy. Share the public URL with clients.

## Using the admin panel

1. **Media → Choose files**: images (JPG/PNG/WebP, up to 10 MB) and videos (MP4/WebM, up to 100 MB). Uploads go straight to Cloudinary and arrive as **drafts**.
2. **Edit** each item: add a title, **alt text (required for images before publishing)**, caption and category, then **Publish**.
3. For longer videos, use **Add YouTube / Vimeo link** instead of uploading.
4. Drag the handle on a card to reorder (switch to the "All" tab). Tick **Feature in the hero** to show one item in the hero section.
5. **Preview with drafts** shows exactly what visitors will see plus unpublished items. Public pages refresh within seconds of a change (and at most every 5 minutes otherwise).

## Security notes

- One admin account; session is an httpOnly cookie, 12 hours, signed out everywhere when you change the password.
- Login is rate-limited (5 failures → 15-minute pause). State-changing requests must come from the site's own origin.
- Uploads are signed by the server, then verified (format and size) before they are saved; bad uploads are deleted.
- External videos are limited to YouTube and Vimeo.

## Scripts

`dev`, `build`, `start`, `typecheck`, `seed`.

## Notes

- Replace the sample feature/tech copy via **Project content** so it matches the real Mobixa site, and only add **Results** you can back up.
- Make sure you have the right to show the Mobixa branding and any client data in screenshots.
