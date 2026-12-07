# Break-a-Fast Bistro and Bar website (Next.js)

Traditional Flavour. Modern Spirit. Built from the Website PRD v1.0.

## Stack
Next.js 16 (App Router), React 19, exported as a static site. Orders and enquiries go to the business on WhatsApp.

## Structure
```
app/             pages: / /menu /events /about /contact /checkout /confirmation
app/globals.css  all styling
components/      Header, ProductCard, cart (CartProvider), forms, checkout, confirmation, home screen prompt
lib/data.js      prices, products, MoMo and bank details, photos  <- edit here
public/images/   put product photos here
```

## Run locally
```
npm install
npm run dev      # http://localhost:3000
```

## Build
`npm run build` creates the finished static site in `out/`.

## Deploy on Render (Static Site)
- Build Command: `npm install && npm run build`
- Environment variable: `NODE_VERSION` = `20`
- Publish Directory: `out`

## Before launch
Edit `lib/data.js`: `MOMO_NUMBER`, `MOMO_NAME`, `BANK`, and `PHOTOS` (for example `spec: '/images/specialty.jpg'`).
