# Veyronix AI website

React 19, Vite, Tailwind CSS 4, React Router, Framer Motion, Lucide.

    npm install
    npm run dev        # development
    npm run build      # production build + prerendered HTML for every page, sitemap, robots
    npm test           # tests for the form endpoints

## Edit without touching components
- `src/data/config.js`  business details, domain, WhatsApp, email, Instagram
- `src/data/pricing.js` every category, plan and price, in INR and USD (exact figures, no conversion). Edit the `rows` to change a price, add `popular` for the badge, or change `features` and `delivery`. The "Most Popular" badges, delivery times, feature lists and the monthly inclusions and limits are drafts: confirm or edit them before going live.
- `src/data/services.js`, `faq.js`, `blog.js`, `demos.js`, `legal.js` (the four policy pages are written in full; edit the wording to match how you really work)
- `src/data/reviews.js` published reviews. Empty on purpose: add only real, verified ones.

## Before you go live
1. Set `VITE_SITE_URL=https://your-domain.com` (host dashboard or `.env`) so canonical URLs and `sitemap.xml` are generated.
2. Deploy on Vercel (security headers in `vercel.json`) or Netlify/Cloudflare Pages (`public/_headers`).
3. To make the contact and review forms deliver email: create a Resend account, verify a sending domain, then set `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`, `ALLOWED_ORIGIN` in the host, and set `VITE_FORMS_ENDPOINT=/api`. Until then the contact form's Open in Gmail, Send by email and WhatsApp buttons open your Gmail (veyronixai07@gmail.com) or WhatsApp with the enquiry already written. Reviews are emailed to you and never auto-published.
4. Read the policy pages once. Retention periods, the refund rules and the support terms are drafted defaults, so change any that differ from how you work.
5. If you add analytics or ad scripts, list them in `config.trackingScripts` (they load only after consent) and allow the domain in the Content-Security-Policy.

## Demo previews
Images in `public/images/` (blog covers and demo banners) are 3D renders made with three.js. The generator is in `tools/` (run `npx vite` and open `/tools/art.html?s=chair`). The salon demo's live 3D chair is built in `src/lib/chair3d.js` and `src/components/SalonChair.jsx`.
