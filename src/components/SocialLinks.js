import { socialLinks } from '../config/socialLinks.js';
import { menuSocials } from '../config/navigation.js';
import { el, escapeHtml } from '../lib/dom.js';
import { icon } from './icons.js';
import { whatsappUrl } from './WhatsAppButton.js';

const names = { github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram' };
const tidy = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Every contact channel that has been filled in. Used in the contact section and the footer. */
export const channels = () => [
  { key: 'email', label: 'Email', url: socialLinks.email && `mailto:${socialLinks.email}`, detail: socialLinks.email },
  { key: 'whatsapp', label: 'WhatsApp', url: whatsappUrl(), detail: 'Send a message' },
  { key: 'linkedin', label: 'LinkedIn', url: socialLinks.linkedin, detail: tidy(socialLinks.linkedin) },
  { key: 'github', label: 'GitHub', url: socialLinks.github, detail: tidy(socialLinks.github) },
].filter((c) => c.url);

/** The icons in the menu, in the order set in navigation.js. */
export const menuChannels = () => menuSocials.map((key) => ({ key, label: names[key], url: socialLinks[key] })).filter((c) => c.url);

export const linkAttrs = ({ key, url }) =>
  `href="${escapeHtml(url)}"${key === 'email' ? '' : ' target="_blank" rel="noopener noreferrer"'}`;

export function SocialLinks() {
  const node = el(`<div class="social">${channels().map((c) =>
    `<a class="btn" ${linkAttrs(c)}>${icon(c.key)}<span>${c.label}</span></a>`).join('')}</div>`);
  // hover light follows the mouse
  node.onpointermove = (e) => {
    const b = e.target.closest('.btn');
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--x', `${e.clientX - r.left}px`);
    b.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return node;
}
