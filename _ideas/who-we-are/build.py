import re,shutil,os
R='/home/user/kimoplay.github.io';O='/home/user/who/out'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
shutil.copytree(R+'/assets',O+'/assets',ignore=shutil.ignore_patterns('p','stk','g','app'))
s=open(O+'/assets/js/jelly.js').read().replace('/assets/','assets/');open(O+'/assets/js/jelly.js','w').write(s)
shutil.copy('/home/user/who/src/who.js',O+'/assets/js/who.js')
home=open(R+'/index.html').read()
home=re.sub(r'\?v=\d+','',home).replace('"/assets/','"assets/')
man=re.search(r'<section class="man">.*?</section>',home,re.S).group(0)
CSS=""".who{padding:var(--s9) var(--s6) 128px;max-width:1280px;margin:0 auto}
.who .h1{margin:var(--s5) 0 var(--s4)}
.who .lead{font-size:20px;line-height:1.5;max-width:560px;margin-bottom:var(--s7)}
@media(max-width:800px){.who{padding:var(--s8) var(--s4) 112px}.who .lead{font-size:18px;margin-bottom:var(--s6)}}
"""
NOTES=[('We are KimoPlay, a tiny game studio.','#fff',6,6,-4),('Every game stars Hana and Kiko.','var(--lilac)',38,4,3),('Hana is loud. Kiko is lucky.','var(--sky)',68,10,-2),('We play every level ourselves. Many, many times.','var(--mint)',8,48,2),('Snack powered. Nap approved.','var(--cream)',40,52,-3),('Small games. Big smiles.','var(--pink)',70,56,4)]
V={
'A':('Fridge door','The studio fridge','Drag the notes and magnets around. This is where we keep the important stuff.',
""".door{position:relative;height:620px;background:#fff6e4;border-radius:48px 48px 32px 32px;border:6px solid var(--ink);overflow:hidden;touch-action:none}
.door:before{content:'';position:absolute;right:28px;top:40px;width:18px;height:200px;border-radius:9px;background:var(--ink)}
.mg{position:absolute;width:26%;padding:var(--s5);border-radius:6px;font-weight:700;font-size:22px;line-height:1.2;box-shadow:4px 6px 0 rgba(25,25,50,.15);cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none}
.mg:after{content:'';position:absolute;top:-10px;left:50%;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:var(--red);box-shadow:inset -3px -3px 0 rgba(0,0,0,.15)}
.mg:nth-child(2n):after{background:var(--blue)}
.mg.up{box-shadow:10px 16px 0 rgba(25,25,50,.18);cursor:grabbing}
.mg.ch{width:auto;padding:0;background:none!important;box-shadow:none}.mg.ch:after{display:none}
.mg.ch svg{width:150px;height:150px;overflow:visible;display:block}
@media(max-width:800px){.door{height:760px;border-radius:32px}.mg{width:44%;font-size:17px;padding:var(--s4)}.mg.ch svg{width:110px;height:110px}.door:before{display:none}}""",
 '<div class="door">'+''.join(f'<div class="mg" data-x="{x}" data-y="{y}" data-r="{r}" style="background:{c}">{t}</div>' for t,c,x,y,r in NOTES)+'<div class="mg ch" data-x="20" data-y="78" data-r="-6"><svg viewBox="-90 -190 180 200" data-l="0"></svg></div><div class="mg ch" data-x="58" data-y="80" data-r="5"><svg viewBox="-90 -190 180 200" data-l="1"></svg></div></div>',
 "WHO.A(document.getElementById('who'))"),
'B':('A day in the studio','A day at KimoPlay','Our day, hour by hour. It runs by itself, or tap an hour.',
""".day{display:grid;grid-template-columns:1fr 1fr;gap:var(--s7);align-items:center}
.clock{position:relative;aspect-ratio:1;max-width:520px;width:100%;margin:0 auto}
.clock>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.clock .pic{position:absolute;left:22%;top:22%;width:56%;height:56%;border-radius:50%;overflow:hidden;transition:background .4s}
.clock .pic svg{width:100%;height:100%}
#bc{font-weight:700;font-size:clamp(36px,4.5vw,64px);line-height:1;letter-spacing:-.03em;min-height:2.1em}
#bt{display:flex;flex-wrap:wrap;gap:var(--s2);margin-top:var(--s6)}
#bt button{background:#fff;border-radius:999px;padding:var(--s2) var(--s4);font-weight:600;font-family:Mono,monospace;font-size:14px}
#bt button.on{background:var(--ink);color:#fff}
@media(max-width:800px){.day{grid-template-columns:1fr;gap:var(--s5)}#bc{font-size:32px;min-height:2.2em}}""",
 '<div class="day"><div class="clock"><svg viewBox="-260 -260 520 520"><circle r="250" fill="#fff" stroke="#191932" stroke-width="8"/>'+''.join(f'<circle cx="{__import__("math").sin(i*0.5236)*220:.1f}" cy="{-__import__("math").cos(i*0.5236)*220:.1f}" r="{10 if i%3==0 else 5}" fill="#191932"/>' for i in range(12))+'<g id="bh"><path d="M0 0V-232" stroke="#f34b21" stroke-width="14" stroke-linecap="round"/><circle r="16" fill="#f34b21"/></g></svg><div class="pic"><svg id="bs" viewBox="-110 -112 220 220"></svg></div></div><div><p id="bc"></p><div id="bt"></div></div></div>',
 "WHO.B(document.getElementById('who'))"),
'C':('Group chat','Ask us anything','Tap a question. Hana and Kiko answer.',
""".chat{max-width:560px;margin:0 auto;background:#fff;border-radius:40px;padding:var(--s5);box-shadow:12px 16px 0 var(--lilac)}
#cl{height:420px;overflow-y:auto;display:flex;flex-direction:column;gap:var(--s3);padding:var(--s2)}
.msg{display:flex;align-items:flex-end;gap:var(--s2);max-width:85%}
.msg p{border-radius:24px 24px 24px 6px;padding:var(--s3) var(--s4);font-size:17px;line-height:1.35;font-weight:500}
.msg p b{display:block;font-size:12px;font-family:Mono,monospace;letter-spacing:.06em;text-transform:uppercase;opacity:.6;margin-bottom:2px}
.msg.l0 p{background:var(--sky)}.msg.l1 p{background:var(--lilac)}
.msg.me{align-self:flex-end}.msg.me p{background:var(--ink);color:#fff;border-radius:24px 24px 6px 24px}
.av{width:44px;height:44px;flex:none;overflow:visible}
.dots{display:inline-flex;gap:4px}.dots i{width:8px;height:8px;border-radius:50%;background:var(--ink);opacity:.4;animation:dd 1s infinite}.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes dd{50%{transform:translateY(-5px);opacity:1}}
#cq{display:flex;flex-wrap:wrap;gap:var(--s2);margin-top:var(--s4);justify-content:center}
#cq button{background:var(--pink);border-radius:999px;padding:var(--s3) var(--s4);font-weight:600;font-size:15px;transition:transform .4s cubic-bezier(.5,2.2,.4,1)}
#cq button:hover{transform:translateY(-3px) rotate(-2deg)}
@media(max-width:800px){.chat{padding:var(--s4);border-radius:32px;box-shadow:8px 12px 0 var(--lilac)}#cl{height:380px}.msg p{font-size:16px}}""",
 '<div class="chat"><div id="cl"></div><div id="cq"></div></div>',
 "WHO.C(document.getElementById('who'))"),
'D':('The recipe','How to make a KimoPlay','Our recipe, in four things. Tap them to drop them in the bowl.',
""".rec{display:grid;grid-template-columns:1.1fr 1fr;gap:var(--s6);align-items:center}
#ds{width:100%;height:auto;overflow:visible;max-width:560px;margin:0 auto}
#dc{display:flex;flex-direction:column;gap:var(--s3);align-items:flex-start}
#dc button{border-radius:999px;padding:var(--s4) var(--s6);font-weight:700;font-size:22px;border:4px solid var(--ink);transition:transform .45s cubic-bezier(.5,2.2,.4,1),opacity .3s}
#dc button:hover{transform:scale(1.05,.95) rotate(-2deg)}
#dc button.in{opacity:.3;text-decoration:line-through}
#dc button.again{background:var(--ink);color:#fff}
#dp{font-weight:700;font-size:clamp(32px,4vw,56px);line-height:1;letter-spacing:-.03em;margin-bottom:var(--s5)}
@media(max-width:800px){.rec{grid-template-columns:1fr;gap:var(--s4)}#dc button{font-size:18px;padding:var(--s3) var(--s5)}#dc{align-items:stretch}}""",
 '<div class="rec"><svg id="ds" viewBox="-300 -260 600 460" aria-label="A mixing bowl"></svg><div><p id="dp">Tap the four things to mix them.</p><div id="dc"></div></div></div>',
 "WHO.D(document.getElementById('who'))"),
}
for k,(nm,h,lead,css,body,init) in V.items():
  s=home.replace('<style>','<style>'+CSS+css,1)
  sec=f'<section class="who" id="who"><span class="kick">Who we are</span><p class="h1 wob">{h}</p><p class="lead">{lead}</p>{body}</section>'
  s=s.replace(man,sec)
  s=s.replace('<script src="assets/js/jelly.js"></script>','<script src="assets/js/jelly.js"></script><script src="assets/js/who.js"></script>')
  s=s.replace('J.nav();','J.nav();'+init+';',1)
  others=''.join(f'<a href="{x.lower()}.html"{" class=on" if x==k else ""}>{x}</a>' for x in 'ABCD')
  bar=f'<div id="pvb"><a href="index.html">&larr; 返回 4 个版本</a><span>{others}</span></div><style>#pvb{{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:95;display:flex;gap:8px;align-items:center;background:#191932;color:#fff;border-radius:999px;padding:8px 8px 8px 16px;font:600 15px Fredoka,"PingFang SC",sans-serif;box-shadow:0 8px 24px rgba(25,25,50,.25);white-space:nowrap}}#pvb span{{display:flex;gap:4px}}#pvb span a{{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12)}}#pvb span a.on{{background:#ffaf18;color:#191932}}</style>'
  s=s.replace('</body>',bar+'</body>',1)
  open(f'{O}/{k.lower()}.html','w').write(s)
print(sorted(os.listdir(O)))
