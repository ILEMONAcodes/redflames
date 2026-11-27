# Red Flames — Website Proposal

> Good food. Great moments.

A proposed website for **Red Flames in Ilorin**, built to show how guests could discover the restaurant, build an order, and plan a visit from their phones.

The experience opens with a welcome screen and a restaurant reel. From there, guests can find dishes by category or search, see prices in naira, and add favourites to a cart that stays with them as they browse.

## Try the demo

| Start here | What you can do |
| --- | --- |
| **Welcome** · `/` | Enter the storefront and watch the restaurant reel. |
| **Menu** · `/menu` | Browse rice dishes, grills, drinks, and desserts. Adjust quantities and try suggested pairings. |
| **Order** · `/order` | Compare delivery and pickup totals, prepare a WhatsApp order, or try the simulated checkout. |
| **Visit & reserve** · `/visit` | Pick a date, time, and party size, then prepare a reservation request. |

**A concept for review.** The menu, prices, contact details, and reviews are illustrative. Checkout is simulated, and the demo takes no payments or bookings.

## Run locally

Use Node.js 20.9 or newer. From the project folder, install the dependencies and start Next.js.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` to check the project.

## Built for easy updates

The proposal uses Next.js, React, TypeScript, and Tailwind CSS. The cart is stored in the browser, and page animations respect reduced-motion preferences.

- `src/config/brand.ts` holds the restaurant details, contact links, and presentation copy.
- `src/data/menu.ts` holds the dishes, prices, and suggested pairings.
- `public/images/` and `public/media/` hold the photography, logos, and reel.
