import { hasLineOfSight } from "../engine/collision.js";
export function canDetect(observer,target,range,halfAngle,solids){
  const dx=target.x-observer.x,dy=target.y-observer.y,distance=Math.hypot(dx,dy);
  if(distance>range||distance<1)return false;
  const angle=Math.atan2(dy,dx),difference=Math.atan2(Math.sin(angle-observer.angle),Math.cos(angle-observer.angle));
  return Math.abs(difference)<=halfAngle&&hasLineOfSight(observer,target,solids);
}
