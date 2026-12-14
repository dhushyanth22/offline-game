import { level01 } from "./story01/level01.js";
export class LevelManager{
  constructor(){this.levels=[level01];this.current=null;}
  load(id="story01-level01"){this.current=this.levels.find(level=>level.id===id)||this.levels[0];return this.current;}
}
