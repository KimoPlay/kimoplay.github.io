/* "Who we are" ideas for the home page: A fridge, B a day in the studio, C group chat, D the recipe. */
(function(){
const PI=Math.PI,S=Math.sin,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const loop=f=>{const g=ts=>{f(ts/1000);requestAnimationFrame(g)};requestAnimationFrame(g)};
const stk=(i,t)=>{const s=KB.STK[i];return s.f(t%s.d)};
const W={};

/* A: the studio fridge. Notes and two magnets you can drag around; they swing a little as you move them. */
W.A=function(root){
 const door=root.querySelector('.door'),items=[...door.querySelectorAll('.mg')];
 const MOB=door.clientWidth<600,MP=[[4,3],[50,6],[6,25],[50,29],[4,48],[50,52],[10,76],[54,77]];items.forEach((el,i)=>{const o={el,x:MOB?MP[i][0]:+el.dataset.x,y:MOB?MP[i][1]:+el.dataset.y,r:+el.dataset.r,vr:0,drag:0,lx:0};el._o=o;
  el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);const b=door.getBoundingClientRect();o.drag=1;o.ox=e.clientX-b.left-o.x*b.width/100;o.oy=e.clientY-b.top-o.y*b.height/100;o.lx=e.clientX;el.style.zIndex=++W.z;el.classList.add('up')});
  el.addEventListener('pointermove',e=>{if(!o.drag)return;const b=door.getBoundingClientRect();o.x=cl((e.clientX-b.left-o.ox)/b.width*100,0,88);o.y=cl((e.clientY-b.top-o.oy)/b.height*100,0,90);o.vr+=(e.clientX-o.lx)*.25;o.lx=e.clientX});
  const up=()=>{o.drag=0;el.classList.remove('up')};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});
 W.z=10;const svgs=[...door.querySelectorAll('svg[data-l]')];
 loop(t=>{const bw=door.clientWidth,bh=door.clientHeight;items.forEach(el=>{const o=el._o;o.x=Math.min(o.x,100-el.offsetWidth/bw*100-2);o.y=Math.min(o.y,100-el.offsetHeight/bh*100-2);o.vr=(o.vr+(0-o.vr)*.08)*.9;el.style.left=o.x+'%';el.style.top=o.y+'%';el.style.transform=`rotate(${(o.r+o.vr).toFixed(2)}deg) scale(${o.drag?1.06:1})`});
  svgs.forEach(s=>s.innerHTML=KP.ch(s,{l:+s.dataset.l,x:0,y:0,s:1,pose:+s.dataset.l?0:2,mood:1,ph:+s.dataset.l},t))});
};

/* B: a day in the studio. The clock runs by itself; tap an hour to jump there. */
W.B=function(root){
 const D=[[9,22,'Coffee first. Then ideas.'],[10,21,'A new game idea. Hmm.'],[12,8,'First playtest. Oops, too hard.'],[14,19,'Fix it. Try again.'],[16,9,'Ta-da! It works.'],[18,5,'Level done. Dance break.'],[22,3,'Nap approved.']];
 const face=root.querySelector('#bf'),sv=root.querySelector('#bs'),cap=root.querySelector('#bc'),hr=root.querySelector('#bh'),chips=root.querySelector('#bt');
 chips.innerHTML=D.map((d,i)=>`<button data-i="${i}">${d[0]}:00</button>`).join('');
 let k=0,k0=0,auto=1,ang=D[0][0]*30,ta=ang;
 const go=i=>{k=i;k0=performance.now()/1000;ta=D[i][0]*30;while(ta<ang-180)ta+=360;cap.textContent=D[i][2];sv.parentElement.style.background=KB.STK[D[i][1]].c;chips.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===i))};
 chips.addEventListener('click',e=>{const b=e.target.closest('button');if(b){auto=0;go(+b.dataset.i)}});go(0);
 loop(t=>{if(auto&&t-k0>3.2)go((k+1)%D.length);ang+=(ta-ang)*.08;
  hr.setAttribute('transform',`rotate(${ang.toFixed(1)})`);sv.innerHTML=stk(D[k][1],t)});
};

