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
| Projects & Case Studies | `/projects` |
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
- `lib/data.ts` – services, industries, case studies, AMC features and plans
- `tailwind.config.ts` – brand colours (Navy `#123C68`, Green `#64AA35`, Grey `#555D66`)
- `components/Logo.tsx` – SVG logo mark (blue "P" + green gear); replace with your real logo

## Before going live

1. **Phone/WhatsApp:** `+91 98765 43210` is the number from the brief; confirm or replace in `lib/site.ts`.
2. **Enquiry delivery:** copy `.env.example` to `.env.local` and set `ENQUIRY_WEBHOOK_URL`
   (Zapier / Make / Google Apps Script / CRM). Without it, enquiries are only logged on the server.
3. **Case studies:** the 3 case studies and metrics are placeholders – replace with real projects.
4. **Images:** Industries page uses placeholder Unsplash photos; replace with your own.
5. **Google Map:** `app/contact-us/page.tsx` uses a search-based embed for Ranjangaon MIDC; swap in your exact pin.
6. **Social links:** footer icons link to `#`; add real profile URLs in `components/Footer.tsx`.
7. **EN/MR toggle:** currently a UI placeholder; wire to i18n routing when Marathi content is ready.
8. **Deploy:** works out of the box on Vercel; also runs on any Node host with `npm run build && npm start`.
