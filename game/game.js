"use strict";
/* Skyfall Sails — a sky-pirate roguelike deckbuilder. No dependencies, no network. */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* Card fields: cost, dmg x hits, block, draw, energy, heal, weak, vuln, burn, str, all, selfDmg, gold */
const CARDS=[
["cutlass","Cutlass Slash","⚔️","common",1,{dmg:7},"Deal 7 damage."],
["pistol","Deck Pistol","🔫","common",1,{dmg:6,draw:1},"Deal 6 damage. Draw 1."],
["buckler","Oak Buckler","🛡️","common",1,{block:8},"Gain 8 Block."],
["sail","Full Sail","⛵","common",1,{block:5,draw:1},"Gain 5 Block. Draw 1."],
["jab","Rigging Jab","🪢","common",0,{dmg:4},"Deal 4 damage. Free!"],
["rum","Spiced Rum","🍹","common",1,{heal:5},"Heal 5 HP."],
["flare","Signal Flare","🎆","common",1,{weak:2},"Apply 2 Weak (enemy attacks -25%)."],
["tar","Tar Pot","🪣","common",1,{vuln:2},"Apply 2 Vulnerable (+50% damage taken)."],
["ember","Ember Bomb","💣","common",1,{dmg:4,burn:3},"Deal 4 damage. Apply 3 Burn."],
["grapple","Grappling Hook","🪝","common",1,{dmg:5,weak:1},"Deal 5 damage. Apply 1 Weak."],
["plank","Reinforced Plank","🪵","common",1,{block:11},"Gain 11 Block."],
["coin","Lucky Doubloon","🪙","common",0,{gold:8},"Gain 8 gold. Free!"],
["broadside","Broadside!","💥","uncommon",2,{dmg:9,hits:2},"Deal 9 damage twice."],
["gust","Tailwind Gust","💨","uncommon",1,{energy:1,draw:1},"Gain 1 Energy. Draw 1."],
["parry","Perfect Parry","🤺","uncommon",1,{block:7,dmg:5},"Gain 7 Block. Deal 5 damage."],
["cannon","Deck Cannon","🎯","uncommon",2,{dmg:18},"Deal 18 damage."],
["storm","Storm Lantern","🏮","uncommon",1,{dmg:5,all:1},"Deal 5 damage to ALL enemies."],
["net","Sky Net","🕸️","uncommon",1,{weak:2,vuln:1},"Apply 2 Weak and 1 Vulnerable."],
["inferno","Inferno Flask","🔥","uncommon",1,{burn:6},"Apply 6 Burn (ticks each turn)."],
["rally","Rally the Crew","📣","uncommon",1,{str:2},"Gain 2 Strength (+damage per hit)."],
["feast","Captain's Feast","🍗","uncommon",1,{heal:9,draw:1},"Heal 9 HP. Draw 1."],
["aegis","Aegis Rigging","🧱","uncommon",2,{block:18},"Gain 18 Block."],
["duelist","Duelist's Flourish","🌹","uncommon",1,{dmg:4,hits:3},"Deal 4 damage 3 times."],
["spyglass","Spyglass","🔭","uncommon",0,{draw:2},"Draw 2 cards. Free!"],
["barrage","Cannon Barrage","☄️","rare",3,{dmg:8,hits:3,all:1},"Deal 8 damage 3 times to ALL."],
["kraken","Summon Sky-Kraken","🦑","rare",2,{dmg:14,weak:2},"Deal 14 damage. Apply 2 Weak."],
["phoenix","Phoenix Figurehead","🦅","rare",2,{heal:14,block:10},"Heal 14 HP. Gain 10 Block."],
["tempest","Tempest Heart","🌩️","rare",2,{str:3,energy:1},"Gain 3 Strength. Gain 1 Energy."],
["execution","Walk the Plank","🏴‍☠️","rare",2,{dmg:26},"Deal 26 damage."],
["bulwark","Floating Fortress","🏰","rare",2,{block:14,draw:2},"Gain 14 Block. Draw 2."],
["wildfire","Wildfire Sails","🧨","rare",2,{burn:5,all:1},"Apply 5 Burn to ALL enemies."],
["secondwind","Second Wind","🌬️","rare",1,{energy:2,draw:2},"Gain 2 Energy. Draw 2."],
["anchor","Drop Anchor","⚓","uncommon",2,{dmg:12,vuln:2},"Deal 12 damage. Apply 2 Vulnerable."],
["medic","Ship's Medic","⛑️","common",1,{heal:4,block:4},"Heal 4 HP. Gain 4 Block."],
["powder","Powder Keg","🧨","uncommon",1,{dmg:10,selfDmg:3},"Deal 10 damage. Take 3 damage."],
["compass","Golden Compass","🧭","rare",1,{draw:3,energy:1},"Draw 3. Gain 1 Energy."],
].map(a=>({id:a[0],name:a[1],icon:a[2],rarity:a[3],cost:a[4],fx:a[5],text:a[6]}));
const RELICS=[
["compass2","Brass Compass","🧭","Draw +1 card each turn."],
["heart","Ironwood Heart","❤️","Max HP +12, heal 12."],
["boots","Cloud Boots","🥾","Gain 6 Block at combat start."],
["coinpurse","Fat Coin Purse","👛","+40 gold now, +25% gold from fights."],
["whet","Whetstone","🪨","+1 Strength in every combat."],
["sailcloth","Golden Sailcloth","✨","Heal 3 HP after each fight."],
["lens","Storm Lens","🔍","First card each combat costs 0."],
["anchor2","Lucky Anchor","⚓","Energy +1 on turn 1 of each combat."]];
const ENEMIES={
 gull:{name:"Angry Sky-Gull",face:"🐦",hp:18,moves:[["peck",5],["peck",6],["squawk",0]]},
 imp:{name:"Cloud Imp",face:"👺",hp:24,moves:[["zap",7],["zap",8],["hex",0]]},
 boarder:{name:"Rival Boarder",face:"🥷",hp:34,moves:[["slash",9],["slash",11],["guard",8]]},
 harpy:{name:"Storm Harpy",face:"🦅",hp:40,moves:[["talons",6],["talons",6],["shriek",0]]},
 golem:{name:"Balloon Golem",face:"🎈",hp:58,moves:[["slam",13],["slam",15],["inflate",10]]},
 witch:{name:"Tempest Witch",face:"🧙",hp:48,moves:[["bolt",10],["curse",0],["bolt",12]]},
 admiral:{name:"ADMIRAL VANE, Sky Tyrant",face:"👑",hp:120,moves:[["broadside",14],["order",0],["broadside",16],["guard",14]]}};
