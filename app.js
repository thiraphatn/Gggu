const monsters=[
{name:"โลก (Earth)",icon:"🌍",hp:1,skill:"เกราะบรรยากาศ",fact:"ดาวเคราะห์หินที่มีน้ำของเหลวบนพื้นผิวและเป็นบ้านของสิ่งมีชีวิตที่เรารู้จัก"},
{name:"ดาวอังคาร (Mars)",icon:"🔴",hp:1,skill:"พายุฝุ่น",fact:"ดาวเคราะห์สีแดง มีบรรยากาศเบาบางและร่องรอยว่าครั้งหนึ่งเคยมีน้ำไหลบนพื้นผิว"},
{name:"ดาวพฤหัสบดี (Jupiter)",icon:"🪐",hp:3,skill:"พายุใหญ่แดง",fact:"ดาวเคราะห์ที่ใหญ่ที่สุดในระบบสุริยะ มีจุดแดงใหญ่ซึ่งเป็นพายุขนาดมหึมา"},
{name:"ดาวเสาร์ (Saturn)",icon:"🪐",hp:2,skill:"วงแหวนสะท้อน",fact:"โดดเด่นด้วยระบบวงแหวนขนาดใหญ่ ประกอบด้วยน้ำแข็งและเศษหินจำนวนมาก"},
{name:"ดาวศุกร์ (Venus)",icon:"🟠",hp:2,skill:"เรือนกระจก",fact:"มีบรรยากาศหนาแน่นมากและเป็นดาวเคราะห์ที่ร้อนที่สุดในระบบสุริยะ"},
{name:"ดาวพุธ (Mercury)",icon:"⚫",hp:1,skill:"ความเร็ววงโคจร",fact:"เป็นดาวเคราะห์ที่อยู่ใกล้ดวงอาทิตย์ที่สุดและโคจรรอบดวงอาทิตย์เร็วมาก"},
{name:"ดาวยูเรนัส (Uranus)",icon:"🔵",hp:2,skill:"หมุนตะแคง",fact:"แกนหมุนเอียงมากจนดูเหมือนหมุนตะแคงข้างเมื่อเทียบกับดาวเคราะห์ส่วนใหญ่"},
{name:"ดาวเนปจูน (Neptune)",icon:"🔵",hp:3,skill:"ลมความเร็วสูง",fact:"เป็นดาวเคราะห์ชั้นนอกที่มีลมในบรรยากาศเร็วมากและมีสีน้ำเงินเด่นชัด"},
{name:"ดวงอาทิตย์ (Sun)",icon:"☀️",hp:5,skill:"เปลวสุริยะ",fact:"ดาวฤกษ์ใจกลางระบบสุริยะ เป็นแหล่งพลังงานหลักที่ทำให้โลกมีสภาพเหมาะสมต่อชีวิต"},
{name:"ดวงจันทร์ (Moon)",icon:"🌕",hp:1,skill:"แรงโน้มถ่วง",fact:"เป็นดาวบริวารธรรมชาติของโลก และแรงโน้มถ่วงของดวงจันทร์มีส่วนสำคัญต่อปรากฏการณ์น้ำขึ้นน้ำลง"},
{name:"ทางช้างเผือก (Milky Way)",icon:"🌌",hp:4,skill:"แขนกังหัน",fact:"กาแล็กซีบ้านของระบบสุริยะ เป็นกาแล็กซีแบบกังหันมีคาน"},
{name:"แอนดรอเมดา (Andromeda)",icon:"🌀",hp:4,skill:"แรงดึงดูดกาแล็กซี",fact:"กาแล็กซีขนาดใหญ่ใกล้เคียงทางช้างเผือกและอยู่ในกลุ่มกาแล็กซีท้องถิ่น"},
{name:"เนบิวลานายพราน (Orion Nebula)",icon:"✨",hp:2,skill:"แหล่งกำเนิดดาว",fact:"บริเวณก่อกำเนิดดาวฤกษ์ที่สว่างและโดดเด่น เป็นแหล่งศึกษาการเกิดดาว"},
{name:"พัลซาร์ (Pulsar)",icon:"💫",hp:3,skill:"คลื่นแม่เหล็ก",fact:"ดาวนิวตรอนที่หมุนเร็วและปล่อยลำคลื่นรังสีเป็นจังหวะสม่ำเสมอ"},
{name:"หลุมดำ (Black Hole)",icon:"⚫",hp:5,skill:"แรงโน้มถ่วงสุดขั้ว",fact:"บริเวณอวกาศที่แรงโน้มถ่วงรุนแรงจนแสงไม่สามารถหลบหนีออกมาได้เมื่อข้ามขอบฟ้าเหตุการณ์"}
];

