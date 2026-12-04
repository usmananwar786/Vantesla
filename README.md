# Vantesla — complete animated website

React + Vite website. Complete source and a ready-to-upload production `dist/` are included.

## Run

Use Node.js 22.12+ (or 20.19+).

```sh
npm ci
npm run dev
```

## Validate and build

```sh
node scripts/check-routes.mjs
npm run build
npm run preview
```

Upload the contents of `dist/` to your hosting directory. All non-file routes must serve index.html. Apache .htaccess, Netlify _redirects and Vercel configuration are included.

## Pages

Home, About, Services, 13 detailed capability pages, Work, 6 project detail pages, Insights, 2 articles, FAQ, Contact and Privacy. The six project URLs supplied by the owner are linked directly.

## Animation system

Cinematic image entrances, staggered hero text, rotating vector accents, moving capability strips, scroll-linked word reveals, spreading fan cards, interactive service previews, animated counters, desktop horizontal project scrolling, sticky project panels, About image collage movement, photo parallax, hover transitions and responsive menus. Small screens use readable vertical layouts and touch scrolling. Reduced-motion preferences are respected.

## Contact form

The contact email is **vantesla49@gmail.com** throughout the site.

The form validates the brief and sends it to FormSubmit's AJAX endpoint. It handles timeouts and errors, preserves the brief on failure, and only shows submission acceptance after a successful provider response. A consent checkbox and honeypot field are included. Email and WhatsApp contact links are also available.

**Activation and delivery check:** the inbox owner confirmed “Form Activated”. A subsequent browser submission to the AJAX endpoint succeeded and the form showed its success state. The recipient inbox has not been inspected by the developer; ask the owner to confirm the test message in Inbox/Spam. The form uses the final preview URL for local setup tests and the hosting origin in production. If moving to a different hosting domain, submit a clearly labelled test and complete any provider activation it requests.

The website does not require an API key or contain a mail password. FormSubmit processes submissions under its own privacy practices. The privacy page explains this.

For local activation tests, src/data.js contains the existing Vantesla preview address in contactInfo.siteUrl. Production submissions use the hosting origin. Update that preview address if moving the project.

## Content and assets

Real stock photography is stored locally. Project brand marks and visuals are stored in public/images/projects; see ASSET-CREDITS.md. They are not presented as photographs of Vantesla's own office or staff.

Verified client quotes have not been supplied. No testimonials or ratings were fabricated. The review carousel component is ready: add approved objects with `quote`, `name` and `company` to `reviews` in src/data.js. Until then, that section presents the real project links.

## Verification

Production build passed. Automated rendering checks passed for 29 routes: one H1 per route, no SVG source exposed as text, updated contact email and real project links. Browser checks verified the repaired fan cards, About sections, mobile navigation/services menu, services accordion, portfolio filtering, contact validation and the email-provider activation response. Home was checked in a 390px frame; About in a 768px frame; Contact and Services in a 360px frame; Portfolio in a 1024px frame. Measured content and scroll widths matched, without horizontal page overflow.

Data Entry is included in the homepage service selector, services menu, service directory, detailed page, footer and contact form.

The owner-supplied project total is 30+. Six live projects are featured individually. Instagram, Facebook and LinkedIn URLs are stored in socialLinks in src/data.js. This update leaves all existing CSS and motion components unchanged.
