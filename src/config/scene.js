// The 3D sculpture that appears behind the sections after the hero. Colours left as null follow theme.js.
export const scene = {
  core: { radius: 1.45, depth: 0.8, label: '</>', color: null },
  ring: { radius: 3, thickness: 0.2 },
  orbit: { radius: 3.8 },
  cubes: [
    { label: '▭', x: -2, y: 2.2 },
    { label: '≡', x: -2.7, y: -0.8 },
    { label: '▮▮', x: 3.3, y: 0.3 },
  ],
  pedestal: { enabled: true },
  lights: { sky: '#ffffff', ground: '#3355cc', lamp: null, reflections: ['#ffffff', '#22d3ee', '#1b2a8a'],
    // Saved picture of the reflections, for fast loading. Set to '' after changing the colours above or in theme.js.
    savedReflections: 'scene-light.png' },
};
