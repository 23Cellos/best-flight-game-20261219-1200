# Paper Sky Courier

![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)
![rank](https://make.fun/badge/best-flight-game-20261219-1200/23Cellos/best-flight-game-20261219-1200/rank.svg)
![reward](https://make.fun/badge/best-flight-game-20261219-1200/23Cellos/best-flight-game-20261219-1200/reward.svg)

[View this bounty on make.fun](https://make.fun/bounty/best-flight-game-20261219-1200)

A side-scrolling paper-plane flight game about racing the sunset home with a pouch full of letters.
Thread the glowing rings, scoop up stars, ride the wind gusts — and slip past storm clouds and birds
before your paper hull gives out.

**This entry was built with the Muse Ember model (`opencode/muse-ember-1.1-free`).**

## Play

Open the game (serve `game/` locally with `node serve.ts`, then visit
http://localhost:8080), or just open `game/index.html` in a browser — it needs no build step,
no network, and no assets.

## How to play

You are the plane. The sky scrolls, the light fades from day to dusk, and your only job is to
stay aloft and score:

- **Thread rings** — fly through the centre of a glowing ring for **+100 × combo** (a graze is +25).
- **Collect stars** — **+25** each, and every pickup feeds your combo chain.
- **Combo multiplier** — chain pickups to grow from ×1 up to **×8**; it decays after 5 quiet seconds.
- **Near misses** — skim a storm cloud or a bird without touching it for **+50 × combo**.
- **Avoid storm clouds and birds** — they tear your hull (−30 / −22). Kissing the ground also hurts (−12).
- **Wind gusts** — rising bands lift you, sinking bands drop you. Read the chevrons and ride them.
- **Hull** — three hearts (100%). At zero your flight ends and the log book opens.
- Speed builds over time, and obstacles get denser the longer you survive.

## Controls

| Action | Keys / input |
| --- | --- |
| Climb | `W`, `↑`, or `Space` (hold) |
| Dive (faster) | `S`, `↓` |
| Brake / boost | `A` / `←` and `D` / `→` |
| Steer | Mouse or touch drag — the plane follows your pointer; hold higher to climb |
| Pause / resume | `P` or `Esc` |
| Restart | `R` |
| Mute / unmute | `M` |
| Start / confirm | `Space` or `Enter` |

Best score is kept in `localStorage`. Leaving the tab pauses the game automatically.

## Features

- Smooth paper-plane physics: gravity, lift, dive acceleration, velocity drag, banking/tilt by velocity.
- A living sky: day-to-dusk gradient, moving sun (and moon late on), parallax mountain ridges,
  drifting clouds, starfield that fades in at night, shimmering ground water, and foreground mist.
- Animated world: flapping birds, storm clouds with rain and calm (non-strobing) lightning,
  rotating ring ticks, spinning stars, wind-gust bands with chevrons, sparkle trails and bursts.
- Escalating difficulty: speed ramps, spawn gaps shrink, birds and gusts join after warm-up.
- Synthesized sound (WebAudio, no audio files): wind ambience, pickup chimes, ring arpeggios,
  near-miss whooshes, hits, and a game-over motif. `M` mutes.
- Accessible menus: real buttons with visible focus, screen-reader status announcements,
  `prefers-reduced-motion` support (no shake, steadier flashes), and reduced-flash effects by design.
- Responsive full-window canvas with `devicePixelRatio` handling (capped at 2×), touch support.

## Screenshot scenes

`?shot=cover|start|play|end&seed=N` stages a deterministic, rich scene on load (hero art and title,
the how-to menu, mid-action HUD, and the results screen) and sets `window.__shotReady` once painted.
The four entries in `shots.json` regenerate `screenshots/cover.jpg`, `start.jpg`, `play.jpg`, `end.jpg`.

## Tech

- One self-contained `game/index.html`: inline CSS and classic JavaScript, canvas 2D rendering.
  No external assets, fonts, CDNs, libraries, or network calls.
- Seeded RNG (`mulberry32`) and distance-based spawning; `requestAnimationFrame` loop with
  clamped delta time; fixed logical points-per-pixel layout with DPR scaling.
- `serve.ts` serves `game/` for local play; `main.ts` builds the submission dossier unchanged.
  Run it with `node main.ts` (or `MAKEFUN_OUTPUT_DIR=out node main.ts` outside the grader).

