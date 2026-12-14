export function bindPause(game){
  const toggle=()=>game.togglePause();
  document.querySelector("#pause").addEventListener("click",toggle);
  document.querySelector("#resume").addEventListener("click",toggle);
  document.querySelector("#restart").addEventListener("click",()=>game.start());
  document.querySelector("#to-menu").addEventListener("click",()=>{game.stop();game.showScreen("menu-screen");});
  window.addEventListener("keydown",event=>{if(event.key==="Escape"&&game.running)toggle();});
}
