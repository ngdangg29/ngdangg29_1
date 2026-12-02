/* ================= NHÀ 3D: khớp tư thế với nội thất, va chạm theo khối, tương tác với MỌI đồ vật, tên phòng, bố trí mẫu ================= */
/* Điểm ngồi/nằm theo từng loại đồ (toạ độ trong hệ của món đồ: h = độ cao mặt ngồi, z = lệch trước/sau) */
const SEAT={sofa:{h:.47,z:.1,spots:[-.45,.45]},armchair:{h:.5,z:.08},chair:{h:.48,z:.05},stool:{h:.54,z:0},bench:{h:.49,z:.06,spots:[-.4,.4]},swing:{h:.54,z:0,spots:[-.25,.25]},
  beanbag:{h:.4,z:0},cushion:{h:.12,z:0},toilet:{h:.42,z:.08},umbrella:{h:.45,z:.75},roundtable:{h:.45,z:.75},table:{h:.45,z:.7},lowtable:{h:.1,z:.55},bathtub:{h:.2,z:.1}};
const BED={bed:{h:.66,feet:.78,spots:[-.36,.36]},sbed:{h:.66,feet:.72},beachchair:{h:.42,feet:.6},tent:{h:.05,feet:.55}};
function itemAt(it,lx,lz){const a=(it.r||0)*Math.PI/2;return {x:it.x+lx*Math.cos(a)+lz*Math.sin(a),z:it.z-lx*Math.sin(a)+lz*Math.cos(a)}}
function seatFor(it,kind){const c=C3[it.k];if(!c)return null;const S0=(kind==='sleep'?BED:SEAT)[c.b];if(!S0)return null;
  const spots=S0.spots||[0],other=LV.pt&&ptOn(LV.ptPrev)&&LV.pt.sitOn===it.id?LV.pt.spot:null;const spot=spots.length>1&&other===0?1:0;
  const lx=spots[spot],p=itemAt(it,lx,kind==='sleep'?S0.feet:S0.z),fy=groundY(it.x,it.z,it.fl||0);return {x:p.x,z:p.z,y:fy+S0.h-(kind==='sleep'?-.18:.4),ry:(it.r||0)*Math.PI/2,spot}}
function seatKind(c){return BED[c.b]?'sleep':SEAT[c.b]?'sit':''}
function sitOnItem(o,kind){const it=o.userData.item,me=LV.me,s=seatFor(it,kind);if(!s)return;me.x=s.x;me.z=s.z;me.ry=s.ry;me.seatY=s.y;me.act=kind==='sleep'?'sleep':'sit';me.sitOn=it.id;me.spot=s.spot;W.target=null;livePublish3D(true);haptic(12)}
function standUp(){const me=LV.me;if(!me||!me.act)return;const o=me.sitOn&&W.itemObjs.get(me.sitOn);me.act='';me.seatY=null;
  if(o){const it=o.userData.item,c=C3[it.k],out=itemAt(it,0,(BED[c.b]?1.3:1.0)+(SEAT[c.b]&&SEAT[c.b].z>.5?.4:0));me.x=out.x;me.z=out.z}me.sitOn=null;livePublish3D(true)}

