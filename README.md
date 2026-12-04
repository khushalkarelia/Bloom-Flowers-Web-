# bloom.

A single-page, full-screen cinematic video experience built with vanilla HTML, CSS, and JavaScript (no frameworks, no build step, no scroll libraries).

## Structure

- `index.html` — Non-scrolling fixed stage (`5` video layers, petal/ribbon `<canvas>` overlay, solid `0X / 05` counter pill, and `5` right-edge scene dots).
- `style.css` — `overflow: hidden` non-scrolling layout, GPU-composited transitions (`transform` / `opacity` / `clip-path`), `cover` desktop / `contain` portrait framing, and `prefers-reduced-motion` support.
- `script.js` — `SCENES` palette configuration, 140 ms trackpad-inertia wheel guard, 1.2 s curved-edge slide + parallax transition, 40-petal sprite canvas burst + ribbon swoosh, vertical-rolling counter pill positioned over the baked `"01 / 04"` area, and automatic JPG frame-sequence fallback when MP4 clips are not present in `clips/`.

## Running Locally

Place your 5 hero clips in `/clips/clip1.mp4` … `/clips/clip5.mp4` (or run directly using the fallback JPG frame sequences in `Frames/`):

```bash
node server.js
```

or:

```bash
npx serve .
```

Then open **http://localhost:3000** in your browser.
