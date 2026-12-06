# Cozy Nest — small space decor blog

Astro 7 + Keystatic (admin portal) + Netlify. Niche: small space home decor (US/UK/EU audience, Pinterest + Google traffic, AdSense → Mediavine).

## Run locally

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- Admin: http://localhost:4321/keystatic (local mode — saves files on your disk)

## Write a post

1. Open `/keystatic` → **Blog Posts** → **+**.
2. Fill title, meta description, category, cover image (1200×800) and Pinterest image (1000×1500).
3. Write the article and click **Save**.
   - Locally: the `.mdoc` file is created in `src/content/posts/`; commit and push.
   - On the live site: Keystatic commits straight to GitHub and Netlify rebuilds in ~1 minute.

## Deploy on Netlify (free, ads allowed)

1. Netlify → Add new site → Import from GitHub → pick this repo. `netlify.toml` already has the build settings.
2. Site settings → Environment variables:
   - `SITE_URL` = your live URL (later your own domain)
   - `PUBLIC_GITHUB_REPO` = `owner/repo` of this repo

(Vercel also works — the config switches adapter automatically — but Vercel's free Hobby plan does not allow ads/affiliate sites.)

## Enable the live admin (Keystatic GitHub mode) — one time

1. Create `.env` with `PUBLIC_KEYSTATIC_STORAGE=github` and `PUBLIC_GITHUB_REPO=OWNER/REPO`, run `npm run dev`, open http://localhost:4321/keystatic.
2. Keystatic shows a **Create GitHub App** button. Follow it; it writes the 4 values below into `.env`.
3. Copy these into Netlify → Environment variables, then redeploy:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`
4. In the GitHub App settings, add the callback URL `https://YOUR-SITE/api/keystatic/github/oauth/callback` and install the app on this repo.
5. Remove `PUBLIC_KEYSTATIC_STORAGE` from `.env` (so local dev saves to disk again). Now `https://YOUR-SITE/keystatic` → **Log in with GitHub**.

Writers need GitHub accounts with write access to the repo.

## Custom domain

Netlify → Domain management → add your domain, then update `SITE_URL` and the GitHub App callback URL.

## AdSense

After approval set `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXX` in Netlify and redeploy. Ad slots appear automatically (home page and in articles). Add `public/ads.txt` with the line Google gives you.

## Pinterest

- Claim your website in Pinterest and paste the `p:domain_verify` meta tag in `src/layouts/Base.astro`.
- Rich Pins work automatically (Open Graph article tags are included).
- `python3 scripts/make_pins.py` makes simple text pins for posts that don't have one; Canva pins with real photos perform better.

## Structure

```
keystatic.config.ts      admin portal fields
src/categories.ts        site categories
src/content/posts/       articles (.mdoc)
src/content/settings.json site name, tagline, links
src/pages/               home, blog, category, legal pages, rss, robots
```
