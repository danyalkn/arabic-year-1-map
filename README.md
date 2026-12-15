# Arabic Year 1 Map

A zoomable "brain map" for revising Arabic Year 1: every lesson, every idea, the word lists, the Qisas an-Nabiyyin lines with their tarkib diagrams, and a Language map.

It is plain HTML, JavaScript and JSON. There is no build step and nothing to install.

## Open it on your computer

Download this repo (green **Code** button, then **Download ZIP**), unzip it, and in that folder run:

```
python3 -m http.server -d site
```

Then open <http://localhost:8000>. Opening `index.html` by double-clicking will not work, because the page loads its notes from a file, and browsers block that without a server.

## What is in `site/`

| File | What it holds |
| --- | --- |
| `index.html` | The page: layout, styles and code |
| `data.js` | Weeks, lessons, idea cards and Qisas lines |
| `notes.json` | Each lesson's notes and each week's cheat sheet, as HTML |
| `vocab.json` | The weekly word lists |
| `qv.js` | The Qisas an-Nabiyyin word deck |
| `study.js` | The "Test yourself" buttons |
| `mm.js` | The Language map tab |

## Make your own

You are welcome to copy this and build your own map.

- To change the content, edit `data.js`, `notes.json` and `vocab.json`. Keep the same shapes, and the page will draw whatever you put in.
- In `vocab.json`, add new words at the end. Do not reorder or delete rows, because `data.js` points at rows by their position.
- "Add to the map" (on the Language map tab) saves to the visitor's own browser, and its button says "Copy to send to Danyal". Change that name in `mm.js` to your own.

## Put it online

Any host for plain files works: point it at the `site` folder.

- **Cloudflare**: `wrangler.jsonc` is ready. Run `npx wrangler deploy`.
- **Netlify**: drag the `site` folder onto app.netlify.com/drop.

## Updates

This copy is updated as new weeks are added to the course.

## Credits

The notes come from our Arabic Year 1 classes with Sheikh Ammar. The code is free to reuse under the MIT License (see `LICENSE`).
