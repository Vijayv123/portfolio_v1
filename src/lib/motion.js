import { animations } from '../config/animations.js';
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(pointer: fine)').matches;
/** Is a given animation switched on for this visitor? */
export const motionOn = (flag) => !reducedMotion && flag !== false && animations.intensity > 0;
/** Mouse position from -0.5 to 0.5, shared by all effects. */
export const pointer = { x: 0, y: 0 };
addEventListener('pointermove', (e) => {
  pointer.x = e.clientX / innerWidth - 0.5;
  pointer.y = e.clientY / innerHeight - 0.5;
});
