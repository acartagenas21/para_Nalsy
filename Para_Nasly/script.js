/* ═══════ PALETA ═══════ */
const P={O:'#F5A65B',D:'#E08030',W:'#FFFFFF',K:'#4A3A2E',P:'#F0A0B8',
         V:'#7AA86A',v:'#9CC890',y:'#F5D76E',b:'#C8B8E8',t:'#D8C8A8'};

let scene='welcome', tick=0;

/* ═══════ AUDIO ═══════ */
let AC=null, musicOn=false, musicTimer=null, noteIdx=0;
const ac=()=>{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();return AC;};
function note(f,d,type='triangle',v=.06){
  if(!AC)return;const c=AC,o=c.createOscillator(),gn=c.createGain();
  o.type=type;o.frequency.value=f;gn.gain.value=v;
  o.connect(gn);gn.connect(c.destination);o.start();
  gn.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);o.stop(c.currentTime+d);
}
const SCALE=[523,587,659,784,880,1046];
function startMusic(){
  if(musicTimer)return;
  musicTimer=setInterval(()=>{
    if(!musicOn)return;
    note(SCALE[noteIdx%SCALE.length],.4,'triangle',.04);
    if(noteIdx%4===0)note(SCALE[noteIdx%SCALE.length]/2,.8,'sine',.03);
    noteIdx++;
  },320);
}
function blip(){note(880,.05,'square',.03);}

/* ═══════ GATO NARANJA DE PERFIL ═══════ */
function drawCat(g,x,y,dir,phase){
  g.save(); g.translate(x+10,y+8); g.scale(dir,1); g.translate(-10,-8);
  const s=phase%2;
  g.fillStyle=P.O; g.fillRect(-4,2,3,4); g.fillRect(-6,0,3,3); g.fillRect(-7,-3,3,3);
  g.fillStyle=P.D; g.fillRect(-5,1,2,2); g.fillRect(-7,-2,2,2);
  g.fillStyle=P.W; g.fillRect(-7,-4,3,2);
  g.fillStyle=P.O; g.fillRect(0,4,15,6);
  g.fillStyle=P.W; g.fillRect(2,8,11,2);
  g.fillStyle=P.W; g.fillRect(3,4,2,4); g.fillRect(7,4,2,4); g.fillRect(11,4,2,4);
  g.fillStyle=P.D;
  g.fillRect(1,10,3,4-s); g.fillRect(5,10,3,3+s);
  g.fillRect(9,10,3,3+s); g.fillRect(13,10,3,4-s);
  g.fillStyle=P.W; g.fillRect(1,13-s,3,1); g.fillRect(13,13-s,3,1);
  g.fillStyle=P.O; g.fillRect(11,-1,8,7);
  g.fillStyle=P.W; g.fillRect(15,3,4,3);
  g.fillStyle=P.O; g.fillRect(11,-4,3,4); g.fillRect(16,-4,3,4);
  g.fillStyle=P.P; g.fillRect(12,-3,1,2); g.fillRect(17,-3,1,2);
  g.fillStyle=P.D; g.fillRect(13,-1,1,2); g.fillRect(15,-2,1,2);
  g.fillStyle=P.K; g.fillRect(15,1,2,2);
  g.fillStyle=P.W; g.fillRect(15,1,1,1);
  g.fillStyle=P.P; g.fillRect(18,3,1,1);
  g.fillStyle=P.K; g.fillRect(19,4,2,1); g.fillRect(19,5,2,1);
  g.restore();
}

/* ═══════ GATO NARANJA DE ESPALDAS ═══════ */
function drawCatBack(g,x,y){
  g.save(); g.translate(x,y);
  g.fillStyle=P.O; g.fillRect(15,17,3,3); g.fillRect(17,15,3,3); g.fillRect(19,13,3,3); g.fillRect(20,11,2,3);
  g.fillStyle=P.D; g.fillRect(18,14,2,2);
  g.fillStyle=P.W; g.fillRect(20,10,2,2);
  g.fillStyle=P.O; g.fillRect(1,13,15,10); g.fillRect(0,17,17,6);
  g.fillStyle=P.W; g.fillRect(3,13,2,7); g.fillRect(7,13,2,7); g.fillRect(11,13,2,7);
  g.fillStyle=P.O; g.fillRect(2,3,13,10);
  g.fillRect(2,0,4,4); g.fillRect(11,0,4,4);
  g.fillStyle=P.P; g.fillRect(3,1,2,2); g.fillRect(12,1,2,2);
  g.fillStyle=P.D; g.fillRect(5,3,1,3); g.fillRect(8,3,1,3); g.fillRect(11,3,1,3);
  g.fillStyle='#c0392b'; g.fillRect(3,11,11,2);
  g.fillStyle=P.y; g.fillRect(7,13,3,3);
  g.fillStyle='#b8860b'; g.fillRect(8,14,1,1);
  g.restore();
}

