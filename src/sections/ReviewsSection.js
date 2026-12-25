import { reviews, testimonials } from '../config/content.js';
import { el, escapeHtml } from '../lib/dom.js';

export function ReviewsSection() {
  return el(`<section id="reviews">
    <h2 class="split">${reviews.heading}</h2>
    <div class="quotes">${testimonials.map((t, i) => `
      <blockquote style="--from:${(1 - (i % 3)) * 105}%;--tilt:${[-10, 4, 12][i % 3]}deg">${escapeHtml(t.quote)}
        ${t.placeholder ? `<small class="sample">${escapeHtml(reviews.sampleLabel)}</small>` : ''}
        ${t.name ? `<cite>${t.image ? `<img src="${escapeHtml(t.image)}" alt="" loading="lazy">` : ''}${escapeHtml(t.name)}<br>${escapeHtml(t.role)}</cite>` : ''}
      </blockquote>`).join('')}</div>
  </section>`);
}
