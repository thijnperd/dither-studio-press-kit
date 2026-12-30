# Dither Studio · press kit

[Open the press kit](https://thijnperd.github.io/dither-studio-press-kit/) or
[download the v1.8.0 assets](assets/Dither-Studio-1.8.0.zip). GitHub Pages serves
these files directly from the root of `main`.

The cover compares Gustave Moreau’s painting with an actual Bayer 8×8 print
in Sweetie 16. Drag the divider or use the arrow keys. The app’s charcoal,
blue and warm paper colours come from its desktop theme tokens.

## What is here

| Path | What it is |
|---|---|
| `index.html` | Press downloads, trailer, live demo, features, proof shelf, installation notes and Little Pierre |
| `film.html` | The original 40-second scroll film, with portrait and reduced-motion versions |
| `style.css` | Shared type, colours, layout, responsive navigation, lightbox and loupe |
| `assets/Dither-Studio-1.8.0.zip` | Ten screenshots, a test MP4, SVG and PNG marks and the plain-text fact sheet (3.9 MB) |
| `assets/trailer.mp4` | Silent 20-second v1.6.0 trailer at 1280 × 720 and 24 fps |
| `site.js` | The scroll stage and its two-stage deferred film (`intro` then `rest`), the scrollspy section state, the GSAP layer, the mobile menu, the stored reduce-motion switch (which keeps the reading position), the pixelated proof loupe, the rail's arrow controls and live count, the native `<dialog>` proof lightbox, and the loader that opens the existing web demo on request |
| `pierre.js` | Little Pierre's GSAP layer: gentle idle motion and the poke reactions with press-room lines |
| `assets/mark-64.png` | The film's mark, the God from *The Creation of Adam*, at 64 px: the masthead logo, in the rounded tile the close card gives it |
| `assets/mark-192.png` | The same mark at 192 px, as the Apple touch icon |
| `assets/mark.svg` | The mark condensed to the 32 grid and one bit, as rect runs: the favicon and the tab icon |
| `assets/film-scrub.mp4` | The landscape film on the page. 40 s, 1280 × 720, h264, 24 fps, 8.4 MB, keyed every 12 frames. The 1920 × 1080 master lives in the app's `publicity/out/` |
| `assets/film-phone-scrub.mp4` | The portrait cut for phones. 40 s, 720 × 1280, h264, 24 fps, 8.1 MB, keyed every 12 frames. The 1080 × 1920 master is rendered from `mograph-phone.html` with `--phone` |
| `assets/film-intro-scrub.mp4` | The landscape film's opening eight seconds on their own: 1280 × 720, h264, 24 fps, 448 KB (5% of the full encode), keyed every 12 frames. This is what the first scroll asks for |
| `assets/film-phone-intro-scrub.mp4` | The same opening for a portrait stage: 720 × 1280, 321 KB, keyed every 12 frames |
| `assets/poster.jpg` | Its landscape poster frame, used as the stage's first frame |
| `assets/og.jpg` | 1200 × 630 share card with the Moreau print |
| `assets/film-phone-poster.jpg` | The portrait poster, used by a portrait stage and its still fallback |
| `assets/shot-webdemo.png` | v1.6.0 browser console, 1600 × 1000 |
| `assets/shot-*.png` | Five other v1.6.0 captures show the desktop workspace, layers, two inks, type and video |
| `assets/proof-*.png` | Proofs from the app's own engine |
| `assets/Mascot/new/` | Little Pierre, the new mascot: 19 undithered poses (hello, laptop, peeking, dither-studio, artist, study, reading and more) plus the style sheet, transparent PNGs |
| `assets/Mascot/dithered/` | The same 19 poses dithered to Little Pierre's own 32-ink palette (blue ramp, ice white, paint accents) at a coarse pixel grid; the site uses `mascot-hello.png` in the stage, `mascot-laptop.png` in the claim, `mascot-peeking.png` on the proof shelf and over the closing sheet, and `mascot-dither-studio.png` as the band plate |
| `404.html`, `404.css` | Missing plate with a pixel loupe and return link |
| `examples/` | The shelf's 33 files, `manifest.json`, `captions.json` and the local-first + GitHub-merged loader; `examples/index.html` redirects old links to `#examples` |

## Release captures

The three 1340 × 880 PNGs below come from the Electron app at the
[v1.8.0 tag](https://github.com/thijnperd/dither-studio/tree/v1.8.0)
(`ba26ace62010642b4c9707d891ce2ae2681ad5c6`). Start on Moreau with
Bayer 8×8 and Sweetie 16.

- `shot-motion.png` shows Motion → Compare anchors and noise on the moving tile.
- `shot-contact-sheet.png` shows the nine prints with brightness as the axis.
- `shot-ink-trap.png` shows the changed pixels for a one-pixel spread.

Use File → Plugin Manager to install either print tool from the bundled
catalogue. Keep work-in-progress UI captures outside the published archive.
The v1.7.0 MP4 proof below documents the earlier export release.

## Desktop export proof

[GitHub v1.8.0](https://github.com/thijnperd/dither-studio/releases/tag/v1.8.0) ships Windows installer and portable EXEs, Mac DMGs for Apple silicon and Intel, and a Linux x86_64 AppImage. The itch.io downloads remain at v1.6.0. Keep the six v1.6.0 captures, silent trailer, original scroll film and earlier ZIPs intact.

[Set up external FFmpeg](https://github.com/thijnperd/dither-studio/blob/v1.8.0/desktop/GUIDE.md#8-clips-webcams-and-recording) with libx264 and AAC. Put both ffmpeg and ffprobe on PATH and restart. In v1.7.0 use File ▸ Open Clip…, Motion at 15 fps, then Export MP4…. The first audio track is copied if AAC or converted to AAC. Silent clips stay silent. Preview and WebM recording (including the web demo) are silent.

`assets/shot-mp4.png` shows the saved status for `assets/print.mp4`, exported from four seconds of FFmpeg testsrc2 (480 × 270 at 24 fps) with a quiet 440 Hz test signal. Check with `ffprobe -hide_banner assets/print.mp4` for H.264 and AAC.

## Updating the kit

Keep the screenshots, fact sheet, byte sizes, structured data and release links in sync.
Rebuild the ZIP from the assets directory after changing any of the bundled files.

```sh
cd assets
zip -X Dither-Studio-1.8.0.zip print.mp4 shot-*.png mark.svg mark-192.png mark-64.png dither-studio.txt
```

The [trailer project](https://github.com/thijnperd/dither-studio/blob/main/publicity/TRAILER.md)
contains the editable HyperFrames composition and render instructions.
The player uses native playback controls and waits for user input.
For the smaller site encode, run this from the site root with the master on disk.

```sh
ffmpeg -i dither-studio-launch.mp4 -vf scale=1280:720:flags=lanczos -c:v libx264 -crf 23 -preset medium -movflags +faststart -an assets/trailer.mp4
```

## Original scroll film (film.html)

- **Scroll controls the film.** The stage pins
  for four screens and the scroll position is the playhead, so the film runs
  forwards and backwards under the wheel. Six captions cross-fade at the
  montage's real beats.
- **The first paint is a poster, and the first scroll is 0.45 MB, not 8.4.**
  The stage uses the poster as its background and only asks for an encode when
  the visitor scrolls or touches the stage. What it asks for then is the
  opening eight seconds on their own (`film-intro-scrub.mp4`, 448 KB; 321 KB
  for the portrait cut), which covers the title and the first two captions. The
  full forty-second encode is requested only when the playhead reaches seven
  seconds, so the opening is fast on a phone network and a visitor who skips
  never pays for it at all. The return link opens the press kit.

- **Two encodes feed the stage, one per shape.** Scrubbing means seeking, and
  seeking an ordinary h264 file means decoding from the last keyframe, which
  stutters when the playhead jumps. `assets/film-scrub.mp4` is the landscape
  720p file; `assets/film-phone-scrub.mp4` is the portrait 720 × 1280 cut. Both
  key every 12 frames (`-g 12 -sc_threshold 0`), so every half second is
  independently decodable. A portrait window asks for the portrait file. The
  chosen file is requested only when the intro starts, not on page load:
  ```bash
  # landscape
  ffmpeg -i <app>/publicity/out/dither-studio-mograph-silent.mp4 -an \
    -vf "scale=1280:720:flags=lanczos" \
    -c:v libx264 -preset slow -crf 32 -g 12 -keyint_min 12 \
    -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart assets/film-scrub.mp4

  # portrait, from the phone page's master
  ffmpeg -i <app>/publicity/out/dither-studio-mograph-phone-silent.mp4 -an \
    -vf "scale=720:1280:flags=lanczos" \
    -c:v libx264 -preset slow -crf 32 -g 12 -keyint_min 12 \
    -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart assets/film-phone-scrub.mp4
  ```

## Product tour

- **The proof sheet** shows the catalogue counts and
  a sideways rail of six curated proofs with soft paper shadows. Each proof opens in a native `<dialog>`
  lightbox with `1:1 pixels` nearest-neighbour zoom, previous/next navigation,
  light-dismiss (`closedby="any"` with pointer-bounds fallback), and a raw file
  link. A pixelated cursor loupe follows a fine pointer over the curated rail.
  The full folder-driven shelf sits below the rail in `#examples`, so the page
  is a complete one-pager rather than a set of disconnected pages.
- **The examples shelf is part of the one-pager.** Its loader waits until the
  shelf is near the viewport, then reads `examples/manifest.json` and
  `examples/captions.json` first for instant rendering with explicit pixel
  dimensions, and merges any newly pushed files from GitHub's contents API in
  the background when online. Every plate opens in the shared `<dialog>`
  lightbox while keeping its raw file URL for new-tab or middle-click opening;
  `examples/index.html` redirects old links to `#examples`.
- **Installation notes** cover privacy, build caveats, SHA-256 update
  verification and file sizes. The download band links to the v1.8.0
  release notes and matching builds. Little
  Pierre, the painter in the shop, closes the sheet: a dithered plate sits
  beside the copy, and a dithered Little Pierre peeks over the bottom edge.
  A one-line byline closes the page.
- The desktop totals cover 47 built-in algorithm choices and five more with
  Chapbook Press, 30 built-in palettes and 25 add-on palettes, 25 effects,
  13 tone maps, 26 built-in recipes and 36 bundled plugin packages.

- **The web demo is the real app.** The demo section opens the web build from
  <https://thijnperd.github.io/dither-studio/> in an iframe when *Start the
  press* is used on a wide screen. The frame adds `?embed=1`, so the console
  drops its splash and masthead and starts on a finished proof. The control is
  still a normal link, so a phone, a middle-click or a browser without
  JavaScript opens it in its own tab. The demo is maintained in the app's
  repository; this site does not rebuild it, and its files are not requested
  until the link is used. Unlike the rest of the page, it cannot draw without a
  connection.
- **Reduced motion** follows the system preference by default, and the
  masthead carries a `Reduce motion` switch beside the section links. Turning it
  on stores `reduce`; turning it off stores `full` over the system preference.
  Reduced motion unpins the stage into a readable list, hides the video, and
  leaves every caption in the flow. The still poster is cropped so the headline
  and actions stay in the first screen. The choice survives a reload and is read
  in the head before the page paints; the switch keeps the reading position
  across its reload so the stage resets cleanly.
- **Little Pierre sits in a few spots.** He peeks from the stage corner, the
  download, the proof shelf and the closing band. Every copy is a button: a poke
  makes him hop or duck and shows a press-room line, which is also announced
  through a polite live region. With reduced motion or without GSAP the page
  stays still and a poke still shows its line.
- **Phones get the portrait cut.** A portrait window pins the stage and scrubs
  `assets/film-phone-scrub.mp4`, so the paintings keep their composition instead
  of being cropped from a 16:9 frame. The portrait poster is the first frame
  while the film loads and the still fallback when it does not. The phone also
  gets a visible note that the installed app is for Windows, macOS and Linux x86_64, not a
  phone or tablet. Reduced motion and save-data still get the poster and the
  captions in flow, with no video requested.

GSAP and ScrollTrigger come from jsDelivr; everything else is local. There are
no cookies, no analytics and no third-party fonts. Body copy is set in Instrument
Sans, condensed labels use Oswald, and labels, captions and data use IBM
Plex Mono.

## Copy and design checks

Two checkers run over these pages before a publish. They are advisory scanners,
not test suites: review every hit, fix the real ones, and leave a reason for the
ones that are the design.

```bash
# a copy-pattern scanner (installed at ~/.claude/skills/kill-ai-slop)
node ~/.claude/skills/kill-ai-slop/scripts/scan.mjs .

# the design detector from Impeccable, on source and on the rendered pages
npx impeccable detect --json index.html 404.html
npx impeccable detect --json http://localhost:3000/
npx impeccable detect --json --viewport 390x844 http://localhost:3000/
npx impeccable detect --json http://localhost:3000/404.html
npx impeccable detect --json --viewport 390x844 http://localhost:3000/404.html
```

Check the original film separately. Its captions share a single frame and
appear in sequence. Also inspect the static reading order with reduced motion.

## The copy, and why it reads like this

The page follows the site's own voice rules: no negative parallelisms (*not X,
but Y*), no rhetorical rule of three, no "-ing" analysis tails, no puffery about
significance, no em dashes in the prose (the shelf’s temporary loading mark is
an ellipsis), and no words from the overused-vocabulary list. Every claim is a
number the app can be tested against. Enumerations that survive are real
inventories: the three paintings that ship, the algorithm families and plugin
packs that exist.

## Motion

The rules are Emil Kowalski's ([emilkowal.ski](https://emilkowal.ski), the
`emil-design-eng` skill):

- An animation has to explain something. The film scrub, the caption changes,
  the pointer demonstration and the press feedback do; scroll-triggered fades on
  every heading do not, so they were removed, along with the counting numbers
  and the scroll-reveal gating.
- The words never wait on animation. No heading, paragraph or plate is hidden
  for a reveal; the only GSAP work is the film scrub and Little Pierre's idle
  motion and poke reactions, and every heading and paragraph stays readable
  even if GSAP never arrives.
- Under 300 ms for interface motion: presses 120–160 ms, section jumps 600 ms
  because they are navigation.
- Strong curves, not the built-in easings: `cubic-bezier(0.23, 1, 0.32, 1)` for
  entries and colour, `cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement,
  and exponential ease-out for Little Pierre's poke instead of bounce or elastic.
- `transform`, `opacity` and colour only; hover styles sit behind
  `@media (hover: hover) and (pointer: fine)`; every pressable element answers
  with `scale(0.98)`.
- `prefers-reduced-motion` still unpins the stage into a readable list. The
  stored motion switch overrides the system preference in either direction and
  keeps the reading position across its reload; the film's encode is deferred
  until the intro actually starts.

## Original scroll film source

The film is not recorded. It is one HTML page in the app's repository, with a
portrait companion on the same clock. `render-mograph.js` seeks each frame in
Playwright and encodes the result with ffmpeg.

```bash
# in the app's repository
node publicity/render-mograph.js --notext          # 1920 × 1080 master
node publicity/render-mograph.js --phone --notext  # 1080 × 1920 master
# copy the poster frames, then build the two scrub encodes with the ffmpeg
# lines above
```

Preserve the original film as a historical view. If the scene times move, update the caption
timing in `site.js`; the section jumps follow the page, not the film.

## Deploying

Pages is configured for this repository's `main` branch at the site root.
Pushing to `main` publishes; there is no workflow and nothing to install.

```bash
git add -A && git commit -m "…" && git push
```

`.nojekyll` is here so Pages serves the files untouched instead of running them
through Jekyll, which would ignore paths starting with an underscore and add a
build delay to every publish.

## Checking a change

Run `npx serve . -l 8080` and open `http://localhost:8080/`.
Check the comparison slider with a pointer and keyboard. Download the ZIP,
open individual PNGs and play the trailer. Check that the demo loads only
on request, the mobile menu closes with Escape, and the proof dialog
supports zoom, previous and next, and the raw file link. Try the original
scroll film at `/film.html` in landscape and portrait. Reduced motion should
show the poster and every caption in order. Poke Little Pierre and check
that the line is announced.

Serve with a Range-capable server: Python's `http.server` ignores `Range`, so
the video cannot seek and the stage will look frozen.

## Licence

The film and the proofs are made with Dither Studio and shown here with the
app's artwork: *The Creation of Adam*, *Tor's Fight with the Giants*, *Oedipus
and the Sphinx*, and *The Council of the Gods*, all long out of copyright. The
code is the author's.

## The examples shelf

The shelf lives at `#examples` on the main page. `examples/` holds the files,
`manifest.json`, `captions.json` and the loader; `examples/index.html` is a
noindex redirect for old links. Drop stills (png, jpg, webp, gif, avif) or
clips (mp4, webm, mov) into that folder and push: `manifest.json` serves the
shipped proofs offline and immediately with known dimensions, while the GitHub
contents API check picks up any newly pushed files automatically. The shelf is
a snap-scrolling rail with All/Stills/Motion filters, previous/next buttons, and
click-to-inspect in the shared `<dialog>` lightbox. GitHub refuses files over
100 MB; keep clips short.

## Type

Instrument Serif for display, Instrument Sans for text, Oswald for condensed
uppercase labels, and IBM Plex Mono for data. All four
are OFL and live in `assets/fonts/` with their licence files, so the page
fetches no font from a third party. The stylesheet points at them with
`@font-face`, which is also why the site still works from a local folder.

More tools at [thijnperd.github.io](https://thijnperd.github.io/).
