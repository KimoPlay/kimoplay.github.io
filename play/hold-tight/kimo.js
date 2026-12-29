/* What every game loads. It is the only way a game talks to the KimoPlay app.
   Kimo.start(info => ...)      runs once. info = {level, stars:[..], save:{..}, sound, safe:{top,bottom}}
   Kimo.win(level, stars)       level from 0, stars 1 to 3. The app keeps the best result
   Kimo.save({..})              anything else the game must remember
   Kimo.setSound(on)            the player used the sound switch inside the game
   Kimo.buzz(ms)                a short vibration
   Kimo.ad(ok => ...)           ask for a rewarded ad; ok is true when the player earned the reward
   Kimo.home()                  back to the lobby
   Kimo.onSound, Kimo.onPause, Kimo.onResume   set these when the game needs them
   A game must not use localStorage, load anything from the internet, or open links. */
const Kimo=(()=>{
 const inApp=parent!==self,send=(k,o)=>inApp&&parent.postMessage({kimo:1,k,...o},'*');
 let begin,info,ads={},id=0,mem={};
 /* opened by itself on the web: remember progress in this browser */
 const KEY='kimoplay-holdtight';if(!inApp)try{mem=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
 const keep=()=>{if(!inApp)try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}};
 const go=()=>{if(begin&&info){const f=begin;begin=null;document.documentElement.style.setProperty('--safe-top',info.safe.top+'px');document.documentElement.style.setProperty('--safe-bottom',info.safe.bottom+'px');f(info);requestAnimationFrame(()=>requestAnimationFrame(()=>send('ready')))}};
 addEventListener('message',e=>{const m=e.data;if(e.source!==parent||!m||m.kimo!==1)return;
  if(m.k=='init'){info=m.info;go()}
  if(m.k=='sound'&&api.onSound)api.onSound(m.on);
  if(m.k=='pause'&&api.onPause)api.onPause();
  if(m.k=='resume'&&api.onResume)api.onResume();
  if(m.k=='ad'&&ads[m.id]){ads[m.id](m.ok);delete ads[m.id]}});
 const api={inApp,start(f){begin=f;if(!inApp)info={level:null,stars:mem.stars||[],save:mem.save||{},sound:mem.sound!==false,safe:{top:0,bottom:0}};go();send('hello')},
  win(level,stars){mem.stars=mem.stars||[];mem.stars[level]=Math.max(stars,mem.stars[level]||0);keep();send('win',{level,stars})},save(data){mem.save=data;keep();send('save',{data})},setSound(on){mem.sound=on;keep();send('sound',{on})},buzz:ms=>send('buzz',{ms}),
  ad(f){if(!inApp)return f(true);ads[++id]=f;send('ad',{id})},home:()=>send('home')};
 return api})();
