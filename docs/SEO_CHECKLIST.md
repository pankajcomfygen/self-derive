# SEO and launch checklist

Source: `Dehradun_Airport_Self_Drive_Developer_SEO_Checklist.docx`. Last reviewed 23 December 2026, against a local production build.

Status is one of **Completed** (implemented and tested locally), **In Progress**, **Pending** (needs the live site or an account) or **Needs Client Approval**.

## Client approvals needed before launch

| # | Question for the owner | Why it is open | Where to change it |
|---|---|---|---|
| 1 | Is +91 92590 88297 correct for calls and WhatsApp? | mstomartravels.com uses it on most pages, but its privacy policy shows +91 81289 10866 | `src/lib/site.ts` |
| 2 | What are the Sunday hours? | The contact page lists "Monday to Saturday" and "Sunday & Monday" with different times. The site shows Monday to Saturday only | `src/lib/site.ts`, then add hours in `src/lib/seo.ts` |
| 3 | Which name is official? | The logo says King Self Drive, the checklist says Dehradun Airport Self Drive, and the Google profile says MS Tomar Tour and Travel | `src/lib/site.ts` |
| 4 | Daily rate, deposit and km limit for each car | Not published anywhere. The site says "on enquiry" while these are `null` | `src/data/cars.ts` |
| 5 | Is each of the 11 models available? Which variant, fuel and gearbox? | Models come from mstomartravels.com. Fuel and gearbox list what each model is sold with. That site also lists "Innova" separately with an Innova Crysta photo, so only the Crysta is included | `src/data/cars.ts` |
| 6 | Is airport handover offered? Is there a charge? | The site asks visitors to enquire and does not promise it | `src/data/faqs.ts` |
| 7 | Photos of the actual cars, and rights to the current ones | Current photos show the model, not necessarily the fleet car. On mstomartravels.com the "Nexon" photo is an Altroz and the "Swift" photo is a Baleno, so both were replaced here | `public/images/fleet/` |
| 8 | Genuine Google reviews that may be quoted | Testimonials on mstomartravels.com repeat the same text under different names, so none were used. The section stays hidden until real ones are added | `src/data/reviews.ts` |
| 9 | Rental terms: age, documents, fuel, late return, cancellation | Not published. The footer links to MS Tomar Travels' general terms and privacy policy | `src/data/faqs.ts`, `src/components/sections/Guide.tsx` |
| 10 | Ownership of dehradunairportselfdrive.com | Used as the canonical domain, but indexing stays off until confirmed | `.env` |

## Launch checklist

