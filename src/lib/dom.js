export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const clamp = (v) => Math.min(1, Math.max(0, v));
export const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
/** Build an element from an HTML string. */
export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
/** Add nodes in order. Ones already in place are not moved, because moving restarts their animations. */
export function place(parent, nodes) {
  nodes.forEach((node, i) => {
    if (node.parentNode === parent) return;
    parent.insertBefore(node, nodes.slice(i + 1).find((n) => n.parentNode === parent) || null);
  });
}
/** Top of a section in the viewport; Infinity if the section was removed. */
export const sectionTop = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
/** Run on scroll and resize, plus once now. */
export function onScroll(fn) {
  addEventListener('scroll', fn, { passive: true });
  addEventListener('resize', fn);
  fn();
}
