# Next Day Digital (nextdaydigital.org)

The site of Next Day Digital LLC, run by Luciano Alfano. GitHub Pages publishes the `main` branch as it is.

**Go back to the old site:** the branch `before-rebuild-dec-31` is the version from before the December 31, 2026 rebuild.

## Changing a page
- Page text is in `_build/pages/`, the home page in `_build/home.html`, its questions in `_build/home-faq.json`.
- The header, footer, plans, Stripe links, contact form and business details are in `_build/build.py`.
- Run `python3 _build/build.py`. It rewrites the finished pages and `sitemap.xml`. Commit both.
- After changing `site.css` or `site.js`, change `VER` in `_build/build.py` so returning visitors get the new version.
- `card/index.html` is edited by hand.

## Looks and motion
- `site.css` and `site.js` serve every page except the demos and the card page. No libraries.
- The take-apart on the home page is `Stack` in `site.js`. Its photos are in `img/stack/`.
- The river at sunrise is drawn by `_build/trees.py` into `img/river/`.
- Font: Mona Sans (SIL Open Font License, `fonts/MONA-SANS-LICENSE.txt`), cut down to the characters used here.

## Demos
The eight made-up businesses (`restaurant*.html`, `landscape.html`, `auto.html`, `bakery.html`, `fitness.html`, `salon.html`, `contractor.html`, `professional.html`) use `base.css`, `theme-*.css`, `app.js`, `theme-fx.js` and `site-upgrades.js`. They carry a noindex tag and stay out of the sitemap.

`assets/logo-512.png` is loaded by Luciano's email signature. Keep its name.
