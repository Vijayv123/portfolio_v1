import { projects } from '../config/projects.js';
import { escapeHtml } from '../lib/dom.js';
import { icon } from './icons.js';

/** The projects at the bottom of the hero. A click brings that project to the front (see animations/worksCarousel.js). */
export function ProjectRibbon() {
  const items = projects.map((p, i) => ({ ...p.ribbon, i })).filter((r) => r.name);
  return `<ul class="ribbon" aria-label="Projects">${items.map((r, k) => `<li style="--k:${k}">
    <a href="#works" data-project="${r.i}"><span class="ribbon-icon">${icon(r.icon)}</span><span><b>${escapeHtml(r.name)}</b><small>${escapeHtml(r.text)}</small></span></a></li>`).join('')}</ul>`;
}