| Requirement | Implementation | Status | Verification | Notes |
|---|---|---|---|---|
| Approved copy, metadata, headings and keywords | `src/data/pages.ts`, page files | Needs Client Approval | Titles, descriptions and H1s compared with the document | Metadata follows the draft; body copy needs sign-off |
| Fleet, prices, policies and office details approved | `src/data/cars.ts`, `src/lib/site.ts` | Needs Client Approval | Owner review | See approvals 1 to 9 |
| Homepage has airport enquiry, WhatsApp and click-to-call | `Hero.tsx`, `QuickQuote.tsx`, `FloatingActions.tsx` | Completed | Browser test at 390px | |
| Service pages crawlable, responsive and linked | `src/app/*` | Completed | All 24 sitemap URLs return 200; page types tested at 11 widths, 320 to 1920px | |
| SEO titles per page | `src/lib/seo.ts` | Completed | Automated audit: unique on every URL | |
| SEO descriptions per page | `src/lib/seo.ts` | Completed | Automated audit: unique on every URL | |
| Canonical URLs per page | `src/lib/seo.ts` | Completed | Automated audit | |
| Social tags per page | `src/lib/seo.ts`, `public/images/social-cover.jpg` | Completed | Automated audit for Open Graph and Twitter tags | Check with a sharing debugger once live |
| HTTPS works | Hosting | Pending | Open the live URL | Set up at the host |
| www and non-www redirects | `next.config.ts` | In Progress | www returns 308 to non-www locally | Confirm DNS and host settings when live |
| Sitemap has only canonical indexable URLs | `src/app/sitemap.ts` | Completed | 24 URLs, all 200 | Image credits is noindex and left out |
| Production robots.txt allows indexing | `src/app/robots.ts` | Completed | Built with indexing on: "index, follow" and sitemap line present | Needs `NEXT_PUBLIC_ALLOW_INDEXING=true` in production |
| Staging stays noindex | `src/lib/seo.ts`, `next.config.ts` | Completed | noindex meta tag and `X-Robots-Tag` by default | |
| AutoRental structured data uses verified information | `src/lib/seo.ts` | Needs Client Approval | JSON-LD parses on all pages | Hours, prices and ratings left out. Run Rich Results Test on the live URL |
| Forms tested on mobile | `BookingForm.tsx` | Completed | Emulated 390px phone: empty, bad date, bad time, bad phone and valid cases | Repeat on a real phone |
| Phone links | `src/lib/site.ts` | Completed | All `tel:` links use one number | Number needs approval 1 |
| WhatsApp links | `src/lib/site.ts` | Completed | Message and number checked | Number needs approval 1 |
| Booking enquiry success | `BookingForm.tsx`, `src/app/api/enquiry/route.ts` | In Progress | WhatsApp handoff tested. Direct send tested with a mock webhook (success, failure, rate limit) | Connect a real webhook to turn on direct send |
| Search Console verified | `GOOGLE_SITE_VERIFICATION` | Pending | Search Console | Needs account |
| Sitemap submitted | | Pending | Search Console | After launch |
| Priority URLs inspected | | Pending | Search Console | After launch |
| GA4 configured | `Analytics.tsx`, `NEXT_PUBLIC_GA_ID` | Pending | GA4 DebugView | Needs measurement ID |
| Call clicks tracked | `Analytics.tsx` (`call_click`) | In Progress | GA4 DebugView | Code ready |
| WhatsApp clicks tracked | `Analytics.tsx` (`whatsapp_click`) | In Progress | GA4 DebugView | Code ready |
| Successful enquiries tracked | `BookingForm.tsx` (`enquiry_success`, `enquiry_whatsapp_opened`) | In Progress | Both events seen in a browser test with a stub | Confirm in GA4 |
| Google Business Profile website link | | Pending | Check profile | Keep the existing profile; do not create a duplicate |
| Google Business Profile contact details | | Needs Client Approval | Compare with `src/lib/site.ts` | Name differs, see approval 3 |
| Real car images compressed | `public/images/fleet/` | Needs Client Approval | 20 to 136 KB each | Compressed, but real fleet photos are needed |
| Descriptive image alt text | All images | Completed | Automated audit: none missing | |
| PageSpeed Insights | | Pending | Run on the live URL | Local Lighthouse (mobile): accessibility 100, best practices 100, layout shift 0. Performance ranged from 70 to 94 on a heavily loaded machine, so it is not a reliable result |
| Broken links | | Completed | 27 internal links return 200 | |
| 404 handling | `src/app/not-found.tsx`, `src/proxy.ts` | Completed | Unknown page, car and blog URLs return 404 | |
| Final mobile QA | | Pending | Real iPhone and Android device | Emulated widths pass |
| Client and developer sign-off | | Pending | Written record | |

## Technical requirements from sections 5, 6 and 8

| Requirement | Implementation | Status | Verification |
|---|---|---|---|
| Static or server-rendered pages | Next.js static generation | Completed | Titles, H1s and links read from raw HTML |
| Breadcrumbs with structured data | `PageHero.tsx` | Completed | Audit |
| FAQ structured data | Homepage and `/faqs` | Completed | Audit. Google shows FAQ results for few sites |
| No meta keywords | | Completed | Keywords kept as planning notes only |
| Homepage and airport page do not compete | `/` and `/dehradun-airport-car-rental` | Completed | Homepage covers self drive bookings; the airport page covers car types, requirements and logistics |
| Image dimensions and lazy loading | `next/image` | Completed | Layout shift 0 |
| Map uses the real office | `Booking.tsx` | Completed | Pin comes from the existing Google profile |
| Favicon and social image | `src/app/icon.png`, `social-cover.jpg` | Completed | Visual check |
| Link from the MS Tomar Travels site | | Pending | Owner to add |
| Monthly review of queries and enquiries | | Pending | Search Console and GA4 after launch |
