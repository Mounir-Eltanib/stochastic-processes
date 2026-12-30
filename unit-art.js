// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const C = (cx, cy, r, cls = '') => `<circle class="d ${cls}" pathLength="1" style="--k:${k++}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // 1 Nested scope frames and a binding arrow.
    reset(P('M226 36H568V148H226Z') + P('M262 66H532V132H262Z', 'a') +
      P('M300 96Q360 54 418 96', 'a') + C(418, 96, 7) +
      Tx(280, 118, 'local', 20) + Tx(452, 56, 'static parent', 20)),
    // 2 A memory row with an index arrow and a pointer hop to a heap cell.
    reset(P('M228 96H452') + Array.from({ length: 4 }, (_, i) => P(`M${250 + i * 56} 82v28`, 'a')).join('') +
      P('M362 70Q420 34 488 70') + C(488, 96, 12, 'a') +
      Tx(250, 60, 'base + k × size', 20) + Tx(476, 140, 'heap', 20, 'a')),
    // 3 A precedence tree for a + b * c.
    reset(P('M398 44L332 100M398 44L464 100') + P('M464 100L430 148M464 100L518 148') +
      Tx(398, 38, '+', 24, '', 'middle') + Tx(322, 118, 'a', 22, 'a', 'middle') + Tx(464, 118, '*', 24, '', 'middle') +
      Tx(430, 166, 'b', 22, 'a', 'middle') + Tx(518, 166, 'c', 22, 'a', 'middle')),
  ];
})();
