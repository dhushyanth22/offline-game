import { drawGlow,drawVisionCone } from "./lighting.js";
export class Renderer{
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.ctx.imageSmoothingEnabled=false;}
  draw(game){
    const c=this.ctx,cam=game.camera,level=game.level;c.clearRect(0,0,this.canvas.width,this.canvas.height);c.save();c.translate(-cam.x,-cam.y);
    c.fillStyle="#0b1018";c.fillRect(0,0,level.width,level.height);
    for(let y=28;y<level.height-28;y+=32)for(let x=28;x<level.width-28;x+=32){c.fillStyle=((x/32+y/32)%2===0)?"#171b22":"#141922";c.fillRect(x,y,30,30);}
    level.rooms.forEach((room,i)=>{c.fillStyle=i===4?"#14201d":"#151b24";c.fillRect(room.x,room.y,room.w,room.h);c.strokeStyle="#303c49";c.lineWidth=3;c.strokeRect(room.x,room.y,room.w,room.h);c.fillStyle="#778697";c.font="bold 13px monospace";c.fillText(room.name,room.x+15,room.y+23);});
    level.shadows.forEach(s=>{c.fillStyle="#070a0e99";c.fillRect(s.x,s.y,s.w,s.h);});
    level.props.forEach(p=>{c.fillStyle="#29333e";c.fillRect(p.x,p.y,p.w,p.h);c.strokeStyle="#647282";c.strokeRect(p.x,p.y,p.w,p.h);c.fillStyle="#a6b2c0";c.font="10px monospace";c.fillText(p.label,p.x+5,p.y+p.h+13);});
    level.walls.forEach(w=>{c.fillStyle="#35404c";c.fillRect(w.x,w.y,w.w,w.h);c.fillStyle="#566474";c.fillRect(w.x,w.y,w.w,4);});
    drawGlow(c,level.key.x,level.key.y,70,"#ffd34e",.3);if(!game.state.key){c.fillStyle="#ffd34e";c.fillRect(level.key.x-8,level.key.y-5,16,10);c.fillRect(level.key.x+3,level.key.y-2,12,4);}
    if(!game.state.chip){c.fillStyle="#28d7ff";c.fillRect(level.chip.x-7,level.chip.y-7,14,14);c.strokeStyle="#c4f6ff";c.strokeRect(level.chip.x-7,level.chip.y-7,14,14);}
    c.fillStyle=game.state.power?"#1c7559":"#76313b";c.fillRect(level.panel.x-18,level.panel.y-22,36,44);c.strokeStyle=game.state.power?"#69e6a5":"#ff304f";c.strokeRect(level.panel.x-18,level.panel.y-22,36,44);
    c.fillStyle=game.state.power?"#69e6a5":"#ff304f";c.fillRect(level.exit.x-20,level.exit.y-30,40,60);
    if(level.camera.enabled){drawVisionCone(c,level.camera,260,.42,"#ff304f",.15);c.fillStyle="#ff304f";c.fillRect(level.camera.x-9,level.camera.y-7,18,14);}
    drawVisionCone(c,game.guard,230,.66,"#ff304f",.14);game.guard.draw(c);game.player.draw(c);
    c.restore();
    if(game.stealth.value>0){c.fillStyle="#ff304f";c.fillRect(0,0,this.canvas.width,3);c.fillStyle="#ffd34e";c.fillRect(0,0,this.canvas.width*game.stealth.value/100,3);}
  }
}
