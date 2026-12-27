# Changelog

All notable changes to StockSim will be documented in this file.

## [0.1.0] - 2026-12-27

### Fixed

- **STOCKSIM-001:** Added local `assets/favicon.svg` and relative `<link rel="icon">` in `index.html` to prevent `/favicon.ico` 404 errors on GitHub Pages subpath hosting.

### Added

- Semantic landing page (`index.html`) with StockSim title, subtitle, educational disclaimer (`#disclaimer`), and version footer (`#app-version`).
- Responsive stylesheet (`css/styles.css`) with horizontal `#4C7FD5` to `#76ABC7` header gradient, `#f3f5f8` page background, `#fff8e6` disclaimer card, and flex-pinned white footer.
- Version-binding script (`js/app.js`) setting `APP_VERSION = "0.1.0"` on `#app-version` with a missing-element console error guard.
- Project `.gitignore`, `README.md`, and `docs/` (`requirements.md`, `release-notes.md`, `change-log.md`).
