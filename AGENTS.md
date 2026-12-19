# AGENTS.md

Guidance for any coding agent (Claude Code, Codex, Copilot, Cursor, etc.) working in this repo. `CLAUDE.md` imports this file, so keep everything agent-facing here.

## What this is

A flip-through itinerary website for two 2027 trips: **Italy** (Venice → Florence → Castello di Reschio) and **Egypt** (Cairo → Luxor → Al Mourad dahabiya on the Nile → Aswan). Each trip is a deck of full-screen day cards you swipe or arrow through.

Plain HTML, CSS and vanilla JavaScript. **No framework, no bundler, no build step.** Everything in `public/` is served as-is by Cloudflare Workers Static Assets. Keep it that way unless the owner asks otherwise.

## Layout

```
public/
  index.html          shell page; loads the three scripts below in order
  assets/trip.js      ALL itinerary content (window.TRIPS). Edit this for content changes.
  assets/photos.js    photo library keyed by each day's `photo` field (window.PHOTOS)
  assets/app.js       rendering, hash router, deck navigation
  assets/styles.css   all styles; themes via [data-theme="italy" | "egypt"]
  404.html, robots.txt, _headers, favicon.svg
wrangler.jsonc        Cloudflare config (static assets only, no Worker script)
.github/workflows/    GitHub Actions deploy (prod on merge to main, preview on PRs), if present
```

## Data model (`public/assets/trip.js`)

```js
TRIPS[id] = {
  id, name, kicker, tagline, nights, theme,       // theme: "italy" | "egypt"
  stops: [{ name, nights, blurb, hotel? }],       // hotel: { name, url, about }
  days:  [{ base, title, photo, slots, eat, tip }] // base must equal a stop name (or "Home")
}
slots: [{ when, what, note }]                     // when: "Morning", "Afternoon", "All day", "Or", ...
```

- `day.base` must match a `stops[].name` exactly. The route strip and stop boxes key off it.
- `day.photo` is a key into `PHOTOS`, or `null` for painted fallback art.
- Adding a day or stop needs no code change, only data.

## Rules

### Privacy (the repo is public)
- **Never add** budgets or prices paid, credit-card or points/miles balances, booking or confirmation numbers, passport details, travellers' names, or exact travel dates. Month-level only ("September 2027").
- The source plan is a private spreadsheet in the owner's Google Drive. Don't copy it, or anything from it on the list above, into the repo.
- Keep `noindex` in `index.html`, `robots.txt` and `_headers`.

### Photos
- Use only freely licensed images (Wikimedia Commons, or the owner's own files under `public/assets/img/`).
- Every Commons photo needs `credit` ("Author · License") and `page` (its Commons file page). The card renders the credit; that's how the CC license is satisfied.
- Get URLs and licenses from the Commons API (`prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1600`). Don't guess file names.
- No hotel marketing photos or other copyrighted images, even if a hotel is linked.

### Code
- Anything interpolated into `innerHTML` goes through `esc()` in `app.js`. Links from data must be `http(s)` only (see the hotel link check).
- Images must degrade: the painted `.art` layer sits under every `<img>`, and `onerror` removes the image and its credit.
- Keep `prefers-reduced-motion` support and keyboard navigation (←/→, Home/End, `g` for grid, Esc) working.
- Mobile first-class: check 390×844 as well as desktop.
- No new dependencies or external scripts beyond Google Fonts without asking.

## Check your work

```sh
node --check public/assets/*.js                        # syntax
python3 -m http.server 8080 -d public                  # or: npx wrangler dev
npx wrangler deploy --dry-run                          # config + assets validate
```

Open `/#/italy/1`, `/#/egypt/7`, swipe/arrow through, open the grid, and confirm no console errors. Edge cases that must keep working: `#/italy/99` clamps to the last day, `#/unknown` falls back to home, editing the hash within a trip jumps without re-rendering.

## Workflow

- **Small PRs, one change each**, branched from `main`. Don't push to `main` directly.
- PR description: what changed, how it was tested.
- Merging to `main` deploys to production (GitHub Actions, needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repo secrets). Manual fallback: `npx wrangler deploy`.
- Never commit secrets, `.dev.vars`, or `node_modules/`.
