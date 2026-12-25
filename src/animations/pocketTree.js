/* Skills on phones and tablets: the tree that shows one group at a time. */
import { animations } from '../config/animations.js';
import { $, $$ } from '../lib/dom.js';
import { motionOn } from '../lib/motion.js';

export function initPocketTree() {
  const root = $('.pocket');
  if (!root) return;
  const moving = motionOn(animations.skills.enabled);
  const tabs = $$('[role="tab"]', root), panels = $$('.panel', root), bar = $('.pocket-tabs', root), stage = $('.pocket-stage', root), crown = $('.crown', root);
  let at = 0, timer = 0, touched = false;

  function show(i) {
    at = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === at); t.tabIndex = k === at ? 0 : -1; panels[k].classList.toggle('on', k === at); });
    // only the row of tabs scrolls, never the page
    bar.scrollTo({ left: tabs[at].offsetLeft - bar.offsetLeft - (bar.clientWidth - tabs[at].offsetWidth) / 2, behavior: moving ? 'smooth' : 'auto' });
    crown.classList.remove('puff');
    if (moving) { crown.getBoundingClientRect(); crown.classList.add('puff'); }
  }
  const stop = () => { touched = true; clearInterval(timer); };

  tabs.forEach((t, i) => { t.onclick = () => { stop(); show(i); }; });
  bar.onkeydown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault(); stop(); show(at + step); tabs[at].focus({ preventScroll: true });
  };
  bar.addEventListener('pointerdown', stop);
  let from = null;
  stage.addEventListener('pointerdown', (e) => { stop(); from = e.isPrimary ? { x: e.clientX, y: e.clientY } : null; });
  stage.addEventListener('pointercancel', () => { from = null; });
  stage.addEventListener('pointerup', (e) => {
    if (!from) return;
    const dx = e.clientX - from.x, dy = e.clientY - from.y;
    from = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
  });

  show(0);
  if (!moving) return;
  root.classList.add('waiting');
  // it shows the groups by itself until the visitor touches it, and only while it is on screen
  new IntersectionObserver(([e]) => {
    const seen = e.isIntersecting && e.intersectionRatio > 0.3;
    if (seen) root.classList.remove('waiting');
    root.classList.toggle('awake', e.isIntersecting);
    clearInterval(timer);
    if (seen && !touched) timer = setInterval(() => show(at + 1), 4200 / (animations.speed || 1));
  }, { threshold: [0, 0.32] }).observe(stage);
}
