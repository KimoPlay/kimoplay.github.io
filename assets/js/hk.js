/* Hana & Kiko home section: four interactive versions (A cards, B fling, C seesaw, D moods).
   Characters come only from KB.ch via KP.ch (idle bob, blink, eyes follow the pointer). */
(function(){
const PI=Math.PI,S=Math.sin,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const JUMP=2,REST=3,RUN=1,WAVE=0;
const star=(x,y,s,f,r=0)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${(s/50).toFixed(3)})"><path d="M0 -50Q5 -4 45 0Q5 4 0 50Q-4 4 -45 0Q-4 -4 0 -50Z" fill="${f}"/></g>`;
const zed=(x,y,t)=>[0,1,2].map(i=>{const u=(t*.5+i/3)%1;return `<text x="${(x+u*30+i*4).toFixed(1)}" y="${(y-u*60).toFixed(1)}" font-family="Fredoka" font-weight="700" font-size="${(16+u*14).toFixed(1)}" fill="#191932" opacity="${(1-u).toFixed(2)}">z</text>`}).join('');
const burst=(x,y,u,cols=['#ffaf18','#fff','#1843d6'])=>u<=0||u>=1?'':[...Array(8)].map((_,i)=>{const a=i/8*PI*2,d=20+u*70;return star(x+Math.cos(a)*d,y+S(a)*d,14*(1-u),cols[i%3],u*200)}).join('');

/* one-shot actions: u goes 0..1 over d seconds; t = clock */
const ACT={
 jump:{d:.9,f:u=>{const h=4*u*(1-u),q=u<.1?1-u/.1:u>.9?(u-.9)/.1:0;return{lift:h*150,pose:h>.2?JUMP:REST,mood:1,sy:1-q*.15+h*.06,sx:1+q*.12-h*.04}}},
 spin:{d:1.1,f:u=>{const h=4*u*(1-u);return{lift:h*170,r:360*eio(u),pose:JUMP,mood:1}}},
 wave:{d:1.4,f:(u,t)=>({pose:WAVE,mood:1,r:S(t*9)*5})},
 laugh:{d:1.2,f:(u,t)=>({dx:S(t*55)*3,mood:1,pose:REST,r:-6,sy:1+S(t*40)*.02})},
 oh:{d:1,f:u=>({mood:2,sy:1+.16*S(u*PI),sx:1-.08*S(u*PI),pose:JUMP})},
 dance:{d:1.6,f:u=>{const b=Math.floor(u*8)%4;return{pose:b%2?RUN:JUMP,flip:b>=2,r:[-9,0,9,0][b],lift:Math.abs(S(u*8*PI))*14,mood:b%2?3:1}}},
 wink:{d:.9,f:()=>({mood:3,pose:WAVE})},
 nap:{d:2.6,f:(u,t)=>({mood:4,pose:REST,sy:1+S(t*2.6)*.03,noblink:1,nolook:1,zz:1})}
};
/* a character with an action queue */
function Actor(l,x,y,s){return{l,x,y,s,a:null,a0:0,ph:l*1.3,
 play(name,t){this.a=name;this.a0=t},
 st(t){if(!this.a)return{};const A=ACT[this.a],u=(t-this.a0)/A.d;if(u>=1){this.a=null;return{}}return A.f(u,t)},
 draw(svg,t,extra={}){const o=Object.assign(this.st(t),extra);const c={l:this.l,x:this.x+(o.dx||0),y:this.y,s:this.s,ph:this.ph,pose:o.pose??WAVE,mood:o.mood??0,r:o.r||0,sx:o.sx||1,sy:o.sy||1,lift:o.lift||0,flip:o.flip,noblink:o.noblink,nolook:o.nolook};
  return CH(svg,c,t)+(o.zz?zed(this.x+40*this.s,this.y-120*this.s,t):'')}};
}
/* rotate about the body centre, not the soles, so spins stay in place */
const CH=(svg,c,t)=>{const r=(c.r||0)*PI/180;if(r){const h=78*(c.s||1);c=Object.assign({},c,{x:c.x+h*S(r)*-1,lift:(c.lift||0)+h*(1-Math.cos(r))})}return KP.ch(svg,c,t)};
const loop=f=>{const g=ts=>{f(ts/1000);requestAnimationFrame(g)};requestAnimationFrame(g)};

const H={};
/* A: two cards, tap a character and it does the next trick */
H.A=function(root){
 root.querySelectorAll('svg[data-l]').forEach(svg=>{
  const l=+svg.dataset.l,a=Actor(l,0,0,1.5),seq=l?['spin','laugh','dance','wink','oh','jump']:['jump','wave','dance','oh','spin','laugh'];let k=0,T=0;
  svg.closest('.card').addEventListener('pointerdown',()=>{a.play(seq[k++%seq.length],T)});
  loop(t=>{T=t;svg.innerHTML=`<ellipse cx="0" cy="4" rx="${(70-(a.a?10:0)).toFixed(0)}" ry="10" fill="rgba(25,25,50,.12)"/>`+a.draw(svg,t)});
 });
};
/* B: drag and fling them around; they bump and high-five */
H.B=function(root){
 const svg=root.querySelector('svg'),hint=root.querySelector('.hkh');let W,Hh,FL;
 const size=()=>{const n=innerWidth<800;W=n?400:1000;Hh=n?480:440;FL=Hh-24;svg.setAttribute('viewBox',`0 0 ${W} ${Hh}`)};size();
 const s=innerWidth<800?1.15:1.3,R=58*s;
 const B=[{l:0,x:W*.3,y:FL,vx:0,vy:0,r:0,held:0,hop:1.2,happy:0},{l:1,x:W*.7,y:FL,vx:0,vy:0,r:0,held:0,hop:2.3,happy:0}];
 let drag=null,last=null,fx=[];
 const pt=e=>KP.local(svg,e.clientX,e.clientY);
 svg.addEventListener('pointerdown',e=>{const p=pt(e);let best=null,bd=1e9;B.forEach(b=>{const d=Math.hypot(p.x-b.x,p.y-(b.y-80*s));if(d<bd){bd=d;best=b}});
  if(bd<110*s){drag=best;best.held=1;best.ox=best.x-p.x;best.oy=best.y-p.y;last={x:p.x,y:p.y,t:performance.now()};svg.setPointerCapture(e.pointerId);e.preventDefault();hint&&(hint.style.opacity=0)}});
 svg.addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e),now=performance.now(),dt=Math.max(8,now-last.t);
  drag.vx=(p.x-last.x)/dt*16;drag.vy=(p.y-last.y)/dt*16;drag.x=p.x+drag.ox;drag.y=Math.min(FL,p.y+drag.oy);last={x:p.x,y:p.y,t:now}});
 const up=()=>{if(drag){drag.held=0;drag.vx=cl(drag.vx,-40,40);drag.vy=cl(drag.vy,-40,40);drag=null}};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
 let pt0=0;
 loop(t=>{const dt=Math.min(.05,t-pt0||.016);pt0=t;
  B.forEach(b=>{if(b.held){b.r=lerp(b.r,cl(b.vx*2,-30,30),.2);return}
   const air=b.y<FL-.5||b.vy<0;
   if(!air){b.hop-=dt;if(b.hop<0){b.vy=-14-Math.random()*6;b.vx=(Math.random()-.5)*6;b.hop=2+Math.random()*2.5}}
   b.vy+=1.1;b.x+=b.vx;b.y+=b.vy;b.vx*=air?.995:.86;
   if(b.y>=FL){if(b.vy>6){b.sq=cl(b.vy/40,0,.3);b.vy=-b.vy*.45}else{b.vy=0}b.y=FL}
   if(b.x<R){b.x=R;b.vx=-b.vx*.7}if(b.x>W-R){b.x=W-R;b.vx=-b.vx*.7}
   if(b.y<80*s+R*.2){b.y=80*s+R*.2;b.vy=Math.abs(b.vy)*.5}
   b.r=lerp(b.r,air?cl(b.vx*1.5,-25,25):0,.15);b.sq=(b.sq||0)*.85});
  const [a,c]=B,dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||1;
  if(d<2*R){const nx=dx/d,ny=dy/d,o=(2*R-d)/2;if(!a.held){a.x-=nx*o;a.y=Math.min(FL,a.y-ny*o)}if(!c.held){c.x+=nx*o;c.y=Math.min(FL,c.y+ny*o)}
   const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){if(!a.held){a.vx+=rv*nx*.9;a.vy+=rv*ny*.9}if(!c.held){c.vx-=rv*nx*.9;c.vy-=rv*ny*.9}
    if(Math.abs(rv)>6){a.happy=c.happy=t;fx.push({x:(a.x+c.x)/2,y:(a.y+c.y)/2-90*s,t})}}}
  fx=fx.filter(f=>t-f.t<.8);
  let o=`<rect x="0" y="${FL}" width="${W}" height="${Hh-FL}" fill="rgba(25,25,50,.08)"/>`;
  B.forEach(b=>{const h=FL-b.y;o+=`<ellipse cx="${b.x.toFixed(1)}" cy="${FL+4}" rx="${(60*s*Math.max(.35,1-h/400)).toFixed(1)}" ry="${(9*s).toFixed(1)}" fill="rgba(25,25,50,.12)"/>`});
  B.forEach(b=>{const air=b.y<FL-.5,hap=t-b.happy<1,sq=b.sq||0;
   o+=CH(svg,{l:b.l,x:b.x,y:b.y,s,ph:b.l*1.3,r:b.r,pose:b.held?JUMP:air?JUMP:hap?WAVE:REST,mood:b.held?2:hap?1:air?1:0,sx:1+sq*.6,sy:1-sq,still:air||b.held},t)});
  fx.forEach(f=>o+=burst(f.x,f.y,(t-f.t)/.8));
  svg.innerHTML=o});
 addEventListener('resize',()=>{size();B.forEach(b=>{b.x=cl(b.x,R,W-R);b.y=Math.min(b.y,FL)})});
};
/* C: seesaw, tap and the one up high jumps down and launches the other */
H.C=function(root){
 const svg=root.querySelector('svg'),cnt=root.querySelector('.cnt');let n=0;
 const L=250,sc=1.1;let ang=-14,tang=-14,hi=1,phase='rest',p0=0;
 /* end positions: side -1 = Hana (left), +1 = Kiko (right). ang>0 = right end down */
 const end=(side,a)=>{const r=a*PI/180;return{x:side*L*Math.cos(r),y:side*L*S(r)}};
 const C=[{l:0,side:-1,air:0,y:0,x:0,vy:0,r:0},{l:1,side:1,air:0,y:0,x:0,vy:0,r:0}];
 const tap=()=>{if(phase!=='rest')return;phase='drop';p0=T;const c=C[hi];c.air=1;c.vy=-16;c.spin=0;root.querySelector('.hkh')&&(root.querySelector('.hkh').style.opacity=0)};
 svg.addEventListener('pointerdown',tap);
 let T=0;
 loop(t=>{T=t;ang=lerp(ang,tang,.25);
  C.forEach(c=>{const e=end(c.side,ang);if(!c.air){c.x=e.x;c.y=e.y-14;c.r=lerp(c.r,0,.2)}else{c.vy+=1.2;c.y+=c.vy;c.x=lerp(c.x,e.x,.1);c.r+=c.spin||0;
    const ey=e.y-14;if(c.vy>0&&c.y>=ey){c.y=ey;c.air=0;c.r=0;
     if(phase==='drop'){/* landed hard: plank flips, the other one flies */tang=C[hi].side*14;const o=C[1-hi];o.air=1;o.vy=-29;o.spin=o.side*-360/((2*29)/1.2);phase='fly';n++;cnt&&(cnt.textContent=n);o.flyT=t}
     else if(phase==='fly'){phase='rest';hi=1-hi;tang=-C[hi].side*14}}}});
  let o='';
  o+=`<path d="M-46 64L0 0L46 64Z" fill="#191932"/><rect x="-70" y="60" width="140" height="14" rx="7" fill="#191932"/>`;
  o+=`<g transform="rotate(${ang.toFixed(2)})"><rect x="${-L-40}" y="-10" width="${2*L+80}" height="20" rx="10" fill="#fff6e4"/><rect x="${-L-40}" y="-10" width="${2*L+80}" height="20" rx="10" fill="none" stroke="#191932" stroke-width="5"/></g>`;
  C.forEach(c=>{const fly=c.air&&phase==='fly'&&C[1-hi]===c;o+=CH(svg,{l:c.l,x:c.x,y:c.y,s:sc,ph:c.l*1.3,r:c.r,pose:c.air?JUMP:REST,mood:c.air?1:(phase==='rest'&&C[hi]===c?0:1),still:c.air,flip:c.side>0},t)});
  C.forEach(c=>{if(c.flyT&&t-c.flyT<.7)o+=burst(c.x,end(c.side,ang).y-20,(t-c.flyT)/.7)});
  svg.innerHTML=o});
};
/* D: mood buttons, both act it out together */
H.D=function(root){
 const svg=root.querySelector('svg');const s=innerWidth<800?1.25:1.4;
 const A=[Actor(0,-130,0,s),Actor(1,130,0,s)];let five=null,T=0;
 root.querySelectorAll('[data-m]').forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.m;root.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('on',x===b));
  if(m==='five'){five=T;return}five=null;
  const map={hi:['wave','wave'],dance:['dance','dance'],nap:['nap','nap'],wow:['oh','oh'],laugh:['laugh','laugh'],flip:['spin','spin']}[m];
  A[0].play(map[0],T);A[1].play(map[1],T+.12)}));
 loop(t=>{T=t;let o='';
  let ex=[{},{}];
  if(five!==null){const u=(t-five)/1.6;if(u>=1){five=null}else{const m=S(cl(u/.45)*PI/2),h=Math.max(0,4*((u-.3)/.4)*(1-(u-.3)/.4)),back=cl((u-.75)/.25);
    ex=[{dx:(48*m)*(1-back),lift:h*60,pose:u>.3&&u<.7?WAVE:RUN,mood:1,flip:false},{dx:(-48*m)*(1-back),lift:h*60,pose:u>.3&&u<.7?WAVE:RUN,mood:1,flip:true}];
    if(u>.45&&u<.75)o+=burst(0,-150*s-h*60,(u-.45)/.3)}}
  A.forEach((a,i)=>{o+=`<ellipse cx="${a.x+(ex[i].dx||0)}" cy="4" rx="${60*s}" ry="${9*s}" fill="rgba(25,25,50,.12)"/>`});
  A.forEach((a,i)=>{const e=ex[i];o+=a.draw(svg,t,five!==null?e:{})});
  svg.innerHTML=o});
};
window.HK=H;
})();