let S=null;
function rng(){return S.rand()}
function ri(n){return Math.floor(rng()*n)}
function pick(a){return a[ri(a.length)]}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=ri(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function mkCard(id,up){const b=CARDS.find(c=>c.id===id);const c=JSON.parse(JSON.stringify(b));c.up=!!up;
 if(up){c.name+="+";if(c.fx.dmg)c.fx.dmg+=3;if(c.fx.block)c.fx.block+=4;if(c.fx.heal)c.fx.heal+=4;if(c.fx.burn)c.fx.burn+=2;c.text+=" (Upgraded!)";}return c}
function newRun(seed){
 S={seed:seed>>>0,rand:mulberry32(seed>>>0),screen:"map",hp:72,maxhp:72,gold:60,floor:0,row:-1,
 deck:[...Array(5)].map(()=>mkCard("cutlass")).concat([...Array(4)].map(()=>mkCard("buckler")),[mkCard("pistol"),mkCard("flare")]),
 relics:[],map:[],combat:null,log:"Choose your next island!",kills:0,turns:0,firstFight:true,muted:false,over:false};
 const types=["fight","fight","fight","event","shop","rest","elite"];
 for(let r=0;r<8;r++){const row=[];
  for(let i=0;i<3;i++){let t=r===0?"fight":r===7?"boss":r===6?["rest","shop","fight"][i]:pick(types);row.push({type:t,done:false});}
  S.map.push(row);}
 return S;}
function hasRelic(id){return S.relics.some(r=>r[0]===id)}
function startCombat(kind){
 const pool=S.floor<2?["gull"]:S.floor<4?["gull","imp","boarder"]:["imp","boarder","harpy","witch"];
 let foes=[];
 if(kind==="boss")foes=["admiral"];
 else if(kind==="elite")foes=[pick(["golem","witch"]),pick(pool)];
 else foes=S.firstFight?["gull"]:(rng()<0.45?[pick(pool),pick(pool)]:[pick(pool)]);
 const scale=1+S.floor*0.06;
 S.combat={kind,turn:1,energy:3,block:0,str:hasRelic("whet")?1:0,hand:[],draw:shuffle(S.deck.slice()),discard:[],
  enemies:foes.map(k=>{const e=ENEMIES[k];return{key:k,name:e.name,face:e.face,maxhp:Math.round(e.hp*scale),hp:Math.round(e.hp*scale),block:0,weak:0,vuln:0,burn:0,move:0,moves:e.moves}}),
  sel:-1,target:0,freeFirst:hasRelic("lens")};
 if(hasRelic("boots"))S.combat.block+=6;
 if(hasRelic("anchor2"))S.combat.energy+=1;
 drawCards(5+(hasRelic("compass2")?1:0));
 S.screen="combat";S.log=S.firstFight?"Tutorial: click a red attack card — it hits the gull automatically!":"Enemies show their next move above their heads. Plan around it!";
}
function drawCards(n){const c=S.combat;for(let i=0;i<n;i++){if(!c.draw.length){c.draw=shuffle(c.discard);c.discard=[];if(!c.draw.length)break}c.hand.push(c.draw.pop())}}
function damageEnemy(e,amt){let d=amt;if(e.vuln>0)d=Math.floor(d*1.5);const absorbed=Math.min(e.block,d);e.block-=absorbed;d-=absorbed;e.hp-=d;return d}
function playCard(idx,targetIdx){
 const c=S.combat;if(!c||S.over)return false;const card=c.hand[idx];if(!card)return false;
 const cost=c.freeFirst?0:card.cost;if(cost>c.energy)return false;
 const alive=c.enemies.filter(e=>e.hp>0);if(!alive.length)return false;
 let target=c.enemies[targetIdx]!=null&&c.enemies[targetIdx].hp>0?c.enemies[targetIdx]:alive[0];
 c.energy-=cost;c.freeFirst=false;c.hand.splice(idx,1);c.discard.push(card);const f=card.fx;let dealt=0;
 const targets=f.all?alive:[target];
 if(f.dmg)for(const e of targets)for(let h=0;h<(f.hits||1);h++)dealt+=damageEnemy(e,f.dmg+c.str);
 if(f.weak)targets.forEach(e=>e.weak+=f.weak);
 if(f.vuln)targets.forEach(e=>e.vuln+=f.vuln);
 if(f.burn)targets.forEach(e=>e.burn+=f.burn);
 if(f.block)c.block+=f.block; if(f.heal)S.hp=Math.min(S.maxhp,S.hp+f.heal);
 if(f.energy)c.energy+=f.energy; if(f.str)c.str+=f.str; if(f.gold)S.gold+=f.gold;
 if(f.selfDmg)S.hp-=f.selfDmg; if(f.draw)drawCards(f.draw);
 c.sel=-1;S.log="Played "+card.name+(dealt?" — "+dealt+" damage!":"!");
 checkCombatEnd();return true;}
function checkCombatEnd(){const c=S.combat;if(!c)return;
 if(S.hp<=0){S.hp=0;S.over=true;S.screen="end";return}
 if(c.enemies.every(e=>e.hp<=0)){S.kills+=c.enemies.length;
  let g=c.kind==="boss"?0:c.kind==="elite"?70+ri(30):28+ri(22);if(hasRelic("coinpurse"))g=Math.floor(g*1.25);S.gold+=g;
  if(hasRelic("sailcloth"))S.hp=Math.min(S.maxhp,S.hp+3);
  S.firstFight=false;
  if(c.kind==="boss"){S.over=true;S.won=true;S.screen="end";return}
  S.rewardGold=g;S.rewardCards=rewardChoices();S.rewardRelic=c.kind==="elite"?pick(RELICS.filter(r=>!hasRelic(r[0]))):null;
  S.screen="reward";}}
function rewardChoices(){const pool=CARDS.filter(c=>c.rarity!=="rare"||rng()<0.35);const out=[];while(out.length<3){const c=pick(pool);if(!out.includes(c))out.push(c)}return out}
function endTurn(){const c=S.combat;if(!c||S.over)return;S.turns++;
 c.discard.push(...c.hand);c.hand=[];
 for(const e of c.enemies){if(e.hp<=0)continue;
  if(e.burn>0){e.hp-=e.burn;e.burn=Math.max(0,e.burn-1);if(e.hp<=0)continue}
  const mv=e.moves[e.move%e.moves.length];e.move++;
  if(mv[0]==="guard"||mv[0]==="inflate")e.block+=mv[1];
  else if(mv[1]>0){let d=mv[1];if(e.weak>0)d=Math.floor(d*0.75);const ab=Math.min(c.block,d);c.block-=ab;S.hp-=(d-ab);S.log=e.name+" hits you for "+(d-ab)+"! (Block absorbed "+ab+")"}
  else if(mv[0]==="hex"||mv[0]==="curse"||mv[0]==="shriek"||mv[0]==="squawk"||mv[0]==="order"){e.block+=4;S.log=e.name+" screeches and gains Block!"}
  if(e.weak>0)e.weak--;if(e.vuln>0)e.vuln--;}
 if(S.hp<=0){S.hp=0;S.over=true;S.screen="end";return}
 c.turn++;c.energy=3;c.block=0;drawCards(5+(hasRelic("compass2")?1:0));checkCombatEnd();}
function intent(e){const mv=e.moves[e.move%e.moves.length];
 if(mv[0]==="guard"||mv[0]==="inflate")return{txt:"🛡️ Will gain "+mv[1]+" Block",cls:"def"};
 if(mv[1]>0){let d=mv[1];if(e.weak>0)d=Math.floor(d*0.75);return{txt:"⚔️ Will hit you for "+d,cls:""}}
 return{txt:"✨ Will buff itself",cls:"buff"}}
function chooseNode(r,i){if(r!==S.row+1)return;S.row=r;S.floor=r;const node=S.map[r][i];node.done=true;
 if(node.type==="fight"||node.type==="elite"||node.type==="boss")startCombat(node.type);
 else if(node.type==="rest")S.screen="rest";
 else if(node.type==="shop"){S.shop=[0,1,2].map(()=>{const c=pick(CARDS);return{card:c,price:c.rarity==="rare"?130:c.rarity==="uncommon"?85:50}});S.screen="shop"}
 else{S.event=pick(EVENTS);S.screen="event"}}
const EVENTS=[
 {t:"A stranded merchant waves from a balloon.",a:"Help her (+50 gold)",b:"Sail on (heal 8)",fa:()=>S.gold+=50,fb:()=>S.hp=Math.min(S.maxhp,S.hp+8)},
 {t:"A shrine to the Wind Mother glitters.",a:"Pray (heal 14)",b:"Take the offering (+70 gold, -6 HP)",fa:()=>S.hp=Math.min(S.maxhp,S.hp+14),fb:()=>{S.gold+=70;S.hp-=6}},
 {t:"An old chart shows a shortcut through a storm.",a:"Brave it (gain a rare card, -8 HP)",b:"Safe route (heal 6)",fa:()=>{S.deck.push(mkCard(pick(CARDS.filter(c=>c.rarity==="rare")).id));S.hp-=8},fb:()=>S.hp=Math.min(S.maxhp,S.hp+6)}];
/* ---------- UI ---------- */
let AC=null;
function beep(f){if(!S||S.muted||typeof window==="undefined")return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.value=0.06;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+0.18);o.stop(AC.currentTime+0.2)}catch(e){}}
const $=id=>document.getElementById(id);
function hud(){return `<div class="hud"><span>🏴‍☠️ Captain</span><span>❤️ ${S.hp}/${S.maxhp}</span><span>🪙 ${S.gold} gold</span><span>🗺️ Island row ${Math.max(0,S.row+1)}/8</span><span>🃏 Deck ${S.deck.length}</span><span>${S.relics.map(r=>r[2]).join(" ")}</span><span class="sp"></span><span>Seed ${S.seed}</span><button onclick="toggleMute()">${S.muted?"🔇 Unmute (M)":"🔊 Mute (M)"}</button></div>`}
function cardHTML(card,idx,onclick){const cost=S.combat&&S.combat.freeFirst?0:card.cost;
 return `<button class="card ${card.rarity} ${S.combat&&S.combat.sel===idx?"sel":""}" onclick="${onclick}"><span class="cost">${cost}</span><div class="icon">${card.icon}</div><h3>${card.name}</h3><div class="rar">${card.rarity}</div><p>${card.text}</p></button>`}
