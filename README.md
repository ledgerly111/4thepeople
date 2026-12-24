# 4TP website

The marketing site for 4TP (4 The People): business software for the UAE, sold as packages.
There are eight packages (typing centre, restaurant, retail, van sales, mobile shop, construction,
warehouse, books) and add-ons that sit on top (BYTE AI, CRM, AI connectors, e-invoicing, cheques,
Scan Studio, custom software).

The colours are the dark "ledger paper" theme of ledgerly-react
(`src/styles/ledger-theme.css` there); the logo is the 4TP wordmark from the app's sidebar.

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
- `src/scenes/` holds the animated app screens, one per business, plus `Desk.jsx`, the dashboard
  in the hero. Their figures are made up. They only play while they are on screen.
- `src/pages/DesktopHome.jsx` and `src/pages/MobileHome.jsx` are two separate home pages. Below
  860px the phone one is used: phone hero, stacked package cards, add-on carousel, bottom button.
- `src/pages/PackagePage.jsx` is the page of any package or add-on.
- `src/shell/` is the frame round every page: sidebar, header, phone dock, footer.
- `src/ui/` has the shared parts: buttons, titles, the light beam, particles.
- `src/lib/plan.jsx` remembers which packages a visitor added to their request.
- `src/styles/` is plain CSS, split the same way as the folders above.

The request form opens the visitor's email app, addressed to hello@4tp.ae. There is no backend.
