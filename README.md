# Baracuda — Farm Fresh Chicken, Kitengela

A React + Vite + Tailwind CSS website for **Baracuda**, a chicken farm and
butchery based in Kitengela, Kenya.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
```

The output goes to `dist/`, which you can deploy anywhere that serves
static files (Netlify, Vercel, GitHub Pages, cPanel, etc).

## Before you launch this for real

Edit **`src/data/siteConfig.js`** if contact details change:

- The WhatsApp and phone number is set to **0721573952**. Keep
  `whatsappNumber` in digits-only international format (`254721573952`)
  and set `phoneDisplay` to the preferred local format.
- `email`, `address`, and `hours` can be updated to the latest details.

Edit **`src/data/products.js`**:

- The four confirmed prices are already in there: Whole Chicken (550/bird),
  Chicken Legs (80/kg), Gizzards (110/kg), Chicken Heads (70/kg)
- Whole broilers are listed at a typical weight of 1.3–1.6 kg, with some
  birds heavier
- `moreCuts` lists other cuts (wings, breast, drumsticks, liver, feet)
  without prices, since none were given — it currently sends people to
  WhatsApp to ask. Add real prices there once you have them, or turn
  them into full product cards the same way the first four are set up.
- `vegetables` lists kales, sukuma wiki, managu, pumpkin leaves, and dhania;
  customers are directed to WhatsApp to check what's available.

## Structure

```
src/
  components/       All page sections (Hero, Products, About, etc.)
  components/icons/ Hand-drawn SVG icons for the chicken cuts
  data/              Site config and product/price data — edit these first
  hooks/             useReveal — scroll-in animation hook
  index.css          Tailwind v4 theme tokens (brand colors, fonts)
```

## Design

- **Colors**: warm market cream (`#F5EEDF`), charcoal (`#2B261F`),
  tomato red (`#B8482D`), maize gold (`#E1AD4D`), and green as a small
  farm accent (`#3E6244`).
- **Type**: Bree Serif (headlines), DM Sans (body), and Space Mono
  (prices).
- **Photos**: the hero, farm-story panel, and farm-detail panel use
  Baracuda's Kitengela broiler-farm photos from `public/`. The chicken-cuts
  and chicken-breast product photos are illustrative stock images. The
  greens gallery uses illustrative Wikimedia Commons photos, credited on
  each card under CC BY-SA 4.0. Replace these with Baracuda produce photos
  when available.

Photo sources:

- [Fresh chicken cuts](https://unsplash.com/photos/raw-chicken-pieces-with-vegetables-on-a-wooden-board-1pj56A6OQgA)
- [Chicken breast](https://unsplash.com/photos/raw-meat-on-brown-wooden-table-DNQLBdGdld0)
- [Kale crop](https://commons.wikimedia.org/wiki/File:15_2004_0721_Kale_-_drought_tolerant_winter_crop.jpg) — Alandmanson, CC BY 4.0
- [Sukuma wiki leaf](https://commons.wikimedia.org/wiki/File:A_collard_leaf.jpg) — Kaweesaesther, CC BY-SA 4.0
- [Managu](https://commons.wikimedia.org/wiki/File:Solanum_scabrum_kz04.jpg) — Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0
- [Pumpkin leaves](https://commons.wikimedia.org/wiki/File:Fresh_Pumpkin_Leaves.jpg) — GiftedLydia, CC BY-SA 4.0
- [Dhania](https://commons.wikimedia.org/wiki/File:Coriander_Leaves.jpg) — Rupeshm364, CC BY-SA 4.0

## Design reference

The local [Kenchic site](https://www.kenchic.com/) connects its
farm-to-family story to clear whole-chicken and cuts categories, and gives
broilers a dedicated page with a direct order action. Baracuda's page uses
that same practical focus while keeping its own Kitengela identity and
WhatsApp-first ordering.

Every "Order this" / "Order on WhatsApp" button opens a pre-filled
WhatsApp chat via `wa.me` links, so orders land directly in the farm's
WhatsApp inbox.