function render(){const app=$("app");if(!S){app.innerHTML=titleHTML();return}
 if(S.screen==="map")app.innerHTML=hud()+`<div class="hint">🗺️ Pick a glowing island in the next row. Reach the 👑 Boss at the top!</div>`+
  S.map.slice().reverse().map((row,ri2)=>{const r=7-ri2;return `<div class="maprow">${row.map((n,i)=>`<button class="node ${n.done?"done":""} ${r===S.row+1?"now":""}" ${r===S.row+1?"":"disabled"} onclick="uiNode(${r},${i})">${{fight:"⚔️ Fight",elite:"💀 Elite",rest:"🏕️ Rest",shop:"🛒 Shop",event:"❓ Event",boss:"👑 BOSS"}[n.type]}</button>`).join("")}</div>`}).join("")+
  `<p class="log">${S.log} &nbsp; Deck: ${S.deck.map(c=>c.name).join(", ")}</p>`;
 else if(S.screen==="combat"){const c=S.combat;
  app.innerHTML=hud()+`<div class="hint">${S.firstFight?"👉 STEP 1: Click an attack card. STEP 2: When Energy is spent, press END TURN (E). Block cards stop enemy hits!":"⚡ Energy "+c.energy+" — click cards to play them. With 2+ enemies, click a card then click its target."}</div>
  <div class="enemies">${c.enemies.map((e,i)=>e.hp<=0?`<div class="enemy"><div class="face">💨</div><h3>Defeated!</h3></div>`:`<div class="enemy ${c.sel>=0?"targetable":""}" id="enemy${i}" onclick="uiTarget(${i})"><div class="intent ${intent(e).cls}">${intent(e).txt}</div><div class="face">${e.face}</div><h3>${e.name}</h3><div class="hpbar"><div class="hpfill" style="width:${Math.max(0,e.hp/e.maxhp*100)}%"></div></div><b>❤️ ${e.hp}/${e.maxhp}</b> ${e.block?"🛡️ "+e.block:""}<div class="status">${e.weak?"😵 Weak "+e.weak+" ":""}${e.vuln?"🎯 Vulnerable "+e.vuln+" ":""}${e.burn?"🔥 Burn "+e.burn:""}</div></div>`).join("")}</div>
  <div class="hero"><span class="face">🏴‍☠️</span> You: ❤️ ${S.hp}/${S.maxhp} &nbsp; 🛡️ Block ${c.block} ${c.str?"💪 Strength "+c.str:""} &nbsp; <span class="energy">⚡ Energy ${c.energy}/3</span> &nbsp; Draw ${c.draw.length} · Discard ${c.discard.length}</div>
  <p class="log">${S.log}</p>
  <div class="hand">${c.hand.map((card,i)=>cardHTML(card,i,`uiCard(${i})`)).join("")||"<p>No cards left — end your turn!</p>"}</div>
  <div class="controls"><button onclick="uiEnd()">⏭️ END TURN (E)</button></div><p class="log">Keys 1–9 play cards · E ends turn · M mutes</p>`;}
 else if(S.screen==="reward")app.innerHTML=hud()+`<div class="panel"><h2>🎉 Victory! +${S.rewardGold} gold</h2><p>Pick <b>one card</b> to add to your deck — or skip to keep it lean.</p>${S.rewardRelic?`<p>💀 Elite reward relic: <b>${S.rewardRelic[2]} ${S.rewardRelic[1]}</b> — ${S.rewardRelic[3]}</p>`:""}</div><div class="hand">${S.rewardCards.map((c,i)=>cardHTML(mkCard(c.id),i,`uiReward(${i})`)).join("")}</div><div class="controls"><button onclick="uiReward(-1)">Skip card →</button></div>`;
 else if(S.screen==="rest")app.innerHTML=hud()+`<div class="panel"><h2>🏕️ Rest Island</h2><p>The crew patches the sails under a warm sky.</p></div><div class="controls"><button onclick="uiRest('heal')">❤️ Heal 24 HP</button> <button onclick="uiRest('up')">⬆️ Upgrade a random card</button></div>`;
 else if(S.screen==="shop")app.innerHTML=hud()+`<div class="hint">🛒 Shop — you have ${S.gold} gold. Click a card to buy it.</div><div class="hand">${S.shop.map((s,i)=>s.sold?"<div class='panel'>Sold!</div>":cardHTML(mkCard(s.card.id),i,`uiBuy(${i})`)+`<div class="energy">🪙 ${s.price}</div>`).join("")}</div><div class="controls"><button onclick="uiLeave()">Leave shop →</button></div>`;
 else if(S.screen==="event")app.innerHTML=hud()+`<div class="panel"><h2>❓ ${S.event.t}</h2></div><div class="controls"><button onclick="uiEvent('a')">${S.event.a}</button> <button onclick="uiEvent('b')">${S.event.b}</button></div>`;
 else if(S.screen==="end")app.innerHTML=`<div class="title"><div class="ship">${S.won?"🏆":"💀"}</div><h1>${S.won?"SKY CHAMPION!":"SHIP DOWN!"}</h1><p class="sub">${S.won?"Admiral Vane falls. The sky lanes are free — and the treasure is yours!":"Your ship drifts into the clouds… but every captain sails again."}</p><div class="how"><div>🗺️ Rows cleared<br><b>${S.row+1}/8</b></div><div>⚔️ Enemies beaten<br><b>${S.kills}</b></div><div>🃏 Final deck<br><b>${S.deck.length} cards</b></div><div>❤️ HP left<br><b>${S.hp}</b> · 🪙 ${S.gold} gold</div></div><button class="bigstart" onclick="uiStart()">▶ SAIL AGAIN</button><p>Seed ${S.seed} — share it to replay this exact run.</p></div>`;}