const skins=[
{name:"ยานสำรวจ",icon:"🚀",price:0,skill:"ยิงพื้นฐาน"},
{name:"ยานพลาสมา",icon:"🛸",price:80,skill:"ยิงแรงขึ้น 25%"},
{name:"ยานแสงดาว",icon:"🚀✨",price:150,skill:"ยิงเร็วขึ้น 30%"},
{name:"ยานเนบิวลา",icon:"🛰️",price:250,skill:"มีเกราะพิเศษ +1 ❤️"},
{name:"ยานหลุมดำ",icon:"👾",price:400,skill:"ดูดเหรียญโบนัส"},
{name:"ยานผู้พิทักษ์จักรวาล",icon:"🚀🌟",price:700,skill:"ยิงทะลุเป้าหมาย"}
];

let coins=Number(localStorage.coins||0), owned=JSON.parse(localStorage.owned||"[0]"), currentSkin=Number(localStorage.skin||0);
let game=null, timer=null, enemyTimer=null, paused=false;

function $(id){return document.getElementById(id)}
function save(){localStorage.coins=coins;localStorage.owned=JSON.stringify(owned);localStorage.skin=currentSkin;$("coins").textContent=coins}
function hideAll(){["menu","mode","game","skins","codex","how"].forEach(x=>$(x).classList.add("hidden"))}
function backMenu(){hideAll();$("menu").classList.remove("hidden");save()}
function showMode(){hideAll();$("mode").classList.remove("hidden")}
function showHow(){hideAll();$("how").classList.remove("hidden")}
function showSkins(){hideAll();$("skins").classList.remove("hidden");renderSkins()}
function showCodex(){hideAll();$("codex").classList.remove("hidden");$("codexList").innerHTML=monsters.map((m,i)=>`<div class="card"><b>${m.icon} ${m.name}</b><p>${m.fact}</p><span class="skill">สกิล: ${m.skill}</span><span class="skill">HP ${m.hp}</span></div>`).join("")}

function renderSkins(){
 $("skinList").innerHTML=skins.map((s,i)=>`<div class="card skin"><span class="skinIcon">${s.icon}</span><div><b>${s.name}</b><br><small>${s.skill}</small><br>🪙 ${s.price}</div><button class="${owned.includes(i)?"owned":""}" onclick="buySkin(${i})">${currentSkin===i?"ใช้อยู่":owned.includes(i)?"ใช้":"ซื้อ"}</button></div>`).join("")
}
function buySkin(i){
 if(!owned.includes(i)){if(coins<skins[i].price)return alert("เหรียญไม่พอ");coins-=skins[i].price;owned.push(i)}
 currentSkin=i;save();renderSkins()
}

