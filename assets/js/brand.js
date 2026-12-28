(function(){
const NS='http://www.w3.org/2000/svg';
const RED='#f34b21',SUN='#ffaf18',INK='#191932',MILK='#fff6e4',BLUE='#1843d6',PINK='#ffb6ce',SKY='#abdeff',LEMON='#ffca07',ORG='#ff491f',BLK='#141321',LEAF='#00987e',PEACH='#ff7324';
const D={k:"M163 973V462C163 307 263 208 422 208C558 208 637 267 637 368V489C637 521 646 516 668 493L889.6 268.4C952.5 204.7 1050.9 192.6 1127.4 239.1C1203.8 285.7 1238.2 378.7 1210.5 463.8C1182.8 548.9 1100.2 603.7 1011.0 596.3C897.8 586.9 783.9 605.2 679.4 649.7C574.8 694.1 482.6 763.3 410.7 851.4C338.9 939.4 289.6 1043.6 267.0 1155.0C265 1175 260 1177 242 1165C191 1131 163 1064 163 973Z",d:"M816 656.4 961.1 656.4 977.1 656.9 997.5 658.9 1014.2 661.8 1030.6 665.7 1046.7 670.7 1070.2 680.2 1089.4 690.1 1106.9 701 1127.1 716.2 1143.1 730.7 1160.3 749.4 1175.5 769.6 1186.4 787 1197.8 809.6 1206.9 833.2 1213.7 857.6 1218 882.6 1219.9 907.8 1219.3 933.1 1216.3 958.3 1210.7 983 1202.8 1007 1192.6 1030.2 1180.1 1052.2 1165.6 1072.9 1149.1 1092.1 1130.7 1109.6 1110.8 1125.2 1089.4 1138.8 1066.8 1150.2 1043.2 1159.3 1018.8 1166.1 993.9 1170.4 968.6 1172.3 943.3 1171.7 918.2 1168.7 893.5 1163.1 869.4 1155.2 846.3 1145 824.2 1132.5 803.5 1118 784.3 1101.5 766.9 1083.1 751.3 1063.2 737.7 1041.8 731.5 1030.2 724.4 1014.8 715.7 991.1 709.4 966.6 705.5 941.5 704 915.3 704 768.4 704.6 757.5 706.2 746.6 708.9 735.9 711.2 729 715.6 718.9 720.9 709.3 725 703.2 731.8 694.6 736.8 689.2 745 681.9 753.8 675.3 760 671.4 769.8 666.4 776.6 663.6 787 660.2 797.8 657.9 805.1 657Z",w:"M17.03 1.17L17.03 1.17Q11.18 1.17 8.71-0.58Q6.24-2.34 5.72-5.13Q5.20-7.93 5.20-10.79L5.20-10.79L5.20-78Q5.20-80.86 5.72-83.59Q6.24-86.32 8.71-88.08Q11.18-89.83 17.16-89.83L17.16-89.83Q23.14-89.83 25.55-88.08Q27.95-86.32 28.47-83.59Q28.99-80.86 28.99-77.87L28.99-77.87L28.99-59.93L51.61-85.80Q54.60-89.05 57.20-90.35Q59.80-91.65 62.53-90.87Q65.26-90.09 68.51-86.97L68.51-86.97Q73.84-82.16 73.97-78.52Q74.10-74.88 69.68-70.20L69.68-70.20L44.20-44.20L69.81-18.59Q74.62-13.78 74.30-9.95Q73.97-6.11 68.64-1.69L68.64-1.69Q64.74 1.43 62.01 2.21Q59.28 2.99 56.94 1.63Q54.60 0.26 51.74-3.12L51.74-3.12L28.99-28.99L28.99-10.66Q28.99-7.80 28.47-5.07Q27.95-2.34 25.48-0.58Q23.01 1.17 17.03 1.17ZM93.86 1.17L93.86 1.17Q88.01 1.17 85.54-0.58Q83.07-2.34 82.61-5.07Q82.16-7.80 82.16-10.66L82.16-10.66L82.16-53.04Q82.16-55.90 82.68-58.57Q83.20-61.23 85.67-62.98Q88.14-64.74 93.99-64.74L93.99-64.74Q99.84-64.74 102.25-62.98Q104.65-61.23 105.17-58.50Q105.69-55.77 105.69-52.78L105.69-52.78L105.69-10.53Q105.69-7.67 105.17-4.94Q104.65-2.21 102.25-0.52Q99.84 1.17 93.86 1.17ZM93.86-71.11L93.86-71.11Q88.01-71.11 85.54-72.87Q83.07-74.62 82.61-77.35Q82.16-80.08 82.16-82.94L82.16-82.94Q82.16-85.93 82.68-88.59Q83.20-91.26 85.67-92.95Q88.14-94.64 93.99-94.64L93.99-94.64Q99.84-94.64 102.25-92.89Q104.65-91.13 105.17-88.40Q105.69-85.67 105.69-82.81L105.69-82.81Q105.69-79.95 105.17-77.22Q104.65-74.49 102.25-72.80Q99.84-71.11 93.86-71.11ZM125.58 1.17L125.58 1.17Q119.73 1.17 117.26-0.58Q114.79-2.34 114.34-5.07Q113.88-7.80 113.88-10.66L113.88-10.66L113.88-53.17Q113.88-56.16 114.40-58.83Q114.92-61.49 117.39-63.18Q119.86-64.87 125.84-64.87L125.84-64.87Q131.69-64.87 134.36-62.59Q137.02-60.32 137.02-55.25L137.02-55.25L134.81-55.90Q134.81-55.90 135.79-57.27Q136.76-58.63 138.65-60.45Q140.53-62.27 143.26-63.64Q145.99-65 149.50-65L149.50-65Q153.53-65 156.91-63.96Q160.29-62.92 163.09-60.77Q165.88-58.63 167.96-55.51L167.96-55.51Q169.39-57.20 171.86-59.41Q174.33-61.62 177.78-63.31Q181.22-65 185.51-65L185.51-65Q193.18-65 198.58-61.10Q203.97-57.20 206.77-49.79Q209.56-42.38 209.56-31.85L209.56-31.85L209.56-10.66Q209.56-7.80 209.04-5.07Q208.52-2.34 206.05-0.58Q203.58 1.17 197.60 1.17L197.60 1.17Q191.75 1.17 189.28-0.65Q186.81-2.47 186.36-5.20Q185.90-7.93 185.90-10.79L185.90-10.79L185.90-31.98Q185.90-35.10 185.19-37.12Q184.47-39.13 183.11-40.17Q181.74-41.21 179.66-41.21L179.66-41.21Q177.45-41.21 176.09-40.30Q174.72-39.39 174.14-37.38Q173.55-35.36 173.55-31.85L173.55-31.85L173.55-10.66Q173.55-7.80 173.03-5.07Q172.51-2.34 170.04-0.58Q167.57 1.17 161.59 1.17L161.59 1.17Q155.74 1.17 153.27-0.65Q150.80-2.47 150.35-5.20Q149.89-7.93 149.89-10.79L149.89-10.79L149.89-31.98Q149.89-35.10 149.24-37.18Q148.59-39.26 147.23-40.23Q145.86-41.21 143.65-41.21L143.65-41.21Q141.05-41.21 139.75-39.91Q138.45-38.61 138.00-36.53Q137.54-34.45 137.54-31.98L137.54-31.98L137.54-10.53Q137.54-7.67 137.02-4.94Q136.50-2.21 134.03-0.52Q131.56 1.17 125.58 1.17ZM249.47 2.34L249.47 2.34Q243.49 2.34 237.38-0.07Q231.27-2.47 226.13-6.96Q221-11.44 217.94-17.75Q214.89-24.05 214.89-31.85L214.89-31.85Q214.89-39 217.62-45.24Q220.35-51.48 225.09-56.23Q229.84-60.97 236.01-63.70Q242.19-66.43 249.21-66.43L249.21-66.43Q258.83-66.43 266.63-61.82Q274.43-57.20 279.11-49.40Q283.79-41.60 283.79-31.98L283.79-31.98Q283.79-23.79 280.67-17.42Q277.55-11.05 272.48-6.63Q267.41-2.21 261.37 0.07Q255.32 2.34 249.47 2.34ZM249.21-21.45L249.21-21.45Q251.16-21.45 253.69-22.43Q256.23-23.40 258.12-25.74Q260-28.08 260-32.11L260-32.11Q260-35.36 258.63-37.70Q257.27-40.04 254.80-41.34Q252.33-42.64 249.08-42.64L249.08-42.64Q246.22-42.64 243.88-41.27Q241.54-39.91 240.11-37.51Q238.68-35.10 238.68-31.98L238.68-31.98Q238.68-28.08 240.50-25.74Q242.32-23.40 244.79-22.43Q247.26-21.45 249.21-21.45ZM301.99 1.04L301.99 1.04Q296.14 1.04 293.67-0.72Q291.20-2.47 290.68-5.27Q290.16-8.06 290.16-10.92L290.16-10.92L290.16-78Q290.16-80.86 290.68-83.59Q291.20-86.32 293.67-88.08Q296.14-89.83 302.12-89.83L302.12-89.83L327.99-89.83Q332.93-89.83 338.65-87.81Q344.37-85.80 349.50-81.64Q354.64-77.48 357.89-71.24Q361.14-65 361.14-56.42L361.14-56.42Q361.14-47.97 357.89-41.73Q354.64-35.49 349.50-31.39Q344.37-27.30 338.65-25.29Q332.93-23.27 327.86-23.27L327.86-23.27L313.95-23.27L313.95-10.79Q313.95-7.93 313.43-5.20Q312.91-2.47 310.44-0.72Q307.97 1.04 301.99 1.04ZM313.95-66.04L313.95-47.06L327.99-47.06Q329.68-47.06 331.89-47.91Q334.10-48.75 335.79-50.83Q337.48-52.91 337.48-56.55L337.48-56.55Q337.48-59.28 336.18-61.43Q334.88-63.57 332.74-64.81Q330.59-66.04 327.86-66.04L327.86-66.04L313.95-66.04ZM394.42 1.17L394.42 1.17Q388.44 1.17 383.96 0.65Q379.47 0.13 376.35-1.43Q373.23-2.99 371.28-5.92Q369.33-8.84 368.42-13.59Q367.51-18.33 367.51-25.48L367.51-25.48L367.51-83.07Q367.51-86.06 368.03-88.73Q368.55-91.39 371.02-93.15Q373.49-94.90 379.34-94.90L379.34-94.90Q385.19-94.90 387.60-93.15Q390.00-91.39 390.52-88.66Q391.04-85.93 391.04-82.94L391.04-82.94L391.04-26.91Q391.04-24.96 391.11-23.86Q391.17-22.75 391.50-22.23Q391.82-21.71 392.54-21.64Q393.25-21.58 394.55-21.58L394.55-21.58Q396.24-21.58 398.13-21.13Q400.01-20.67 401.38-18.39Q402.74-16.12 402.74-10.53L402.74-10.53Q402.74-4.68 401.38-2.21Q400.01 0.26 398.06 0.72Q396.11 1.17 394.42 1.17ZM460.07 0.91L460.07 0.91Q454.22 0.91 451.43-1.04Q448.63-2.99 448.76-5.46L448.76-5.46L450.58-5.46Q449.93-4.55 448.05-3.06Q446.16-1.56 443.04-0.33Q439.92 0.91 435.37 0.91L435.37 0.91Q429.52 0.91 424.13-1.76Q418.73-4.42 414.51-9.10Q410.28-13.78 407.81-19.70Q405.34-25.61 405.34-32.11L405.34-32.11Q405.34-38.48 407.81-44.33Q410.28-50.18 414.57-54.80Q418.86-59.41 424.19-62.08Q429.52-64.74 435.37-64.74L435.37-64.74Q439.79-64.74 442.85-63.44Q445.90-62.14 447.79-60.58Q449.67-59.02 450.32-57.98L450.32-57.98L448.89-57.98Q448.76-61.23 451.56-63.05Q454.35-64.87 460.20-64.87L460.20-64.87Q466.05-64.87 468.46-63.12Q470.86-61.36 471.38-58.63Q471.90-55.90 471.90-53.04L471.90-53.04L471.90-10.79Q471.90-7.93 471.38-5.20Q470.86-2.47 468.46-0.78Q466.05 0.91 460.07 0.91ZM438.62-22.62L438.62-22.62Q441.09-22.62 443.11-23.92Q445.12-25.22 446.36-27.37Q447.59-29.51 447.59-31.98L447.59-31.98Q447.59-34.58 446.36-36.66Q445.12-38.74 443.04-40.04Q440.96-41.34 438.36-41.34L438.36-41.34Q435.76-41.34 433.62-40.04Q431.47-38.74 430.17-36.59Q428.87-34.45 428.87-31.85L428.87-31.85Q428.87-29.38 430.24-27.30Q431.60-25.22 433.81-23.92Q436.02-22.62 438.62-22.62ZM500.37 27.82L500.37 27.82Q494.00 24.96 492.96 21.52Q491.92 18.07 494.65 12.48L494.65 12.48L526.24-58.24Q528.97-64.35 532.09-65.52Q535.21-66.69 541.71-64.09L541.71-64.09Q547.95-61.23 549.06-57.98Q550.16-54.73 547.69-49.27L547.69-49.27L515.84 22.10Q513.24 28.21 510.06 29.45Q506.87 30.68 500.37 27.82ZM520.78-28.08L510.90-0.78L479.96-47.58Q476.58-52.78 477.23-56.23Q477.88-59.67 483.47-63.18L483.47-63.18Q489.58-66.95 492.90-66.11Q496.21-65.26 499.72-59.93L499.72-59.93L520.78-28.08Z",
 b:['M0 -33C-24 -70 -82 -30 -36 0C-82 32 -26 74 0 34C26 74 82 32 36 0C82 -30 24 -70 0 -33Z','M-44 -22C-49 -27 -42 -36 -35 -35C-28 -34 -21 -46 2 -46C28 -46 50 -29 52 -5C54 10 47 17 49 24C52 32 44 38 37 36C30 34 23 46 -2 46C-34 46 -54 26 -54 1C-54 -11 -46 -17 -44 -22Z'],
 leaf:'M-33 -36Q-28 -63 4 -56Q-5 -31 -33 -36Z',hand:'M3.4 6.2C3.4 4.4 4.2 3.6 6 3.1C11.36 1.61 14.2 -0.8 14.2 -5.4C14.2 -9.92 12.22 -13.2 9.7 -13.2C7.9 -13.2 6.9 -12 6.1 -10C5.55 -9.15 5 -9.5 5 -10.3C5 -13.7 3 -16.2 0 -16.2C-3 -16.2 -5 -13.7 -5 -10.3C-5 -9.5 -5.55 -9.15 -6.1 -10C-6.9 -12 -7.9 -13.2 -9.7 -13.2C-12.22 -13.2 -14.2 -9.92 -14.2 -5.4C-14.2 -0.8 -11.36 1.61 -6 3.1C-4.2 3.6 -3.4 4.4 -3.4 6.2Z',
 shoe:'M-9 -9Q0 -11 5 -9Q20 -7 21 2L20 3Q6 8 -10 4L-11 3Q-12 -3 -9 -9',sole:'M-11 3Q6 7 21 2L21 7Q7 12 -11 8Z'};
const clamp=(t,a=0,b=1)=>Math.max(a,Math.min(b,t)),lerp=(a,b,t)=>a+(b-a)*t,S=Math.sin,PI=Math.PI,TAU=PI*2;
const E={lin:t=>t,out:t=>1-Math.pow(1-t,3),in:t=>t*t*t,in2:t=>t*t,out2:t=>1-(1-t)*(1-t),io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back:t=>1+2.4*Math.pow(t-1,3)+1.4*Math.pow(t-1,2),
 el:t=>t<=0?0:t>=1?1:Math.pow(2,-9*t)*S((t*9-.75)*TAU/3)+1};
const sg=(t,a,b,e=E.io)=>e(clamp((t-a)/(b-a)));
/* key(t,[[time,val,ease]...]) */
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0])return lerp(K[i-1][1],K[i][1],sg(t,K[i-1][0],K[i][0],K[i][2]||E.io));return K[K.length-1][1]};
const n=v=>Math.round(v*100)/100;
const T=(x,y,r=0,sx=1,sy=sx)=>`translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${n(sx*1e3)/1e3} ${n(sy*1e3)/1e3})`;
const G=(t,s)=>`<g transform="${t}">${s}</g>`,P=(d,f,a='')=>`<path d="${d}" fill="${f}" ${a}/>`,L=(d,w,c,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`,C=(x,y,r,f)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0,r))}" fill="${f}"/>`,R=(x,y,w,h,f,r=0)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0,w))}" height="${n(Math.max(0,h))}" rx="${r}" fill="${f}"/>`;
const star=(x,y,s,f,r=0)=>G(T(x,y,r,s/50),P('M0 -50Q5 -4 45 0Q5 4 0 50Q-4 4 -45 0Q-4 -4 0 -50Z',f));
/* the five poses of the original sheet: [x,y,hand angle,bend x,bend y] */
const POSE=[
 {a:[[-73,-19,-34,-56,16],[73,-34,25,63,4]],f:[[-26,71,0,-23,49],[25,71,0,23,49]]},
 {a:[[-76,16,-85,-59,24],[69,-54,20,70,-13]],f:[[-54,62,-22,-26,68],[70,23,-55,52,7]]},
 {a:[[-70,-49,-25,-65,-9],[70,-49,25,65,-9]],f:[[-62,53,28,-46,55],[62,53,-28,46,55]]},
 {a:[[-65,28,-120,-60,18],[65,28,120,60,18]],f:[[-46,58,13,-32,43],[46,58,-13,32,43]]},
 {a:[[-75,-12,-70,-64,-8],[74,8,80,65,8]],f:[[-65,28,54,-45,8],[42,66,32,35,47]]}];
