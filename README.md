# Wavlo website

Homepage for Wavlo, premium NFC cards made in Cairo. English and Arabic, light and dark.

| Page | Path |
|---|---|
| English | `/` |
| Arabic (right to left) | `/ar/` |

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Files

```
index.html              English page
ar/index.html           Arabic page
assets/css/style.css    Styles for both languages
assets/js/main.js       Theme, audience switch, scroll effects, card studio, prices, demo form
assets/js/scene.js      3D cards, badges and counter stand
assets/js/vendor/       three.js r128 (MIT)
assets/fonts/           Unbounded, Geist, Caveat, Zain, with their licences
assets/img/             Logo and favicon
```

## Common edits

- **Page text:** `index.html` for English, `ar/index.html` for Arabic.
- **Card colours, prices and plans:** `CARDS` and `PL` at the top of `assets/js/main.js`. Each text has an English and an Arabic version: `T('Gold', 'ذهبي')`.
- **Colours:** the variables at the top of `assets/css/style.css`. Dark mode is under `:root[data-theme=dark]`.
- **Opening animation:** the "opening" block in `assets/js/main.js`. It is skipped for visitors who ask for reduced motion.
- **Arabic-only styles:** the `:where([lang="ar"])` rule right after the rule it changes.

## Before launch

- The demo form and "Add to bag" do not send anything yet. Connect them in `assets/js/main.js`.
- Prices, app numbers, team stats and the Laila Mansour profile are samples.
- Add the App Store and Google Play links, and the Terms, Privacy and Cookies pages.

## Publish with GitHub Pages

Settings, Pages, Deploy from a branch, `main`, `/ (root)`.
