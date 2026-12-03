/* ================= NHÀ 3D 3.1 – ĐỢT E: Cơ chế · Phần thưởng · Chế độ chơi · Điều khiển =================
   Mùa giải hằng tháng, thành tựu từng game, chương “Hành trình đôi ta”, sự kiện ngày lễ;
   nội thất độc quyền, danh hiệu trên đầu, thẻ sưu tầm (không tiền thật), ảnh chiến thắng tự động;
   mời chơi cùng lúc, hợp sức đấu máy, thách đấu không đồng thời, chế độ xem;
   góc nhìn thứ nhất, bản đồ nhỏ, chụp ảnh có bộ lọc/khung, tay cầm & phím tắt. */
const META={cur:''};
const gSlug=n=>String(n).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[^a-zA-Z0-9]+/g,'_').toLowerCase();
/* theo dõi game đang chơi */
(function(){const wrap=g=>{if(g._w)return;g._w=1;const o=g.open;g.open=function(){META.cur=g.n;return o.apply(this,arguments)}};GAMES31.forEach(wrap);const _a=addGame;addGame=function(g){_a(g);wrap(g)}})();
(function(){const _o=openBoardMenu;openBoardMenu=function(g){META.cur=BGN[g].n;return _o(g)}})();

/* ---------- sự kiện ngày lễ ---------- */
const TETD={2026:'02-17',2027:'02-06',2028:'01-26',2029:'02-13',2030:'02-03'},TTD={2026:'09-25',2027:'09-15',2028:'10-03',2029:'09-22',2030:'09-12'};
function holidays(y){const L=[['val','💘','Lễ Tình nhân',`${y}-02-14`,3,'ex_arch'],['w83','💐','Quốc tế Phụ nữ 8/3',`${y}-03-08`,2,'ex_flower'],['w2010','🌹','Phụ nữ Việt Nam 20/10',`${y}-10-20`,2,'ex_flower'],
  ['hlw','🎃','Halloween',`${y}-10-31`,3,'ex_pump'],['xmas','🎄','Giáng sinh',`${y}-12-25`,4,'ex_xmas'],['ny','🎆','Năm mới',`${y}-01-01`,2,'ex_star']];
  if(TETD[y])L.push(['tet','🧧','Tết Nguyên đán',`${y}-${TETD[y]}`,5,'ex_mai']);if(TTD[y])L.push(['tt','🏮','Tết Trung thu',`${y}-${TTD[y]}`,3,'ex_lantern']);return L}
function curEvent(d=new Date()){const y=d.getFullYear();for(const yy of[y,y+1,y-1])for(const [k,e,n,ds,r,item] of holidays(yy)){const c=new Date(ds+'T12:00:00'),diff=(d-c)/864e5;if(diff>=-r&&diff<=r+.5)return {id:k+yy,k,e,n,item,end:new Date(c.getTime()+r*864e5)}}return null}

/* ---------- mùa giải hằng tháng ---------- */
const SS_NAMES=['Mùa Khởi đầu','Mùa Tình yêu','Mùa Hoa nở','Mùa Mưa xuân','Mùa Nắng hạ','Mùa Biển xanh','Mùa Sen hồng','Mùa Thu vàng','Mùa Trăng rằm','Mùa Lá đỏ','Mùa Gió heo may','Mùa Đông ấm'];
const SS_TIER=[[0,'🔰','Chưa xếp hạng',0,0,''],[50,'🥉','Đồng',30,0,''],[150,'🥈','Bạc',80,1,''],[300,'🥇','Vàng',150,3,'ex_trophy'],[600,'💎','Kim cương',300,5,'ex_throne']];
const ymKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
function ssPts(w,ym=ymKey()){return (((S.state.ssn||{})[ym]||{})[w])||0}
function ssTier(p){let t=SS_TIER[0];for(const x of SS_TIER)if(p>=x[0])t=x;return t}
function ssAdd(n){const ev=curEvent();if(ev)n*=2;const ym=ymKey();setState({ssn:{[ym]:{[S.me]:ssPts(S.me)+n}}},{silent:true});return n}
function ssClaim(){const ym=ymKey(),last=(S.state.ssnC||{})[S.me];const prev=(()=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-1);return ymKey(d)})();
  if(last===prev||last===ym)return;if(!last){setState({ssnC:{[S.me]:prev}},{silent:true});return}const p=ssPts(S.me,prev),t=ssTier(p);setState({ssnC:{[S.me]:prev}},{silent:true});if(!t[3])return;
  addCoins(t[3]);if(t[4])setState({gems:(S.state.gems||0)+t[4]},{silent:true});if(t[5])grantEx(t[5]);setTimeout(()=>toast(`🏅 Tổng kết ${SS_NAMES[+prev.slice(5)-1]}: hạng ${t[1]} ${t[2]} → +${t[3]}🪙${t[4]?` +${t[4]}💎`:''}${t[5]?' + nội thất độc quyền':''}`),1500)}

/* ---------- nội thất độc quyền ---------- */
const EX=[['ex_trophy','🏆','Cúp vàng mùa giải','#f4c95d'],['ex_throne','👑','Ngai vàng đôi','#d4a017'],['ex_arch','💘','Cổng trái tim','#ff6b9a'],['ex_flower','💐','Bó hoa khổng lồ','#ff8fab'],['ex_pump','🎃','Bí ngô khổng lồ','#f28c28'],
  ['ex_xmas','🎄','Cây thông lấp lánh','#2e7d32'],['ex_star','🌠','Đèn sao băng','#ffe066'],['ex_mai','🌼','Cây mai vàng','#ffd23f'],['ex_lantern','🏮','Đèn ông sao lớn','#e63946'],['ex_statue','🗿','Tượng đôi ta','#cfd8dc'],['ex_book','📖','Sách Hành trình','#8d6e63'],['ex_cards','🃏','Tủ thẻ sưu tầm','#7e57c2']];
