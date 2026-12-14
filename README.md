# PIXEL HEIST — The Awakening

A browser-based, offline-friendly, top-down pixel-art stealth game. This repository contains the first playable slice: **Story 01 · Level 01 — The Awakening**.

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Start a local static server (recommended: VS Code Live Server).
4. Open the local URL in a modern browser.

The game uses native HTML, CSS and JavaScript modules. No package installation, account, backend, API key or network request is required after the files are loaded.

> Because the game uses JavaScript ES modules, opening `index.html` directly with a `file://` URL may be blocked by some browsers. Use a local static server.

## Controls
- **WASD / Arrow keys:** Move
- **Shift:** Sneak
- **Ctrl:** Run (faster, but easier to detect)
- **E:** Interact with the electrical panel / exit
- **Esc:** Pause
- Touch controls are shown on small screens.

## Level objective
1. Explore the hideout and collect the access key in the storage room.
2. Avoid the guard's patrol and the CCTV scanning area.
3. Find the electrical panel and disable the exit security.
4. Reach the final exit and press **E**.
5. Optional: collect the hidden data chip for a better mission grade.

## Current implementation
- Main menu and short story intro
- Canvas-based pixel-art-inspired environment with five connected areas
- Keyboard and touch movement
- Sneak / run movement modes
- Guard patrol and directional vision
- CCTV scanning vision
- Detection meter, warning and failure/retry flow
- Access key, optional collectible, electrical panel and locked exit
- Mission timer, HUD, pause, restart and completion grade
- Optional simple sound effects
- No external runtime dependencies; designed for offline play

## Project structure
```
index.html
styles.css
src/
  game.js
```

## Development notes
This is Phase 01, not the complete 100-level campaign. Art is currently drawn procedurally on Canvas and is a playable prototype rather than a final sprite-art production. The next phases can add sprite sheets, more sophisticated wall-aware enemy AI, sound assets, save data, additional levels and story chapters.

## Quality checklist
Test in a current desktop and mobile browser: menu, intro, movement, collision, guard patrol, CCTV, key pickup, collectible, panel interaction, exit unlock, pause, restart, failure and completion. The game should be tested on the target device before describing it as release-ready.

## License
See [LICENSE](LICENSE).
