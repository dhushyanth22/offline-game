export class Guard {
  constructor(route){this.route=route;this.x=route[0].x;this.y=route[0].y;this.radius=13;this.angle=0;this.index=1;this.state="patrol";this.investigateTimer=0;}
  update(dt,player,solids,detected){
    if(detected>60){this.state="chase";this.target=player;}
    else if(this.state==="chase"&&detected<25)this.state="patrol";
    if(this.state==="chase"||this.state==="investigate"){
      const target=this.state==="chase"?player:this.target;
      if(target){const a=Math.atan2(target.y-this.y,target.x-this.x);this.angle=a;this.move(a,dt,this.state==="chase"?112:80,solids);}
      if(this.state==="investigate"){this.investigateTimer-=dt;if(this.investigateTimer<=0)this.state="patrol";}
      return;
    }
    const point=this.route[this.index],distance=Math.hypot(point.x-this.x,point.y-this.y);
    if(distance<5)this.index=(this.index+1)%this.route.length;
    else{const a=Math.atan2(point.y-this.y,point.x-this.x);this.angle=a;this.move(a,dt,64,solids);}
  }
  investigate(x,y){this.state="investigate";this.target={x,y};this.investigateTimer=3;}
  move(angle,dt,speed,solids){
    const nx=this.x+Math.cos(angle)*speed*dt,ny=this.y+Math.sin(angle)*speed*dt;
    if(!solids.some(r=>nx+this.radius>r.x&&nx-this.radius<r.x+r.w&&ny+this.radius>r.y&&ny-this.radius<r.y+r.h)){this.x=nx;this.y=ny;}
  }
  draw(ctx){ctx.save();ctx.translate(this.x,this.y);ctx.fillStyle="#05070b";ctx.fillRect(-10,8,20,6);ctx.fillStyle="#632b3a";ctx.fillRect(-10,-8,20,19);ctx.fillStyle="#c7d0d9";ctx.fillRect(-7,-16,14,9);ctx.fillStyle="#ff5269";ctx.fillRect(-5,-12,10,3);ctx.restore();}
}
