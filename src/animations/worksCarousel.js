/*
  My Works: a ring of cards.
  Laptops: driven by scrolling. Progress 0 to 0.22 swings the ring in; 0.2 to 0.95 turns it one card at a time.
  Phones and tablets: the page scrolls past normally, and a sideways swipe turns the ring.
*/
import { animations } from '../config/animations.js';
import { projects } from '../config/projects.js';
import { openProject, preloadBanners } from '../components/ProjectPage.js';
import { $, $$, clamp, onScroll } from '../lib/dom.js';
import { motionOn, reducedMotion } from '../lib/motion.js';

// Small screens, and any device whose main input is a finger. A laptop with a touch screen still counts as a laptop.
const touchLayout = matchMedia('(max-width: 760px), (pointer: coarse)');

export function initWorksCarousel() {
  const section = $('#works');
  if (!section || !projects.length) return;
  const ring = $('#ring'), ghost = $('#ghost'), cards = $$('.card'), dots = $$('#dots button');
  const sticky = motionOn(animations.works.sticky);
  const swing = motionOn(animations.works.transitions) ? animations.intensity : 0;
  const n = cards.length, step = 360 / n;
  let goal = 0, now = 0;
  // swipe layout: position of the ring in cards. It can pass the last card and carry on round to the first.
  let swipe = false, aim = 0, spin = 0, drag = null, swiped = false;

  const pick = (i) => openProject(i, { cards, show: (k) => { go(k, 'instant'); if (swipe) { spin = aim; paint(); } else if (sticky) { measure(); now = goal; paint(); } } });
  function go(i, behavior = 'smooth') {
    if (!sticky) return cards[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior });
    if (swipe) { aim = i + n * Math.round((aim - i) / n); return; } // the shorter way round
    const at = 0.2 + 0.75 * (n > 1 ? i / (n - 1) : 0);
    scrollTo({ top: section.offsetTop - innerHeight * 0.6 + at * (section.offsetHeight - innerHeight * 0.4), behavior });
  }
  ring.onclick = (e) => { if (swiped) return; const c = e.target.closest('.card'); if (c) pick(+c.dataset.i); };
  ring.onkeydown = (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset.i) { e.preventDefault(); pick(+e.target.dataset.i); }
  };
  // links elsewhere on the page, such as the hero ribbon, bring their project to the front
  $$('[data-project]').forEach((a) => {
    a.onclick = (e) => { e.preventDefault(); if (swipe) section.scrollIntoView({ behavior: 'smooth' }); go(+a.dataset.project, reducedMotion ? 'auto' : 'smooth'); cards[a.dataset.project].focus({ preventScroll: true }); };
  });
  $('#dots').onclick = (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };

  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); preloadBanners(); } }).observe(section);

  if (!sticky) return section.classList.add('flat');
  function layout() {
    swipe = touchLayout.matches;
    drag = null;
    swiped = false;
    section.classList.toggle('swipe', swipe);
    section.style.height = swipe ? '' : `${45 + n * animations.works.scrollPerProject}vh`;
  }
  layout();
  touchLayout.addEventListener('change', () => { layout(); measure(); paint(); });
  initSwipe();

  function paint() {
    // wider ring when there are many cards, so they never overlap
    const radius = ring.offsetWidth * Math.max(0.98, n > 2 ? 0.6 / Math.tan(Math.PI / n) : 0.98);
    const enter = swipe ? 1 : 1 - Math.pow(1 - clamp(now / 0.22), 3);
    const rest = (1 - enter) * swing;
    const turn = swipe ? spin * step : clamp((now - 0.2) / 0.75) * step * (n - 1);
    ring.style.transform = `translateZ(${-radius}px) translateY(${rest * 45}vh) rotateZ(${-rest * 32}deg) rotateX(${rest * 35}deg) rotateY(${-turn - rest * 140}deg)`;
    cards.forEach((c, i) => {
      c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      const facing = Math.cos(((i * step - turn - rest * 140) * Math.PI) / 180);
      c.classList.toggle('away', facing < 0.55);
      c.style.filter = `brightness(${0.35 + 0.65 * clamp(facing)})`;
    });
    const nearest = Math.round(turn / step), active = ((nearest % n) + n) % n;
    if (ghost.dataset.active !== String(active)) {
      ghost.dataset.active = active;
      ghost.textContent = projects[active].name;
      dots.forEach((b, i) => b.classList.toggle('on', i === active));
    }
    ghost.style.transform = `translateX(${(nearest - turn / step) * 30}vw)`;
    ghost.style.opacity = 1 - Math.abs(nearest - turn / step) * 1.6;
  }
  /** Sideways swipes turn the ring. CSS touch-action leaves vertical swipes to the page. */
  function initSwipe() {
    const stage = $('#stage');
    stage.addEventListener('pointerdown', (e) => {
      if (!swipe || !e.isPrimary || e.button) return;
      swiped = false;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: spin, lastX: e.clientX, lastT: e.timeStamp, speed: 0, on: false };
    });
    stage.addEventListener('pointermove', (e) => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
        drag.on = swiped = true; // from here on it is a swipe, so letting go must not open a card
        drag.x = e.clientX;
        stage.setPointerCapture(e.pointerId);
      }
      const ms = e.timeStamp - drag.lastT;
      if (ms > 0) drag.speed = drag.speed * 0.4 + ((e.clientX - drag.lastX) / ms) * 0.6;
      drag.lastX = e.clientX;
      drag.lastT = e.timeStamp;
      aim = spin = drag.from - (e.clientX - drag.x) / perCard();
    });
    const end = (e) => {
      if (drag?.id !== e.pointerId) return;
      const { on, speed, lastT } = drag;
      drag = null;
      if (!on) return;
      setTimeout(() => { swiped = false; }, 50); // after the click that follows letting go
      // a quick flick carries on a little, then the ring settles on a card
      const flick = e.type === 'pointerup' && e.timeStamp - lastT < 80 ? speed * 150 : 0;
      aim = Math.round(spin - flick / perCard());
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('dragstart', (e) => { if (swipe) e.preventDefault(); });
  }
  const perCard = () => Math.min(180, ring.offsetWidth * 0.8); // px of swipe that turns the ring by one card
  function measure() {
    const b = section.getBoundingClientRect();
    goal = clamp((innerHeight * 0.6 - b.top) / (b.height - innerHeight * 0.4));
  }
  onScroll(measure);
  (function ease() {
    now += (goal - now) * Math.min(1, 0.08 * animations.speed);
    if (!drag?.on) spin += (aim - spin) * Math.min(1, 0.13 * animations.speed);
    const b = section.getBoundingClientRect();
    if (b.top < innerHeight && b.bottom > 0) paint();
    requestAnimationFrame(ease);
  })();
}
