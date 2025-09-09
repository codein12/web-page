# Fruit Mandi Sopore - Frontend (Static SPA)

This is a lightweight single-page app that showcases market rates, vendors, and customers for Fruit Mandi Sopore. It runs without Node/build tools using plain HTML/CSS/JS.

## Run locally

- Option 1: Open `index.html` directly in a modern browser (Chrome/Edge/Firefox). If you see CORS issues, use Option 2.
- Option 2: Serve the folder with a simple local server:

```bash
# Python 3
python -m http.server 8080
# then open http://localhost:8080/fruit-mandi-frontend/
```

Or any static server of your choice.

## Structure

- `index.html`: App entry
- `assets/styles.css`: Theme and UI styles
- `src/app.js`: App bootstrap
- `src/router.js`: Hash-based router
- `src/components/*`: UI components
- `src/pages/*`: Pages (Home, Rates, Vendors, Customers, About)
- `src/data/mock.js`: Mock data

## Notes

- Intentional no-build setup for easy hosting (GitHub Pages, S3, Nginx, etc.)
- You can later migrate to React/Vite seamlessly; the UI/UX will carry over.