const WAVE=0,RUN=1,JUMP=2,REST=3,BRAKE=4;
const flip=p=>{let m=q=>[-q[0],q[1],-q[2],-q[3],q[4]];return{a:[m(p.a[1]),m(p.a[0])],f:[m(p.f[1]),m(p.f[0])]}};
const ps=p=>typeof p==='number'?POSE[p]:p;
const mix=(p,q,t)=>{p=ps(p);q=ps(q);let m=(A,B)=>A.map((r,i)=>r.map((v,j)=>lerp(v,B[i][j],t)));return{a:m(p.a,q.a),f:m(p.f,q.f)}};
const STAND={a:POSE[REST].a,f:POSE[WAVE].f};
const run=ph=>mix(RUN,flip(POSE[RUN]),(1+S(ph))/2);
const walk=ph=>mix(mix(STAND,RUN,.45),mix(STAND,flip(POSE[RUN]),.45),(1+S(ph))/2);
const wave=(t,base=WAVE)=>{let p=ps(base),o={a:p.a.map(r=>[...r]),f:p.f};let k=S(t);o.a[1][0]+=k*7;o.a[1][2]+=k*20;return o};
/* mood: the six faces of the original sheet. smile 0, laugh 1, oh 2, wink 3, sleepy 4 */
function face(l,mood=0,blink=0,lx=0,ly=0){let e=mood%6;
 const eye=i=>G(`translate(${n((i?10:-10)+lx)} ${n(-3+ly)})`,e==1||e==3&&!i?L('M-5 0Q0 -8 5 0',3.7,BLK):e==4||blink?L('M-4 0H4',4,BLK):R(-3.5,-6,7,12,BLK,4));
 const m=e==2?C(0,10,4,BLK):e==1?P('M-8 6Q0 8 8 6C7 20 -7 20 -8 6',BLK):L(e==4?'M-4 9H4':'M-6 7Q0 14 6 7',3.3,BLK);
 return (l?C(-28,6,8,'#ff5470')+C(28,6,8,'#ff5470'):'')+eye(0)+eye(1)+G(`translate(${n(lx*.7)} ${n(ly*.7)})`,m)}
