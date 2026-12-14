export class AudioSystem{
  constructor(){this.enabled=false;this.context=null;}
  toggle(){this.enabled=!this.enabled;if(this.enabled)this.play(620,.08);return this.enabled;}
  play(frequency=440,duration=.08,type="square"){
    if(!this.enabled)return;
    try{this.context||=new(window.AudioContext||window.webkitAudioContext)();const osc=this.context.createOscillator(),gain=this.context.createGain();osc.type=type;osc.frequency.value=frequency;gain.gain.setValueAtTime(.035,this.context.currentTime);gain.gain.exponentialRampToValueAtTime(.001,this.context.currentTime+duration);osc.connect(gain);gain.connect(this.context.destination);osc.start();osc.stop(this.context.currentTime+duration);}catch{}
  }
}
