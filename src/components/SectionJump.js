import { navigation } from '../config/navigation.js';
import { $, $$, el, onScroll } from '../lib/dom.js';
import { reducedMotion } from '../lib/motion.js';

/** Up / down buttons that move one section at a time. */
export function SectionJump() {
  return el(`<div id="jump">
    <button type="button" id="up" class="off"><span></span><b aria-hidden="true">↑</b></button>
    <button type="button" id="down"><span></span><b aria-hidden="true">↓</b></button></div>`);
}

export function initSectionJump() {
  const sections = $$('main > section');
  onScroll(() => {
    let at = sections.reduce((n, s, i) => (s.getBoundingClientRect().top <= innerHeight * 0.5 ? i : n), 0);
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) at = sections.length - 1;
    [['#up', at - 1], ['#down', at + 1]].forEach(([id, i]) => {
      const button = $(id), target = sections[i];
      button.classList.toggle('off', !target);
      if (!target) return;
      const label = navigation.find((n) => n.id === target.id)?.label ?? target.id;
      button.querySelector('span').textContent = label;
      button.setAttribute('aria-label', 'Go to ' + label);
      button.onclick = () => target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  });
}
