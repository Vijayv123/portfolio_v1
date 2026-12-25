// Section copy, milestones and reviews. Skills are in skills.js.
export const hero = {
  badge: 'Available for Opportunities', // '' to hide it
  primaryButton: { label: 'Explore My Work', target: 'works' },
  secondaryButton: { label: 'Contact Me', target: 'contact' },
  // Check these are true before publishing. Icon names are in components/icons.js.
  stats: [
    { icon: 'code', value: '5+', label: 'Projects' },
    { icon: 'layers', value: '3+', label: 'Products' },
    { icon: 'rocket', value: '6+', label: 'Years Experience' },
  ],
};
export const works = { heading: 'Design that works, built without compromise' };
export const roadmap = { heading: 'My roadmap: four steps, still building', ribbonWords: ['BUILD', 'LEARN', 'SHIP'] };
export const timeline = [
  { title: 'Diploma in Electronics', detail: 'Electrical and Electronics Engineering.', tag: 'NTTF' },
  { title: 'Electrical CAD Design Engineer', detail: 'Electrical design work at Schlumberger.', tag: '2019 to 2022' },
  { title: 'Junior Software Developer', detail: 'Moved into software at XSP Technologies.', tag: '2022 to 2024' },
  { title: 'Entrepreneur and product builder', detail: 'Building digital products and running a business.', tag: '2024 to now' },
];
export const reviews = {
  heading: 'Words that matter',
  headingWithoutReviews: 'How I work', // used while testimonials is empty
};
// Real reviews only. Example: { quote: 'What they wrote', name: 'Their name', role: 'Their role', image: '' }
// The first one added here replaces the statements below. image is optional.
export const testimonials = [];
// Shown until there are real reviews. Your own words, so change anything that is not how you work.
export const principles = [
  { title: 'Clear and quick', text: 'I build sites and apps that open fast and are easy to use.' },
  { title: 'Always in touch', text: 'I share progress as I go, and I answer questions in simple words.' },
  { title: 'Less busywork', text: 'I look for the job that eats up your evening, and make it take minutes.' },
];
export const contact = {
  heading: 'LET’S CREATE SOMETHING EXTRAORDINARY.',
  text: 'Have an idea, a project, or an interesting challenge? Let’s make it happen.',
  submitLabel: 'Let’s Talk',
};
