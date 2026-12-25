/* Footer: routes a circuit trace from the name to each contact link, and powers it on in view. */
import { $, $$ } from '../lib/dom.js';

export function initFooterCircuit() {
  const footer = $('.footer'), board = $('.board');
  if (!footer) return;
  const groups = $$('.traces g', board), pads = $$('.pad', board), name = $('.wordmark', board);

  function route() {
    const o = board.getBoundingClientRect(), n = name.getBoundingClientRect();
    const stacked = pads[0] && pads[0].getBoundingClientRect().top > n.bottom;
    const mid = (pads.length - 1) / 2;
    pads.forEach((pad, i) => {
      const p = pad.getBoundingClientRect();
      const x = p.left - o.left, y = p.top - o.top + p.height / 2;
      let d;
      if (stacked) { // phone: run down the left edge, then turn in to each pad
        const lane = 14 + (pads.length - 1 - i) * 7 - (pads.length - 1) * 3.5;
        d = `M${lane} ${n.top - o.top + n.height / 2}V${y - (x - lane) / 2}L${lane + (x - lane) / 2} ${y}H${x}`;
      } else { // leave the name as a tight bus, then turn 45 degrees to reach each pad
        const x0 = n.right - o.left + 18, y0 = n.top - o.top + n.height / 2 + (i - mid) * 12;
        const rise = Math.abs(y - y0);
        const turn = x0 + (x - x0) * 0.3 + (mid - Math.abs(i - mid)) * 16;
        d = `M${x0} ${y0}H${turn}L${Math.min(turn + rise, x - 8)} ${y}H${x}`;
      }
      $$('path', groups[i]).forEach((path) => path.setAttribute('d', d));
    });
  }

  pads.forEach((pad, i) => {
    const link = pad.closest('a'), hot = (on) => () => groups[i].classList.toggle('hot', on);
    link.onpointerenter = link.onfocus = hot(true);
    link.onpointerleave = link.onblur = hot(false);
  });

  new ResizeObserver(route).observe(board);
  document.fonts.ready.then(route);
  document.fonts.addEventListener?.('loadingdone', route);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) footer.classList.add('in');
    footer.classList.toggle('live-now', e.isIntersecting); // pulses pause off screen
    // the footer has its own WhatsApp and back to top, so the floating buttons step aside
    document.documentElement.classList.toggle('at-footer', e.isIntersecting);
  }, { threshold: 0.3 }).observe(board);
}
