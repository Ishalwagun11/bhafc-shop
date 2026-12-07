# BHAFC Shop — Christmas filter concept (React)

A lightweight React (Vite) prototype for the interview task: an always-visible
**"Who is it for?"** filter that narrows the Christmas grid live, without
changing the club's existing Christmas categories.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173/).

- `npm run dev` — start the dev server with hot reload.
- `npm run build` — produce a production build in `dist/`.
- `npm run preview` — serve the production build locally.

## Deploy to GitHub Pages

`vite.config.js` uses `base: './'` so the build works from any sub-path.

```bash
npm run build
```

Publish the `dist/` folder to the `gh-pages` branch (or any static host).

## Structure

- `src/App.jsx` — layout, filter state and product-page routing.
- `src/data.js` — nav, categories, recipients, illustrative products and the
  product-page helpers (labels, price formatting, product code, related items).
- `src/search.js` — the search engine: synonym rings, intent routes, spelling
  correction, match scoring and suggestion ranking.
- `src/components/` — Header, Search, SearchResults, CategoryNav, TypeBar,
  FilterRail, Toolbar, ProductGrid, ProductPage, SizeGuide, Footer.
- `src/index.css` — brand tokens and layout.

## Product page

Clicking any card opens a product page that mirrors the live shop's layout:
breadcrumb, image, name and price, a size-button row (out-of-stock sizes shown
disabled), quantity stepper, Add to Bag, wishlist, payment marks,
Description/Returns tabs with the spec list, and a "You may also like" carousel.

The open product lives in the URL as `?product=<id>`, so it survives a refresh
and the filter state behind it is still there when you go back.

### Size guide (pillar 2 — "Will it fit me?")

The live shop only links its size guide from inside the **Kit** categories, so a
shopper who lands on a jumper, a tee or a junior shirt has no way to check fit.
Here a **Size guide** link sits next to the Size label on *every* clothing
product page and opens a modal with the club's own measurement tables.

- Data: `SIZE_GUIDES` in `src/data.js` is transcribed from
  `shop.brightonandhovealbion.com/page/sizeguide` (note: no hyphen). It carries
  all nine charts — Nike adults/women's/youth/little kids/infants, plus the
  adult and women's fashion and kids fashion tables — with the club's
  disclaimer wording intact.
- Selection: `sizeGuideFor(product)` picks a chart by audience and then takes
  the first chart that actually covers every stocked size, so an adult jumper
  starting at XS gets the Nike adult chart rather than the fashion tee chart.
- Context: the row for the size the shopper has already picked is highlighted
  and labelled *Your size*, and rows for sizes that are out of stock are
  de-emphasised — the chart answers "which row is mine?" rather than dumping a
  table.
- Products with no size choice (one-size accessories, homeware) get no link at
  all, so the affordance never lies.

## Search (pillar 3 — "Find it")

### What the live shop does

- The header form posts to `/search.php` with one parameter, `criteria`, and
  only fires on submit. There is no type-ahead request on the site.
- Results are fetched from `POST /api/product/catalogue/list/getdetails.php`
  and rendered client-side, so the page gives no feedback while you type.
- Every word is ANDed literally against the product title. Measured against the
  live catalogue: `santa hat` 1, `christmas jumper` 8, `christmas` 33,
  `secret santa` 0, `gifts for him` 0, `for her` 0. The catalogue holds the
  stock; the search cannot find it.
- The club answers to five names — Albion, Seagulls, Brighton, BHAFC, the Amex
  — while product titles use one or two of them. And fans say *jersey* where
  the catalogue says *Shirt*.

### What the concept does

- **Type-ahead in the header.** A grouped listbox of popular searches, section
  jumps, the applied filter, matching products and a "See all N results" row.
  Full keyboard support (ArrowUp/Down, Enter, Escape, Tab) with
  `aria-activedescendant`, so it is usable without a mouse.
- **Vocabulary, not just matching.** `src/search.js` holds `SCOPE_TERMS` (the
  club's names mean "the whole shop", not one product), 12 `SYNONYM_GROUPS`
  (jersey/shirt, jumper/knit, beanie/bobble hat, hoodie/fleece…), 5 `INTENTS`
  (gifts for her, gifts for him, stocking fillers, under £20, pyjamas) and a
  misspelling list, on top of edit-distance correction: `beenie` → beanie,
  `pijamas` → pyjamas.
- **Ranking that respects intent.** A hit in the product name scores 3, a hit
  in the rest of its text scores 1, and a word the shopper actually typed
  outranks its synonym. That is why `beanie` no longer puts a crest cap above
  a wool beanie, and `jersey` puts the home shirts above a retro tee.
- **Half-typed words still land.** `jers` reaches jersey, which is a shirt, so
  a shopper who stops typing mid-word still sees the kits.
- **Zero results is a designed state, not a dead end.** `gift for h` offers the
  two gift routes instead of guessing; an unmatched query offers the popular
  searches and never just says "no results".
- The query lives in the URL as `?q=`, so a search can be shared or refreshed.

### How it would be measured

Primary metric: **zero-result search rate** — the share of searches that end
with nothing on screen. It is cheap to instrument, it moves the moment the
vocabulary improves, and it is the number that says whether fans and the
catalogue speak the same language. Supporting metrics: suggestion click-through
rate, search-to-product-page rate, search-to-bag rate, and the share of
searches that get refined rather than abandoned.

### Why not just buy an AI search product

The expensive part is not the model — it is knowing that this club's shoppers
say "jersey", "bobble hat" and "the Amex". The synonym rings and intent routes
are configuration: an ecommerce manager can add a phrase in a spreadsheet-style
list without a release, which is what makes the improvement compound week by
week after Christmas.

## Deliberately out of scope

A pre-checkout delivery-date estimate was considered and dropped: the courier
already returns real, service-specific dates at checkout, so a second estimate
on the product page only adds a number that can disagree with the truth. The
Christmas order cut-off is already linked from the top bar instead.

## Demo talking points

- The top nav mirrors the live shop's categories (Christmas, New In, Kit, …).
- The pill row is a single question — *who is it for?* — not a modal.
- Filters combine: pick "Christmas Essentials" then "Women" to see only that slice.
- State is reflected in the URL (e.g. `?for=her&collection=essentials`).
- The product page is deliberately faithful to the live one — which is how the
  gap pillar 2 addresses becomes obvious: the size chart exists on the site but
  is unreachable from most products.
- Type `jers` or `beenie` in the header: the panel answers while you type, and
  Enter on the highlighted row opens it.
- Press Enter instead of picking a row to land on the results page; the URL
  carries `?q=` so the search can be refreshed or shared.
