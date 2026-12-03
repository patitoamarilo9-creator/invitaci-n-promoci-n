(function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const body=document.body, stage=$('#stage'), pages=$$('.page'), N=pages.length;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NAMES=['Portada','Presentación','Familia','Colegio','Recuerdos','Invitación','Cuenta regresiva','Despedida'];

/* ================= partículas doradas ================= */
const cv=$('#fx'), cx=cv.getContext('2d'); let W=0,H=0,D=1;
const P=[]; let finale=false, running=true, lastT=0;
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0)}
const rnd=(a,b)=>a+Math.random()*(b-a);
const MAXP=()=> W<600?170:300;
function ambient(){ if(P.length>MAXP())return;
  P.push({x:rnd(0,W),y:H+10,vx:rnd(-.12,.12),vy:-rnd(.12,.5),r:rnd(.6,2.1),t:0,life:rnd(9,18),h:rnd(38,48),l:rnd(58,82),a:rnd(.35,.85),star:Math.random()<.12,g:0,tw:rnd(0,6)}) }
function burst(x,y,n,pw){ for(let i=0;i<n;i++){ if(P.length>MAXP()+120)break; const a=rnd(0,6.283),s=rnd(.4,1)*pw;
  const red=Math.random()<.18;
  P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-rnd(0,.8),r:rnd(.8,2.8),t:0,life:rnd(1.6,3.2),h:red?352:rnd(38,50),l:red?58:rnd(62,88),a:1,star:Math.random()<.35,g:.035,tw:rnd(0,6),b:1}) } }
function rise(x,y,n){ for(let i=0;i<n;i++){ P.push({x:x+rnd(-14,14),y,vx:rnd(-.6,.6),vy:-rnd(.5,2),r:rnd(.8,2.4),t:0,life:rnd(1,2),h:rnd(38,50),l:rnd(66,88),a:1,star:Math.random()<.3,g:0,tw:rnd(0,6),b:1}) } }
function star(x,y,r){ cx.beginPath(); cx.moveTo(x,y-r*3);cx.quadraticCurveTo(x,y,x+r*3,y);cx.quadraticCurveTo(x,y,x,y+r*3);cx.quadraticCurveTo(x,y,x-r*3,y);cx.quadraticCurveTo(x,y,x,y-r*3);cx.fill() }
function frame(ts){
  if(!running){return}
  const dt=Math.min((ts-lastT)/16.7||1,3); lastT=ts;
  cx.clearRect(0,0,W,H); cx.globalCompositeOperation='lighter';
  if(Math.random()<(finale?.5:.12)*dt) ambient();
  for(let i=P.length-1;i>=0;i--){ const p=P[i]; p.t+=dt/60; if(p.t>=p.life){P.splice(i,1);continue}
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=p.g*dt; if(p.b){p.vx*=.992}
    const k=p.t/p.life; let al=p.b?Math.pow(1-k,1.4):Math.sin(Math.PI*k)*p.a;
    al*=.7+.3*Math.sin(p.t*6+p.tw);
    cx.fillStyle=`hsla(${p.h},92%,${p.l}%,${Math.max(al,0)})`;
    if(p.star) star(p.x,p.y,p.r*.8); else {cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()} }
  cx.globalCompositeOperation='source-over';
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden){running=false}else if(!running){running=true;lastT=performance.now();requestAnimationFrame(frame)} });
addEventListener('resize',()=>{size();placeCap()});
size(); for(let i=0;i<(W<600?18:34);i++){ambient();P[P.length-1].y=rnd(0,H);P[P.length-1].t=rnd(0,5)}
requestAnimationFrame(frame);

