import { escapeHtml } from '../lib/dom.js';
import { rowSizes } from '../lib/treeLayout.js';
import { allGroups, bubbleShades, colour, skillBlock, strandColours } from './SkillBlock.js';

// The crown: x, y, radius, shade
const back = [[92, 88, 74, 'deep'], [298, 82, 78, 'violet'], [196, 66, 62, 'primary'], [62, 178, 58, 'ink'], [330, 176, 56, 'sky'], [84, 262, 66, 'deep'], [310, 262, 68, 'primary'], [196, 292, 78, 'ink']];
const front = [[132, 154, 104, 'ink'], [262, 150, 106, 'primary'], [142, 236, 94, 'deep'], [254, 240, 94, 'violet'], [196, 190, 112, 'deep']];
const circle = ([x, y, r, shade], i) => `<circle class="bubble" cx="${x}" cy="${y}" r="${r}" fill="url(#pocket-${shade})" style="--d:${(0.3 + i * 0.05).toFixed(2)}s"/>`;
const hanging = [[48, 306, 372], [84, 318, 424], [122, 318, 388], [272, 322, 410], [312, 322, 376], [346, 310, 432]];
const line = (x, y, d, i) => `<g class="strand" style="--d:${(0.1 + i * 0.07).toFixed(2)}s;stroke:${strandColours[i % 4]};fill:${strandColours[i % 4]}"><path pathLength="100" d="${d}"/><circle cx="${x}" cy="${y}" r="3.5"/></g>`;
const roots = [-150, -112, -72, 72, 112, 150].map((o, i) => {
  const x = 195 + o * 0.075, y = 480 + (i % 3) * 6;
  return line(195 + o, y, `M${x} 330V436C${x} 474 ${195 + o * 0.3} ${y} ${195 + o} ${y}`, i);
}).join('');

const tree = `<svg class="pocket-art" viewBox="0 0 390 500" aria-hidden="true">${bubbleShades('pocket')}
  <path class="trunk" d="M262 306C222 340 215 360 215 392V430C215 464 240 474 312 477H78C150 474 175 464 175 430V392C175 360 168 340 128 306Z"/>
  ${hanging.map(([x, a, b], i) => line(x, b, `M${x} ${a}V${b}`, i)).join('')}
  <g class="crown">${[...back, ...front].map(circle).join('')}</g>${roots}</svg>`;

/** Phones and tablets: one whole tree on the screen, showing one group at a time. */
export function SkillPocketTree() {
  const groups = allGroups();
  const panel = (g, k) => {
    const rows = rowSizes(g.items.length, 3), few = g.items.length < 4;
    const gap = 112, rowH = rows.length > 2 ? 104 : 134;
    const spots = rows.flatMap((n, r) => Array.from({ length: n }, (_, j) => ({ x: 195 + (j - (n - 1) / 2) * gap, y: 178 + (r - (rows.length - 1) / 2) * rowH })));
    // wires come up the trunk and out to each row
    let at = 0;
    const wires = rows.map((n) => { const a = spots[at], b = spots[(at += n) - 1]; return `<path class="wire" pathLength="100" d="M195 340V${a.y}H${a.x}"/><path class="wire" pathLength="100" d="M195 ${a.y}H${b.x}"/>`; }).join('');
    return `<div class="panel" role="tabpanel" id="skill-panel-${k}" aria-labelledby="skill-tab-${k}" style="--c:${colour(g.color)}">
      <svg class="pocket-art" viewBox="0 0 390 500" aria-hidden="true">${wires}</svg>
      <ul class="${few ? 'few' : ''}">${g.items.map((s, i) => `<li style="left:${(spots[i].x / 3.9).toFixed(2)}%;top:${(spots[i].y / 5).toFixed(2)}%;--i:${i}">${skillBlock(s)}</li>`).join('')}</ul></div>`;
  };
  return `<div class="pocket">
    <div class="pocket-tabs" role="tablist" aria-label="Skill groups">${groups.map((g, k) => `<button type="button" role="tab" id="skill-tab-${k}" aria-controls="skill-panel-${k}" style="--c:${colour(g.color)}">${escapeHtml(g.title)}</button>`).join('')}</div>
    <div class="pocket-stage">${tree}${groups.map(panel).join('')}</div>
    <p class="pocket-hint">Swipe the tree to see the next group</p>
  </div>`;
}
