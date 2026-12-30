/** Matches when the visitor has asked the system for less motion. */
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Random number between -max and max. */
export const jitter = max => (Math.random() - .5) * 2 * max;

/** Shows one frame of a stacked frame list and hides the others. */
export const showFrame = (frames, index) =>
  [...frames].forEach((frame, i) => frame.classList.toggle('on', i === index));
