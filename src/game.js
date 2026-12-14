import { Input } from "./engine/input.js";
import { Camera } from "./engine/camera.js";
import { Renderer } from "./engine/renderer.js";
import { Player } from "./player/player.js";
import { Guard } from "./enemies/guard.js";
import { LevelManager } from "./levels/levelManager.js";
import { StealthSystem } from "./systems/stealth.js";
import { SaveSystem } from "./systems/saveSystem.js";
const $=id=>document.getElementById(id);
const formatTime=value=>{const m=Math.floor(value/60).toString().padStart(2,"0"),s=Math.floor(value%60).toString().padStart(2,"0");return m+":"+s;};
export class Game{
  constructor({audio}){
    this.audio=audio;this.canvas=$("game");this.input=new Input();this.renderer=new Renderer(this.canvas);this.levels=new LevelManager();
    this.running=false;this.paused=false;this.elapsed=0;this.last=0;this.noticeTimer=0;this.state={key:false,power:false,chip:false};
    this.loop=this.loop.bind(this);this.introIndex=0;this.introLines=["You're awake.","Your first assignment is waiting.","Find the access key. Reach the exit. And whatever happens... stay invisible."];
    $("intro-next").addEventListener("click",()=>this.advanceIntro());$("skip-intro").addEventListener("click",()=>this.start());
  }
  showScreen(id){["menu-screen","intro-screen","game-screen","result-screen"].forEach(screen=>$(screen).classList.toggle("hidden",screen!==id));}
  showIntro(){this.introIndex=0;$("intro-text").textContent=this.introLines[0];$("intro-sub").textContent="A message from an unknown contact.";this.showScreen("intro-screen");}
  advanceIntro(){this.introIndex++;if(this.introIndex<this.introLines.length)$("intro-text").textContent=this.introLines[this.introIndex];else this.start();}
  start(){
    this.stop();this.level=this.levels.load();this.player=new Player(this.level.spawn.x,this.level.spawn.y);this.guard=new Guard(this.level.guardRoute);this.stealth=new StealthSystem();this.camera=new Camera(this.canvas.width,this.canvas.height,this.level.width,this.level.height);
    this.level.camera.enabled=true;this.solids=[...this.level.walls,...this.level.props.map(p=>({x:p.x,y:p.y,w:p.w,h:p.h}))];this.state={key:false,power:false,chip:false};this.elapsed=0;this.paused=false;this.noticeTimer=0;this.objective="Find the access key in storage";this.last=performance.now();this.running=true;
    $("pause-panel").classList.add("hidden");this.showScreen("game-screen");this.notice(this.objective);requestAnimationFrame(this.loop);
  }
  stop(){this.running=false;}
  togglePause(){if(!this.running)return;this.paused=!this.paused;$("pause-panel").classList.toggle("hidden",!this.paused);if(!this.paused)this.last=performance.now();}
  notice(message){$("notice").textContent=message;$("notice").classList.add("visible");this.noticeTimer=2;this.audio.play(740,.07);}
  update(dt){
    this.elapsed+=dt;this.player.update(dt,this.input,this.solids);this.level.camera.angle=Math.sin(this.elapsed*1.1)*0.55;
    const result=this.stealth.update(dt,this.player,this.guard,this.level.camera,this.solids);
    this.guard.update(dt,this.player,this.solids,this.stealth.value);
    if(this.input.justPressed("e")||this.input.justPressed("interact"))this.interact();
    if(!this.state.key&&Math.hypot(this.player.x-this.level.key.x,this.player.y-this.level.key.y)<25){this.state.key=true;this.objective="Reach the electrical room";this.notice("ACCESS KEY ACQUIRED");}
    if(!this.state.chip&&Math.hypot(this.player.x-this.level.chip.x,this.player.y-this.level.chip.y)<23){this.state.chip=true;this.notice("HIDDEN DATA CHIP FOUND");}
    if(result.caught){this.finish(false);return;}
    if(this.noticeTimer>0){this.noticeTimer-=dt;if(this.noticeTimer<=0)$("notice").classList.remove("visible");}
    this.camera.follow(this.player);this.updateHud();this.input.endFrame();
  }
  interact(){
    const panel=Math.hypot(this.player.x-this.level.panel.x,this.player.y-this.level.panel.y)<55;
    const exit=Math.hypot(this.player.x-this.level.exit.x,this.player.y-this.level.exit.y)<55;
    if(panel&&!this.state.power){this.state.power=true;this.level.camera.enabled=false;this.objective="Escape through the final exit";this.notice("SECURITY POWER DISABLED");}
    else if(exit){if(!this.state.key)this.notice("ACCESS KEY REQUIRED");else if(!this.state.power)this.notice("EXIT LOCKED — DISABLE SECURITY POWER");else this.finish(true);}
    else this.notice("NOTHING TO INTERACT WITH");
  }
  updateHud(){
    $("objective").textContent=this.objective;$("timer").textContent=formatTime(this.elapsed);
    const room=this.level.rooms.find(r=>this.player.x>=r.x&&this.player.x<=r.x+r.w&&this.player.y>=r.y&&this.player.y<=r.y+r.h);$("area").textContent=room?.name||"HIDEOUT";
    $("meter").style.width=this.stealth.value+"%";$("stealth-label").textContent=this.stealth.value>60?"EXPOSED":this.stealth.value>30?"SUSPICIOUS":"HIDDEN";
    $("stealth-label").style.color=this.stealth.value>60?"#ff304f":this.stealth.value>30?"#ffd34e":"#69e6a5";
    [["key-objective",this.state.key,"ACCESS KEY"],["power-objective",this.state.power,"POWER"],["exit-objective",this.state.key&&this.state.power,"ESCAPE"],["chip-objective",this.state.chip,"DATA CHIP"]].forEach(([id,done,label])=>{$(id).textContent=(done?"✓":"○")+" "+label;$(id).classList.toggle("done",done);});
    const nearPanel=Math.hypot(this.player.x-this.level.panel.x,this.player.y-this.level.panel.y)<62,nearExit=Math.hypot(this.player.x-this.level.exit.x,this.player.y-this.level.exit.y)<62;
    $("prompt").textContent=nearPanel?"E · DISABLE SECURITY":nearExit?"E · ESCAPE":"";$("prompt").classList.toggle("visible",nearPanel||nearExit);
  }
  finish(won){
    this.running=false;this.showScreen("result-screen");$("result-kicker").textContent=won?"MISSION COMPLETE":"SECURITY BREACH";
    $("result-title").textContent=won?"YOU ESCAPED THE HIDEOUT.":"YOU WERE DETECTED.";
    $("result-copy").textContent=won?"The city swallowed your footsteps.":"Security locked down the hideout. Learn the patrol and try again.";
    $("result-time").textContent=formatTime(this.elapsed);$("result-detections").textContent=this.stealth.detections;$("result-chip").textContent=this.state.chip?"YES":"NO";
    const grade=!won?"—":this.stealth.detections===0&&this.state.chip?"S":this.stealth.detections<=1?"A":this.stealth.detections<=3?"B":"C";$("grade").textContent=grade;
    if(won)SaveSystem.write({bestTime:this.elapsed,completed:true,grade});this.audio.play(won?880:160,.25,won?"triangle":"sawtooth");
  }
  loop(now){
    if(!this.running)return;const dt=Math.min((now-this.last)/1000,.04);this.last=now;
    if(!this.paused)this.update(dt);this.renderer.draw(this);
    if(this.running)requestAnimationFrame(this.loop);
  }
}
