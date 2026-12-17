# Dither Studio · publicity

The launch film for [Dither Studio](https://github.com/thijnperd/dither-studio),
and the page that shows it off. Static files only: no build step, no package
manager, no server. GitHub Pages serves this folder as it is.

**Live:** https://thijnperd.github.io/dither-studio-press-kit/

**Repo name:** the site lives in `dither-studio-press-kit`, the name that plays on the app's own press: it names the launch film, the browser demo and the proof catalogue.

The site now wears the electric-blue press identity: cobalt `#0808F2`, deep blue `#0505C8`, ice `#F5F5F5` and neon yellow `#EDFF45`. The film and feature plates run as blue duotone, the console features sit on a pale sheet, and the proof sheet keeps its full-colour plates on ice paper. Little Pierre, the blue painter, is the new mascot; the page closes with him on ice paper and the share cards use the same blue duotone.

## What is here

| Path | What it is |
|---|---|
| `index.html` | The page: the poster-first film, the on-demand web demo, the Layers &amp; Object Detection and feature plates, the 24-package plugin catalogue, the proof shelf and inline examples library, the native `<dialog>` proof lightbox, the offline ledger, the installation sheet, the 1.0.2 download band, Little Pierre's poke spots, and the share-card meta tags |
| `style.css` | The site's palette, to the hex: cobalt ground `#0808F2`, deep blue `#0505C8`, ice `#F5F5F5`, neon yellow `#EDFF45`; also the pale feature sheet with blue-duotone console plates, the proof sheet, the specimen-wall examples, the mobile menu, the pixelated cursor loupe, the native `<dialog>` lightbox, the installation notes and the Little Pierre taps and speech bubble |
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
| `assets/og.jpg` | The 1200 × 630 blue duotone share card for `og:image` and `twitter:image`: *The Creation of Adam* in cobalt, ice and neon, with the line “Let there be pixels.” |
| `assets/film-phone-poster.jpg` | The portrait poster, used by a portrait stage and its still fallback |
| `assets/shot-webdemo.png` | The v1.0.2 web demo's console at 1440 × 900, used as its poster and framed shot |
| `assets/shot-layers.png` | The v1.0.2 desktop window in Layers &amp; Object Detection mode at 2010 × 1323 |
| `assets/shot-console.png`, `assets/shot-text.png`, `assets/shot-mono.png`, `assets/shot-video.png` | Real captures of the v1.0.2 desktop window across Press, Type, Ink and Animate the Still |
| `assets/proof-*.png` | Proofs from the app's own engine |
| `assets/Mascot/new/` | Little Pierre, the new mascot: 19 undithered poses (hello, laptop, peeking, dither-studio, artist, study, reading and more) plus the style sheet, transparent PNGs |
| `assets/Mascot/dithered/` | The same 19 poses dithered to Little Pierre's own 32-ink palette (blue ramp, ice white, paint accents) at a coarse pixel grid; the site uses `mascot-hello.png` in the stage, `mascot-laptop.png` in the claim, `mascot-peeking.png` on the proof shelf and over the closing sheet, and `mascot-dither-studio.png` as the band plate |
| `404.html` | The missing-plate not-found page: giant ice 404 on cobalt, neon misregistration, blue proof frame, notes |
| `404.css` | The 404's blue styles and its pixelated pointer loupe |
| `examples/` | The shelf's 33 files, `manifest.json`, `captions.json` and the local-first + GitHub-merged loader; `examples/index.html` redirects old links to `#examples` |

## How the page works

- **The film is the scroll, and the scroll is the only control.** The stage pins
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
  never pays for it at all. A visible `Skip to the product` link jumps straight
  to the claim and never requests the film; a navigation jump to Demo, Layers,
  Plugins, Proofs or Examples counts as a skip too, so a product-only visitor
  can leave the intro without paying for it.
- **There is no readout.** No timecode, no progress rule, no chapter timer, no
  numbered markers: the film is watched, not measured.
- **There is no second player.** The film cannot be restarted, replayed or
  scrubbed with a widget, on purpose: one control surface, one film. The
  masthead's section links move the page; the film stays with the scroll.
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
- **The proof sheet is the second room.** After the blue film and the pale
  feature sheet, the proofs print on ice paper: oversized catalogue numbers and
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
- **The last act is a product file, not another essay.** The page returns to
  cobalt blue for a zero ledger: no accounts, no uploads, no tracking. Then
  the installation notes print on ice paper, set as a numbered sheet with the
  build caveats, SHA-256 update verification and file sizes. The closing
  download band carries the 1.0.2 download and release notes link. Little
  Pierre, the painter in the shop, closes the sheet: a dithered plate sits
  beside the copy, and a dithered Little Pierre peeks over the bottom edge.
  A one-line byline closes the page.
- **The counts** above the shelf match the engine and desktop catalogues: 47
  algorithms (including No dither), 30 built-in palettes (plus 25 inspired
  palettes across five installable packs), 25 effects (16 built-in plus 9
  plugin effects), 13 tone maps, 25 built-in presets (plus 23 pack recipes),
  and 24 bundled plugin packages.
- **The 404 carries the same print-room idea.** A missing plate is a blank
  sheet: an ice 404 with a neon misregistration plate, a blue proof frame, a
  note and one way back. It is public and `noindex`.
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
  Either state unpins the stage into a readable list, hides the video, and
  leaves every caption in the flow. The still poster is cropped so the headline
  and actions stay in the first screen. The choice survives a reload and is read
  in the head before the page paints; the switch keeps the reading position
  across its reload so the stage resets cleanly.
- **Little Pierre sits in a few spots.** He peeks from the stage corner, the
  claim, the proof shelf and the closing band. Every copy is a button: a poke
  makes him hop or duck and shows a press-room line, which is also announced
  through a polite live region. With reduced motion or without GSAP the page
  stays still and a poke still shows its line.
- **Phones get the portrait cut.** A portrait window pins the stage and scrubs
  `assets/film-phone-scrub.mp4`, so the paintings keep their composition instead
  of being cropped from a 16:9 frame. The portrait poster is the first frame
  while the film loads and the still fallback when it does not. The phone also
  gets a visible note that the installed app is for Windows and macOS, not a
  phone or tablet. Reduced motion and save-data still get the poster and the
  captions in flow, with no video requested.

GSAP and ScrollTrigger come from jsDelivr; everything else is local. There are
no cookies, no analytics and no third-party fonts. Body copy is set in Instrument
Sans, navigation and buttons use Oswald, and labels, captions and data use IBM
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

The copy scanner flags only deliberate design elements: the paper dot texture
on 404, display tracking read as "full-sentence headline", the
circular loupe and toggle thumb radii, and the mono face used for labels and
data. The three gradient exceptions already carry scoped ignore comments in
`style.css`: the spotlight over the film, the scrim beneath the type and the
demo veil.

`impeccable` exits 0 with no findings on `index.html` and `404.html`, both as
source and as rendered pages at desktop and 390 × 844. The brand faces and
clamp-padding waivers live in `.impeccable/config.json`.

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

## The film's source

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

Re-render it whenever the app's interface changes, or the film will show a
window that no longer exists. If the scene times move, update the caption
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

```bash
npx serve .            # or: python -m http.server 8080
```

Open `http://localhost:8080/` and confirm: the stage shows its poster before
any MP4 is requested, the stage pins while you scroll and the film advances with
it, `Skip to the product` reaches the claim without loading the film, a section
link moves the page and the `Film` link returns to the stage and starts it, no
video can be replayed anywhere on the page, no timecode appears anywhere, the
film's own mark is in the masthead and the browser tab, the `Examples` link
reaches the inline shelf, clicking any proof opens the `<dialog>` lightbox with
`1:1 pixels` zoom, the mobile menu fits at 390 px and its download CTA sits at
the bottom, and the desktop nav still reads as one row.
Poke Little Pierre in the stage, the claim, the proof shelf and the closing
band: each gives a line and a small hop or duck. With Reduce motion on, the
headline and actions sit in the first screen, the motion switch keeps your
place, and a poke still shows its line.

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
uppercase navigation, buttons and labels, and IBM Plex Mono for data. All four
are OFL and live in `assets/fonts/` with their licence files, so the page
fetches no font from a third party. The stylesheet points at them with
`@font-face`, which is also why the site still works from a local folder.

More tools at [thijnperd.github.io](https://thijnperd.github.io/).
