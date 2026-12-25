import { personalInfo } from '../config/personalInfo.js';
import { hero } from '../config/content.js';
import { heroDesign } from '../config/heroDesign.js';
import { $, el, escapeHtml } from '../lib/dom.js';
import { icon } from '../components/icons.js';
import { PortraitStage } from '../components/PortraitStage.js';
import { ProjectRibbon } from '../components/ProjectRibbon.js';
import { Waves } from '../components/Waves.js';

/** The name, one letter at a time. The last word is blue, underlined and rises in one piece. */
function nameHtml(name) {
  const words = name.split(' ');
  let n = 0;
  const rise = (parts) => parts.map((c) => `<span class="w"><i style="--delay:${(n++ * 0.035).toFixed(3)}s">${escapeHtml(c)}</i></span>`).join('');
  return words.map((word, i) => (i && i === words.length - 1
    ? `<span class="last" aria-hidden="true">${rise([word])}<svg viewBox="0 0 140 12" preserveAspectRatio="none"><path pathLength="100" d="M3 9Q60 1 137 5"/></svg></span>`
    : `<span aria-hidden="true">${rise([...word])}</span>`)).join(' ');
}

/** Also written into index.html by vite.config.js, so it must not touch the browser. */
export function heroHtml() {
  const button = (b, cls, content) => `<a class="btn ${cls}" href="#${b.target}">${content}</a>`;
  const { primaryButton: first, secondaryButton: second } = hero;
  return `<section id="home" style="--hero-bg:${heroDesign.background}">
    <div class="hero-main">
      <div class="hero-text">
        ${hero.badge ? `<p class="badge up">${escapeHtml(hero.badge)}</p>` : ''}
        <h1 aria-label="${escapeHtml(personalInfo.fullName)}">${nameHtml(personalInfo.fullName)}</h1>
        <p class="roles up" style="--delay:.12s">${personalInfo.roles.map((r) => `<span>${escapeHtml(r)}</span>`).join('')}</p>
        <p class="intro up" style="--delay:.2s">${escapeHtml(personalInfo.introduction)}</p>
        <div class="stats up" style="--delay:.28s">${hero.stats.map((s) => `<div>${icon(s.icon)}<span><b>${escapeHtml(s.value)}</b>${escapeHtml(s.label)}</span></div>`).join('')}</div>
        <div class="row up" style="--delay:.36s">${button(first, 'main', `${escapeHtml(first.label)} ${icon('arrow')}`)}${button(second, 'outline', `${icon('email')} ${escapeHtml(second.label)}`)}</div>
      </div>
      ${PortraitStage()}
    </div>
    ${ProjectRibbon()}
    ${Waves()}
  </section>`;
}

/** The hero is normally in the page already. */
export const HeroSection = () => $('#home') || el(heroHtml());
