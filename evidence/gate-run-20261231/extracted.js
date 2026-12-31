
"use strict";
const cv=document.getElementById('c'),x=cv.getContext('2d');
const W=720,H=1280;let scale=1;
function fit(){const s=Math.min(innerWidth/W,innerHeight/H);scale=s;cv.style.width=(W*s)+'px';cv.style.height=(H*s)+'px';}
addEventListener('resize',fit);fit();
const clamp=(v,a,b)=>v<a?a:v>b?b:v, rnd=(a,b)=>a+Math.random()*(b-a);
let state='title',score=0,best=(()=>{try{return Math.max(0,parseInt(localStorage.getItem('tentides_best'),10)||0);}catch(e){return 0;}})(),lives=3,wave=1,tide=1,timer=10,quota=5,got=0,shake=0,flash=0,time=0,last=0,msg='',msgT=0;
let boat={x:360,y:1080,tx:360,tilt:0,inv:0},items=[],parts=[],stars=[];
for(let i=0;i<90;i++)stars.push({x:rnd(0,W),y:rnd(0,520),r:rnd(1,2.6),p:rnd(0,6.28)});
let AC=null;function beep(f,d=.12,type='sine',g=.06){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended'){const rp=AC.resume();if(rp&&rp.catch)rp.catch(()=>{});}const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(g,AC.currentTime);gn.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(gn).connect(AC.destination);o.start();o.stop(AC.currentTime+d);}catch(e){}}
function burst(px,py,col,n=16){for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(40,260);parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,l:rnd(.35,.8),col,r:rnd(2,5)});}}
function reset(){score=0;lives=3;wave=1;tide=1;timer=10;quota=5;got=0;spawnT=0;items=[];parts=[];boat={x:360,y:1080,tx:360,tilt:0,inv:0};state='play';msg='Catch 5 lanterns before the tide turns!';msgT=2.6;}
function spawn(){const rock=Math.random()<Math.min(.16+wave*.025,.38);
 items.push({x:rnd(50,670),y:-50,vy:rnd(215,300)+wave*16,vx:0,r:rock?rnd(30,44):26,rock,rot:rnd(0,6.28),vr:rnd(-1.4,1.4),ph:rnd(0,6.28)});}
let spawnT=0;
function tideTurn(){tide*=-1;wave++;flash=1;shake=Math.max(shake,7);
 if(got>=quota){const bonus=100+wave*10;score+=bonus;msg='TIDE TURNS! Quota met +'+bonus;beep(880,.22,'triangle',.09);setTimeout(()=>beep(1174,.25,'triangle',.08),110);}
 else{msg='TIDE TURNS! Quota missed — no bonus';beep(220,.3,'sawtooth',.045);}
 quota=Math.min(5+Math.floor(wave/2),9);got=0;timer=10;msgT=2.2;
 for(const it of items)it.vx+=tide*rnd(60,150);
 burst(360,180,'#9be7ff',34);}
function hit(it){if(boat.inv>0)return;lives--;boat.inv=1.4;shake=16;burst(it.x,it.y,'#ff8a7a',26);beep(140,.3,'sawtooth',.08);
 msg=lives>0?'Rock! '+lives+(lives===1?' hull left':' hulls left'):'The tide takes the last lantern…';msgT=2;
 if(lives<=0){state='over';if(score>best){best=score;try{localStorage.setItem('tentides_best',best);}catch(e){}}}}
function update(dt){time+=dt;if(msgT>0)msgT-=dt;if(flash>0)flash=Math.max(0,flash-dt*1.6);if(shake>0)shake=Math.max(0,shake-dt*38);
 for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=320*dt;p.l-=dt;}parts=parts.filter(p=>p.l>0);
 if(state!=='play')return;
 timer-=dt;if(timer<=0)tideTurn();
 if(timer<3.05&&Math.ceil(timer)!==Math.ceil(timer+dt))beep(660,.07,'sine',.035);
 spawnT-=dt;if(spawnT<=0){spawn();spawnT=Math.max(.34,.72-wave*.035);}
 const prev=boat.x;boat.x+=(boat.tx-boat.x)*Math.min(1,dt*11);boat.x=clamp(boat.x,62,658);
 boat.tilt=clamp((boat.x-prev)*.012,-.32,.32)+Math.sin(time*2.2)*.035;
 if(boat.inv>0)boat.inv-=dt;
 for(const it of items){it.y+=it.vy*dt;it.x+= (it.vx+tide*(26+wave*4))*dt;it.rot+=it.vr*dt;
  if(it.x<it.r){it.x=it.r;it.vx=Math.abs(it.vx)*.7} if(it.x>W-it.r){it.x=W-it.r;it.vx=-Math.abs(it.vx)*.7}
  const dx=it.x-boat.x,dy=it.y-(boat.y-26);
  if(dx*dx+dy*dy<(it.r+52)*(it.r+52)){it.dead=true;
   if(it.rock)hit(it);else{got++;const pts=25+Math.min(25,got*2);score+=pts;burst(it.x,it.y,'#ffd873',18);beep(720+got*55,.1,'triangle',.055);}}
  if(it.y>H+70)it.dead=true;}
 items=items.filter(i=>!i.dead);}
