/* ================= HẦM KHO BÁU: căn hầm 8 phòng dưới biệt thự, mỗi phòng một câu đố, cuối hầm là kho báu ================= */
const VLT={z0:-84,room:12,n:8,x:6.5};const VZ=i=>VLT.z0-16-i*VLT.room; // tâm phòng i
const TREASURES=[{k:'tr_chest',n:'Rương vàng cổ',e:'🪙'},{k:'tr_throne',n:'Ngai vàng tình yêu',e:'👑'},{k:'tr_crystal',n:'Pha lê ước nguyện',e:'🔮'},{k:'tr_lamp',n:'Đèn thần',e:'🪔'},{k:'tr_statue',n:'Tượng đôi uyên ương',e:'🗿'},{k:'tr_globe',n:'Quả cầu tuyết kỷ niệm',e:'🔮'}];
const SOLO_T=['riddle','cipher','lock','slide','lights','simon','hanoi','sudoku','pipes','order','nono','anagram','maze'],COOP_T=['plates','split','levers'];
function vaultState(){return {n:1,room:0,...(S.state.vault||{})}}
function vaultLvl(){return Math.min(5,1+Math.floor((vaultState().n-1)/2))}
function huntPlan(n){const r=seeded(n*9973+17);const solo=shufR(SOLO_T,r).slice(0,5),first=['riddle','anagram','order'][Math.floor(r()*3)];const rest=shufR([...solo.filter(t=>t!==first).slice(0,4),...COOP_T],r);return [first,...rest]}
function roomSeed(n,i){return n*1000+i*37+11}
function vaultOpen(i){return vaultState().room>i}
/* ---------- dựng hầm ---------- */
function buildVault(){
  if(W.vaultBuilt)return;W.vaultBuilt=true;const g=new THREE.Group();W.scene.add(g);W.vaultG=g;const len=VLT.n*VLT.room+20,zc=VLT.z0-len/2+4;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(VLT.x*2+2,len),M('#5b4a52'));fl.rotation.x=-Math.PI/2;fl.position.set(0,.01,zc);fl.receiveShadow=true;g.add(fl);
  const tiles=new THREE.Mesh(new THREE.PlaneGeometry(VLT.x*2,len,7,40),new THREE.MeshBasicMaterial({color:'#3b2f36',wireframe:true,transparent:true,opacity:.25}));tiles.rotation.x=-Math.PI/2;tiles.position.set(0,.02,zc);g.add(tiles);
  const stone='#6d5f66';const wallV=(x1,z1,x2,z2,gate)=>{const len=Math.hypot(x2-x1,z2-z1),m=new THREE.Mesh(rbox(len+.3,3.6,.5,.06,2),M(stone));m.position.set((x1+x2)/2,1.8,(z1+z2)/2);m.rotation.y=-Math.atan2(z2-z1,x2-x1);g.add(m);const w={x1,z1,x2,z2,fl:0};if(gate!=null)w.gate=gate;W.walls.push(w);return m};
  const zEnd=VZ(VLT.n)-VLT.room/2;wallV(-VLT.x,VLT.z0,-VLT.x,zEnd);wallV(VLT.x,VLT.z0,VLT.x,zEnd);wallV(-VLT.x,VLT.z0,VLT.x,VLT.z0);wallV(-VLT.x,zEnd,VLT.x,zEnd);
  W.gates=[];
  for(let i=0;i<=VLT.n;i++){const z=VZ(i)+VLT.room/2;wallV(-VLT.x,z,-1.3,z);wallV(1.3,z,VLT.x,z);
    if(i<VLT.n||true){const gt=new THREE.Group();gt.position.set(0,0,z);for(let b=-1;b<=1;b+=.4)mesh(cyl(.07,.07,3,6),'#c9a227',b,1.5,0,gt);mesh(rbox(2.6,.2,.2,.05),'#c9a227',0,3,0,gt);g.add(gt);W.gates.push(gt);W.walls.push({x1:-1.3,z1:z,x2:1.3,z2:z,fl:0,gate:i-1})}
    // đuốc
    [-1,1].forEach(s=>{const t=emojiSprite('🔥',.6);t.position.set(s*(VLT.x-.4),2.3,VZ(i)+VLT.room/2-1.2);t.material.fog=false;g.add(t);mesh(cyl(.05,.07,.6,6),'#5a3a2a',s*(VLT.x-.35),1.8,VZ(i)+VLT.room/2-1.2,g)});
  }
  // trang trí: cột, thùng, xương rồng đá…
  const r=seeded(5);for(let i=0;i<VLT.n;i++){const z=VZ(i);[[-5,z-3],[5,z+3]].forEach(([x,zz])=>{mesh(cyl(.35,.4,3.4,8),'#7d6e76',x,1.7,zz,g);W.circles.push({x,z:zz,r:.45,fl:0})});
    if(r()<.7){mesh(rbox(.8,.8,.8,.06),'#8b5a3c',-4.6,.4,z+1.5,g);W.circles.push({x:-4.6,z:z+1.5,r:.55,fl:0})}if(r()<.5){mesh(cyl(.35,.35,.9,10),'#7a5236',4.5,.45,z-1,g);W.circles.push({x:4.5,z:z-1,r:.45,fl:0})}
    const dec=emojiSprite(['🕸️','💀','🕯️','🗝️','📜','⚱️'][i%6],.7);dec.position.set(i%2?-5.5:5.5,.5,z);g.add(dec)}
  // bệ câu đố mỗi phòng
  W.pedestals=[];for(let i=0;i<VLT.n;i++){const p=new THREE.Group();p.position.set(0,0,VZ(i)+1);mesh(cyl(.5,.6,1,10),'#8c7c84',0,.5,0,p);const s=emojiSprite('❔',.6);s.position.y=1.4;p.add(s);p.userData.sp=s;g.add(p);W.pedestals.push(p);W.circles.push({x:0,z:VZ(i)+1,r:.55,fl:0})}
  // nút áp lực (dùng cho phòng có câu đố plates)
  W.plates=[-3,3].map(x=>{const m=new THREE.Mesh(cyl(.7,.7,.08,20),M('#7d8ca3'));m.position.set(x,.05,0);m.visible=false;g.add(m);return m});
  // kho báu cuối hầm
  const ch=new THREE.Group();ch.position.set(0,0,VZ(VLT.n)+1);mesh(rbox(1.4,.8,.9,.1),'#a0522d',0,.4,0,ch);const lid=mesh(rbox(1.45,.35,.95,.15),'#c9a227',0,.95,0,ch);ch.userData.lid=lid;mesh(rbox(.2,.3,.05,.03),'#f0c040',0,.65,.46,ch);
  const glow=emojiSprite('✨',1.2);glow.position.y=1.6;ch.add(glow);g.add(ch);W.chest=ch;W.circles.push({x:0,z:VZ(VLT.n)+1,r:.9,fl:0});
  const tag=textSprite('💎 Kho báu bí ẩn',{h:.35});tag.position.set(0,2.4,VZ(VLT.n)+1);g.add(tag);
  // thang lên & hòm lời nhắn ở sảnh
  const lad=new THREE.Group();lad.position.set(0,0,VLT.z0-.6);[-.4,.4].forEach(x=>mesh(cyl(.05,.05,3.2,6),'#8b5a3c',x,1.6,0,lad));for(let y=.3;y<3;y+=.4)mesh(cyl(.035,.035,.8,6),'#8b5a3c',0,y,0,lad).rotation.z=Math.PI/2;g.add(lad);
  const box=BUILD.mailbox('#c9a227');box.position.set(-4,0,VLT.z0-3);g.add(box);const bd=BUILD.stand('#8c7c84','','🧩');bd.position.set(4,0,VLT.z0-3);g.add(bd);
  const t2=textSprite('🗝️ Hầm kho báu',{h:.4});t2.position.set(0,3.2,VLT.z0-1);g.add(t2);
  // cửa sập trong phòng khách
  const hatch=new THREE.Group();hatch.position.set(-4.6,.08,4.2);mesh(rbox(1.3,.06,1.3,.04),'#7a5236',0,0,0,hatch);mesh(tor(.12,.03),'#c9a227',0,.06,0,hatch).rotation.x=Math.PI/2;W.scene.add(hatch);
  W.inter.push(
    {id:'hatch',x:-4.6,z:4.2,fl:0,r:1.4,label:()=>'Xuống hầm kho báu',icon:'🗝️',act:()=>enterVault()},
    {id:'ladder',x:0,z:VLT.z0-1,fl:0,r:1.6,label:()=>'Leo lên nhà',icon:'🪜',act:()=>{const me=LV.me;me.x=-4.6;me.z=3;me.fl=0;W.target=null;livePublish3D(true);sfx('open')}},
    {id:'vnote',x:-4,z:VLT.z0-3,fl:0,r:1.5,label:()=>'Cất lời nhắn vào kho báu',icon:'💌',act:()=>openVaultNote()},
    {id:'vdaily',x:4,z:VLT.z0-3,fl:0,r:1.5,label:()=>'Câu đố hằng ngày',icon:'🧩',act:()=>openDailyRiddle()},
    {id:'vchest',x:0,z:VZ(VLT.n)+1,fl:0,r:1.8,label:()=>vaultState().done?'Kho báu đã mở':'Mở kho báu!',icon:'💎',act:()=>openTreasure()});
  for(let i=0;i<VLT.n;i++)W.inter.push({id:'ped'+i,x:0,z:VZ(i)+1,fl:0,r:1.7,label:()=>roomLabel(i),icon:'🧩',act:()=>openPuzzle(i)});
  ZONES.push({k:'vault',n:'Hầm kho báu',e:'🗝️',x:0,z:VZ(3),r:60});
  vaultSync();
}
function roomLabel(i){const v=vaultState(),t=huntPlan(v.n)[i];if(v.room>i)return `Phòng ${i+1}: đã giải ✓`;if(v.room<i)return `Phòng ${i+1}: cổng trước chưa mở`;return `Phòng ${i+1}: ${PZ[t].n}`}
function enterVault(){const me=LV.me;me.x=0;me.z=VLT.z0-2.5;me.fl=0;me.y=0;W.target=null;livePublish3D(true);sfx('open');if(!ls.get('vaultTut',false)){ls.set('vaultTut',true);setTimeout(()=>openSheet('Hầm kho báu 🗝️',`<div class="tour"><div class="tic">🗝️💎</div><h3>Cuộc săn kho báu #${vaultState().n}</h3><p>Hầm có <b>${VLT.n} phòng đá</b>. Mỗi phòng có một bệ đá ❔ chứa câu đố — giải xong cổng vàng mới mở. Một số phòng <b>bắt buộc hai người phối hợp</b>. Cuối hầm là kho báu bí ẩn!</p><p class="mu sm">Ở sảnh: 💌 cất lời nhắn bí mật vào kho báu cho người ấy · 🧩 câu đố hằng ngày.</p></div>`),300)}}
function inVault(){return LV.me&&LV.me.z<VLT.z0+2}
/* cập nhật cổng, bệ, nút áp lực theo tiến độ */
function vaultSync(){if(!W.vaultBuilt)return;const v=vaultState(),plan=huntPlan(v.n);
  W.gates.forEach((gt,k)=>{const open=k===0||vaultOpen(k-1);gt.userData.tY=open?5:0});
  W.pedestals.forEach((p,i)=>{const t=plan[i],solved=v.room>i;const e=solved?'✅':PZ[t].e;if(p.userData.e!==e){p.remove(p.userData.sp);disposeSprite(p.userData.sp);const s=emojiSprite(e,.6);s.position.y=1.4;p.add(s);p.userData.sp=s;p.userData.e=e}});
  const pi=plan.indexOf('plates');W.plates.forEach(m=>{m.visible=pi>=0;m.position.z=VZ(Math.max(0,pi))-2});W.platesRoom=pi;
  if(W.chest)W.chest.userData.lid.rotation.x=v.done?-1.1:0;
}
function vaultStep(dt){if(!W.vaultBuilt)return;(W.gates||[]).forEach(g=>{const t=g.userData.tY||0;g.position.y+=(t-g.position.y)*Math.min(1,dt*3);g.visible=g.position.y<4.6});
  const v=vaultState(),pi=W.platesRoom;if(pi>=0&&v.room===pi&&W.plates[0].visible){const occ=W.plates.map(pl=>[LV.me,LV.ptPrev&&ptOn(LV.ptPrev)?LV.pt:null].some(c=>c&&Math.hypot(c.x-pl.position.x,c.z-pl.position.z)<.8));
    W.plates.forEach((pl,k)=>pl.material=M(occ[k]?'#f0c040':'#7d8ca3',occ[k]?{emissive:'#a07000'}:{}));if(occ[0]&&occ[1]&&!W.platesDone){W.platesDone=true;solveRoom(pi,'plates')}}else W.platesDone=false}
