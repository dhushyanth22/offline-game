export class Camera {
  constructor(width,height,worldWidth,worldHeight){this.width=width;this.height=height;this.worldWidth=worldWidth;this.worldHeight=worldHeight;this.x=0;this.y=0;}
  follow(target){this.x=Math.max(0,Math.min(this.worldWidth-this.width,target.x-this.width/2));this.y=Math.max(0,Math.min(this.worldHeight-this.height,target.y-this.height/2));}
}
