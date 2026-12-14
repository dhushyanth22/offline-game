const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
const $ = (id) => document.getElementById(id);
const screens = ["menu-screen","intro-screen","game-screen","result-screen"];
const show = (id) => screens.forEach((name) => $(name).classList.toggle("hidden", name !== id));
const W = 1440, H = 900;
const world = {
  walls: [
    [0,0,1440,34],[0,0,34,900],[1406,0,34,900],[0,866,1440,34],
    [34,250,250,28],[360,250,260,28],[34,480,250,28],[360,480,260,28],
    [650,34,28,250],[650,340,28,210],[650,610,28,256],
    [678,250,270,28],[1000,250,406,28],[678,480,300,28],[1030,480,376,28],
    [950,34,28,160],[950,280,28,170],[950,520,28,346],
    [1120,508,28,170],[1120,730,28,136]
  ],
  zones: [
    {name:"WAKING ROOM",x:34,y:34,w:616,h:216},
    {name:"STORAGE ROOM",x:34,y:278,w:616,h:202},
    {name:"SECURITY CORRIDOR",x:678,y:34,w:728,h:216},
    {name:"ELECTRICAL ROOM",x:678,y:508,w:728,h:358},
    {name:"EXIT CORRIDOR",x:678,y:278,w:728,h:202}
  ],
  props: [
    [115,90,90,50,"BED"],[270,95,48,40,"DESK"],[470,95,80,65,"MONITOR"],
    [95,330,60,70,"CRATE"],[200,350,80,55,"SHELF"],[430,315,75,85,"LOCKER"],
    [760,100,120,36,"CONSOLE"],[1160,95,100,55,"SERVER"],
    [760,590,95,65,"GENERATOR"],[970,650,100,48,"PANEL"],[1240,740,70,55,"CABINET"]
  ]
};
const player = {x:160,y:175,r:13,speed:170,angle:0};
const guard = {x:820,y:380,r:15,angle:0,waypoint:0,alert:0,wait:0};
const patrol = [{x:820,y:380},{x:900,y:380},{x:900,y:440},{x:760,y:440},{x:760,y:380}];
const camera = {x:1190,y:185,angle:0,scan:1};
const items = {key:{x:505,y:390,found:false},collectible:{x:330,y:410,found:false},panel:{x:1040,y:700,used:false}};
const exit = {x:1350,y:800};
const keys = new Set();
let running=false, paused=false, last=0, elapsed=0, detection=0, detections=0, alarm=0, messageUntil=0, soundOn=false, audio=null, introIndex=0, introTimer=0, complete=false;
const introLines=["You're awake.","Your first assignment is waiting.","Find the access key. Reach the exit. And whatever happens... stay invisible."];
let objective="Find the access key";
function beep(freq=440,duration=.08,type="square"){
  if(!soundOn)return;
  try{audio ||= new (window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duration);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+duration)}catch{}
}
function alertMessage(text){$("alert-text").textContent=text;$("alert-text").classList.add("visible");messageUntil=performance.now()+1500}
function startIntro(){introIndex=0;$("intro-line").textContent=introLines[0];show("intro-screen")}
function beginGame(){show("game-screen");resetGame();running=true;paused=false;last=performance.now();requestAnimationFrame(loop)}
function resetGame(){player.x=160;player.y=175;player.angle=0;guard.x=820;guard.y=380;guard.waypoint=0;guard.alert=0;camera.angle=0;items.key.found=false;items.collectible.found=false;items.panel.used=false;elapsed=0;detection=0;detections=0;alarm=0;complete=false;objective="Find the access key";$("pause-overlay").classList.add("hidden");updateHud()}
function rectHit(x,y,r,rect){return x+r>rect[0]&&x-r<rect[0]+rect[2]&&y+r>rect[1]&&y-r<rect[1]+rect[3]}
function blocked(x,y){return world.walls.some(w=>rectHit(x,y,player.r,w))||world.props.some(p=>rectHit(x,y,player.r,[p[0],p[1],p[2],p[3]]))}
function lineBlocked(x1,y1,x2,y2){const steps=30;for(let i=1;i<steps;i++){const t=i/steps,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;if(world.walls.some(w=>x>w[0]&&x<w[0]+w[2]&&y>w[1]&&y<w[1]+w[3]))return true}return false}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function canSee(source,target,range,halfAngle){const dx=target.x-source.x,dy=target.y-source.y,d=Math.hypot(dx,dy);if(d>range||d<1)return false;const angle=Math.atan2(dy,dx);let diff=Math.atan2(Math.sin(angle-source.angle),Math.cos(angle-source.angle));return Math.abs(diff)<halfAngle&&!lineBlocked(source.x,source.y,target.x,target.y)}
function moveEntity(entity,dx,dy,r){const old={x:entity.x,y:entity.y};entity.x+=dx;if(world.walls.some(w=>rectHit(entity.x,entity.y,r,w))||world.props.some(p=>rectHit(entity.x,entity.y,r,p)))entity.x=old.x;entity.y+=dy;if(world.walls.some(w=>rectHit(entity.x,entity.y,r,w))||world.props.some(p=>rectHit(entity.x,entity.y,r,p)))entity.y=old.y}
function update(dt){
  if(!running||paused)return;
  elapsed+=dt;
  const sneak=keys.has("shift")||keys.has("sneak"),run=keys.has("control")||keys.has("run");
  let dx=(keys.has("d")||keys.has("right")?1:0)-(keys.has("a")||keys.has("left")?1:0);
  let dy=(keys.has("s")||keys.has("down")?1:0)-(keys.has("w")||keys.has("up")?1:0);
  const mag=Math.hypot(dx,dy)||1;dx/=mag;dy/=mag;
  const speed=sneak?75:run?235:player.speed;
  if(dx||dy){player.angle=Math.atan2(dy,dx);moveEntity(player,dx*speed*dt,dy*speed*dt,player.r)}
  // Guard patrol: walks a readable loop and investigates when the player enters its vision.
  const target=patrol[guard.waypoint],gd=Math.hypot(target.x-guard.x,target.y-guard.y);
  if(gd<5){guard.waypoint=(guard.waypoint+1)%patrol.length}
  else{const a=Math.atan2(target.y-guard.y,target.x-guard.x);guard.angle=a;guard.x+=Math.cos(a)*82*dt;guard.y+=Math.sin(a)*82*dt}
  const guardSees=canSee(guard,player,run?270:220,.62);
  camera.angle=Math.sin(elapsed*1.05)*.65;
  const camSees=canSee(camera,player,260,.42);
  const shadow=player.x<340&&player.y<245||player.x>1120&&player.y>700;
  let gain=0;
  if(guardSees)gain+=run?.48:.3;
  if(camSees)gain+=.22;
  if(run&&!shadow)gain+=.09;
  if(shadow&&!guardSees&&!camSees)gain-=.4;
  detection=Math.max(0,Math.min(100,detection+gain*dt*38));
  if(detection>=100){detections++;detection=45;alarm=2.5;alertMessage("SECURITY BREACH — HIDE!");beep(180,.35,"sawtooth")}
  alarm=Math.max(0,alarm-dt);
  if(!items.key.found&&distance(player,items.key)<28){items.key.found=true;objective="Reach the electrical room";alertMessage("ACCESS KEY ACQUIRED");beep(780)}
  if(!items.collectible.found&&distance(player,items.collectible)<25){items.collectible.found=true;alertMessage("HIDDEN DATA CHIP + BONUS");beep(950)}
  if(!items.panel.used&&distance(player,items.panel)<42&&keys.has("e")){items.panel.used=true;objective="Reach the final exit";alertMessage("SECURITY POWER DISABLED");beep(620)}
  if(items.key.found&&items.panel.used&&distance(player,exit)<42&&keys.has("e"))finish(true);
  if(distance(player,items.panel)<58&&!items.panel.used)$("interaction-hint").textContent="E · DISABLE SECURITY";
  else if(distance(player,exit)<58)$("interaction-hint").textContent=items.key.found&&items.panel.used?"E · ESCAPE":"EXIT LOCKED";
  else $("interaction-hint").textContent="E · INTERACT";
  $("interaction-hint").classList.toggle("visible",distance(player,items.panel)<58||distance(player,exit)<58);
  if(performance.now()>messageUntil)$("alert-text").classList.remove("visible");
  updateHud();
}
function updateHud(){
  $("objective-text").textContent=objective;$("timer").textContent=formatTime(elapsed);
  const zone=world.zones.find(z=>player.x>z.x&&player.x<z.x+z.w&&player.y>z.y&&player.y<z.y+z.h);$("area-name").textContent=zone?.name||"HIDEOUT";
  $("stealth-meter").style.width=detection+"%";$("stealth-label").textContent=detection>65?"EXPOSED":detection>20?"SUSPICIOUS":"HIDDEN";
  $("stealth-label").style.color=detection>65?"#ff304f":detection>20?"#ffd34e":"#69e6a5";
  $("key-status").textContent=(items.key.found?"✓":"○")+" ACCESS KEY";$("power-status").textContent=(items.panel.used?"✓":"○")+" SECURITY POWER";$("exit-status").textContent=(items.key.found&&items.panel.used?"◉":"○")+" ESCAPE";
  ["key-status","power-status","exit-status"].forEach((id,i)=>$(id).classList.toggle("done",[items.key.found,items.panel.used,items.key.found&&items.panel.used][i]));
}
function formatTime(t){const m=Math.floor(t/60).toString().padStart(2,"0"),s=Math.floor(t%60).toString().padStart(2,"0");return m+":"+s}
function finish(won){
  if(!running)return;running=false;complete=won;
  $("result-eyebrow").textContent=won?"MISSION COMPLETE":"SECURITY BREACH";
  $("result-title").textContent=won?"YOU ESCAPED THE HIDEOUT.":"YOU WERE DETECTED.";
  $("result-copy").textContent=won?"The city swallowed your footsteps.":"The hideout is on lockdown. Learn the patrols and try again.";
  $("result-time").textContent=formatTime(elapsed);$("result-detections").textContent=detections;$("result-collectible").textContent=items.collectible.found?"YES":"NO";
  const grade=!won?"—":detections===0&&items.collectible.found?"S":detections<=1?"A":detections<=3?"B":"C";$("result-grade").textContent=grade;
  show("result-screen");beep(won?880:130,.3,won?"triangle":"sawtooth");
}
function draw(){
  const sx=canvas.width/W,sy=canvas.height/H;ctx.setTransform(sx,0,0,sy,0,0);ctx.fillStyle="#0b1018";ctx.fillRect(0,0,W,H);
  // Floor tiles and room lighting.
  for(let y=34;y<H-34;y+=32)for(let x=34;x<W-34;x+=32){ctx.fillStyle=((x/32+y/32)%2===0)?"#151a22":"#121720";ctx.fillRect(x,y,30,30)}
  world.zones.forEach((z,i)=>{ctx.strokeStyle=i===2?"#263b4a":"#29303a";ctx.lineWidth=3;ctx.strokeRect(z.x,z.y,z.w,z.h)});
  // Ambient light pools.
  glow(230,150,210,"#28d7ff",.10);glow(1110,710,250,"#28d7ff",.09);glow(820,390,180,"#ff304f",.06);
  world.props.forEach(p=>{ctx.fillStyle="#252d38";ctx.fillRect(...p.slice(0,4));ctx.strokeStyle="#566171";ctx.strokeRect(...p.slice(0,4));ctx.fillStyle="#9aa8b8";ctx.font="10px monospace";ctx.fillText(p[4],p[0]+5,p[1]+p[3]+13)});
  world.walls.forEach(w=>{ctx.fillStyle="#303946";ctx.fillRect(...w);ctx.fillStyle="#485464";ctx.fillRect(w[0],w[1],w[2],4)});
  // Key, collectible, electrical panel and exit.
  if(!items.key.found){glow(items.key.x,items.key.y,65,"#ffd34e",.2);ctx.fillStyle="#ffd34e";ctx.fillRect(items.key.x-7,items.key.y-5,14,10);ctx.fillRect(items.key.x+3,items.key.y-2,10,4)}
  if(!items.collectible.found){ctx.fillStyle="#28d7ff";ctx.fillRect(items.collectible.x-7,items.collectible.y-7,14,14);ctx.strokeStyle="#b4f4ff";ctx.strokeRect(items.collectible.x-7,items.collectible.y-7,14,14)}
  ctx.fillStyle=items.panel.used?"#244b4b":"#74313c";ctx.fillRect(items.panel.x-18,items.panel.y-23,36,46);ctx.strokeStyle=items.panel.used?"#69e6a5":"#ff304f";ctx.strokeRect(items.panel.x-18,items.panel.y-23,36,46);ctx.fillStyle=items.panel.used?"#69e6a5":"#ff304f";ctx.fillRect(items.panel.x-9,items.panel.y-8,18,5);
  ctx.fillStyle=items.key.found&&items.panel.used?"#69e6a5":"#74313c";ctx.fillRect(exit.x-20,exit.y-28,40,56);ctx.strokeStyle="#a4b0be";ctx.strokeRect(exit.x-20,exit.y-28,40,56);
  // Guard vision cone and CCTV scan cone.
  cone(guard.x,guard.y,guard.angle,220,.62,"#ff304f",.13);cone(camera.x,camera.y,camera.angle,260,.42,"#ff304f",.10);
  drawCharacter(guard.x,guard.y,"#ff5269",guard.angle);drawCharacter(player.x,player.y,"#28d7ff",player.angle);
  // Small minimap.
  ctx.fillStyle="#080a0fcc";ctx.fillRect(18,18,150,92);ctx.strokeStyle="#465363";ctx.strokeRect(18,18,150,92);ctx.fillStyle="#657386";ctx.font="9px monospace";ctx.fillText("HIDEOUT MAP",27,31);ctx.fillStyle="#28d7ff";ctx.fillRect(27+player.x/W*130,39+player.y/H*60,5,5);ctx.fillStyle="#ff5269";ctx.fillRect(27+guard.x/W*130,39+guard.y/H*60,5,5);
  // Detection indicator.
  if(detection>4){ctx.fillStyle="#ff304f";ctx.fillRect(0,0,W,5);ctx.fillStyle="#ffd34e";ctx.fillRect(0,0,W*detection/100,5)}
}
function glow(x,y,r,color,alpha){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color.replace(")",","+alpha+")"));g.addColorStop(1,"#00000000");ctx.save();ctx.globalAlpha=alpha*4;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.restore()}
function cone(x,y,a,range,angle,color,alpha){ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,range,a-angle,a+angle);ctx.closePath();ctx.fill();ctx.restore()}
function drawCharacter(x,y,color,a){ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.fillStyle="#080a0f";ctx.fillRect(-11,9,22,7);ctx.fillStyle=color;ctx.fillRect(-9,-8,18,20);ctx.fillStyle="#d6e0e8";ctx.fillRect(-6,-15,12,9);ctx.fillStyle="#10151d";ctx.fillRect(Math.cos(a)*8-2,Math.sin(a)*8-2,5,5);ctx.restore()}
function loop(now){if(!running)return;const dt=Math.min((now-last)/1000,.04);last=now;update(dt);draw();if(running)requestAnimationFrame(loop)}
$("start-button").addEventListener("click",startIntro);
$("intro-next").addEventListener("click",()=>{introIndex++;if(introIndex<introLines.length){$("intro-line").textContent=introLines[introIndex]}else beginGame()});
$("skip-intro").addEventListener("click",beginGame);
$("pause-button").addEventListener("click",()=>{paused=true;$("pause-overlay").classList.remove("hidden")});
$("resume-button").addEventListener("click",()=>{paused=false;$("pause-overlay").classList.add("hidden");last=performance.now()});
$("restart-button").addEventListener("click",beginGame);$("replay-button").addEventListener("click",beginGame);$("home-button").addEventListener("click",()=>{running=false;show("menu-screen")});
$("sound-button").addEventListener("click",()=>{soundOn=!soundOn;$("sound-button").textContent=soundOn?"♫":"♩";if(soundOn)beep(660)});
window.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();keys.add(k===" "?"shift":k);if(k==="escape"&&running){paused=!paused;$("pause-overlay").classList.toggle("hidden",!paused)}});
window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
document.querySelectorAll("[data-key]").forEach(button=>{const k=button.dataset.key;const down=e=>{e.preventDefault();keys.add(k)};const up=e=>{e.preventDefault();keys.delete(k)};button.addEventListener("pointerdown",down);button.addEventListener("pointerup",up);button.addEventListener("pointerleave",up);button.addEventListener("pointercancel",up)});
canvas.addEventListener("pointerdown",()=>canvas.focus());
show("menu-screen");draw();