/* ---------- tương tác với MỌI món đồ: hành động chính + các hành động phụ ---------- */
const QUOTES=['“Yêu không phải là nhìn nhau, mà là cùng nhìn về một hướng.”','“Hạnh phúc là có người để nhớ, có nơi để về.”','“Mỗi ngày bên nhau là một trang đẹp.”','“Thương nhau củ ấu cũng tròn.”','“Xa mặt nhưng không cách lòng.”','“Cùng nhau, mọi con đường đều ngắn lại.”'];
function onceDay(k,fn){const key='ia_'+k+'_'+todayKey();if(ls.get(key,false)){return false}ls.set(key,true);fn();return true}
function emoFx(e,anim){emote3D(anim||null,e);sfx('tap')}
function itemActs(o){const it=o.userData.item,c=C3[it.k];if(!c)return [];const b=c.b,em=c.em||c.e,A=[];const add=(n,e,fn)=>A.push({n,e,fn});
  const sk=seatKind(c);
  if(b==='swing')add('Ngồi đu xích đu','🎠',()=>{sitOnItem(o,'sit');LV.me.swing=true});
  else if(sk==='sit'&&!['table','roundtable','lowtable','umbrella'].includes(b))add(b==='toilet'?'Ngồi 🚽':b==='bathtub'?'Ngâm mình thư giãn':'Ngồi','🪑',()=>{sitOnItem(o,'sit');if(b==='bathtub')emoFx('🫧')});
  if(sk==='sleep')add(b==='tent'?'Cắm trại ngủ':b==='beachchair'?'Nằm tắm nắng':'Nằm nghỉ','😴',()=>{sitOnItem(o,'sleep');emoFx('💤')});
  if(['table','roundtable','lowtable','umbrella'].includes(b))add('Ngồi vào bàn','🍽️',()=>sitOnItem(o,'sit'));
  ({tv:()=>{add(o.userData.on?'Tắt TV':'Bật TV','📺',()=>toggleOn(o));add('Xem phim cùng nhau','🎬',()=>openDateRoom('cinema'))},
    computer:()=>{add('Mở máy tính · chat','💻',()=>openChat());add('Bật/tắt màn hình','🖥️',()=>toggleOn(o))},
    lamp:()=>add(o.userData.on?'Tắt đèn':'Bật đèn','💡',()=>toggleOn(o)),tlamp:()=>add(o.userData.on?'Tắt đèn ngủ':'Bật đèn ngủ','💡',()=>toggleOn(o)),lantern:()=>add(o.userData.on?'Tắt đèn':'Thắp đèn','🏮',()=>toggleOn(o)),
    hlantern:()=>add(o.userData.on?'Tắt đèn lồng':'Thắp đèn lồng','🏮',()=>toggleOn(o)),fireplace:()=>add(o.userData.on?'Tắt lửa':'Nhóm lửa sưởi','🔥',()=>toggleOn(o)),
    xmas:()=>add(o.userData.on?'Tắt đèn cây':'Bật đèn cây thông','🎄',()=>{toggleOn(o);emoFx('✨')}),
    fridge:()=>{add('Mở tủ lạnh','🧊',()=>openBag());add('Lấy đồ ăn vặt','🍪',()=>{emoFx('😋');onceDay('snack',()=>{addCoins(5);toast('Món ăn vặt ngon quá! +5🪙')})})},
    stove:()=>add('Nấu ăn','🍳',()=>{LV.me.act='cook';livePublish3D(true);openCooking()}),bbq:()=>add('Nướng thịt BBQ','🍖',()=>{LV.me.act='cook';openCooking()}),
    sink:()=>add('Rửa tay','🫧',()=>emoFx('🫧')),counter:()=>add('Pha cà phê','☕',()=>{emoFx('☕');onceDay('coffee',()=>{addCoins(5);toast('Một ly cà phê tỉnh táo +5🪙')})}),
    wardrobe:()=>add('Thay đồ','👗',()=>openWardrobe()),vanity:()=>add('Soi gương & thay đồ','🪞',()=>openWardrobe()),mirror:()=>add('Soi gương & thay đồ','🪞',()=>openWardrobe()),
    shelf:()=>{add('Đọc sổ kỷ niệm','📖',()=>openTimeline());add('Đọc sách','📚',()=>{toast('📚 '+QUOTES[Math.floor(Math.random()*QUOTES.length)]);emoFx('📖')})},
    clock:()=>add('Xem giờ','🕰️',()=>toast(`🕰️ ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})} · đã bên nhau ${countDays()} ngày`)),
    frame:()=>add('Xem album ảnh','🖼️',()=>{S.tab='memo';ls.set('tab','memo');MEMO.sub='album';render()}),
    window:()=>add('Ngắm trời','🪟',()=>toast(W.isNight?'🌙 Trời đêm đầy sao…':W.weather==='rain'?'🌧️ Ngoài trời đang mưa':'☀️ Trời đẹp quá, ra vườn chơi nhé!')),
    aquarium:()=>add('Cho cá ăn','🐠',()=>{emoFx('🐟');onceDay('fishfeed',()=>{addCoins(8);toast('Đàn cá vui lắm +8🪙')})}),
    piano:()=>add('Chơi đàn piano','🎹',()=>openPiano()),karaoke:()=>add('Hát karaoke','🎤',()=>openMusic()),
    mailbox:()=>add('Mở hòm thư tương lai','📮',()=>openCapsules()),fountain:()=>add('Thả xu ước nguyện','⛲',()=>wishCoin()),
    pethouse:()=>add('Gọi thú cưng','🐾',()=>callPets()),hutch:()=>add('Ra chuồng thỏ','🐰',()=>gotoZone('farm')),coop:()=>add('Ra chuồng gà','🐔',()=>gotoZone('farm')),
    haybale:()=>add('Ra trang trại','🌾',()=>gotoZone('farm')),cart:()=>add('Ra trang trại','🌾',()=>gotoZone('farm')),windmill:()=>add('Ra trang trại','🌾',()=>gotoZone('farm')),
    plant:()=>add('Tưới cây','💧',()=>waterPlant(o)),tallplant:()=>add('Tưới cây','💧',()=>waterPlant(o)),cactus:()=>add('Tưới cây','💧',()=>waterPlant(o)),tree:()=>add('Tưới cây','💧',()=>waterPlant(o)),
    pine:()=>add('Tưới cây','💧',()=>waterPlant(o)),blossom:()=>add('Ngắm hoa','🌸',()=>emoFx('😍')),kumquat:()=>add('Hái quất','🍊',()=>emoFx('🍊')),flowerbed:()=>add('Tưới hoa','💧',()=>waterPlant(o)),
    snowman:()=>add('Ôm người tuyết','⛄',()=>emoFx('🥶','hug')),ring:()=>add('Mang phao ra hồ bơi','🛟',()=>{const me=LV.me;me.x=5;me.z=12;me.fl=0;livePublish3D(true)}),
    arch:()=>add('Chụp ảnh dưới cổng hoa','📸',()=>shot3D()),tchest:()=>add('Ngắm kho báu','✨',()=>emoFx('🤩')),throne:()=>{add('Ngồi ngai vàng','👑',()=>{const s=itemAt(it,0,.1);const me=LV.me;me.x=s.x;me.z=s.z;me.ry=(it.r||0)*Math.PI/2;me.seatY=groundY(it.x,it.z,it.fl||0)+.25;me.act='sit';me.sitOn=it.id;livePublish3D(true)})},
    crystal:()=>add('Ước một điều','🔮',()=>{emoFx('✨');onceDay('wish',()=>{addCoins(20);toast('Điều ước đã được gửi tới vì sao 🌟 +20🪙')})}),statue:()=>add('Ngắm tượng uyên ương','💞',()=>emoFx('🥰')),
  }[b]||(()=>{}))();
  if(b==='stand'||b==='deco'){const E={'🎂':['Ăn bánh kem','😋'],'🫖':['Rót trà','🍵'],'🍷':['Nâng ly cùng nhau','🥂'],'🧸':['Ôm gấu bông','🤗','hug'],'🎈':['Thả bóng bay','🎈'],'🎁':['Gửi quà bí mật','🎁'],'🕯️':['Thắp nến','🕯️'],'🪩':['Bật tiệc disco','🪩','dance'],
      '🎸':['Chơi guitar','🎸','play'],'📻':['Bật/tắt nhạc nền','📻'],'🎮':['Chơi game','🎮'],'📚':['Đọc sách','📖'],'🌍':['Xoay quả địa cầu','🌍'],'🐱':['Vuốt mèo may mắn','😺'],'🪭':['Phe phẩy quạt','🪭'],
      '🍙':['Ăn bánh chưng','😋'],'🟩':['Ăn bánh chưng','😋'],'🧧':['Mở lì xì','🧧'],'🍉':['Ngắm mâm ngũ quả','😊'],'🥮':['Ăn bánh trung thu','😋'],'🌹':['Tặng hoa','🌹'],'🇻🇳':['Chào cờ','🫡'],'🎖️':['Ngắm kỷ niệm chương','🎖️'],'🏆':['Nâng cúp','🏆'],
      '🧦':['Xem quà trong tất','🎁'],'🐚':['Nghe tiếng biển','🐚'],'🦀':['Chọc cua','🦀'],'🪔':['Xoa đèn thần','🧞'],'🔮':['Lắc quả cầu tuyết','❄️']}[em];
    if(E)add(E[0],E[1],()=>{const k=E[0];if(em==='🎁')return openGiftSend();if(em==='📻')return bgmToggle(!ls.get('bgm',false)),toast(ls.get('bgm',false)?'Đã bật nhạc nền 🎵':'Đã tắt nhạc nền');if(em==='🎮'){S.tab='games';ls.set('tab','games');render();return}
      if(em==='🪩'){partyMode()}if(em==='🍷'&&LV.ptPrev&&ptOn(LV.ptPrev)&&Math.hypot(LV.pt.x-LV.me.x,LV.pt.z-LV.me.z)<3)onceDay('toast',()=>{addCoins(20);toast('Cụng ly cùng nhau 🥂 +20🪙')});
      if(em==='🧧')onceDay('lixi',()=>{const n=10+Math.floor(Math.random()*41);addCoins(n);toast(`Lì xì may mắn +${n}🪙`)});emoFx(E[1],E[2])})}
  if(!A.length)add('Ngắm '+c.n.toLowerCase(),'😍',()=>emoFx('😍'));
  add('Chụp ảnh cùng món này','📸',()=>shot3D());add('Sắp xếp món này','✏️',()=>{if(!W.edit)toggleEdit();selectItem(o)});
  return A}
