# Kinetic DX site

Open `index.html` in a browser. No build step. Keep all files in the same folder.

- `index.html`: page shell (header, footer, welcome screen, popup holder)
- `styles.css`: all styling. Colours come from CSS variables that the theme code sets.
- `script.js`: all pages and behaviour
- `images/`: brochure crops used by the site

Where to edit in `script.js`:
- `IMG` (top): image paths. Swap in your own photos with the same keys.
- `CONFIG`: `price` list for the three variants, `campaignLive` for the community pop-up.
- `TH`: the five colour themes picked at random on each visit.
- `HIST`: History Makers gallery (caption and image path).
- `MERCH`, `DEAL`, `MILE`: merch items, dealer list, community milestones.

Pages are switched with the URL hash (#models, #buy, #game, #community, #test-ride and so on).
The test-ride, community and checkout forms are not connected to a server yet.
