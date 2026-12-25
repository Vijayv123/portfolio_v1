/*
  Motion settings. Set enabled: false to switch one off.
  `speed` and `intensity` multiply everything (1 = as designed).
  Visitors who ask their device for reduced motion get none of it.
*/
export const animations = {
  speed: 1,
  intensity: 1,
  heroEntrance: { enabled: true, durationMs: 1000 }, // the portrait arriving
  portrait: { enabled: true, speed: 1 },              // the portrait's slow float
  techIcons: { enabled: true, speed: 1 },             // floating icons around it
  // heroRotation, cubes and particles belong to the 3D object behind the later sections.
  // orbit and parallax are used by both that object and the hero.
  heroRotation: { enabled: true, speed: 1 },
  orbit: { enabled: true, speed: 1 },
  cubes: { enabled: true, speed: 1, distance: 1 },
  parallax: { enabled: true, strength: 1 },
  particles: { enabled: true, count: 140, speed: 1 },
  works: { sticky: true, transitions: true, scrollPerProject: 55 }, // vh of scroll per card on laptops; phones and tablets swipe
  skills: { enabled: true }, // the Skills tree growing and moving
  timeline: { reveal: true, flash: true, ribbons: true },
  reviews: { enabled: true, float: true },
  portal: { enabled: true, speed: 1 },
  projectOpen: { enabled: true, durationMs: 620 }, // card growing into the project page
  footer: { enabled: true },
  waves: { enabled: true },
  cursor: { enabled: true },
};
