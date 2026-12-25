/*
  The Skills tree. Add a skill by adding a line; the tree makes room for it by itself.
  - groups:   the blocks in the tree. A group with no items is not shown.
              icon names are in components/icons.js. For anything without a logo, use mark: 'Ab' instead.
              color: any name from theme.js colours, or a hex colour.
  - canBuild: the labels hanging under the tree.
  Laptops show every skill on one wide tree. Phones and tablets show a smaller tree, one group at a time.
*/
export const skills = {
  heading: 'My skills',
  text: 'Full-stack JavaScript developer. This is my current development direction.',
  groups: [
    { title: 'Frontend', color: 'primary', items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', mark: 'N' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Tailwind CSS', icon: 'wind' },
    ] },
    { title: 'Backend', color: 'secondary', items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', mark: 'ex' },
      { name: 'REST APIs', icon: 'plug' },
    ] },
    { title: 'Database', color: '#0784b5', items: [
      { name: 'PostgreSQL', icon: 'database' },
      { name: 'SQL', icon: 'table' },
    ] },
    { title: 'Mobile', color: '#5b3fd6', items: [
      { name: 'React Native', icon: 'react' },
      { name: 'Expo', icon: 'mobile' },
      { name: 'Capacitor', icon: 'bolt' },
    ] },
    { title: 'Website platform', color: '#4d8dff', items: [
      { name: 'WordPress', icon: 'wordpress' },
    ] },
    { title: 'Deployment', color: 'text', items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Nginx', icon: 'server' },
      { name: 'PM2', icon: 'gears' },
    ] },
    // Add your AI skills here, for example { name: 'Your skill', icon: 'ai' }. The group appears once it has one.
    { title: 'AI', color: 'accent', items: [] },
  ],
  // Taken from the projects on this site.
  canBuild: {
    title: 'What I build',
    items: [
      { name: 'School management software', icon: 'school' },
      { name: 'Restaurant billing', icon: 'restaurant' },
      { name: 'Voice notes apps', icon: 'microphone' },
      { name: 'Money tracking apps', icon: 'coins' },
      { name: 'Website design', icon: 'laptop' },
      { name: 'Dashboard interfaces', icon: 'chart' },
    ],
  },
};