function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function text(s,px,py,size,col='#fff',align='center',weight=800){x.fillStyle=col;x.font=weight+' '+size+'px system-ui,sans-serif';x.textAlign=align;x.textBaseline='middle';x.fillText(s,px,py);}
function drawBG(){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#071d33');g.addColorStop(.42,'#0a3a5c');g.addColorStop(1,'#06283f');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(const s of stars){x.globalAlpha=.45+.4*Math.sin(time*2+s.p);x.fillStyle='#dff4ff';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();}x.globalAlpha=1;
 // moon
 x.fillStyle='#ffe9a8';x.beginPath();x.arc(596,128,52,0,7);x.fill();x.fillStyle='#0a2c49';x.beginPath();x.arc(622,112,46,0,7);x.fill();
 // distant headlands
 x.fillStyle='rgba(4,26,42,.85)';x.beginPath();x.moveTo(0,470);x.quadraticCurveTo(150,360,330,455);x.quadraticCurveTo(520,540,720,430);x.lineTo(720,1280);x.lineTo(0,1280);x.fill();
 // water bands moving with tide
 for(let i=0;i<9;i++){const yy=560+i*82+Math.sin(time*1.3+i)*7;x.strokeStyle='rgba(120,220,255,'+(0.10+i*0.018)+')';x.lineWidth=5;x.beginPath();
  for(let px=0;px<=W;px+=24){const py=yy+Math.sin(px*.018+time*(1.6*tide)+i*1.7)*10;px===0?x.moveTo(px,py):x.lineTo(px,py);}x.stroke();}
 // current arrows
 x.save();x.globalAlpha=.5;x.fillStyle='#9be7ff';const dir=tide;
 for(let i=0;i<3;i++){const ax=((time*90*dir+i*260)%900+900)%900-90,ay=620+i*190;
  x.beginPath();x.moveTo(ax,ay);x.lineTo(ax-dir*34,ay-14);x.lineTo(ax-dir*34,ay+14);x.closePath();x.fill();}x.restore();
 if(flash>0){x.fillStyle='rgba(155,231,255,'+(flash*.22)+')';x.fillRect(0,0,W,H);}}
function drawItem(it){x.save();x.translate(it.x,it.y);x.rotate(it.rot);
 if(it.rock){x.fillStyle='#263645';x.strokeStyle='#5b7d94';x.lineWidth=4;x.beginPath();
  const pts=[[-1,-.4],[-.55,-.95],[.25,-1],[1,-.25],[.8,.75],[0,1],[-.85,.65]];
  pts.forEach((p,i)=>i?x.lineTo(p[0]*it.r,p[1]*it.r):x.moveTo(p[0]*it.r,p[1]*it.r));x.closePath();x.fill();x.stroke();
  x.strokeStyle='rgba(190,225,245,.55)';x.lineWidth=3;x.beginPath();x.moveTo(-it.r*.5,-it.r*.35);x.lineTo(0,it.r*.1);x.lineTo(it.r*.45,-it.r*.2);x.stroke();}
 else{const pu=1+Math.sin(time*5+it.ph)*.07;x.scale(pu,pu);
  const gl=x.createRadialGradient(0,0,2,0,0,58);gl.addColorStop(0,'rgba(255,205,90,.85)');gl.addColorStop(1,'rgba(255,160,40,0)');x.fillStyle=gl;x.beginPath();x.arc(0,0,58,0,7);x.fill();
  x.fillStyle='#ffb84d';rr(-19,-27,38,54,13);x.fill();x.strokeStyle='#7a3c12';x.lineWidth=4;x.stroke();
  x.fillStyle='#fff3c4';rr(-10,-18,20,36,9);x.fill();x.strokeStyle='#7a3c12';x.beginPath();x.moveTo(-14,-27);x.lineTo(14,-27);x.moveTo(-14,27);x.lineTo(14,27);x.stroke();}
 x.restore();}
function drawBoat(){x.save();x.translate(boat.x,boat.y);x.rotate(boat.tilt);
 if(boat.inv>0&&Math.floor(time*12)%2===0)x.globalAlpha=.35;
 // wake
 x.strokeStyle='rgba(180,240,255,.55)';x.lineWidth=5;x.beginPath();x.moveTo(-58,42);x.quadraticCurveTo(0,66,58,42);x.stroke();
 // hull
 x.fillStyle='#8a4b24';x.beginPath();x.moveTo(-78,-6);x.lineTo(78,-6);x.lineTo(48,44);x.lineTo(-48,44);x.closePath();x.fill();
 x.fillStyle='#c97b3d';rr(-84,-20,168,22,9);x.fill();
 // mast + sail
 x.strokeStyle='#5b3317';x.lineWidth=8;x.beginPath();x.moveTo(0,-18);x.lineTo(0,-150);x.stroke();
 x.fillStyle='#fff6df';x.beginPath();x.moveTo(4,-148);x.quadraticCurveTo(74,-96,8,-34);x.closePath();x.fill();
 x.fillStyle='#ffd873';x.beginPath();x.moveTo(-4,-138);x.quadraticCurveTo(-58,-94,-6,-42);x.closePath();x.fill();
 // keeper + lantern
 x.fillStyle='#17324a';x.beginPath();x.arc(-28,-48,17,0,7);x.fill();rr(-46,-34,36,34,12);x.fill();
 x.fillStyle='#ffe28a';x.beginPath();x.arc(30,-58,13,0,7);x.fill();x.strokeStyle='#7a3c12';x.lineWidth=3;x.stroke();
 x.restore();}
