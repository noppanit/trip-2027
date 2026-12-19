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
  prep?: { decisions[], book: [{ what, when }], checklist[], weather }, // final "Plan & book" card
  stops: [{ name, nights, blurb, lat?, lon?, hotel?, options? }], // lat/lon: route map; hotel: { name, url, about }; options: same shape, a shortlist
  days:  [{ base, title, photo, slots, eat, tip, move?, hidden? }] // base must equal a stop name (or "Home"); move: { from, to, how }
                                                  // hidden: [{ title, note, book }] luxury "hidden experiences", collapsed until tapped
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

Open `/#/italy/1`, `/#/egypt/7`, swipe/arrow through, open the grid, and confirm no console errors. Edge cases that must keep working: `#/italy/99` clamps to the last card (the Plan card, if the trip has `prep`), `#/unknown` falls back to home, editing the hash within a trip jumps without re-rendering.

## Workflow: PR, merge, deploy (standing approval)

The owner has given standing approval for agents to ship changes end to end. **Always merge your own PRs. Don't ask the owner before merging, and don't leave PRs open waiting for review.** For every change:

1. **Branch** from the latest `main`, one change per branch (e.g. `add-florence-hotel`). Never push to `main` directly.
2. **Check** your work (section above). Don't open a PR with failing checks.
3. **Open a PR** with a short description: what changed and how it was tested.
4. **Merge it yourself, right away**, once your checks pass. If the PR's GitHub Actions run fails only because the Cloudflare secrets aren't set, merge anyway and mention it in your report; if it fails for any other reason, fix it first. Use a regular merge, then delete the branch. If a PR builds on another open PR, merge them in order.
5. **Deploy happens automatically**: merging to `main` triggers `.github/workflows/deploy.yml`, which runs `wrangler deploy`. Confirm the run succeeded in the Actions tab. If the workflow is missing or its secrets (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`) aren't set, tell the owner to run `npx wrangler deploy`. Don't try to set secrets yourself.
6. **Report** back: PR link, merge commit, and whether the deploy run passed.

Merging never needs approval. What still needs the owner's OK is the *content* of a change; ask before making one that does any of these:
- anything that breaks the Privacy or Photos rules above;
- deleting content the owner wrote (days, stops, hotels), as opposed to editing it;
- changing the deploy workflow, `wrangler.jsonc`, secrets, repo settings or visibility;
- adding dependencies, a build step, or external scripts;
- force-pushing or rewriting history on `main`.

If a merge conflicts or a deploy fails, stop and report rather than retrying blindly.

Never commit secrets, `.dev.vars`, or `node_modules/`.