BUILD.ex=(c,c2,em)=>{const g=new THREE.Group(),k=em;const glow=x=>new THREE.MeshBasicMaterial({color:x});
  if(k==='ex_trophy'){mesh(rbox(.5,.25,.5,.04),'#5c3d26',0,.12,0,g);mesh(cyl(.06,.08,.35,10),c,0,.42,0,g);mesh(cyl(.3,.1,.4,16),c,0,.8,0,g);[-1,1].forEach(s=>{const h=mesh(tor(.12,.03),c,s*.32,.85,0,g);h.rotation.y=Math.PI/2})}
  else if(k==='ex_throne'){mesh(rbox(1.5,.45,.7,.06),c,0,.22,0,g);mesh(rbox(1.5,1.1,.14,.06),c,0,.9,-.3,g);mesh(rbox(1.3,.12,.55,.05),'#b71c1c',0,.5,.02,g);[-1,0,1].forEach(s=>mesh(cone(.07,.2,8),c,s*.5,1.55,-.3,g))}
  else if(k==='ex_arch'){for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,x=16*Math.pow(Math.sin(a),3)/16,y=(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;mesh(sph(.13),i%2?c:'#ffffff',x*1.1,1.3+y*1.1,0,g)}[-1,1].forEach(s=>mesh(cyl(.05,.05,1.2,8),'#f8bbd0',s*.9,.6,0,g))}
  else if(k==='ex_flower'){mesh(cone(.35,.9,12),'#c8e6c9',0,.45,0,g).rotation.x=Math.PI;for(let i=0;i<9;i++){const a=i*2.4,r=i?.22:.0;mesh(sph(.16),['#ff8fab','#ffd166','#e63946','#ffffff'][i%4],Math.cos(a)*r,1.05+(i%3)*.08,Math.sin(a)*r,g)}}
  else if(k==='ex_pump'){const p=mesh(sph(.6,18,12),c,0,.55,0,g);p.scale.y=.75;mesh(cyl(.05,.07,.25,8),'#5d4037',0,1.05,0,g);[[-.2,.6],[.2,.6]].forEach(([x,y])=>{const e=new THREE.Mesh(cone(.08,.12,3),glow('#fff176'));e.position.set(x,y,.55);e.rotation.x=Math.PI/2;g.add(e)})}
  else if(k==='ex_xmas'){mesh(cyl(.08,.1,.3,8),'#6d4c41',0,.15,0,g);[[.8,.9,.7],[.62,.75,1.25],[.42,.6,1.7]].forEach(([r,h,y])=>mesh(cone(r,h,14),c,0,y,0,g));const s=new THREE.Mesh(sph(.12),glow('#ffe066'));s.position.y=2.1;g.add(s);for(let i=0;i<14;i++){const a=i*1.3,y=.6+i*.09,r=.7-i*.04;const b=new THREE.Mesh(sph(.05),glow(['#ff5252','#40c4ff','#ffd740','#69f0ae'][i%4]));b.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.add(b)}}
  else if(k==='ex_star'){mesh(cyl(.03,.03,1.4,6),'#9e9e9e',0,.7,0,g);const s=new THREE.Mesh(new THREE.OctahedronGeometry(.25),glow(c));s.position.y=1.55;g.add(s);g.userData.spin=s;const l=new THREE.PointLight(c,.6,4);l.position.y=1.5;g.add(l)}
  else if(k==='ex_mai'){mesh(cyl(.32,.25,.35,14),'#c62828',0,.17,0,g);mesh(cyl(.05,.08,1,8),'#5d4037',0,.8,0,g);for(let i=0;i<22;i++){const a=i*2.1,r=.2+(i%5)*.1;mesh(sph(.07,8,6),c,Math.cos(a)*r,1.1+(i%6)*.13,Math.sin(a)*r,g)}}
  else if(k==='ex_lantern'){mesh(cyl(.02,.02,1.6,6),'#8d6e63',0,.8,0,g);const s=new THREE.Mesh(new THREE.OctahedronGeometry(.4,0),new THREE.MeshLambertMaterial({color:c,emissive:'#7f1d1d'}));s.position.y=1.7;s.scale.z=.35;g.add(s);g.userData.spin=s;const l=new THREE.PointLight('#ffb74d',.5,4);l.position.y=1.7;g.add(l)}
  else if(k==='ex_statue'){mesh(rbox(.9,.3,.6,.04),'#90a4ae',0,.15,0,g);[-1,1].forEach(s=>{mesh(cyl(.17,.2,.6,10),c,s*.2,.6,0,g);mesh(sph(.17),c,s*.2,1.05,0,g)});mesh(sph(.1),'#ff8fab',0,1.25,.05,g)}
  else if(k==='ex_book'){mesh(rbox(.5,.9,.6,.03),'#5d4037',0,.45,0,g);const b=mesh(rbox(.7,.08,.5,.02),c,0,.95,0,g);b.rotation.z=.1;mesh(rbox(.66,.02,.46,.01),'#fff8e1',0,1,0,g)}
  else{mesh(rbox(1,1.6,.45,.05),c,0,.8,0,g);for(let i=0;i<3;i++)for(let j=0;j<4;j++)mesh(rbox(.18,.26,.02,.01),['#ffd166','#ef476f','#06d6a0','#118ab2'][(i+j)%4],-.3+i*.3,.35+j*.36,.24,g)}
  return g};
EX.forEach(([k,e,n,c])=>{const x={k,n,b:'ex',c,c2:'',p:0,cat:'Độc quyền',th:'',e,em:k,act:'look',cr:.6,beauty:15,ex:1};CAT3.push(x);C3[k]=x});
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W.itemObjs)return;W.itemObjs.forEach(o=>{const s=o.userData.spin;if(s)s.rotation.y+=dt*1.5})});
function grantEx(k){const inv=S.state.inv3||{},have=(inv[k]||0)+((S.state.h3||{}).items||[]).filter(i=>i.k===k).length;if(have)return false;setState({inv3:{[k]:1}},{silent:true});const c=C3[k];setTimeout(()=>{toast(`🎁 Nội thất độc quyền: ${c.e} ${c.n} — đã vào Kho`);sfx('fanfare')},400);return true}

/* ---------- chương “Hành trình đôi ta” ---------- */
const CHAP=[[3,'Chương 1 · Ván đầu tiên','Ngày hai đứa lần đầu ngồi chơi cùng nhau, ai cũng muốn thắng — nhưng rồi cả hai đều cười to hơn là chơi.','ex_book'],
  [12,'Chương 2 · Những trận tranh tài','Có hôm thắng, có hôm thua. Mỗi lần thua lại có một người dỗ dành bằng cốc trà sữa.','ex_star'],
  [25,'Chương 3 · Đồng đội','Hai đứa nhận ra: chơi chung một đội còn vui hơn đối đầu.','ex_statue'],
  [45,'Chương 4 · Kỷ niệm sưu tầm','Bộ sưu tập thẻ lớn dần, như album những ngày bên nhau.','ex_cards'],
  [70,'Chương 5 · Ngai vàng đôi','Không cần cúp nào lớn hơn việc có nhau.','ex_throne'],
  [100,'Chương 6 · Mãi mãi là đồng đội','Một trăm ván chơi, một trăm lần cười. Hành trình vẫn còn tiếp tục…','ex_arch']];
