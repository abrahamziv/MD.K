# MD.K

A study web app for practicing biochemistry for the medical exam. Hebrew UI, English terms, same as the exam.
Works on phone, iPad and laptop. No build step, no server: plain HTML/CSS/JS. Published at - https://abrahamziv.github.io/MD.K/

## Status
Covers the 2027-2028 Biochemistry syllabus (Lehninger, 8th ed.): all 18 chapters have decks (172 decks, ~1,650 items).
Molecular Biology, Cell Biology and Physiology show their syllabus chapters with "coming soon".
**Every chapter deck is a draft** (`draft: true`, shown as a yellow "טיוטה" badge) until a person has checked it against the book.
Content rules, deck types and the game contract are in `docs/FORMATS.md`.

## Games
| Game | Deck type | What it does |
|---|---|---|
| Multiple choice (`mcq`) / Drag & drop (`dnd`) | structure | Structure ↔ name, look-alike distractors; own drawings (`s` atoms/bonds or `img`) |
| Table questions (`tmcq`) / Fill the table (`tfill`) | table | Any column → any column; blanks in the book's table layout |
| Match pairs (`pmatch`) / Questions (`pmcq`) | pairs | Term ↔ definition, drag & drop or 4 options |
| Put in order (`order`) | order | Arrange pathway/cascade steps (drag, ▲▼ buttons or arrow keys) |
| Sort into groups (`sort`) | sort | Drag each item into its category bucket |
| Label the diagram (`dlabel`) | diagram | Drag labels into the holes of a pathway/cycle diagram |

All drag games work with mouse, touch and tap-then-tap (keyboard where noted). No flashcards by design.
Shared features: topic filter, round length, "review mistakes", weighted practice (missed items come back more often),
progress saved in the browser (localStorage), light + dark.

## Project layout
```
index.html                      entry point; every script/style carries ?v=<hash> (npm run stamp)
css/style.css, css/g-*.css      styling (shared + one file per game family)
js/syllabus.js                  the 4 exam subjects + chapters, copied from the syllabus PDF
js/core.js, js/types.js         registries, progress, sampling, deck-type registry
js/render.js                    structure data -> SVG
js/app.js                       screens: subjects -> chapters -> chapter -> deck setup -> play / summary / browse
js/games/*.js                   one file per game family (mcq, dragdrop, tablemcq, tablefill, pairs, order, sort, diagram)
js/decks/chNN.js                decks of Lehninger chapter NN (+ functional-groups.js, enzyme-tables.js: user-supplied decks)
docs/FORMATS.md                 content rules + data formats + game contract
tests/*.test.js                 unit + data validation (npm test)
tests/ui/                       real-browser crawl: every deck x game, phone / iPad / desktop (npm run test:ui)
tools/                          stamp.js (cache busting), split-pdf.sh
```

## Table decks (memorise-from-the-book tables)
Decks with `type: 'table'` hold a table: `cols` plus one item per row (`cells`: a string, or an array when a row lists several values).
Games for tables (`types: ['table']`): **Table questions** (`js/games/tablemcq.js`, any column -> any column, 4 options,
many-to-many cells accept every correct answer) and **Fill the table** (`js/games/tablefill.js`, blanks in the book's layout).
Text markup in cells: `^sup^`, `_sub_`. Data entered so far: Lehninger tables 6-1, 6-2, 6-3 (`js/decks/enzyme-tables.js`).
A game declares which deck types it supports with `types` (default `['structure']`).

## Adding a new deck
1. Copy `js/decks/functional-groups.js` to `js/decks/<new-deck>.js`.
2. Change `id`, `subject` (one of the ids in `js/syllabus.js`), `title`, `subtitle`, `cats` and the `items`.
3. Add `<script src="js/decks/<new-deck>.js"></script>` in `index.html` under "decks".

A deck tab appears on the home screen automatically.

### Item format
```js
{ id: 'ester', name: 'Ester', cat: 'O', confuse: ['thioester', 'anhydride'],
  s: {                       // structure
    a: [[0,0,'R1'], [1,0,'C'], [2,0,'O'], [3,0,'R2'], [1,1,'O']],   // atoms: x, y, label, charge?
    b: [[0,1], [1,2], [2,3], [1,4,2]],                               // bonds: from, to, order?
    h: [1,2,4]                                                       // atoms inside the hint box
  } }
```
- Coordinates are in bond lengths; y points down. Labels like `R1` render as R¹. Charge: `'+'` or `'−'`.
- `cat` sets the hint colour: C (grey), O (red), N (blue), S (yellow), P (orange).
- `confuse` lists look-alike items used as wrong answers.

## Adding a new game
Create `js/games/<game>.js`:
```js
MDK.registerGame({ id: 'my-game', title: 'שם המשחק', start(stage, ctx) {
  // ctx: deck, items, n, dir ('s2n' | 'n2s' | 'mix'), setProgress(i, total), record(item, ok), onDone(results)
  return { stop() {} };
}});
```
Then add its `<script>` tag in `index.html`. It shows up in the game picker.

## Run locally
Open `index.html` in a browser. That's it.

## Tests
```
npm test          # unit + deck data validation + cache-bust stamps
npm run test:ui   # Playwright crawl (needs playwright + chromium); add -- --quick for a ~4 min sample
```
Uses Node's built-in test runner (Node 20+), no dependencies. `tests/decks.test.js` validates every registered deck
automatically (unique ids, valid `confuse`/bond/hint references, every structure renders), so a new deck is checked
the moment it is added. `tests/core.test.js` covers progress tracking, weighted sampling and distractors.

## Releasing (cache busting)
GitHub Pages lets browsers cache scripts for ~10 minutes, which can show a mix of old and new files (e.g. buttons that silently do nothing).
`index.html` therefore links every script/stylesheet with `?v=<hash>`. After changing any `js/` or `css/` file run:
```
npm run stamp
```
`npm test` fails if the stamps are out of date.
