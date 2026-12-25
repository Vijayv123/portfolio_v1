/*
  Where the contact form is sent: Vijay's Formspree form, which emails each message.
  The address is public by design, so it is safe to keep here.
  If it is empty, the form opens the visitor's email app instead.
  A value in .env (see .env.example) replaces it.
*/
export const contactForm = {
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || 'https://formspree.io/f/mljnagba',
  extraFields: import.meta.env.VITE_CONTACT_ACCESS_KEY ? { access_key: import.meta.env.VITE_CONTACT_ACCESS_KEY } : {},
  timeoutMs: 12000,
};
