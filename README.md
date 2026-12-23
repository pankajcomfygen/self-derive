# Dehradun Airport Self Drive

Next.js website for self drive car rental near Dehradun Airport and Rishikesh.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where to edit

| What | File |
|---|---|
| Phone, address, hours, menu | `src/lib/site.ts` |
| Cars, rates, deposits | `src/data/cars.ts` (`null` shows "on enquiry") |
| Page titles and descriptions | `src/data/pages.ts` |
| FAQs, destinations, blog posts, reviews | `src/data/` |
| Photo credits | `src/data/image-credits.json` (required by the photo licences) |

## Going live

Copy `.env.example` to `.env.local`, or set the same variables at your host. The site stays noindex until `NEXT_PUBLIC_ALLOW_INDEXING=true`.
Work through [docs/SEO_CHECKLIST.md](docs/SEO_CHECKLIST.md) first. It lists what the owner must approve.

## Enquiries

The form opens WhatsApp with the details filled in. To receive enquiries directly as well, set `ENQUIRY_WEBHOOK_URL` and `NEXT_PUBLIC_ENQUIRY_API=true`.
