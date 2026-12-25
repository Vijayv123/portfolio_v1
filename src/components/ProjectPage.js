/*
  A full-screen page for one project. The clicked card grows into the cover,
  and shrinks back into its place when the page closes.
*/
import { animations } from '../config/animations.js';
import { projects } from '../config/projects.js';
import { $, $$, el, escapeHtml } from '../lib/dom.js';
import { motionOn } from '../lib/motion.js';
import { icon } from './icons.js';

const pad = (n) => String(n).padStart(2, '0');
const wrap = (i) => (i + projects.length) % projects.length;
const link = (url, label, cls = '') => (url ? `<a class="btn ${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>` : '');
const moving = () => motionOn(animations.projectOpen.enabled);
const EASE = 'cubic-bezier(.3,.8,.15,1)';

let page, at = 0, deck, closing = false;

const cover = (p, i) => `<div class="cover${p.banner ? ' photo' : ''}" style="--h:${p.hue}">
  ${p.banner ? `<img src="${escapeHtml(p.banner)}" alt="${escapeHtml(p.name)} banner" width="1600" height="900">` : `<svg viewBox="0 0 200 100" aria-hidden="true">${p.icon}</svg>`}
  <small>${pad(i + 1)} / ${pad(projects.length)}</small>
  <div><h2 id="project-name">${escapeHtml(p.name)}</h2><p>${escapeHtml(p.category)}</p></div>
</div>`;