/* ═══════ LIRIO PEQUEÑO ═══════ */
function drawLilySmall(g,x,y){
  g.fillStyle='#5a8a5a'; g.fillRect(x,y,1,14);
  g.fillRect(x-2,y+6,2,1); g.fillRect(x+1,y+9,2,1);
  g.fillStyle='#FFFFFF';
  g.fillRect(x-3,y-3,2,3); g.fillRect(x+2,y-3,2,3);
  g.fillRect(x-1,y-5,3,3); g.fillRect(x-2,y-1,5,2);
  g.fillStyle='#F5D76E'; g.fillRect(x,y-2,1,2);
}

/* ═══════ PARTÍCULAS ═══════ */
const fx=document.getElementById('fxCanvas');
let fg=null;
if(fx && fx.getContext){ fg=fx.getContext('2d'); }
let parts=[];
function sizeFx(){if(fx){fx.width=innerWidth;fx.height=innerHeight;}}
addEventListener('resize',sizeFx);sizeFx();
function spawn(){parts.push({x:Math.random()*innerWidth,y:innerHeight+10,
  vy:-(.4+Math.random()*.6),s:4+Math.random()*5,
  type:Math.random()<.5?'heart':'star',
  c:Math.random()<.5?P.P:P.b,ph:Math.random()*6});}
function drawFx(){
  if(!fg)return;
  fg.clearRect(0,0,fx.width,fx.height);
  parts=parts.filter(p=>p.y>-20);
  parts.forEach(p=>{p.y+=p.vy;p.x+=Math.sin(p.y/40+p.ph)*.4;
    fg.fillStyle=p.c;
    if(p.type==='heart'){
      fg.fillRect(p.x,p.y,p.s,p.s); fg.fillRect(p.x+p.s,p.y,p.s,p.s);
      fg.fillRect(p.x-p.s/2,p.y+p.s/2,p.s*3,p.s); fg.fillRect(p.x,p.y+p.s*1.5,p.s,p.s);
    }else{
      fg.fillRect(p.x,p.y-p.s,p.s,p.s*3); fg.fillRect(p.x-p.s,p.y,p.s*3,p.s);
    }});
  if(Math.random()<.06)spawn();
}

/* ═══════ BIENVENIDA ═══════ */
const cw=document.getElementById('catWalkCanvas');
const cg=cw ? cw.getContext('2d') : null;
let catX=-30;
const wStars=Array.from({length:26},(_,i)=>({x:(i*53)%320,y:(i*29)%75,ph:i*1.7}));
const wFlies=Array.from({length:5},(_,i)=>({x:20+i*60,y:90+Math.sin(i)*12,ph:i*2}));

function welcomeLoop(){
  if(!cg)return;
  cg.clearRect(0,0,320,140);
  const sky=cg.createLinearGradient(0,0,0,140);
  sky.addColorStop(0,'#1a1a3e');sky.addColorStop(.55,'#3a2a5e');sky.addColorStop(1,'#6a4a7e');
  cg.fillStyle=sky;cg.fillRect(0,0,320,140);
  wStars.forEach(s=>{const a=.3+.7*Math.abs(Math.sin(tick/25+s.ph));
    cg.fillStyle=`rgba(255,255,240,${a})`;cg.fillRect(s.x,s.y,1,1);
    if(s.ph%3<1){cg.fillRect(s.x-1,s.y,3,1);cg.fillRect(s.x,s.y-1,1,3);}});
  cg.fillStyle='#FFF4D0';cg.beginPath();cg.arc(282,26,13,0,Math.PI*2);cg.fill();
  cg.fillStyle='#3a2a5e';cg.beginPath();cg.arc(289,23,11,0,Math.PI*2);cg.fill();
  cg.fillStyle='#4a7a5a';cg.fillRect(0,112,320,28);
  cg.fillStyle='#5a8a6a';for(let i=0;i<320;i+=5)cg.fillRect(i,114+(i%4),1,2);
  drawLilySmall(cg,36,96);drawLilySmall(cg,272,98);drawLilySmall(cg,296,100);
  wFlies.forEach(f=>{const a=.3+.7*Math.abs(Math.sin(tick/12+f.ph));
    const gr=cg.createRadialGradient(f.x+Math.sin(tick/30+f.ph)*8,f.y,0,f.x+Math.sin(tick/30+f.ph)*8,f.y,5);
    gr.addColorStop(0,`rgba(255,240,150,${a})`);gr.addColorStop(1,'rgba(255,240,150,0)');
    cg.fillStyle=gr;cg.beginPath();cg.arc(f.x+Math.sin(tick/30+f.ph)*8,f.y,5,0,Math.PI*2);cg.fill();});
  catX+=.35; if(catX>350)catX=-30;
  drawCat(cg,catX,96,1,Math.floor(tick/8));
}

