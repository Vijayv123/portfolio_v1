import { $$ } from '../lib/dom.js';

/** Splits .split headings into words that rise into place. */
export function initHeadings() {
  $$('.split').forEach((h) => {
    h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="w"><i style="--delay:${i * 0.09}s">${w}</i></span>`).join(' ');
  });
}
/** Adds .in when the reviews scroll into view. */
export function initReveals() {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.quotes').forEach((x) => io.observe(x));
}