function titleHTML(){const seed=new URLSearchParams(location.search).get("seed")||Math.floor(Math.random()*999999);
 return `<div class="title"><div class="ship">⛵🏴‍☠️☁️</div><h1>SKYFALL SAILS</h1><p class="sub">A roguelike deckbuilder above the clouds.<br>Build your deck. Beat the Sky Tyrant. <b>10 seconds to learn.</b></p>
 <button class="bigstart" id="startBtn" onclick="uiStart()">▶ START SAILING</button>
 <div class="how"><div>🃏 <b>1. Click cards</b><br>Attacks hit enemies, Block stops their telegraphed hits. You get ⚡3 Energy per turn.</div>
 <div>🗺️ <b>2. Choose islands</b><br>Fights, elites, shops, rests and events — pick your route to the 👑 Boss.</div>
 <div>🏆 <b>3. Grow stronger</b><br>Draft from 36 cards, grab relics, upgrade at rests, spend gold at shops.</div></div>
 <p>Seed (optional): <input id="seed" value="${seed}"> &nbsp; Keys: 1–9 play card · E end turn · M mute</p></div>`}
function uiStart(){const el=$("seed");newRun(el?parseInt(el.value)||1:Math.floor(Math.random()*999999));beep(660);render()}
function uiNode(r,i){chooseNode(r,i);beep(520);render()}
function uiCard(i){const c=S.combat,card=c.hand[i];const cost=c.freeFirst?0:card.cost;
 if(cost>c.energy){S.log="Not enough ⚡ Energy for "+card.name+"! End your turn (E).";render();return}
 const alive=c.enemies.filter(e=>e.hp>0);
 if(alive.length>1&&card.fx.dmg&&!card.fx.all&&c.sel!==i){c.sel=i;S.log="Now click which enemy "+card.name+" should hit 👆";render();return}
 playCard(i,alive.length===1?c.enemies.indexOf(alive[0]):c.target);beep(880);render()}