const HELLO='¡Hola, Nasly! Preparé algo especial para ti 🌸';
let hi=0;
const helloTimer=setInterval(()=>{
  const el=document.getElementById('welcomeSpeech');
  if(!el)return;
  el.textContent=HELLO.slice(0,++hi);
  if(hi%3===0)blip();
  if(hi>=HELLO.length){
    clearInterval(helloTimer);
    setTimeout(()=>{
      const btn=document.getElementById('enterBtn');
      if(btn){
        btn.classList.remove('hidden');
        btn.style.display='block';
      }
    },400);
  }
},70);

const enterBtn=document.getElementById('enterBtn');
if(enterBtn){
  enterBtn.onclick=()=>{
    ac(); scene='garden';
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('gardenScreen').classList.remove('hidden');
  };
}

/* ═══════ JARDÍN ═══════ */
const gc=document.getElementById('gardenCanvas');
const gg=gc ? gc.getContext('2d') : null;
const keys={};
const stars=Array.from({length:60},()=>({x:Math.random()*320,y:Math.random()*90,
  s:Math.random()<.2?2:1,twinkle:Math.random()*Math.PI*2}));
const shootingStars=[];

function drawSparkle(g,x,y,phase){
  const a=.3+.7*Math.abs(Math.sin(tick/15+phase));
  g.fillStyle=`rgba(255,240,200,${a})`;
  g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5);
  g.fillStyle=`rgba(255,255,255,${a})`;g.fillRect(x,y,1,1);
}
function drawLantern(g,x,y){
  g.fillStyle='#5a3a1a';g.fillRect(x,y,2,20);
  g.fillStyle='#7a4a2a';g.fillRect(x-4,y-4,10,10);
  const fl=.7+.3*Math.sin(tick/10+x);
  g.fillStyle=`rgba(255,220,120,${fl})`;g.fillRect(x-2,y-2,6,6);
  g.fillStyle='#5a3a1a';g.fillRect(x-5,y-6,12,2);
  const gr=g.createRadialGradient(x+1,y+1,0,x+1,y+1,20);
  gr.addColorStop(0,`rgba(255,200,100,${.4*fl})`);gr.addColorStop(1,'rgba(255,200,100,0)');
  g.fillStyle=gr;g.beginPath();g.arc(x+1,y+1,20,0,Math.PI*2);g.fill();
}
function drawArch(g,x,y,w,h){
  g.fillStyle='#8B5A2B';g.fillRect(x,y,w,h);
  g.fillStyle='#3a2a1a';g.fillRect(x+3,y+3,w-6,h-3);
  g.fillStyle='#8B5A2B';g.beginPath();g.arc(x+w/2,y+3,w/2-3,Math.PI,0);g.fill();
  g.fillStyle='#2a1a0a';g.beginPath();g.arc(x+w/2,y+3,w/2-6,Math.PI,0);g.fill();
  g.fillStyle='#4a7a5a';
  g.fillRect(x-2,y+10,3,8);g.fillRect(x+w-1,y+15,3,10);
  g.fillRect(x-2,y+h-30,3,8);g.fillRect(x+w-1,y+h-25,3,10);
  g.fillStyle='#5a9a6a';
  g.fillRect(x-3,y+12,2,2);g.fillRect(x+w,y+18,2,2);
  g.fillRect(x-3,y+h-28,2,2);g.fillRect(x+w,y+h-22,2,2);
}
function drawHeart(g,x,y){
  const bob=Math.sin(tick/20)*2;
  g.fillStyle='#ffb6c1';
  g.fillRect(x-1,y+bob,2,1);g.fillRect(x+1,y+bob,2,1);
  g.fillRect(x-2,y+1+bob,4,1);g.fillRect(x-1,y+2+bob,2,1);
  g.fillRect(x,y+3+bob,1,1);
}
function drawGrass(g,x,y){
  g.fillStyle='#4a7a5a';
  g.fillRect(x,y,1,3);g.fillRect(x+2,y+1,1,2);g.fillRect(x+4,y,1,3);
}
function drawBush(g,x,y){
  g.fillStyle='#3a6a4a';
  g.fillRect(x,y,12,6);g.fillRect(x+2,y-2,8,2);g.fillRect(x+4,y-3,4,1);
  g.fillStyle='#4a7a5a';g.fillRect(x+1,y,10,3);
  g.fillStyle='#ffb6c1';g.fillRect(x+3,y-1,1,1);g.fillRect(x+8,y-2,1,1);
  g.fillStyle='#f5d76e';g.fillRect(x+5,y,1,1);
}
function drawStone(g,x,y){
  g.fillStyle='#c8b898';g.fillRect(x,y,8,4);g.fillRect(x+1,y-1,6,1);
  g.fillStyle='#b8a888';g.fillRect(x+2,y+1,4,2);
}
function drawMoon(g,x,y){
  const h=g.createRadialGradient(x,y,0,x,y,40);
  h.addColorStop(0,'rgba(255,244,208,0.5)');
  h.addColorStop(0.5,'rgba(255,244,208,0.15)');
  h.addColorStop(1,'rgba(255,244,208,0)');
  g.fillStyle=h;g.beginPath();g.arc(x,y,40,0,Math.PI*2);g.fill();
  g.fillStyle='#FFF4D0';g.beginPath();g.arc(x,y,14,0,Math.PI*2);g.fill();
  g.fillStyle='#1a1a3e';g.beginPath();g.arc(x+5,y-3,12,0,Math.PI*2);g.fill();
  g.fillStyle='#E8D8A0';
  g.beginPath();g.arc(x-4,y+2,1.5,0,Math.PI*2);g.fill();
  g.beginPath();g.arc(x-1,y-4,1,0,Math.PI*2);g.fill();
}
function drawCloud(g,x,y,w,h,color){
  g.fillStyle=color;g.fillRect(x,y,w,h);g.fillRect(x+4,y-3,w-8,3);
  g.fillRect(x+8,y-5,w-16,3);g.fillRect(x-3,y+2,3,h-2);g.fillRect(x+w,y+2,3,h-2);
}

