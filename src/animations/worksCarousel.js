/*
  My Works: a ring of cards driven by scrolling.
  Progress 0 to 0.22 swings the ring in; 0.2 to 0.95 turns it one card at a time.
*/
import { animations } from '../config/animations.js';
import { projects } from '../config/projects.js';
import { openProject, preloadBanners } from '../components/ProjectPage.js';
import { $, $$, clamp, onScroll } from '../lib/dom.js';
import { motionOn, reducedMotion } from '../lib/motion.js';

export function initWorksCarousel() {
  const section = $('#works');
  if (!section || !projects.length) return;
  const ring = $('#ring'), ghost = $('#ghost'), cards = $$('.card'), dots = $$('#dots button');
  const sticky = motionOn(animations.works.sticky);
  const swing = motionOn(animations.works.transitions) ? animations.intensity : 0;
  const n = cards.length, step = 360 / n;
  let goal = 0, now = 0;

  const pick = (i) => openProject(i, { cards, show: (k) => { go(k, 'instant'); if (sticky) { measure(); now = goal; paint(); } } });
  function go(i, behavior = 'smooth') {
    if (!sticky) return cards[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior });
    const at = 0.2 + 0.75 * (n > 1 ? i / (n - 1) : 0);
    scrollTo({ top: section.offsetTop - innerHeight * 0.6 + at * (section.offsetHeight - innerHeight * 0.4), behavior });
  }
  ring.onclick = (e) => { const c = e.target.closest('.card'); if (c) pick(+c.dataset.i); };
  ring.onkeydown = (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i) { e.preventDefault(); pick(+e.target.dataset.i); }
  };
  // links elsewhere on the page, such as the hero ribbon, bring their project to the front
  $$('[data-project]').forEach((a) => {
    a.onclick = (e) => { e.preventDefault(); go(+a.dataset.project, reducedMotion ? 'auto' : 'smooth'); cards[a.dataset.project].focus({ preventScroll: true }); };
  });
  $('#dots').onclick = (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };

  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); preloadBanners(); } }).observe(section);

  if (!sticky) return section.classList.add('flat');
  section.style.height = `${45 + n * animations.works.scrollPerProject}vh`;

  function paint() {
    // wider ring when there are many cards, so they never overlap
    const radius = ring.offsetWidth * Math.max(0.98, n > 2 ? 0.6 / Math.tan(Math.PI / n) : 0.98);
    const enter = 1 - Math.pow(1 - clamp(now / 0.22), 3);
    const rest = (1 - enter) * swing;
    const turn = clamp((now - 0.2) / 0.75) * step * (n - 1);
    ring.style.transform = `translateZ(${-radius}px) translateY(${rest * 45}vh) rotateZ(${-rest * 32}deg) rotateX(${rest * 35}deg) rotateY(${-turn - rest * 140}deg)`;
    cards.forEach((c, i) => {
      c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      const facing = Math.cos(((i * step - turn - rest * 140) * Math.PI) / 180);
      c.classList.toggle('away', facing < 0.55);
      c.style.filter = `brightness(${0.35 + 0.65 * clamp(facing)})`;
    });
    const active = Math.round(turn / step);
    if (ghost.dataset.active !== String(active)) {
      ghost.dataset.active = active;
      ghost.textContent = projects[active].name;
      dots.forEach((b, i) => b.classList.toggle('on', i === active));
    }
    ghost.style.transform = `translateX(${(active - turn / step) * 30}vw)`;
    ghost.style.opacity = 1 - Math.abs(active - turn / step) * 1.6;
  }
  function measure() {
    const b = section.getBoundingClientRect();
    goal = clamp((innerHeight * 0.6 - b.top) / (b.height - innerHeight * 0.4));
  }
  onScroll(measure);
  (function ease() {
    now += (goal - now) * Math.min(1, 0.08 * animations.speed);
    const b = section.getBoundingClientRect();
    if (b.top < innerHeight && b.bottom > 0) paint();
    requestAnimationFrame(ease);
  })();
}
