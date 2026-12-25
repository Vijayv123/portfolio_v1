import { contact } from '../config/content.js';
import { socialLinks } from '../config/socialLinks.js';
import { $, $$, el, escapeHtml } from '../lib/dom.js';
import { submitContact } from '../services/submitContact.js';

const fields = {
  name: { label: 'Full name', type: 'text', auto: 'name', min: 2, error: 'Enter your full name.' },
  email: { label: 'Email address', type: 'email', auto: 'email', error: 'Enter a valid email address, like name@example.com.' },
  subject: { label: 'Subject', type: 'text', auto: 'off', min: 3, error: 'Add a short subject.' },
  message: { label: 'Message', type: 'textarea', min: 10, error: 'Write at least 10 characters.' },
};
const isValid = (key, value) => (key === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : value.length >= fields[key].min);

export function ContactForm() {
  const inputs = Object.entries(fields).map(([key, f]) => `
    <label for="f-${key}">${f.label}</label>
    ${f.type === 'textarea'
      ? `<textarea id="f-${key}" name="${key}" rows="4" aria-describedby="err-${key}"></textarea>`
      : `<input id="f-${key}" name="${key}" type="${f.type}" autocomplete="${f.auto}" aria-describedby="err-${key}">`}
    <span class="err" id="err-${key}"></span>`).join('');
  const form = el(`<form id="form" novalidate>${inputs}
    <input name="company" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn main" type="submit">${contact.submitLabel}</button>
    <p id="note" role="status"></p></form>`);

  const note = $('#note', form), button = $('button', form);
  const check = (input) => {
    const ok = isValid(input.name, input.value.trim());
    input.setAttribute('aria-invalid', !ok);
    $(`#err-${input.name}`, form).textContent = ok ? '' : fields[input.name].error;
    return ok;
  };
  const inputsNow = () => $$('[id^="f-"]', form);
  inputsNow().forEach((i) => { i.oninput = () => i.getAttribute('aria-invalid') === 'true' && check(i); });
  const say = (text, state) => { note.textContent = text; note.dataset.state = state; };

  form.onsubmit = async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const bad = inputsNow().filter((i) => !check(i));
    if (bad.length) { bad[0].focus(); say('', ''); return; }
    const data = Object.fromEntries(new FormData(form));
    if (data.company) return; // spam trap filled by a bot
    button.disabled = true; button.classList.add('loading'); button.textContent = 'Sending…'; say('', '');
    try {
      const { status } = await submitContact(data);
      if (status === 'sent') { form.reset(); say('Message sent. Thank you, I will reply by email.', 'ok'); }
      else say(`Opening your email app. Your message is not sent until you press Send there. If nothing opens, write to ${socialLinks.email}.`, 'info');
    } catch (error) {
      const rejected = inputsNow().filter((i) => error.fields?.includes(i.name));
      rejected.forEach((i) => { i.setAttribute('aria-invalid', true); $(`#err-${i.name}`, form).textContent = fields[i.name].error; });
      if (rejected.length) { rejected[0].focus(); say('Your message was not sent. Check the marked fields and try again.', 'error'); return; }
      note.dataset.state = 'error';
      note.innerHTML = `Your message was not sent. Try again, or email <a href="mailto:${escapeHtml(socialLinks.email)}">${escapeHtml(socialLinks.email)}</a>.`;
    } finally {
      button.disabled = false; button.classList.remove('loading'); button.textContent = contact.submitLabel;
    }
  };
  return form;
}
