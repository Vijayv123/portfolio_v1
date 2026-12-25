// Every section of the page. Used by the footer and the up / down buttons.
// `id` must match a section id. Order of sections on the page is set in src/main.js.
export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'works', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];
// The menu at the top. `skills` and `experience` are parts of the About section.
export const menu = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
// Icons in the menu. One without a link in socialLinks.js is left out.
export const menuSocials = ['github', 'linkedin', 'instagram'];
export const navButton = { label: 'Let’s Connect', target: 'contact' };
