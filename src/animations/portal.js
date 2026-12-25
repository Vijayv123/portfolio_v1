import { $, clamp, onScroll, sectionTop } from '../lib/dom.js';
import { animations } from '../config/animations.js';
import { motionOn } from '../lib/motion.js';

/** The contact portal opens wider as you arrive. */
export function initPortal() {
  const portal = $('#portal');
  if (!portal) return;
  onScroll(() => {
    const closed = motionOn(animations.portal.enabled) ? clamp(sectionTop('contact') / innerHeight) : 0;
    portal.style.setProperty('--open', 1 - closed * 0.55);
  });
}