const shoe=l=>P(D.shoe,l?PEACH:BLUE)+P(D.sole,'#fff')+L('M5 -8L2 -4M10 -6L7 -2',2.1,'white');
/* one arm: it always reaches the wrist straight along the hand, so the join is smooth in every pose */
const armD=(sx,sy,ux,uy,x,y,a,k=1)=>{const r=a*Math.PI/180,l=Math.max(11,Math.min(40,Math.hypot(ux-x,uy-y)*.62)),f=v=>Math.round(v*k*100)/100;return'M'+f(sx)+' '+f(sy)+'C'+f(sx+(ux-sx)*.62)+' '+f(sy+(uy-sy)*.62)+' '+f(x-Math.sin(r)*l)+' '+f(y+Math.cos(r)*l)+' '+f(x)+' '+f(y)};
function limbs(l,p,k=1){p=ps(p);const q=(x,y)=>n(x*k)+' '+n(y*k);
 return p.a.map(([x,y,a,u,v],i)=>L(armD(i?31:-31,1,u,v,x,y,a,k),7*Math.min(1,k*2),BLK)+G(T(x*k,y*k,a,k),P(D.hand,BLK))).join('')+p.f.map(([x,y,a,u,v],i)=>L(`M${q(i?17:-17,23)}Q${q(u,v)} ${q(x,y)}`,8*Math.min(1,k*2),BLK)+G(T(x*k,y*k,a,k),G(`scale(${i?1:-1} 1)`,shoe(l)))).join('')}
/* cream outline behind the whole figure, for dark backgrounds only */
const edge=(l,p)=>{p=ps(p);return `<g stroke="${MILK}" stroke-linejoin="round" stroke-linecap="round" stroke-width="8">`+p.a.map(([x,y,a,u,v],i)=>`<path fill="none" stroke-width="15" d="${armD(i?31:-31,1,u,v,x,y,a)}"/>`+G(T(x,y,a),P(D.hand,BLK))).join('')+p.f.map(([x,y,a,u,v],i)=>`<path fill="none" stroke-width="16" d="M${i?17:-17} 23Q${n(u)} ${n(v)} ${n(x)} ${n(y)}"/>`+G(T(x,y,a),G(`scale(${i?1:-1} 1)`,P('M-9 -9Q0 -11 5 -9Q20 -7 21 3L21 7Q7 12 -11 8Q-12 -2 -9 -9Z',MILK)))).join('')+P(D.b[l],MILK)+(l?P(D.leaf,MILK):'')+'</g>'};
/* one character. (x,y) = centre of the body, or of the soles when foot is set */
function ch(l,o){const {x=0,y=0,s=1,r=0,sx=1,sy=1,pose=WAVE,mood=0,blink=0,lx=0,ly=0,k=1,foot=0,dir=1,body=1,halo=0}=o;
 const c=(halo?edge(l,pose):'')+(k>0?limbs(l,pose,k):'')+(body?P(D.b[l],l?LEMON:ORG)+(l?P(D.leaf,LEAF):'')+face(l,mood,blink,lx,ly):'');
 return foot?G(T(x,y,r,s*sx*dir,s*sy),G('translate(0 -80)',c)):G(T(x,y,r,s*sx*dir,s*sy),c)}
/* logo, always the original outlines */
const KS=.0868,kT=(x,y,s,r=0)=>`translate(${n(x)} ${n(y)}) rotate(${n(r)}) scale(${s*KS}) translate(-691.5 -690)`;
const kRed=(x,y,s=1,r=0,c=RED)=>G(kT(x,y,s,r),P(D.k,c)),kYel=(x,y,s=1,r=0,c=SUN)=>G(kT(x,y,s,r),P(D.d,c)),logo=(x,y,s=1,r=0)=>kRed(x,y,s,r)+kYel(x,y,s,r);
const DC=[(961-691.5)*KS,(914-690)*KS];/* drop centre relative to logo centre */
const LET=(()=>{let o=[...Array(8)].map(()=>''),th=[78,109,212,287,364,404,474];for(const a of D.w.split(/(?=M)/)){if(!a)continue;let x=parseFloat(a.slice(1)),i=th.findIndex(v=>x<v);o[i<0?7:i]+=a}return o})();
const LX=[39,94,162,249,326,385,438,512];
const wordW=544.2,wx=5.2,wy=-94.9,wh=124.7;
/* word(x,y,width,fn) fn(i)->{dx,dy,s,r} per letter */
const word=(x,y,w,fn,cols)=>G(`translate(${n(x)} ${n(y)}) scale(${n(w/wordW*1e4)/1e4}) translate(${-wx-wordW/2} ${-wy-wh/2})`,LET.map((d,i)=>{let q=fn?fn(i):0;if(q&&q.s===0)return'';let p=P(d,cols?cols[i<4?0:1]:i<4?RED:SUN);return q?G(`translate(${LX[i]+(q.dx||0)} ${-32+(q.dy||0)}) rotate(${n(q.r||0)}) scale(${n((q.s??1)*(q.sx??1)*1e3)/1e3} ${n((q.s??1)*(q.sy??1)*1e3)/1e3}) translate(${-LX[i]} 32)`,p):p}).join(''));
/* outline morph */
const _pts={};function outline(d,N=140){let key_=d.slice(0,30)+N;if(_pts[key_])return _pts[key_];const e=document.createElementNS(NS,'path');e.setAttribute('d',d);let len=e.getTotalLength(),A=[...Array(N)].map((_,i)=>{let p=e.getPointAtLength(len*i/N);return[p.x,p.y]});
 let ar=0;A.forEach((p,i)=>{let q=A[(i+1)%N];ar+=p[0]*q[1]-q[0]*p[1]});if(ar<0)A.reverse();return _pts[key_]=A}
function morph(d1,t1,d2,t2,u,N=140){/* t = [cx,cy,scale] maps outline to screen */
 let A=outline(d1,N).map(p=>[(p[0]-t1[3])*t1[2]+t1[0],(p[1]-t1[4])*t1[2]+t1[1]]),B=outline(d2,N).map(p=>[(p[0]-t2[3])*t2[2]+t2[0],(p[1]-t2[4])*t2[2]+t2[1]]);
 let k=d1.slice(0,20)+d2.slice(0,20);if(!(k in _pts)){let best=1e18,bi=0,ca=[t1[0],t1[1]],cb=[t2[0],t2[1]];for(let o=0;o<N;o+=2){let s=0;for(let i=0;i<N;i+=5){let a=A[i],b=B[(i+o)%N];s+=((a[0]-ca[0])/t1[2]*1-(b[0]-cb[0])/t2[2]*KS*1)**2+((a[1]-ca[1])/t1[2]-(b[1]-cb[1])/t2[2]*KS)**2}if(s<best){best=s;bi=o}}_pts[k]=bi}
 let o=_pts[k];return'M'+A.map((a,i)=>{let b=B[(i+o)%N];return n(lerp(a[0],b[0],u))+' '+n(lerp(a[1],b[1],u))}).join('L')+'Z'}
