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
  sampleLabel: 'Sample',
};
// These are sample comments, not real reviews, so each shows a small "Sample" label.
// For a real one: change the quote, fill in name and role, and set placeholder: false. image is optional.
export const testimonials = [
  { quote: 'The new site is quick, clear and easy to use. It feels like us.', name: '', role: '', image: '', placeholder: true },
  { quote: 'Good updates all the way through, and every question got a simple answer.', name: '', role: '', image: '', placeholder: true },
  { quote: 'What used to take us a whole evening now takes a few minutes.', name: '', role: '', image: '', placeholder: true },
];
export const contact = {
  heading: 'LET’S CREATE SOMETHING EXTRAORDINARY.',
  text: 'Have an idea, a project, or an interesting challenge? Let’s make it happen.',
  submitLabel: 'Let’s Talk',
};