function totalPlays(){const g=S.state.gst||{};let n=0;for(const k in g)for(const w in g[k])n+=g[k][w]||0;return n}
function chapCheck(){const n=totalPlays(),got=(S.state.chap||0);let c=got;while(c<CHAP.length&&n>=CHAP[c][0])c++;if(c>got){setState({chap:c},{silent:true});const ch=CHAP[c-1];setTimeout(()=>{openSheet('📖 Mở khoá chương mới!',`<div class="sty"><b>${esc(ch[1])}</b><p>${esc(ch[2])}</p></div>`);grantEx(ch[3])},600)}}

/* ---------- thẻ sưu tầm (không tiền thật) ---------- */
const CARDS=(()=>{const L=[];const add=(r,arr)=>arr.forEach(([e,n])=>L.push({id:'c'+L.length,r,e,n}));
  add(0,[['🐱','Mèo mập'],['🐶','Cún con'],['🐰','Thỏ bông'],['🐻','Gấu nâu'],['🐼','Gấu trúc'],['🐥','Gà con'],['🐸','Ếch xanh'],['🦊','Cáo nhỏ'],['🐨','Koala'],['🐹','Chuột hamster'],['🌻','Hướng dương'],['🌷','Tulip'],['🍓','Dâu tây'],['🍉','Dưa hấu'],['🧋','Trà sữa'],['🍜','Phở'],['☕','Cà phê'],['🎈','Bóng bay'],['📷','Máy ảnh'],['🎵','Nốt nhạc']]);
  add(1,[['🦄','Kỳ lân'],['🐬','Cá heo'],['🦋','Bướm xanh'],['🌈','Cầu vồng'],['🌙','Trăng khuyết'],['⛄','Người tuyết'],['🏖️','Bãi biển'],['🎡','Vòng đu quay'],['🎂','Bánh sinh nhật'],['🎻','Đàn violon'],['🚲','Xe đạp đôi'],['💌','Thư tình']]);
  add(2,[['🐉','Rồng vàng'],['🏯','Lâu đài'],['🌌','Dải Ngân hà'],['💍','Nhẫn đôi'],['🎆','Pháo hoa'],['🪐','Sao Thổ']]);add(3,[['👑','Vương miện đôi'],['💞','Trái tim song sinh']]);return L})();
const RARE=[['Thường','#90a4ae',60],['Hiếm','#42a5f5',28],['Sử thi','#ab47bc',10],['Huyền thoại','#ffb300',2]];
function myCards(w=S.me){return ((S.state.cards||{})[w])||{}}
function dropCard(force){if(!force&&Math.random()>(curEvent()?.5:.35))return null;let r=Math.random()*100,ri=0;for(;ri<3;ri++){if((r-=RARE[ri][2])<0)break}const pool=CARDS.filter(c=>c.r===ri),c=pool[Math.floor(Math.random()*pool.length)];
  const m=myCards();setState({cards:{[S.me]:{[c.id]:(m[c.id]||0)+1}}},{silent:true});setTimeout(()=>{toast(`🃏 Nhận thẻ ${RARE[c.r][0]}: ${c.e} ${c.n}${m[c.id]?' (trùng)':''}`);if(c.r>=2)fireworks(1)},900);
  if(CARDS.every(x=>(myCards()[x.id]||0)>0))grantEx('ex_cards');return c}
function openCards(){const m=myCards(),p=myCards(partner()),own=CARDS.filter(c=>m[c.id]).length,dup=Object.values(m).reduce((a,n)=>a+Math.max(0,n-1),0);
  openSheet('🃏 Album thẻ sưu tầm',`<div class="row"><b>${own}/${CARDS.length} thẻ</b><span class="mu sm">· ${nmP()}: ${CARDS.filter(c=>p[c.id]).length}/${CARDS.length}</span></div><p class="mu sm" style="margin:0">Hoàn thành mỗi ván trò chơi có cơ hội nhận thẻ (ngày lễ cao hơn). Thẻ chỉ để sưu tầm, không mua bằng tiền thật.</p>
  <div class="cards">${CARDS.map(c=>`<button class="cd r${c.r} ${m[c.id]?'':'no'}" data-cd="${c.id}" style="--rc:${RARE[c.r][1]}"><b>${m[c.id]?c.e:'❔'}</b><span>${m[c.id]?esc(c.n):RARE[c.r][0]}</span>${m[c.id]>1?`<i>×${m[c.id]}</i>`:''}</button>`).join('')}</div>
  <button class="btn ghost" id="cdEx" ${dup>=3?'':'disabled'}>♻️ Đổi 3 thẻ trùng lấy 15🪙 (đang có ${dup} thẻ trùng)</button>`,()=>{
  document.querySelectorAll('[data-cd]').forEach(b=>b.onclick=()=>{const c=CARDS.find(x=>x.id===b.dataset.cd);if(!m[c.id])return;
    openSheet(`${c.e} ${c.n}`,`<div class="cd big r${c.r}" style="--rc:${RARE[c.r][1]}"><b>${c.e}</b><span>${esc(c.n)}</span><small>${RARE[c.r][0]}</small></div>${m[c.id]>1?`<button class="btn" id="cdGive">🎁 Tặng 1 thẻ cho ${nmP()}</button>`:''}<button class="btn ghost" id="cdBack">← Album</button>`,()=>{
      $('#cdBack').onclick=openCards;const g=$('#cdGive');if(g)g.onclick=()=>{const pm=myCards(partner());setState({cards:{[S.me]:{[c.id]:m[c.id]-1},[partner()]:{[c.id]:(pm[c.id]||0)+1}}},{silent:true});sendNote(`🃏 Tặng bạn thẻ ${c.e} ${c.n}!`);toast('Đã tặng 💝');openCards()}})});
  $('#cdEx').onclick=()=>{let need=3;const upd={};for(const c of CARDS){let n=m[c.id]||0;while(need&&n>1){n--;need--;upd[c.id]=n}}setState({cards:{[S.me]:upd}},{silent:true});addCoins(15);toast('♻️ +15🪙');openCards()}})}

