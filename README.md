# RC Tech Solutions: rctechsolutions.com

Next.js 15 (App Router) + Tailwind 3 + headless WordPress (blog only).

## Run
```bash
cp .env.example .env.local   # fill values
npm install
npm run dev
```

## WordPress (blog backend)
- Set `WP_URL` to your WP install. Posts are read from `/wp-json/wp/v2/posts`.
- Instant refresh: on post publish/update, POST `https://YOURSITE/api/revalidate?secret=REVALIDATE_SECRET`
  (use a "WP Webhooks" plugin or a small mu-plugin on `save_post`).
- Add the WP host to `images.remotePatterns` (done automatically from `WP_URL`).

## SEO included
Metadata API on every page, canonical URLs, Open Graph + dynamic OG image, Twitter cards,
JSON-LD (Organization/ProfessionalService, WebSite, Person, Service, FAQPage, BreadcrumbList, BlogPosting, ItemList),
sitemap.xml (includes WP posts), robots.txt, llms.txt, semantic HTML, skip link, GTM.

## Before launch
- Replace `NEXT_PUBLIC_CONTACT_EMAIL` with your real business email.
- Add real case studies and testimonials when you have them (none are faked here).
- Add reCAPTCHA to the lead form if spam shows up (honeypot is in place).

## SheetDB lead capture
Every form (contact + each service page) posts to `/api/lead` → SheetDB. Create your Google Sheet with this exact header row (row 1):

`name | company | email | phone | service | budget | timeline | details | message | page | referrer | source | date`

`service` tells you which service page the lead came from; `details` holds that service's tailored answers; `page` is the URL path.
Also fires a `generate_lead` event to GTM's dataLayer.

## Pictures: replace the placeholders (same filename = no code change)
| Folder | Files | Ratio |
|---|---|---|
| public/images | hero-studio.jpg, team-group.jpg | 2:1 wide |
| public/images | studio-1..4.jpg | 4:5 portrait / 3:2 |
| public/team | rahul.jpg + one per person (ids in lib/team.ts) | 4:5 portrait |
| public/work | vaidya-erp.jpg, telealle.jpg, simpbliss.jpg | 16:10 screenshot |
| public/services | one per service slug, e.g. web-development.jpg | 21:9 wide |

Team: edit `lib/team.ts` (names, roles, who exists). Delete roles you do not have.

## QA
- Crawl every sitemap URL (desktop + mobile): console errors, broken images/links, h1/title/description/canonical, duplicate ids, overflow.
- No animation library: scroll/stack/reveal effects use plain scroll handlers + IntersectionObserver + CSS (smaller JS, faster).

## Quote popup
Any link to `/start` or element with `data-quote` opens the dynamic quote popup (fields adapt to the chosen service). Opening from a service/industry page pre-selects that service. The `/start` and `/contact` pages use the same form inline.

## Legal pages
`/privacy-policy` and `/terms` are starting templates. Have a lawyer review them.

## Lead capture (Google Apps Script)
All forms (hero, service pages, industries, careers, popup, audit) post to `/api/lead`, which forwards to `GOOGLE_SCRIPT_URL` (and `SHEETDB_URL` too, if set).
1. Follow the setup steps at the top of `docs/google-apps-script.gs` (paste into Extensions > Apps Script, deploy as Web app, access "Anyone").
2. Set `GOOGLE_SCRIPT_URL` and `GOOGLE_SCRIPT_SECRET` (same value as `SECRET` in the script) in `.env.local` and in your host's env settings.
3. The script adds a sheet row, emails you instantly (with call/WhatsApp links) and sends the lead a confirmation email.
After a successful submit the visitor lands on `/thank-you` (noindex) with call/WhatsApp info, next steps and a checklist. Use that URL as the conversion page in Google Ads / Meta. `NEXT_PUBLIC_PHONE` and `NEXT_PUBLIC_WHATSAPP` power the call and WhatsApp buttons there.
