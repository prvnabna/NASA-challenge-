## Space Apps Explorer —   Terra Animation Celebration

A static website showcasing Earth stories using NASA Terra/Worldview animations: floods in Pakistan, glaciers, and forest fires in Australia. Built as simple HTML/CSS/JS pages that you can open directly in a browser.

### Quick start
- Open `index.html` in your browser.
- Navigate from the splash → Explore → Choose a Topic.
- Each topic has Details, Infographic, and a Timeline linking to per‑period pages with centered GIFs and summaries.

### Project structure
- `index.html` — Landing flow (splash → content → menu)
- `styles.css` — Global styling
- `app.js` — Navigation for the landing flow
- Topic pages
  - `flood.html` + `flood-timeline.html`
  - `glaciers.html` + `glaciers-timeline.html`
  - `fires.html` + `fires-timeline.html`
- Per‑period timeline pages (all share the same layout: centered GIF + content summary + overlay)
  - Flood: `flood-2017-2019.html`, `flood-2020-2022.html`, `flood-2022-2023.html`
  - Glaciers: `glaciers-1999-2000.html`, `glaciers-2009-2010.html`, `glaciers-2024-2025.html`
  - Forest Fire: `fires-2016-sep.html`, `fires-2019-sep.html`, `fires-2022-sep.html`
- Assets (GIFs): root directory contains NASA Worldview exports (filenames may include spaces)

### Local viewing options
- Double‑click `index.html` to open in your default browser.
- Or serve locally (recommended for consistent CORS/paths):
  - Python 3: `python3 -m http.server 8000` then open `http://localhost:8000/index.html`
  - Node (http-server): `npx http-server -p 8000`

### Infographic charts
- Glaciers: bar chart of Glacier Mass Index (Chart.js loaded via CDN)
- Forest Fire: bar chart comparing area burned vs. relative PM2.5 across selected periods

### Timeline pages — how GIF loading works
All per‑period pages attempt multiple candidate filenames to find a matching GIF, including:
- The exact NASA Worldview export filename (both raw and URL‑encoded variants)
- A simple alias like `flood-2020-2022.gif` as fallback

If no candidate resolves, the page shows a friendly SVG fallback with instructions.

### Adding a new timeline period
1. Duplicate any existing per‑period page (e.g., `glaciers-1999-2000.html`).
2. Update the title, headings, summary text, and the candidate filenames array in the inline script. Include:
   - The original NASA file name (with spaces)
   - An `encodeURI(...)` form
   - An optional simplified alias (e.g., `glaciers-YYYY-YYYY.gif`)
3. Place the new GIF next to the page (root directory is fine).
4. Add a link to the new page from the relevant `*-timeline.html`.

### Filenames with spaces
- The site supports filenames with spaces by trying both raw and URL‑encoded paths (e.g., `nasa-worldview-2022 JUN 24-to-2023 JUL 06 (1).gif` and its encoded form).
- Keep the original NASA filenames if possible to minimize confusion.

### Troubleshooting
- GIF not showing on a period page:
  - Verify the file exists in the project root.
  - Check that at least one candidate name in the page script matches your file (raw or encoded).
  - Try serving via a local server to avoid any browser path quirks.
- Broken Timeline link:
  - Ensure the timeline points to the per‑period page (not directly to a GIF) and the file exists.

### Credits
- Data and imagery: NASA Terra/MODIS and NASA Worldview exports
- Charts: Chart.js via CDN