function toggleOn(o){const it=o.userData.item;o.userData.on=!o.userData.on;applyOn(o);setState({h3:{on:{[it.id]:o.userData.on}}},{silent:true});sfx('tap')}
function waterPlant(o){emoFx('💧');o.scale.setScalar(1.08);setTimeout(()=>o.scale.setScalar(1),400);onceDay('plant_'+o.userData.item.id,()=>{addCoins(3);toast('Cây xanh tốt hơn rồi 🌱 +3🪙')})}
function wishCoin(){if(!spend(1))return;sfx('splash');const r=Math.random();if(r<.15){addCoins(12);toast('Điều ước linh nghiệm! +12🪙')}else if(r<.2){setState({gems:(S.state.gems||0)+1},{silent:true});toast('Một viên 💎 lấp lánh dưới đáy hồ!')}else toast('Đã gửi điều ước ⛲');emoFx('🙏')}
function callPets(){const n=(S.state.pets||[]).length;if(!n){toast('Chưa có thú cưng — nhận nuôi ở tab 🐾');return}W.pets&&W.pets.forEach(p=>{p.position.set(LV.me.x+(Math.random()-.5)*2,0,LV.me.z+1)});toast('Các bé chạy tới rồi 🐾');sfx('love')}
function gotoZone(k){const z=ZONES.find(q=>q.k===k);if(!z)return;const me=LV.me;me.fl=0;me.act='';me.x=z.x;me.z=z.z+3;W.target=null;livePublish3D(true);sfx('open')}
function partyMode(){if(!W.ready)return;W.party=performance.now()+12000;emote3D('dance','🪩');sfx('fanfare');toast('🪩 Tiệc bắt đầu! Nhảy nào!')}
function openPiano(){const N=[['Đô',262],['Rê',294],['Mi',330],['Fa',349],['Son',392],['La',440],['Si',494],['Đố',523]];LV.me.act='play';livePublish3D(true);
  openSheet('Đàn piano 🎹',`<div class="piano">${N.map(([n,f],i)=>`<button data-pf="${f}" aria-label="${n}"><span>${n}</span></button>`).join('')}</div><p class="mu sm" style="margin:0">Thử bài “Happy Birthday”: Son Son La Son Đố Si…</p>`,b=>b.querySelectorAll('[data-pf]').forEach(x=>x.onpointerdown=()=>{tone(+x.dataset.pf,.6,'triangle',.09);tone(+x.dataset.pf*2,.4,'sine',.03);x.classList.add('on');setTimeout(()=>x.classList.remove('on'),150);bubble3D(LV.me,'🎵',800)}))}
