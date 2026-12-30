import { initDance, play } from './dance.js';
import { initEnvelope } from './envelope.js';
import { launchParrot } from './flight.js';

const SCENE_READY_MS = 2950; // the envelope has faded out, see --scene-delay in style.css

const envelope = document.getElementById('envelope');
const stage = document.getElementById('stage');
const stopWobble = initEnvelope();
initDance();

envelope.addEventListener('click', () => {
  if (document.body.classList.contains('is-open')) return;

  play(); // inside the tap, because phones only allow sound at that moment
  document.body.classList.add('is-open');
  launchParrot();
  document.querySelector('main').inert = false;

  setTimeout(() => {
    stopWobble();
    stage.focus({ preventScroll: true });
  }, SCENE_READY_MS);
});
