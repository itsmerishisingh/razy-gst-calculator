# RAZY GST Calculator

A GST calculator for India — for shops, freelancers and small businesses who need a clean price breakdown before invoicing. Runs entirely in the browser.

## Features

- All standard slabs (0%, 5%, 12%, 18%, 28%) plus a custom rate
- Two modes: **add** GST to a base price, or **extract** the GST already included in a total
- Correct split: same-state supply shows CGST + SGST, other-state supply shows IGST
- Paise-accurate rounding — the CGST/SGST halves always add up to the GST total
- Indian number formatting (₹1,18,000.00) and a one-click copyable summary for WhatsApp or invoice notes
- Responsive layout, no sign-up, nothing uploaded

> Guidance only — confirm the correct GST slab for your goods or services with a tax professional before invoicing.

## Tech

- Plain HTML, CSS and JavaScript — no build step, no dependencies
- Pure logic in `src/logic.js` (calculation, rounding, formatting), covered by Node tests
- UI wiring in `src/app.js`

## Run locally

```bash
npm start        # serves the folder
# or open index.html in a browser
```

## Test

```bash
npm test         # node --test tests/*.test.js
```

## Project structure

```
index.html      Page markup
styles.css      Styling
src/logic.js    Pure GST logic (browser + Node)
src/app.js      UI wiring
tests/          Node test suite for the logic
```

## Author

Rishi Singh — Full Stack Developer | Product & Brand Designer, building **RAZY** (websites, apps & UI/UX).
Portfolio: https://www.razy.dpdns.org

## Licence

MIT — see [LICENSE](LICENSE).
