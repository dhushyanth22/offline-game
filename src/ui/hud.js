export function bindHud(game){
  document.querySelector("#replay").addEventListener("click",()=>game.start());
  document.querySelector("#result-menu").addEventListener("click",()=>game.showScreen("menu-screen"));
}