/* C: group chat. Tap a question, Hana or Kiko types the answer. */
W.C=function(root){
 const Q=[['Who are you?',[[0,'We are KimoPlay!'],[1,'A tiny game studio. Very tiny.']]],
  ['Who are Hana and Kiko?',[[0,'I am Hana, the loud flower.'],[1,'I am Kiko, the lucky lemon.']]],
  ['What do you make?',[[1,'Small games you learn in one tap.'],[0,'And we star in every single one!']]],
  ['Why so small?',[[0,'So you can play one while the kettle boils.'],[1,'Then one more. Then one more.']]],
  ['Are you always this happy?',[[1,'Mostly. Snacks help.'],[0,'And naps. Naps help a lot.']]]];
 const log=root.querySelector('#cl'),qs=root.querySelector('#cq');let busy=0;
 const av=l=>`<svg class="av" viewBox="-70 -150 140 150" data-l="${l}"></svg>`;
 const add=(l,txt,me)=>{const d=document.createElement('div');d.className='msg '+(me?'me':'l'+l);d.innerHTML=me?`<p>${txt}</p>`:`${av(l)}<p><b>${l?'Kiko':'Hana'}</b>${txt}</p>`;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
 const render=()=>{qs.innerHTML=Q.map((q,i)=>q.used?'':`<button data-i="${i}">${q[0]}</button>`).join('')||'<button data-r="1">Start again</button>'};
 qs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||busy)return;if(b.dataset.r){log.innerHTML='';Q.forEach(q=>q.used=0);render();return}
  const q=Q[+b.dataset.i];q.used=1;render();add(0,q[0],1);busy=1;let d=400;
  q[1].forEach(([l,txt],j)=>{setTimeout(()=>{const m=add(l,'<span class="dots"><i></i><i></i><i></i></span>');setTimeout(()=>{m.querySelector('p').innerHTML=`<b>${l?'Kiko':'Hana'}</b>${txt}`;log.scrollTop=log.scrollHeight;if(j===q[1].length-1)busy=0},900)},d);d+=1500})});
 render();add(0,'Hi! Ask us anything.');
 loop(t=>root.querySelectorAll('svg.av').forEach(s=>{if(!s._d){s._d=1}s.innerHTML=KP.ch(s,{l:+s.dataset.l,x:0,y:0,s:.8,pose:3,mood:1,ph:+s.dataset.l,nolook:0},t)}));
};

/* D: the recipe. Drop the four things into the bowl and see what comes out. */
W.D=function(root){
 const svg=root.querySelector('#ds'),ch=root.querySelector('#dc'),cap=root.querySelector('#dp');
 const ING=[['Two best friends','#c9c4ff'],['A pinch of silly','#abdeff'],['One tap to learn','#74e1bd'],['A big smile','#fff6e4']];
 ch.innerHTML=ING.map((g,i)=>`<button data-i="${i}" style="background:${g[1]}">${g[0]}</button>`).join('');
 let fly=[],inb=0,done=0,d0=0,wob=0,T=0;
 ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.r){inb=0;done=0;fly=[];ch.querySelectorAll('button').forEach(x=>{x.disabled=false;x.classList.remove('in')});b.remove();cap.textContent='Tap the four things to mix them.';return}
  if(b.disabled||done)return;b.disabled=true;b.classList.add('in');const i=+b.dataset.i;fly.push({i,t:T,c:ING[i][1]})});
 loop(t=>{T=t;let o='';
  fly.forEach(f=>{const u=(t-f.t)/.6;if(u>=1&&!f.d){f.d=1;inb++;wob=1;if(inb===4){done=1;d0=t+.3;cap.textContent='That is KimoPlay.';setTimeout(()=>{const r=document.createElement('button');r.dataset.r=1;r.textContent='Mix again';r.className='again';ch.appendChild(r)},1200)}}
   if(u<1){const x=lerp(-260+f.i*170,0,u),y=lerp(200,-30,u)-S(u*PI)*160;o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u*360).toFixed(0)})"><circle r="22" fill="${f.c}" stroke="#191932" stroke-width="4"/></g>`}});
  wob*=.92;const w=S(t*18)*wob*.08;
  if(done&&t>d0){const u=cl((t-d0)/.6);[0,1].forEach(l=>{o+=KP.ch(svg,{l,x:(l?1:-1)*lerp(0,110,u),y:lerp(60,-40,u)-S(u*PI)*60,s:1.1,pose:u<1?2:0,mood:1,ph:l,still:u<1},t)});
   if(u<1)o+=[...Array(8)].map((_,i)=>{const a=i/8*PI*2,dd=40+u*140;return `<circle cx="${(Math.cos(a)*dd).toFixed(1)}" cy="${(-40+S(a)*dd).toFixed(1)}" r="${(10*(1-u)).toFixed(1)}" fill="${['#ffaf18','#1843d6','#fff'][i%3]}"/>`}).join('')}
  o+=`<g transform="translate(0 70) scale(${(1+w).toFixed(3)} ${(1-w).toFixed(3)})"><path d="M-150 -10Q-150 110 0 110Q150 110 150 -10Z" fill="#fff6e4" stroke="#191932" stroke-width="6"/><ellipse cx="0" cy="-10" rx="150" ry="26" fill="#ffb6ce" stroke="#191932" stroke-width="6"/>`+(inb&&!done?`<ellipse cx="0" cy="-10" rx="${(40+inb*25)}" ry="${(8+inb*4)}" fill="${['#c9c4ff','#abdeff','#74e1bd','#ffaf18'][inb-1]}"/>`:'')+`</g>`;
  svg.innerHTML=o});
};
window.WHO=W;
})();
