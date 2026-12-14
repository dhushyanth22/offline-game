export class InteractionSystem {
  constructor(level){this.level=level;}
  nearest(player,items,maxDistance=48){
    return items.map(item=>({...item,distance:Math.hypot(player.x-item.x,player.y-item.y)})).filter(item=>item.distance<=maxDistance).sort((a,b)=>a.distance-b.distance)[0]||null;
  }
}
