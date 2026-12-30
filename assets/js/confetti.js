import { jitter } from './utils.js';

const PIECES = 54;
const RED_EVERY = 9;      // 6 of the 54 pieces, all of them hearts
const SOLID_EVERY = 4;
const STEP_MS = 83;       // about 12 steps per second, for a cartoon feel

const INK = '#141012';
const PAPER = '#f7f2f1';
const RED = '#b01e2a';

const shapes = {
  heart: ctx => {
    ctx.moveTo(0, 9);
    ctx.bezierCurveTo(-13, 0, -9, -11, 0, -4);
    ctx.bezierCurveTo(9, -11, 13, 0, 0, 9);
  },
  petal: ctx => {
    ctx.moveTo(0, -11);
    ctx.bezierCurveTo(9, -5, 7, 7, 0, 11);
    ctx.bezierCurveTo(-7, 7, -8, -4, 0, -11);
    ctx.moveTo(0, -6);
    ctx.lineTo(1, 6);
  },
  flower: ctx => {
    for (let i = 0; i < 5; i++) {
      const angle = i / 5 * 2 * Math.PI;
      const x = Math.cos(angle) * 6;
      const y = Math.sin(angle) * 6;
      ctx.moveTo(x + 4, y);
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
    }
  }
};
const shapeNames = Object.keys(shapes);

const fillFor = (shape, i) => {
  if (i % RED_EVERY === 0) return RED;
  return i % SOLID_EVERY === 0 && shape !== 'flower' ? INK : PAPER;
};

const createPiece = (i, from, to, width, height) => {
  const shape = shapeNames[i % shapeNames.length];
  return {
    shape,
    fill: fillFor(shape, i),
    bornAt: from + (to - from) * ((i * 7) % PIECES) / PIECES, // spreads the red ones along the flight
    velocityX: jitter(Math.min(width, 700) * .38),
    velocityY: -height * (.05 + Math.random() * .3),
    maxFall: height * (.13 + Math.random() * .12),
    scale: .75 + Math.random() * .75,
    angle: jitter(3),
    spin: jitter(3.5),
    flutter: Math.random() * 6
  };
};

const move = (piece, dt, height) => {
  piece.velocityY = Math.min(piece.velocityY + height * 1.1 * dt, piece.maxFall);
  piece.velocityX *= 1 - .9 * dt;
  piece.flutter += 2.6 * dt;
  piece.angle += piece.spin * dt;
  piece.x += (piece.velocityX + Math.sin(piece.flutter) * 26) * dt;
  piece.y += piece.velocityY * dt;
};

const draw = (ctx, piece) => {
  ctx.save();
  ctx.translate(piece.x + jitter(.5), piece.y + jitter(.5));
  ctx.rotate(piece.angle);
  ctx.scale(piece.scale, piece.scale * (.55 + .45 * Math.abs(Math.cos(piece.flutter))));
  ctx.beginPath();
  shapes[piece.shape](ctx);
  ctx.fillStyle = piece.fill;
  ctx.fill();
  ctx.stroke();
  if (piece.shape === 'flower') {
    ctx.beginPath();
    ctx.arc(0, 0, 2.6, 0, 2 * Math.PI);
    ctx.fillStyle = INK;
    ctx.fill();
  }
  ctx.restore();
};

/**
 * Creates a full-screen confetti layer.
 * @param {object} options
 * @param {number} options.from time in ms when the first piece appears
 * @param {number} options.to time in ms when the last piece appears
 * @param {(ms: number) => {x: number, y: number, spread: number}} options.originAt where pieces appear
 * @returns {{update: (ms: number) => boolean}} update returns false once every piece has fallen
 */
export const createConfetti = ({ from, to, originAt }) => {
  const width = innerWidth;
  const height = innerHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.className = 'confetti';
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  document.body.append(canvas);

  const ctx = canvas.getContext('2d');
  const pieces = Array.from({ length: PIECES }, (_, i) => createPiece(i, from, to, width, height));
  let lastStep = -1;

  const update = ms => {
    const step = Math.floor(ms / STEP_MS);
    if (step === lastStep) return true;
    const dt = Math.min(step - lastStep, 3) * STEP_MS / 1000;
    lastStep = step;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1.7;
    ctx.lineJoin = ctx.lineCap = 'round';
    ctx.strokeStyle = INK;

    let remaining = 0;
    for (const piece of pieces) {
      if (ms < piece.bornAt) {
        remaining++;
        continue;
      }
      if (piece.x === undefined) {
        const origin = originAt(piece.bornAt);
        piece.x = origin.x + jitter(origin.spread);
        piece.y = origin.y;
      }
      move(piece, dt, height);
      if (piece.y > height + 30) continue;
      remaining++;
      draw(ctx, piece);
    }

    if (remaining === 0) canvas.remove();
    return remaining > 0;
  };

  return { update };
};
