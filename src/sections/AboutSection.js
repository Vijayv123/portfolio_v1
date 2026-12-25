import { about, skills } from '../config/content.js';
import { personalInfo } from '../config/personalInfo.js';
import { el, escapeHtml } from '../lib/dom.js';
import { Timeline } from '../components/Timeline.js';

const ribbon = (cls) => `<svg class="tape ${cls}" viewBox="0 0 400 420" aria-hidden="true"><path id="t${cls}" d="M390 30C150 0 30 190 190 230S350 90 210 110S40 300 390 390"/><text dy="5"><textPath href="#t${cls}">${(about.ribbonWords.join(' ✦ ') + ' ✦ ').repeat(8)}</textPath></text></svg>`;

export function AboutSection() {
  return el(`<section id="about">
    <h2 class="split">${about.heading}</h2>
    <p>${escapeHtml(personalInfo.about)}</p>
    <ul class="skills" id="skills" aria-label="Skills">${skills.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
    ${ribbon('a')}${ribbon('b')}
    <span id="experience"></span>
    ${Timeline()}
  </section>`);
}
