import { skills } from '../config/skills.js';
import { theme } from '../config/theme.js';
import { escapeHtml } from '../lib/dom.js';
import { icon } from './icons.js';

export const colour = (name) => theme.colors[name] || name;

const cube = '<svg class="cube" viewBox="0 0 100 100" aria-hidden="true"><path class="cube-top" d="M8 24 26 6H94L76 24Z"/><path class="cube-side" d="M76 24 94 6V76L76 94Z"/><path class="cube-front" d="M8 24H76V94H8Z"/><path class="cube-band" d="M8 84H76V94H8Z"/></svg>';

/** One skill: a 3D block with its logo, and its name below. */
export const skillBlock = (s) => `<span class="block"><span class="cube-box">${cube}${s.mark ? `<i class="mark" aria-hidden="true">${escapeHtml(s.mark)}</i>` : icon(s.icon || 'code')}</span><b>${escapeHtml(s.name)}</b></span>`;

/** The groups that have something in them. */
export const skillGroups = () => skills.groups.filter((g) => g.items.length);

/** The same, with "What I build" as the last group. Used by the phone and tablet tree. */
export const allGroups = () => [...skillGroups(), { color: 'accent', ...skills.canBuild }].filter((g) => g.items.length);

const tones = { ink: ['#3a4c9c', 'var(--ink)'], deep: ['#3f74dd', '#14297f'], primary: ['#6fb0ff', 'var(--primary)'], violet: ['#c5b0ff', 'var(--secondary)'], sky: ['#c3efff', '#2ba9e6'] };
/** Shaded colours for the round bubbles. Each drawing needs its own prefix. */
export const bubbleShades = (prefix) => `<defs>${Object.entries(tones).map(([k, [a, b]]) => `<radialGradient id="${prefix}-${k}" cx=".32" cy=".24" r=".85"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></radialGradient>`).join('')}</defs>`;
export const strandColours = ['var(--accent)', 'var(--secondary)', 'var(--primary)', '#8fc0ff'];
