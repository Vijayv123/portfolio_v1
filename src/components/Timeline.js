import { timeline } from '../config/content.js';
import { escapeHtml } from '../lib/dom.js';

export const Timeline = () => `<div id="road" style="--n:${timeline.length}">
  <svg aria-hidden="true"><path class="ghost"/><path class="live"/></svg>
  ${timeline.map((s, i) => `<div class="step"><em>${String(i + 1).padStart(2, '0')}</em>
    <h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.detail)}</p><small>${escapeHtml(s.tag)}</small></div>`).join('')}
</div>`;
