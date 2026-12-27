/* Shared helpers for the three direction demos. Characters come only from KB.ch (brand.js), so new art drops in by replacing brand.js. */
(function(){
const KB=window.KB;
const P={x:-1e4,y:-1e4};
addEventListener('pointermove',e=>{P.x=e.clientX;P.y=e.clientY},{passive:true});
function local(svg,x,y){const m=svg.getScreenCTM();if(!m)return{x:0,y:0};const p=new DOMPoint(x,y).matrixTransform(m.inverse());return{x:p.x,y:p.y}}
/* one character, with idle life: bob, blink, eyes follow the pointer */
function ch(svg,c,t){
  const s=c.s||1,loc=local(svg,P.x,P.y),dx=loc.x-c.x,dy=loc.y-(c.y-90*s),l=Math.hypot(dx,dy)||1;
  const idle=c.still?0:Math.sin(t*2.2+(c.ph||0))*3*s;
  const blink=((t+(c.ph||0))%3.8)<.12?1:0;
  return KB.ch(c.l,{x:c.x,y:c.y-idle-(c.lift||0),s,r:c.r||0,sx:c.sx||1,sy:c.sy||1,pose:c.pose||0,mood:c.mood||0,dir:c.flip?-1:1,foot:1,halo:c.halo?1:0,blink:c.noblink?0:blink,lx:c.nolook?0:dx/l*4,ly:c.nolook?0:dy/l*3});
}
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>cl((p-a)/(b-a));
const eo=t=>1-Math.pow(1-t,3),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function progress(el){const r=el.getBoundingClientRect(),tot=el.offsetHeight-innerHeight;return cl(-r.top/(tot||1))}
function stickers(){
  document.querySelectorAll('[data-stk]').forEach(el=>{const s=KB.STK[+el.dataset.stk];el.style.background=s.c;el.innerHTML='<svg viewBox="-110 -112 220 220" role="img" aria-label="'+s.n+'"></svg>';el._s=s});
  const all=[...document.querySelectorAll('[data-stk]')];
  const fr=ts=>{const t=ts/1000;all.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.firstChild.innerHTML=el._s.f(t%el._s.d)});requestAnimationFrame(fr)};
  requestAnimationFrame(fr);
}
function clock(el){const f=()=>{el.textContent='Toronto '+new Date().toLocaleTimeString('en-CA',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Toronto'})};f();setInterval(f,20000)}
window.KP={ch,local,cl,lerp,seg,eo,eio,progress,stickers,clock,P};
})();