function vaultLight(){const iv=inVault();if(iv===W.wasVault)return iv;W.wasVault=iv;
  if(iv){W.scene.fog.near=4;W.scene.fog.far=26;if(!W.torch){W.torch=new THREE.PointLight('#ffb36b',1.3,14);W.scene.add(W.torch)}W.torch.visible=true}else{W.scene.fog.near=45;W.scene.fog.far=120;if(W.torch)W.torch.visible=false}return iv}
/* ---------- câu đố: đồng bộ trạng thái thời gian thực ---------- */
const VL={live:null,open:null,writeT:0};
function vaultLiveFor(i){const v=vaultState();const L=VL.live;if(L&&L.n===v.n&&L.i===i)return L;const t=huntPlan(v.n)[i];return {n:v.n,i,t,ps:PZ[t].gen(seeded(roomSeed(v.n,i)),vaultLvl()),v:0,by:'',ts:0}}
function vaultApply(msg){if(!msg||!msg.ps)return;const cur=VL.live;if(cur&&cur.n===msg.n&&cur.i===msg.i&&((msg.v<cur.v)||(msg.v===cur.v&&msg.ts<=cur.ts)))return;VL.live=msg;if(VL.open===msg.i)pzRender();if(PZ[msg.t]&&PZ[msg.t].ok(msg.ps)&&vaultState().room===msg.i)solveRoom(msg.i,msg.t)}
function vaultSend(ps){const cur=vaultLiveFor(VL.open);const msg={n:cur.n,i:cur.i,t:cur.t,ps,v:(cur.v||0)+1,by:S.me,ts:Date.now()};VL.live=msg;pzRender();
  p2pSend({k:'vault',m:msg});if(LV.roomApi)LV.roomApi.emit('vault',msg).catch(()=>{});
  clearTimeout(VL.wt);VL.wt=setTimeout(()=>{const m={...VL.live};delete m.ps._soft;S.B.doc('games/vault').set(m).catch(()=>{})},ps._soft?600:120);
  if(PZ[msg.t].ok(ps))solveRoom(msg.i,msg.t)}
