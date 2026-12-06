/* Deck types known to the app shell. A type provides:
     min      fewest items a round needs                       (default 2)
     card(it, deck)  html for one item in browse / summary lists
     browse(deck)    optional: whole-deck html for the browse screen (default: grid of cards, grouped by cat)
   Game files for other types (pairs, order, sort, diagram) register their own type next to their games. */
MDK.registerType({
  id: 'structure',
  card: (it) => `<div class="fpic">${MDK.render(it)}</div><div class="fname" dir="ltr" lang="en">${MDK.esc(it.name)}</div>`
});

MDK.registerType({
  id: 'table',
  card: (it, d) => `<div class="fname" dir="ltr" lang="en">${MDK.fmt(MDK.cellList(it, d.cols[0].id).join(', '))}</div>
    <div class="vals" dir="ltr" lang="en">${d.cols.slice(1).map(c => MDK.fmt(MDK.cellList(it, c.id).join(', '))).join('<br>')}</div>`,
  browse: (d, stat) => `<div class="twrap"><table class="tbl" dir="ltr" lang="en"><thead><tr>${d.cols.map(c => `<th>${MDK.esc(c.label)}</th>`).join('')}<th></th></tr></thead><tbody>${d.items.map(it =>
    `<tr>${d.cols.map(c => `<td>${MDK.fmt(MDK.cellList(it, c.id).join(', '))}</td>`).join('')}<td class="muted" dir="rtl">${stat(it)}</td></tr>`).join('')}</tbody></table></div>`
});