/* ---------- thành tựu từng game & danh hiệu ---------- */
const GTIER=[[1,'🥉'],[10,'🥈'],[30,'🥇']];
function gPlays(slug,w=S.me){return (((S.state.gst||{})[slug]||{})[w])||0}
function gTier(n){let t='';for(const [k,e] of GTIER)if(n>=k)t=e;return t}
const TITLES=[['tan','🌱 Tân binh',()=>totalPlays()>=1],['cao','🎮 Cao thủ',()=>{let c=0;for(const g of GAMES31)if(gPlays(gSlug(g.n))>=10)c++;return c>=3}],
  ['vuaco','♟️ Vua cờ',()=>Object.keys(((S.state.cups||{})[S.me])||{}).length>=5],['thantoc','⚡ Thần tốc',()=>{const b=((S.state.best31||{}).bike||{})[S.me];return b!=null&&b<70}],
  ['hoasi','🎨 Hoạ sĩ',()=>gPlays(gSlug('Vẽ chung'))+gPlays(gSlug('Trang trí bánh'))>=5],['sutap','🃏 Nhà sưu tầm',()=>CARDS.filter(c=>myCards()[c.id]).length>=20],
  ['huyenthoai','👑 Huyền thoại',()=>CARDS.filter(c=>c.r===3&&myCards()[c.id]).length>=1],['kimcuong','💎 Kim cương',()=>Object.keys(S.state.ssn||{}).some(ym=>ssPts(S.me,ym)>=600)],
  ['hieu','💞 Tri kỷ',()=>{const w=S.state.ww||{};return w[S.me]&&w[partner()]&&w[S.me].gu.filter((g,i)=>g===w[partner()].me[i]).length>=10}],['cauca','🎣 Vua câu cá',()=>(((S.state.fc||{})[S.me])||0)>=400],
  ['trieuphu','💰 Triệu phú',()=>(((S.state.best31||{}).mil||{})[S.me]||0)>=15],['hanhtrinh','📖 Người kể chuyện',()=>(S.state.chap||0)>=6]];
function myTitle(w){const k=((S.state.ttl||{})[w]);const t=TITLES.find(x=>x[0]===k);return t?t[1]:''}
(function(){const _t=attachTag;attachTag=function(o,w){_t(o,w);if(o.userData.ttl){o.remove(o.userData.ttl);disposeSprite(o.userData.ttl);o.userData.ttl=null}const t=myTitle(w);if(!t)return;const s=textSprite(t,{bg:'rgba(255,193,7,.92)',fg:'#3a2a00',h:.16});s.position.y=2.17;o.add(s);o.userData.ttl=s}})();
let ttlSeen='';setInterval(()=>{if(!S.state||!W.ready)return;const k=JSON.stringify(S.state.ttl||{});if(k!==ttlSeen){ttlSeen=k;if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,partner())}},1500);
function openTitles(){const cur=(S.state.ttl||{})[S.me];openSheet('🏷️ Danh hiệu trên đầu',`<p class="mu sm" style="margin:0">Danh hiệu hiện phía trên tên nhân vật trong nhà 3D, người ấy cũng thấy.</p><div class="ttls">${TITLES.map(([k,n,ok])=>{const u=ok();return `<button class="btn ${cur===k?'':'ghost'}" data-tt="${k}" ${u?'':'disabled'}>${u?'':'🔒 '}${n}</button>`}).join('')}</div><button class="btn ghost" data-tt="">Không hiện danh hiệu</button>`,()=>
  document.querySelectorAll('[data-tt]').forEach(b=>b.onclick=()=>{setState({ttl:{[S.me]:b.dataset.tt}},{silent:true});toast(b.dataset.tt?'Đã đội danh hiệu 🏷️':'Đã gỡ danh hiệu');openTitles()}))}

/* ---------- ảnh chiến thắng tự động ---------- */
function winPhoto(game){const k='winph_'+todayKey();if(ls.get(k,0)>=3)return;ls.set(k,ls.get(k,0)+1);const cv=document.createElement('canvas');cv.width=720;cv.height=540;const x=cv.getContext('2d');
  const fin=bg=>{if(bg)x.drawImage(bg,0,0,720,540);else{const g=x.createLinearGradient(0,0,720,540);g.addColorStop(0,'#ff9a8b');g.addColorStop(1,'#ff6a88');x.fillStyle=g;x.fillRect(0,0,720,540);x.font='200px serif';x.textAlign='center';x.fillText('🏆',360,330)}
    x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,430,720,110);x.fillStyle='#ffd54f';x.font='bold 36px sans-serif';x.textAlign='center';x.fillText(`🏆 ${charLabel(S.me)} chiến thắng!`,360,478);x.fillStyle='#fff';x.font='22px sans-serif';x.fillText(`${game} · ${new Date().toLocaleDateString('vi-VN')}`,360,515);
    x.strokeStyle='#ffd54f';x.lineWidth=12;x.strokeRect(6,6,708,528);try{S.B.col('photos').add({from:S.me,t:Date.now(),img:cv.toDataURL('image/jpeg',.8),cap:`🏆 Chiến thắng ${game}`}).then(()=>toast('📸 Đã tự chụp ảnh chiến thắng vào album')).catch(()=>{})}catch(e){}};
  if(W.ready&&S.tab==='house'&&W.renderer){try{W.renderer.render(W.scene,W.camera);const img=new Image();img.onload=()=>fin(img);img.onerror=()=>fin();img.src=W.renderer.domElement.toDataURL('image/jpeg',.85);return}catch(e){}}fin()}