function openPuzzle(i){const v=vaultState();if(v.room<i){toast('Cổng phòng trước chưa mở — giải phòng trước đã');return}if(v.room>i){toast('Phòng này đã giải ✓');return}
  VL.open=i;HSEL=-1;OSEL=-1;const t=huntPlan(v.n)[i];
  openSheet(`Phòng ${i+1}/${VLT.n}: ${PZ[t].e} ${PZ[t].n}`,`<div id="pzBox" class="pzbox"></div><div class="row"><button class="btn ghost sm" id="pzHint">💡 Gợi ý (30🪙)</button><span class="sp"></span><span class="mu sm" id="pzNet"></span></div>`,()=>{pzRender();
    $('#pzHint').onclick=()=>{if(!spend(30))return;const L=vaultLiveFor(i);toast('💡 '+(PZ[t].hint?PZ[t].hint(L.ps):'Thử bình tĩnh quan sát lại nhé'))}})}
function pzRender(){const el=$('#pzBox');if(!el||VL.open==null)return;const L=vaultLiveFor(VL.open),P=PZ[L.t];el.innerHTML=P.view(L.ps)+(L.by&&L.by!==S.me&&Date.now()-L.ts<4000?`<div class="mu sm">✋ ${esc(nm(L.by))} vừa thao tác</div>`:'');P.bind(el,L.ps,vaultSend);
  const net=$('#pzNet');if(net)net.textContent=P2P.state==='open'?'⚡ Kết nối trực tiếp':LV.roomApi?'⚡ Thời gian thực':'☁️ Đồng bộ qua máy chủ'}