/* ================= birrete 3D ================= */
(function buildCap(){
  let h=''; const n=16, r=60;
  for(let k=0;k<n;k++){ const a=k*360/n, l=22+11*Math.cos(a*Math.PI/180-.9);
    h+=`<i class="cf" style="background-color:hsl(350,78%,${l}%);transform:rotateY(${a}deg) translateZ(${r}px) translateX(-13.5px)"></i>`; }
  h+=`<i class="cdisc" style="transform:translateY(56px) rotateX(90deg)"></i>`;
  for(let i=0;i<9;i++) h+=`<i class="bdl" style="transform:translateY(${-i}px) rotateX(90deg) rotateZ(45deg)"></i>`;
  h+=`<i class="bt" style="transform:translateY(-9px) rotateX(90deg) rotateZ(45deg)"></i>`;
  h+=`<i class="bn" style="transform:translateY(-10px) rotateX(90deg)"></i><i class="bn" style="transform:translateY(-12px) rotateX(90deg) scale(.6)"></i>`;
  h+=`<i class="cord" style="transform:translateY(-10px) rotateX(90deg)"></i>`;
  let st=''; for(let k=0;k<5;k++) st+=`<i class="st" style="transform:rotateY(${k*36}deg)"></i>`;
  h+=`<div class="ts"><div class="sw"><i class="kn"></i><i class="kn" style="transform:rotateY(90deg)"></i><i class="rg"></i>${st}</div></div>`;
  $('#spin').innerHTML=h;
})();

/* ================= nombre letra por letra ================= */
(function(){ let k=0; $$('#name .ln').forEach(el=>{ const t=el.dataset.t; el.innerHTML=t.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="ch" style="--k:${k++}">${c}</span>`).join('')}</span>`).join('<span class="sp"></span>'); k+=3 }) })();

/* ================= secuencia de apertura ================= */
const cover=$('#p0'), capwrap=$('#capwrap'), spin=$('#spin'), flip=$('#flip');
let timers=[], anims=[], introDone=false, trailIv=null;
const at=(ms,fn)=>timers.push(setTimeout(fn,ms));
function stageBox(){return stage.getBoundingClientRect()}
function capCenterScreen(){const r=capwrap.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}}
function capScales(){ const s=stageBox(); const sl=$('#slot').getBoundingClientRect();
  const si=Math.max(.5,Math.min(s.width*.78/300,s.height*.42/190,1.7));
  const sf=sl.width?Math.max(.4,Math.min(sl.width/300,sl.height/190,1.4)):si*.6;
  const dx=sl.width?(sl.left+sl.width/2)-(s.left+s.width/2):0, dy=sl.width?(sl.top+sl.height/2)-(s.top+s.height/2):-s.height*.2;
  return {si,sf,dx,dy} }
function placeCap(){ if(waiting){capwrap.style.transform=`translate(0,0) scale(${capScales().si})`;return} if(!introDone||!cover.classList.contains('on'))return; const {sf,dx,dy}=capScales();
  capwrap.style.transform=`translate(${dx}px,${dy}px) scale(${sf})`; capwrap.style.opacity=1 }
