export function drawGlow(ctx,x,y,radius,color,alpha=0.2){
  const gradient=ctx.createRadialGradient(x,y,0,x,y,radius);
  gradient.addColorStop(0,color);gradient.addColorStop(1,"rgba(0,0,0,0)");
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();ctx.restore();
}
export function drawVisionCone(ctx,entity,range,halfAngle,color,alpha=0.13){
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(entity.x,entity.y);ctx.arc(entity.x,entity.y,range,entity.angle-halfAngle,entity.angle+halfAngle);ctx.closePath();ctx.fill();ctx.restore();
}
