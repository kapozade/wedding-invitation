import { reducedMotion, showFrame } from './utils.js';

const FRAME_SECONDS = .2;      // the original drawing runs at 5 frames per second
const TRACK_SECONDS = 24.173;  // one pass of the song; the file holds five passes back to back

const music = document.getElementById('music');
const stage = document.getElementById('stage');
const frames = [...stage.querySelectorAll('img')];

let current = 0;
let dancing = false;
let startedAt = 0;
let lastMusicTime = -1;

// The dance runs on its own clock, which is re-aligned while the music advances.
// If the phone pauses or delays the music, the couple keeps dancing.
const tick = () => {
  if (!dancing) return;
  const now = performance.now();

  if (!music.paused && music.currentTime !== lastMusicTime) {
    lastMusicTime = music.currentTime;
    startedAt = now - (lastMusicTime % TRACK_SECONDS) * 1000;
  }

  const elapsed = Math.max(0, now - startedAt) / 1000;
  const next = reducedMotion.matches ? 0 : Math.floor(elapsed / FRAME_SECONDS) % frames.length;
  if (next !== current) {
    showFrame(frames, next);
    current = next;
  }
  requestAnimationFrame(tick);
};

/** Starts the music and the dance. The first call must come from a tap, or browsers block the sound. */
export const play = () => {
  if (!dancing) {
    dancing = true;
    startedAt = performance.now();
    requestAnimationFrame(tick);
  }
  return music.play().catch(() => {}); // the dance goes on without sound
};

const pause = () => {
  dancing = false;
  music.pause();
};

/** Lets a tap on the couple pause and resume, and loops the song. */
export const initDance = () => {
  stage.addEventListener('click', () => (music.paused ? play() : pause()));
  music.addEventListener('ended', () => {
    music.currentTime = 0;
    play();
  });
};
