import { animations } from '../config/animations.js';
import { $, onScroll } from '../lib/dom.js';
import { finePointer, motionOn } from '../lib/motion.js';

/** Scroll progress bar and cursor ring. */
export function initPageChrome() {
  onScroll(() => { $('#bar').style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight || 1)})`; });
  if (!finePointer || !motionOn(animations.cursor.enabled)) return;
  const dot = $('#dot');
  addEventListener('pointermove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    dot.classList.toggle('big', !!e.target.closest?.('a,button'));
  });
}
