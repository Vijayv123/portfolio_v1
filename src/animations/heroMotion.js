/* Hero: the portrait, circles and icons follow the mouse a little, each at its own depth. */
import { animations } from '../config/animations.js';
import { $ } from '../lib/dom.js';
import { finePointer, motionOn, pointer } from '../lib/motion.js';

export function initHeroMotion() {
  const stage = $('.stage');
  if (!stage || !finePointer || !motionOn(animations.parallax.enabled)) return;
  const strength = animations.parallax.strength * animations.intensity;
  let x = 0, y = 0, visible = false, running = false;

  function follow() {
    const dx = pointer.x * strength - x, dy = pointer.y * strength - y;
    if (!visible || Math.abs(dx) + Math.abs(dy) < 0.001) { running = false; return; } // rest until the mouse moves again
    x += dx * 0.07;
    y += dy * 0.07;
    stage.style.setProperty('--px', x.toFixed(4));
    stage.style.setProperty('--py', y.toFixed(4));
    requestAnimationFrame(follow);
  }
  const wake = () => { if (!running && visible) { running = true; requestAnimationFrame(follow); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(stage);
  addEventListener('pointermove', wake, { passive: true });
}
