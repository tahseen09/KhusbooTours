# Khusboo Tours

The website for Khusboo Tours, Rourkela. It is a travel magazine: each trip is an article with a boarding pass, and the home page shows each trip as a card.

Live site: https://khusbootours.in

## Run it

```sh
npm install
npm run dev      # http://localhost:4321/KhusbooTours/ (the local copy keeps the /KhusbooTours path)
npm run build    # static site in dist/
```

## Add or change a trip

Each trip is one Markdown file in `src/content/trips/`. Copy an existing file, change the details, and add photos to `src/assets/photos/`. The home page, search and trip page update by themselves.

A place without an article (for example Netarhat or Nepal) goes in `EXTRA_DESTINATIONS` in `src/lib/site.ts`, with a photo from `src/assets/photos/`. The home page and search list it under "Plan with us".

The site shows no durations or prices, because they change from trip to trip.

`src/data/photo-sources.json` lists where each photo came from. All photos use the Unsplash License, which needs no credit.

## Booking

The home page shows the booking engine in an iframe. Its address is `BOOKING_URL` in `src/lib/site.ts`. Tours, dates and fares in the iframe come from the engine, so change them there.

The site crops the engine's header and heading on its first page, so the booking looks like part of the site. If the engine's template changes, update `--crop` in `src/styles/global.css`.

The engine must open seat selection with `target="_top"`, because that step refuses to load in an iframe.

The search lists the tours on sale from the engine's feed, `TOURS_FEED_URL` in `src/lib/site.ts`. It lists the magazine's other tours under "Plan with us". When a magazine tour goes on sale, add its engine id as `bookingId` to its file in `src/content/trips/`. Without the id, the search matches the tour by its name. If the feed does not load, the search shows only the magazine's tours.

## App

The site installs as an app (a Progressive Web App). `src/pages/manifest.webmanifest.ts` names the app and its icons. `src/pages/sw.js.ts` is the service worker: it keeps a copy of each page and file, so the app opens offline. It loads pages from the network first, so changes show at once. It never touches the booking engine, WhatsApp or Razorpay.

The "Install app" button shows only when the phone can install the site. On an iPhone it shows how to add the site to the home screen. The icons in `public/` are drawn from the logo; keep them in step with `favicon.svg`.

## Deploy

A push to `main` builds the site and publishes it to the `gh-pages` branch (see `.github/workflows/deploy.yml`).

The site runs on https://khusbootours.in. The workflow sets `SITE_URL`, `BASE_PATH=/` and `cname`. The domain's DNS points to GitHub Pages.
