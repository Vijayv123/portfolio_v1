// Every section of the page. Used by the menu, the footer and the up / down buttons.
// `id` must match a section id. Order of sections on the page is set in src/main.js.
export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'works', label: 'My Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];
// Icons in the menu. One without a link in socialLinks.js is left out.
export const menuSocials = ['github', 'linkedin', 'instagram'];
export const navButton = { label: 'Let’s Connect', target: 'contact' };
