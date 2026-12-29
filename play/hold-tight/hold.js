/* Hold Tight!  one holds on, the other swings. Holds sit one chain length apart. All numbers are game units: the screen is 390 wide. */
{
const LN=160,Z=.57,RAD=38,FLY=250;
const PK=['#ff8fb4','#f0598c'],BL=['#4fa3f7','#1f6fd6'];
const pic=(f,x,y,w,h,r=0,o='')=>`<image href="img/${f}" x="${n(-w/2)}" y="${n(-h/2)}" width="${n(w)}" height="${n(h)}" transform="${T(x,y,r)}" ${o}/>`;
const Rg=(x,y,r,c,w)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const AR={book0:1.255,book1:1.23,hook:.495,cube:.95,cab0:.66,cab1:.665,swing:1.145,block0:1.42,block1:1.525,block2:1.525,cloud1:1.37,cloud0:1.37,candy0:1.02,candy1:1.035,wood:1.025,bal0:.545,bal1:.66};
const ob=(k,x,y,h,r=0,sh=1)=>(sh?El(x+7,y+h*.2+8,h*AR[k]*.44,h*.34,'#19193222'):'')+pic(k+'.webp',x,y,h*AR[k],h,r);
const rock=(p,i,c)=>{c=c||(p.k=='c'?['#d9c3a4','#b89a74']:p.side?['#ffd23f','#f0a400']:i%2?BL:PK);const s=(p.side?.8:1)*(p.r||1);
 return G(T(p.x,p.y,(i*47%44)-22,s),P('M-24 -9C-19 -24 17 -26 25 -12C32 3 14 20 0 20C-14 20 -30 6 -24 -9Z','#7a4a2030','transform="translate(5 9)"')+P('M-24 -7C-19 -20 17 -22 25 -9C32 5 14 22 0 22C-14 22 -30 8 -24 -7Z',c[1])+P('M-22 -12C-17 -25 15 -26 22 -14C25 0 10 11 -1 11C-12 11 -26 1 -22 -12Z',c[0])+P('M-14 -13Q-6 -19 6 -18','none','stroke="#ffffff88" stroke-width="4" stroke-linecap="round"')+C(0,-6,4,c[1])+(p.k=='c'?L('M-10 -20L-4 -10L-11 -3L-3 6M8 -19L4 -9L11 -2',2.6,'#6d5233'):''))};
const pot=(x,y,r=0)=>G(T(x,y,r),C(-13,-26,10,'#ff8fb4')+C(12,-28,10,'#fff')+C(0,-36,10,LEMON)+C(-13,-26,3.5,LEMON)+C(12,-28,3.5,LEMON)+C(0,-36,3.5,'#e8860a')+P('M-22 -18Q0 -26 22 -18L20 -8H-20Z','#1f9d5b')+P('M-20 -10H20L15 24Q0 28 -15 24Z','#d9622b')+P('M6 -10H20L15 24Q10 26 5 26Z','#b94a1c')+R(-24,-16,48,12,'#ee7a3c',4));
const bud=(x,y,t)=>G(T(x,y,S(t*2)*4),P('M-30 6Q-34 -14 -12 -8Q0 4 0 14Q-18 24 -30 6Z','#1f9d5b')+P('M30 6Q34 -14 12 -8Q0 4 0 14Q18 24 30 6Z','#24b36a')+P('M0 -34Q24 -20 18 4Q10 18 0 18Q-10 18 -18 4Q-24 -20 0 -34Z','#ff6a45')+P('M0 -34Q8 -14 2 16Q-14 16 -17 2Q-20 -20 0 -34Z','#ff8a5e'));
const flame=(x,y,z,r=0)=>G(T(x,y,r,z),P('M0 -62C10 -44 34 -34 32 -6C31 14 16 24 0 24C-16 24 -31 14 -32 -6C-33 -26 -14 -30 0 -62Z','#ff6a1c')+P('M2 -36C8 -24 20 -18 18 0C17 12 9 18 0 18C-9 18 -18 12 -18 0C-18 -14 -6 -16 2 -36Z','#ffca07')+P('M0 -12C4 -4 9 -2 8 6C7 12 4 14 0 14C-4 14 -8 12 -8 6C-8 -2 -2 -4 0 -12Z','#fff6e4'));
const boltG=(x,y,s,c=LEMON)=>G(T(x,y,0,s),P('M12 -60L-30 10H-4L-14 60L32 -14H6L22 -60Z',c));
const guy=(l,c,p,q,s,mood,lean,look,blink)=>{const loc=v=>[(v[0]-c[0])/s,(v[1]-c[1])/s];let a=loc(p),b=loc(q);if(a[0]>b[0])[a,b]=[b,a];
 const arm=(h,sx)=>{const d=Math.hypot(h[0],h[1])||1,an=Math.atan2(h[0],-h[1])*180/PI;return[h[0],h[1],an,(sx+h[0])/2-h[1]/d*6,(1+h[1])/2+h[0]/d*6]};
 return ch(l,{x:c[0],y:c[1],s,pose:{a:[arm(a,-31),arm(b,31)],f:[[-20-lean*30,70-Math.abs(lean)*8,-lean*24,-22-lean*8,46],[24-lean*30,66-Math.abs(lean)*8,-lean*24,24-lean*8,44]]},mood,blink,lx:look,r:lean*5})};
const miniHead=(l,x,y,s)=>G(T(x,y,0,s),P(D.b[l],l?LEMON:ORG,'stroke="#fff" stroke-width="16" paint-order="stroke"')+(l?P(D.leaf,LEAF):'')+face(l));
const SKY={apt:'#58bdfb',bakery:'#53ceff',ice:'#96e3ff',light:'#5ed4ff',desert:'#ccf3fd',moon:'#3e2d91',market:'#250f43',glassh:'#47caff',laundry:'#57c8ff',books:'#addef4',clock:'#53c7ff',site:'#4dcaff',wheel:'#795e9c',circus:'#4dcfff',blocks:'#5cd0ff',candy:'#d9f9e0',balloon:'#bbf0ff',castle:'#fddcf0',rocket:'#003e9b',tree:'#4ed0ff'};
/* what rises from below: main, light, dark, words */
const RISE={foam:['#e9f6ff','#ffffff','#cfe9fb','泡泡追上来了','The bubbles got you'],dough:['#f3d9ae','#fff0d2','#e6c48e','面团涨上来了','The dough got you'],fog:['#e9e2d4','#fbf7ee','#d3c9b6','雾追上来了','The fog got you'],night:['#8f7fd0','#b3a6e6','#7566b8','夜雾追上来了','The night fog got you'],sea:['#4fb4e6','#c9f0ff','#2f93cb','海浪追上来了','The waves got you'],sand:['#e8bf82','#f8dcaa','#d3a363','沙子涨上来了','The sand got you'],snow:['#eaf6ff','#ffffff','#c6e2f4','雪堆追上来了','The snow got you'],juice:['#ff9a3c','#ffc27d','#f07d17','榨汁机追上来了','The juicer got you'],smoke:['#ffd9b8','#fff3e4','#f3b98c','火箭的烟追上来了','The rocket smoke got you'],star:['#b9a9ee','#d9cffb','#9d8bdc','流星雾追上来了','The star mist got you'],leaf:['#9fd08a','#c9ecb8','#7fb568','落叶涨上来了','The leaves got you']};
const STREET={market:['#5a4a8c','#7463ab','#6a5a9c','#8f7fc0','#46387a'],moon:['#a79fcb','#c6bfe2','#cfc9e6','#b3acd3','#8b83b3'],rocket:['#5a4a8c','#7463ab','#6a5a9c','#8f7fc0','#46387a'],clock:['#9c9488','#b8b0a4','#d8d2c8','#c4bdb2','#857d72'],desert:['#d9a566','#edc48c','#f0cf9a','#dcb277','#b98645'],ice:['#a9d5ea','#d3eef9','#e3f4fb','#c1dfee','#86bcd6'],castle:['#e6b7d4','#f7d6e8','#fbe6f1','#e9cbe0','#c994b5'],light:['#7cbf9a','#a6dcbb','#cdeccf','#c9d9e6','#5b9d7b']};
/* friends and what they do, once per level. Puff works by himself */
const PALS={momo:['Momo','手变长，8 秒里更好抓','Longer reach for 8 seconds'],bobo:['Bobo','拉你们到下一个抓点','Pulls you to the next hold'],poki:['Poki','把下面涨上来的戳下去','Pops back whatever is rising'],pip:['Pip','全部冻住 5 秒','Freezes everything for 5 seconds'],puff:['Puff','掉下去时接住一次','Catches you once if you fall'],luna:['Luna','亮 8 秒，还画出方向','Light for 8 seconds, and a line to aim']};
const COL=[['#1f6fd6','#4fa3f7'],['#f0598c','#ff8fb4'],['#1f9d6b','#41c98f']],SYM=[(x,y,s)=>C(x,y,9*s,'#fff'),(x,y,s)=>G(T(x,y,0,s),P('M0 9C-14 -1 -9 -11 0 -5C9 -11 14 -1 0 9Z','#fff')),(x,y,s)=>G(T(x,y,0,s),P('M0 -10L10 8H-10Z','#fff'))];
self.HA=rock;self.HOLD={LN,FLY,RISE,PALS,rock,pot,bud,flame,boltG,guy,miniHead,ob,pic,COL,SYM,SKY};
GAMES.hold={id:'hold',name:'Hold Tight!',levels:LV,
 start(li,o={}){const V=LV[li],K=V.t||{},N=V.xs.length,g=[],kd=i=>K[i]||'n',rad=(V.rad||RAD)+(o.easy?5:0),HP=3;
  /* ---- layout ---- */
  let y=0;V.xs.forEach((x,i)=>{if(i){const D=kd(i-1)=='j'?FLY:LN;y-=Math.sqrt(D*D-(x-V.xs[i-1])**2)}g.push({x,y,bx:x,by:y,k:kd(i),r:rad/RAD,ph:(V.ph||[])[i]??i*(kd(i)=='f'||kd(i)=='d'?1.3:1.7),i,path:i,life:0,slip:0})});
  const free=(p,not)=>Math.min(90,...g.filter(q=>q!==not).map(q=>dist(q.bx,q.by,p[0],p[1])))-Math.max(0,46-p[0],p[0]-332)*3;
  const around=(a,b,sp)=>sp.map(z=>{const an=Math.atan2(b.by-a.by,b.bx-a.bx)+z;return[a.bx+Math.cos(an)*LN,a.by+Math.sin(an)*LN]}).sort((p,q)=>free(q)-free(p))[0];
  for(const k of V.side||[]){const a=g[k],b=g[k+1],p=around(a,b,[PI/3,-PI/3]);g.push({x:p[0],y:p[1],bx:p[0],by:p[1],k:'n',side:1,path:k,i:g.length,r:rad/RAD,ph:0,life:0,slip:0})}
  for(let i=1;i<N;i++){const q=g[i],a=g[i-1];
   if(q.k=='w')g.push({...q,ph:q.ph+PI,i:g.length,twin:1});
   if(q.k=='h'){const p=around(a,q,[.85,-.85,.6,-.6]);q.hx=p[0];q.hy=p[1];q.go=0}
   if(q.k=='q'){q.c=i%3;const p=around(a,q,[.95,-.95,1.25,-1.25]);g.push({x:p[0],y:p[1],bx:p[0],by:p[1],k:'q',wrong:1,c:(i+1+i%2)%3,path:i,i:g.length,r:rad/RAD,ph:0,life:0,slip:0})}}
  const roof=g[N-1].y-112,base=roof-190,bottom=150;
  const st=(V.stars||[]).map(k=>{const a=g[k];let b=null;for(let q=0;q<TAU;q+=.12){const x=a.bx+Math.cos(q)*LN*.82,y=a.by+Math.sin(q)*LN*.82;if(x<40||x>326)continue;const v=Math.min(80,...g.map(p=>dist(p.bx,p.by,x,y)))+Math.abs(Math.sin(q-.6))*4;if(!b||v>b.v)b={x,y,v,on:0}}return b});
  /* ---- state ---- */
  let anc=0,sw=1,ang=PI*.5,dir=1,hearts=HP,t=0,cam=0,shake=0,oops=0,fx=[],say=null,mode='go',tm=0,ck=0,got=0,blinkT=2,hurtT=0,arr=0,stuck=0,stickT=0,fly=null,left=V.time||0,freeze=0,longT=0,lightT=0,pull=null,puff=0,pal=(V.pal||[]).map(k=>({k,n:1}));
  const GAP=V.gap||430;let fy=V.foam?bottom+40:1e9;const rise=RISE[V.rise||'foam'];
  /* ---- timing of every kind of hold. at = game time, so the test player can look ahead ---- */
  const FP=V.fp||4.3,FON=V.fon||1.4,LP=V.lp||3.1,LON=V.lon||1.4,BP=V.bp||3.4,BON=V.bon||2.2,PA=V.pa||2.3,PG=V.pg||1.5,ZP=V.zp||5.2,ZON=.8,mod=(a,b)=>((a%b)+b)%b;
  const fph=(q,at=t)=>q.k=='z'?mod(at+(q.i%2)*ZP/2,ZP):mod(at+q.ph,FP),hot=(q,at=t)=>(q.k=='f'||q.k=='d')&&fph(q,at)<FON||q.k=='z'&&fph(q,at)<ZON,warn=q=>(q.k=='f'||q.k=='d')&&fph(q)>FP-.55||q.k=='z'&&fph(q)>ZP-.8;
  const lit=(q,at=t)=>q.k=='l'?lightT>0||mod(at+q.ph,LP)<LON:q.k=='b'?mod(at+q.ph,BP)<BON:q.k=='p'&&q.path==g[anc].path+1&&!q.on?mod(at-arr,PA+PG)<PA:true;
  const RR=q=>q.k=='w'?V.wr||44:V.rr||30,RW=q=>(q.k=='w'?V.ww||.8:V.rw||2.1)*(q.path%2?1:-1),UV=V.uv||.42;
  const pos=(q,at=t)=>q.k=='r'||q.k=='w'?[q.bx+Math.cos(at*RW(q)+q.ph)*RR(q),q.by+Math.sin(at*RW(q)+q.ph)*RR(q)]:q.k=='y'?[q.bx+S(at*(V.yv||1.5)+q.ph)*(V.ya||46),q.by]:q.k=='u'&&q.i!=anc&&!q.on?[q.bx,q.by+62-mod(at*UV+q.ph*.3,1)*124]:[q.x,q.y];
  const gust=(at=t)=>V.wind?V.wind*Math.max(-1,Math.min(1,S(at*.9)*2.2)):0;
  const HZ=(V.haz||[]).map((h,i)=>({...h,i})),hzp=(h,at=t)=>{if(h.k=='ball'){const c=g[h.on],a=S(at*(h.v||1.5)+i7(h))*(h.a||1.05);return[c.bx+S(a)*(h.l||190),c.by-(h.l||190)+Math.cos(a)*(h.l||190),1]}
   const T0=h.T||4.6,p=mod(at+(h.p||0),T0),x=h.x;if(h.k=='claw'){const d=p<1.1?0:p<1.8?(p-1.1)/.7:p<2.5?1:p<3.2?1-(p-2.5)/.7:0;return[x,cam-40+d*(H*.52+30),d>0?1:0,p<1.1?1:0]}
   const f=p-1.3;return[x+(h.k=='meteor'?-f*60:0),cam-50+f*(h.s||430),f>0&&f<3?1:0,p<1.3?1:0]};const i7=h=>h.i*1.7;
  const A=()=>g[anc],swing=()=>(sw?2.7:2.15)*V.sp,vel=(at=t,a=ang)=>dir*swing()*(1+.32*S(a))-S(a)*gust(at),tipP=()=>[A().x+Math.cos(ang)*LN,A().y+Math.sin(ang)*LN];
  const main=()=>g.find(q=>q.path==A().path+1&&!q.side&&!q.wrong&&!q.twin)||A();
  const aim=()=>{const p=pos(main());let d=mod(Math.atan2(p[1]-A().y,p[0]-A().x)-ang,TAU);dir=d>PI?1:-1};aim();
  const R_=()=>longT>0?rad+22:rad;
  const burst=(x,y,c,k=9,v=170)=>{if(self.NR)return;for(let i=0;i<k;i++)fx.push({x,y,vx:rnd(-v,v),vy:rnd(-v*1.4,40),l:.7,c:Array.isArray(c)?c[i%c.length]:c,s:rnd(3,7)})};
  const FIRE=['#ff6a45','#ffca07'];
  const hurt=(z,e)=>{if(hurtT>0||mode!='go')return;hearts--;oops=.6;hurtT=1.1;shake=.3;Snd.miss();buzz(30);say={x:A().x,y:A().y-70,t:tr(z,e),l:1.2};if(hearts<=0)drop(z,e)};
  /* ---- picture behind ---- */
  if(!self.NR){const Q=STREET[V.k]||['#2fa866','#48bf7a','#8fd08a','#c9bfd8','#1f8a52'];let tiles='';const im=(f,yy)=>Img(`${V.k}${f}.webp`,0,yy,390,911.5);tiles+=im('B',base);let by=base+911;for(;by<bottom+80;by+=911)tiles+=im('A',by);
   tiles+=G(`translate(0 ${bottom})`,R(-10,60,410,900,Q[2])+R(-10,60,410,22,'#fff6e4')+R(-10,82,410,60,Q[3])+[0,1,2,3,4].map(i=>R(20+i*84,108,44,8,'#fff6e4',4)).join('')+[[24,40],[70,26],[330,34],[372,48]].map(([x,r])=>C(x,60-r*.6,r,Q[0])+C(x-r*.25,60-r*.85,r*.6,Q[1])).join('')+R(-10,58,410,8,Q[4]));
   Lay.bg(R(-10,base-1400,410,1402,SKY[V.k])+tiles);$('#mid').innerHTML='<b class="m"></b>'}
  const mm=$('#mid .m');
  const land=best=>{const old=A();anc=best.i;arr=t;if(best.k=='u'){best.y=pos(best)[1]}best.on=1;stuck=best.k=='s'?1:0;stickT=0;best.life=V.life||3.4;best.slip=0;if(best.k=='h')best.go=.001;
   g.forEach(q=>{if((q.k=='f'||q.k=='d')&&q.path==best.path+1&&!best.side)q.ph=FON-[.5,1,1.6][q.i%3]-t;if(q.k=='l'&&q.path==best.path+1)q.ph=-t-.5-(q.i%3)*.35;if(q.k=='b'&&q.path==best.path+1)q.ph=BON-[.9,1.5,.4][q.i%3]-t});
   ang=Math.atan2(old.y-best.y,old.x-best.x);sw=1-sw;buzz(8);if((old.k=='c'||old.k=='b'||old.k=='i')&&!old.gone&&old.k=='c'){old.gone=1;burst(old.x,old.y,['#d9c3a4','#b89a74'],8)}
   if(best.path>=Math.floor(N/2)&&!best.side&&!ck)ck=best.i;
   if(best.path==N-1&&!best.side){mode='won';tm=0;const a=1+(hearts==HP?1:0)+(got==3?1:0);win(a,a==3?tr('完美！星星全拿到','Perfect! Every star!'):got==3?tr('星星全拿到，再试试不碰到东西','All stars! Now try without a slip'):hearts==HP?tr('一次都没碰到，星星还差一点','Not one slip! Now get the stars'):tr('到楼顶野餐啦','Picnic on the roof!'),2100)}else aim()};
  const tap=()=>{if(mode!='go'||pull||fly)return;
   if(stuck){stuck=0;stickT=V.stick||2;Snd.pop();burst(A().x,A().y,['#ff8fb4','#fff'],8);say={x:A().x,y:A().y-66,t:tr('松开了，再点抓下一个','Loose! Tap again to grab'),l:.9};return}
   const [x,yy]=tipP();let best=null,bd=R_();for(const q of g){if(q===A()||q.gone||q.path<A().path-1)continue;const p=pos(q),d=dist(p[0],p[1],x,yy);if(d<bd){bd=d;best=q}}
   if(A().k=='j'&&!best){const a=A(),r=LN*.55,u=[Math.cos(ang),Math.sin(ang)];fly={x:a.x+u[0]*r,y:a.y+u[1]*r,vx:-u[1]*dir*640,vy:u[0]*dir*640,a:ang,l:0};Snd.whoosh();return}
   if(!best){hearts--;oops=.5;shake=.22;Snd.miss();buzz(20);if(hearts<=0)drop('抓空三次，掉下去了','Three misses, down you go');return}
   if(hot(best)){burst(best.x,best.y,FIRE,12);const q=best.k=='d'?['被大嘴花咬到了','The flower bit you']:best.k=='z'?['被电到了','Zapped']:['太烫了','Too hot'];hurt(...q);return}
   if(!lit(best)){hurt(...(best.k=='l'?['灯没亮，抓空了','The light was off']:best.k=='b'?['书缩回去了','The book slid in']:['被啄木鸟抢先了','The bird was first']));return}
   if(best.wrong){best.gone=1;burst(best.x,best.y,COL[best.c],12);hurt('颜色不对','Wrong colour');return}
   if(best.k=='pot'&&!sw||best.k=='bud'&&sw){const q=best.k=='pot'?['要 Kiko 来撞','Kiko must do it']:['要 Hana 来叫','Hana must do it'];if(V.strict)hurt(...q);else say={x:best.x,y:best.y-54,t:tr(...q),l:1.4};if(mode!='go')return;dir*=-1;oops=.3;shake=.15;Snd.bump();return}
   const p=pos(best);if(best.k!='h'){best.x=p[0];best.y=p[1]}
   if(best.k=='pot'){Snd.smash();burst(best.x,best.y,['#d9622b','#ff8fb4','#1f9d5b',LEMON],20,240);shake=.25;best.k='n'}else if(best.k=='bud'){Snd.star();burst(best.x,best.y,['#ff6a45','#ffb6ce','#fff'],16,200);best.k='n';best.fl=1}else{Snd.grab();burst(best.x,best.y,'#fff',7,120)}
   land(best)};
  const drop=(z,e)=>{if(mode!='go')return;const pf=pal.find(p=>p.k=='puff'&&p.n);if(pf){pf.n=0;puff=1.6;hearts=Math.max(1,hearts);hurtT=2;Snd.star();if(V.foam)fy=Math.max(fy,A().y+GAP);if(V.time)left=Math.max(left,8);const a=A();a.life=V.life||3.4;a.slip=0;a.gone=0;a.y=a.k=='i'?a.by:a.y;say={x:195,y:A().y-90,t:tr('Puff 接住你们了！','Puff caught you!'),l:1.8};return}
   mode='fall';tm=0;Snd.fall();const c=ck;lose(tr(z,e),1100,c?[tr('从半路接着爬','Climb on from half way'),()=>{revive();anc=c;const a=g[c];sw=c%2?0:1;hurtT=1.5;fy=V.foam?a.by+GAP:1e9;left=(V.time||0)*.65;hearts=HP;ang=PI/2;mode='go';fly=null;stuck=a.k=='s'?1:0;arr=t;g.forEach(q=>{if(q.path>=a.path){q.gone=0;q.on=0;q.slip=0;q.life=V.life||3.4;if(q.k!='h'||q===a){q.x=q.bx;q.y=q.by}q.go=q===a?2:0}});aim()},1]:null)};
  const use=k=>{const p=pal.find(q=>q.k==k&&q.n);if(!p||mode!='go'||fly||k=='puff')return;const m=main();if(k=='bobo'&&(m.k=='pot'||m.k=='bud')){m.k='n'}p.n=0;Snd.star();buzz(20);
   if(k=='momo')longT=8;if(k=='poki'){if(V.foam){fy=Math.max(fy,A().y)+300;burst(A().x,A().y+200,rise,20,260)}HZ.forEach(h=>h.off=t+6)}if(k=='pip')freeze=5;if(k=='luna')lightT=8;if(k=='bobo'){stuck=0;pull={q:m,t:0,x:A().x,y:A().y}}};
  const self_={warp(){const m=main();if(m!==A()){pull=null;fly=null;stuck=0;const p=pos(m);if(m.k!="h"){m.x=p[0];m.y=p[1]}if(m.k=="pot"||m.k=="bud")m.k="n";hurtT=1;land(m)}},tap,use,down:(x,y)=>{const n_=pal.length;for(let i=0;i<n_;i++){const q=palAt(i);if(dist(x,y,...q)<34){use(pal[i].k);return}}tap()},key:c=>c=='Space'||c=='Enter'?(tap(),true):false,
   frame(dt){shake-=dt;oops-=dt;blinkT-=dt;if(blinkT<-.12)blinkT=rnd(1.5,4);longT-=dt;lightT-=dt;puff-=dt;hurtT-=dt;const fz=freeze>0;if(fz)freeze-=dt;const wt=fz?0:dt;t+=wt;if(fz){arr+=0}
    g.forEach(q=>{if(q.k=='m'){if(q.i==anc||q.on){q.x+=(q.bx-q.x)*.1;q.y+=(q.by-q.y)*.1}else{const p=g[q.i-1],a=Math.atan2(q.by-p.by,q.bx-p.bx)+S(t*(V.mv||1.6)+q.i)*(V.ma||.26);q.x=p.bx+Math.cos(a)*LN;q.y=p.by+Math.sin(a)*LN}}
     else if(q.k=='r'||q.k=='w'||q.k=='y'||q.k=='u'&&!q.on)[q.x,q.y]=pos(q);
     else if(q.k=='u'){q.y+=(q.by-q.y)*Math.min(1,dt*2.2)}
     else if(q.k=='h'){if(q.go){q.go=Math.min(1,q.go+wt/1.5);const e=q.go>=1?1:E.io(q.go);q.x=lerp(q.hx,q.bx,e);q.y=lerp(q.hy,q.by,e)}else{q.x=q.hx;q.y=q.hy}}
     else if(q.k=='i')q.y=q.by+q.slip});
    if(pull){pull.t+=dt*2.4;if(pull.t>=1){const q=pull.q;pull=null;const p=pos(q);if(q.k!='h'){q.x=p[0];q.y=p[1]}hurtT=.8;land(q)}}
    else if(mode=='go'){
     const a=A();
     if(V.time&&!fz){left-=dt;if(left<=0){left=0;drop('时间到了','Time is up');}}
     if(hot(a)&&!fz&&fph(a)>.12)hurt(...(a.k=='z'?['被电到了','Zapped']:a.k=='d'?['被大嘴花咬到了','The flower bit you']:['太烫了','Too hot']));if(mode!='go')return;
     if(V.foam&&!fz){fy-=V.foam*(1+.35*clamp((bottom-a.y)/2200))*dt;fy=Math.min(fy,a.y+GAP);if(fy<a.y+46){drop(rise[3],rise[4]);if(mode!='go')return}}
     if((a.k=='c'||a.k=='b')&&!fz){a.life-=dt;if(a.life<=0){if(a.k=='c'){a.gone=1;burst(a.x,a.y,['#d9c3a4','#b89a74'],12);drop('抓点碎了，下次快一点','It broke. Be quicker')}else drop('抓太久，书缩回去了','Too long! The book slid in');if(mode!='go')return}}
     if(a.k=='i'&&!fz){a.slip+=(V.ice||17)*dt;if(a.slip>62){drop('手滑了，下次快一点','You slipped off. Be quicker');if(mode!='go')return}}
     if(a.k=='s'&&!stuck){stickT-=dt;if(stickT<=0){stuck=1;Snd.bump()}}
     if(fly){fly.l+=dt;fly.x+=fly.vx*dt;fly.y+=fly.vy*dt;fly.a+=dir*dt*3;const m=main(),p=pos(m);if(dist(fly.x,fly.y,p[0],p[1])<(V.fr||50)+(longT>0?20:0)){fly=null;Snd.grab();burst(p[0],p[1],'#fff',12,180);land(m)}
      else if(fly.l>.62){fly=null;hearts--;oops=.6;shake=.25;Snd.miss();say={x:a.x,y:a.y-66,t:tr('没接住，再来','Missed it, try again'),l:1.2};if(hearts<=0){drop('三次没接住','Three misses, down you go');if(mode!='go')return}}}
     else ang+=vel()*dt;
     const u=[Math.cos(ang),Math.sin(ang)];
     if(!fly&&!fz)HZ.forEach(h=>{if(h.off>t)return;const p=hzp(h);if(!p[2])return;if(dist(p[0],p[1],a.x+u[0]*LN*.27,a.y+u[1]*LN*.27)<46)hurt(...({ball:['被大铁球撞到了','The iron ball hit you'],claw:['被大爪子碰到了','The claw got you'],snow:['被雪球砸到了','A snowball hit you'],meteor:['被陨石砸到了','A meteor hit you']})[h.k]);else if(!h.b||t>h.b){if(dist(p[0],p[1],a.x+u[0]*LN*.75,a.y+u[1]*LN*.75)<48){dir*=-1;h.b=t+1;Snd.bump();shake=.12}}});if(mode!='go')return;
     st.forEach(s=>{if(!s.on&&(dist(s.x,s.y,a.x+u[0]*LN*.75,a.y+u[1]*LN*.75)<40||dist(s.x,s.y,a.x+u[0]*LN,a.y+u[1]*LN)<30||fly&&dist(s.x,s.y,fly.x,fly.y)<44)){s.on=1;got++;Snd.star();burst(s.x,s.y,[LEMON,'#fff'],10)}})}
    else tm+=dt;
    fx.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=620*dt;p.l-=dt});fx=fx.filter(p=>p.l>0);if(say&&(say.l-=dt)<0)say=null;
    const want=mode=='won'?roof-H*.45:Math.min(A().y-H*.52,bottom+110-H+30);if(t<.05)cam=want;cam+=(want-cam)*(1-Math.exp(-dt*4));if(!self.NR)draw()},
   dbg:()=>({cam,t,g,ang,dir,sw,mode,anc,N,V,hearts,got,rad,fy,left,stuck,stickT,fly,arr,hot,lit,pos,vel,A,tap,use,main,hzp,HZ,life:A().k=='c'||A().k=='b'?A().life:A().k=='i'?(62-A().slip)/(V.ice||17):9})};
  const palAt=i=>pal.length>2?[38+i*62.8,H-46]:[46+i*74,H-50];
  /* ---- drawing ---- */
  const hold=(q,x,y)=>{const o=q.i%2,h=q.r||1;switch(q.k){case'b':{const u=q.i==anc?1:lit(q)?1:0,w=q.i==anc&&q.life<1.4?S(t*46)*2:0;return u?ob('book'+o,x+w,y,54*h):G(T(x,y),R(-34,-9,68,18,'#19193255',6)+R(-30,-6,60,12,o?'#ff8fb4':'#4fa3f7',4))}
    case'h':return L(`M${n(x)} ${n(y-34)}V${n(y-1200)}`,3.5,'#5b6076')+ob('hook',x,y-4,74*h);
    case'i':return R(x-3,y-14-q.slip,6,q.slip+10,'#ffffff99',3)+ob('cube',x,y,54*h);
    case'j':return L(`M${n(x-20)} ${n(y-30)}V${n(y-160)}M${n(x+20)} ${n(y-30)}V${n(y-160)}`,3,'#c99b6b')+ob('swing',x,y-20,58,0,0);
    case'q':return ob('block'+q.c,x,y,44*h)+SYM[q.c](x-4,y+4,1);
    case'z':return ob('cloud'+o,x,y,50*h);
    case's':return ob('candy'+o,x,y,54*h,t*0);
    case'p':return lit(q)||q.on||q.path!=A().path+1?ob('wood',x,y,52*h):C(x,y,18,'#5a331833')+C(x,y,9,'#5a331866');
    case'u':return ob('bal'+o,x,y-26,92*h,S(t*1.4+q.i)*4,0);
    case'w':return ob('cab'+(q.twin?1-o:o),x,y+16,70*h);
    case'd':return rock(q,q.i,['#7bc47f','#4a9a52']);
    default:return rock({...q,x,y},q.i)}};
  const draw=()=>{const ox=shake>0?S(t*70+tm*70)*5:0;Lay.cam(`translate(${n(ox)} ${n(-cam)})`);let o=`<g transform="translate(${n(ox)} ${n(-cam)})">`;const a=A(),see=q=>q.y>cam-130&&q.y<cam+H+130;
   /* parts behind the holds */
   g.forEach(q=>{if(!see(q)||q.gone)return;if(q.k=='r'||q.k=='w'&&!q.twin){const rr=RR(q),w=q.k=='w';o+=(w?Rg(q.bx,q.by,rr,'#fff',7):C(q.bx,q.by,rr+30,'#ffffff55'))+[0,1,2,3,4,5].map(z=>{const an=z*PI/3+t*RW(q)+q.ph;return L(`M${n(q.bx)} ${n(q.by)}L${n(q.bx+Math.cos(an)*(rr+(w?0:24)))} ${n(q.by+Math.sin(an)*(rr+(w?0:24)))}`,4,'#ffffffb0')}).join('')+C(q.bx,q.by,9,'#b98a2e')}
    if(q.k=='m'||q.k=='y'){const w=q.k=='y'?(V.ya||46)+52:78;o+=L(`M${n(q.bx-w)} ${n(q.by-26)}Q${n(q.bx)} ${n(q.by-(q.k=='y'?14:4))} ${n(q.bx+w)} ${n(q.by-26)}`,3.5,'#8a5a34')+C(q.bx-w,q.by-26,6,'#8a5a34')+C(q.bx+w,q.by-26,6,'#8a5a34');if(q.k=='y')o+=R(q.x-4,q.y-34,8,22,'#f3d3a2',3)}
    if(q.k=='h'&&!q.on)o+=`<path d="M${n(q.hx)} ${n(q.hy)}L${n(q.bx)} ${n(q.by)}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray=".1 13" stroke-linecap="round"/>`;
    if(q.k=='u'&&!q.on)o+=L(`M${n(q.bx)} ${n(q.by+58)}V${n(q.by-58)}`,3,'#ffffff77','stroke-dasharray=".1 11"')});
   HZ.forEach(h=>{if(h.k=='ball'){const c=g[h.on],p=hzp(h);o+=L(`M${n(c.bx)} ${n(c.by-(h.l||190))}L${n(p[0])} ${n(p[1])}`,6,'#3d4260')}});
   const tp=tipP(),wk=A().k;
   g.forEach(q=>{if(q.gone||!see(q))return;const nx=mode=='go'&&q!==a&&!q.on&&(q.path==a.path+1&&!q.side||q.side&&q.path==a.path),bad=q.k=='pot'&&!sw||q.k=='bud'&&sw,p=[q.x,q.y];
    if(nx&&!bad&&q.k!='q'&&wk!='j'){const near=dist(tp[0],tp[1],p[0],p[1])<R_();o+=C(p[0],p[1],(near?42:36)*(q.r||1)*(longT>0?1.4:1)+S(t*6)*2,near?'#ffca07dd':'#ffffffaa')}
    const jig=q===a&&q.k=='c'?S(t*46)*((V.life||3.4)-q.life)*.9:0,fade=q.k=='u'&&!q.on?clamp((62-Math.abs(q.y-q.by))/14):1;let s=hold(q,p[0]+jig,p[1]);if(fade<1)s=`<g opacity="${n(fade)}">${s}</g>`;o+=s;
    if(q.fl)o+=G(T(p[0],p[1],t*20),[0,72,144,216,288].map(z=>G(`rotate(${z})`,P('M0 -6Q16 -30 0 -36Q-16 -30 0 -6Z','#ff8fb4'))).join('')+C(0,0,8,LEMON));
    if(q.k=='f'&&(hot(q)||warn(q)))o+=flame(p[0],p[1]+14,(hot(q)?1:.45+S(t*30)*.08)*1.1,S(t*9+q.i)*4);
    if(q.k=='d'){const u=hot(q)?1:warn(q)?.55+S(t*30)*.06:.28;o+=pic('flower.svg',p[0]+(p[0]<195?-44:44)*(1-u*.7),p[1]-8,60+u*70,60+u*70,S(t*3)*4)}
    if(q.k=='z'){if(hot(q))o+=boltG(p[0],p[1]+30,.9)+C(p[0],p[1],40,'#fff6a066');else if(warn(q))o+=pic('storm.svg',p[0],p[1]-54,66,66,S(t*30)*3)+boltG(p[0],p[1]-14,.32);}
    if(q.k=='l')o+=lit(q)?C(p[0],p[1],46,'#ffe88a55')+C(p[0],p[1],34,'#ffe88a66'):C(p[0],p[1],30,'#191932a8');
    if(q.k=='pot')o+=pot(p[0],p[1]+4,S(t*3+q.i)*2);if(q.k=='bud')o+=bud(p[0],p[1],t);
    if(q.k=='p'&&nx&&!q.twin){const m=mod(t-arr,PA+PG),k=m<PA?clamp(m/PA):1,peck=m>PA&&m<PA+.6?Math.abs(S(t*24))*10:0,sx=p[0]<195?1:-1;o+=G(T(p[0]+sx*(250*(1-k)+52)-sx*peck,p[1]-20-60*(1-k)+S(t*14)*(k<1?6:0),0,-sx,1),pic('bird.svg',0,0,74,74))}
    if(q===a&&q.k=='s'){o+=stuck?L(`M${n(p[0]-16)} ${n(p[1]+10)}Q${n(p[0])} ${n(p[1]+34)} ${n(p[0]+16)} ${n(p[1]+10)}`,9,'#ff8fb4')+Rg(p[0],p[1],34+S(t*8)*2,'#fff',5):`<circle cx="${n(p[0])}" cy="${n(p[1])}" r="38" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="${n(239*clamp(stickT/(V.stick||2)))} 300" transform="rotate(-90 ${n(p[0])} ${n(p[1])})"/>`}
    if(q===a&&(q.k=='b'||q.k=='i')&&mode=='go'){const k=q.k=='b'?q.life/(V.life||3.4):1-q.slip/62;o+=`<circle cx="${n(p[0])}" cy="${n(p[1])}" r="40" fill="none" stroke="${k<.35?ORG:'#fff'}" stroke-width="6" stroke-dasharray="${n(251*clamp(k))} 300" transform="rotate(-90 ${n(p[0])} ${n(p[1])})"/>`}});
   st.forEach((s,i)=>{if(!s.on)o+=starG(s.x,s.y+S(t*3+i)*4,.8,1,S(t*2+i)*8)});
   const bl=blinkT<0?1:0;
   if(a.k=='j'&&!fly&&mode=='go'){const r=LN*.55,u=[Math.cos(ang),Math.sin(ang)],x=a.x+u[0]*r,yy=a.y+u[1]*r,m=main(),mp=pos(m),vx=-u[1]*dir,vy=u[0]*dir,k=(mp[0]-x)*vx+(mp[1]-yy)*vy,ok=k>0&&dist(x+vx*k,yy+vy*k,mp[0],mp[1])<(V.fr||50);o+=[1,2,3,4,5,6,7,8].map(i=>C(x+vx*i*32,yy+vy*i*32,6-i*.35,ok?'#ffca07':'#ffffffcc')).join('')+C(mp[0],mp[1],46+S(t*6)*2,ok?'#ffca0799':'#ffffff66')}
   if(lightT>0&&mode=='go'){const m=main(),p=pos(m);o+=L(`M${n(a.x)} ${n(a.y)}L${n(p[0])} ${n(p[1])}`,6,'#fff','stroke-dasharray=".1 14"')+Rg(p[0],p[1],50,LEMON,6)}
   const duoAt=(hx,hy,an,hurt)=>{const u=[Math.cos(an),Math.sin(an)],at=k=>[hx+u[0]*k,hy+u[1]*k],v=-u[1]*dir*.9;return guy(1-sw,at(LN*.27),at(0),at(LN*.5),Z,hurt?2:(a.k=='c'||a.k=='b')&&a.life<1.6?2:0,v*.3,u[0]*3,bl)+guy(sw,at(LN*.75),at(LN*.5),at(LN),Z,hurt?2:1,v,0,0)+(longT>0?pic('momo.svg',...at(LN*1.24),64,64,an*180/PI+90):'')};
   if(mode=='won'){const k=clamp(tm/1.1),e=E.io(k);for(const l of[0,1]){const lead=l==1-sw,tx=l?236:150,ty=roof-44,x=lerp(l==1-sw?a.x:a.x+24,tx,e),yy=lerp(lead?a.y+50:a.y+130,ty,e)-S(k*PI)*70;o+=ch(l,{x,y:yy-(k>=1?Math.abs(S(tm*7+l))*20:0),s:.6,pose:k<1?JUMP:mix(JUMP,WAVE,(S(tm*7+l)+1)/2),mood:1,r:k<1?k*360*(l?1:-1):0})}}
   else if(fly){const u=[Math.cos(fly.a),Math.sin(fly.a)];o+=duoAt(fly.x-u[0]*LN*.5,fly.y-u[1]*LN*.5,fly.a,0)}
   else if(pull){const e=E.io(clamp(pull.t)),p=pos(pull.q),x=lerp(pull.x,p[0],e),yy=lerp(pull.y,p[1],e);o+=pic('bobo.svg',p[0]+(p[0]<195?-50:50),p[1]-10,86,86)+L(`M${n(x)} ${n(yy)}L${n(p[0])} ${n(p[1])}`,8,'#191932')+duoAt(x,yy,ang,0)}
   else{const dy=mode=='fall'?tm*tm*900:0,hu=mode=='fall'||oops>0;if(!hu&&!freeze)for(let i=1;i<9;i++){const q=ang-dir*i*.09;o+=C(a.x+Math.cos(q)*LN,a.y+Math.sin(q)*LN,6*(1-i/9),'#ffffffaa')}
    o+=`<g ${hurtT>0&&mode=='go'&&S(t*40)>.3?'opacity=".6"':''} transform="translate(0 ${n(dy)})${mode=='fall'?` rotate(${n(tm*70)} ${n(a.x)} ${n(a.y+60)})`:''}">`+duoAt(a.x,a.y,ang,hu)+'</g>';if(puff>0)o+=pic('puff.svg',a.x,a.y+150-puff*10,120,120)}
   /* things that swing and fall */
   HZ.forEach(h=>{if(h.off>t)return;const p=hzp(h);if(h.k=='ball')o+=pic('ball.svg',p[0],p[1],86,86);else{if(p[3])o+=G(T(h.x,cam+150,0,1+S(t*16)*.08),C(0,0,24,ORG)+R(-3.5,-13,7,16,'#fff',3.5)+C(0,10,4,'#fff'));if(p[2])o+=(h.k=='claw'?L(`M${n(p[0])} ${n(cam-60)}V${n(p[1]-30)}`,6,'#3d4260'):'')+(h.k=='snow'?C(p[0]+3,p[1]+4,38,'#2a6fa855'):'')+pic(h.k+'.svg',p[0],p[1],86,86,h.k=='snow'?t*160:0)}});
   if(V.wind){const w=gust();for(let i=0;i<9;i++){const x=mod(i*97+t*w*230,470)-40,yy=cam+90+i*83%(H-140);o+=L(`M${n(x)} ${n(yy)}q${n(w*20)} -8 ${n(w*46)} 0`,5,'#ffffffb0')}}
   fx.forEach(p=>o+=C(p.x,p.y,p.s*Math.min(1,p.l*2),p.c));
   if(V.foam&&fy<cam+H+80){o+=R(-20,fy+18,430,H+400,rise[0]);if(V.rise=='juice')o+=pic('juicer.svg',195,fy-26+S(t*5)*4,150,150);for(let i=0;i<13;i++){const x=i*34-8,r=22+((i*37)%13);o+=C(x,fy+22+S(t*2.2+i*1.3)*6,r+4,rise[2])+C(x-2,fy+18+S(t*2.2+i*1.3)*6,r,rise[1])}for(let i=0;i<9;i++){const u=(t*.35+i*.137)%1;o+=C((i*61+20)%390,fy+80+i*46-u*30,8+i%3*5,rise[1]+'99')}}
   if((V.dark||V.beam)&&mode!='won'&&!(lightT>0)){const u=tipP(),cx=(a.x+u[0])/2,cy=(a.y+u[1])/2-20,r=V.dark||104;let h=`M${n(cx-r)} ${n(cy)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
    if(V.beam){const b=beam();h=`M${n(b[0])} ${n(b[1])}L${n(b[2])} ${n(b[3])}L${n(b[4])} ${n(b[5])}Z`;o+=`<path fill="#ffe88a" fill-opacity=".2" d="${h}"/><clipPath id="bm"><path d="${h}"/></clipPath>`;o+=`<path fill="#101a40" fill-opacity=".9" fill-rule="evenodd" d="M-60 ${n(cam-60)}h510v${n(H+140)}h-510Z${h}"/>`+duoAt(a.x,a.y,ang,oops>0)+hold(a,a.x,a.y)}
    else o+=`<path fill="#0d0b2b" fill-opacity=".93" fill-rule="evenodd" d="M-60 ${n(cam-60)}h510v${n(H+140)}h-510Z${h}"/>`;
    g.forEach(q=>{if(q.k=='l'&&!q.gone&&lit(q)&&see(q))o+=C(q.x,q.y,52,'#ffe88a40')+C(q.x,q.y,38,'#ffe88a70')+hold(q,q.x,q.y)})}
   if(say)o+=G(T(clamp(say.x,120,270),say.y,0,E.back(clamp((1.4-say.l)*6))),(w=>R(-w/2,-22,w,40,'#fff',20)+P('M-8 16H8L0 28Z','#fff')+Txt(0,5,17,say.t))(Math.max(90,say.t.length*(lang=='zh'?18:9.4)+34)));
   o+='</g>';if(freeze>0)o+=R(0,0,390,H,'#bfe6ff55')+pic('pip.svg',338,H-60,76,76);
   /* ruler, hearts, stars */
   const top=96,len=Math.min(230,H*.3),pr=clamp(g[0].by-a.y,0,g[0].by-g[N-1].by)/(g[0].by-g[N-1].by),ry=top+len*(1-pr);
   o+=R(363,top-6,8,len+12,'#ffffffcc',4)+[0,1,2,3,4].map(i=>R(355,top+len*i/4-2,24,4,'#ffffffcc',2)).join('')+miniHead(sw,367,ry+13,.2)+miniHead(1-sw,367,ry-11,.2);
   for(let i=0;i<3;i++)o+=G(T(270+i*33,42,0,.21),P(D.b[0],i<hearts?ORG:'#19193233','stroke="#fff" stroke-width="18" paint-order="stroke"'));
   o+=R(12,74,108,40,'#ffffffe6',20);for(let i=0;i<3;i++)o+=starG(36+i*30,95,.6,i<got);
   if(V.t&&Object.values(V.t).includes('q')&&mode=='go'){const m=main();if(m.k=='q'){o+=R(140,70,110,48,'#fff',24);for(let i=0;i<3;i++){const c=(m.path+i)%3;o+=R(154+i*32-(i?0:4),i?82:76,i?22:34,i?24:36,COL[c][0],8)+(i?'':SYM[c](167,94,1))}}}
   if(V.time&&mode!='won'){const u=left<6;o+=G(T(195,95,0,u?1+Math.abs(S(t*6))*.12:1),R(-48,-22,96,44,u?ORG:'#fff',22)+Txt(0,9,26,Math.ceil(left)))}
   pal.forEach((p,i)=>{const [x,yy]=palAt(i),b=pal.length>2?27:32;o+=`<g opacity="${p.n?1:.45}">`+C(x,yy+4,b,'#19193230')+C(x,yy,b,'#fff')+pic(p.k+'.svg',x,yy,b*1.72,b*1.72)+'</g>'+(p.n&&p.k!='puff'?C(x+b*.74,yy-b*.7,11,BLUE)+Txt(x+b*.74,yy-b*.7+5.5,16,1,'#fff'):'')});
   if(li==0&&anc<3&&mode=='go'){const near=dist(tp[0],tp[1],...pos(main()))<R_();o+=G(T(195,H-92,0,near?1.12:1),R(-110,-30,220,60,'#102d9c',30)+R(-110,-34,220,60,near?ORG:BLUE,30)+Txt(0,5,24,near?tr('就是现在！','Tap now!'):tr('看准了再点','Wait for it...'),'#fff'))}
   Lay.fx(o);if(mm)mm.textContent=Math.max(0,Math.round((g[0].by-a.y)/25))+' m'};
  /* lighthouse beam: from the side wall, sweeping up and down */
  const beam=()=>{const c=A().y-90,an=-.18+S(t*(V.bv||1.1))*.62,x=-40,y0=c+40,L_=620,w=V.bw||.2,s=1;return[x,y0,x+Math.cos(an-w)*L_*s,y0+Math.sin(an-w)*L_,x+Math.cos(an+w)*L_*s,y0+Math.sin(an+w)*L_]};
  return self_}};
}
