# PIXEL HEIST — THE AWAKENING

An offline-first top-down 2D stealth adventure built with HTML, CSS, JavaScript modules and Canvas. This repository contains the Phase 01 playable foundation and Story 01 · Level 01.

## Run
1. Download or clone the repository.
2. Open the folder in VS Code.
3. Start a local static server (VS Code Live Server is suitable).
4. Open its local URL in a modern browser.

No package installation, backend, account or external runtime assets are required. Use a local server because browsers may block JavaScript modules opened with a file:// URL.

## Controls
- WASD / Arrow keys: move
- Shift: run (faster, attracts more attention)
- Ctrl: sneak (slower and quieter)
- E: interact with the electrical panel / exit
- Esc: pause
- Touchscreen: directional pad, sneak, run and use buttons

## Mission: The Awakening
Find the access key in storage, avoid the security patrol and CCTV, disable security power in the electrical room, then reach the escape door. The hidden data chip is optional and improves the mission grade.

## Included
- Main menu, intro transmission, pause, restart, mission results
- Six connected areas: waking room, storage, security corridor, guard room, electrical room and escape corridor
- Delta-time movement and wall collision
- Walk, run and sneak movement modes
- Guard patrol and directional, wall-aware vision
- CCTV vision and power-off interaction
- Shadow zones, stealth meter, detection count and failure state
- Access key, optional data chip, power panel and locked exit
- Timer, objective HUD, mission grades and local save
- Responsive desktop and touch controls
- Procedural pixel-art-inspired drawing

## Structure
```
index.html
styles/main.css
src/main.js
src/game.js
src/engine/       input, collision, camera, renderer, lighting
src/player/       player and animation helper
src/enemies/      guard and vision logic
src/levels/       level manager and Story 01 Level 01 data
src/systems/      stealth, interaction, audio and save
src/ui/           menu, HUD and pause bindings
```

## Scope
This is the first playable milestone and one level, not the full 100-level campaign. Procedural visuals are temporary foundation art. Dedicated sprite sheets, richer animation, advanced investigation/search AI, more levels, music and settings are future milestones. Test on the target desktop and Android browsers before release.

The design follows the Pixel Heist project bible: offline single-player, stealth-first play, five planned story worlds with twenty planned levels each, and Level 01 titled THE AWAKENING. The 100-level campaign is a long-term plan, not included in this build.
