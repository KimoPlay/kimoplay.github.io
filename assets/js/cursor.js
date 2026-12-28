/* A cute pointer for every page: a little jelly bean with eyes. It stretches as it moves, looks where it goes,
   grows and smiles over anything you can click, and squishes with a pop of stars on a click. Mouse only, never on touch. */
(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.documentElement.classList.add('kcur');
const st=document.createElement('style');st.textContent='.kcur,.kcur *{cursor:none!important}.kbean{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:90}';document.head.appendChild(st);
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','kbean');svg.setAttribute('aria-hidden','true');document.body.appendChild(svg);
const size=()=>svg.setAttribute('viewBox',`0 0 ${innerWidth} ${innerHeight}`);size();addEventListener('resize',size);
const COL=['#f34b21','#1843d6','#ffaf18','#74e1bd'];
let px=-99,py=-99,x=-99,y=-99,vx=0,vy=0,vis=0,hot=0,g=1,gv=0,sq=0,sqv=0,pops=[],ci=0,blink=0;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;px=e.clientX;py=e.clientY;vis=1;hot=!!(e.target.closest&&e.target.closest('a,button,[data-stk],.st,.t,.card,label,input,select,[role=button]'))},{passive:true});
document.addEventListener('mouseleave',()=>vis=0);
addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;sqv-=.5;const c=COL[ci++%4];for(let k=0;k<5;k++)pops.push({x:px,y:py,a:k/5*Math.PI*2+Math.random()*.4,t:performance.now()/1000,c})});
let last=0;
(function f(ts){const t=ts/1000,dt=Math.min(.05,t-last||.016);last=t;
 const nx=x+(px-x)*Math.min(1,dt*30),ny=y+(py-y)*Math.min(1,dt*30);vx=nx-x;vy=ny-y;x=nx;y=ny;
 gv=(gv+((hot?1.7:1)-g)*.2)*.7;g+=gv;sqv=(sqv+(0-sq)*.25)*.72;sq+=sqv;
 if(!vis){svg.innerHTML='';requestAnimationFrame(f);return}
 const sp=Math.min(1,Math.hypot(vx,vy)/30),ang=Math.atan2(vy,vx)*180/Math.PI,r=9*g;
 const sx=(1+sp*.45-sq*.2),sy=(1-sp*.3+sq*.25);
 const lx=Math.max(-1,Math.min(1,vx/6))*2.2,ly=Math.max(-1,Math.min(1,vy/6))*1.8;
 blink=((t%3.4)<.1)?1:0;
 const eye=dx=>blink?`<path d="M${dx-2} ${-1}h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`:`<ellipse cx="${dx}" cy="-1" rx="1.5" ry="2" fill="#fff"/>`;
 const mouth=hot?`<path d="M-3 2.5Q0 5.5 3 2.5" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`:'';
 let o='';
 pops=pops.filter(p=>t-p.t<.45);pops.forEach(p=>{const u=(t-p.t)/.45,d=10+u*26;const qx=p.x+Math.cos(p.a)*d,qy=p.y+Math.sin(p.a)*d,s=(1-u)*5;o+=`<path transform="translate(${qx.toFixed(1)} ${qy.toFixed(1)}) rotate(${(u*180).toFixed(0)}) scale(${(s/5).toFixed(2)})" d="M0 -5Q.6 -.6 5 0Q.6 .6 0 5Q-.6 .6 -5 0Q-.6 -.6 0 -5Z" fill="${p.c}"/>`});
 o+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="rotate(${ang.toFixed(1)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) rotate(${(-ang).toFixed(1)})"><circle r="${(r+2).toFixed(1)}" fill="#fff"/><circle r="${r.toFixed(1)}" fill="#191932"/><g transform="translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(${(g*.95).toFixed(2)})">${eye(-3)}${eye(3)}${mouth}</g></g></g>`;
 svg.innerHTML=o;requestAnimationFrame(f)})(0);
})();