/* ---------- thách đấu không đồng thời ---------- */
const CHL_G={tet:['Xếp gạch',0,'điểm'],run:['Chạy vô tận',0,'m'],wb:['Ném bóng nước',0,'lần trúng'],vb:['Bóng chuyền bãi biển',0,'điểm'],bike:['Đua xe đạp đôi',1,'giây'],mil:['Ai là triệu phú',0,'câu']};
function chlMake(k){const b=((S.state.best31||{})[k]||{})[S.me];if(b==null){toast('Chơi game này một lần trước đã nhé');return}setState({chl:{g:k,by:S.me,sc:b,t:Date.now(),done:''}},{silent:true});sendNote(`⚔️ Thách bạn vượt ${b} ${CHL_G[k][2]} ở ${CHL_G[k][0]}! (🎮 Trò chơi → Thách đấu)`);toast('⚔️ Đã gửi lời thách đấu')}
function chlCheck(k,v){const c=S.state.chl;if(!c||c.done||c.g!==k||c.by===S.me)return;const lower=CHL_G[k][1];if(lower?v<c.sc:v>c.sc){setState({chl:{done:S.me}},{silent:true});addCoins(25);fireworks(2);toast(`⚔️ Bạn đã vượt thách đấu ${CHL_G[k][0]}! +25🪙`);sendNote(`⚔️ Mình đã vượt thách đấu ${CHL_G[k][0]} với ${v} ${CHL_G[k][2]} 😎`)}}

/* ---------- móc vào hệ thống: mỗi ván xong ---------- */
(function(){const _q=questProg;questProg=function(k,...a){const r=_q(k,...a);if(k==='game'){try{metaGameDone()}catch(e){console.warn(e)}}return r}})();
function metaGameDone(){const slug=gSlug(META.cur||'khac'),n=gPlays(slug)+1;setState({gst:{[slug]:{[S.me]:n}}},{silent:true});const add=ssAdd(10);
  const t=GTIER.find(x=>x[0]===n);if(t&&META.cur)setTimeout(()=>toast(`${t[1]} Thành tựu “${META.cur}”: ${n} ván!`),1800);dropCard();chapCheck();
  const ev=curEvent();if(ev){const q=(S.state.evq||{})[ev.id]||{};const m=(q[S.me]||0)+1;setState({evq:{[ev.id]:{[S.me]:m}}},{silent:true});if(m===3)grantEx(ev.item)}}
(function(){const _b=mgBest;mgBest=function(k,v,lower){const rec=_b(k,v,lower);try{chlCheck(k,v);if(rec&&v)winPhoto((CHL_G[k]||[k])[0])}catch(e){}return rec}})();

/* ---------- mời chơi cùng lúc (thời gian thực) ---------- */
function inviteGame(n){setState({inv31:{g:n,from:S.me,t:Date.now(),acc:0}},{silent:true});toast(`📨 Đã mời ${charLabel(partner())} chơi ${n}`);sendNote(`📨 Vào chơi ${n} cùng mình ngay nha!`)}
setInterval(()=>{if(!S.state||!S.me)return;const v=S.state.inv31;if(!v)return;const k='inv_'+v.t;
  if(v.from===partner()&&Date.now()-v.t<120000&&!ls.get(k)){ls.set(k,1);const b=document.createElement('div');b.className='invbar';b.innerHTML=`<span>💞 ${esc(charLabel(partner()))} mời bạn chơi <b>${esc(v.g)}</b> ngay!</span><button class="btn" id="invGo">Vào chơi</button><button class="iconbtn" id="invNo">✕</button>`;document.body.appendChild(b);sfx('msg');haptic(30);
    b.querySelector('#invGo').onclick=()=>{b.remove();setState({inv31:{acc:1}},{silent:true});const g=GAMES31.find(x=>x.n===v.g);if(g)g.open()};b.querySelector('#invNo').onclick=()=>b.remove();setTimeout(()=>b.remove(),60000)}
  if(v.from===S.me&&v.acc===1&&!ls.get(k+'a')){ls.set(k+'a',1);toast(`💞 ${charLabel(partner())} đã vào ${v.g} cùng bạn!`)}},2000);

/* ---------- chế độ xem: theo dõi người ấy đấu máy ---------- */
(function(){const _c=bgCommit;bgCommit=function(n,win){_c(n,win);if(BG.mode==='ai'){const m=(S.state.bgw||{});setState({bgw:{by:S.me,g:BG.g,s:JSON.stringify(n),side:BG.side,win:win||'',mv:(m.by===S.me&&m.g===BG.g?(m.mv||0):0)+1,t:Date.now()}},{silent:true})}};
  const _s=bgState;bgState=function(){if(BG.mode!=='watch')return _s();const m=S.state.bgw;if(!m)return null;return {s:JSON.parse(m.s),side:m.side,turn:false,win:m.win,mv:m.mv}};
  const _o=openBoardMenu;openBoardMenu=function(g){_o(g);const m=S.state.bgw;if(m&&m.by===partner()&&m.g===g&&!m.win&&Date.now()-m.t<15*60e3){const b=document.createElement('button');b.className='btn ghost';b.textContent=`👀 Xem ${charLabel(partner())} đang đấu máy`;b.onclick=()=>{BG.g=g;BG.mode='watch';closeSheet();setTimeout(drawBoard,60)};$('#sheetBody').prepend(b)}}})();
function camWatch(){W.watchPt=!W.watchPt;toast(W.watchPt?`👀 Camera đang theo ${charLabel(partner())} — bấm lại để thôi`:'🎥 Camera về lại bạn')}

/* ---------- góc nhìn thứ nhất & camera theo người ấy ---------- */
CAMS.fp={d:.01,p:.05,n:'Góc nhìn thứ nhất'};
(function(){const _s=stepCamera;stepCamera=function(dt){const me=LV.me;if(!me)return;
  if(W.watchPt&&LV.pt&&ptOn(LV.pt)){const p=LV.pt,ty=(p.y||groundY(p.x,p.z,p.fl||0))+1.1;const cx=p.x+Math.sin(W.yaw)*Math.cos(W.pitch)*W.dist,cz=p.z+Math.cos(W.yaw)*Math.cos(W.pitch)*W.dist,cy=ty+Math.sin(W.pitch)*W.dist,k=Math.min(1,dt*4);W.camera.position.x+=(cx-W.camera.position.x)*k;W.camera.position.y+=(cy-W.camera.position.y)*k;W.camera.position.z+=(cz-W.camera.position.z)*k;W.camera.lookAt(p.x,ty,p.z);if(W.meObj)W.meObj.visible=true;return}
  if(W.cam==='fp'&&!W.edit){const hy=me.y+1.5,dx=-Math.sin(W.yaw),dz=-Math.cos(W.yaw),tilt=clamp((W.pitch||.05)-.05,-.6,.8);W.camera.position.set(me.x+dx*.15,hy,me.z+dz*.15);W.camera.lookAt(me.x+dx*4,hy-Math.sin(tilt)*4,me.z+dz*4);if(W.meObj)W.meObj.visible=false;return}
  if(W.meObj)W.meObj.visible=true;_s(dt)}})();

