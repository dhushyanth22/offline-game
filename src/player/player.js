import { moveWithCollision } from "../engine/collision.js";
export class Player {
  constructor(x,y){this.x=x;this.y=y;this.radius=12;this.angle=0;this.speed=150;this.mode="idle";this.noise=0;}
  update(dt,input,solids){
    const dx=input.axis("a","d")||input.axis("arrowleft","arrowright")||input.axis("left","right");
    const dy=input.axis("w","s")||input.axis("arrowup","arrowdown")||input.axis("up","down");
    const length=Math.hypot(dx,dy)||1, sneaking=input.down("control","sneak"),running=input.down("shift","run");
    const speed=sneaking?75:running?225:this.speed;
    if(dx||dy){this.angle=Math.atan2(dy,dx);moveWithCollision(this,dx/length*speed*dt,dy/length*speed*dt,solids);}
    this.mode=!(dx||dy)?"idle":sneaking?"sneak":running?"run":"walk";
    this.noise= this.mode==="run"?1:this.mode==="walk"?.45:this.mode==="sneak"?.08:0;
  }
  draw(ctx){
    ctx.save();ctx.translate(Math.round(this.x),Math.round(this.y));
    ctx.fillStyle="#05070b";ctx.fillRect(-10,8,20,6);
    ctx.fillStyle="#101923";ctx.fillRect(-9,-7,18,19);
    ctx.fillStyle="#28d7ff";ctx.fillRect(-9,-7,18,3);
    ctx.fillStyle="#252f3b";ctx.fillRect(-7,-16,14,11);
    ctx.fillStyle="#a8d8e5";ctx.fillRect(-5,-12,10,3);
    ctx.fillStyle="#05070b";ctx.fillRect(-7,11,5,5);ctx.fillRect(2,11,5,5);
    ctx.fillStyle="#28d7ff";ctx.fillRect(Math.cos(this.angle)*9-2,Math.sin(this.angle)*9-2,4,4);
    ctx.restore();
  }
}
