import { works } from '../config/content.js';
import { projects } from '../config/projects.js';
import { el, escapeHtml } from '../lib/dom.js';
import { projectCard } from '../components/ProjectCard.js';

export function WorksSection() {
  return el(`<section id="works"><div id="pin">
    <h2 id="big">${works.heading}</h2>
    <div id="ghost" aria-hidden="true"></div>
    <div id="stage"><div id="ring">${projects.map((p, i) => projectCard(p, i, projects.length)).join('')}</div></div>
    <div id="dots">${projects.map((p, i) => `<button type="button" data-i="${i}">${escapeHtml(p.name)}</button>`).join('')}</div>
  </div></section>`);
}