/* ---------- bản đồ nhỏ ---------- */
function mmapOn(){return ls.get('mmap',true)}
function stepMinimap(){const wrap=W.wrap;if(!wrap)return;let cv=wrap.querySelector('#mmap');if(!mmapOn()||W.edit||MG.k){if(cv)cv.hidden=true;return}
  if(!cv){cv=document.createElement('canvas');cv.id='mmap';cv.width=cv.height=220;cv.className='mmap';cv.onclick=()=>{ls.set('mmapBig',!ls.get('mmapBig',false));cv.classList.toggle('big',ls.get('mmapBig',false))};cv.classList.toggle('big',ls.get('mmapBig',false));wrap.appendChild(cv)}cv.hidden=false;
  const x=cv.getContext('2d'),me=LV.me,sc=ls.get('mmapBig',false)?4:6,c=110,P=(a,b)=>[c+(a-me.x)*sc,c+(b-me.z)*sc];x.clearRect(0,0,220,220);x.save();x.beginPath();x.arc(110,110,108,0,7);x.clip();x.fillStyle='#a5d88f';x.fillRect(0,0,220,220);
  const rect=(r,f,s)=>{const [a,b]=P(r.x0,r.z0);x.fillStyle=f;x.fillRect(a,b,(r.x1-r.x0)*sc,(r.z1-r.z0)*sc);if(s){x.strokeStyle=s;x.lineWidth=2;x.strokeRect(a,b,(r.x1-r.x0)*sc,(r.z1-r.z0)*sc)}};
  rect(POOL,'#4fc3f7');rect(HOUSE,'#f3e3c8','#8d6e63');if(typeof ANNEX!=='undefined')rect(ANNEX,'#f3e3c8','#8d6e63');
  if(typeof ROOMS3!=='undefined'){x.font='13px sans-serif';x.textAlign='center';ROOMS3.forEach(q=>{if((q.fl||0)!==(me.fl||0))return;rect(q,q.c||'rgba(255,255,255,.35)','rgba(141,110,99,.6)');const [a,b]=P((q.x0+q.x1)/2,(q.z0+q.z1)/2);x.fillStyle='#000';x.fillText([...q.n][0]||'',a,b+5)})}
  (W.inter||[]).forEach(i=>{if((i.fl||0)!==(me.fl||0))return;const [a,b]=P(i.x,i.z);x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(a,b,2.5,0,7);x.fill()});
  if(LV.pt&&ptOn(LV.pt)&&(LV.pt.fl||0)===(me.fl||0)){const [a,b]=P(LV.pt.x,LV.pt.z);x.fillStyle='#2b1a30';x.beginPath();x.arc(a,b,6,0,7);x.fill();x.fillStyle='#fff';x.font='9px sans-serif';x.fillText('💞',a,b+3)}
  x.translate(110,110);x.rotate(-me.ry+Math.PI);x.fillStyle='#e0446c';x.beginPath();x.moveTo(0,9);x.lineTo(6,-6);x.lineTo(0,-2);x.lineTo(-6,-6);x.closePath();x.fill();x.restore();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=4;x.beginPath();x.arc(110,110,107,0,7);x.stroke();x.fillStyle='#fff';x.font='bold 15px sans-serif';x.textAlign='center';x.fillText('B',110,22);
  if(me.fl){x.fillStyle='#e0446c';x.fillText('Tầng '+(me.fl+1),110,206)}}
let mmT=0;W.ticks.push(dt=>{mmT+=dt;if(mmT>.2){mmT=0;if(LV.me&&S.tab==='house')stepMinimap()}});

/* ---------- chế độ chụp ảnh: bộ lọc & khung ---------- */
const PH_F=[['Gốc','none'],['Ấm áp','sepia(.25) saturate(1.3) brightness(1.05)'],['Lạnh','hue-rotate(-12deg) saturate(.9) brightness(1.05) contrast(1.05)'],['Đen trắng','grayscale(1) contrast(1.1)'],['Cổ điển','sepia(.7) contrast(.95)'],['Mơ màng','brightness(1.12) saturate(1.2) blur(.6px)'],['Rực rỡ','saturate(1.7) contrast(1.1)']];
const PH_K=['Không khung','Polaroid','Tim hồng','Cuộn phim','Ngày tháng'];
function photoMode(){if(!W.ready||!W.renderer){toast('Vào Biệt thự 3D để chụp nhé');return}W.wrap.classList.add('photo-mode');let n=3;const cd=document.createElement('div');cd.className='hs-cover';cd.style.background='transparent';W.wrap.appendChild(cd);
  const tick=()=>{if(n>0){cd.innerHTML=`<b style="text-shadow:0 2px 8px #000">${n}</b>`;tone(660,.06);n--;setTimeout(tick,650);return}cd.remove();W.renderer.render(W.scene,W.camera);const src=W.renderer.domElement.toDataURL('image/png');W.wrap.classList.remove('photo-mode');sfx('pop');
    const flash=document.createElement('div');flash.className='flash';W.wrap.appendChild(flash);setTimeout(()=>flash.remove(),400);const img=new Image();img.onload=()=>photoEdit(img);img.src=src};setTimeout(tick,200)}
