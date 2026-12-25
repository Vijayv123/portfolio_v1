import { animations } from '../config/animations.js';
import { heroDesign } from '../config/heroDesign.js';
import { escapeHtml } from '../lib/dom.js';
import { icon } from './icons.js';

/** A 3D tile with an icon, floating beside the portrait. */
const techIcon = (t, i) => `<span class="tech" style="left:${t.x}%;top:${t.y}%;--depth:${t.depth};--i:${i}"><span class="tile ${t.style}" style="--tilt:${t.tilt}deg">${icon(t.icon)}</span></span>`;

// The orbit is a flat ring seen at an angle, drawn in two halves so it passes behind and in front of the portrait.
const A = 690, B = 175, WIDTH = 26, THIN = 7;
const half = (sweep) => `M${-A} 0A${A} ${B} 0 0 ${sweep} ${A} 0H${A - WIDTH}A${A - WIDTH} ${B - THIN} 0 0 ${1 - sweep} ${WIDTH - A} 0Z`;
const orbit = (side) => {
  const { colors } = heroDesign.orbit;
  const front = side === 'front', sweep = front ? 0 : 1;
  return `<svg class="orbit ${side}" viewBox="0 0 1155 1227" aria-hidden="true">
    <defs><linearGradient id="orbit-${side}"><stop offset="0" stop-color="${colors[0]}"/><stop offset=".5" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[0]}"/></linearGradient></defs>
    <path transform="translate(577 880) rotate(-14)" d="${half(sweep)}" fill="url(#orbit-${side})" stroke="url(#orbit-${side})"/></svg>
    <svg class="orbit bead-layer ${side}" viewBox="0 0 1155 1227" aria-hidden="true"><g transform="translate(577 880) rotate(-14)"><circle class="bead" r="13" style="offset-path:path('M${front ? -A + 13 : A - 13} 0A${A - 13} ${B - 3} 0 0 0 ${front ? A - 13 : -A + 13} 0')"/></g></svg>`;
};

/** Which file the browser picks. Also used by vite.config.js to start the download early. */
export const portraitSources = {
  srcset: `./${heroDesign.portrait.small} 620w, ./${heroDesign.portrait.large} ${heroDesign.portrait.width}w`,
  sizes: '(max-width: 760px) 80vw, 46vw',
};

/** The portrait with its circles, orbit and floating icons. Everything is set in config/heroDesign.js. */
export function PortraitStage() {
  const { portrait: p, techIcons, halo, orbit: ring } = heroDesign;
  const off = (setting, name) => (setting.enabled ? '' : ` ${name}`);
  const showOrbit = ring.show ? orbit : () => '';
  return `<div class="stage${off(animations.portrait, 'no-sway')}${off(animations.techIcons, 'no-icon-motion')}${off(animations.orbit, 'no-bead')}" style="--halo-in:${halo[0]};--halo-out:${halo[1]};--sway:${animations.portrait.speed || 1};--drift:${animations.techIcons.speed || 1};--orbit-speed:${animations.orbit.speed || 1}">
    <div class="halo" aria-hidden="true"></div>
    <div class="figure"><div class="sway">
      ${showOrbit('back')}
      <img src="./${p.large}" srcset="${portraitSources.srcset}" sizes="${portraitSources.sizes}" width="${p.width}" height="${p.height}" alt="${escapeHtml(p.alt)}" fetchpriority="high" decoding="sync">
      ${showOrbit('front')}
    </div></div>
    <div class="techs" aria-hidden="true">${techIcons.map(techIcon).join('')}</div>
  </div>`;
}
