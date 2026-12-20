# How to write a SeeStack lesson

SeeStack teaches tech to complete beginners with animated pictures. Learners take every word as true, and most of them read on a phone, inside Instagram. This guide is the bar every lesson must meet.

## 1. Read first
- `README.md`
- `js/art.js` (machines, people, `svg`, `at`, `flow`, `pill`, `txt`, `bubble`, `ground`, `panel`…) and `js/art2.js` (terminal, router, switchBox, packet, envelope, wifi, firewall, tower, port, container, pod, helm, ship, gitGraph, pipeline, gauge, bell, robot, neuralNet, token, scatter, queue, stopwatch, shield, key, core, doc, folder, stat).
- `js/kit.js` (card, list, grid, code, area, versus, bar, widget, good/bad/note, pills/press, sortGame).
- Example lessons: `js/lessons/load-balancers.js` (scenes + a game), `js/lessons/capacity-game.js`, `js/lessons/vpc-basics.js`, `js/lessons/api-gateway.js` (uses `sortGame`).

## 2. Shape of a lesson
`js/lessons/<id>.js` exports `{ id, title, steps, quiz, recap, sources }`, like the examples.
- **7 to 9 steps.** Tags: `Story` (opening analogy), `Big idea`, `Try it` (interactive, uses `mount`), `Fact`, `Careful` (common mistake or danger), `Recap` (last step).
- Start with a **Story** step: an everyday analogy (post office, shop, kitchen, school, train station). Keep that analogy alive through the lesson.
- **At least one `Try it` step** where the learner changes something and *sees* the result change (slider, buttons, sorting game, step-through). It must teach the idea, not decorate.
- **Quiz: 4 questions**, each with `why`. Test understanding (“what happens if…”), not trivia. Vary the right answer’s position.
- `recap`: one or two sentences with the main words in `<b>`.
- `sources`: 2 to 7 authoritative pages **you actually opened** while writing. Every fact must be backed by a listed source.

## 3. Writing
- Plain English a 15-year-old can follow. Short sentences. One idea per step. Body: one or two short `<p>` or a short `<ul>` (max about 60 words). `key`: one line that sums up the step.
- Explain every new word the first time, or link it to the glossary: `[[shown text|glossary-key]]`.
- Commands and code go in `<code>`. Show real, working commands only.
- Money examples may use ₹ or $; say which.
- No hype, no jokes that confuse, no “simply”/“just”.

## 4. Accuracy (the most important rule)
- Every fact must come from an authoritative source: RFCs, official docs (kernel.org, man7.org, docs.docker.com, kubernetes.io, git-scm.com, IETF, IANA, Cloudflare/Google/AWS engineering docs, the Google SRE books, peer-reviewed papers, official model/vendor docs). Use web search and open the page. Wikipedia only to find a better source.
- Do not invent numbers. If a number changes over time (prices, versions, counts, market share), say “as of December 2026” or avoid it.
- Prefer “usually”/“often” over false absolutes. If experts disagree, say so in one line.
- Commands must be correct for a current Linux distribution / current tool version.
- If you cannot verify something, leave it out. Never write command output or error messages from memory: run the command (in a harmless way) or copy it from official docs.
- **Privacy:** never put anything from this computer into a lesson (real hostnames, user names, IP addresses, locations, command output that reveals where it ran). Use example values such as `192.0.2.10`, `example.com`, user `sam`.
- Some sites (Cloudflare, gnu.org, Red Hat) block automated fetches; use another authoritative source.

## 5. Visual bar (“award-winning, never cheap”)
- Scene space is **360 × 260**. Everything must sit fully inside it: no text running off the edge, no shapes overlapping text, no labels covering other labels. Leave ~10 px margin.
- Each scene shows **one idea at a glance**, with a clear focal point. Build it from art pieces placed with `at(x, y, piece, { s, d })`, with staggered `d` delays (0 → ~1.4 s) so it assembles like a little film.
- Show movement with `flow(path, …)` (glowing packets on a rail). Use people (`person`, `crowd`), `nimbus()` (the mascot), `robot()` and objects to tell the story, not boxes of text.
- Text in scenes: short labels only (`pill`, `txt`, `bubble`, `card`). Minimum font size 9.5. Never more than ~3 cards of text in one scene.
- Use the palette `C` (sky, coral, mint, lilac, sun, pink, ink…). Use flat colours; `light.js` adds the shading automatically.
- No emoji inside SVG scenes (they render differently on each phone). Emoji are fine only in `courses.js` icons.
- Every scene needs a meaningful `label` (screen-reader description).
- Each scene must look different from the one before it. Vary layouts: left-to-right flows, top-down, close-ups, comparisons (`versus`), maps.
- Widgets (`Try it`): use `widget(el, { view, label, controls }, draw)`; buttons with `w-pill` and `aria-pressed`; the readout line uses `good()/bad()/note()`. Keep controls to 1–2 rows. Text in widgets min 10.5.
- If you need a new shape, define a small helper at the top of your lesson file using flat fills (see `lb` in `load-balancers.js`). Do not edit shared files.

## 6. Check your work
1. `node tools/check.mjs id1,id2,...` must print `all good ✓` for your lessons (ignore problems in other people’s lessons).
2. Screenshot all your scenes: `tools/shot.sh id1,id2 /path/to/out.png 2400` (a server must be running on port 5200: `python3 tools/serve.py 5200` in the background if `curl -s localhost:5200` fails). Open the PNG and **look at every scene**. Fix any overlap, clipped text, empty-looking scene or ugly layout. Repeat until every scene looks polished. Use a taller height (e.g. 4000) for many lessons, or shoot one or two lessons at a time.
3. Re-read every sentence against your sources.

## 7. Files you may touch
- Your own lesson files `js/lessons/<id>.js`.
- Your own glossary file `js/gloss/<file>.js` (format: `key: { term: 'Name', def: 'One or two short sentences.', eg: 'optional example' }`). Before adding a key, search `js/glossary.js` and `js/gloss/` for it: reuse an existing key when it fits (e.g. `ip-address`, `dns`, `packet`, `router`, `server`, `container`). Keys are lowercase-with-dashes. Run `node tools/check.mjs` (all lessons) before you finish: if it reports a key of yours "defined twice", delete your copy and link the existing key instead.
- Nothing else: not `courses.js`, `art*.js`, `kit.js`, `light.js`, `app.js`, CSS, or other people’s files. Do not deploy and do not run automated tests against seestack.vercel.app.
