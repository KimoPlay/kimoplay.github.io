/* Valentine teaser: small low-quality peeks behind steamy glass. Drag to wipe, it steams up again. No download files here. */
function valTease(host,files){
 const BG=['#fff','var(--sky)','var(--cream)','var(--mint)','var(--lilac)','var(--pink)'],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 host.innerHTML='<div class="vwin" role="img" aria-label="Valentine\'s stickers behind steamy glass. Coming soon."><div class="vgrid">'+files.map((f,i)=>`<div style="background:${BG[(i*5+(i/3|0))%6]}"><img src="${f}" alt="" draggable="false"></div>`).join('')+'</div><canvas></canvas><span class="vsay" aria-live="polite"></span></div>';
 const win=host.firstChild,cv=win.querySelector('canvas'),c=cv.getContext('2d'),say=win.querySelector('.vsay'),cells=[...win.querySelectorAll('.vgrid div')];
 let W=0,H=0,D=1,base,brush,R=70,pts=[],last=-9e9,seen=true,raf=0,dead=false;
 const mk=(w,h)=>{const e=document.createElement('canvas');e.width=Math.max(1,w);e.height=Math.max(1,h);return e};
 const heart=(g,x,y,s)=>{g.beginPath();g.moveTo(x,y+s*.95);g.bezierCurveTo(x-s*1.5,y-s*.05,x-s*.95,y-s*1.15,x,y-s*.42);g.bezierCurveTo(x+s*.95,y-s*1.15,x+s*1.5,y-s*.05,x,y+s*.95);g.closePath()};
 function build(){
  const r=win.getBoundingClientRect();if(!r.width)return;W=win.clientWidth;H=win.clientHeight;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;R=W<700?58:92;
  /* blur by shrinking (canvas filter is missing in Safari) */
  const k=1/(W<700?6:9),s=mk(W*k,H*k),g=s.getContext('2d');g.fillStyle='#d0163a';g.fillRect(0,0,s.width,s.height);g.scale(k,k);g.imageSmoothingQuality='high';
  cells.forEach(e=>{const x=e.offsetLeft,y=e.offsetTop,w=e.offsetWidth,im=e.firstChild;g.fillStyle=getComputedStyle(e).backgroundColor;g.beginPath();g.ellipse(x+w/2,y+w/2,w/2,w/2,0,0,7);g.fill();if(im.naturalWidth)g.drawImage(im,x+w*.1,y+w*.1,w*.8,w*.8)});
  const s2=mk(s.width/1.35,s.height/1.35),g2=s2.getContext('2d');g2.imageSmoothingQuality='high';g2.drawImage(s,0,0,s2.width,s2.height);
  base=mk(cv.width,cv.height);const b=base.getContext('2d');b.imageSmoothingQuality='high';b.drawImage(s2,0,0,base.width,base.height);b.scale(D,D);b.fillStyle='rgba(255,232,238,.4)';b.fillRect(0,0,W,H);
  let q=7;const rnd=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<W*H/2600;i++){const x=rnd()*W,y=rnd()*H,z=1+rnd()*rnd()*4;b.fillStyle='rgba(255,255,255,.55)';b.beginPath();b.ellipse(x,y,z,z*1.25,0,0,7);b.fill()}
  /* words written on the glass with a finger */
  const L=W<700?['Coming','soon']:['Coming soon'],fs=W<700?W*.235:Math.min(168,W*.135);b.font=`700 ${fs}px Fredoka`;b.textAlign='center';b.textBaseline='middle';b.lineJoin='round';
  L.forEach((t,i)=>{const y=H/2+(i-(L.length-1)/2)*fs*.95;b.strokeStyle='rgba(255,255,255,.75)';b.lineWidth=fs*.09;b.strokeText(t,W/2,y);b.fillStyle='#d0163a';b.fillText(t,W/2,y)});
  const m=R*1.6*D;brush=mk(m*2,m*2);const h=brush.getContext('2d');h.lineJoin='round';for(let i=0;i<8;i++){h.globalAlpha=.2;h.lineWidth=(8-i)*R*.045*D;heart(h,m,m,R*D);h.stroke()}h.globalAlpha=1;heart(h,m,m,R*D);h.fill();if(still)draw(performance.now())}
 const punch=(x,y,a,z=1)=>{const w=brush.width*z;c.globalAlpha=a;c.drawImage(brush,x*D-w/2,y*D-w/2,w,w)};
 function draw(t){if(!base)return;c.globalAlpha=1;c.globalCompositeOperation='copy';c.drawImage(base,0,0);c.globalCompositeOperation='destination-out';
  pts=pts.filter(p=>t-p.t<2600);pts.forEach(p=>{const u=(t-p.t-900)/1700;punch(p.x,p.y,u<0?1:(1-u)*(1-u),p.z)});
  const idle=Math.min(1,Math.max(0,(t-last-1800)/500));if(idle>0){const a=still?2.4:t/2600;punch(W/2+Math.sin(a)*(W/2-R),H/2+Math.sin(a*1.7+1)*(H/2-R*.9),idle,1+(still?0:Math.sin(t/260)*.05))}
  c.globalCompositeOperation='source-over';c.globalAlpha=1}
 function loop(t){raf=0;if(dead)return;draw(t);if(seen)raf=requestAnimationFrame(loop)}
 const go=()=>{if(!raf&&seen&&!dead)raf=requestAnimationFrame(loop)};
 function wipe(e,z=1){const r=win.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,p=pts[pts.length-1],n=performance.now();last=n;if(x<0||y<0||x>W||y>H)return;if(z===1&&p&&n-p.t<400&&Math.hypot(p.x-x,p.y-y)<R*.22){p.t=n;return}pts.push({x,y,z,t:n});if(pts.length>70)pts.shift()}
 const SAY=['Coming soon!','No peeking!','Not yet!','Soon. Pinky promise.'];let si=0,st;
 function bubble(x,y,at){say.textContent=SAY[si++%SAY.length];const w=say.offsetWidth/2+12;say.style.left=Math.max(w,Math.min(W-w,x))+'px';say.style.top=Math.max(84,y)+'px';say.classList.add('on');clearTimeout(st);st=setTimeout(()=>say.classList.remove('on'),1500)}
 win.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')wipe(e)});
 win.addEventListener('touchstart',e=>wipe(e.touches[0]),{passive:true});win.addEventListener('touchmove',e=>wipe(e.touches[0]),{passive:true});
 win.addEventListener('click',e=>{wipe(e,1.5);const r=win.getBoundingClientRect();bubble(e.clientX-r.left,e.clientY-r.top)});
 win.addEventListener('contextmenu',e=>e.preventDefault());
 const ro=new ResizeObserver(build);ro.observe(win);const io=new IntersectionObserver(v=>{seen=v[0].isIntersecting;go()});io.observe(win);
 Promise.all([document.fonts.load('700 80px Fredoka'),...cells.map(e=>e.firstChild.decode().catch(()=>0))]).then(()=>{if(!dead){build();go()}});
 build();go();
 return{say:()=>bubble(W/2,H/2),stop(){dead=true;ro.disconnect();io.disconnect()}}}
