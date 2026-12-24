# 4TP website

The marketing site for 4TP (4 The People): business software for the UAE, sold as packages.
There are eight packages (typing centre, restaurant, retail, van sales, mobile shop, construction,
warehouse, books) and add-ons that sit on top (BYTE AI, CRM, AI connectors, e-invoicing, cheques,
Scan Studio, custom software).

The theme is light: a grey-lilac page, white cards, black pill buttons and one pastel colour per
business (`tone` in the data, `.is-lilac` and the rest in `src/styles/base.css`). The logo is the
4TP wordmark from the app's sidebar.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run deploy   # build for GitHub Pages and push it to the gh-pages branch
```

Live: https://ledgerly111.github.io/4thepeople/

## Where things are

- `src/data/packages.js` is the list of packages, add-ons and what every package includes. The
  long copy for each page is in `products.js` and `moreProducts.js`.
- `src/data/plans.js` has the monthly plans, the three e-invoicing plans, the deadlines and the
  feature comparison. There are no prices in this repository on purpose: change `PRICE_SOON` when
  they are public.
- `src/art/` is for pictures. Add one with a name from its README and it replaces the drawn tile
  that keeps its space.
- `src/scenes/` holds the animated app screens, one per business, plus `Desk.jsx`, the dashboard
  in the hero. Their figures are made up. They only play while they are on screen.
- `src/phone/` is the phone site, used below 860px: home, plans, BYTE chat, package page and the
  black tab bar. `src/pages/` has the desktop versions. A visitor loads one of the two.
- `src/sections/` are parts used on several pages: plans, e-invoicing, add-ons, features, the form.
- `src/shell/` is the frame round every page: sidebar, header, footer.
- `src/ui/` has the shared parts: buttons, titles, picture spaces, icons.
- `src/lib/plan.jsx` remembers what a visitor added to their request.
- `src/styles/` is plain CSS, split the same way as the folders above.

## Keeping phones smooth

The old phone page scrolled at 9 frames a second on a slowed-down test phone; this one holds 56 to
60. What made the difference: no blur, no particles, nothing tied to scrolling, animations that
play once after the page comes to rest (`useSettled`) and only move or fade, and short screens.

The request form opens the visitor's email app, addressed to hello@4tp.ae. There is no backend.
