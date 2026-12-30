# B. & O. – Save the Date

An animated save the date for 26.06.27. A parrot holds a sealed envelope; a tap
starts the music, the parrot flies off trailing confetti, the envelope opens and
the couple dances.

Plain HTML, CSS and JavaScript modules, served and built with [Vite](https://vite.dev).

## Getting started

Needs Node.js 20.19 or later, or 22.12 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts a local server that reloads on every change |
| `npm run build` | Writes the production site to `dist` |
| `npm run preview` | Serves the contents of `dist` locally |

To open the page on a phone on the same Wi-Fi, run `npm run dev -- --host`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages:
<https://kapozade.github.io/wedding-invitation/>

The workflow is in `.github/workflows/deploy.yml`. In the repository settings,
the source under **Pages** must be set to **GitHub Actions**.

If the address changes, update the `og:` tags in `index.html`, or link previews
will stop working.

## Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public
│   ├── cover.png            link preview image
│   ├── favicon.svg          browser tab icon, with favicon.ico as a fallback
│   ├── favicon.ico
│   └── apple-touch-icon.png icon for the iPhone home screen
└── assets
    ├── audio
    │   └── music.mp3
    ├── css
    │   └── style.css
    ├── images
    │   ├── couple           six dance frames
    │   ├── envelope         initials and "Tap to open" lettering
    │   └── parrot           perched, beak and flight frames
    └── js
        ├── main.js          entry point, opens the envelope
        ├── dance.js         music and couple animation
        ├── envelope.js      hand-drawn envelope
        ├── flight.js        parrot take-off
        ├── confetti.js      hearts, petals and flowers
        └── utils.js         shared helpers
```

## Where to change things

| What | Where |
| --- | --- |
| Colours | variables at the top of `style.css`; confetti colours in `confetti.js` |
| Moment the couple appears | `--scene-delay` in `style.css` and `SCENE_READY_MS` in `main.js` |
| Dance speed | `FRAME_SECONDS` in `dance.js` |
| Song | `assets/audio/music.mp3` and `TRACK_SECONDS` in `dance.js` |
| Flight speed | `FLIGHT_MS` in `flight.js` |
| Amount of confetti | `PIECES` in `confetti.js` |

The date and the initials are part of the drawings in `assets/images`.

With "reduce motion" turned on, visitors see a still drawing and hear the music.

## Credits

The dancing couple and the music come from
[this animation on Instagram](https://www.instagram.com/reel/Deg3Zs4uuhE/). The
drawings were adapted for this invitation; the envelope, the parrot and the
confetti were added.

All rights to the original illustration and the music remain with their owners.
They are not licensed for reuse through this repository.
