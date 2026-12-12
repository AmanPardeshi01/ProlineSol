# Proline Industrial Solutions – Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Pages & URLs

| Page | URL |
| --- | --- |
| Home | `/` |
| About Us | `/about-us` |
| Services (overview) | `/services` |
| Service detail pages | `/industrial-automation`, `/industrial-maintenance`, `/control-panel-solutions`, `/energy-saving-solutions`, `/low-cost-automation` |
| Industries | `/industries` |
| Products (categories) | `/products`, `/products/<category>` (e.g. `/products/mechanical`) |
| Cart | `/cart` |
| Order request | `/order` (no online payment; submitted to the PHP backend at `/backend/api/order.php`) |
| AMC & Support | `/amc-support` |
| Contact Us | `/contact-us` |

Also generated: `/sitemap.xml`, `/robots.txt`, JSON-LD LocalBusiness schema.

## Design system

- Fonts: Sora (headlines) + Inter (body), loaded with `next/font`
- Motion is CSS only, plus two tiny client components: `components/Reveal.tsx` (scroll reveal) and `components/Counter.tsx` (count-up). No animation libraries. `prefers-reduced-motion` is respected.
- Shapes, buttons, glass panels and keyframes live in `app/globals.css`
- Decorative gears are drawn in code: `components/Gear.tsx`
- The hero "Line 3 running" panel is illustrative artwork, not real data: `components/HeroVisual.tsx`

## Where to edit things

- `lib/site.ts` – company name, phone, email, address, WhatsApp link, hours, nav
- `lib/content.ts` – marquee chips and the "how we work" steps
- `lib/data.ts` – services, industries, AMC features and plans
- `lib/products.ts` – product catalogue: parent groups and their sub-products (add or edit products here; ids must stay unique)

## Product images

Each parent group and each product has an optional `image` field in `lib/products.ts`. Until it is set, a neutral placeholder frame with the category icon is shown. To add a photo:

1. Save the file under `public/images/products/` (for example `public/images/products/auto-plc.jpg`). Use JPEG or WebP at about 800 × 600 px, and keep each file under 200 KB.
2. Set the field, for example `image: "/images/products/auto-plc.jpg"`. A full `https://` URL also works.
3. Use only images you own or have licence to use. Do not use manufacturer logos or catalogue photos without permission.
- `tailwind.config.ts` – brand colours (Navy `#123C68`, Green `#64AA35`, Grey `#555D66`)
- `components/Logo.tsx` – SVG logo mark (blue "P" + green gear); replace with your real logo

## Before going live

1. **Phone/WhatsApp:** `+91 98765 43210` is the number from the brief; confirm or replace in `lib/site.ts`.
2. **Backend:** the storefront posts orders and enquiries to the PHP backend in `ProlineSol-Backend/`. Install it as described in that folder's `README.md`, then test one order and one enquiry end to end on the staging domain.
3. **Images:** Industries page uses placeholder Unsplash photos; replace with your own.
4. **Google Map:** `app/contact-us/page.tsx` uses a search-based embed for Ranjangaon MIDC; swap in your exact pin.
5. **Social links:** footer icons link to `#`; add real profile URLs in `components/Footer.tsx`.
6. **Deploy to Hostinger Single hosting:** run `npm run build`, then upload the contents of `out/` to `public_html/` (including the hidden `.htaccess` file). Upload the backend to `public_html/backend/`. The storefront is static, so it needs no Node.js runtime on the server.
7. **Products page data:** `/products` and category pages render live from the backend and fall back to `lib/products.ts` if the backend is unreachable. Product edits made in the admin appear without a rebuild. New categories need a rebuild because their web addresses are fixed.
