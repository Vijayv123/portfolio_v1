import { escapeHtml } from '../lib/dom.js';

const pad = (n) => String(n).padStart(2, '0');

export function projectCard(p, i, total) {
  const name = escapeHtml(p.name);
  return `<article class="card${p.thumbnail ? ' photo' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="${name}" style="--h:${p.hue}">
    ${p.thumbnail ? `<img src="${escapeHtml(p.thumbnail)}" alt="" loading="lazy">` : ''}
    <small>${p.featured ? '★ Featured' : `${pad(i + 1)} / ${pad(total)}`}</small>
    ${p.thumbnail ? '' : `<svg viewBox="0 0 200 100" aria-hidden="true">${p.icon}</svg>`}
    <div><h3>${name}</h3><p>${escapeHtml(p.description)}</p></div>
  </article>`;
}
