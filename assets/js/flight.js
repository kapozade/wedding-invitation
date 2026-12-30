import { createConfetti } from './confetti.js';
import { reducedMotion, showFrame } from './utils.js';

const CROUCH_MS = 170;
const FLIGHT_MS = 1250;
const WING_MS = 75;
const RISE_POWER = 1.55;             // above 1 the parrot speeds up as it climbs
const WING_BEAT = [2, 1, 0, 1];      // down, mid, up, mid

/** The parrot crouches, flies off the top of the screen and leaves confetti in its wake. */
export const launchParrot = () => {
  const state = document.body.classList;
  if (reducedMotion.matches) {
    state.add('has-flown');
    return;
  }

  const flying = document.querySelector('.parrot-flying');
  const perched = document.querySelector('.parrot-perched');
  const wings = [...flying.children];
  const box = flying.getBoundingClientRect();
  const distance = box.bottom + 30;

  /** Offset [x, y] in pixels and tilt in degrees at a given time. */
  const positionAt = ms => {
    if (ms < CROUCH_MS) return [0, Math.sin(ms / CROUCH_MS * Math.PI) * box.height * .035, 0];
    const progress = Math.min((ms - CROUCH_MS) / FLIGHT_MS, 1);
    return [
      Math.sin(progress * 5) * box.width * .07,
      -distance * progress ** RISE_POWER,
      Math.sin(progress * 5 + 1.2) * 5
    ];
  };

  // Confetti starts once the tail has cleared the envelope
  const clearOfEnvelope = Math.min(.6, (.6 * box.height / distance) ** (1 / RISE_POWER));
  const confetti = createConfetti({
    from: CROUCH_MS + FLIGHT_MS * clearOfEnvelope,
    to: CROUCH_MS + FLIGHT_MS,
    originAt: ms => {
      const [x, y] = positionAt(ms);
      return {
        x: box.left + box.width / 2 + x,
        y: Math.min(box.top + box.height * .85 + y, box.top + box.height * .22),
        spread: box.width * .13
      };
    }
  });

  const startedAt = performance.now();
  let pose = 0;

  const tick = now => {
    const ms = Math.max(0, now - startedAt);

    if (ms < CROUCH_MS + FLIGHT_MS) {
      const [x, y, tilt] = positionAt(ms);
      flying.style.transform = perched.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
      if (y < -box.height * .19) state.add('is-airborne'); // shoulders are out, the wings open

      const next = ms < CROUCH_MS ? 0 : WING_BEAT[Math.floor((ms - CROUCH_MS) / WING_MS) % WING_BEAT.length];
      if (next !== pose) {
        showFrame(wings, next);
        pose = next;
      }
    } else {
      state.add('has-flown');
    }

    if (confetti.update(ms)) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
