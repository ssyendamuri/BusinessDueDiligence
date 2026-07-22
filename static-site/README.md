# Business Due Diligence — Static Website

A standalone HTML / CSS / JavaScript version of the Business Due Diligence
website. No build step, no server, no database — just static files you can
upload to GoDaddy (or any web host).

## Files
```
business-due-diligence-static/
├── index.html          ← Home (hero, about, services, why, process, FAQs, contact)
├── blog.html           ← Blog listing
├── blog-2026-business-acquisition-due-diligence-seven-risks.html  ← Article
├── privacy.html        ← Privacy Policy
├── disclaimer.html     ← Disclaimer
├── css/styles.css      ← All styling (Navy + Gold theme)
├── js/main.js          ← Menu, FAQ accordion, scroll effects, contact form
├── assets/bdd-logo.jpeg← Logo / favicon
├── sitemap.xml         ← For search engines
└── robots.txt
```

## How to host on GoDaddy (cPanel / shared hosting)
1. Log in to GoDaddy → **My Products** → your Web Hosting → **cPanel Admin**.
2. Open **File Manager** → go to the **`public_html`** folder.
3. Upload **all** files and folders from this package into `public_html`
   (keep the folder structure: `css/`, `js/`, `assets/` must stay as folders).
   - Tip: zip this folder, upload the zip, then use cPanel's **Extract**.
4. Make sure **`index.html`** sits directly inside `public_html` (it's the home page).
5. Visit your domain — the site is live. Done.

(If GoDaddy shows a "Coming Soon"/default page, delete the default
`index.html`/`default.html` that GoDaddy placed in `public_html` first.)

## Contact form
The contact form works **without a backend**:
- **Default:** clicking "Send Inquiry" opens the visitor's email app with a
  pre-filled message addressed to **info@businessduediligence.com.au**.
- **Recommended upgrade (automatic emails, no email app):**
  1. Create a free account at https://formspree.io and add a form; copy your
     endpoint URL (looks like `https://formspree.io/f/abcdwxyz`).
  2. Open `js/main.js`, find `var FORMSPREE_ENDPOINT = '';` and paste your URL
     between the quotes. Save & re-upload `js/main.js`.
  Submissions will then be emailed to you automatically.

## Adding a new blog article
1. Copy `blog-2026-business-acquisition-due-diligence-seven-risks.html`, rename it
   (e.g. `blog-my-new-article.html`), and edit the title, meta, cover image and
   the `<article>` content.
2. Add a matching card to `blog.html` (copy the existing `<a class="featured">`
   block or add a smaller card) pointing to the new file.
3. Add the new page URL to `sitemap.xml`.

## SEO — after going live
- Submit `https://businessduediligence.com.au/sitemap.xml` in
  Google Search Console and Bing Webmaster Tools.

## Notes
- Fonts (Google Fonts) and icons (Lucide) load from a CDN, so the site needs an
  internet connection to display them — normal for live websites.
- Images in the hero/sections are loaded from Unsplash URLs. To fully
  self-host them, download each image into `assets/` and update the `src` paths.
