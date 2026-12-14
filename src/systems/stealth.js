import { canDetect } from "../enemies/enemyAI.js";
export class StealthSystem {
  constructor(){this.value=0;this.detections=0;this.alarm=0;this.grace=0;}
  update(dt,player,guard,camera,solids){
    const guardSeen=canDetect(guard,player,player.noise>.8?300:230,.66,solids);
    const cameraSeen=camera.enabled&&canDetect(camera,player,260,.42,solids);
    const shadow=player.x<350&&player.y<260||player.x>1200&&player.y>850;
    let amount=0;if(guardSeen)amount+=player.noise>.8?42:28;if(cameraSeen)amount+=22;
    if(player.noise>.8&&!shadow)amount+=9;
    if(shadow&&!guardSeen&&!cameraSeen)amount-=34;
    this.value=Math.max(0,Math.min(100,this.value+amount*dt));
    if(this.value>=100){this.detections++;this.value=62;this.alarm=2.2;this.grace=1.5;}
    this.alarm=Math.max(0,this.alarm-dt);this.grace=Math.max(0,this.grace-dt);
    return {guardSeen,cameraSeen,caught:this.value>=95&&this.grace<=0};
  }
  reset(){this.value=0;this.detections=0;this.alarm=0;this.grace=0;}
}
