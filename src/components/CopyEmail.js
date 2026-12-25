import { socialLinks } from '../config/socialLinks.js';
import { el, escapeHtml } from '../lib/dom.js';
import { icon } from './icons.js';
import { toast } from './Toast.js';

async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const box = Object.assign(document.createElement('textarea'), { value: text });
    document.body.append(box); box.select();
    const ok = document.execCommand('copy'); box.remove(); return ok;
  }
}

export function CopyEmail() {
  if (!socialLinks.email) return el('<p class="email-row">Email address: add yours in socialLinks.js</p>');
  const mail = escapeHtml(socialLinks.email);
  const node = el(`<div class="email-row"><a href="mailto:${mail}">${mail}</a><button type="button" class="btn small">${icon('copy')}<span>Copy</span></button></div>`);
  node.querySelector('button').onclick = async () =>
    toast((await copy(socialLinks.email)) ? 'Email address copied' : 'Could not copy. Select the address and copy it.');
  return node;
}
