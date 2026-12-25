import { skills } from '../config/skills.js';
import { escapeHtml } from '../lib/dom.js';
import { treeLayout } from '../lib/treeLayout.js';
import { bubbleShades, colour, skillBlock, skillGroups, strandColours } from './SkillBlock.js';

const n1 = (v) => +v.toFixed(1);

/** Left side dark, right side bright, like light falling on the crown. */
const shade = (x, W, i) => (x < W * 0.36 ? ['ink', 'deep'][i % 2] : x < W * 0.62 ? ['primary', 'deep'][i % 2] : ['violet', 'sky', 'primary'][i % 3]);

/** The drawing: crown, trunk, roots and hanging lines. The skills themselves are real text on top. */
function drawing(t) {
  const bubble = (c, i, layer) => {
    // the crown opens outwards from the trunk
    const far = Math.hypot(c.x - t.W / 2, c.y - t.ground) / t.ground;
    return `<circle class="bubble" cx="${n1(c.x)}" cy="${n1(c.y)}" r="${n1(c.r)}" fill="url(#wide-${shade(c.x, t.W, i + layer)})" style="--d:${(0.35 + far * 0.7).toFixed(2)}s"/>`;
  };
  return `<svg class="tree-art" viewBox="0 0 ${t.W} ${n1(t.H)}" aria-hidden="true">
    ${bubbleShades('wide')}
    <path class="trunk" d="${t.trunk}"/>
    ${t.hang.map((h, i) => `<g class="hang" style="--d:${(1.5 + (i % 5) * 0.12).toFixed(2)}s;stroke:${strandColours[i % 4]};fill:${strandColours[i % 4]}"><path pathLength="100" d="M${n1(h.x)} ${n1(h.y)}V${n1(h.end)}"/><circle cx="${n1(h.x)}" cy="${n1(h.end)}" r="6"/></g>`).join('')}
    ${t.back.map((c, i) => bubble(c, i, 1)).join('')}${t.front.map((c, i) => bubble(c, i, 0)).join('')}
    ${t.strands.map((s, i) => `<g class="strand" style="--d:${(i * 0.06).toFixed(2)}s;stroke:${strandColours[i % 4]};fill:${strandColours[i % 4]}"><path pathLength="100" d="${s.d}"/><circle cx="${n1(s.x)}" cy="${n1(s.y)}" r="5"/></g>`).join('')}
  </svg>
  <svg class="tree-art wires" viewBox="0 0 ${t.W} ${n1(t.H)}" aria-hidden="true">
    ${t.wires.map((d) => `<path class="wire" pathLength="100" d="${d}"/><path class="spark" pathLength="100" d="${d}"/>`).join('')}
    ${t.ends.map((e) => `<circle class="wire-end" cx="${n1(e.x)}" cy="${n1(e.y)}" r="6"/>`).join('')}
  </svg>`;
}

/** Laptops: every skill on one wide tree. */
export function SkillTree() {
  const groups = skillGroups();
  const build = skills.canBuild.items;
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const wide = treeLayout(total, Math.ceil(build.length / 2));
  const spot = (x, y) => `left:${(x / wide.W * 100).toFixed(2)}%;top:${(y / wide.H * 100).toFixed(2)}%`;
  const keys = [...groups.map((g) => [g.title, colour(g.color)]), ...(build.length ? [[skills.canBuild.title, colour('accent')]] : [])];

  let at = 0;
  const blocks = groups.map((g, k) => `<ul class="blocks" data-group="${k}" aria-label="${escapeHtml(g.title)}" style="--c:${colour(g.color)}">${g.items.map((s) => {
    const i = at++;
    return `<li style="${spot(wide.slots[i].x, wide.slots[i].y)};--i:${i}">${skillBlock(s)}</li>`;
  }).join('')}</ul>`).join('');

  const string = (side) => `<ul class="string" data-group="${groups.length}" aria-label="${escapeHtml(skills.canBuild.title)}" style="${spot(wide.strings[side], wide.stringY)};--side:${side}">${build.map((b, i) => (i % 2 === side ? `<li style="--i:${i}">${escapeHtml(b.name)}</li>` : '')).join('')}</ul>`;

  return `<div class="skills-wide"><div class="tree-key" role="group" aria-label="Highlight a group">${keys.map(([title, c], k) => `<button type="button" data-group="${k}" aria-pressed="false" style="--c:${c}">${escapeHtml(title)}</button>`).join('')}</div>
  <div class="tree" style="aspect-ratio:${wide.W}/${n1(wide.H)}">
    ${drawing(wide)}
    ${blocks}${build.length ? string(0) + (build.length > 1 ? string(1) : '') : ''}
  </div></div>`;
}
