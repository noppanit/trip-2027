# trip-2027

A flip-through itinerary site for two 2027 trips: **Italy** (Venice → Florence → Umbria) and **Egypt** (Cairo → Luxor → Nile → Aswan).

Plain HTML, CSS and JavaScript. There's no build step: everything in `public/` is served as-is by Cloudflare's free static hosting.

## Layout

```
public/          the site (served as-is)
  index.html     the page
  assets/        css, js, trip data
wrangler.jsonc   Cloudflare config (static assets only, no server code)
```

To edit the itinerary, change `public/assets/trip.js`. No other code changes needed.

## Run locally

```sh
npm install
npm run dev        # http://localhost:8787
```

## Deploy to Cloudflare

### Option A: automatic deploys from GitHub (recommended)

One-time setup in the Cloudflare dashboard:

1. **Workers & Pages → Create → Import a repository**, then pick `noppanit/trip-2027`.
2. Build settings:
   - Build command: *(leave empty)*
   - Deploy command: `npx wrangler deploy`
   - Non-production branch deploy command: `npx wrangler versions upload`
3. Save and deploy.

After that:

- Every **PR** gets its own preview URL, posted as a comment on the PR.
- Every **merge to `main`** deploys to production.

Custom domain: in the Worker → **Settings → Domains & Routes → Add → Custom domain**, enter `trip.noppanit.com`. The DNS record is created for you since `noppanit.com` is already on Cloudflare.

### Option B: deploy from your laptop

```sh
npx wrangler login     # once, opens the browser
npx wrangler deploy    # deploys public/ to https://trip-2027.<your-subdomain>.workers.dev
```

## Privacy

The repo is public, so the site leaves out the budget, points plan and exact dates. `robots.txt` and an `X-Robots-Tag` header ask search engines not to index the live site. To make the live site private, put it behind **Cloudflare Access** (free up to 50 users): Zero Trust → Access → Applications → add `trip.noppanit.com` and allow only your email addresses.

## Photos

Day photos are freely licensed images from Wikimedia Commons, hotlinked with the author and license shown on each photo (tap the credit to see the source). They're listed in `public/assets/photos.js`. To use your own, drop a file in `public/assets/img/` and point `src` at `/assets/img/your-photo.jpg`. If a photo fails to load, the day falls back to painted art.
