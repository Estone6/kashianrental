# KASHIAN RENTAL (KR) — Production Website

Premium, SEO-optimized **Car & Bike Self Drive Rental in Varanasi** website built with:

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom UI)
- Framer Motion + Lucide React
- Metadata API + JSON‑LD (LocalBusiness, CarRental, FAQ)
- `sitemap.xml` + `robots.txt`

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configure business details

- **WhatsApp booking number**: edit `lib/site.ts` (`WHATSAPP_BOOKING_NUMBER`)
- **Business name / email / display phone**: edit `lib/site.ts` (`BUSINESS`)
- **Car fleet data**: edit `data/cars.ts`

## Set canonical URL (recommended for production SEO)

Set `NEXT_PUBLIC_SITE_URL` in your hosting provider (example on Vercel):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