function startGame(mode){
 hideAll();$("game").classList.remove("hidden");
 const base=[0.72,0.58,0.45,0.34][mode];
 game={mode,hp:5,score:0,time:60,combo:0,x:50,kills:0,spawn:base,level:mode};
 if(currentSkin===3)game.hp++;
 updateHUD();paused=false;
 clearInterval(timer);clearInterval(enemyTimer);
 timer=setInterval(()=>{if(!paused){game.time--;updateHUD();if(game.time<=0)endGame(true)}},1000);
 enemyTimer=setInterval(spawnEnemy,Math.max(350,game.spawn*1000));
}
function updateHUD(){$("hp").textContent=game.hp;$("score").textContent=game.score;$("time").textContent=game.time;$("combo").textContent=game.combo}
function move(dir){if(!game||paused)return;game.x=Math.max(8,Math.min(92,game.x+dir*8));$("ship").style.left=game.x+"%"}
function shoot(){
 if(!game||paused)return;
 const bullet=document.createElement("div");bullet.className="bullet";bullet.style.left=game.x+"%";bullet.style.bottom="90px";$("arena").appendChild(bullet);
 let y=90;const iv=setInterval(()=>{
  if(paused)return;
  y+=12;bullet.style.bottom=y+"px";
  const es=[...document.querySelectorAll(".enemy")];let hit=null;
  for(const e of es){const ex=parseFloat(e.dataset.x),ey=parseFloat(e.dataset.y);if(Math.abs(ex-game.x)<7&&ey>0&&ey<95){hit=e;break}}
  if(hit){clearInterval(iv);bullet.remove();damageEnemy(hit);return}
  if(y>650){clearInterval(iv);bullet.remove()}
 },30)
}
function spawnEnemy(){
 if(!game||paused)return;
 const m=monsters[Math.floor(Math.random()*monsters.length)];
 const e=document.createElement("div");e.className="enemy";e.dataset.x=10+Math.random()*80;e.dataset.y=100;
 e.dataset.hp=m.hp;e.dataset.name=m.name;e.dataset.monster=monsters.indexOf(m);
 e.style.left=e.dataset.x+"%";e.style.top="0%";e.innerHTML=`${m.icon}<div class="enemyName">${m.name.split(" (")[0]}</div>`;$("enemies").appendChild(e);
 const speed=0.35+game.level*.12+Math.random()*.18;
 const iv=setInterval(()=>{
  if(paused)return;
  let y=+e.dataset.y+speed;e.dataset.y=y;e.style.top=y+"%";
  if(y>77){clearInterval(iv);e.remove();game.hp--;game.combo=0;updateHUD();if(game.hp<=0)endGame(false)}
 },30);e._iv=iv
}
function damageEnemy(e){
 e.dataset.hp=+e.dataset.hp-1;
 if(+e.dataset.hp>0){e.style.transform="translate(-50%,-50%) scale(1.15)";setTimeout(()=>e.style.transform="",100);return}
 clearInterval(e._iv);e.remove();game.kills++;game.combo++;game.score+=10*game.combo;coins+=5+Math.min(10,game.combo);updateHUD();save();
 if(game.kills%3===0)showFact(Number(e.dataset.monster))
}
function showFact(i){paused=true;const m=monsters[i];$("modalContent").innerHTML=`<div style="font-size:55px">${m.icon}</div><h2>${m.name}</h2><p class="fact">${m.fact}</p><div class="skill">สกิลมอนสเตอร์: ${m.skill}</div><p>⭐ คุณทำลายครบ 3 ตัวแล้ว! ได้เรียนรู้ข้อมูลใหม่</p>`;$("modal").classList.remove("hidden")}
function resume(){paused=false;$("modal").classList.add("hidden")}
function endGame(win){paused=true;clearInterval(timer);clearInterval(enemyTimer);document.querySelectorAll(".enemy").forEach(e=>e.remove());setTimeout(()=>{alert(win?`ภารกิจสำเร็จ! คะแนน ${game.score}`:`ยานเสียหาย! คะแนน ${game.score}`);backMenu()},50)}
function quitGame(){if(confirm("ออกจากภารกิจ?")){clearInterval(timer);clearInterval(enemyTimer);backMenu()}}
save();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");