const mixc=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t)).toString(16).padStart(2,'0')).join('');
/* ---- openings: 360 x 700 stage, logo centre (180,300), word y 408 ---- */
const X=180,Y=290,LS=1.62,WY=410,WW=226,DX=X+DC[0]*LS,DY=Y+DC[1]*LS;
const letters=(t,t0,gap=.045,h=70)=>word(X,WY,WW,i=>{let a=t0+i*gap,u=clamp((t-a)/.34);if(u<=0)return{s:0};let e=E.back(u),q=S(clamp((t-a-.10)/.30)*PI);return{dy:(1-e)*h*2.2,r:(1-e)*(i%2?14:-14),sy:1+q*.10*(1-u),sx:1-q*.06*(1-u)}});
const burst=(x,y,t,t0,r0,r1,cs=[RED,BLUE,SUN],N=10,d=.34)=>{let u=(t-t0)/d;if(u<=0||u>=1)return'';let a=E.out(u),b=E.out(clamp(u*1.5-.5));return[...Array(N)].map((_,i)=>{let g=i/N*TAU+.2,c=Math.cos(g),s=S(g),A=lerp(r0,r1,a),B=lerp(r0,r1,b);return A-B<1?'':L(`M${n(x+c*B)} ${n(y+s*B)}L${n(x+c*A)} ${n(y+s*A)}`,7,cs[i%cs.length])}).join('')};
const dust=(x,y,t,t0,dir=1,c='#e9d9bd')=>{let u=(t-t0)/.4;if(u<=0||u>=1)return'';return[0,1,2].map(i=>C(x+dir*(12+i*15)*E.out(u),y-(6+i*7)*E.out(u),(11-i*2)*(1-u),c)).join('')};
const hop=(t,a,b,h)=>{let u=(t-a)/(b-a);return u<=0||u>=1?0:4*h*u*(1-u)};
const kick=(t,a,amp=6,d=.32)=>{let u=(t-a)/d;return u<=0||u>=1?0:amp*S(u*TAU*1.5)*(1-u)};
const FILMS=[
{n:'一跳变标志',d:3,ev:[[.05,'run'],[.98,'jump'],[1.25,'clap'],[1.74,'thud'],[1.92,'pop'],[2.05,'tick'],[2.15,'tick'],[2.25,'tick']],
 say:'两位跑来，半空击掌，直接变成 K 的两半。',
 f(t){const gy=505;let bg=R(0,0,360,700,MILK),o='';
  let jump=clamp((t-.98)/.30),up=E.out(jump),s=1.12;
  let ax=key(t,[[0,-90],[.82,92,E.out2],[.98,92],[1.28,103,E.out]]),bx=key(t,[[0,450],[.82,268,E.out2],[.98,268],[1.28,257,E.out]]);
  let crouch=sg(t,.80,.93,E.out)*(1-sg(t,.96,1.03));
  let by=gy-80*s-up*205,run_=t<.80;
  const hang=t-1.28,by2=by-(hang>0?S(clamp(hang/.17)*PI)*8:0);
  if(t<1.46){
   let pa=run_?run(t*24):t<.98?mix(STAND,REST,crouch):mix(REST,JUMP,sg(t,.98,1.12)),reach=sg(t,1.08,1.25,E.out);
   let hp=(p,side)=>{p=ps(p);let q={a:p.a.map(r=>[...r]),f:p.f};let i=side>0?1:0;q.a[i]=q.a[i].map((v,j)=>lerp(v,[side*56,-46,side*12,side*50,-14][j],reach));return q};
   o+=dust(ax,gy,t,.98,-1)+dust(bx,gy,t,.98,1);
   let sq=crouch*.20;const f=(l,x,d,sd)=>t<.98?ch(l,{x,y:gy,s,foot:1,pose:pa,mood:run_?0:1,sy:1-sq,sx:1+sq*.7,r:run_?sd*7:0,dir:1}):ch(l,{x,y:by2,s,pose:hp(pa,sd),mood:1,sy:1+.10*(1-up),sx:1-.06*(1-up),r:-sd*6*up});
   o+=f(0,ax,1,1)+f(1,bx,-1,-1);
   o+=burst(180,by2-62,t,1.23,10,62,[SUN,BLUE,RED],9,.26);
  }else{
   let u=sg(t,1.46,1.70,E.io),dr=clamp((t-1.62)/.12),ya=lerp(-26,0,E.in2(clamp((t-1.46)/.28)));
   let h=S(u*PI)*36,sqA=S(clamp((t-1.74)/.22)*PI),kk=kick(t,1.74,4);
   if(t<1.74)o+=P(morph(D.b[0],[103,by,s,0,0],D.k,[X,Y+ya,LS*KS,691.5,690],u),mixc(ORG,RED,u));
   else o+=G(`translate(${X} ${Y+57*LS*.8}) scale(${1+sqA*.07} ${1-sqA*.10}) translate(${-X} ${-Y-57*LS*.8})`,kRed(X,Y,LS,0));
   let v=sg(t,1.46,1.72,E.io),fall=E.in2(clamp((t-1.74)/.18)),ty=DY-120*(1-fall);
   if(t<1.92)o+=P(morph(D.b[1],[257,by,s,0,0],D.d,[DX+16*(1-fall),ty,LS*KS,961,914],v),mixc(LEMON,SUN,v));
   else{let q=S(clamp((t-1.92)/.24)*PI);o+=G(`translate(${n(DX)} ${n(DY+42)}) scale(${1+q*.13} ${1-q*.16}) translate(${n(-DX)} ${n(-DY-42)})`,kYel(X,Y,LS))}
   o+=burst(DX+6,DY+4,t,1.92,62,104,[BLUE,SUN,'#ff9bb2'],10,.32);
  }
  return bg+o+letters(t,2.0)}},
{n:'谁关的灯',d:3.6,ev:[[1.15,'click'],[2.02,'whoosh'],[2.18,'thud'],[2.3,'tick'],[2.4,'tick'],[2.5,'tick']],
 say:'黑屏里四只眼睛。灯一开，发现 Kiko 把黄块装反了，赶紧踢回去。',
 f(t){const gy=612;let on=t>=1.15,bg=R(0,0,360,700,on?MILK:INK),o='';
  let look=key(t,[[0,0],[.35,0],[.45,1],[.78,1],[.86,-1],[1.15,-1]]),bl=(t>.22&&t<.29)||(t>.62&&t<.68);
  if(!on){const ey=(cx,cy,sg_,b)=>[0,1].map(i=>b?R(cx+(i?14:-14)*1.1-8+sg_*7,cy-3,16,6,MILK,3):R(cx+(i?14:-14)*1.1-6+sg_*7,cy-11,12,22,MILK,6)).join('');
   return bg+ey(92,gy-100,look,bl)+ey(268,gy-100,look>0?-1:look<0?-1:0,t>.5&&t<.57)}
  let froz=t<1.72,settle=sg(t,2.25,2.5),kp=sg(t,1.86,2.0,E.in2)*(1-sg(t,2.05,2.25));
  let bump=S(clamp((t-2.18)/.24)*PI);
  o+=G(`translate(${X} ${Y+92}) scale(${1+bump*.03} ${1-bump*.045}) translate(${-X} ${-Y-92})`,kRed(X,Y,LS));
  o+=burst(DX+6,DY+4,t,2.18,62,104,[BLUE,RED,'#ff9bb2'],10,.32);
  let jx=froz?kick(t,1.15,5,.3):0,s=.96;
  let pa=froz?BRAKE:mix(BRAKE,STAND,sg(t,1.72,1.9)),pb=froz?flip(POSE[BRAKE]):mix(flip(POSE[BRAKE]),STAND,sg(t,1.72,1.84));
  if(kp>0)pb=mix(pb,flip(POSE[RUN]),kp);if(t>2.25){pa=mix(STAND,WAVE,settle);pb=mix(STAND,WAVE,settle)}
  if(t>2.6){pa=mix(pa,wave((t-2.6)*13),sg(t,2.6,2.7))}
  o+=ch(0,{x:86+jx,y:gy,foot:1,s,pose:pa,mood:froz?2:t<2.18?2:1,lx:froz?3:t<2.0?5:0,ly:t<2.2&&!froz?-1:0,blink:t>1.42&&t<1.49});
  o+=ch(1,{x:276-jx,y:gy,foot:1,s,pose:pb,mood:froz?2:t<2.02?2:t>2.55?3:1,lx:froz?-3:0,r:-kp*9,blink:t>1.42&&t<1.49});
  /* wrong place: upside down on the floor between them */
  let fl=clamp((t-2.02)/.16),wx_=lerp(186,DX,E.out2(fl)),wy_=lerp(gy-41,DY,fl)-S(fl*PI)*46,wr=lerp(-158,0,E.out2(fl));
  if(t<2.18)o+=G(`translate(${n(wx_)} ${n(wy_)}) rotate(${n(wr)}) scale(${LS*KS}) translate(-961 -914)`,P(D.d,SUN));
  else o+=G(`translate(${n(DX)} ${n(DY)}) scale(${1+bump*.10}) translate(${n(-DX)} ${n(-DY)})`,kYel(X,Y,LS));
  return bg+o+letters(t,2.28,.04,18)}},
{n:'跷跷板',d:3.9,ev:[[.52,'thud'],[.56,'whoosh'],[1.72,'boom'],[2.36,'pop'],[2.45,'tick'],[2.55,'tick'],[2.65,'tick']],
 say:'Hana 砸下来，Kiko 飞出屏幕。停一秒，黄色铺满全屏，再收成一颗。',
 f(t){const gy=600,pv=[180,gy-34];let bg=R(0,0,360,700,SKY),o='';
  const hit=.52;let ang=key(t,[[0,12],[hit,12],[hit+.07,-13,E.out],[hit+.2,-11],[1.72,-11],[1.78,-11]]);
  let rad=ang*PI/180,end=s=>[pv[0]+s*98*Math.cos(rad)-S(rad)*-9,pv[1]+s*98*S(rad)-9];
  const flood=t>=1.72;
  if(t<1.95){
   o+=R(0,gy,360,110,'#74cfa4');
   o+=P(`M${pv[0]-26} ${gy}L${pv[0]} ${gy-34}L${pv[0]+26} ${gy}Z`,RED,'stroke="'+RED+'" stroke-width="8" stroke-linejoin="round"')+G(T(pv[0],pv[1]-4,ang),R(-134,-7,268,14,BLUE,7));
   let L_=end(-1),R_=end(1);
   /* Hana falls in */
   let py=t<hit?lerp(-140,end(-1)[1],E.in2(clamp((t-.12)/(hit-.12)))):L_[1],sq=S(clamp((t-hit)/.22)*PI)*.24,up=sg(t,.95,1.1),fear=sg(t,1.5,1.6);
   o+=ch(0,{x:L_[0]+2,y:py,foot:1,s:1.02,sy:1-sq,sx:1+sq*.7,pose:t<hit?JUMP:mix(mix(JUMP,STAND,sg(t,hit+.05,.8)),JUMP,fear),mood:t<.95?1:2,ly:-7*up,lx:4*up,blink:t>1.22&&t<1.29});
   /* Kiko waits, then leaves the screen */
   if(t<hit){let ex=sg(t,.25,.4);o+=ch(1,{x:R_[0]-2,y:R_[1],foot:1,s:1.02,pose:mix(WAVE,STAND,ex),mood:t<.28?0:2,ly:-6*ex,lx:-5*ex})}
   else if(t<.9){let u=(t-hit)/.26;o+=ch(1,{x:R_[0]-2-20*u,y:R_[1]-80-E.lin(u)*760,s:1.02,sx:.86,sy:1.18,pose:JUMP,mood:2})+[-34,0,34].map((q,i)=>{let y0=R_[1]-20-u*620;return y0<-200?'':L(`M${n(R_[0]+q-20*u)} ${n(y0+90)}V${n(Math.min(gy-60,y0+90+190*Math.min(1,u*3)))}`,6,'#fff')}).join('')}
   /* falling shadow warns */
   let sh=sg(t,1.32,1.72,E.in2);if(sh>0)o+=`<ellipse cx="232" cy="${gy+24}" rx="${n(20+74*sh)}" ry="${n(4+9*sh)}" fill="#4faf86"/>`;
   if(t>1.56&&!flood)o+=ch(1,{x:232,y:lerp(-160,gy-60,E.in2((t-1.56)/.16)),s:1.02,sx:.84,sy:1.22,pose:JUMP,mood:1})
  }
  if(flood){let g=sg(t,1.72,1.94,E.out),c=C(232,gy-50,g*760,LEMON);if(t<1.96)o+=c;
   if(t>=1.95){let u=sg(t,2.02,2.36,E.io);bg=R(0,0,360,700,MILK);o=kRed(X,Y,LS);
    let sc=lerp(20,1,u)*LS*KS;let q=S(clamp((t-2.36)/.24)*PI);
    if(t<2.02)o+=R(0,0,360,700,LEMON);
    else o+=G(`translate(${n(DX)} ${n(DY)}) rotate(${n((1-u)*-120)}) scale(${n((sc*(1-q*.10))*1e4)/1e4}) translate(-961 -914)`,P(D.d,mixc(LEMON,SUN,u)));
    o+=burst(DX+6,DY+4,t,2.36,62,104,[BLUE,RED,'#ff9bb2'],10,.32)}}
  return bg+o+(t>2.3?letters(t,2.4):'')}},
{n:'贴着镜头',d:3,ev:[[.32,'tick'],[.98,'pop'],[1.05,'whoosh'],[1.92,'thud'],[2.1,'tick'],[2.2,'tick'],[2.3,'tick']],
 say:'满屏是柠檬的脸。它发现你了，镜头一退，它就站在 K 的缺口里。',
 f(t){let bg=R(0,0,360,700,MILK);
  /* one continuous shot: only the camera scale changes */
  const s0=.97;let z=key(t,[[0,8.4],[.95,8.8,E.lin],[1.02,9.2],[1.5,.94,E.io],[1.62,1]]),cu=sg(t,1.02,1.5),cx=lerp(DX,X,cu),cy=lerp(DY,350,cu);
  let lx=key(t,[[0,0],[.28,0],[.36,-5],[.60,-5],[.68,5],[.88,5],[.95,0]]),bl=(t>.14&&t<.21)||(t>.61&&t<.66);
  let tuck=sg(t,1.74,1.90,E.in2),m=sg(t,1.76,1.94,E.io),o=kRed(X,Y,LS);
  let hi=S(clamp((t-1.5)/.26)*PI)*7;
  if(t<1.76){o+=ch(1,{x:DX,y:DY-hi,s:s0,pose:mix(REST,WAVE,sg(t,1.45,1.6)),mood:t<.95?0:t<1.42?2:1,lx,blink:bl})}
  else if(t<1.95){o+=G(T(DX,DY,0,s0),limbs(1,WAVE,Math.max(.01,1-tuck)))+P(morph(D.b[1],[DX,DY,s0,0,0],D.d,[DX,DY,LS*KS,961,914],m),mixc(LEMON,SUN,m))+(m<.5?G(T(DX,DY,0,s0*(1-m)),face(1,1)):'')}
  else{let q=S(clamp((t-1.94)/.24)*PI);o+=G(`translate(${n(DX)} ${n(DY)}) scale(${1+q*.10}) translate(${n(-DX)} ${n(-DY)})`,kYel(X,Y,LS))}
  o+=burst(DX+6,DY+4,t,1.94,62,104,[BLUE,RED,'#ff9bb2'],10,.32);
  return bg+G(`translate(180 350) scale(${n(z*1e3)/1e3}) translate(${n(-cx)} ${n(-cy)})`,o)+letters(t,2.02)}},
{n:'踩着鼓点',d:2.9,ev:[[0,'kick'],[.22,'hat'],[.44,'kick'],[.66,'hat'],[.88,'kick'],[1.1,'hat'],[1.32,'kick'],[1.43,'hat'],[1.54,'kick'],[1.76,'boom'],[1.98,'tick'],[2.08,'tick'],[2.18,'tick']],
 say:'鞋、叶子、眨眼、挥手，八个特写一拍一个，最后一拍是 K。',
 f(t){const b=.22,i=Math.floor(t/b+1e-6),u=clamp((t-i*b)/b),e=E.out(clamp(u*1.7));const bgs=[PINK,'#c4eaff',ORG,LEMON,BLUE,'#74e1bd',PINK,MILK];
  const one=[
   ()=>G(T(168,lerp(90,430,E.in2(clamp(u*2.4))),0,9.5,9.5*(1-S(clamp((u-.42)*2)*PI)*.12)),shoe(0))+R(0,512,360,200,'#ff9bb2'),
   ()=>G(T(180,360,lerp(-55,8,E.back(u)),6.4),G('translate(14 46)',P(D.leaf,LEAF)))+C(180,840,340,LEMON),
   ()=>G(T(180,350,0,10.5),face(0,u>.35&&u<.7?4:0,0,0,0)),
   ()=>G(T(180,430,lerp(-26,24,S(u*PI)),15),L('M0 3L2 40',7,BLK)+P(D.hand,BLK)),
   ()=>G(T(180,350,lerp(-70,20,E.out(u)),2.9),P(D.b[0],ORG)),
   ()=>ch(1,{x:lerp(-80,180,e),y:350,s:2.1,pose:run(t*26),mood:1,r:-6}),
   ()=>ch(0,{x:180,y:lerp(560,340,E.out(u)),s:2.1,pose:JUMP,mood:1}),
  ];
  if(i<6)return R(0,0,360,700,bgs[i])+one[i]();
  if(t<1.76){let half=t<1.54;return half?R(0,0,360,700,PINK)+ch(0,{x:180,y:lerp(520,350,E.out(clamp((t-1.32)/.2))),s:2.1,pose:JUMP,mood:1}):R(0,0,360,700,SKY)+ch(1,{x:180,y:lerp(520,350,E.out(clamp((t-1.54)/.2))),s:2.1,pose:JUMP,mood:1})}
  let v=sg(t,1.76,1.92,E.out),q=S(clamp((t-1.92)/.22)*PI);
  return R(0,0,360,700,MILK)+burst(X,Y,t,1.80,100,172,[BLUE,SUN,RED],14,.36)+logo(X,Y,LS*(lerp(1.9,1,v)-q*.05),lerp(-14,0,v))+letters(t,1.95,.035)}},
{n:'探个头',d:1.5,ev:[[.1,'pop'],[.24,'pop'],[1.0,'tick']],
 say:'短版。标志一开始就在，两位从后面冒出来打个招呼。每次开游戏都不烦。',
 f(t){let a=sg(t,.08,.34,E.back)*(1-sg(t,.98,1.14,E.in)),b=sg(t,.22,.48,E.back)*(1-sg(t,1.04,1.2,E.in));let p=wave(t*22);
  const A=clamp(a,0,1.2),B=clamp(b,0,1.2),show=t>.08&&t<1.2;
  return R(0,0,360,700,MILK)+(show?ch(0,{x:lerp(140,118,A),y:lerp(262,180,A),s:lerp(.26,.9,A),r:-9*a,pose:wave(t*20,JUMP),mood:1})+ch(1,{x:lerp(222,284,B),y:lerp(322,268,B),s:lerp(.26,.72,B),r:16*b,pose:p,mood:t>.7&&t<.95?3:0}):'')+logo(X,Y,LS)+word(X,WY,WW)}}
];
const cross=(x,y,t,c=RED)=>[...Array(8)].map((_,i)=>{let a=i/8*TAU,u=E.out(t),v=E.out(clamp(t*1.6-.6));return u-v<.02?'':L(`M${n(x+Math.cos(a)*lerp(10,44,v))} ${n(y+S(a)*lerp(10,44,v))}L${n(x+Math.cos(a)*lerp(10,44,u))} ${n(y+S(a)*lerp(10,44,u))}`,6,[SUN,BLUE,RED,'#ff9bb2'][i%4])}).join('');
const zed=(x,y,t,c=BLUE)=>[0,1,2].map(i=>{let u=(t/2.4+i/3)%1,s=.5+u*.8;return G(T(x+u*30+S(u*9)*4,y-u*56,0,s*Math.min(1,(1-u)*4)),L('M-7 -8H7L-7 8H7',4.5,c))}).join('');
/* animated stickers: view -110 -112 220 220, loop d seconds */
const STK=[
{n:'Hello!',c:MILK,d:1.2,f:t=>ch(0,{y:80,foot:1,pose:wave(t*TAU/.6),mood:1,r:S(t*TAU/1.2)*4})},
{n:'Zoom!',c:SKY,d:.9,f:t=>[0,1,2].map(i=>{let u=(t/.45+i/3)%1;return L(`M${n(-60-u*40)} ${-26+i*28}h-${n(34*(1-u))}`,6,'#fff')}).join('')+ch(1,{y:-4-Math.abs(S(t*TAU/.45))*10,r:9,pose:run(t*TAU/.45),mood:1})},
{n:'Boing!',c:PINK,d:.8,f:t=>{let u=t/.8,h=4*u*(1-u),q=u<.12?1-u/.12:u>.9?(u-.9)/.1:0;return`<ellipse cx="0" cy="88" rx="${n(48-h*20)}" ry="6" fill="#f08fae"/>`+ch(1,{y:86-h*52,foot:1,s:.9,sy:1-q*.22,sx:1+q*.16,pose:mix(REST,JUMP,clamp(h*2.2)),mood:h>.4?1:0})}},
{n:'Zzz',c:'#c9c4ff',d:2.4,f:t=>{let b=S(t*TAU/2.4);return ch(0,{y:72,foot:1,pose:REST,mood:4,sy:1+b*.03,sx:1-b*.02,r:-5})+zed(46,-26,t)}},
{n:'High five!',c:MILK,d:1.4,f:t=>{let u=t/1.4,hit=u<.35?E.in2(u/.35):1-sg(u,.55,.95,E.io),h=clamp(hit),pp=(sd)=>{let q=mix(STAND,JUMP,h);let i=sd>0?1:0;q.a[i]=[sd*lerp(60,58,h),lerp(26,-48,h),sd*lerp(110,12,h),sd*62,lerp(18,-14,h)];q.f=POSE[WAVE].f;return q};let y=84-S(clamp((u-.12)/.46)*PI)*24;
  return ch(0,{x:lerp(-54,-43,h),y,foot:1,s:.68,pose:pp(1),mood:1,r:h*5})+ch(1,{x:lerp(54,43,h),y,foot:1,s:.68,pose:pp(-1),mood:1,r:-h*5})+(u>.35&&u<.68?cross(0,-20-24*.8,(u-.35)/.33):'')}},
{n:'Dance!',c:'#c9c4ff',d:1.6,f:t=>{let b=Math.floor(t/.4)%4,u=E.out(clamp((t%.4)/.16)),q=[RUN,JUMP,flip(POSE[RUN]),WAVE],p=mix(q[(b+3)%4],q[b],u);return ch(0,{y:2-S(clamp((t%.4)/.4)*PI)*8,s:.95,pose:p,mood:b%2?3:1,r:[-9,0,9,0][b]*u})}},
{n:'LOL',c:SKY,d:1.2,f:t=>{let k=S(t*TAU*5)*2.4;return ch(1,{x:k,y:78,foot:1,r:-8+S(t*TAU/1.2)*8,pose:mix(REST,STAND,.4),mood:1,sy:1+S(t*TAU*5)*.025})+[0,1].map(i=>{let u=(t/1.2*2+i/2)%1;return G(T((i?58:-58)+(i?1:-1)*u*22,-10+u*u*46,(i?-30:30),.8*(1-u*.5)),P('M0 -9C5 -2 7 1 7 5A7 7 0 0 1 -7 5C-7 1 -5 -2 0 -9Z','#fff'))}).join('')}},
{n:'Peekaboo',c:'#74e1bd',d:2,f:t=>{let a=t<1?sg(t,.1,.45,E.back):1-sg(t,1.55,1.8,E.in);return `<clipPath id="pk"><path d="M-140 -140H140V70H-140Z"/></clipPath><g clip-path="url(#pk)">`+ch(1,{y:lerp(150,34,a),r:lerp(20,0,a),pose:JUMP,mood:t>.8&&t<1.2?3:0})+'</g>'+R(-115,62,230,34,'#fff6e4',8)+many2(10,i=>C(-103+i*23,62,11.6,'#fff6e4'))}},
{n:'Oops',c:'#ffccaa',d:1.8,f:t=>{let u=t/1.8,f=E.in2(clamp((u-.2)/.2)),bk=sg(u,.75,.95),r=lerp(0,86,f)*(1-bk);return ch(0,{x:lerp(0,14,f*(1-bk)),y:lerp(0,34,f*(1-bk)),s:.92,r,pose:u<.2?walk(t*18):mix(BRAKE,STAND,bk),mood:2,blink:u>.5&&u<.55})+(u>.4&&u<.6?cross(60,66,(u-.4)/.2):'')}},
{n:'Ta-da!',c:PINK,d:1.8,f:t=>{let u=sg(t,.1,.5,E.back)*(1-sg(t,1.55,1.75));return[...Array(7)].map((_,i)=>{let a=-PI+PI*i/6;return star(Math.cos(a)*88*u,6+S(a)*88*u,(13+3*S(t*9+i))*clamp(u*2),[SUN,'#fff',BLUE][i%3],t*60)}).join('')+ch(1,{y:78,foot:1,s:.9,pose:mix(REST,JUMP,clamp(u)),mood:1})}},
{n:'Spin!',c:'#74e1bd',d:1.2,f:t=>{let u=E.io(clamp(t/.9));return ch(0,{y:0,s:.95,r:u*360,pose:JUMP,mood:u>.05&&u<.95?1:0})}},
{n:'Bye!',c:PINK,d:2,f:t=>{let x=t<1.1?lerp(0,14,t/1.1):lerp(14,190,E.in2((t-1.1)/.9));return ch(1,{x:t<.2?lerp(-190,0,E.out(t/.2)):x,y:2-Math.abs(S(t*14))*5,s:.9,pose:t<1.1?wave(t*15):run(t*22),mood:1,r:t>1.1?10:0})}}];
function many2(k,f){return[...Array(k)].map((_,i)=>f(i)).join('')}
/* the logo never changes; only the two friends move around it. view 300x300 */
const LCX=150,LCY=172,TS=1.5;const lg=(dy=0)=>logo(LCX,LCY+dy,TS);
const THE=[
{n:'午休',c:'#c9c4ff',d:2.4,f:t=>{let b=S(t*TAU/2.4);return lg()+ch(1,{x:113,y:89-b*1.2,s:.52,pose:REST,mood:4,sy:1+b*.03})+ch(0,{x:206,y:90+b,s:.5,r:8,pose:mix(REST,WAVE,0),mood:0,lx:-5,blink:t>1.9&&t<2})+zed(132,62,t)}},
{n:'推不动',c:PINK,d:1.6,f:t=>{let k=S(t*TAU*2);return ch(0,{x:43+k*1.5,y:178,s:.62,r:14,pose:(()=>{let p=run(t*TAU*2.5);p={a:[[46,-2,70,40,-14],[62,10,84,52,18]],f:p.f};return p})(),mood:4})+lg()+ch(1,{x:206,y:86-Math.abs(S(t*TAU*1.25))*10,s:.52,pose:wave(t*TAU*2.5,JUMP),mood:1})+[0,1].map(i=>{let u=(t/.8+i/2)%1;return G(T(22-u*20,130+u*u*30,40,.7*(1-u)),P('M0 -9C5 -2 7 1 7 5A7 7 0 0 1 -7 5C-7 1 -5 -2 0 -9Z',SKY))}).join('')}},
{n:'躲猫猫',c:MILK,d:3,f:t=>{let a=t<1.5?sg(t,.3,.6,E.back):1-sg(t,1.6,1.8);let lk=t<1.6?(S(t*2.1)>0?-6:-6):6;return ch(1,{x:lerp(206,246,a),y:206,s:.5,r:14*a,pose:JUMP,mood:t>.9&&t<1.4?3:1})+lg()+ch(0,{x:112,y:88,s:.5,pose:t>1.65&&t<2.6?WAVE:REST,mood:t>1.65&&t<2.5?2:0,lx:lk,blink:t>1&&t<1.1})}},
{n:'举高高',c:SKY,d:1,f:t=>{let h=Math.abs(S(t*TAU))*12,q=S(t*TAU*2);let up={a:POSE[JUMP].a,f:walk(t*TAU).f};return ch(0,{x:98,y:272,foot:1,s:.62,pose:up,mood:1,r:q*2})+ch(1,{x:202,y:272,foot:1,s:.62,pose:up,mood:1,r:-q*2})+logo(150,116-h*.5,1.42,S(t*TAU)*3)}},
{n:'荡秋千',c:'#74e1bd',d:2,f:t=>{let a=S(t*TAU/2)*26;const p={a:[[-24,-74,0,-52,-22],[24,-74,0,52,-22]],f:mix(POSE[JUMP],flip(POSE[RUN]),.5+.5*S(t*TAU/2)).f};return lg()+G(T(228,132,a),ch(1,{x:0,y:41,s:.54,pose:p,mood:1}))+ch(0,{x:112,y:88,s:.5,pose:wave(t*TAU*2),mood:0,lx:5,ly:1})}},
{n:'轮流跳',c:'#ffccaa',d:1.4,f:t=>{let j=o=>{let u=((t/.7)+o)%1;return 4*u*(1-u)};let a=j(0),b=j(.5);const f=(l,x,y,h)=>ch(l,{x,y:y-h*27,foot:1,s:.5,sy:1-(h<.1?.15*(1-h*10):0),pose:mix(REST,JUMP,clamp(h*2)),mood:h>.5?1:0});return lg()+f(0,112,110,a)+f(1,212,110,b)}}];
/* comics */
const tx=(x,y,s,t,c=INK,w=600,a='middle')=>`<text x="${x}" y="${y}" font-family="Fredoka,sans-serif" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${c}">${t}</text>`;
const say=(x,y,w,t,tx_,ty_,big=22)=>P(`M${tx_-10} ${y+20}L${tx_} ${ty_}L${tx_+12} ${y+20}Z`,'#fff')+R(x-w/2,y-24,w,48,'#fff',24)+tx(x,y+8,big,t);
const pn=(bg,g,s)=>R(0,0,300,300,bg)+R(0,236,300,64,g)+s;
const COM=[
{n:'数到三',p:[
 pn(SKY,'#74cfa4',ch(0,{x:78,y:246,foot:1,s:.7,pose:WAVE,mood:0,lx:4})+ch(1,{x:222,y:246,foot:1,s:.7,pose:BRAKE,mood:1})+say(108,48,150,'On three!',92,104)),
 pn(SKY,'#74cfa4',ch(0,{x:88,y:246,foot:1,s:.8,pose:WAVE,mood:2,lx:5})+say(92,48,100,'One…',90,104)+[0,1,2].map(i=>L(`M${182-i*8} ${166+i*26}H${244-i*4}`,7,'#fff')).join('')+[0,1,2].map(i=>C(176+i*24,240-i*5,14-i*3,'#fff')).join('')+ch(1,{x:318,y:176,s:.8,pose:RUN,mood:1,r:8})),
 pn(SKY,'#74cfa4',ch(0,{x:222,y:246,foot:1,s:.7,pose:REST,mood:4,lx:-4})+ch(1,{x:78,y:246,foot:1,s:.7,pose:JUMP,mood:1})+say(110,46,160,'Did I win?',82,100))]},
{n:'别吵醒它',p:[
 pn('#c9c4ff','#a79ff2',ch(1,{x:214,y:240,foot:1,s:.76,pose:REST,mood:4,r:5})+zed(240,158,.75)+ch(0,{x:72,y:246,foot:1,s:.66,pose:RUN,mood:3,r:-4})),
 pn(PINK,'#ff9bb2',ch(0,{x:108,y:246,foot:1,s:.95,pose:JUMP,mood:1})+say(94,46,150,'HELLO!!',106,110,28)+G('translate(238 -26)',limbs(1,POSE[JUMP]))+[0,1,2].map(i=>L(`M${206+i*26} ${92+i%2*10}V${168+i%2*14}`,7,'#fff')).join('')),
 pn('#c9c4ff','#a79ff2',ch(0,{x:150,y:252,foot:1,s:.86,pose:REST,mood:4,ly:2})+ch(1,{x:152,y:106,s:.7,pose:REST,mood:4,r:-6})+zed(190,78,1.3))]},
{n:'多少款',p:[
 pn(PINK,'#ff9bb2',ch(0,{x:80,y:246,foot:1,s:.7,pose:WAVE,mood:1})+ch(1,{x:220,y:246,foot:1,s:.7,pose:REST,mood:0,lx:-4})+say(150,46,262,'Guess how many games?',98,104,21)),
 pn(PINK,'#ff9bb2',ch(0,{x:80,y:246,foot:1,s:.7,pose:REST,mood:3,lx:4})+ch(1,{x:220,y:246,foot:1,s:.7,pose:WAVE,mood:0})+say(212,46,104,'Two?',214,98,24)),
 R(0,0,300,300,BLUE)+many2(100,i=>{let x=24+(i%10)*28,y=24+Math.floor(i/10)*28;return R(x-11,y-11,22,22,[RED,SUN,PINK,MILK,'#74e1bd'][(i*7+Math.floor(i/10)*3)%5],7)})+ch(0,{halo:1,x:78,y:286,foot:1,s:.68,pose:JUMP,mood:1})+ch(1,{halo:1,x:222,y:286,foot:1,s:.68,pose:BRAKE,mood:2,ly:-6})]}];
