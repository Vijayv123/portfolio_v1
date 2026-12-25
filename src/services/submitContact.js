import { contactForm } from '../config/contactForm.js';
import { socialLinks } from '../config/socialLinks.js';

/**
 * Returns { status: 'sent' } only when the service confirms it,
 * { status: 'mailto' } when no service is configured, and throws on failure.
 * When the service rejects certain fields, the error lists their names in `fields`.
 */
export async function submitContact({ name, email, subject, message }) {
  if (!contactForm.endpoint) {
    const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
    location.href = `mailto:${socialLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { status: 'mailto' };
  }
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), contactForm.timeoutMs);
  try {
    const res = await fetch(contactForm.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, subject, message, ...contactForm.extraFields }),
      signal: abort.signal,
    });
    const reply = await res.json().catch(() => ({}));
    if (!res.ok || reply.success === false || reply.ok === false) {
      const rejected = Array.isArray(reply.errors) ? reply.errors.map((e) => e.field).filter(Boolean) : [];
      throw Object.assign(new Error(`Form service replied ${res.status}`), { fields: rejected });
    }
    return { status: 'sent' };
  } finally {
    clearTimeout(timer);
  }
}
