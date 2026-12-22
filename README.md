# Krishna Thorat portfolio
45 independent static theme worlds hosted on GitHub Pages. Each renderer owns its structure and interaction; shared facts live in data/profile.json.

## Build and check
- `npm run build`: regenerates all HTML, browser data and the home page.
- `npm test`: checks content coverage, anchors, assets and unique IDs.
- `node scripts/browser-check.cjs`: Playwright interaction checks. Install Playwright first; set PORTFOLIO_BROWSER to a Chromium path when needed.

## Home page
index.html lets visitors choose a theme. Its layout is in scripts/home.mjs and assets/css/home.css; the four suggested routes are listed in scripts/build.mjs.

## Theme implementation
- scripts/worlds.mjs: shared factual atoms (projects, career, skills, contact).
- scripts/worlds/*.mjs: one renderer per theme, grouped by family.
- assets/css/base.css: reset and defaults. assets/css/themes/<slug>.css: everything about one theme's look.
- assets/js/worlds.js: local interactions; no remote calls or code evaluation.
- assets/fonts: self-hosted open-licence fonts, licences in assets/fonts/licenses. Each theme loads only its own.
- assets/previews: first-viewport captures used by the theme picker.

All pages include professional records and a no-JavaScript browsing path. Quest progress and field notes are saved only in localStorage. The optional chalk sketch and block terrain are session-only. Contact-card download is local. Playful visuals never imply real project status, performance analytics or proficiency scores.
