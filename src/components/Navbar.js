import { menu, navButton } from '../config/navigation.js';
import { personalInfo } from '../config/personalInfo.js';
import { $, $$, el, escapeHtml, onScroll } from '../lib/dom.js';
import { icon } from './icons.js';
import { linkAttrs, menuChannels } from './SocialLinks.js';

const logo = '<svg class="logo" viewBox="0 0 78 40" aria-hidden="true"><path d="M0 0H13L22 25 31 0H43L27 40H16ZM36 0H48L57 25 66 0H78L62 40H51Z"/></svg>';

/** Also written into index.html by vite.config.js, so it must not touch the browser. */
export function navbarHtml() {
  const connect = (attrs) => `<a class="btn main" ${attrs} href="#${navButton.target}">${icon('send')} ${navButton.label}</a>`;
  return `<nav>
    <a href="#home" class="brand">${logo}${escapeHtml(personalInfo.fullName)}</a>
    <div id="links">${menu.map((n) => `<a href="#${n.id}"${n.id === 'home' ? ' class="on"' : ''}>${n.label}</a>`).join('')}${connect('id="talk-menu"')}</div>
    <div class="nav-social">${menuChannels().map((c) => `<a class="${c.key}" ${linkAttrs(c)} aria-label="${c.label}">${icon(c.key)}</a>`).join('')}</div>
    ${connect('id="talk"')}
    <button class="btn" id="menu" aria-label="Menu" aria-expanded="false" aria-controls="links">${icon('menu')}</button>
  </nav>`;
}

export const Navbar = () => $('nav') || el(navbarHtml());

export function initNavbar() {
  const button = $('#menu'), links = $('#links'), items = $$('#links a:not(.btn)');
  const show = (open) => { links.classList.toggle('open', open); button.setAttribute('aria-expanded', open); };
  button.onclick = () => show(!links.classList.contains('open'));
  links.onclick = (e) => { if (e.target.closest('a')) show(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') show(false); });
  addEventListener('pointerdown', (e) => { if (!e.target.closest('nav')) show(false); });

  // start a section's heading animation when it reaches the middle of the screen
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('go');
  }), { rootMargin: '-40% 0px -50%' });
  $$('main > section').forEach((s) => spy.observe(s));

  // highlight the section in the middle of the screen, or the part of it (such as Skills) that is just below the menu
  const targets = [...new Set([...$$('main > section'), ...items.map((a) => $(a.hash)).filter(Boolean)])];
  onScroll(() => {
    $('nav').classList.toggle('solid', scrollY > 30);
    let current = null, best = -Infinity;
    targets.forEach((t) => {
      const { top } = t.getBoundingClientRect();
      const line = t.matches('main > section') ? innerHeight * 0.45 : 150;
      if (top <= line && top > best) { best = top; current = t.id; }
    });
    items.forEach((a) => a.classList.toggle('on', a.hash === '#' + current));
  });
}
