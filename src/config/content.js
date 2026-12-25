// Section copy, milestones, skills and testimonials.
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
export const about = { heading: 'Four steps, still building', ribbonWords: ['BUILD', 'LEARN', 'SHIP'] };
export const skills = ['React.js', 'Node.js', 'PostgreSQL'];
export const timeline = [
  { title: 'Diploma in Electronics', detail: 'Electrical and Electronics Engineering.', tag: 'NTTF' },
  { title: 'Electrical CAD Design Engineer', detail: 'Electrical design work at Schlumberger.', tag: '2019 to 2022' },
  { title: 'Junior Software Developer', detail: 'Moved into software at XSP Technologies.', tag: '2022 to 2024' },
  { title: 'Entrepreneur and product builder', detail: 'Building digital products and running a business.', tag: '2024 to now' },
];
export const reviews = {
  heading: 'Words that matter',
  sampleNote: 'Sample layout. Real client reviews will replace these.',
};
// Replace with real reviews and set placeholder: false. image is optional.
export const testimonials = [
  { quote: 'Sample review: what the client needed and how the project helped.', name: 'Reviewer name', role: 'Designation', image: '', placeholder: true },
  { quote: 'Sample review: what it was like to work together.', name: 'Reviewer name', role: 'Designation', image: '', placeholder: true },
  { quote: 'Sample review: the part of the product they use most.', name: 'Reviewer name', role: 'Designation', image: '', placeholder: true },
];
export const contact = {
  heading: 'LET’S CREATE SOMETHING EXTRAORDINARY.',
  text: 'Have an idea, a project, or an interesting challenge? Let’s make it happen.',
  submitLabel: 'Let’s Talk',
};