const sheet = (p, i) => {
  const buttons = link(p.url, 'Visit project', 'main') + link(p.githubPrivate ? '' : p.githubUrl, 'View code');
  return `<div class="sheet" style="--h:${p.hue}"><div class="sheet-in">
    <p class="lead">${escapeHtml(p.description)}</p>
    ${buttons ? `<div class="row">${buttons}</div>` : ''}
    ${p.features.length ? `<h3>What’s inside</h3>
    <ul class="features">${p.features.map((f, k) => `<li style="--k:${k}">${escapeHtml(f)}</li>`).join('')}</ul>` : ''}
    ${p.screenshots.length ? `<div class="shots">${p.screenshots.map((s, k) => `<img src="${escapeHtml(s)}" alt="${escapeHtml(p.name)}, screen ${k + 1}" loading="lazy">`).join('')}</div>` : ''}
    ${p.technologies.length ? `<h3>Built with</h3><ul class="skills">${p.technologies.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>` : ''}
    ${projects.length > 1 ? `<div class="pager">
      <button type="button" data-go="-1"><small>Previous</small>${escapeHtml(projects[wrap(i - 1)].name)}</button>
      <button type="button" data-go="1"><small>Next</small>${escapeHtml(projects[wrap(i + 1)].name)}</button></div>` : ''}
  </div></div>`;
};

function render(i) {
  at = i;
  $$('.cover, .sheet', page).forEach((x) => x.remove());
  page.append(el(cover(projects[i], i)), el(sheet(projects[i], i)));
  $$('.cover svg *', page).forEach((shape) => shape.setAttribute('pathLength', 100)); // lets the icon draw itself
  page.classList.toggle('wide', !!projects[i].banner);
  page.scrollTop = 0;
}

/** Lay a copy of the card over the cover, so the two blend into each other while it grows or shrinks. */
function skin(card, scale, keyframes, options) {
  const c = card.getBoundingClientRect(), v = $('.cover', page);
  const copy = card.cloneNode(true);
  copy.className = `${card.classList.contains('photo') ? 'card photo' : 'card'} skin`;
  copy.removeAttribute('tabindex');
  const w = card.offsetWidth, h = card.offsetHeight, x = c.width / scale / w, y = c.height / scale / h;
  copy.style.cssText += `;--w:${w}px;width:${w}px;height:${h}px;opacity:1;filter:none;left:${(v.offsetWidth - w * x) / 2}px;top:${(v.offsetHeight - h * y) / 2}px;transform:scale(${x}, ${y})`;
  v.append(copy);
  return copy.animate(keyframes, { fill: 'both', ...options }).finished.catch(() => {}).then(() => copy);
}

/** Where the cover must sit, and how it must be cropped, to look exactly like the card. */
function asCard(card) {
  const c = card.getBoundingClientRect(), v = $('.cover', page).getBoundingClientRect();
  const scale = Math.max(c.width / v.width, c.height / v.height);
  const cropX = (v.width - c.width / scale) / 2, cropY = (v.height - c.height / scale) / 2;
  const x = c.left + c.width / 2 - v.left - v.width / 2, y = c.top + c.height / 2 - v.top - v.height / 2;
  return { scale, frame: { transform: `translate(${x}px, ${y}px) scale(${scale})`, clipPath: `inset(${cropY}px ${cropX}px round ${28 / scale}px)` } };
}
const OPEN = { transform: 'none', clipPath: 'inset(0px 0px round 0px)' };

function build() {
  page = el(`<dialog id="project" aria-labelledby="project-name"><button type="button" class="close" aria-label="Close project">${icon('close')}</button></dialog>`);
  document.body.append(page);
  page.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  page.addEventListener('close', () => deck?.cards.forEach((c) => { c.style.opacity = ''; }));
  page.onclick = (e) => {
    if (e.target.closest('.close')) close();
    const b = e.target.closest('[data-go]');
    if (b) turn(+b.dataset.go);
  };
  page.onkeydown = (e) => {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  };
}

/** Fetch the large banners once the visitor reaches My Works, so pages open with their picture ready. */
export const preloadBanners = () => projects.forEach((p) => { if (p.banner) new Image().src = p.banner; });

export function openProject(i, cardDeck) {
  if (!page) build();
  if (page.open) return;
  deck = cardDeck;
  render(i);
  page.classList.remove('turned');
  page.showModal();
  if (!moving()) return;
  const card = deck.cards[i], duration = animations.projectOpen.durationMs / animations.speed;
  const { scale, frame } = asCard(card);
  skin(card, scale, [{ opacity: 1 }, { opacity: 0 }], { duration: duration * 0.45, delay: duration * 0.08 }).then((copy) => copy.remove());
  card.style.opacity = 0;
  $('.cover', page).animate([frame, OPEN], { duration, easing: EASE });
  page.animate([{ backgroundColor: 'transparent' }, {}], { duration: duration * 0.6 });
  $('.sheet', page).animate([{ opacity: 0, transform: 'translateX(-60px)' }, { opacity: 1, transform: 'none' }],
    { duration: duration * 0.8, delay: duration * 0.35, easing: EASE, fill: 'backwards' });
}

function turn(by) {
  if (closing || projects.length < 2) return;
  const old = $('.cover', page);
  render(wrap(at + by));
  deck.cards.forEach((c, k) => { c.style.opacity = moving() && k === at ? 0 : ''; });
  deck.show(at); // keep the ring behind in step, so closing lands on the right card
  $('.close', page).focus({ preventScroll: true });
  if (!moving()) return;
  page.classList.add('turned');
  const next = $('.cover', page);
  old.classList.add('leaving');
  old.removeAttribute('id');
  $('h2', old).removeAttribute('id');
  next.before(old);
  next.animate([{ clipPath: by > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520 / animations.speed, easing: EASE })
    .finished.catch(() => {}).then(() => old.remove());
}

async function close() {
  if (closing) return;
  if (!moving()) return page.close();
  closing = true;
  const duration = (animations.projectOpen.durationMs * 0.75) / animations.speed;
  page.scrollTop = 0;
  const { scale, frame } = asCard(deck.cards[at]);
  skin(deck.cards[at], scale, [{ opacity: 0 }, { opacity: 1 }], { duration: duration * 0.5, delay: duration * 0.2 });
  const hold = { duration, easing: EASE, fill: 'forwards' };
  const moves = [
    $('.sheet', page).animate([{}, { opacity: 0 }], { ...hold, duration: duration * 0.4 }),
    page.animate([{}, { backgroundColor: 'transparent' }], hold),
    $('.cover', page).animate([OPEN, frame], hold),
  ];
  await Promise.allSettled(moves.map((m) => m.finished));
  page.close();
  moves.forEach((m) => m.cancel());
  $('.skin', page)?.remove();
  deck.cards[at].focus({ preventScroll: true });
  closing = false;
}
