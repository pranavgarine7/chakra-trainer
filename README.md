# Chakra Trainer app

Static, phone-first web app (no build step, no sign-in). Trainer data stays on each phone (localStorage, videos in IndexedDB).

- `index.html` styles and shell, `app.js` the app, `figure.js` the animated rider figure.
- `library.js` is the ONLY central content file: blueprints, moves, combo toolkit, cue bank, weights, animation specs. Updating it never touches trainer data.
- `sw.js` + `manifest.webmanifest` make it installable and offline when served over https (GitHub Pages). They are ignored inside a Claude artifact.

## Updating the library
1. Edit the Claude Doc "Chakra choreo, cue and weights library", or edit `library.js` directly.
2. To regenerate from the doc: read the doc with Claude Docs tools, save the read result, then
   `python3 -I build/x2t.py <docs-read-result.txt>` (writes lib.md), `python3 -I build/parse.py lib.md build/raw.json`, `node build/build-lib.js build/raw.json library.js`.
3. New moves need an animation spec in `build-lib.js` (object `A`), or they show "No animation yet".
4. Bump `CACHE` in `sw.js` when shipping so phones pick up the change, then republish.
