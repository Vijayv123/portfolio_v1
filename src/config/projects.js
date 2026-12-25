/*
  Add a project by copying one entry. The cards, tabs, project page and
  scroll length update themselves.
  Images: put files in public/images/ and write 'images/name.jpg'.
  thumbnail: top of the card, 720 x 600. banner: project page, 1600 x 900.
  screenshots: any shape, about 1600 px wide. Save all as .webp to keep loading fast.
  Empty url / githubUrl are simply not shown. githubPrivate: true keeps the code
  link off the site while visitors would only get a "not found" page.
  ribbon: the short entry at the bottom of the hero. Leave it out to skip that project.
*/
export const projects = [
  {
    name: 'Softmentum',
    category: 'School ERP SaaS',
    description: 'Multi-school ERP for simpler administration.',
    features: ['School management', 'Parent communication', 'CRM', 'Payments', 'Notifications'],
    thumbnail: 'images/softmentum-card.webp', banner: 'images/softmentum.webp', screenshots: [], technologies: [], url: '', githubUrl: 'https://github.com/Vijayv123/school-erp', githubPrivate: true, featured: false,
    ribbon: { name: 'Softmentum', text: 'School ERP (SaaS)', icon: 'school' },
    hue: 218, // card colour, 0-360
    icon: '<path d="M20 45 100 12l80 33-80 33zM50 60v25q50 25 100 0V60M180 45v35"/>',
  },
  {
    name: 'Bhoosiri Hotel POS',
    category: 'Point of sale',
    description: 'Point of sale for restaurant operations.',
    features: ['Sales management', 'Billing', 'Inventory', 'Dashboard', 'Employee management'],
    thumbnail: 'images/bhoosiri-pos-card.webp', banner: 'images/bhoosiri-pos.webp', screenshots: [], technologies: [], url: '', githubUrl: '', featured: false,
    ribbon: { name: 'Bhoosiri POS', text: 'Restaurant POS', icon: 'restaurant' },
    hue: 26,
    icon: '<path d="M65 8h70v84l-12-8-12 8-11-8-11 8-12-8-12 8zM80 28h40M80 44h40M80 60h22"/>',
  },
  {
    name: 'Say-It',
    category: 'Voice notes app',
    description: 'Speak an idea and keep it as a note.',
    features: ['Voice recording', 'Speech-to-text', 'Editing notes', 'Organising saved ideas'],
    thumbnail: 'images/say-it-card.webp', banner: 'images/say-it.webp', screenshots: [], technologies: [], url: '', githubUrl: 'https://github.com/Vijayv123/sayit', featured: false,
    ribbon: { name: 'Say-It', text: 'Voice Notes App', icon: 'microphone' },
    hue: 256,
    icon: '<path d="M25 45v10M45 30v40M65 40v20M85 12v76M105 28v44M125 5v90M145 32v36M165 42v16"/>',
  },
  {
    name: 'Dayflow',
    category: 'Productivity app',
    description: 'Task planner',
    features: [],
    thumbnail: '', banner: '', screenshots: [], technologies: [], url: '', githubUrl: '', featured: false,
    ribbon: { name: 'Dayflow', text: 'Task Planner', icon: 'calendar' },
    hue: 200,
    icon: '<rect x="55" y="16" width="90" height="74" rx="10"/><path d="M55 38h90M78 8v16M122 8v16M80 64l14 13 28-27"/>',
  },
  {
    name: 'Money Manager',
    category: 'Personal finance',
    description: 'Keep track of income and expenses.',
    features: ['Income and expense logging', 'Budget management', 'Savings goals', 'Category insights', 'Reports'],
    thumbnail: 'images/money-manager-card.webp', banner: 'images/money-manager.webp', screenshots: [], technologies: [], url: '', githubUrl: '', featured: false,
    ribbon: { name: 'Money Manager', text: 'Expense Tracker', icon: 'coins' },
    hue: 150,
    icon: '<path d="M25 90h150M45 90V60M80 90V42M115 90V55M150 90V18"/>',
  },
  {
    name: 'Creative experiments',
    category: 'Design and motion',
    description: 'Motion, 3D and ideas in progress.',
    features: ['Website designs', 'Dashboard interfaces', 'Motion studies'],
    thumbnail: '', banner: '', screenshots: [], technologies: [], url: '', githubUrl: '', featured: false,
    hue: 318,
    icon: '<circle cx="100" cy="50" r="14"/><ellipse cx="100" cy="50" rx="80" ry="28" transform="rotate(-18 100 50)"/><ellipse cx="100" cy="50" rx="55" ry="42" transform="rotate(30 100 50)"/>',
  },
];
