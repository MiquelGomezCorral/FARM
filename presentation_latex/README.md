# Defence presentation: mock-up

Beamer mock-up of the 15-minute defence: visual notes of what each slide will show, not a finished deck.
Source of content: the presentation plan (slides, figures, words). The thesis (`../paper/`) is only read, never built here.

- `slides.tex` / `slides.pdf`: 35 pages, 24 main frames (version 4 of the plan; slide 24, Questions, is shown after the 15:00),
  then `\appendix` with 11 backup frames, one per item of the plan's backup list, in its order (the Generator prompt
  slide, with `figures/gen-prompt.pdf`, comes just before the Critic's clues). Backup items with nothing built yet are
  dashed placeholders that name the thesis section or repository file they come from.
  Step 2 takes two main frames (10 and 11): the first opens with the thesis diagram of Step 2 (`figures/step2.pdf`) and
  the automata of the example, the second shows the diagram again, small, with its middle group framed, then the marked
  and joined automata. `figures/step2-strip.pdf` (the old one-slide strip) is still built but no frame uses it.
  Footline of a main frame: `slide / 24 · time of the slide · clock at its end`. Backups carry no time.
- Speaker notes (`\note`, the plan's "What you tell" bullets) print beside each slide: pages are double width.
  Switch in `slides.tex`, one commented line near the top: `show notes on second screen=right` (default) or
  `hide notes` for plain 16:9 slides.
- Build everything (every figure, then the deck; exits non-zero on any failure): `bash presentation/build.sh`.
  Aux files go to `build/` (ignored).
- Figures: `figures/<name>.pdf`, one portable file each, built from `figures/src/<name>.tex` (a `standalone`
  document per thesis figure; `figures/src/figstyle.tex` and `figures/src/parts/` are copies of the thesis styles and bodies,
  so this folder stands alone). `figures/env-lanes.png` and `figures/env-shop.png` are copies of Figures 5.1 and 5.2.
- Tags (corner label on a figure):
  - no tag: the thesis figure as it is (REUSE).
  - `to simplify`: the thesis figure as it is; the final slide shows a simpler version.
  - `NEW`: not in the thesis; either typeset here (text, table, numbers, tiny graph) or a dashed grey placeholder box
    with a one-line description of what will be there.
  - `video later` (violet): a still image now, or a dashed placeholder box where the video will go (`\videoph`); the
    source of the video is named in the note of that slide.
  - `animation later` (green): a dashed placeholder box with a one-line storyboard of the animation that will go there
    (`\animph`). No animation is built in this mock-up.
  - `text for now` (grey, `\tagText`): a plain list that only stands in for a picture to be drawn later (one small
    example card per item). Lists meant to stay lists (index, conclusions, future work, questions, the plain-words lines)
    carry no tag.
- Mock-up lines in a note (grey italic) say what is a still or a placeholder.