function uiTarget(i){const c=S.combat;c.target=i;if(c.sel>=0){playCard(c.sel,i);beep(880)}render()}
function uiEnd(){endTurn();beep(330);render()}
function uiReward(i){if(i>=0)S.deck.push(mkCard(S.rewardCards[i].id));
 if(S.rewardRelic&&!hasRelic(S.rewardRelic[0])){S.relics.push(S.rewardRelic);
  if(S.rewardRelic[0]==="heart"){S.maxhp+=12;S.hp+=12} if(S.rewardRelic[0]==="coinpurse")S.gold+=40}
 S.combat=null;S.screen="map";S.log="Choose your next island!";beep(990);render()}
function uiRest(w){if(w==="heal")S.hp=Math.min(S.maxhp,S.hp+24);
 else{const opts=S.deck.map((c,i)=>[c,i]).filter(x=>!x[0].up);if(opts.length){const p=pick(opts);S.deck[p[1]]=mkCard(p[0].id,true);S.log="Upgraded "+S.deck[p[1]].name+"!"}}
 S.screen="map";render()}
function uiBuy(i){const s=S.shop[i];if(S.gold<s.price){alert("Not enough gold!");return}S.gold-=s.price;s.sold=true;S.deck.push(mkCard(s.card.id));beep(1200);render()}
function uiLeave(){S.screen="map";render()}
function uiEvent(w){(w==="a"?S.event.fa:S.event.fb)();if(S.hp<=0){S.hp=0;S.over=true;S.screen="end"}else S.screen="map";render()}
function toggleMute(){if(S)S.muted=!S.muted;render()}
if(typeof document!=="undefined"){document.addEventListener("DOMContentLoaded",render);
 document.addEventListener("keydown",e=>{if(!S){if(e.key==="Enter")uiStart();return}
  if(e.key==="m"||e.key==="M")toggleMute();
  else if(S.screen==="combat"&&(e.key==="e"||e.key==="E"))uiEnd();
  else if(S.screen==="combat"&&/^[1-9]$/.test(e.key)){const i=+e.key-1;if(S.combat.hand[i])uiCard(i)}});}
if(typeof module!=="undefined")module.exports={newRun,chooseNode,playCard,endTurn,uiRewardSafe:null,CARDS,RELICS,get S(){return S},setScreen:s=>{S.screen=s}};
