import { animations } from '../config/animations.js';
import { motionOn } from './motion.js';

/** Turns animation settings into <html> classes. Colours and fonts are already in the page (see themeVars.js). */
export function applyTheme() {
  const off = {
    'no-waves': !motionOn(animations.waves.enabled),
    'no-reviews-motion': !motionOn(animations.reviews.enabled),
    'no-float': !motionOn(animations.reviews.float),
    'no-portal': !motionOn(animations.portal.enabled),
    'no-timeline-motion': !motionOn(animations.timeline.reveal),
    'no-ribbons': !animations.timeline.ribbons,
    'no-footer-motion': !motionOn(animations.footer.enabled),
  };
  Object.entries(off).forEach(([name, on]) => document.documentElement.classList.toggle(name, on));
}
