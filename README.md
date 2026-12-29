# Nile Delta Fresh — website bundle

Static site, one page per language, ten languages, no build step and no dependencies.
Open `index.html` in a browser, or upload the whole folder to any static host.

## Files

```
index.html            language chooser (root)
ar/ en/ nl/ ru/ de/ es/ it/ pl/ fr/ tr/    one page per language
assets/site.css       all styles (one file, ~9 KB)
assets/site.js        contact form → WhatsApp, language menu
assets/img/           photos, 800 px and 1400 px, webp + jpg
sitemap.xml           all languages with hreflang
robots.txt
```

## Change the company name (one place)

1. In `build.py` (project root, not in this folder) the name lives in the ten
   `content/<lang>.json` files, key `brand`, plus `tagline` for the line under it.
2. In the built HTML the name also appears in the page `<title>`, the meta
   description and the JSON-LD block. If you edit the built files by hand, search
   for `Nile Delta Fresh` and `نايل دلتا فريش` and replace both.
3. Fastest route: edit `content/*.json`, run `python3 build.py`, re-upload.

## Contact details used

- WhatsApp and phone: +20 122 648 8848 (wa.me/201226488848)
- Email: mohamed.elhaddad2022@gmail.com — replace with a domain address once the
  domain is live
- LinkedIn: linkedin.com/in/dr-mohamed-elhaddad
- Address: 91 Khaled Ibn El Walid St, Apt 5, First Montazah, Alexandria, Egypt

## Domain and hosting

Every page carries a canonical URL and hreflang set to `https://niledeltafresh.com`.
If the site goes live on a different address, change `BASE` at the top of
`build.py` and rebuild, or search and replace that string in the built files.

Deploy options that need no build step:

- **Cloudflare Pages**: create a free account, Pages → Upload assets, drag this
  folder, get `something.pages.dev`. Add the domain later under Custom domains.
- **Netlify**: app.netlify.com/drop, drag the folder.
- **Any web host**: upload the folder to the web root.

## Honesty notes kept in the copy

- No farm, packhouse, certification or past-volume claim. The site says the
  company is an independent export representation and that certificates belong
  to the grower and packhouse, confirmed per offer.
- GlobalGAP is written as available on request, never as held.
- The only figure is "up to 1,000 tonnes a season", from the owner's own brief.
- Season windows are the crop's harvest and shipping window; the copy says
  sizes and packing follow the buyer's specification.

## Photos

Pexels, free for commercial use, no attribution required. Files are in
`assets/img/`, two widths each. Source photo IDs are listed in `CREDITS.txt`.
