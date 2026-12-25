import { roadmap } from '../config/content.js';
import { personalInfo } from '../config/personalInfo.js';
import { el, escapeHtml } from '../lib/dom.js';
import { Timeline } from '../components/Timeline.js';

const ribbon = (cls) => `<svg class="tape ${cls}" viewBox="0 0 400 420" aria-hidden="true"><path id="t${cls}" d="M390 30C150 0 30 190 190 230S350 90 210 110S40 300 390 390"/><text dy="5"><textPath href="#t${cls}">${(roadmap.ribbonWords.join(' ✦ ') + ' ✦ ').repeat(8)}</textPath></text></svg>`;

export function RoadmapSection() {
  return el(`<section id="roadmap">
    <h2 class="split">${roadmap.heading}</h2>
    <p>${escapeHtml(personalInfo.about)}</p>
    ${ribbon('a')}${ribbon('b')}
    ${Timeline()}
  </section>`);
}
