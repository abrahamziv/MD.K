# MD.K — deck & game contract

Everything the app shows is **data (a deck) + a game that knows the deck's `type`**. Add a deck to a chapter by
calling `MDK.registerDeck({...})` in that chapter's file (`js/decks/chNN.js`, Biochemistry = Lehninger chapter NN).
`npm test` validates every deck against the rules below. Hebrew is used for UI text (`title`, `subtitle`); all
exam terms stay in English, exactly as in the book.

## Rules for content (non-negotiable)
1. **Only facts that appear in the book chapter** (Lehninger, *Principles of Biochemistry*, 8th ed.). Never from memory.
2. Respect the syllabus: for chapters where only some sub-sections are required (1, 12, 13, 14, 22, 23) use only those
   sub-sections, and nothing from the excluded ones (see `js/syllabus.js`).
3. Every deck carries `source` (which table/figure/section) and `pages` (PDF page numbers of the book files) and
   `draft: true`. The UI shows a "טיוטה" badge until a person verifies the deck.
4. Don't copy long passages or book figures. Short facts, names, step lists, small tables are fine.
   Molecules/diagrams are redrawn as our own data (`s`, `img`, `nodes`).
5. Text markup inside any string shown by the app: `^superscript^`, `_subscript_` (e.g. `Ca^2+^`, `H_2_O`).
   Don't use a bare `_` or `^` otherwise.

## Common deck fields
```js
MDK.registerDeck({
  id: 'ch03-aa-classes',          // unique across the whole app: 'ch<NN>-<slug>'
  subject: 'biochem', chapter: 3, // chapter = Lehninger chapter number (must exist in js/syllabus.js)
  type: 'pairs',                  // structure | table | pairs | order | sort | diagram
  title: 'סיווג חומצות אמינו',      // Hebrew, short
  subtitle: 'לפי שרשרת הצד',         // Hebrew, short
  source: 'Lehninger 8th ed., §3.1, Table 3-1',
  pages: '361-366',               // PDF pages in the split book files
  draft: true,
  items: [ ... ]                  // type specific, below. Item ids unique inside the deck.
});
```

## Types

### `structure`  (existing)  — recognise a molecule/picture, name it
Item: `{ id, name, cat, confuse:[ids], s:{a,b,h} }` — see README "Item format". Instead of `s` an item may carry
`img:{ w, h, body }` (own drawing: `body` is SVG markup inside a `w`×`h` viewBox; stroke/fill default to `currentColor`).
Deck needs `cats:{ KEY:'Hebrew label' }`; each item's `cat` is one of the keys. ≥ 6 items. Games: `mcq`, `dnd` (exist).

### `table`  (existing) — see `js/decks/enzyme-tables.js`
`cols:[{id,label}]`, items `{id, cells:{colId: 'text' | ['text',...]}}`. ≥ 4 rows. Games: `tmcq`, `tfill` (exist).

### `pairs`  — term ↔ definition / name ↔ role (drag-and-drop matching + multiple choice)
```js
labels: { a: 'Amino acid', b: 'Side-chain class' },   // English column names
items:  [ { id:'gly', a:'Glycine', b:'Nonpolar, aliphatic' }, ... ]
```
≥ 4 items. `a` values unique, short (≤ 40 chars). `b` ≤ 110 chars (b values may repeat, e.g. a class shared by many).
Games: `pmatch` (drag each term onto its partner, rounds of 4–6), `pmcq` (4 options, either direction).

### `order`  — put the steps in sequence (pathways, cascades)
```js
items: [ { id:'glycolysis', title:'Glycolysis, preparatory phase',
           steps:['Glucose','Glucose 6-phosphate','Fructose 6-phosphate', ...],  // 3–14 steps, in the correct order
           note:'optional Hebrew/English hint shown under the title' } ]
```
Step strings unique inside an item. Games: `order` (drag steps into order; check; one item per round).

### `sort`  — put every item into its group
```js
groups: { polar:'Polar, uncharged', acidic:'Acidic', basic:'Basic', nonpolar:'Nonpolar' },   // 2–5 groups
items:  [ { id:'ser', text:'Serine', group:'polar' }, ... ]
```
≥ 6 items; every group has ≥ 2 items; `text` unique, ≤ 40 chars. Games: `sort` (drag/tap items into group buckets).

### `diagram`  — fill the blanks in a labelled diagram (pathway, cycle, complex)
```js
items: [ { id:'urea-cycle', title:'Urea cycle',
           w: 5, h: 4,                                   // grid size in cells (1 cell ≈ 150×70 px)
           nodes:[ { id:'orn', x:0, y:2, text:'Ornithine' }, { id:'cit', x:2, y:0, text:'Citrulline', kind:'oval' }, ... ],
           edges:[ ['orn','cit','CPS I step'], ['cit','asa'] ],   // [fromId, toId, optional edge label]
           blanks:['cit','asa','arg'] } ]                  // nodes that may be hidden for the player (3–8)
```
`x` ∈ [0, w-1], `y` ∈ [0, h-1] (fractions allowed), node `text` unique and ≤ 30 chars, `kind` ∈ `box` (default) |
`oval` | `plain`. Edge labels ≤ 24 chars. Edges must reference existing nodes. The game hides some `blanks` each
round and the player drags the right text into each hole. Games: `dlabel`.

## Game contract (engines)
```js
MDK.registerType({ id:'pairs', min:4, card(item, deck){ return '<html>' }, browse(deck, stat){ return '<html>' } });
MDK.registerGame({ id:'pmatch', types:['pairs'], title:'...Hebrew...', desc:'...',
  start(stage, ctx) {            // ctx: deck, items (already filtered), n (0 = all), setProgress(i,total),
    return { stop() {} };        //      record(item, ok), onDone(results = [{item, ok}])
  } });
```
Engine rules: use `MDK.pick(deck.id, ctx.items, n)` for weighted sampling; call `ctx.record(item, ok)` exactly once per
item, `ok` = right on the first try; call `ctx.onDone(results)` at the end; `stop()` must remove every listener/timer/ghost.
Input: **mouse drag, touch drag and tap-then-tap must all work** (copy the pointer pattern in `js/games/tablefill.js`),
plus keyboard where practical. Layout works from 360 px wide phones to desktop; dark mode via the CSS variables in
`css/style.css`; content cells use `dir="ltr" lang="en"`, Hebrew UI text is RTL. No external libraries.
Each engine keeps its CSS in its own file `css/g-<name>.css` (already linked in `index.html`).
