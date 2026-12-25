import { navigation } from '../config/navigation.js';
import { personalInfo } from '../config/personalInfo.js';
import { el, escapeHtml } from '../lib/dom.js';
import { reducedMotion } from '../lib/motion.js';
import { channels, linkAttrs } from './SocialLinks.js';
import { icon } from './icons.js';

/** A circuit board: traces run from the name to each contact channel. Drawn by animations/footerCircuit.js. */
export function Footer() {
  const list = channels();
  const node = el(`<footer class="footer"><div class="board">
    <svg class="traces" aria-hidden="true">${list.map((_, i) => `<g style="--i:${i}"><path class="trace" pathLength="100"/><path class="pulse" pathLength="100"/></g>`).join('')}</svg>
    <div class="board-main">
      <div class="board-name">
        <a href="#home" class="wordmark" aria-label="${escapeHtml(personalInfo.name)}, back to home">${[...personalInfo.wordmark].map((c, i) => `<span aria-hidden="true" style="--i:${i}">${escapeHtml(c)}</span>`).join('')}</a>
        <p>${escapeHtml(personalInfo.footerIntro)}</p>
      </div>
      <ul class="pads">${list.map((c, i) => `<li style="--i:${i}"><a ${linkAttrs(c)}><span class="pad">${icon(c.key)}</span><span><b>${c.label}</b><small>${escapeHtml(c.detail)}</small></span></a></li>`).join('')}</ul>
    </div>
    <div class="board-end">
      <p>© ${personalInfo.copyrightYear} ${escapeHtml(personalInfo.name)}</p>
      <div class="board-nav">${navigation.map((n) => `<a href="#${n.id}">${n.label}</a>`).join('')}</div>
      <button type="button" id="top">Back to top ${icon('up')}</button>
    </div>
  </div></footer>`);
  node.querySelector('#top').onclick = () => scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  return node;
}
