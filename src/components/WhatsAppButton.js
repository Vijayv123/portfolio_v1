import { socialLinks } from '../config/socialLinks.js';
import { el } from '../lib/dom.js';
import { icon } from './icons.js';
import { toast } from './Toast.js';

export function whatsappUrl() {
  const number = socialLinks.whatsappNumber.replace(/\D/g, '');
  if (!number) return '';
  const text = socialLinks.whatsappGreeting ? `?text=${encodeURIComponent(socialLinks.whatsappGreeting)}` : '';
  return `https://wa.me/${number}${text}`;
}

export function WhatsAppButton() {
  const url = whatsappUrl();
  const node = url
    ? el(`<a class="whatsapp" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">${icon('whatsapp')}</a>`)
    : el(`<button type="button" class="whatsapp" aria-label="WhatsApp (number not added yet)">${icon('whatsapp')}</button>`);
  if (!url) node.onclick = () => toast('WhatsApp number not added yet. Set it in src/config/socialLinks.js');
  return node;
}
