# BMIS 235 Final Project — Tire Service Quote & Profit

A static site with HTML, CSS and JavaScript. No install or build step needed.

## Before submitting
1. Edit `project.js`. The instructor requires your own three-line problem statement and real testing reflection. Draft statements are filled in; review them and rewrite in your own words. The testing section reports a fictional browser demo, not employee testing. The home page and presentation use the same statements automatically.
2. Check the proposed topic against your own observations or your submitted Canvas problem statement. If you chose a different problem, revise the site accordingly.
3. Test with a real tire-service job and a person who actually has the problem. Compare time or accuracy against their usual process. Make one change based on their feedback. Record the actual results and change in `project.js`.
4. Review and personalize the three draft takeaways. Do not claim the demo data is real.

## Pages
- `index.html`: project home page
- `solution.html`: working quote and profit calculator
- `presentation.html`: two-card presentation hub
- `takeaways.html`: reflection slide
- `explorer.html`: optional problem exploration page

## Run locally
Open `index.html` in your browser. For reliable storage, use a local HTTP server, e.g. `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## GitHub Pages
Extract the ZIP. Upload all files directly into the root of your repository (not inside a nested folder and not the ZIP itself). Commit to `main`. In repository Settings > Pages, select Deploy from a branch, `main`, `/ (root)`, then save. Use the URL that GitHub provides. Your instructor also accepts GitHub Pages links. If using Cloudflare Pages, connect the repo and use no framework, no build command, and the repository root as the output directory. The site does not need a server-side worker.

## Demo
Click **Load demo job**. The fictional example has a customer quote of IDR 1,910,000, cost of IDR 1,450,000, estimated profit of IDR 460,000, and margin of 24.1%. Save the estimate or export CSV. Use **New blank job** before entering actual data. Currency selection changes labels only, not the amounts. Estimates are stored locally on the current browser and are not synced.
