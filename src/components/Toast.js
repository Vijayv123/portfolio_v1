import { el } from '../lib/dom.js';
let node, timer;
/** Small confirmation message at the bottom of the screen. */
export function toast(message) {
  if (!node) { node = el('<div class="toast" role="status"></div>'); document.body.append(node); }
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => node.classList.remove('show'), 3200);
}
