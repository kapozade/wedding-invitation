# B. & O. – Save the Date

An animated save the date for 26.06.27. A parrot holds a sealed envelope; a tap
starts the music, the parrot flies off trailing confetti, the envelope opens and
the couple dances.

Plain HTML, CSS and JavaScript modules. No dependencies and no build step.

## Run locally

JavaScript modules need a web server, so opening `index.html` directly does not work.

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

```text
.
├── index.html
└── assets
    ├── audio
    │   └── music.mp3
    ├── css
    │   └── style.css
    ├── images
    │   ├── cover.png        link preview image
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

The original illustration and the music belong to their respective owners.
Get permission before publishing or reusing them.