function solveRoom(i,t){const v=vaultState();if(v.room!==i)return;setState({vault:{room:i+1,solvedAt:{[i]:Date.now()}}},{silent:true});flushState();addCoins(60);questProg('game');
  p2pSend({k:'solved',i});sfx('fanfare');haptic([40,40,80]);toast(`🔓 Phòng ${i+1} đã mở! +60🪙`);if(VL.open===i){closeSheet();VL.open=null}vaultSync();if(i+1>=VLT.n)setTimeout(()=>toast('💎 Cánh cổng cuối đã mở — kho báu đang chờ!'),1200)}
/* ---------- kho báu ---------- */
function openTreasure(){const v=vaultState();if(v.room<VLT.n){toast('Cần giải hết '+VLT.n+' phòng trước');return}
  const tr=TREASURES[(v.n-1)%TREASURES.length];const notes=v.notes||{},mine=notes[partner()];
  if(!v.done){setState({vault:{done:true,doneAt:Date.now(),total:(v.total||0)+1},inv3:{[tr.k]:((S.state.inv3||{})[tr.k]||0)+1},gems:(S.state.gems||0)+5,coins:(S.state.coins||0)+500},{silent:true});sfx('fanfare');fireworks(8);haptic([80,40,80,40,160]);vaultSync();achCheck()}
  openSheet('💎 Kho báu bí ẩn',`<div class="tour"><div class="tic">${tr.e}✨</div><h3>${esc(tr.n)}</h3><p>+500🪙 · +5💎 · món đồ huyền thoại đã vào kho (✏️ để đặt trong nhà)</p>${mine?`<div class="card flat" style="text-align:left"><b>💌 Lời nhắn ${esc(nm(partner()))} cất trong kho báu:</b><p style="margin:6px 0 0;font-size:17px">“${esc(mine)}”</p></div>`:''}
    <p class="mu sm">Cuộc săn mới #${v.n+1} sẽ mở từ ngày mai với các câu đố hoàn toàn mới.</p></div>${v.done&&canNewHunt()?'<button class="btn" id="vNew">🗺️ Bắt đầu cuộc săn mới</button>':''}`,()=>{const b=$('#vNew');if(b)b.onclick=newHunt})}