function gardenLoop(){
  if(!gg)return;
  const sky=gg.createLinearGradient(0,0,0,110);
  sky.addColorStop(0,'#0f0a2e');sky.addColorStop(0.3,'#1a1a4e');
  sky.addColorStop(0.6,'#2d2d6e');sky.addColorStop(1,'#4a3a7e');
  gg.fillStyle=sky;gg.fillRect(0,0,320,110);

  stars.forEach(s=>{s.twinkle+=.04;const a=.3+.7*Math.abs(Math.sin(s.twinkle));
    gg.fillStyle=`rgba(255,255,240,${a})`;gg.fillRect(s.x,s.y,s.s,s.s);
    if(s.s>1&&Math.sin(s.twinkle*2)>0.7){gg.fillRect(s.x-1,s.y,3,1);gg.fillRect(s.x,s.y-1,1,3);}});

  if(Math.random()<0.005 && shootingStars.length<2){
    shootingStars.push({x:Math.random()*200+60,y:20+Math.random()*30,
      vx:1.5+Math.random(),vy:0.5+Math.random()*0.3,life:0,maxLife:40+Math.random()*20});
  }
  for(let i=shootingStars.length-1;i>=0;i--){
    const ss=shootingStars[i];
    ss.x+=ss.vx;ss.y+=ss.vy;ss.life++;
    const alpha=1-ss.life/ss.maxLife;
    gg.strokeStyle=`rgba(255,255,220,${alpha})`;gg.lineWidth=1.5;
    gg.beginPath();gg.moveTo(ss.x,ss.y);gg.lineTo(ss.x-ss.vx*8,ss.y-ss.vy*8);gg.stroke();
    gg.fillStyle=`rgba(255,255,240,${alpha})`;gg.fillRect(ss.x,ss.y,2,2);
    if(ss.life>=ss.maxLife)shootingStars.splice(i,1);
  }

  drawMoon(gg,270,35);
  drawCloud(gg,30,60,50,10,'rgba(80,70,120,0.6)');
  drawCloud(gg,120,55,40,9,'rgba(90,80,130,0.5)');
  drawCloud(gg,200,65,45,10,'rgba(70,60,110,0.55)');
  drawCloud(gg,260,50,35,8,'rgba(100,90,140,0.5)');

  gg.fillStyle='#2a4a5a';gg.beginPath();gg.moveTo(0,100);
  gg.quadraticCurveTo(60,85,140,95);gg.quadraticCurveTo(220,80,320,90);
  gg.lineTo(320,110);gg.lineTo(0,110);gg.fill();
  gg.fillStyle='#3a5a4a';gg.beginPath();gg.moveTo(0,105);
  gg.quadraticCurveTo(80,92,160,100);gg.quadraticCurveTo(240,88,320,95);
  gg.lineTo(320,115);gg.lineTo(0,115);gg.fill();

  gg.fillStyle='#4a7a5a';gg.fillRect(0,110,320,70);
  gg.fillStyle='#5a8a6a';for(let i=0;i<320;i+=6)gg.fillRect(i,112+(i%5),1,2);
  gg.fillStyle='#3a6a4a';for(let i=0;i<320;i+=10)gg.fillRect(i,110+(i%7),2,1);

  drawStone(gg,140,130);drawStone(gg,155,145);drawStone(gg,145,160);drawStone(gg,160,170);
  drawBush(gg,5,120);drawBush(gg,18,125);drawBush(gg,280,118);drawBush(gg,295,122);
  drawBush(gg,0,140);drawBush(gg,305,138);

  drawLantern(gg,15,80);drawLantern(gg,290,78);
  drawArch(gg,30,70,50,70);drawArch(gg,240,70,50,70);

  gg.fillStyle='#fff0f5';
  gg.fillRect(52,90,3,4);gg.fillRect(55,88,3,4);gg.fillRect(58,90,3,4);
  gg.fillRect(50,93,3,3);gg.fillRect(60,93,3,3);
  gg.fillStyle='#f5d76e';gg.fillRect(54,94,4,3);
  gg.fillStyle='#5a8a5a';gg.fillRect(55,97,2,6);
  gg.fillStyle='#4a7a4a';gg.fillRect(52,100,3,2);gg.fillRect(57,102,3,2);

  gg.fillStyle='#fff8f0';gg.fillRect(260,92,14,10);
  gg.fillStyle='#f0c0c0';gg.fillRect(260,92,14,3);
  gg.fillStyle='#e04060';gg.fillRect(265,97,2,1);gg.fillRect(267,97,2,1);
  gg.fillRect(264,98,4,1);gg.fillRect(265,99,2,1);

  drawCatBack(gg,152,128);
  drawHeart(gg,160,114);

  [[80,50],[130,30],[180,45],[220,25],[100,70],[200,60]].forEach(([x,y],i)=>drawSparkle(gg,x,y,i));
  for(let i=0;i<320;i+=12)drawGrass(gg,i,115+(i%4));
}

