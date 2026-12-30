import { jitter, reducedMotion, showFrame } from './utils.js';

const VARIANTS = 3;        // each layer is drawn three times, slightly differently
const WOBBLE_MS = 200;

const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

/** An SVG path through the given [x, y] corners that wavers like a hand-drawn line. */
const line = (...points) => {
  let d = '';
  points.forEach(([x, y], i) => {
    if (i === 0) {
      d = `M${x + jitter(1)} ${y + jitter(1)}`;
      return;
    }
    const [fromX, fromY] = points[i - 1];
    const steps = Math.max(2, Math.round(Math.hypot(x - fromX, y - fromY) / 26));
    for (let s = 1; s <= steps; s++) {
      const px = fromX + (x - fromX) * s / steps + jitter(.8);
      const py = fromY + (y - fromY) * s / steps + jitter(.8);
      d += `L${px.toFixed(1)} ${py.toFixed(1)}`;
    }
  });
  return `<path d="${d}"/>`;
};

const paper = d => `<path class="paper" d="${d}"/>`;

const seal = () => {
  const points = 22;
  const d = repeat(points, i => {
    const angle = i / points * 2 * Math.PI;
    const radius = 23 + jitter(1.3);
    const x = 170 + radius * Math.cos(angle);
    const y = 132 + radius * Math.sin(angle);
    return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  });
  return `<path class="seal" d="${d}Z"/>`;
};

const heart = () => paper(
  `M170 ${145 + jitter(.6)}`
  + `C${152 + jitter(1)} 132 ${158 + jitter(1)} 118 170 127`
  + `C${182 + jitter(1)} 118 ${188 + jitter(1)} 132 170 145Z`
);

// Coordinates are in the 340 x 230 viewBox shared by all layers
const layers = {
  back: () => paper('M10 10H330V220H10Z')
    + line([10, 10], [330, 10], [330, 220], [10, 220], [10, 10])
    + repeat(46, i => line(
      [14 + i * 6.9, 12],
      [10 + i * 6.9 + jitter(2), 34 + (1 - Math.abs(i - 23) / 23) * 78 + jitter(6)]
    )),

  pocket: () => paper('M10 10L170 134L330 10V220H10Z')
    + line([10, 10], [10, 220], [330, 220], [330, 10])
    + line([10, 10], [170, 134], [330, 10])
    + line([10, 220], [138, 110])
    + line([330, 220], [202, 110])
    + repeat(15, i => line([330 - i * 7, 217], [338 - i * 7, 209 - (14 - i) * 1.6 + jitter(3)]))
    + repeat(40, i => line([16 + i * 8, 226 + jitter(1)], [25 + i * 8, 225 + jitter(1.5)])),

  flap: () => paper('M10 10H330L170 142Z')
    + line([10, 10], [330, 10], [170, 142], [10, 10])
    + repeat(17, i => line([318 - i * 8, 22 + i * 6.4], [306 - i * 8 + jitter(3), 19 + i * 6.2]))
    + seal()
    + heart()
};

/** Draws the envelope and starts its wobble. Returns a function that stops the wobble. */
export const initEnvelope = () => {
  for (const [name, draw] of Object.entries(layers)) {
    document.querySelector(`.envelope-${name}`).innerHTML =
      repeat(VARIANTS, i => `<g${i ? '' : ' class="on"'}>${draw()}</g>`);
  }
  if (reducedMotion.matches) return () => {};

  const wobbling = document.querySelectorAll('.envelope-body svg, .envelope-hint, .parrot-perched, .parrot-beak');
  let variant = 0;
  const timer = setInterval(() => {
    variant = (variant + 1) % VARIANTS;
    wobbling.forEach(element => showFrame(element.children, variant));
  }, WOBBLE_MS);
  return () => clearInterval(timer);
};
