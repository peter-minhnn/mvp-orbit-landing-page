# MVP Orbit

Static English landing page introducing the MVP Orbit desktop app for working across independent Git repositories with local security for coding agents. The home page includes interactive multi-repo views, Why Orbit highlights, an interactive Project Trust and Security Scanner explorer, step-by-step workflow clips, 9 real app keyshots, a 60-second English demo video, CLI provider details (Codex, Claude Code, Antigravity CLI, and Grok), beta signup, and FAQ. Dedicated pages cover privacy and beta terms.

## Preview and verify

Serve the site directory locally and open [the local preview](http://127.0.0.1:8112/).

```sh
python3 -m http.server 8112 --bind 127.0.0.1
```

The site runs as plain HTML, CSS, and JavaScript. Verification and media generation use Node.js with Playwright (Chromium and WebKit). Run these commands in another terminal:

```sh
node tools/version.cjs
node tools/check.cjs http://127.0.0.1:8112/
node tools/check.cjs http://127.0.0.1:8112/ webkit
python3 tools/package.py
```

`version.cjs` appends a content-based `?v=` stamp to CSS, JavaScript, screenshot, clip, and poster URLs across the three HTML pages so browsers never mix cached assets. Run it after editing any of those files.

The deployable static bundle is written to `shots/mvp-orbit-site.zip`. Extract its contents to your domain root; keep `tools/`, `shots/`, and local working files separate.

## Typography and icons

- **Plus Jakarta Sans** variable Latin WOFF2 is served locally from `assets/fonts/` under SIL OFL 1.1 (`assets/fonts/OFL.txt`).
- **UI icons** use **Phosphor Icons** (`@phosphor-icons/core@2.1.1`, MIT License — see `assets/icons/phosphor/LICENSE.txt` and `assets/icons/icons-credits.json`) rendered standalone without background box wrappers.
- **Brand marks** (`codex`, `claude`, `gemini`, `grok`, `github`) come from `gilbarbara/logos` (CC0-1.0) and are documented in `assets/icons/icons-credits.json`.

## Theme and motion

`assets/theme.css` mirrors the solid color tokens from `frontend/src/styles/tokens.css` in the desktop app. Dark is the default theme; the header button toggles Dark/Light and persists `orbit.theme` in `localStorage`.

Check or sync desktop tokens with:

```sh
node tools/theme.cjs ../mvptech-coding-agents
```

- `assets/scroll.js` uses GSAP and ScrollTrigger 3.15.1 on the home page.
- `assets/site.js` uses Motion Mini 15.0.3 (`assets/vendor/motion-mini.min.js`, MIT license in `assets/vendor/motion-LICENSE.txt`).
- On mobile viewports (`<= 800px`), all screenshots and animated clips render at full uncropped aspect ratio (`2720 / 1616`) so every pane and control stays visible without cropping, with tap-to-inspect zoom and pan in the fullscreen viewer.

## Screenshots, keyshots, clips, and 60s video

- `assets/screens/` contains 18 paired dark/light high-DPI captures (`2720 × 1616`) from MVP Orbit (`a1d1805`): `split`, `workspace`, `chat`, `review`, `context`, `approval`, `resume`, `sql-approval`, `secrets`, `security`, `resources`, `git`, `editor`, `database`, `http`, `browser`, `terminal`, and `privacy`.
- `assets/clips/` contains 8 silent paired dark/light MP4 clips (`2040 × 1212`, 24 fps) rendered directly from the desktop app frontend.
- `assets/client/orbit-demo-60s.mp4` is the 60-second English walkthrough (`1920 × 1080`, 30 fps, stereo score from `tools/score.py`, English captions from `tools/stage.html`, plus optional closed captions in `assets/client/orbit-demo-en.vtt`).
- `tools/previews.cjs` builds the three English Open Graph JPEG cards (`share.jpg`, `share-privacy.jpg`, `share-terms.jpg`) and dark/light video posters (`orbit-demo-poster.jpg`, `orbit-demo-poster-light.jpg`).

To regenerate captures and video from the desktop repo:

```sh
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents screens
node tools/demo-video/features.mjs shots/orbit/features
CLIP=1 node tools/demo-video/features.mjs shots/orbit/features split
zsh tools/demo-video/orbit.sh ../mvptech-coding-agents video
node tools/demo-video/clips.mjs dark
node tools/demo-video/clips.mjs light
node tools/previews.cjs
```