function photoEdit(img){let f=0,k=0;openSheet('📸 Ảnh chụp nhà mình',`<canvas id="phC" class="cdw" style="max-width:100%"></canvas><b>Bộ lọc</b><div class="row chipsx">${PH_F.map((p,i)=>`<button class="btn ${i?'ghost':''}" data-pf="${i}">${p[0]}</button>`).join('')}</div>
  <b>Khung</b><div class="row chipsx">${PH_K.map((p,i)=>`<button class="btn ${i?'ghost':''}" data-pk="${i}">${p}</button>`).join('')}</div><input id="phCap" maxlength="40" placeholder="Chú thích (tuỳ chọn)"><button class="btn" id="phSave">💾 Lưu vào album</button>`,()=>{
  const cv=$('#phC'),x=cv.getContext('2d'),Wd=Math.min(900,img.width),H=Math.round(img.height*Wd/img.width);
  const draw=()=>{const pad=k===1?[24,24,24,110]:k===3?[60,14,60,14]:[0,0,0,0];cv.width=Wd+pad[1]+pad[3]-(k===1?0:0);cv.width=Wd+(k===1?48:k===3?28:0);cv.height=H+(k===1?140:k===3?120:0);
    const ox=k===1?24:k===3?14:0,oy=k===1?24:k===3?60:0;x.fillStyle=k===3?'#111':'#fff';x.fillRect(0,0,cv.width,cv.height);x.filter=PH_F[f][1];x.drawImage(img,ox,oy,Wd,H);x.filter='none';
    if(k===3){x.fillStyle='#fff';for(let i=10;i<cv.width;i+=34){x.fillRect(i,18,18,24);x.fillRect(i,cv.height-42,18,24)}}
    if(k===2){x.font=`${Math.round(Wd/14)}px serif`;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;x.fillText(['💗','💕','💖'][i%3],Wd/2+Math.cos(a)*Wd*.46-20,H/2+Math.sin(a)*H*.44+10)}x.strokeStyle='#ff80ab';x.lineWidth=14;x.strokeRect(7,7,Wd-14,H-14)}
    const cap=($('#phCap')||{}).value||'';if(k===1){x.fillStyle='#4a3520';x.font=`${Math.round(Wd/22)}px "Segoe Script",cursive,sans-serif`;x.textAlign='center';x.fillText(cap||`${charLabel(S.me)} 💞 ${charLabel(partner())}`,cv.width/2,H+80);x.textAlign='left'}
    if(k===4||k===1){x.fillStyle=k===1?'#8d6e63':'#ff9800';x.font=`bold ${Math.round(Wd/26)}px monospace`;const d=new Date(),t=`'${String(d.getFullYear()).slice(2)} ${String(d.getMonth()+1).padStart(2,'0')} ${String(d.getDate()).padStart(2,'0')}`;x.textAlign='right';x.fillText(t,cv.width-(k===1?30:20),k===1?H+122:H-20);x.textAlign='left'}};
  document.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{f=+b.dataset.pf;document.querySelectorAll('[data-pf]').forEach(q=>q.classList.toggle('ghost',q!==b));draw()});
  document.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{k=+b.dataset.pk;document.querySelectorAll('[data-pk]').forEach(q=>q.classList.toggle('ghost',q!==b));draw()});$('#phCap').oninput=draw;
  $('#phSave').onclick=()=>{const c2=document.createElement('canvas'),s=Math.min(1,1100/cv.width);c2.width=cv.width*s;c2.height=cv.height*s;c2.getContext('2d').drawImage(cv,0,0,c2.width,c2.height);savePhoto(c2,$('#phCap').value.trim()||'📸 Nhà mình');closeSheet()};draw()})}

/* ---------- tay cầm (gamepad) & phím tắt ---------- */
addEventListener('keydown',e=>{if(S.tab!=='house'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||$('#scrim'))return;
  if(e.code==='KeyM'){ls.set('mmap',!mmapOn());toast(mmapOn()?'🗺️ Bật bản đồ nhỏ':'Tắt bản đồ nhỏ')}if(e.code==='KeyP')photoMode();if(e.code==='KeyF'){W.cam=W.cam==='fp'?'follow':'fp';W.dist=CAMS[W.cam].d;W.pitch=CAMS[W.cam].p;toast('🎥 '+CAMS[W.cam].n)}
  if(e.code==='KeyQ')W.yaw+=.35;if(e.code==='KeyR')W.yaw-=.35;if(e.code==='KeyV')camWatch()});
const GP={prev:[],on:false};
W.ticks.push(dt=>{const pads=navigator.getGamepads?navigator.getGamepads():[];const p=[...pads].find(x=>x&&x.connected);if(!p){if(GP.on){GP.on=false;W.joy.x=W.joy.y=0}return}
  if(!GP.on){GP.on=true;toast('🎮 Đã nhận tay cầm: cần trái đi, cần phải xoay camera, A nhảy, X tương tác, Y đổi góc nhìn')}
  const dz=v=>Math.abs(v)<.15?0:v,ax=dz(p.axes[0]||0),ay=dz(p.axes[1]||0),rx=dz(p.axes[2]||0),ry=dz(p.axes[3]||0);if(!$('#scrim')){W.joy.x=ax;W.joy.y=ay;W.yaw-=rx*dt*2.4;W.pitch=clamp((W.pitch||.6)+ry*dt*1.2,-.2,1.3)}
  const pr=i=>p.buttons[i]&&p.buttons[i].pressed&&!GP.prev[i];if($('#scrim')){if(pr(1))closeSheet()}else{if(pr(0))jump();if(pr(2))doAct();if(pr(3))cycleCam();if(pr(9))hud('more');if(pr(8))photoMode();W.run=!!(p.buttons[7]&&p.buttons[7].pressed)}GP.prev=p.buttons.map(b=>b.pressed)});