function A(el,kf,o){const a=el.animate(kf,o);anims.push(a);return a}
let waiting=false;
function startIntro(){
  body.classList.add('intro','solo'); const {si}=capScales();
  capwrap.style.opacity=1; capwrap.style.transform=`translate(0,0) scale(${si})`;
  cover.classList.add('lit0'); waiting=true; cover.classList.add('wait');
}
function runIntro(){
  if(!waiting)return; waiting=false; cover.classList.remove('wait'); spin.classList.remove('swayc');
  const {si}=capScales();
  A(spin,[{transform:'rotateY(0deg)'},{transform:'rotateY(1080deg)'}],{duration:2900,easing:'cubic-bezier(.45,0,.2,1)'});
  A(flip,[{transform:'rotateX(0deg)'},{transform:'rotateX(360deg)'}],{duration:2900,easing:'cubic-bezier(.55,0,.25,1)'});
  A(capwrap,[{transform:`translate(0,0) scale(${si})`},{transform:`translate(0,0) scale(${si*1.22})`,offset:.5},{transform:`translate(0,0) scale(${si})`}],{duration:2900,easing:'ease-in-out'});
  trailIv=setInterval(()=>{const c=capCenterScreen();rise(c.x+rnd(-90,90),c.y+rnd(-40,50),3)},70);
  {const c=capCenterScreen();burst(c.x,c.y,40,3)}
  at(1400,()=>{const c=capCenterScreen();burst(c.x,c.y,90,4.2);$('#flash').classList.add('go')});
  at(2200,()=>{const c=capCenterScreen();burst(c.x,c.y,70,3.2)});
  at(2950,()=>{ body.classList.remove('solo'); clearInterval(trailIv); const s=capScales(); const f=`translate(${s.dx}px,${s.dy}px) scale(${s.sf})`;
    const a=A(capwrap,[{transform:`translate(0,0) scale(${s.si})`},{transform:f}],{duration:1400,easing:'cubic-bezier(.65,0,.2,1)',fill:'forwards'});
    a.onfinish=()=>{capwrap.style.transform=f;a.cancel();spin.classList.add('swayc')} });
  at(3800,()=>cover.classList.add('name-go','eye-go'));
  at(5600,()=>cover.classList.add('title-go'));
  at(6600,()=>{cover.classList.add('open','cta-go');const c=capCenterScreen();burst(c.x,c.y,60,3)});
  at(7800,finishIntro);
}
cover.addEventListener('click',e=>{ if(waiting) runIntro() });
function finishIntro(){ body.classList.remove("solo"); capwrap.classList.remove("idle"); waiting=false; cover.classList.remove("wait"); timers.forEach(clearTimeout);timers=[]; clearInterval(trailIv);anims.forEach(a=>{try{a.cancel()}catch(e){}});anims=[];
  introDone=true; cover.classList.add('lit','name-go','eye-go','title-go','cta-go','open','done');
  body.classList.remove('intro'); spin.classList.add('swayc'); placeCap();
  const c=capCenterScreen(); if(!reduce&&c.x) burst(c.x,c.y,40,3) }
$('#skip').addEventListener('click',()=>{finishIntro()});
$('#capwrap').addEventListener('click',()=>{ if(!introDone)return; spin.classList.remove('swayc');
  const a=spin.animate([{transform:'rotateY(0deg)'},{transform:'rotateY(720deg)'}],{duration:1600,easing:'cubic-bezier(.4,0,.2,1)'});
  flip.animate([{transform:'rotateX(0deg)'},{transform:'rotateX(360deg)'}],{duration:1600,easing:'cubic-bezier(.4,0,.2,1)'});
  const c=capCenterScreen(); burst(c.x,c.y,50,3.2); a.onfinish=()=>spin.classList.add('swayc') });

/* ================= navegación ================= */
let cur=0, busy=false;
const track=$('#track'), dots=[];
for(let i=0;i<N;i++){ const b=document.createElement('button'); b.className='dot'; b.type='button'; b.style.left=(i/(N-1)*100)+'%'; b.setAttribute('aria-label',`Ir a ${NAMES[i]}`); b.addEventListener('click',()=>go(i)); track.appendChild(b); dots.push(b) }
pages.forEach(p=>['tl','tr','bl','br'].forEach(c=>{const i=document.createElement('i');i.className='co '+c;p.appendChild(i)}));
function ui(){ const pct=cur/(N-1)*100; $('#fill').style.width=pct+'%'; $('#marker').style.left=pct+'%';
  dots.forEach((d,i)=>{d.classList.toggle('cur',i===cur);d.classList.toggle('past',i<cur);d.setAttribute('aria-current',i===cur?'step':'false')});
  $('#prev').disabled=cur===0; $('#next').disabled=cur===N-1 }