/* ghi đè các hàm cũ của world2.js */
function useItem(o){const A=itemActs(o);if(!A.length)return;sfx('tap');A[0].fn();livePublish3D(true)}
function actIcon(a){return '✋'}
function actLabel(c,o){const A=itemActs(o);return A.length?A[0].n:'Ngắm'}
function openItemMenu(o){const A=itemActs(o),c=C3[o.userData.item.k];openSheet(`${c.e} ${esc(c.n)}`,`<div class="ixg">${A.map((a,i)=>`<button class="btn ghost" data-ia="${i}"><b style="font-size:26px">${a.e}</b>${esc(a.n)}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-ia]').forEach(x=>x.onclick=()=>{closeSheet();A[+x.dataset.ia].fn();livePublish3D(true)}))}

/* ---------- tên phòng ---------- */
function roomAt(x,z,fl){if(!inHouseXZ(x,z)&&!(fl===1&&x>-6&&x<8&&z>2&&z<6))return null;
  if(fl===1){if(z>2)return '🌙 Ban công';if(x<1)return '🛏️ Phòng ngủ';if(z<-1)return '🛁 Phòng tắm';return '🚪 Sảnh tầng 2'}
  if(x<1)return onStairs(x,z)?'🪜 Cầu thang':'🛋️ Phòng khách';if(z<0)return '🍳 Bếp & ăn';return '💼 Phòng làm việc'}
function buildRoomFloors(){const R=[[0,-8,1,-6,6,'#efd2a8'],[0,1,8,-6,0,'#f3f0ea'],[0,1,8,0,6,'#d9e4f5'],[1,-8,1,-6,2,'#f8d7e0'],[1,1,8,-6,-1,'#d8eef6'],[1,1,8,-1,2,'#efd2a8'],[1,-6,8,2,6,'#d9c3a3']];W.roomFloors=[];
  R.forEach(([fl,x0,x1,z0,z1,c])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0-.12,z1-z0-.12),M(c));m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,fl*F2Y+(fl?.005:.065),(z0+z1)/2);m.receiveShadow=true;m.userData.fl=fl;m.userData.c=c;W.scene.add(m);W.roomFloors.push(m);if(fl===1)W.f2.push(m)});
  if(W.roomFloors[1]){const g=new THREE.Mesh(new THREE.PlaneGeometry(6.8,5.8),new THREE.MeshBasicMaterial({color:'#cfcfd6',wireframe:true,transparent:true,opacity:.35}));g.rotation.x=-Math.PI/2;g.position.set(4.5,.07,-3);W.scene.add(g)}}
