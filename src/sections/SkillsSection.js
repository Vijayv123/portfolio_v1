import { skills } from '../config/skills.js';
import { el, escapeHtml } from '../lib/dom.js';
import { SkillPocketTree } from '../components/SkillPocketTree.js';
import { SkillTree } from '../components/SkillTree.js';

export function SkillsSection() {
  return el(`<section id="skills">
    <h2 class="split">${escapeHtml(skills.heading)}</h2>
    <p>${escapeHtml(skills.text)}</p>
    ${SkillTree()}
    ${SkillPocketTree()}
  </section>`);
}