/* twelve more stickers. arms that must sit in front of the body are drawn on top */
const HEART='M0 13C-21 -2 -17 -19 -6 -18C-2 -18 0 -15 0 -12C0 -15 2 -18 6 -18C17 -19 21 -2 0 13Z';
const HIDE={a:[[-8,4,0,-14,4],[8,4,0,14,4]],f:POSE[WAVE].f};
const onto=(o,s)=>G(T(o.x||0,o.y||0,o.r||0,(o.s||1)*(o.sx||1),(o.s||1)*(o.sy||1)),o.foot?G('translate(0 -80)',s):s);
const armF=(sx,sy,ux,uy,hx,hy,a)=>L(armD(sx,sy,ux,uy,hx,hy,a),7,BLK)+G(T(hx,hy,a),P(D.hand,BLK));
const wf=(l,o,s)=>ch(l,{pose:HIDE,...o})+onto(o,s);
const heart=(x,y,s,c='#ff5470',r=0)=>G(T(x,y,r,s),P(HEART,c));
const drop=(x,y,s)=>G(T(x,y,0,s),P('M0 -9C5 -2 7 1 7 5A7 7 0 0 1 -7 5C-7 1 -5 -2 0 -9Z','#4fa8ff'));
const env=(x,y,s,r)=>G(T(x,y,r,s),R(-13,-18,26,36,'#e02424',4)+P('M-13 -14Q0 3 13 -14V-18H-13Z','#b81717')+C(0,-3,5,LEMON));
STK.push(
{n:'Thank you!',z:'谢谢',c:SKY,d:1.8,f:t=>{let b=sg(t,.1,.45)*(1-sg(t,1.05,1.4)),o={y:80,foot:1,s:.95,sy:1-b*.13,r:b*5,mood:1};return wf(1,o,armF(-46,6,-42,34,-7,30,20)+armF(46,6,42,34,7,30,-20))+[0,1,2].map(i=>{let u=(t/1.8+i/3)%1;return heart([-66,66,-54][i]+S(u*9)*4,20-u*92,.8*Math.min(1,(1-u)*4)*Math.min(1,u*6),i%2?'#ff9bb2':'#ff5470')}).join('')}},
{n:'Love you',z:'爱你',c:PINK,d:1.2,f:t=>{let k=Math.pow(Math.abs(S(t*TAU/1.2)),3),o={y:80,foot:1,mood:1,r:S(t*TAU/1.2)*3};return wf(0,o,heart(0,43,1.45+k*.24,'#ffc2d4')+armF(-34,6,-58,32,-23,44,60)+armF(34,6,58,32,23,44,-60))}},
{n:'OK!',z:'好的',c:MILK,d:1.4,f:t=>{let u=sg(t,.1,.4,E.back)*(1-sg(t,1.15,1.35)),o={a:[[-9,-64,62,-74,-44],[9,-64,-62,74,-44]],f:POSE[WAVE].f};return ch(0,{y:88,foot:1,s:.94,pose:mix(STAND,o,clamp(u)),mood:t>.4&&t<1.1?3:0,sy:1-S(clamp((t-.05)/.2)*PI)*.1})}},
{n:'Nooo…',z:'呜呜呜',c:'#abdeff',d:1.2,f:t=>{let s=S(t*TAU/.6)*1.5;return`<ellipse cx="0" cy="84" rx="${n(76+S(t*TAU/1.2)*4)}" ry="10" fill="#4fa8ff"/>`+ch(0,{x:s,y:80,foot:1,pose:REST,mood:4})+onto({x:s,y:80,foot:1},[-1,1].map(d=>P(`M${d*10-4} 2H${d*10+4}Q${d*16+4} 30 ${d*22+5} 62H${d*22-7}Q${d*14-4} 28 ${d*10-4} 2Z`,'#4fa8ff')).join(''))+[0,1,2,3].map(i=>{let u=(t/1.2*2+i/4)%1,d=i%2?1:-1;return drop(d*(50+u*34),10-S(u*PI)*34+u*40,.9*(1-u*.4))}).join('')}},
{n:'Hug!',z:'抱抱',c:'#ffccaa',d:1.6,f:t=>{let q=sg(t,.05,.4,E.back)*(1-sg(t,1.35,1.55)),k=S(clamp((t-.4)/.9)*TAU*1.5)*2.5*(t>.4&&t<1.3?1:0),A={x:lerp(-62,-34,q),y:82,foot:1,s:.74,r:7*q+k,mood:q>.5?1:0},B={x:lerp(62,34,q),y:82,foot:1,s:.74,r:-7*q+k,mood:q>.5?1:0};
  let pa={a:[POSE[REST].a[0],[8,4,0,14,4]],f:POSE[WAVE].f},pb={a:[[-8,4,0,-14,4],POSE[REST].a[1]],f:POSE[WAVE].f};
  return ch(1,{...B,pose:pb})+ch(0,{...A,pose:pa})+onto(A,armF(26,16,48,36,lerp(66,74,q),lerp(12,26,q),80))+onto(B,q>.5?'':armF(-30,16,-48,30,-66,12,-60))+(q>.5?heart(0,-54-S((t-.4)*3)*6,1.1*clamp((q-.5)*3)):'')}},
{n:'Monday…',z:'不想上班',c:'#c9c4ff',d:1.6,f:t=>{let ph=t*TAU/1.6,o={x:0,y:84,foot:1,s:.88,r:7,sy:.95+Math.abs(S(ph))*.03,mood:4,pose:{a:[[-52,46,190,-60,24],[52,46,170,60,24]],f:walk(ph).f}};return G(T(6+S(ph)*4,-76),C(-20,6,14,'#7f79a8')+C(0,-3,19,'#7f79a8')+C(22,6,14,'#7f79a8')+R(-34,6,70,15,'#7f79a8',7))+[0,1,2,3,4].map(i=>{let u=(t/.8+i*.37)%1;return L(`M${-28+i*15} ${n(-50+u*22)}v7`,3.5,'#4fa8ff')}).join('')+ch(1,o)+onto(o,G('translate(53 50)',L('M-7 1V-5Q0 -11 7 -5V1',3.5,'#7a4a2a')+R(-16,0,32,23,'#a8683c',5)+R(-3,8,6,6,LEMON,1)))}},
{n:'Happy birthday!',z:'生日快乐',c:'#74e1bd',d:1.6,f:t=>{let k=S(t*TAU/.8),o={y:66,foot:1,s:.9,mood:1,pose:wave(t*TAU/.8,JUMP),r:k*3};return [...Array(12)].map((_,i)=>{let u=(t/1.6+i*.29)%1;return G(T(-98+i*18,-106+u*170,u*360+i*40,1),R(-4,-2.5,8,5,[RED,BLUE,SUN,'#fff'][i%4],1.5))}).join('')+ch(0,o)+G('translate(0 58)',R(-46,0,92,30,'#fff',9)+P('M-46 9V8Q-46 0 -37 0H37Q46 0 46 8V9Q38 20 31 9Q23 20 15 9Q8 20 0 9Q-8 20 -15 9Q-23 20 -31 9Q-38 20 -46 9Z','#ff9bb2')+R(-4,-20,8,20,BLUE,2)+G(T(0,-22,k*8,1,1+S(t*TAU*4)*.15),P('M0 -15Q9 -4 0 1Q-9 -4 0 -15Z','#ffaf18')))}},
{n:'You got this!',z:'加油',c:SKY,d:.9,f:t=>{let k=(1+S(t*TAU/.9))/2,p={a:[[-66,lerp(30,-58,k),-24,-64,lerp(24,-8,k)],[66,lerp(-58,30,k),24,64,lerp(-8,24,k)]],f:POSE[WAVE].f},o={y:82-Math.abs(S(t*TAU/.9))*8,foot:1,s:.92,mood:1,r:(k-.5)*10,pose:p};return ch(1,o)+onto(o,[0,1].map(i=>G(T(p.a[i][0]+(i?4:-4),p.a[i][1]-9,t*200),[...Array(9)].map((_,j)=>L(`M0 0L${n(Math.cos(j*TAU/9)*17)} ${n(S(j*TAU/9)*17)}`,7,j%2?RED:'#ff9bb2')).join(''))).join(''))}},
{n:'Hmph!',z:'哼',c:'#ffccaa',d:1.4,f:t=>{let o={y:82,foot:1,mood:4,lx:-6,ly:-2,r:-4+S(t*TAU/.7)*1.4,sy:1+S(t*TAU/.7)*.015};return wf(0,o,armF(38,12,44,36,-10,31,-80)+armF(-38,12,-44,38,12,37,80))+[-1,1].map(d=>{let u=(t/.7)%1;return[0,1].map(i=>C(d*(66+u*26+i*9),-54-u*12+i*7,(9-i*3)*(1-u)+1,'#fff')).join('')}).join('')}},
{n:'Huh?',z:'嗯？',c:LEMON,d:1.6,f:t=>{let u=sg(t,.15,.5,E.back)*(1-sg(t,1.35,1.55)),q=clamp(u,0,1.2);return ch(0,{x:-14,y:82,foot:1,s:.92,r:-11*q,mood:2,lx:4*q,ly:-4*q,pose:mix(STAND,REST,.3),blink:t>.9&&t<.98})+(q>.02?G(T(70,-56,12+S(t*TAU/.8)*6,q),L('M-13 -14Q-12 -29 2 -29Q17 -28 16 -14Q15 -5 2 0V9',10,BLUE)+C(2,26,6.5,BLUE)):'')}},
{n:'Coffee first',z:'先喝一口',c:MILK,d:2.2,f:t=>{let u=sg(t,.5,.85)*(1-sg(t,1.5,1.85)),o={y:82,foot:1,mood:u>.5?1:t>1.85?3:4,r:-4*u,blink:0},mx=lerp(30,6,u),my=lerp(34,21,u);return wf(0,o,armF(-38,12,-50,34,-30,38,150)+G(T(mx,my,-22*u,1),L('M13 -5Q25 -5 24 4Q23 12 13 11',5,BLUE)+R(-15,-13,29,30,'#fff',6)+R(-15,-13,29,8,BLUE,4))+armF(40,12,58,28,mx+20,my+10,-70))+[0,1].map(i=>{let v=(t/1.1+i/2)%1;return u>.3?'':L(`M${n(26+i*13)} ${n(6-v*34)}q6 -6 0 -12q-6 -6 0 -12`,4,mixc('#c9b99a','#fff6e4',v))}).join('')}},
{n:'Lucky you!',z:'恭喜发财',c:'#ff9bb2',d:1.6,f:t=>{let k=Math.abs(S(t*TAU/1.6)),o={y:84-k*10,foot:1,s:.9,mood:1,pose:wave(t*TAU/.8,JUMP)};return[...Array(7)].map((_,i)=>{let u=(t/1.6+i*.39)%1;return env(-92+i*31,-130+u*212,.8*Math.min(1,(1-u)*7),S(u*7+i)*24)}).join('')+ch(1,o)+onto(o,env(-74,-62,.95,-14)+env(74,-62,.95,14))}}
);
'你好呀|来啦来啦|好耶|晚安|击个掌|开心|哈哈哈|偷偷看|哎呀|搞定啦|转圈圈|拜拜'.split('|').forEach((z,i)=>STK[i].z=z);

window.KB={FILMS,STK,ch,logo,word};})();