function drawHUD(){ // timer ring: the 10 seconds, always visible
 const cx=360,cy=118,r=74,frac=clamp(timer/10,0,1);
 x.lineWidth=16;x.strokeStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
 x.strokeStyle=timer<3?'#ff7a66':'#ffd873';x.lineCap='round';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+frac*Math.PI*2);x.stroke();
 text(Math.ceil(Math.max(timer,0)),cx,cy-8,64,timer<3?'#ffb0a2':'#fff');
 text('SECONDS',cx,cy+38,19,'#bfe9ff','center',700);
 text('SCORE '+score,26,52,34,'#fff','left');text('BEST '+best,26,94,24,'#9fd8f2','left',700);
 text('TIDE '+(tide>0?'→':'←')+'  WAVE '+wave,694,52,30,'#bfe9ff','right');
 text('🏮 '+got+' / '+quota,694,94,30,got>=quota?'#8dffb0':'#ffd873','right');
 for(let i=0;i<3;i++){x.globalAlpha=i<lives?1:.18;text('⛵',52+i*48,150,36,'#fff');}x.globalAlpha=1;
 if(msgT>0){x.globalAlpha=clamp(msgT,0,1);x.fillStyle='rgba(3,20,34,.72)';rr(60,214,600,64,18);x.fill();
  text(msg,360,247,27,'#fff');x.globalAlpha=1;}}
function panel(title,lines,btn){x.fillStyle='rgba(2,14,24,.58)';x.fillRect(0,0,W,H);
 x.fillStyle='rgba(6,36,58,.94)';rr(56,300,608,560,30);x.fill();x.strokeStyle='rgba(155,231,255,.5)';x.lineWidth=3;x.stroke();
 text(title,360,382,74,'#ffd873');let yy=456;for(const l of lines){text(l,360,yy,29,'#eaf7ff','center',650);yy+=36;}
 x.fillStyle='#ffb84d';rr(190,724,340,92,46);x.fill();text(btn,360,771,38,'#442200');}
function draw(){x.save();if(shake>0)x.translate(rnd(-shake,shake),rnd(-shake,shake));
 drawBG();for(const it of items)drawItem(it);drawBoat();
 for(const p of parts){x.globalAlpha=clamp(p.l*1.6,0,1);x.fillStyle=p.col;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();}x.globalAlpha=1;
 if(state==='play')drawHUD();
 if(state==='title')panel('TEN TIDES',['Every 10 seconds,','the sea TURNS.','','Drag to steer the lantern boat.','Catch lanterns, dodge rocks,','meet the quota before zero.'],'▶  SET SAIL');
 if(state==='over')panel('THE TIDE WINS',['Score  '+score,'Best  '+best,'You reached wave '+wave+'.','','The sea turns every 10 seconds.','One more crossing?'],'↻  SAIL AGAIN');
 x.restore();}
function loop(ts){const dt=Math.min(.033,(ts-last)/1000||0);last=ts;update(dt);draw();requestAnimationFrame(loop);}
requestAnimationFrame(loop);
function pos(e){const r=cv.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return{x:(t.clientX-r.left)/r.width*W,y:(t.clientY-r.top)/r.height*H};}
function press(e){e.preventDefault();const p=pos(e);
 if(state!=='play'){if(p.x>150&&p.x<570&&p.y>680&&p.y<860){beep(660,.12,'triangle',.06);reset();}return;}
 boat.tx=p.x;}
let activePointer=null;
cv.addEventListener('pointerdown',e=>{activePointer=e.pointerId;try{cv.setPointerCapture(e.pointerId);}catch(err){}press(e);});
cv.addEventListener('pointermove',e=>{if(state==='play'&&(e.pointerType==='mouse'||e.pointerId===activePointer)){e.preventDefault();boat.tx=pos(e).x;}});
const endPointer=e=>{if(e.pointerId===activePointer)activePointer=null;};
cv.addEventListener('pointerup',endPointer);cv.addEventListener('pointercancel',endPointer);
if(!window.PointerEvent){cv.addEventListener('touchstart',press,{passive:false});cv.addEventListener('touchmove',e=>{e.preventDefault();if(state==='play')boat.tx=pos(e).x;},{passive:false});}
addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a')boat.tx=clamp(boat.tx-72,62,658);
 if(e.key==='ArrowRight'||e.key==='d')boat.tx=clamp(boat.tx+72,62,658);
 if((e.key===' '||e.key==='Enter')&&state!=='play')reset();});