function go(n,dir){
  if(busy||n===cur||n<0||n>=N||body.classList.contains('intro'))return;
  dir=dir||(n>cur?1:-1); busy=true; const from=pages[cur], to=pages[n]; cur=n; ui();
  to.scrollTop=0; const pin=to.querySelector('.pin'); if(pin)pin.scrollTop=0;
  to.classList.add('on',dir>0?'in-F':'in-B'); from.classList.add(dir>0?'out-F':'out-B');
  const sw=$('#sweep'); sw.className='sweep'; void sw.offsetWidth; sw.classList.add(dir>0?'go':'back');
  const c={x:innerWidth/2,y:innerHeight*.5}; burst(c.x,c.y,26,2.4);
  finale=(n===N-1); if(n===N-1) finaleShow();
  tick();
  setTimeout(()=>{ from.classList.remove('on','out-F','out-B'); to.classList.remove('in-F','in-B'); busy=false; if(n===0)placeCap() },1160);
}
let finIv=null; function finaleShow(){ clearInterval(finIv); let k=0; finIv=setInterval(()=>{ if(cur!==N-1){clearInterval(finIv);finale=false;return}
  burst(rnd(W*.15,W*.85),rnd(H*.15,H*.55),34,3); if(++k>40)clearInterval(finIv) },1100); setTimeout(()=>{ if(cur===N-1)burst(W/2,H*.4,110,5) },500) }
const next=()=>go(cur+1,1), prev=()=>go(cur-1,-1);
$('#next').addEventListener('click',next); $('#prev').addEventListener('click',prev); $('#cta').addEventListener('click',next);
$('#again').addEventListener('click',()=>go(0,-1));
addEventListener('keydown',e=>{ if(e.defaultPrevented||(e.target.closest&&e.target.closest('.gtrack')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')))return; if(e.key==='ArrowRight'||e.key==='PageDown'||(e.key===' '&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A')){e.preventDefault();next()} else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();prev()} else if(e.key==='Home')go(0); else if(e.key==='End')go(N-1) });
let tx=0,ty=0,tt=0;
let noSw=false; stage.addEventListener('touchstart',e=>{const t=e.changedTouches[0];tx=t.clientX;ty=t.clientY;tt=Date.now();noSw=!!e.target.closest('.gal')},{passive:true});
stage.addEventListener('touchend',e=>{if(noSw)return;const t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty; if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.4&&Date.now()-tt<900){dx<0?next():prev()}},{passive:true});
let wl=0; stage.addEventListener('wheel',e=>{ const pin=pages[cur].querySelector('.pin'); const can=pin&&pin.scrollHeight>pin.clientHeight+4;
  if(Math.abs(e.deltaY)<30||Date.now()-wl<1200)return;
  if(can){ const atB=pin.scrollTop+pin.clientHeight>=pin.scrollHeight-4, atT=pin.scrollTop<=0; if((e.deltaY>0&&!atB)||(e.deltaY<0&&!atT))return }
  wl=Date.now(); e.deltaY>0?next():prev() },{passive:true});

