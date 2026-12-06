# MD.K real-browser UI harness

Playwright (global install; `NODE_PATH=$(npm root -g)` is set automatically if `require('playwright')` fails) drives the
real `index.html` over `file://`. Fonts are blocked (`fonts.googleapis|gstatic`), so font requests are ignored in the
error check.

```
npm run test:ui                      # = node tests/ui/crawl.js   (full: every deck x every game, 3 profiles)
node tests/ui/crawl.js --quick       # seeded sample: 3 decks per type, 1 wrong-answer deck per type
```

Options: `--profiles=phone,desktop,ipad` `--suites=nav,decks,wrong,edge,overflow,dark,compat` `--only=<id substring|type>`
`--workers=2` (pages per profile) `--seed=N` `--out=DIR` (screenshots + `results.json`, default `$TMPDIR/mdk-ui`)
`--no-shots` `--verbose` `--browsers=chromium,firefox,webkit` (engines that are not installed are skipped and reported).
Exit code 1 when any check fails.

## Profiles
phone 390x844 (touch, isMobile; drags use CDP `Input.dispatchTouchEvent`, taps use `touchscreen.tap`),
iPad-like 820x1180 (same, touch), desktop 1280x800 (real mouse).

## What runs
* `nav` – landing, every subject, every chapter (coming-soon panel for empty chapters), deck cards, deck tabs, every back
  button, game / direction / round-length segments, topic chips (incl. "all" collapse, too-few-cards warning), hint
  toggle, weak toggle disabled/enabled, browse for each deck type (card counts), reset confirm (cancel + confirm).
* `decks` – each deck x each game in `MDK.gamesFor(deck)`: round length 10, solved with real input. `tests/ui/solvers.js`
  derives answers from the deck data (`MDK.decks` JSON) plus what is on screen (text / SVG markup) and never touches game
  internals. mcq family: click or keys 1-4; drag games: drag, tap-then-tap or alternating; order: drag handle, up/down
  buttons, keyboard arrows. Asserts: summary reached, 100% on a perfect run, progress saved, no console/page errors,
  no `.drag-ghost`, no horizontal overflow, no document/window listener leak after "לתפריט".
* `wrong` – deliberate wrong answers/drops: feedback visible, scoring drops, "practice mistakes", weak toggle count,
  weak-only round size, again / menu.
* `edge` – quit via ✕ for every game (listener count), quit while a drag is held, reload on every screen, bogus
  settings (unknown deck/game/dir, n=NaN, cats junk) and corrupt `mdk.progress`.
* `overflow` – `scrollWidth <= innerWidth` at 360/390/820/1280 on landing, subjects, chapters, setups, browse (sample in
  --quick, all decks in full), plus play + summary of one deck per type.
* `dark` – dark scheme screenshots of every screen type + contrast scan (< AA reported as soft findings).
* `compat` – static scan of CSS/JS for newer features (`compat-scan.json`), and emulation of engines without
  `light-dark()` / `:has()` by corrupting those tokens in the served CSS (`compat-*.png`, `compat-emulation.txt`).

Soft findings (tap targets < 40px, covered drop targets, solver notes, contrast) are printed but do not fail the run.
