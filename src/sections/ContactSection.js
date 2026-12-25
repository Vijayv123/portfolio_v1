import { contact } from '../config/content.js';
import { el } from '../lib/dom.js';
import { ContactForm } from '../components/ContactForm.js';
import { CopyEmail } from '../components/CopyEmail.js';
import { SocialLinks } from '../components/SocialLinks.js';

export function ContactSection() {
  const node = el(`<section id="contact">
    <div id="portal" aria-hidden="true">
      <i style="--i:0%;--t:14px;--d:24s"></i><i style="--i:7%;--t:34px;--d:14s;--dir:reverse"></i><i style="--i:16%;--t:3px;--d:8s"></i>
    </div>
    <h2 class="split">${contact.heading}</h2>
    <p>${contact.text}</p>
  </section>`);
  node.append(CopyEmail(), SocialLinks(), ContactForm());
  return node;
}
