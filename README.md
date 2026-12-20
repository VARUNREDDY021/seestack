# SeeStack

**Learn tech by seeing it.** Free, open-source, picture-by-picture lessons that take complete beginners from zero to real skills. Mobile-first.

First course: **Cloud & AWS**: Beginner (5 chapters, 14 lessons), Intermediate (7 chapters, 15 lessons), Advanced (6 chapters, 15 lessons) and Professional (7 chapters, 15 lessons). More topics come next (networking, Linux, containers, system design, DevOps, AI).

## How it works
- Every lesson is a short story of animated 2D scenes (hand-built SVG), with tappable glossary words, mini-games, a quiz and a list of sources.
- No sign-up, no backend: progress and streaks live in the browser (`localStorage`).
- Plain static site: no build step, no dependencies. Runs free on Vercel.

## Run locally
```bash
python3 -m http.server 5200
```
Then open http://localhost:5200

## Check content
```bash
node tools/check.mjs
```
Imports every lesson, renders every scene, and checks steps, quiz answers, glossary links and sources.

## Add a lesson
1. Add it to `js/courses.js` under a chapter with `ready: true`.
2. Create `js/lessons/<id>.js` (copy `what-is-a-server.js`). Build scenes from `js/art.js` so the style stays consistent.
3. Link glossary words with `[[shown text|glossary-key]]`; add new terms to `js/glossary.js`.
4. **Accuracy rule:** every fact must come from an authoritative source listed in `sources`. Date anything that changes (counts, prices, market share).
5. Run `node tools/check.mjs`.

## Deploy (Vercel free tier)
Import the repo in Vercel as a static site (framework: *Other*, no build command, output directory: `.`), or run `npx vercel --prod` in this folder.

## License
MIT. Not affiliated with Amazon Web Services; AWS service names are used only to teach about them.

## How the art is lit

Lessons draw with flat colours. `js/light.js` turns them into shaded shapes: shared gradients, soft shadows and glows. So a new lesson gets the same look for free. Add `data-flat=""` to a shape to leave it flat.

`js/geo.js` holds real coastlines, simplified from [Natural Earth](https://www.naturalearthdata.com/) (public domain). Use `globe(r, { face: [lat, lon] })` or `worldMap(w)` with `onGlobe` / `onMap` to place cities at their true positions.
