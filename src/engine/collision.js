export function circleRect(x,y,r,rect) {
  const cx=Math.max(rect.x,Math.min(x,rect.x+rect.w));
  const cy=Math.max(rect.y,Math.min(y,rect.y+rect.h));
  return (x-cx)**2+(y-cy)**2<r*r;
}
export function isBlocked(x,y,r,solids) {
  return solids.some((rect)=>circleRect(x,y,r,rect));
}
export function moveWithCollision(entity,dx,dy,solids) {
  const oldX=entity.x,oldY=entity.y;
  entity.x+=dx;if(isBlocked(entity.x,entity.y,entity.radius,solids))entity.x=oldX;
  entity.y+=dy;if(isBlocked(entity.x,entity.y,entity.radius,solids))entity.y=oldY;
}
export function hasLineOfSight(a,b,solids) {
  const dx=b.x-a.x,dy=b.y-a.y,steps=Math.ceil(Math.hypot(dx,dy)/12);
  for(let i=1;i<steps;i++){const t=i/steps,x=a.x+dx*t,y=a.y+dy*t;if(solids.some(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h))return false;}
  return true;
}