/* ================= invitación: mapa y copiar ================= */
const ADDR='Calle San Juan, barrio Toro Toro, Plan 3000, Santa Cruz de la Sierra, Bolivia';
$('#maplink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ADDR);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.id);toast.id=setTimeout(()=>t.classList.remove('show'),2200)}
$('#copy').addEventListener('click',()=>{
  const fb=()=>{try{const r=document.createRange();r.selectNodeContents($('#addr'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Selecciona y copia la dirección')}catch(e){}};
  try{ navigator.clipboard.writeText(ADDR).then(()=>toast('Dirección copiada'),fb) }catch(e){fb()} });

/* ================= cuenta regresiva + reloj de arena ================= */
const TARGET=new Date('2026-12-12T20:00:00-04:00').getTime(), WIN=30*864e5;
const els={d:$('#cd-d'),h:$('#cd-h'),m:$('#cd-m'),s:$('#cd-s')}, prevV={};
const pad=(n,l=2)=>String(n).padStart(l,'0');
function setV(k,v){ if(prevV[k]!==v){ els[k].textContent=v; if(prevV[k]!==undefined){els[k].classList.remove('pop');void els[k].offsetWidth;els[k].classList.add('pop')} prevV[k]=v } }
function tick(){
  const now=Date.now(); let d=TARGET-now; const over=d<=0; if(over)d=0;
  const days=Math.floor(d/864e5), hrs=Math.floor(d%864e5/36e5), min=Math.floor(d%36e5/6e4), sec=Math.floor(d%6e4/1e3);
  setV('d',pad(days,days>99?3:2)); setV('h',pad(hrs)); setV('m',pad(min)); setV('s',pad(sec));
  const f=Math.max(0,Math.min(1,d/WIN));
  const topY=36+(1-f)*122, botY=288-(1-f)*112;
  $('#sandTop').setAttribute('y',topY); $('#sandTop').setAttribute('height',Math.max(0,170-topY));
  $('#sandBot').setAttribute('points',`40,292 160,292 160,${botY+22} 100,${botY} 40,${botY+22}`);
  const st=$('#stream'); st.setAttribute('y2',Math.max(160,botY)); st.style.display=over?'none':'';
  $('#when').textContent=over?'La celebración ya comenzó. Gracias por acompañarme.':'Sábado 12 de diciembre · 20:00 · hora de Bolivia';
}
tick(); setInterval(tick,1000);


/* ================= galería ================= */
(function(){ const tr=$('#gtrack'), sl=[...tr.children], dd=$('#gdots'); let idx=0;
  sl.forEach((_,i)=>{const d=document.createElement('i');dd.appendChild(d)});
  const dots=[...dd.children];
  const mark=()=>{ idx=Math.round(tr.scrollLeft/(sl[0].offsetWidth+16)); dots.forEach((d,i)=>d.classList.toggle('on',i===idx)) };
  tr.addEventListener('scroll',()=>{clearTimeout(mark.t);mark.t=setTimeout(mark,60)}); mark();
  const to=i=>{ i=Math.max(0,Math.min(sl.length-1,i)); tr.scrollTo({left:i*(sl[0].offsetWidth+16),behavior:'smooth'}) };
  $('#gprev').addEventListener('click',e=>{e.stopPropagation();to(idx-1)}); $('#gnext').addEventListener('click',e=>{e.stopPropagation();to(idx+1)});
  tr.addEventListener('keydown',e=>{ if(e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();to(idx+1)} else if(e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();to(idx-1)} });
  const lb=$('#lb'), li=lb.querySelector('img');
  sl.forEach(f=>f.addEventListener('click',()=>{li.src=f.querySelector('img').src;lb.classList.add('on')}));
  lb.addEventListener('click',()=>lb.classList.remove('on')); addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
})();


/* ================= música instrumental (generada en el navegador) ================= */
(function(){
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC){return}
  const btn=$('#mute'); let ctx=null, master=null, dry=null, wet=null, an=null, started=false, muted=false, bar=0, nextT=0, timer=null;
  try{ muted=localStorage.getItem('inv-muted')==='1' }catch(e){}
  const BEAT=.9, BAR=BEAT*4, E8=BEAT/2;
  const mf=m=>440*Math.pow(2,(m-69)/12);
  // Progresión emotiva en re mayor: D A Bm F#m G D G A
  const CH=[{r:50,t:[0,4,7]},{r:57,t:[0,4,7]},{r:59,t:[0,3,7]},{r:54,t:[0,3,7]},{r:55,t:[0,4,7]},{r:50,t:[0,4,7]},{r:55,t:[0,4,7]},{r:57,t:[0,4,7]}];
  const MEL=[78,76,74,73,71,69,71,73];
  const ARP=[0,1,2,3,2,1,2,1];
  function reverb(){ const len=ctx.sampleRate*3, b=ctx.createBuffer(2,len,ctx.sampleRate);
    for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
    const cv=ctx.createConvolver();cv.buffer=b;return cv }
  function build(){
    ctx=new AC(); const comp=ctx.createDynamicsCompressor(); master=ctx.createGain(); master.gain.value=0;
    dry=ctx.createGain(); dry.gain.value=1; wet=ctx.createGain(); wet.gain.value=.55; const rv=reverb();
    dry.connect(master); dry.connect(rv); rv.connect(wet); wet.connect(master); master.connect(comp); comp.connect(ctx.destination);
    an=ctx.createAnalyser(); an.fftSize=256; comp.connect(an); window.__mus={ctx,an};
  }
  function env(g,t,a,peak,end){ g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(peak,t+a); g.gain.exponentialRampToValueAtTime(0.0001,end) }
  function osc(type,f,t,end,det){ const o=ctx.createOscillator(); o.type=type; o.frequency.value=f; if(det)o.detune.value=det; o.start(t); o.stop(end+.1); return o }
  function pad(m,t,dur){ const g=ctx.createGain(), lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1300; env(g,t,1.1,.045,t+dur+1.4);
    [-6,6].forEach(d=>osc('triangle',mf(m),t,t+dur+1.4,d).connect(lp)); lp.connect(g); g.connect(dry) }
  function bass(m,t,dur){ const g=ctx.createGain(); env(g,t,.06,.16,t+dur); osc('sine',mf(m),t,t+dur).connect(g); g.connect(dry) }
  function pluck(m,t,v){ const g=ctx.createGain(); env(g,t,.006,v,t+1.5); osc('triangle',mf(m),t,t+1.5).connect(g);
    const h=ctx.createGain(); h.gain.value=.25; osc('sine',mf(m)*2,t,t+1.5).connect(h); h.connect(g); g.connect(dry) }
  function bell(m,t){ const g=ctx.createGain(); env(g,t,.012,.085,t+3.2);
    [[1,1],[2,.3],[3,.1]].forEach(([k,a])=>{const x=ctx.createGain();x.gain.value=a;osc('sine',mf(m)*k,t,t+3.2).connect(x);x.connect(g)}); g.connect(dry) }
  function schedBar(i,t){ const c=CH[i%8];
    c.t.forEach(x=>pad(c.r+12+x,t,BAR)); bass(c.r-12,t,BAR-.1);
    const tones=[c.r+12,c.r+12+c.t[1],c.r+12+c.t[2],c.r+24];
    ARP.forEach((k,j)=>pluck(tones[k]+12,t+j*E8,j===0?.1:.065));
    bell(MEL[i%8],t+.02); if(i%2===1) bell(MEL[i%8]-12,t+BEAT*2) }
  function pump(){ if(!ctx||ctx.state!=='running')return; while(nextT<ctx.currentTime+1.6){ schedBar(bar,nextT); bar++; nextT+=BAR } }
  function fade(to,sec){ if(!master)return; const t=ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value,t); master.gain.linearRampToValueAtTime(to,t+sec) }
  function ui(){ btn.setAttribute('aria-pressed',muted?'true':'false'); btn.setAttribute('aria-label',muted?'Activar música':'Silenciar música') }
  function start(){ if(started)return; started=true; btn.hidden=false; ui(); if(muted)return; boot() }
  function boot(){ if(!ctx){build()} ctx.resume().then(()=>{ if(!timer){nextT=ctx.currentTime+.15;pump();timer=setInterval(pump,250)} fade(1.25,3) }) }
  function toggle(){ muted=!muted; try{localStorage.setItem('inv-muted',muted?'1':'0')}catch(e){} ui();
    if(muted){ fade(0,.35); setTimeout(()=>{ if(muted&&ctx)ctx.suspend() },450) } else { boot() } }
  btn.addEventListener('click',e=>{e.stopPropagation(); if(!started){started=true;btn.hidden=false}; toggle()});
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{ if(!started&&!(ev==='keydown'&&0))start() },{passive:true}));
  document.addEventListener('visibilitychange',()=>{ if(!ctx||!started)return; if(document.hidden)ctx.suspend(); else if(!muted)ctx.resume() });
})();

/* ================= arranque ================= */
ui();
if(reduce) finishIntro(); else if(document.fonts&&document.fonts.ready){ Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))]).then(startIntro) } else startIntro();
})();