/* ---------- giao diện: trung tâm trò chơi & menu “Thêm” ---------- */
function openGameProfile(){const ym=ymKey(),me=ssPts(S.me),pt=ssPts(partner()),t=ssTier(me),nx=SS_TIER.find(x=>x[0]>me),ev=curEvent();const c=S.state.chl;
  openSheet('🏅 Hồ sơ trò chơi',`<div class="card ssn"><b>${SS_NAMES[new Date().getMonth()]} · tháng ${ym.slice(5)}/${ym.slice(0,4)}</b><div class="row"><span>🫵 ${me} điểm ${t[1]}</span><span>💞 ${pt} điểm ${ssTier(pt)[1]}</span></div>
    <div class="bar"><i style="width:${nx?Math.round((me-t[0])/(nx[0]-t[0])*100):100}%"></i></div><span class="sm mu">${nx?`Còn ${nx[0]-me} điểm lên hạng ${nx[1]} ${nx[2]} (thưởng cuối tháng ${nx[3]}🪙${nx[4]?` +${nx[4]}💎`:''}${nx[5]?' + nội thất độc quyền':''})`:'Hạng cao nhất!'} · mỗi ván +10${ev?' (×2 ngày lễ)':''}</span></div>
  ${ev?`<div class="card easy"><b>${ev.e} Sự kiện ${esc(ev.n)}</b><span class="sm">Điểm mùa giải ×2, thẻ rơi nhiều hơn. Chơi 3 ván để nhận ${C3[ev.item].e} ${esc(C3[ev.item].n)} (${Math.min(3,(((S.state.evq||{})[ev.id]||{})[S.me])||0)}/3)</span></div>`:''}
  <div class="row"><button class="btn ghost" id="gpCards">🃏 Thẻ sưu tầm</button><button class="btn ghost" id="gpTtl">🏷️ Danh hiệu</button><button class="btn ghost" id="gpChap">📖 Hành trình</button></div>
  <b>⚔️ Thách đấu không đồng thời</b>${c&&!c.done?`<span class="sm">${c.by===S.me?`Bạn thách ${nmP()} vượt <b>${c.sc}</b> ${CHL_G[c.g][2]} ở ${CHL_G[c.g][0]}`:`${nmP()} thách bạn vượt <b>${c.sc}</b> ${CHL_G[c.g][2]} ở ${CHL_G[c.g][0]}! <button class="btn sm" id="chlGo">Chơi ngay</button>`}</span>`:c&&c.done?`<span class="sm mu">Lần trước: ${c.done===S.me?'bạn':nmP()} đã vượt thử thách ✅</span>`:''}
  <div class="chl">${Object.entries(CHL_G).map(([k,[n,,u]])=>{const b=((S.state.best31||{})[k]||{});return `<button class="btn ghost" data-chl="${k}">${esc(n)}<small>${b[S.me]??'—'} / ${b[partner()]??'—'} ${u}</small></button>`}).join('')}</div>
  <b>🎖️ Thành tựu từng game</b><div class="gach">${GAMES31.map(g=>{const s=gSlug(g.n),a=gPlays(s),b=gPlays(s,partner());return `<div><span>${g.e} ${esc(g.n)}</span><small>${gTier(a)||'·'} ${a} ván · 💞 ${gTier(b)||'·'} ${b}</small></div>`}).join('')}</div>`,()=>{
  $('#gpCards').onclick=openCards;$('#gpTtl').onclick=openTitles;$('#gpChap').onclick=()=>{const n=S.state.chap||0;openSheet('📖 Hành trình đôi ta',`<span class="mu sm">Tổng số ván hai bạn đã chơi: ${totalPlays()}</span>${CHAP.map((c,i)=>`<div class="sty" style="opacity:${i<n?1:.55}"><b>${i<n?'':'🔒 '}${esc(c[1])}</b><p>${i<n?esc(c[2]):`Mở khoá khi đủ ${c[0]} ván · thưởng ${C3[c[3]].e} ${esc(C3[c[3]].n)}`}</p></div>`).join('')}`)};
  document.querySelectorAll('[data-chl]').forEach(b=>b.onclick=()=>chlMake(b.dataset.chl));const g=$('#chlGo');if(g)g.onclick=()=>{const G=GAMES31.find(x=>x.n===CHL_G[c.g][0]);closeSheet();if(G)setTimeout(()=>G.open(),60)}})}
(function(){const _v=viewGames;viewGames=function(m){_v(m);try{ssClaim()}catch(e){}const box=m.querySelector('.g31');if(!box)return;const ev=curEvent(),c=S.state.chl,me=ssPts(S.me),t=ssTier(me);const d=document.createElement('div');d.className='card meta31';
  d.innerHTML=`${ev?`<div class="evb">${ev.e} <b>${esc(ev.n)}</b> · điểm ×2, thẻ rơi nhiều hơn!</div>`:''}<div class="row"><b>🏅 ${SS_NAMES[new Date().getMonth()]}</b><span class="pill">${t[1]} ${me} điểm</span><span class="sp"></span><button class="btn sm" id="m31p">Hồ sơ</button></div>
  ${c&&!c.done&&c.by===partner()?`<div class="sm">⚔️ ${nmP()} thách bạn vượt ${c.sc} ${CHL_G[c.g][2]} ở ${CHL_G[c.g][0]}!</div>`:''}<div class="row"><button class="btn ghost sm" id="m31i">📨 Mời chơi cùng lúc</button><button class="btn ghost sm" id="m31c">🃏 ${CARDS.filter(x=>myCards()[x.id]).length}/${CARDS.length}</button></div>`;
  box.prepend(d);d.querySelector('#m31p').onclick=openGameProfile;d.querySelector('#m31c').onclick=openCards;
  d.querySelector('#m31i').onclick=()=>openSheet('📨 Mời người ấy chơi cùng lúc',`<div class="ixg">${GAMES31.map((g,i)=>`<button class="btn ghost" data-iv="${i}"><b style="font-size:24px">${g.e}</b>${esc(g.n)}</button>`).join('')}</div>`,()=>document.querySelectorAll('[data-iv]').forEach(b=>b.onclick=()=>{const g=GAMES31[+b.dataset.iv];inviteGame(g.n);closeSheet();setTimeout(()=>g.open(),80)}))}})();
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['📸','Chụp ảnh (bộ lọc, khung)',photoMode],['👁️',W.cam==='fp'?'Thoát góc nhìn thứ nhất':'Góc nhìn thứ nhất',()=>{W.cam=W.cam==='fp'?'follow':'fp';W.dist=CAMS[W.cam].d;W.pitch=CAMS[W.cam].p;ls.set('cam',W.cam)}],['🗺️',mmapOn()?'Ẩn bản đồ nhỏ':'Hiện bản đồ nhỏ',()=>ls.set('mmap',!mmapOn())],
   ['👀',W.watchPt?'Thôi theo dõi người ấy':'Camera theo người ấy',camWatch],['🏷️','Danh hiệu',openTitles],['🃏','Thẻ sưu tầm',openCards],['⌨️','Phím tắt & tay cầm',()=>openSheet('⌨️ Phím tắt & tay cầm',`<div class="ltp sm"><p><b>Bàn phím:</b> W A S D / mũi tên đi · Shift chạy · Space nhảy · E tương tác · C đổi góc nhìn · F góc nhìn thứ nhất · Q / R xoay camera · M bản đồ nhỏ · P chụp ảnh · V camera theo người ấy</p><p><b>Tay cầm:</b> cần trái đi · cần phải xoay camera · A nhảy · B đóng bảng · X tương tác · Y đổi góc nhìn · RT chạy · Select chụp ảnh · Start mở menu</p></div>`)]]
  .forEach(([em,n,fn])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(fn,60)};g.appendChild(bt)})}})();