/* ═══════ CARTA ═══════ */
const CARTA=`Hola, Nasly 🌸

Hice esta página porque quería regalarte algo bonito.
Espero no te incomode.

Sé que las últimas semanas no hemos hablado mucho
por razones pasadas… lo siento.

Valoro tu confianza más de lo que supe demostrar.
No hay prisa ni expectativas.

Solo quería desearte un feliz cumpleaños
y una feliz Navidad. 🎄

Eres muy estudiosa, eso me agrada de ti.
Sabía que ibas a aprobar.
Espero logres tus metas.

Sé que te están pasando muchas cosas.
Solo puedo decirte: fuerzas. 💪

Bueno, eso es todo.
Disculpa si la página es fea,
casi no soy bueno con las decoraciones. 🐱`;

const toLetterBtn=document.getElementById('toLetterBtn');
if(toLetterBtn){
  toLetterBtn.onclick=()=>{
    scene='letter';
    document.getElementById('gardenScreen').classList.add('hidden');
    document.getElementById('letterScreen').classList.remove('hidden');
    let i=0;const t=setInterval(()=>{
      const el=document.getElementById('letterText');
      if(!el){clearInterval(t);return;}
      el.textContent=CARTA.slice(0,++i);
      if(i%4===0)blip();
      if(i>=CARTA.length)clearInterval(t);
    },30);
  };
}

const toLiliesBtn=document.getElementById('toLiliesBtn');
if(toLiliesBtn){
  toLiliesBtn.onclick=()=>{window.location.href='lirios.html';};
}

const replayBtn=document.getElementById('replayBtn');
if(replayBtn){
  replayBtn.onclick=()=>{
    document.getElementById('letterScreen').classList.add('hidden');
    document.getElementById('gardenScreen').classList.remove('hidden');
    scene='garden';
  };
}
const musicBtn=document.getElementById('musicBtn');
if(musicBtn){
  musicBtn.onclick=()=>{
    musicOn=!musicOn; startMusic();
    musicBtn.textContent=musicOn?'♪ ON':'♪ OFF';
  };
}

/* ═══════ BUCLE ═══════ */
function loop(){
  tick++;
  drawFx();
  if(scene==='welcome')welcomeLoop();
  else if(scene==='garden')gardenLoop();
  requestAnimationFrame(loop);
}
loop();