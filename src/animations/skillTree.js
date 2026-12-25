/* Skills: the tree grows once when it comes into view. Its small loops only run while it is on screen. */
import { animations } from '../config/animations.js';
import { $, $$ } from '../lib/dom.js';
import { motionOn } from '../lib/motion.js';

export function initSkillTree() {
  const tree = $('.tree');
  if (!tree) return;
  const strings = $$('.string', tree);

  if (motionOn(animations.skills.enabled)) {
    tree.classList.add('waiting');
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.07) tree.classList.remove('waiting');
      tree.classList.toggle('awake', e.isIntersecting);
    }, { threshold: [0, 0.08] }).observe(tree);
    // the labels drop when they are reached, which on a phone is later than the crown
    const drop = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('up'); drop.unobserve(e.target); }
    }), { threshold: 0.2 });
    strings.forEach((s) => { s.classList.add('up'); drop.observe(s); });
  }

  // a button above the tree lights up its group; pressing it again shows everything
  const keys = $$('.tree-key button');
  keys.forEach((key) => {
    key.onclick = () => {
      const on = key.getAttribute('aria-pressed') !== 'true';
      keys.forEach((k) => k.setAttribute('aria-pressed', on && k === key));
      tree.classList.toggle('picking', on);
      $$('[data-group]', tree).forEach((g) => g.classList.toggle('picked', on && g.dataset.group === key.dataset.group));
    };
  });
}
