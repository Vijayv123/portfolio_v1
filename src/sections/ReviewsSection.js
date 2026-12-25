import { principles, reviews, testimonials } from '../config/content.js';
import { el, escapeHtml } from '../lib/dom.js';

// Real reviews when there are any, otherwise statements in Vijay's own voice.
const review = (t) => `<blockquote>${escapeHtml(t.quote)}
  <cite>${t.image ? `<img src="${escapeHtml(t.image)}" alt="" loading="lazy">` : ''}${escapeHtml(t.name)}<br>${escapeHtml(t.role)}</cite></blockquote>`;
const principle = (p) => `<div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.text)}</p></div>`;

export function ReviewsSection() {
  const cards = testimonials.length ? testimonials.map(review) : principles.map(principle);
  return el(`<section id="reviews">
    <h2 class="split">${testimonials.length ? reviews.heading : reviews.headingWithoutReviews}</h2>
    <div class="quotes">${cards.map((card, i) => card.replace('>', ` class="quote" style="--from:${(1 - (i % 3)) * 105}%;--tilt:${[-10, 4, 12][i % 3]}deg">`)).join('')}</div>
  </section>`);
}
