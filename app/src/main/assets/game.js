(()=>{
"use strict";
const $=id=>document.getElementById(id), canvas=$("playCanvas"),ctx=canvas.getContext("2d"),area=$("gameArea"),tools=$("gameTools");
let current=null,score=0,raf=0,entities=[],last=0,elapsed=0,playing=false,pointer=null,toastTimer=0;
let coins=Number(localStorage.getItem("kfw-coins")||0),best=Number(localStorage.getItem("kfw-best")||0),pet=JSON.parse(localStorage.getItem("kfw-pet")||'{"hunger":70,"fun":70,"rest":80}');
const names={fruit:"قاطع الفواكه",dash:"عدّاء الحديقة",memory:"ذاكرة الحيوانات",puzzle:"لغز الأشكال",bubble:"فقاعات المرح",pet:"حيواني اللطيف"};
const animals=["🐶","🐱","🐼","🦊","🐸","🐵","🐰","🦁"];
let W=0,H=0,spawn=0,lane=1,round=0,targets=[],memoryState=null,puzzleIndex=0,petMood="🐻";
function resize(){const r=canvas.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);W=Math.max(1,r.width);H=Math.max(1,r.height);canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0)}
new ResizeObserver(resize).observe(canvas);
function setScore(n){score=n;$("score").textContent=String(n)}
function addCoins(n){coins=Math.max(0,coins+n);localStorage.setItem("kfw-coins",coins);$("coins").textContent=coins}
function say(s){const t=$("toast");t.textContent=s;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),1500)}
function clearTools(){tools.innerHTML=""}
function begin(id){cancelAnimationFrame(raf);current=id;elapsed=0;last=0;spawn=0;round=0;entities=[];lane=1;setScore(0);clearTools();$("gameTitle").textContent=names[id];$("hint").textContent="المس الشاشة للعب";$("actionBtn").textContent="إعادة اللعب";playing=true;resize();
if(id==="memory")setupMemory();else if(id==="puzzle")setupPuzzle();else if(id==="pet")drawPet();else{canvas.style.display="block";tools.style.pointerEvents="none";loop(0)}
}
function open(id){$("home").classList.add("hidden");$("gameScreen").classList.remove("hidden");begin(id)}
function goHome(){playing=false;cancelAnimationFrame(raf);current=null;$("gameScreen").classList.add("hidden");$("home").classList.remove("hidden");$("coins").textContent=coins;$("bestLabel").textContent=best?"أفضل نتيجة: "+best+" ⭐":""}
function action(){if(!current)return;begin(current)}
function endGame(msg){playing=false;cancelAnimationFrame(raf);const earned=Math.floor(score/5);addCoins(earned);if(score>best){best=score;localStorage.setItem("kfw-best",best);$("bestLabel").textContent="أفضل نتيجة: "+best+" ⭐"}say(msg+" · +" + earned+" نجوم");$("actionBtn").textContent="العب مرة أخرى"}
function updateBest(){if(score>best){best=score;localStorage.setItem("kfw-best",best)}}
function roundRect(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
function loop(t){if(!playing||!current)return;const dt=Math.min((t-last)/1000||0,.04);last=t;elapsed+=dt;update(dt);draw();raf=requestAnimationFrame(loop)}
function update(dt){
if(current==="fruit"){spawn-=dt;if(spawn<=0){spawn=.55+Math.random()*.38;entities.push({x:W*(.12+Math.random()*.76),y:H+25,vy:-(H*.72+Math.random()*H*.36),vx:(Math.random()-.5)*100,r:19+Math.random()*10,emoji:["🍊","🍉","🍎","🍌","🍓","🍍","🍇"][Math.floor(Math.random()*7)],dead:false})}for(const e of entities){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=H*1.05*dt;if(e.y>H+70)e.dead=true}}
if(current==="dash"){spawn-=dt;if(spawn<=0){spawn=.78;const obstacleLane=Math.floor(Math.random()*3);const isCoin=Math.random()>.42;entities.push({x:laneX(obstacleLane),y:-35,type:isCoin?"⭐":"🪵",lane:obstacleLane,dead:false})}for(const e of entities){e.y+=H*.58*dt;if(e.y>H+50)e.dead=true;const px=laneX(lane),py=H*.78;if(Math.abs(e.y-py)<28&&e.lane===lane&&!e.dead){e.dead=true;if(e.type==="⭐"){setScore(score+5)}else{endGame("انتهت الجولة");return}}}}
if(current==="bubble"){spawn-=dt;if(spawn<=0){spawn=.24;entities.push({x:20+Math.random()*(W-40),y:H+24,r:12+Math.random()*18,vy:-(65+Math.random()*110),vx:(Math.random()-.5)*45,dead:false,hue:Math.random()*360})}for(const e of entities){e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.y<-45)e.dead=true}}
entities=entities.filter(e=>!e.dead);
}
function laneX(i){return W*(.22+i*.28)}
function draw(){
ctx.clearRect(0,0,W,H);const grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,"#b7ecff");grad.addColorStop(1,"#d8f8df");ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
if(current==="fruit"){for(const e of entities){ctx.font=(e.r*2)+"px system-ui";ctx.textAlign="center";ctx.fillText(e.emoji,e.x,e.y)}ctx.fillStyle="#326274";ctx.font="bold 15px system-ui";ctx.textAlign="center";ctx.fillText("اسحب إصبعك فوق الفاكهة 🍉",W/2,28)}
if(current==="dash"){ctx.fillStyle="#8bd59e";ctx.fillRect(W*.12,0,W*.76,H);ctx.strokeStyle="#ffffffaa";ctx.lineWidth=4;ctx.setLineDash([18,15]);ctx.beginPath();ctx.moveTo(W*.36,0);ctx.lineTo(W*.36,H);ctx.moveTo(W*.64,0);ctx.lineTo(W*.64,H);ctx.stroke();ctx.setLineDash([]);for(const e of entities){ctx.font="32px system-ui";ctx.textAlign="center";ctx.fillText(e.type,e.x,e.y)}ctx.font="42px system-ui";ctx.fillText("🏃",laneX(lane),H*.8);ctx.font="bold 14px system-ui";ctx.fillStyle="#315e4c";ctx.fillText("اسحب يميناً أو يساراً لتغيير المسار",W/2,25)}
if(current==="bubble"){for(const e of entities){ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,Math.PI*2);ctx.fillStyle="hsla("+e.hue+",90%,72%,.55)";ctx.fill();ctx.strokeStyle="hsla("+e.hue+",80%,48%,.9)";ctx.lineWidth=3;ctx.stroke();ctx.beginPath();ctx.arc(e.x-e.r*.3,e.y-e.r*.3,e.r*.18,0,Math.PI*2);ctx.fillStyle="#ffffffb0";ctx.fill()}ctx.fillStyle="#326274";ctx.font="bold 15px system-ui";ctx.textAlign="center";ctx.fillText("المس الفقاعات لتفجيرها 🫧",W/2,28)}
}
function point(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function pointerDown(e){if(!current||!playing)return;pointer=point(e);if(current==="fruit"||current==="bubble")hit(pointer);else if(current==="dash"){canvas.setPointerCapture(e.pointerId)}}
function pointerMove(e){if(!pointer||!playing)return;const p=point(e);if(current==="fruit")hit(p);if(current==="dash"){const dx=p.x-pointer.x;if(Math.abs(dx)>24){lane=Math.max(0,Math.min(2,lane+(dx>0?1:-1)));pointer=p}}}
function pointerUp(e){if(current==="dash"&&pointer){const p=point(e);const dx=p.x-pointer.x;if(Math.abs(dx)>15)lane=Math.max(0,Math.min(2,lane+(dx>0?1:-1)))}pointer=null}
function hit(p){for(const e of entities){if(e.dead)continue;if(Math.hypot(e.x-p.x,e.y-p.y)<e.r+22){e.dead=true;setScore(score+(current==="fruit"?10:5));if(current==="fruit")say("لذيذ! +10");}}}
canvas.addEventListener("pointerdown",pointerDown);canvas.addEventListener("pointermove",pointerMove);canvas.addEventListener("pointerup",pointerUp);canvas.addEventListener("pointercancel",()=>pointer=null);
function setupMemory(){canvas.style.display="none";const deck=[...animals.slice(0,6),...animals.slice(0,6)].sort(()=>Math.random()-.5);memoryState={deck,opened:[],matched:[],lock:false};const g=document.createElement("div");g.className="memory-grid";deck.forEach((a,i)=>{const b=document.createElement("button");b.className="memory-card";b.textContent="؟";b.onclick=()=>flipCard(i,b);g.appendChild(b)});tools.appendChild(g);$("hint").textContent="اكشف بطاقتين متشابهتين";}
function flipCard(i,b){const m=memoryState;if(!m||m.lock||m.opened.includes(i)||m.matched.includes(i))return;b.textContent=m.deck[i];b.classList.add("open");m.opened.push(i);if(m.opened.length===2){m.lock=true;const [a,c]=m.opened;if(m.deck[a]===m.deck[c]){m.matched.push(a,c);document.querySelectorAll(".memory-card")[a].classList.add("done");document.querySelectorAll(".memory-card")[c].classList.add("done");setScore(score+20);m.opened=[];m.lock=false;if(m.matched.length===m.deck.length){addCoins(10);say("أحسنت! أكملت الذاكرة");$("actionBtn").textContent="العب مجدداً"}}else setTimeout(()=>{const cards=document.querySelectorAll(".memory-card");cards[a].textContent="؟";cards[c].textContent="؟";cards[a].classList.remove("open");cards[c].classList.remove("open");m.opened=[];m.lock=false},700)}}
function setupPuzzle(){canvas.style.display="none";puzzleIndex=Math.floor(Math.random()*4);const opts=["🔺","🟦","🟢","⭐"];const q=document.createElement("div");q.className="choice-wrap";q.innerHTML='<div class="question">أين الشكل '+opts[puzzleIndex]+'؟</div><div class="choices">'+opts.map((v,i)=>'<button class="choice" data-i="'+i+'">'+v+'</button>').join("")+"</div>";tools.appendChild(q);q.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(Number(b.dataset.i)===puzzleIndex){setScore(score+10);say("إجابة صحيحة!");puzzleIndex=Math.floor(Math.random()*4);q.querySelector(".question").textContent="أين الشكل "+opts[puzzleIndex]+"؟"}else say("حاول مرة أخرى")});$("hint").textContent="درّب عينيك على ملاحظة الأشكال"}
function drawPet(){canvas.style.display="none";const wrap=document.createElement("div");wrap.className="pet-panel";wrap.innerHTML='<div class="pet-face" id="petFace">'+petMood+'</div><div class="pet-stats"><div class="stat">🍎 الجوع <div class="bar"><i id="hungerBar"></i></div></div><div class="stat">🎾 السعادة <div class="bar"><i id="funBar"></i></div></div><div class="stat">😴 النشاط <div class="bar"><i id="restBar"></i></div></div><div class="pet-actions"><button data-do="feed">🍎 أطعمه</button><button data-do="play">🎾 العب معه</button><button data-do="rest">🛏️ راحة</button></div></div>';tools.appendChild(wrap);wrap.querySelectorAll("button").forEach(b=>b.onclick=()=>petAction(b.dataset.do));refreshPet();$("hint").textContent="اعتنِ بصديقك ليبقى سعيداً"}
function refreshPet(){for(const k of ["hunger","fun","rest"]){const el=$(k+"Bar");if(el)el.style.width=pet[k]+"%"}}
function petAction(a){if(a==="feed"){pet.hunger=Math.min(100,pet.hunger+24);pet.fun=Math.min(100,pet.fun+5);petMood="🐻"}if(a==="play"){pet.fun=Math.min(100,pet.fun+23);pet.rest=Math.max(0,pet.rest-12);petMood="🐶"}if(a==="rest"){pet.rest=Math.min(100,pet.rest+28);pet.hunger=Math.max(0,pet.hunger-5);petMood="😴"}localStorage.setItem("kfw-pet",JSON.stringify(pet));$("petFace").textContent=petMood;refreshPet();setScore(score+5);addCoins(1);say("صديقك يشكرك!")}
window.KidsGame={open,goHome,action};
$("coins").textContent=coins;$("bestLabel").textContent=best?"أفضل نتيجة: "+best+" ⭐":"";
})();