function canNewHunt(){const v=vaultState();return v.done&&todayKey(new Date(v.doneAt||0))!==todayKey()}
function newHunt(){const v=vaultState();setState({vault:{n:v.n+1,room:0,done:false,solvedAt:{},notes:{A:'',B:''},doneAt:0}},{silent:true});S.B.doc('games/vault').set({n:v.n+1,i:0,v:0}).catch(()=>{});VL.live=null;closeSheet();vaultSync();toast(`🗺️ Cuộc săn #${v.n+1} bắt đầu! Độ khó cấp ${Math.min(5,1+Math.floor(v.n/2))}`)}
function openVaultNote(){const v=vaultState(),cur=((v.notes||{})[S.me])||'';
  openSheet('Cất lời nhắn vào kho báu 💌',`<p class="mu sm" style="margin:0">Lời nhắn được khoá trong rương. ${esc(nm(partner()))} chỉ đọc được khi hai bạn mở kho báu cuối hầm.</p><textarea id="vnT" rows="4" maxlength="300" placeholder="Viết điều bất ngờ…">${esc(cur)}</textarea><button class="btn" id="vnS">🔒 Cất vào kho báu</button>${canNewHunt()?'<button class="btn ghost" id="vNew2">🗺️ Bắt đầu cuộc săn mới</button>':''}`,()=>{
    $('#vnS').onclick=()=>{setState({vault:{notes:{[S.me]:$('#vnT').value.trim()}}},{silent:true});toast('Đã cất lời nhắn 💌');closeSheet()};const n=$('#vNew2');if(n)n.onclick=newHunt})}
function openDailyRiddle(){const i=Number(todayKey().replace(/-/g,''))%RIDDLES.length,[q,ans]=RIDDLES[i],done=ls.get('dr_'+todayKey(),false);
  openSheet('Câu đố hằng ngày 🧩',`<div class="qcard">${esc(q)}</div>${done?`<p style="text-align:center"><b>Đáp án: ${esc(ans[0])}</b> ✓</p>`:'<form id="drq" class="row" style="flex-wrap:nowrap"><input id="drqI" placeholder="Đáp án…" autocomplete="off"><button class="btn" type="submit">Trả lời</button></form>'}<p class="mu sm" style="margin:0">Mỗi ngày một câu đố mới, trả lời đúng +20🪙.</p>`,()=>{const f=$('#drq');if(f)f.onsubmit=e=>{e.preventDefault();if(textOK($('#drqI').value,ans)){ls.set('dr_'+todayKey(),true);addCoins(20);sfx('fanfare');toast('Chính xác! +20🪙');closeSheet()}else{sfx('err');toast('Chưa đúng, nghĩ thêm nhé 🤔')}}})}
