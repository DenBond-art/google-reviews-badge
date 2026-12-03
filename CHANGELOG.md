# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-03

### Added
- First public release of the badge script (`dist/reviews.js`, ~7 KB, no dependencies).
- Themes `light`, `dark`, `compact`.
- Languages: en, es, de, it, pl, uk, ru, with `Intl.PluralRules` plural forms.
- Shadow DOM rendering; content inside the container is kept as a normal link and as the fallback.
- `data-api` attribute to point the badge at a self-hosted data endpoint.
- `window.PinriseReviews.scan()` / `render(el)` for single-page apps.
