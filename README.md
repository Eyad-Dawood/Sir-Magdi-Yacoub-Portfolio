# Sir Magdi Yacoub Portfolio

A simple, beginner-friendly static portfolio website celebrating Sir Magdi Yacoub — built with plain HTML, CSS, Tailwind CSS (via CDN), and Vanilla JavaScript with **zero build tools**.

## Project Structure

```text
magdi_yacoub_portfolio/
├── index.html              # Main page structure and static sections
├── css/
│   └── styles.css          # Custom styles, background pattern, glass card & ECG animation
└── js/
    ├── tailwind-config.js  # Custom Tailwind colors, font (Cairo), and animations
    ├── data.js             # All repeated card data (stats, bio cards, achievements, videos)
    └── app.js              # Renders data.js items into index.html + handles image fallbacks
```

## How It Works (For Junior Developers)

1. **`index.html`** defines the page layout (`<header>`, `<main>`, `<footer>`) and empty containers like `#stats-grid`, `#about-grid`, `#achievements-list`, and `#videos-grid`.
2. **`js/tailwind-config.js`** configures custom theme colors (`medical`, `heart`) and the `Cairo` font right after Tailwind loads.
3. **`css/styles.css`** holds CSS that is cleaner outside Tailwind utility classes (radial grid background, frosted glass effect, ECG `@keyframes`, and responsive 16:9 video container).
4. **`js/data.js`** stores all repeated content as plain JavaScript objects/arrays (`PORTFOLIO_DATA`), so adding a new video or achievement only requires adding an object here.
5. **`js/app.js`** reads `PORTFOLIO_DATA` on `DOMContentLoaded`, generates the HTML for each section, and attaches `error` listeners to images with `data-fallback`.

## Running Locally

No installation or server is required — just open `index.html` directly in any web browser (or use VS Code's **Live Server** extension).
