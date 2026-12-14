export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.touch = new Set();
    this.onKeyDown = (event) => {
      const key = this.normalize(event.key);
      if (["arrowup","arrowdown","arrowleft","arrowright"," "].includes(key)) event.preventDefault();
      if (!this.keys.has(key)) this.pressed.add(key);
      this.keys.add(key);
    };
    this.onKeyUp = (event) => this.keys.delete(this.normalize(event.key));
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    document.querySelectorAll("[data-control]").forEach((button) => {
      const key = button.dataset.control;
      const down = (event) => { event.preventDefault(); this.touch.add(key); };
      const up = (event) => { event.preventDefault(); this.touch.delete(key); };
      button.addEventListener("pointerdown", down);
      ["pointerup","pointerleave","pointercancel"].forEach((name) => button.addEventListener(name, up));
    });
  }
  normalize(key) { return key.toLowerCase(); }
  down(...keys) { return keys.some((key) => this.keys.has(key) || this.touch.has(key)); }
  justPressed(key) { const found=this.pressed.has(key);this.pressed.delete(key);return found; }
  axis(negative, positive) { return Number(this.down(positive)) - Number(this.down(negative)); }
  endFrame() { this.pressed.clear(); }
  destroy() { window.removeEventListener("keydown",this.onKeyDown);window.removeEventListener("keyup",this.onKeyUp); }
}
