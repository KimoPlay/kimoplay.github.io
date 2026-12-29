/* Home "Who we are": a group chat. Tap a question, Hana or Kiko types the answer. CC picked this (idea C) on 12-29. */
(function(){
const loop=f=>{const g=ts=>{f(ts/1000);requestAnimationFrame(g)};requestAnimationFrame(g)};
const W={};
/* C: group chat. Tap a question, Hana or Kiko types the answer. */
W.C=function(root){
 const Q=[['Who are you?',[[0,'We are KimoPlay!'],[1,'A tiny game studio. Very tiny.']]],
  ['Who are Hana and Kiko?',[[0,'I am Hana, the loud flower.'],[1,'I am Kiko, the lucky lemon.']]],
  ['What do you make?',[[1,'Small games you learn in one tap.'],[0,'And we star in every single one!']]],
  ['Why so small?',[[0,'So you can play one while the kettle boils.'],[1,'Then one more. Then one more.']]],
  ['Are you always this happy?',[[1,'Mostly. Snacks help.'],[0,'And naps. Naps help a lot.']]],
  ['Can I send you an idea?',[[1,'Yes please! We read every one.'],[0,'Pick a sticker and tell us: <a href="/say-hi/" style="text-decoration:underline">Say hi</a>']]]];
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

window.WHO=W;
})();
