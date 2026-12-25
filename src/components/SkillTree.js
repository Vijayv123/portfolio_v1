import { skills } from '../config/skills.js';
import { theme } from '../config/theme.js';
import { escapeHtml } from '../lib/dom.js';
import { treeLayout, treeShapes } from '../lib/treeLayout.js';
import { icon } from './icons.js';

const colour = (name) => theme.colors[name] || name;
const n1 = (v) => +v.toFixed(1);

/** Left side dark, right side bright, like light falling on the crown. */
const shade = (x, W, i) => (x < W * 0.36 ? ['ink', 'deep'][i % 2] : x < W * 0.62 ? ['primary', 'deep'][i % 2] : ['violet', 'sky', 'primary'][i % 3]);

/** The drawing: crown, trunk, roots and hanging lines. The skills themselves are real text on top. */
function drawing(shape, t) {
  const bubble = (c, i, layer) => {
    // the crown opens outwards from the trunk
    const far = Math.hypot(c.x - t.W / 2, c.y - t.ground) / t.ground;
    return `<circle class="bubble" cx="${n1(c.x)}" cy="${n1(c.y)}" r="${n1(c.r)}" fill="url(#${shape}-${shade(c.x, t.W, i + layer)})" style="--d:${(0.35 + far * 0.7).toFixed(2)}s"/>`;
  };
  const tones = { ink: ['#3a4c9c', 'var(--ink)'], deep: ['#3f74dd', '#14297f'], primary: ['#6fb0ff', 'var(--primary)'], violet: ['#c5b0ff', 'var(--secondary)'], sky: ['#c3efff', '#2ba9e6'] };
  const strandColours = ['var(--accent)', 'var(--secondary)', 'var(--primary)', '#8fc0ff'];
  return `<svg class="tree-art ${shape}" viewBox="0 0 ${t.W} ${n1(t.H)}" aria-hidden="true">
    <defs>${Object.entries(tones).map(([k, [a, b]]) => `<radialGradient id="${shape}-${k}" cx=".32" cy=".24" r=".85"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></radialGradient>`).join('')}</defs>
    <path class="trunk" d="${t.trunk}"/>
    ${t.hang.map((h, i) => `<g class="hang" style="--d:${(1.5 + (i % 5) * 0.12).toFixed(2)}s;stroke:${strandColours[i % 4]};fill:${strandColours[i % 4]}"><path pathLength="100" d="M${n1(h.x)} ${n1(h.y)}V${n1(h.end)}"/><circle cx="${n1(h.x)}" cy="${n1(h.end)}" r="${shape === 'wide' ? 6 : 4}"/></g>`).join('')}
    ${t.back.map((c, i) => bubble(c, i, 1)).join('')}${t.front.map((c, i) => bubble(c, i, 0)).join('')}
    ${t.strands.map((s, i) => `<g class="strand" style="--d:${(i * 0.06).toFixed(2)}s;stroke:${strandColours[i % 4]};fill:${strandColours[i % 4]}"><path pathLength="100" d="${s.d}"/><circle cx="${n1(s.x)}" cy="${n1(s.y)}" r="${shape === 'wide' ? 5 : 3.5}"/></g>`).join('')}
  </svg>
  <svg class="tree-art wires ${shape}" viewBox="0 0 ${t.W} ${n1(t.H)}" aria-hidden="true">
    ${t.wires.map((d) => `<path class="wire" pathLength="100" d="${d}"/><path class="spark" pathLength="100" d="${d}"/>`).join('')}
    ${t.ends.map((e) => `<circle class="wire-end" cx="${n1(e.x)}" cy="${n1(e.y)}" r="${shape === 'wide' ? 6 : 4}"/>`).join('')}
  </svg>`;
}

const cube = '<svg class="cube" viewBox="0 0 100 100" aria-hidden="true"><path class="cube-top" d="M8 24 26 6H94L76 24Z"/><path class="cube-side" d="M76 24 94 6V76L76 94Z"/><path class="cube-front" d="M8 24H76V94H8Z"/><path class="cube-band" d="M8 84H76V94H8Z"/></svg>';

export function SkillTree() {
  const groups = skills.groups.filter((g) => g.items.length);
  const build = skills.canBuild.items;
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const wide = treeLayout(total, Math.ceil(build.length / 2), treeShapes.wide);
  const tall = treeLayout(total, Math.ceil(build.length / 2), treeShapes.tall);
  const spot = (name, x, y, t) => `--${name}x:${(x / t.W * 100).toFixed(2)}%;--${name}y:${(y / t.H * 100).toFixed(2)}%`;
  const keys = [...groups.map((g) => [g.title, colour(g.color)]), ...(build.length ? [[skills.canBuild.title, colour('accent')]] : [])];

  let at = 0;
  const blocks = groups.map((g, k) => `<ul class="blocks" data-group="${k}" aria-label="${escapeHtml(g.title)}" style="--c:${colour(g.color)}">${g.items.map((s) => {
    const i = at++, w = wide.slots[i], p = tall.slots[i];
    return `<li style="${spot('w', w.x, w.y, wide)};${spot('t', p.x, p.y, tall)};--i:${i}"><span class="block"><span class="cube-box">${cube}${s.mark ? `<i class="mark" aria-hidden="true">${escapeHtml(s.mark)}</i>` : icon(s.icon || 'code')}</span><b>${escapeHtml(s.name)}</b></span></li>`;
  }).join('')}</ul>`).join('');

  const string = (side) => `<ul class="string" data-group="${groups.length}" aria-label="${escapeHtml(skills.canBuild.title)}" style="${spot('w', wide.strings[side], wide.stringY, wide)};${spot('t', tall.strings[side], tall.stringY, tall)};--side:${side}">${build.map((b, i) => (i % 2 === side ? `<li style="--i:${i}">${escapeHtml(b)}</li>` : '')).join('')}</ul>`;

  return `<div class="tree-key" role="group" aria-label="Highlight a group">${keys.map(([title, c], k) => `<button type="button" data-group="${k}" aria-pressed="false" style="--c:${c}">${escapeHtml(title)}</button>`).join('')}</div>
  <div class="tree" style="--wide:${wide.W}/${n1(wide.H)};--tall:${tall.W}/${n1(tall.H)}">
    ${drawing('wide', wide)}${drawing('tall', tall)}
    ${blocks}${build.length ? string(0) + (build.length > 1 ? string(1) : '') : ''}
  </div>`;
}
