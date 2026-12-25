/*
  The look of the right side of the hero.
  Positions are in percent of the portrait: x from its left edge, y from its top.
*/
export const heroDesign = {
  // Cut-out photo, no background, .webp. `small` is for phones. Replace the files in public/ to change it.
  portrait: { large: 'portrait.webp', small: 'portrait-small.webp', width: 1040, height: 1105, alt: 'Portrait of Vijay V.' },
  background: '#ffffff',
  halo: ['#8ec5ff', '#dcecff'], // circles behind the portrait: inner, outer
  orbit: { show: true, colors: ['#0a66ff', '#a9cdff'] },
  // Floating icons. style: 'blue' or 'white'. depth: how far each one follows the mouse. Names are in components/icons.js.
  techIcons: [
    { icon: 'code', style: 'blue', x: 11, y: 20, tilt: -14, depth: 1.5 },
    { icon: 'layers', style: 'white', x: 5, y: 47, tilt: -8, depth: 0.9 },
    { icon: 'laptop', style: 'white', x: 87, y: 13, tilt: 8, depth: 1.1 },
    { icon: 'chart', style: 'blue', x: 99, y: 38, tilt: 6, depth: 1.7 },
  ],
};
