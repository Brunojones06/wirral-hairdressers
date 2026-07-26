# Wirral Hairdressers

Marketing site for Wirral Hairdressers — a luxury salon in West Kirby, Wirral.
Bespoke styling, tonal glossing, extensions, and holistic scalp therapy.

Single-page static site (HTML + precompiled Tailwind CSS), built for speed and SEO.

## Structure

| File | Purpose |
|------|---------|
| `index.html` | The site |
| `styles.css` | Precompiled, minified Tailwind (replaces the render-blocking Play CDN) |
| `robots.txt` / `sitemap.xml` | Crawl control |
| `build/` | Tailwind source + config to regenerate `styles.css` |

## Editing styles

Tailwind classes are compiled ahead of time. After changing classes in `index.html`:

```bash
cd build
npm install      # first time only
npm run build    # regenerate ../styles.css
# or: npm run watch   (rebuild on save while editing)
```

## Running locally

It's a static site — open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Before going live

- Replace the placeholder domain `https://wirralhairdressers.co.uk/` (canonical, sitemap, structured data, Open Graph URLs).
- Replace the placeholder address / phone / hours with the real details, and keep them identical to the Google Business Profile.

## SEO features

- Precompiled CSS + preconnect/preload resource hints for fast Core Web Vitals
- `HairSalon` JSON-LD structured data (services, prices, hours, reviews)
- Open Graph + Twitter Card meta, canonical URL, robots, sitemap
- Explicit image dimensions to prevent layout shift (CLS)
