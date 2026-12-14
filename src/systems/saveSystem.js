const KEY="pixel-heist-save-v1";
export const SaveSystem={
  read(){try{return JSON.parse(localStorage.getItem(KEY)||"{}");}catch{return {};}},
  write(data){try{localStorage.setItem(KEY,JSON.stringify({...this.read(),...data}));}catch{}},
  hasProgress(){return Boolean(this.read().bestTime);}
};
