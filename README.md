# 4TP website

The site of 4TP (4 The People), a company in Dubai that makes business software, builds websites and
runs digital marketing. The home page says who the company is; the products have their own page. The
software is sold as eight packages (typing centre, restaurant, retail, van sales, mobile shop, construction,
warehouse, books) and add-ons that sit on top (BYTE AI, CRM, AI connectors, e-invoicing, cheques,
Scan Studio, custom software).

The theme is light: a grey-lilac page, white cards, black pill buttons and one pastel colour per
business (`tone` in the data, `.is-lilac` and the rest in `src/styles/base.css`). The logo is the
4TP wordmark from the app's sidebar.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run price-list  # make the price list PDF again, after changing a price
npm run deploy   # build for GitHub Pages and push it to the gh-pages branch
```

Live: https://ledgerly111.github.io/4thepeople/

## Where things are

- `src/data/packages.js` is the list of packages, add-ons and what every package includes. The
  long copy for each page is in `products.js` and `moreProducts.js`.
- `src/data/prices.js` is the only place with prices: what customers pay, in dirhams, before VAT. The
  pages, the calculator and the PDF price list all read it. This repository is public, so costs,
  margins and provider terms never go in it. After a change run `npm run price-list`, which writes
  `public/4tp-price-list.pdf` with Chrome.
- `src/data/plans.js` has the packages as plans, the three e-invoicing plans, the deadlines and the
  feature comparison. `src/data/company.js` has what the website and marketing services include, and
  the Startup plans.
- `src/lib/quote.js` turns a visitor's choices into the lines and totals of `/know-your-prices`
  (`src/pages/KnowPrices.jsx`, with the meter in `src/ui/Dial.jsx`). `src/lib/quotePdf.js` writes
  their own price as a PDF, on their device.
- `src/ui/Money.jsx` shows an amount with the UAE dirham symbol of the Central Bank. Its rules: left
  of the number, as tall as the digits, one plain colour, and never next to the letters AED.
- `src/art/` is for pictures. Add one with a name from its README and it replaces the drawn tile
  that keeps its space.
- `src/films/` holds the 3D films: two shapes for each business and add-on (`wide` for desktop,
  `square` for phones and package pages) and `morning`, the dashboard that greets every business in
  turn. `src/data/films.js` has their steps and figures, which are made up. `src/ui/Film.jsx`
  plays them: silent, in a loop, only while on screen, with a pause button.
- `films/` is the studio that shoots them. Visitors never download any of it. See below.
- `src/phone/` is the phone site, used below 860px: home, products, pricing, BYTE chat, package
  page and the tab bar. `src/pages/` has the desktop versions. A visitor loads one of the two.
- `src/sections/` are parts used on several pages: company, services, plans, e-invoicing,
  add-ons, features, the form.
- `src/shell/` is the frame round every page: sidebar, header, footer.
- `src/ui/` has the shared parts: buttons, titles, picture spaces, icons.
- `src/lib/plan.jsx` remembers what a visitor chose in the calculator and added to their
  request.
- `src/styles/` is plain CSS, split the same way as the folders above.

## Shooting the films

Every film is a small 3D stage in `films/scenes/`, made of the models in `films/parts.js` and the
shapes in `films/kit.js`. To watch one while changing it, run `npx vite films` and open
`/?film=retail&shape=square`. To put the change on the site:

```bash
npm run films video retail square   # one film, one or two minutes
npm run films all                   # all of them, about an hour
```

This needs Google Chrome and an ffmpeg with libx264 (set `FFMPEG` to its path if it is not
installed). Shoot one film at a time: two at once run out of memory on an 8 GB computer.

A film file starts at the moment its cover shows (`still`), so playing begins without a jump. The
site fetches the whole file, about 1 MB, before it plays: iPhones refuse a video from a server that
cannot send it in pieces, and Cloudflare Pages is one of those.

## Keeping phones smooth

The old phone page scrolled at 9 frames a second on a slowed-down test phone; this one holds 56 to
60. What made the difference: no blur, no particles, nothing tied to scrolling, animations that
only move or fade, short screens, and 3D as ready-made video, never drawn on the phone.

The request form opens the visitor's email app, addressed to hello@4tp.ae. There is no backend.
