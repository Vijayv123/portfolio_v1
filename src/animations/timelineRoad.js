/* Roadmap: a winding road that draws itself through each milestone. Also the flash after the projects. */
import { animations } from '../config/animations.js';
import { $, $$, clamp, onScroll, sectionTop } from '../lib/dom.js';
import { motionOn } from '../lib/motion.js';

export function initTimelineRoad() {
  const road = $('#road');
  if (!road) return;
  const steps = $$('.step'), live = $('.live'), n = steps.length;
  let length = 0;

  function draw() {
    const r = road.getBoundingClientRect();
    const k = motionOn(animations.timeline.reveal) ? clamp((innerHeight * 0.7 - r.top) / r.height) : 1;
    live.style.strokeDashoffset = length * (1 - k);
    steps.forEach((s, i) => s.classList.toggle('on', k >= (i + 0.45) / n));

    const t = sectionTop('skills') / innerHeight, here = sectionTop('roadmap') / innerHeight;
    const flash = $('#flash');
    if (flash) flash.style.opacity = motionOn(animations.timeline.flash) ? Math.max(0, 1 - Math.abs(t - 0.6) / 0.35) * 0.95 : 0;
    if (motionOn(animations.timeline.ribbons)) $$('.tape').forEach((e, i) => { e.style.translate = `0 ${here * (i ? 90 : -120) * animations.intensity}px`; });
  }
  function layout() {
    const w = road.clientWidth, s = road.offsetHeight / n, small = innerWidth < 760;
    const pts = steps.map((_, i) => ({ x: small ? (i % 2 ? 44 : 30) : w * (i % 2 ? 0.66 : 0.34), y: s * (i + 0.5) }));
    let d = `M${small ? 30 : -60} 0Q${pts[0].x} 0 ${pts[0].x} ${pts[0].y}`;
    pts.forEach((a, i) => {
      steps[i].style.left = a.x + 'px';
      steps[i].style.top = a.y + 'px';
      steps[i].classList.toggle('left', !small && i % 2 === 1);
      const b = pts[i + 1];
      if (!b) return;
      const mx = (a.x + b.x) / 2, my = a.y + s / 2, q = (i % 2 ? -1 : 1) * w * (small ? 0.04 : 0.24);
      d += `C${a.x} ${a.y + s * 0.5} ${mx + q} ${my + s * 0.3} ${mx} ${my}C${mx - q} ${my - s * 0.3} ${b.x} ${b.y - s * 0.5} ${b.x} ${b.y}`;
    });
    d += `Q${pts[n - 1].x} ${s * n} ${w * 0.5} ${s * n}`;
    $$('path', road).forEach((p) => p.setAttribute('d', d));
    length = live.getTotalLength();
    live.style.strokeDasharray = length;
    draw();
  }
  addEventListener('resize', layout);
  layout();
  document.fonts.ready.then(layout);
  onScroll(draw);
}
