# Abdul Cadre — Portfolio

Static site hosted on GitHub Pages: https://abdullcadre.github.io/

## Structure

- `index.html` — page shell, SEO metadata and structured data (JSON-LD). Contains the prerendered content.
- `js/data.js` — all text and project data (English and Portuguese).
- `js/app.js` — rendering, navigation, animations and modal.
- `sessions/*.js` — section templates (hero, about, skills, projects, reviews, education, contact).
- `css/style.css` — custom styles. `css/tailwind.css` is compiled from `css/tailwind.src.css`.
- `js/page-theme.js` — light and dark theme of the app pages. It shares the choice made in the portfolio.
- `js/vendor/` and `fonts/` — self-hosted libraries and fonts (Lenis, Lucide, Inter, JetBrains Mono).
- `img/projects/` — project thumbnails (WebP).
- `salespoint/` — SalesPoint product page, with a working demo of the point of sale, in Portuguese and English (`en/`). Plain HTML, no build step.
- `lotedoc/` — LoteDoc product page, support and privacy policy, in Portuguese and English (`en/`). Plain HTML, separate from the portfolio: no build step.
- `quotey/` — Quotey product page, with a working demo, support and privacy policy, in Portuguese and English (`en/`). Plain HTML, no build step.
- `smarttvremote/` — Smart TV Remote product page, with a working demo, support and privacy policy, in Portuguese and English (`en/`). Plain HTML, no build step.
- `abcmoz/` — ABCMOZ product page, with a small game, support and privacy policy, in Portuguese and English (`en/`). Plain HTML, no build step.

## Development

```
npm install
npm run build:css        # recompile Tailwind after changing class names
```

## Versions of the CSS and JS files

The pages load `style.css?v=...`, so browsers do not keep old copies. After changing any CSS or JS:

```
python3 scripts/stamp.py
```

The prerender script already does this for `index.html`.

## Updating the prerendered content

Crawlers read `index.html` without running JavaScript, so the page content is stored in it.
After changing `js/data.js` or any file in `sessions/`:

```
python3 -m http.server 8000 &
python3 scripts/prerender.py http://localhost:8000/index.html
```

This needs Python 3, Playwright and a local Chrome installation.
