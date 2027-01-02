/* Direction D helpers: scroll velocity, springs, wobbly blob paths, shared nav + footer. */
(function(){
let lastY=scrollY,vel=0;
const J={vel:()=>vel};
(function tick(){const y=scrollY;vel=vel*.8+(y-lastY)*.2;lastY=y;requestAnimationFrame(tick)})();
/* spring: x towards target with stiffness k, damping d */
J.spring=(k=.12,d=.78)=>({x:0,v:0,t:0,step(){this.v=(this.v+(this.t-this.x)*k)*d;this.x+=this.v;return this.x}});
/* blob path around a circle of n points, radii r[i] */
J.blob=(cx,cy,R,off)=>{const n=off.length,pt=i=>{const a=i/n*Math.PI*2-Math.PI/2,r=R+off[i%n];return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]};let d='';for(let i=0;i<n;i++){const p0=pt(i-1+n),p1=pt(i),p2=pt(i+1),p3=pt(i+2);if(!i)d='M'+p1[0].toFixed(1)+' '+p1[1].toFixed(1);const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=`C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d+'Z'};
/* rounded-rect blob: corners + edge midpoints wobble */
J.nav=function(){const here=document.body.dataset.page;
 document.body.insertAdjacentHTML('afterbegin',`<nav class="dnav"><a href="/" class="dlogo"><img src="/assets/img/lockup.svg" alt="KimoPlay"><span class="tm" aria-label="trademark">™</span></a><button class="dmenu" id="dm"><svg viewBox="-60 -60 120 120"><path id="dmp"/></svg><span>Menu</span></button></nav>
 <div class="dsheet" id="ds"><button class="dclose" id="dc">Close</button>${[['index','Home','/'],['games','Games','/games/'],['shop','Shop','/shop/'],['stickers','Stickers','/stickers/'],['hi','Say hi','/say-hi/']].map(a=>`<a href="${a[2]}" class="${a[0]===here?'on':''}${/[gjpqy]/.test(a[1])?' dsc':''}">${[...a[1]].map((c,i)=>`<span style="--i:${i}">${c===' '?'&nbsp;':c}</span>`).join('')}</a>`).join('')}</div>`);
 const ds=document.getElementById('ds');document.getElementById('dm').onclick=()=>ds.classList.add('open');document.getElementById('dc').onclick=()=>ds.classList.remove('open');
 const off=Array(10).fill(0).map(()=>J.spring(.08,.86)),bt=document.getElementById('dm');let poke=0;bt.addEventListener('pointerenter',()=>poke=1);
 (function f(ts){const t=ts/1000,v=J.vel();off.forEach((s,i)=>{s.t=Math.sin(t*2+i*1.7)*2.5+(poke?(i%2?9:-6):0)+Math.max(-10,Math.min(10,v*.4))*Math.sin(i);s.step()});poke=0;document.getElementById('dmp').setAttribute('d',J.blob(0,0,46,off.map(s=>s.x)));requestAnimationFrame(f)})(0);
 document.body.insertAdjacentHTML('beforeend',`<footer class="dfoot"><span>&copy; ${new Date().getFullYear()} KimoPlay Inc.</span><span class="soc"><a href="https://www.youtube.com/@kimoplay_world" rel="noopener">YouTube</a><a href="https://www.tiktok.com/@kimoplay_world" rel="noopener">TikTok</a></span><span>Small games. Big smiles.</span></footer>`);
};
/* words that wobble with scroll speed */
J.wobble=function(sel){const els=[...document.querySelectorAll(sel)];els.forEach(el=>{el.innerHTML=el.textContent.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')});
 const ws=[...document.querySelectorAll(sel+' .w')].map((e,i)=>({e,s:J.spring(.1,.8),i}));
 (function f(){const v=J.vel();ws.forEach(o=>{o.s.t=Math.max(-14,Math.min(14,v*.5));const x=o.s.step();o.e.style.transform=`skewY(${(x*.6*((o.i%3)-1)).toFixed(2)}deg) scaleY(${(1+Math.abs(x)*.012).toFixed(3)})`});requestAnimationFrame(f)})();
};
window.J=J;
})();