/* ---------- dấu nhắm: vòng sáng dưới món đồ / người đang có thể tương tác ---------- */
function nearMarker(){if(!W.nearRing){W.nearRing=new THREE.Mesh(new THREE.RingGeometry(.55,.68,32),new THREE.MeshBasicMaterial({color:'#ff5f86',transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));W.nearRing.rotation.x=-Math.PI/2;W.scene.add(W.nearRing)}
  const n=W.near,me=LV.me;if(!n||W.edit||(me&&me.act)){W.nearRing.visible=false;return}const x=n.x,z=n.z;const fl=n.fl||0;W.nearRing.visible=true;W.nearRing.position.set(x,groundY(x,z,fl)+.04,z);
  const s=1+Math.sin(W.t*5)*.08;const r=n.obj?Math.max(.8,(n.obj.userData.cat&&n.obj.userData.cat.cr||.5)+.3):1;W.nearRing.scale.setScalar(r*s)}
/* ---------- gắn đồ treo tường (tranh, cửa sổ) sát tường gần nhất ---------- */
function snapWall(it){const c=C3[it.k];if(!c||!['frame','window'].includes(c.b))return it;let best=null,bd=1.6;
  W.walls.forEach(w=>{if(w.fl!==(it.fl||0)||w.gate!=null||!w.mesh||w.mesh.userData.rail)return;const dx=w.x2-w.x1,dz=w.z2-w.z1,L2=dx*dx+dz*dz;let t=clamp(((it.x-w.x1)*dx+(it.z-w.z1)*dz)/L2,.05,.95);const px=w.x1+t*dx,pz=w.z1+t*dz,d=Math.hypot(it.x-px,it.z-pz);if(d<bd){bd=d;best={px,pz,w}}});
  if(!best)return it;const {px,pz}=best;let nx=it.x-px,nz=it.z-pz;const L=Math.hypot(nx,nz)||1;nx/=L;nz/=L;if(Math.abs(nx)>Math.abs(nz)){nx=Math.sign(nx);nz=0}else{nz=Math.sign(nz)||1;nx=0}
  const r=nz===1?0:nx===1?1:nz===-1?2:3;return {...it,x:+(px+nx*.16).toFixed(2),z:+(pz+nz*.16).toFixed(2),r}}
/* ---------- bố trí mẫu gọn gàng theo phòng ---------- */
const LAYOUT=[['sofa_pk',-4.2,-5.35,0,0],['rug_pk',-4.2,-3.4,0,0],['ctab_wd',-4.2,-3.4,0,0],['tv_bk',-4.2,-.6,0,2],['arm_ye',-1.6,-3.4,0,3],['lamp_ye',-.6,-5.4,0,0],['pl_mon',-5.9,-5.35,0,0],['frm_cp',-4.2,-5.86,0,0],['shelf_wd',-.4,4.5,0,3],['pl_big',-5.6,5.3,0,0],
 ['fridge_w',7.45,-5.45,0,0],['count_w',6.05,-5.55,0,0],['stove_w',4.7,-5.55,0,0],['sink',3.55,-5.55,0,0],['dtab_wd',4.6,-2.4,0,0],['chair_wd',4.2,-1.55,0,2],['chair_wd',5,-1.55,0,2],['chair_wd',4.2,-3.25,0,0],['chair_wd',5,-3.25,0,0],
 ['desk_wd',4.6,5.55,0,2],['pc',6.6,5.55,0,2],['chair_wh',4.6,4.7,0,0],['shelf_wh',7.55,2.4,0,3],['pl_pk',2,5.4,0,0],
 ['bed_pk',-3.6,-4.85,1,0],['tlamp_w',-5.15,-5.55,1,0],['ward_wd',-.9,-5.6,1,0],['rug_bl',-3.6,-2.6,1,0],['vanity',-6.9,-1.3,1,1],['frm_lk',-3.6,-5.86,1,0],
 ['bath_w',5.6,-5.4,1,0],['toilet',7.55,-2.1,1,3],['vanity_b',2.2,-5.6,1,0],['bench_wh',3.4,5.4,1,2],['pl_pk',7.4,5.4,1,0],['cush_pk',1.6,3.2,1,0],['cush_ye',2.4,3.2,1,0],
 ['swing_pk',-3.5,15.5,0,0],['fb_pk',-2.3,10.6,0,0],['umb_pk',6.2,16.6,0,0],['bchair',3.3,16.3,0,2],['mail',.6,7.8,0,0],['tr_ck',-9.5,9.5,0,0],['lant_g',-.8,7.6,0,0]];
function applyLayout(){const cur=(S.state.h3||{}).items||[],pool={};cur.forEach(i=>{(pool[i.k]=pool[i.k]||[]).push(i)});const inv={...(S.state.inv3||{})};const items=[];
  LAYOUT.forEach(([k,x,z,fl,r])=>{const have=pool[k]&&pool[k].shift();if(have)items.push({...have,x,z,fl,r});else if(!cur.length)items.push({id:uid(),k,x,z,fl,r})});
  Object.values(pool).forEach(l=>l.forEach(i=>{inv[i.k]=(inv[i.k]||0)+1}));setState({h3:{items},inv3:inv},{silent:true});syncItems();toast('🪄 Đã bố trí lại gọn gàng — đồ thừa đã cất vào Kho');sfx('fanfare')}
/* ---------- camera tự xoay theo hướng đi (kiểu game phiêu lưu) & trong nhà tự nâng góc ---------- */
function camAssist(dt){const me=LV.me;if(!me||W.edit)return;const want=W.inHouse?Math.max(CAMS[W.cam].p,.82):CAMS[W.cam].p,wantD=W.inHouse?Math.min(CAMS[W.cam].d,7.2):CAMS[W.cam].d;
  if(performance.now()-(W.lastDrag||0)>1500&&W.cam!=='free'){W.pitch+=(want-W.pitch)*Math.min(1,dt*2);W.dist+=(wantD-W.dist)*Math.min(1,dt*2)}
  if(W.cam==='follow'&&me.moving&&performance.now()-(W.lastDrag||0)>2500&&(W.target||(W.joy.y<-.6&&Math.abs(W.joy.x)<.35))){const target=me.ry+Math.PI;let d=target-W.yaw;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)<2.4)W.yaw+=d*Math.min(1,dt*.9)}}
