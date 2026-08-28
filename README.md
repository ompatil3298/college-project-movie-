# STREAMLINE — Netflix-style site (HTML/CSS/JS only)

No backend, no `python app.py`. Just open the file in a browser.

## How to run
**Easiest:** double-click `index.html` — it opens in your browser and works immediately using built-in sample data (no setup needed).

**Better (for live-reload while editing):** in VS Code, install the "Live Server" extension, right-click `index.html` → "Open with Live Server."

## Going live with real movie data (optional)
Right now it runs on bundled sample titles so it always works out of the box.
To pull real, current movies/posters from TMDB:

1. Make a free account at https://www.themoviedb.org/
2. Go to Settings → API → request a free API key (v3 auth)
3. Open `script.js`, find this line near the top:
   ```js
   const TMDB_API_KEY = "";
   ```
4. Paste your key between the quotes and save. Reload the page — it now fetches trending, top rated, comedies, and action titles live.

## What's included
- Hero banner with a "Play" and "More Info" button
- Horizontally scrolling rows by category, with hover-to-preview cards
- Click any card (or "More Info") for a detail modal with a "More Like This" row
- "My List" — click the `+` on any title, it's saved in your browser (`localStorage`), no login needed
- Working search bar
- A fake "player" screen for the Play button (no real video — this is a portfolio/demo project, not a streaming service)
- Fully responsive down to mobile

## File structure
```
netflix-clone/
├── index.html
├── style.css
├── script.js
└── README.md
```

## For your demo/viva
Mention explicitly: **not affiliated with Netflix**, this is a UI/frontend clone built to practice API integration, DOM manipulation, and CSS layout — good talking point if asked directly.
