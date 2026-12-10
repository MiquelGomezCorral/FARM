# Defence deck

reveal.js slides in style C: 25 main slides (24 timed, 900 s, then Questions as slide 25 with no time) and 25
backups. Content and notes follow the thesis. `index.html` is built from `src/` by `assemble.py`; the deck itself
loads nothing from the network.

## Open

- Deck: open `index.html` in Chrome (double click works).
- All slides at a glance: open `overview.html`.
- One slide: `index.html#/12`. One click state: `index.html#/12/1/0` (first click already done).

## Keys

| Key | Does |
|---|---|
| Space, →, PageDown | next click or slide |
| ←, PageUp | back |
| S | speaker view (notes, timer, next slide); allow the pop-up |
| Esc or O | grid of slides |
| B or . | black screen |
| F | full screen |
| G | jump to a slide number |

The speaker notes are in Spanish: press `S` for the speaker view, with the timer.

Pointers and recordings run by themselves while their slide shows and loop while you talk. The recordings are
`media/rec-*.mp4` (slides 3, 5, 8, 19, 20, 21, 24 and 25); on slide 5 the video is the clock of the RM pointer.

## PDF

1. Open `index.html?print-pdf` in Chrome.
2. Print, destination "Save as PDF", margins "None", tick "Background graphics".

There is one page per click state, and no motion or video. `checks/deck.pdf` is the last export.

## Edit

- Never edit `index.html` or `preview-*.html`: edit `src/NN-<part>.html` and run `python3 assemble.py` (all parts,
  writes `index.html`) or `python3 assemble.py farm-b` (one part, writes `preview-farm-b.html`).
- Look: `deck.css`, then `graph.css` and `src/<part>.css`. Code: `deck.js` (shared helpers, the joined automaton of
  slide 11), `graph.js` (automaton drawing), `src/<part>.js`, and `start.js` (runs last).
- Speaker notes: the `<aside class="notes">` of each slide.
- Seconds per slide: `data-timing` (keep the sum at 900; the checker prints it).
- A recording is a `<video>` that is `muted loop playsinline` with a poster; `data-autoplay` starts it with its
  slide and `data-rate="0.6"` slows it. The slots of slides 19 to 21 are filled from the list `RECORDED` in
  `src/experiments.js`.
- Do not name a slide class `ready`, `past`, `present` or `future`: reveal.js sets those itself.

## Screenshots and checks

Needs Node 22 and Google Chrome; runs headless.

```bash
node checks/shoot.mjs                  # everything: slides, click states, pointers, recordings, speaker view, PDF
node checks/shoot.mjs 11 13            # only these slides
node checks/shoot.mjs --part farm-b    # one part alone (python3 assemble.py farm-b first); output in checks/farm-b/
node checks/shoot.mjs --wait 3500      # wait 3.5 s after each click (default 0.75 s): slow chains and fades settle
```

It writes `checks/NN-cK.png` (slide NN after K clicks), the thumbnails in `media/thumbs/` (used by
`overview.html`), `checks/report.txt` and `checks/deck.pdf`. `?t=6000` before the `#` freezes the animations at
that millisecond; a slide with `data-shot-t` is photographed frozen at that moment.
