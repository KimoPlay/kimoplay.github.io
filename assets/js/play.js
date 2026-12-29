/* Games pages: the two tabs, the store buttons, and the Hana / Kiko pointer.
   Store links: fill in KS.ios and KS.android when the KimoPlay app is live; until then a click shows a Coming soon bubble. */
(function(){
const KS=window.KS={ios:'',android:''};
const apple='<svg viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.2 1-4 2.5-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-4zM14 5.3c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
const play='<svg viewBox="0 0 24 24"><path d="M4 2.6v18.8c0 .5.5.8.9.6L21 12.6c.5-.3.5-1 0-1.2L4.9 2c-.4-.2-.9.1-.9.6z"/></svg>';
/* store buttons: App Store and Google Play, same pill style as the rest of the site */
window.storeButtons=(ios=KS.ios,android=KS.android)=>`<div class="stores"><a class="store" ${ios?`href="${ios}" rel="noopener"`:'role="button" tabindex="0"'} data-store="ios">${apple}<span><small>Download on the</small>App Store</span></a><a class="store" ${android?`href="${android}" rel="noopener"`:'role="button" tabindex="0"'} data-store="android">${play}<span><small>Get it on</small>Google Play</span></a></div>`;
/* a store button with no link yet: Hana or Kiko pops up out of it with "Coming soon!" (CC 12-29). Taking turns, gone after 2.4 s. */
let soonWho=0,soonEl=null,soonT=0;
const soon=btn=>{if(soonEl)soonEl.remove();clearTimeout(soonT);const r=btn.getBoundingClientRect(),w=soonWho;soonWho=1-soonWho;
 const el=document.createElement('div');el.className='soon';el.setAttribute('role','status');
 el.innerHTML=`<svg viewBox="-110 -130 220 175" aria-hidden="true">${window.KB?KB.ch(w,{x:0,y:-10,s:.9,pose:0,mood:1,foot:1}):''}</svg><b>Coming soon!</b><span>Almost ready. Check back soon!</span>`;
 document.body.appendChild(el);const bw=el.offsetWidth,bh=el.offsetHeight;
 el.style.left=Math.max(16,Math.min(innerWidth-bw-16,r.left+r.width/2-bw/2))+'px';el.style.top=(r.top+scrollY-bh-12)+'px';
 requestAnimationFrame(()=>el.classList.add('on'));soonEl=el;soonT=setTimeout(()=>{el.classList.remove('on');setTimeout(()=>el.remove(),400)},2400)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('a.store');if(b&&!b.getAttribute('href')){e.preventDefault();soon(b)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('a.store:not([href])')){e.preventDefault();soon(e.target)}});
/* tabs under the menu: KimoPlay app | Big games */
window.gameTabs=on=>`<nav class="tabs" aria-label="Games">${[['app','KimoPlay app','/games/'],['big','Big games','/games/big/']].map(t=>`<a href="${t[2]}" class="${t[0]===on?'on':''}">${t[1]}</a>`).join('')}</nav>`;

/* the pointer: Hana or Kiko follows the mouse, they take turns after every click.
   Over a game the one on duty smiles; a click makes it jump onto the spot, then the game opens. Mouse only, never on touch. */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const KC=window.KC={tap:(x,y,cb)=>cb()};
if(!fine||!window.KB)return;
document.documentElement.classList.add('kcur');
const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','kcursor');svg.setAttribute('aria-hidden','true');
document.addEventListener('DOMContentLoaded',()=>document.body.appendChild(svg));if(document.body)document.body.appendChild(svg);
const size=()=>svg.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);size();addEventListener('resize',size);
let px=-200,py=-200,cx=-200,cy=-200,who=0,vis=0,over=0,act=null,last=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX;py=e.clientY;vis=1;over=!!(e.target.closest&&e.target.closest('a,button,.t,[data-b],.card'))},{passive:true});
document.addEventListener('pointerleave',()=>vis=0);document.addEventListener('mouseleave',()=>vis=0);
const swap=()=>{who=1-who};
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;if(!act)act={t:performance.now()/1000,big:0,x:px,y:py};});
addEventListener('pointerup',()=>{if(act&&!act.big){const a=act;setTimeout(()=>{if(act===a){act=null;swap()}},380)}});
/* a game tile asks: jump there first, then open */
KC.tap=(x,y,cb)=>{act={t:performance.now()/1000,big:1,x,y};setTimeout(()=>{act=null;swap();cb()},460)};
(function f(ts){const t=ts/1000,dt=Math.min(.05,t-last||.016);last=t;
 cx+=(px-cx)*Math.min(1,dt*22);cy+=(py-cy)*Math.min(1,dt*22);
 if(!vis){svg.innerHTML='';requestAnimationFrame(f);return}
 const s=.42,vx=px-cx;let x=cx+26,y=cy+64,lift=0,r=Math.max(-14,Math.min(14,vx*.6)),pose=0,mood=over?1:0,sx=1,sy=1;
 if(act){const u=Math.min(1,(t-act.t)/(act.big?.46:.38));
  if(act.big){/* hop from beside the pointer onto the spot */x=act.x+26*(1-u);y=act.y+64-20*u;lift=Math.sin(u*Math.PI)*46;pose=2;mood=1;r=-u*10}
  else{lift=Math.sin(u*Math.PI)*16;pose=u<.5?2:0;mood=3;sy=1+Math.sin(u*Math.PI)*.08;sx=2-sy}}
 svg.innerHTML=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="#191932" stroke="#fff" stroke-width="2"/>`+KP.ch(svg,{l:who,x,y,s,r,lift,pose,mood,sx,sy,ph:who*1.3},t);
 requestAnimationFrame(f)})(0);
})();
