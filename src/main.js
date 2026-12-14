import { Game } from "./game.js";
import { bindMenu } from "./ui/menu.js";
import { bindPause } from "./ui/pauseMenu.js";
import { bindHud } from "./ui/hud.js";
import { AudioSystem } from "./systems/audio.js";

const audio = new AudioSystem();
const game = new Game({ audio });
bindMenu(game);
bindPause(game);
bindHud(game);
document.querySelector("#sound-toggle").addEventListener("click", (event) => {
  const enabled = audio.toggle();
  event.currentTarget.textContent = enabled ? "♫" : "♩";
});
game.showScreen("menu-screen");
