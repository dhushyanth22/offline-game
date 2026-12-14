export function bindMenu(game){
  document.querySelector("#new-game").addEventListener("click",()=>game.showIntro());
  document.querySelector("#continue-game").addEventListener("click",()=>game.start());
}
