/* ================= NHÀ 3D MỞ RỘNG 3.1 – ĐỢT A =================
   Tầng 3 + sân thượng onsen, gác mái bí mật, nhà phụ (garage, gym, arcade, phòng thú cưng), nhà kính trong vườn,
   phòng chiếu phim / âm nhạc / thư viện kỷ niệm / phòng em bé, tự xây tường, giấy dán tường từng phòng, rèm & cửa sổ lớn,
   ảnh thật treo tường, dây đèn LED, cây lớn dần, thảm/giấy tự thiết kế, đồ thông minh, xếp chồng, treo tường, xoay 15°, hoàn tác,
   tuyết/lá/hoa rơi theo mùa, âm thanh nền từng phòng, nắng qua cửa sổ, mưa – sấm trên kính. */
const ANNEX={x0:-14.5,x1:-8,z0:-6,z1:6},F3Y=F2Y*2,ATY=F2Y*3;
function itRot(it){return it.rf!=null?it.rf*Math.PI/12:(it.r||0)*Math.PI/2}
/* ---------- danh sách phòng: dùng cho tên phòng, giấy dán tường, âm thanh nền, đèn cảm biến ---------- */
const ROOMS3=[
  {k:'living',fl:0,x0:-8,x1:1,z0:-6,z1:6,n:'🛋️ Phòng khách',c:'#efd2a8'},{k:'kitchen',fl:0,x0:1,x1:8,z0:-6,z1:0,n:'🍳 Bếp & ăn',c:'#f3f0ea'},{k:'office',fl:0,x0:1,x1:8,z0:0,z1:6,n:'💼 Phòng làm việc',c:'#d9e4f5'},
  {k:'garage',fl:0,x0:-14.5,x1:-8,z0:2,z1:6,n:'🚗 Garage',c:'#cfd2d6',nf:1},{k:'gym',fl:0,x0:-14.5,x1:-11.2,z0:-2,z1:2,n:'🏋️ Phòng gym',c:'#d6e2e9',nf:1},
  {k:'arcade',fl:0,x0:-11.2,x1:-8,z0:-2,z1:2,n:'🕹️ Phòng game arcade',c:'#4a4e69',nf:1},{k:'pet',fl:0,x0:-14.5,x1:-8,z0:-6,z1:-2,n:'🐾 Phòng thú cưng',c:'#fde2e4',nf:1},
  {k:'bed',fl:1,x0:-8,x1:1,z0:-6,z1:2,n:'🛏️ Phòng ngủ',c:'#f8d7e0'},{k:'bath',fl:1,x0:1,x1:8,z0:-6,z1:-1,n:'🛁 Phòng tắm',c:'#d8eef6'},{k:'hall',fl:1,x0:1,x1:8,z0:-1,z1:2,n:'🚪 Sảnh tầng 2',c:'#efd2a8'},
  {k:'balcony',fl:1,x0:-6,x1:8,z0:2,z1:6,n:'🌙 Ban công',c:'#d9c3a3',out:1},
  {k:'cinema',fl:2,x0:-8,x1:-3.5,z0:-6,z1:-2,n:'🎬 Phòng chiếu phim',c:'#6d4c5a',nf:1},{k:'music',fl:2,x0:-3.5,x1:1,z0:-6,z1:-2,n:'🎵 Phòng âm nhạc',c:'#f1e3d3',nf:1},
  {k:'library',fl:2,x0:-8,x1:-3.5,z0:-2,z1:2,n:'📚 Thư viện kỷ niệm',c:'#e6ccb2',nf:1},{k:'baby',fl:2,x0:-3.5,x1:1,z0:-2,z1:2,n:'👶 Phòng em bé',c:'#e0f2fe',nf:1},
  {k:'roof',fl:2,x0:1,x1:8,z0:-6,z1:2,n:'♨️ Sân thượng & onsen',c:'#cdb48f',nf:1,out:1},{k:'attic',fl:3,x0:-8,x1:1,z0:-6,z1:2,n:'🗝️ Gác mái bí mật',c:'#c8a97e',nf:1}];
function roomRec(x,z,fl){return ROOMS3.find(r=>r.fl===fl&&x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1)||null}
function roomAt(x,z,fl){if(fl===0&&onStairs(x,z))return '🪜 Cầu thang';const r=roomRec(x,z,fl);return r?r.n:null}
function floorHas(fl,x,z){const m=.35;if(fl===1)return (x>-8-m&&x<8+m&&z>-6-m&&z<2+m)||(x>-6-m&&x<8+m&&z>=2-m&&z<6+m);if(fl===2)return x>-8-m&&x<8+m&&z>-6-m&&z<2+m;if(fl===3)return x>-8-m&&x<1+m&&z>-6-m&&z<2+m;return true}
function goFloor(fl,x,z,msg){const me=LV.me;if(!me)return;if(me.act)standUp();me.fl=fl;me.x=x;me.z=z;me.y=groundY(x,z,fl);W.onGround=true;W.target=null;livePublish3D(true);sfx('jump');haptic(10);if(msg)toast(msg);updateCutaway();findNear()}
function tagFl(o,fl){o.userData.fl=fl;W.scene.add(o);W.upper=null;return o}

/* ---------- dựng phần nhà mới (gọi từ buildHouse) ---------- */
function buildHouse4(){
  const E={ext:true,c:'#fff3e6',win:true},E2={ext:true,c:'#fff0f5',win:true},I={c:'#fde8ef'},RAIL={ext:true,c:'#ffffff',h:.9};
  // nhà phụ phía tây: garage, gym, arcade, phòng thú cưng
  slab(ANNEX.x0,ANNEX.x1,ANNEX.z0,ANNEX.z1,.06,'#e7c9a0',0);
  wall(-14.5,-6,-14.5,6,0,E);wall(-14.5,-6,-8,-6,0,E);wall(-14.5,6,-13.8,6,0,E);wall(-10.2,6,-8,6,0,E);
  wall(-14.5,2,-10,2,0,I);wall(-9,2,-8,2,0,I);wall(-11.2,-2,-11.2,-.5,0,I);wall(-11.2,.5,-11.2,2,0,I);wall(-14.5,-2,-10,-2,0,I);wall(-9,-2,-8,-2,0,I);
  const lin=mesh(rbox(3.8,.6,.22,.04),'#e9ecef',-12,2.7,6);W.scene.add(lin);
  const gd=new THREE.Group();gd.position.set(-12,2.25,6.05);for(let i=0;i<3;i++)mesh(rbox(3.5,.12,.06,.02),'#adb5bd',0,i*.13,0,gd);W.scene.add(gd);
  const ar=new THREE.Group();const arc=new THREE.Mesh(cone(4.9,1.6,4),M('#b5838d'));arc.rotation.y=Math.PI/4;ar.add(arc);ar.scale.set(1,1,1.85);ar.position.set(-11.25,3.05+.8,0);W.roof.add(ar);
  // tầng 3 (fl 2): khối phòng phía tây + sân thượng phía đông
  tagFl(slab(-8,8,-6,2,F3Y,'#f3e3c8',2),2);
  wall(-8,-6,1,-6,2,E2);wall(-8,-6,-8,2,2,E2);wall(-8,2,1,2,2,E2);wall(1,-6,1,-4,2,E2);wall(1,-3,1,0,2,E2);wall(1,1,1,2,2,E2);
  wall(-3.5,-6,-3.5,-4.5,2,I);wall(-3.5,-3.5,-3.5,0,2,I);wall(-3.5,1,-3.5,2,2,I);wall(-8,-2,-6,-2,2,I);wall(-5,-2,-1.5,-2,2,I);wall(-.5,-2,1,-2,2,I);
  [[1,-6,8,-6],[8,-6,8,2],[1,2,8,2]].forEach(([a,b,c,d])=>{const m=wall(a,b,c,d,2,RAIL);m.userData.rail=true});
  // gác mái (fl 3)
  tagFl(slab(-8,1,-6,2,ATY,'#d9b98f',3),3);
  [[-8,-6,1,-6],[-8,-6,-8,2],[-8,2,1,2],[1,-6,1,2]].forEach(([a,b,c,d])=>wall(a,b,c,d,3,{ext:true,c:'#e8d2b4',h:1.1}));
  // sàn màu từng phòng mới
  ROOMS3.filter(r=>r.nf).forEach(r=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(r.x1-r.x0-.12,r.z1-r.z0-.12),M(r.c));m.rotation.x=-Math.PI/2;m.position.set((r.x0+r.x1)/2,r.fl*F2Y+(r.fl?.005:.065),(r.z0+r.z1)/2);m.receiveShadow=true;m.userData.fl=r.fl;m.userData.c=r.c;W.scene.add(m);W.roomFloors.push(m)});
  // cầu thang xoắn tầng 2 ↔ tầng 3 (sảnh tầng 2)
  const sp=new THREE.Group();sp.position.set(7.2,F2Y,1.2);mesh(cyl(.09,.09,F2Y,8),'#7a5236',0,F2Y/2,0,sp);for(let i=0;i<12;i++){const s=mesh(rbox(.75,.08,.32,.03),'#c79a6b',0,(i+1)*F2Y/12,0,sp);s.geometry=s.geometry;const a=i*.55;s.position.x=Math.cos(a)*.42;s.position.z=Math.sin(a)*.42;s.rotation.y=-a}
  tagFl(sp,1);W.circles.push({x:7.2,z:1.2,r:.3,fl:1},{x:7.2,z:1.2,r:.3,fl:2});
  W.inter.push({id:'sp_up',x:7.2,z:1.2,fl:1,r:1.6,label:()=>'Lên tầng 3 · sân thượng',icon:'🪜',act:()=>goFloor(2,6.3,.7,'♨️ Tầng 3 · Sân thượng')},
    {id:'sp_dn',x:7.2,z:1.2,fl:2,r:1.6,label:()=>'Xuống tầng 2',icon:'🪜',act:()=>goFloor(1,6.2,.5)});
  // thang gác mái giấu sau kệ sách thư viện
  const lad=new THREE.Group();lad.position.set(-7.45,F3Y,1.2);[-.3,.3].forEach(z=>mesh(cyl(.04,.04,3.1,6),'#8b5a3c',0,1.55,z,lad));for(let y=.3;y<3;y+=.4)mesh(cyl(.025,.025,.62,6),'#a47148',0,y,0,lad).rotation.x=Math.PI/2;tagFl(lad,2);W.atticLadder=lad;
  W.inter.push({id:'att_find',x:-7.2,z:1.2,fl:2,r:1.5,show:()=>!atticFound(),label:()=>'Kéo cuốn sách đỏ lạ…',icon:'📕',act:()=>{setState({h3:{attic:1}},{silent:true});sfx('fanfare');emote3D(null,'😲');toast('Kẽo kẹt… một chiếc thang gác mái bí mật hiện ra! 🗝️')}},
    {id:'att_up',x:-7.2,z:1.2,fl:2,r:1.5,show:()=>atticFound(),label:()=>'Leo lên gác mái bí mật',icon:'🪜',act:()=>goFloor(3,-6.4,.6,'🗝️ Gác mái bí mật')},
    {id:'att_dn',x:-7.2,z:1.2,fl:3,r:1.5,label:()=>'Xuống thư viện',icon:'🪜',act:()=>goFloor(2,-6.5,.4)});
  const chest=new THREE.Group();chest.position.set(-1,ATY,-5);mesh(rbox(.9,.5,.6,.06),'#8b5a3c',0,.25,0,chest);mesh(rbox(.92,.22,.62,.1),'#a0522d',0,.6,0,chest);mesh(rbox(.14,.16,.04,.02),'#f0c040',0,.42,.31,chest);tagFl(chest,3);W.circles.push({x:-1,z:-5,r:.5,fl:3});
  const box=new THREE.Group();box.position.set(-5,ATY,-5.3);mesh(rbox(.5,.8,.4,.05),'#e63946',0,.4,0,box);mesh(rbox(.3,.04,.02,.01),'#2b2b33',0,.62,.21,box);tagFl(box,3);
  const rw=new THREE.Mesh(cyl(.5,.5,.06,20),M('#bfe3ff',{emissive:'#334'}));rw.rotation.x=Math.PI/2;rw.position.set(-3.5,ATY+.65,1.95);tagFl(rw,3);
  W.inter.push({id:'att_chest',x:-1,z:-5,fl:3,r:1.5,label:()=>'Mở rương bí mật',icon:'🗝️',act:()=>atticChest()},{id:'att_note',x:-5,z:-5.3,fl:3,r:1.4,label:()=>'Hộp thư bí mật',icon:'💌',act:()=>openSecretNote()});
  // nhà kính trong vườn
  const gh=new THREE.Group();gh.position.set(-11,0,12);const glass=new THREE.MeshPhongMaterial({color:'#d7f5ff',transparent:true,opacity:.32,shininess:90,depthWrite:false});
  const gb=new THREE.Mesh(new THREE.BoxGeometry(4,2.2,3),glass);gb.position.y=1.1;gh.add(gb);const gr=new THREE.Mesh(cone(2.6,1,4),glass);gr.rotation.y=Math.PI/4;gr.scale.set(1,1,.75);gr.position.y=2.7;gh.add(gr);
  [[-2,-1.5],[2,-1.5],[-2,1.5],[2,1.5]].forEach(([x,z])=>mesh(rbox(.08,2.2,.08,.02),'#f7f3ee',x,1.1,z,gh));mesh(rbox(4.05,.08,3.05,.02),'#f7f3ee',0,2.2,0,gh);
  W.ghPots=[];for(let i=0;i<6;i++){const x=-1.4+(i%3)*1.4,z=i<3?-.7:.7;mesh(cyl(.25,.2,.3,10),'#d9825b',x,.15,z,gh);const pl=mesh(sph(.28,10,8),['#ff8fa8','#f4c95d','#9b5de5','#4caf50','#ff6b6b','#6bb6ff'][i],x,.55,z,gh);W.ghPots.push(pl)}
  const gt=textSprite('🌿 Nhà kính',{h:.32});gt.position.y=3.6;gh.add(gt);W.scene.add(gh);W.circles.push({x:-11,z:12,fl:0,box:{x0:-13,x1:-9,z0:10.5,z1:13.5}});
  W.inter.push({id:'gh',x:-11,z:14,fl:0,r:2,label:()=>ghReady()?'Thu hoạch nhà kính':'Tưới cây nhà kính',icon:'🌿',act:()=>ghAct()});
  W.ticks=W.ticks||[];W.ticks.push(tick4);
}
function atticFound(){return !!(S.state.h3||{}).attic}
function atticChest(){if(!onceDay('attic_chest',()=>{const r=Math.random();sfx('fanfare');
    if(r<.05){const t=['tr_lamp','tr_globe','tr_crystal'][Math.floor(Math.random()*3)];setState({inv3:{[t]:((S.state.inv3||{})[t]||0)+1}},{silent:true});toast(`✨ Báu vật huyền thoại: ${C3[t].e} ${C3[t].n}! (đã vào Kho)`)}
    else if(r<.3){const g=1+(Math.random()<.3?1:0);setState({gems:(S.state.gems||0)+g},{silent:true});toast(`Trong rương có ${g} 💎`)}
    else{const n=20+Math.floor(Math.random()*41);addCoins(n);toast(`Rương cũ còn ${n} 🪙 lấp lánh`)}emote3D(null,'🤩')}))toast('Rương đã mở hôm nay — mai quay lại nhé 🗝️')}
function openSecretNote(){const N=(S.state.h3||{}).secret||{},mine=N[S.me]||{},his=N[partner()]||{};
  openSheet('Hộp thư bí mật 💌',`<p class="mu sm" style="margin:0">Chỉ ai leo lên gác mái mới đọc được. Mỗi người cất một lá thư, viết lại sẽ thay thư cũ.</p>
    <div class="card flat"><b>Thư của ${esc(charLabel(partner()))}:</b><p style="margin:6px 0 0">${his.txt?esc(his.txt):'<span class="mu">Chưa có thư nào…</span>'}</p>${his.t?`<small class="mu">${new Date(his.t).toLocaleString('vi-VN')}</small>`:''}</div>
    <textarea id="snTx" maxlength="400" rows="3" placeholder="Viết lời nhắn bí mật cho người ấy…">${esc(mine.txt||'')}</textarea><button class="btn" id="snGo">Cất thư vào hộp</button>`,()=>{
    $('#snGo').onclick=()=>{const t=$('#snTx').value.trim();if(!t)return;setState({h3:{secret:{[S.me]:{txt:t,t:Date.now()}}}},{silent:true});toast('Đã cất thư bí mật 💌');closeSheet()}})}
function ghState(){return (S.state.h3||{}).gh||{t:0,w:0}}
function ghReady(){const g=ghState();return g.w>=3}
function ghAct(){const g=ghState();if(ghReady()){const n=40+Math.floor(Math.random()*31);addCoins(n);setState({h3:{gh:{t:Date.now(),w:0}}},{silent:true});sfx('fanfare');toast(`🌷 Thu hoạch hoa & rau nhà kính +${n}🪙`);questProg&&questProg('harvest');return}
  if(!onceDay('gh_'+S.me,()=>{setState({h3:{gh:{t:Date.now(),w:g.w+1}}},{silent:true});emote3D(null,'💧');sfx('splash');toast(`Đã tưới nhà kính (${g.w+1}/3) — đủ 3 lần tưới là thu hoạch được`)}))toast('Hôm nay bạn tưới rồi — nhờ người ấy tưới nữa nhé 💧')}

/* ---------- đồ nội thất mới ---------- */
Object.assign(BUILD,{
  screen:(c)=>{const g=new THREE.Group();mesh(rbox(2.8,1.7,.08,.04),c,0,1.45,0,g);const s=mesh(rbox(2.6,1.5,.02,.02),'#f7f3ee',0,1.45,.05,g);s.userData.screen=true;[-1.3,1.3].forEach(x=>mesh(cyl(.04,.04,.6,6),c,x,.3,0,g));return g},
  tread:(c)=>{const g=new THREE.Group();mesh(rbox(.75,.14,1.7,.05),c,0,.08,0,g);mesh(rbox(.55,.03,1.5,.01),'#495057',0,.16,0,g);[-.33,.33].forEach(x=>mesh(cyl(.03,.03,1.1,6),METAL,x,.7,-.7,g));mesh(rbox(.75,.35,.1,.04),c,0,1.25,-.72,g);const sc=mesh(rbox(.4,.2,.02,.01),'#2b2b33',0,1.3,-.66,g);sc.userData.screen=true;return g},
  weights:(c)=>{const g=new THREE.Group();mesh(rbox(1.2,.06,.4,.02),c,0,.6,0,g);[-.55,.55].forEach(x=>mesh(rbox(.06,.6,.06,.02),c,x,.3,0,g));for(let i=0;i<4;i++){const x=-.4+i*.27;mesh(cyl(.02,.02,.3,6),METAL,x,.72,0,g).rotation.x=Math.PI/2;[-.12,.12].forEach(z=>mesh(cyl(.08,.08,.05,12),'#e63946',x,.72,z,g).rotation.x=Math.PI/2)}return g},
  arcade:(c)=>{const g=new THREE.Group();mesh(rbox(.8,1.75,.7,.06),c,0,.88,0,g);const s=mesh(rbox(.6,.5,.04,.02),'#2b2b33',0,1.3,.33,g);s.rotation.x=-.25;s.userData.screen=true;mesh(rbox(.7,.08,.3,.02),'#2b2b33',0,.98,.42,g);mesh(cyl(.02,.02,.12,6),METAL,-.15,1.07,.42,g);mesh(sph(.04),'#e63946',-.15,1.14,.42,g);[.05,.15,.25].forEach((x,i)=>mesh(cyl(.035,.035,.03,10),['#f0c040','#4cc9f0','#80ed99'][i],x,1.03,.42,g));const t=mesh(rbox(.8,.22,.7,.05),'#ffffff',0,1.86,0,g);t.userData.glow=true;return g},
  claw:(c)=>{const g=new THREE.Group();mesh(rbox(.9,.8,.9,.05),c,0,.4,0,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(.85,.9,.85),new THREE.MeshPhongMaterial({color:'#e0fbfc',transparent:true,opacity:.25,depthWrite:false}));gl.position.y=1.25;g.add(gl);mesh(rbox(.9,.12,.9,.04),c,0,1.76,0,g);mesh(cyl(.01,.01,.35,4),METAL,0,1.55,0,g);mesh(cone(.07,.1,6),METAL,0,1.35,0,g);['#ff8fa8','#f4c95d','#80ed99','#6bb6ff','#c77dff'].forEach((cc,i)=>mesh(sph(.1,8,6),cc,-.25+i*.12,.9,(i%2)*.15-.07,g));return g},
  petbed:(c)=>{const g=new THREE.Group();mesh(tor(.36,.12),c,0,.12,0,g).rotation.x=Math.PI/2;mesh(cyl(.36,.36,.06,16),'#fff0f3',0,.06,0,g);return g},
  cattree:(c)=>{const g=new THREE.Group();mesh(rbox(.8,.08,.8,.04),c,0,.04,0,g);[[-.2,.6],[.2,1.1]].forEach(([x,h])=>mesh(cyl(.07,.07,h,8),'#e9d8a6',x,h/2,0,g));mesh(cyl(.3,.3,.06,14),c,-.2,.62,0,g);mesh(cyl(.3,.3,.06,14),c,.2,1.12,0,g);mesh(sph(.08),'#e63946',.2,1.25,.15,g);return g},
  drums:(c)=>{const g=new THREE.Group();const bd=mesh(cyl(.32,.32,.3,18),c,0,.34,0,g);bd.rotation.x=Math.PI/2;mesh(cyl(.33,.33,.02,18),'#f7f3ee',0,.34,.16,g).rotation.x=Math.PI/2;[[-.42,.6,.15],[.42,.62,.1]].forEach(([x,y,z])=>{mesh(cyl(.16,.16,.14,14),c,x,y,z,g);mesh(cyl(.17,.17,.01,14),'#f7f3ee',x,y+.08,z,g);mesh(cyl(.015,.015,y,5),METAL,x,y/2,z,g)});mesh(cyl(.22,.22,.01,16),'#f0c040',.55,1.05,-.2,g);mesh(cyl(.012,.012,1,5),METAL,.55,.5,-.2,g);return g},
  onsen:(c)=>{const g=new THREE.Group();for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const r=mesh(sph(.28,8,6),i%2?c:'#6c757d',Math.cos(a)*1.3,.18,Math.sin(a)*1.05,g);r.scale.set(1.2,.8,1)}const w=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.05,24),new THREE.MeshPhongMaterial({color:'#7fd1e8',transparent:true,opacity:.8,shininess:100}));w.scale.z=.82;w.position.y=.26;g.add(w);g.userData.water=w;
    const st=[];for(let i=0;i<4;i++){const s=emojiSprite('💨',.5);s.material.opacity=.4;s.position.set((i-1.5)*.5,.6,0);g.add(s);st.push(s)}g.userData.steam=st;g.userData.nocol=true;return g},
  bamboo:(c)=>{const g=new THREE.Group();mesh(cyl(.3,.25,.3,10),'#8d6e63',0,.15,0,g);for(let i=0;i<5;i++){const x=Math.cos(i*1.3)*.15,z=Math.sin(i*1.3)*.15,h=1.4+i*.18;mesh(cyl(.035,.035,h,6),c,x,h/2+.2,z,g);mesh(sph(.16,8,6),'#80b918',x+.08,h+.15,z,g).scale.set(1.4,.5,.8)}return g},
  crib:(c,c2)=>{const g=new THREE.Group();mesh(rbox(1.2,.1,.7,.03),c,0,.45,0,g);mesh(rbox(1.1,.12,.6,.05),c2||'#ffc2d1',0,.55,0,g);for(let i=0;i<9;i++){const x=-.55+i*.1375;[-.33,.33].forEach(z=>mesh(cyl(.015,.015,.5,4),c,x,.7,z,g))}[-.6,.6].forEach(x=>mesh(rbox(.06,.95,.7,.02),c,x,.5,0,g));[-.33,.33].forEach(z=>mesh(rbox(1.2,.04,.04,.01),c,0,.95,z,g));
    const mb=new THREE.Group();mb.position.set(0,1.55,0);mesh(cyl(.01,.01,.4,4),METAL,0,.2,0,mb);['⭐','🌙','☁️','💗'].forEach((e,i)=>{const s=emojiSprite(e,.16);s.position.set(Math.cos(i*Math.PI/2)*.25,-.1,Math.sin(i*Math.PI/2)*.25);mb.add(s)});g.add(mb);g.userData.spin=mb;return g},
  bike2:(c)=>{const g=new THREE.Group();[-.75,.75].forEach(z=>{const w=mesh(tor(.3,.035),'#2b2b33',0,.33,z,g);w.rotation.y=Math.PI/2});mesh(rbox(.05,.05,1.5,.02),c,0,.55,0,g);[-.35,.3].forEach(z=>{mesh(cyl(.02,.02,.35,5),c,0,.72,z,g);mesh(rbox(.16,.05,.24,.03),'#2b2b33',0,.9,z,g)});mesh(cyl(.02,.02,.35,5),c,0,.75,.65,g);mesh(rbox(.45,.03,.03,.01),METAL,0,.95,.68,g);return g},
  car:(c)=>{const g=new THREE.Group();mesh(rbox(1.3,.5,2.2,.18),c,0,.5,0,g);mesh(rbox(1.1,.45,1.1,.15),c,0,.95,-.15,g);const gl=mesh(rbox(1.12,.32,1.0,.12),'#bfe3ff',0,.98,-.15,g);gl.scale.set(1.01,1,1.01);[[-.62,.65],[.62,.65],[-.62,-.7],[.62,-.7]].forEach(([x,z])=>{const w=mesh(cyl(.22,.22,.15,14),'#2b2b33',x,.24,z,g);w.rotation.z=Math.PI/2});[-.4,.4].forEach(x=>{const l=mesh(sph(.08),'#fff4d6',x,.55,1.1,g);l.userData.glow=true});return g},
  telescope:(c)=>{const g=new THREE.Group();[0,2.1,4.2].forEach(a=>{const l=mesh(cyl(.02,.02,1.1,5),METAL,Math.cos(a)*.22,.5,Math.sin(a)*.22,g);l.rotation.z=Math.cos(a)*.35;l.rotation.x=-Math.sin(a)*.35});const t=mesh(cyl(.08,.11,.9,12),c,0,1.15,.1,g);t.rotation.x=-1;return g},
  crate:(c)=>{const g=new THREE.Group();mesh(rbox(.6,.6,.6,.03),c,0,.3,0,g);[[0,.3,.31],[0,.3,-.31]].forEach(([x,y,z])=>mesh(rbox(.62,.08,.02,.01),'#7a5236',x,y,z,g));return g},
  photo:(c,c2,e,it)=>{const g=new THREE.Group();mesh(rbox(.9,.7,.05,.02),c,0,1.6,0,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(.78,.58),new THREE.MeshBasicMaterial({color:'#ffffff'}));p.position.set(0,1.6,.03);g.add(p);g.userData.photoMesh=p;g.userData.wall=true;setPhotoTex(g,it);return g},
  leds:(c)=>{const g=new THREE.Group();const bulbs=[];for(let i=0;i<15;i++){const x=-1+i/14*2,y=2.3-Math.sin(i/14*Math.PI)*.25;const b=new THREE.Mesh(sph(.045,8,6),new THREE.MeshBasicMaterial({color:'#777'}));b.position.set(x,y,0);g.add(b);bulbs.push(b)}
    const curve=new THREE.CatmullRomCurve3(bulbs.map(b=>b.position.clone().add(new THREE.Vector3(0,.04,0))));const wire=new THREE.Mesh(new THREE.TubeGeometry(curve,30,.008,4),M('#3a5a40'));g.add(wire);g.userData.bulbs=bulbs;g.userData.ledC=c;g.userData.wall=true;return g},
  grow:(c,c2,e,it)=>{const g=new THREE.Group();const st=growStage(it);const s=.45+st*.22;mesh(cyl(.26,.2,.36,12),'#d9825b',0,.18,0,g);mesh(cyl(.04*s+.02,.06*s+.02,1*s,8),'#7a5236',0,.36+.5*s,0,g);
    [[0,1.05,0,.38],[.25,.9,.1,.28],[-.24,.92,-.08,.28],[0,1.3,.05,.26]].forEach(p=>mesh(sph(p[3]*s,10,8),c,p[0]*s,.36+p[1]*s,p[2]*s,g));if(st>=4)for(let i=0;i<7;i++)mesh(sph(.06,6,5),st>=5?'#ff5f86':'#ffd6e0',Math.cos(i)*.4*s,.36+(1.05+(i%3)*.15)*s,Math.sin(i)*.4*s,g);
    const t=textSprite(`🌱 ${GROW_N[st]}`,{h:.18});t.position.y=.36+1.75*s;g.add(t);return g},
  crug:(c,c2,e,it)=>{const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.6),new THREE.MeshLambertMaterial({map:designTex(it&&it.des,2.2,1.6)}));m.rotation.x=-Math.PI/2;m.position.y=.015;g.add(m);g.userData.flat=true;return g},
  bigwin:(c)=>{const g=new THREE.Group();mesh(rbox(2.3,1.9,.1,.05),c,0,1.55,0,g);mesh(rbox(2.1,1.7,.02,.02),'#cfefff',0,1.55,.04,g);mesh(rbox(.05,1.7,.04,.01),c,0,1.55,.05,g);mesh(rbox(2.1,.05,.04,.01),c,0,1.55,.05,g);mesh(rbox(2.4,.08,.25,.03),c,0,.62,.1,g);g.userData.wall=true;return g},
  curtain:(c,c2)=>{const g=new THREE.Group();mesh(cyl(.02,.02,2.4,6),'#b08968',0,2.55,.12,g).rotation.z=Math.PI/2;const ps=[-1,1].map(s=>{const p=mesh(rbox(.6,2,.05,.02),c,s*.6,1.5,.15,g);p.userData.s=s;return p});g.userData.panels=ps;g.userData.smart=c2==='smart';g.userData.wall=true;g.userData.op=1;return g},
  robot:(c)=>{const g=new THREE.Group();const b=new THREE.Group();mesh(cyl(.25,.25,.09,20),c,0,.06,0,b);mesh(cyl(.1,.1,.02,12),'#4cc9f0',0,.115,0,b).userData.glow=true;mesh(rbox(.06,.02,.04,.01),'#80ed99',0,.12,.17,b);g.add(b);g.userData.bot=b;g.userData.nocol=true;return g},
  speaker:(c)=>{const g=new THREE.Group();mesh(cyl(.12,.14,.36,16),c,0,.18,0,g);const r=mesh(tor(.1,.012),'#4cc9f0',0,.37,0,g);r.rotation.x=Math.PI/2;r.userData.glow=true;return g},
  mlight:(c)=>{const g=new THREE.Group();mesh(cyl(.006,.006,.55,4),'#2b2b33',0,2.72,0,g);const s=mesh(cone(.28,.25,16),c,0,2.35,0,g);s.userData.glow=true;mesh(sph(.08),'#fff4d6',0,2.22,0,g).userData.glow=true;g.userData.nocol=true;return g},
  wclock:(c)=>{const g=new THREE.Group();const f=mesh(cyl(.3,.3,.05,24),c,0,2,0,g);f.rotation.x=Math.PI/2;mesh(tor(.3,.025),'#7a5236',0,2,.02,g);const h=new THREE.Group();h.position.set(0,2,.04);const m=new THREE.Group();m.position.set(0,2,.045);mesh(rbox(.025,.15,.01,.005),'#2b2b33',0,.07,0,h);mesh(rbox(.018,.23,.01,.005),'#2b2b33',0,.11,0,m);g.add(h,m);g.userData.hands=[h,m];g.userData.wall=true;return g},
});
buildItem=function(it){const c=C3[it.k];if(!c)return null;const g=BUILD[c.b](it.col||c.c,c.c2,c.em,it);g.userData.item=it;g.userData.cat=c;return g};
const GROW_N=['Mầm non','Cây con','Cây nhỏ','Cây xanh','Sắp nở hoa','Cây hạnh phúc 🌸'];
function growStage(it){if(!it)return 0;const days=(Date.now()-(it.t0||Date.now()))/864e5;return clamp(Math.floor(days/2+(it.w||0)/3),0,5)}
CAT_GROUPS.push('Phòng mới','Đồ thông minh');
[// k, tên, bộ dựng, màu, màu phụ, giá, nhóm, biểu tượng, emoji gắn
 ['cin_scr','Màn chiếu phim','screen','#2b2b33','',380,0,'🎬'],['cin_seat','Ghế rạp đôi','sofa','#9d0208','#d00000',260,0,'💺'],['popcorn','Máy bỏng ngô','stand','#e63946','',90,0,'🍿','🍿'],
 ['tread','Máy chạy bộ','tread','#343a40','',320,0,'🏃'],['weights','Giá tạ','weights','#343a40','',180,0,'🏋️'],['yoga','Thảm yoga','srug','#9b5de5','#c77dff',60,0,'🧘'],
 ['arc_pk','Máy arcade hồng','arcade','#ff5f86','',300,0,'🕹️'],['arc_bl','Máy arcade xanh','arcade','#4361ee','',300,0,'🕹️'],['claw','Máy gắp thú','claw','#ffb703','',350,0,'🧸'],
 ['petbed','Đệm thú cưng','petbed','#ffc2d1','',80,0,'🛏️'],['cattree','Trụ cào mèo','cattree','#d9b38c','',150,0,'🐈'],['petbowl','Bát ăn thú cưng','stand','#6b8cff','',30,0,'🥣','🦴'],
 ['bookcase_m','Kệ sách kỷ niệm','shelf','#7a5236','#5c3d26',200,0,'📚'],['guestbook','Sổ lưu bút','stand','#b98552','',80,0,'📖','📖'],
 ['drums','Bộ trống','drums','#e63946','',320,0,'🥁'],['guitar_st','Đàn guitar','stand','#b98552','',120,0,'🎸','🎸'],
 ['onsen','Bể onsen đá','onsen','#8d8d8d','',600,0,'♨️'],['bamboo','Khóm trúc','bamboo','#6a994e','',90,0,'🎋'],
 ['crib','Nôi em bé','crib','#f7f3ee','#ffc2d1',280,0,'👶'],['rock_horse','Ngựa bập bênh','stand','#f4a259','',90,0,'🐴','🐴'],
 ['bike2','Xe đạp đôi','bike2','#e63946','',400,0,'🚲'],['car','Xe ô tô mini','car','#4cc9f0','',900,0,'🚗'],['tele','Kính thiên văn','telescope','#2b2b33','',260,0,'🔭'],['crate','Thùng gỗ cũ','crate','#a47148','',30,0,'📦'],
 ['frm_photo','Khung ảnh thật (gỗ)','photo','#7a5236','',80,0,'🖼️'],['frm_photo_w','Khung ảnh thật (trắng)','photo','#f7f3ee','',80,0,'🖼️'],
 ['led_warm','Dây đèn LED vàng','leds','#ffd166','',70,0,'✨'],['led_rgb','Dây đèn LED 7 màu','leds','rgb','',90,0,'🌈'],['grow','Cây hạnh phúc (lớn dần)','grow','#4caf50','',150,0,'🌱'],
 ['crug','Thảm tự thiết kế','crug','#ffffff','',100,0,'🎨'],['bigwin','Cửa sổ lớn','bigwin','#f7f3ee','',160,0,'🪟'],['curt_pk','Rèm cửa hồng','curtain','#ffafcc','',90,0,'🎀'],['curt_bl','Rèm cửa xanh','curtain','#a2d2ff','',90,0,'🎀'],['wclock','Đồng hồ treo tường','wclock','#f7f3ee','',70,0,'🕰️'],
 ['curt_smart','Rèm tự động','curtain','#e9edc9','smart',220,1,'🤖'],['robot','Robot hút bụi','robot','#2b2b33','',350,1,'🤖'],['speaker','Loa thông minh','speaker','#3a3a44','',240,1,'🔊'],['mlight','Đèn cảm biến chuyển động','mlight','#fff4d6','',120,1,'💡'],
].forEach(([k,n,b,c,c2,p,g,e,em])=>{const x={k,n,b,c,c2,p,cat:g?'Đồ thông minh':'Phòng mới',th:'',e,em:em||'',act:'look',cr:{onsen:0,robot:0,mlight:0,crug:0,photo:0,leds:0,bigwin:0,curtain:0,wclock:0,petbed:.35,speaker:.15,bike2:.5,car:1.1}[b]??.5,beauty:Math.max(1,Math.round(p/30))};CAT3.push(x);C3[k]=x});
SEAT.onsen={h:.2,z:.55,spots:[-.5,.5]};
/* bố trí mẫu cho các phòng mới (thêm một lần, miễn phí) */
const LAYOUT4=[['car',-12.9,4.1,0,0],['bike2',-9.3,4.3,0,0],['tread',-13.7,-.4,0,0],['weights',-13.6,1.55,0,2],['yoga',-12.3,-.2,0,1],['arc_pk',-10.65,-1.55,0,0],['arc_bl',-9.7,-1.55,0,0],['claw',-10.6,1.35,0,2],
  ['petbed',-13.5,-5,0,0],['cattree',-9,-5.1,0,0],['ph_cat',-11.6,-5.25,0,0],['petbowl',-12.4,-2.8,0,0],
  ['cin_scr',-5.75,-5.65,2,0],['cin_seat',-5.75,-3.1,2,2],['popcorn',-7.4,-2.6,2,0],['piano_bk',-2.2,-5.55,2,0],['drums',-.2,-4.6,2,3],['guitar_st',-3,-2.6,2,0],
  ['bookcase_m',-7.3,-1.65,2,0],['bookcase_m',-4.2,-1.65,2,0],['guestbook',-5.7,.7,2,0],['arm_ye',-4.4,1.3,2,2],['crib',-2.4,1.3,2,2],['rock_horse',.2,1.3,2,0],['dec_bear',-.1,-1.3,2,0],
  ['onsen',4.6,-3.7,2,0],['bamboo',7.3,-5.4,2,0],['bamboo',1.8,-5.4,2,0],['tele',2.1,1.2,2,2],['crate',-7.2,-5.3,3,0],['crate',-6.4,-5.5,3,0],
  ['speaker',-2.3,-5.6,0,0],['robot',-2.4,-1.8,0,0],['mlight',4.6,-2.4,0,0],['frm_photo',.75,-3.6,0,3],['grow',-1.3,5.2,0,0],['bigwin',-6,5.85,0,2],['wclock',-7.85,4.6,0,1],['led_warm',-6,-5.85,1,0],['curt_smart',0,-5.85,1,0]];
LAYOUT.push(...LAYOUT4);
function migrate4(){const h=S.state.h3;if(!h||!h.items||h.v4)return false;const items=[...h.items],have=new Set(items.map(i=>i.k));if(have.has('onsen')||have.has('cin_scr')){setState({h3:{v4:1}},{silent:true});return false}
  LAYOUT4.forEach(([k,x,z,fl,r])=>{if(!C3[k])return;const it={id:uid(),k,x,z,fl,r};if(k==='grow')it.t0=Date.now();items.push(it)});setState({h3:{items,v4:1}},{silent:true});setTimeout(()=>toast('🏡 Nhà đã mở rộng: tầng 3, sân thượng onsen, garage, gym, arcade, phòng thú cưng, nhà kính!'),1800);return true}

/* ---------- đồng bộ: tường tự xây, giấy dán tường, ảnh ---------- */
const _sync4=syncItems;syncItems=function(){_sync4();if(!W.ready)return;if(migrate4())_sync4();buildCustomWalls();applyWallpaper();renderEditBar4()};
function buildCustomWalls(){const cw=(S.state.h3||{}).cw||{},key=JSON.stringify(cw);if(W.cwKey===key)return;W.cwKey=key;
  (W.cwMeshes||[]).forEach(m=>{W.scene.remove(m);m.geometry.dispose&&0});W.walls=W.walls.filter(w=>!w.cw);W.wallMeshes=(W.wallMeshes||[]).filter(m=>!m.userData.cw);W.cwMeshes=[];
  Object.entries(cw).forEach(([id,w])=>{if(!w)return;const m=wall(w.x1,w.z1,w.x2,w.z2,w.fl,{c:w.c||'#fde8ef'});m.userData.cw=id;W.walls[W.walls.length-1].cw=id;W.cwMeshes.push(m)});W.upper=null;W.wpKey=null}
function applyWallpaper(){const wp=(S.state.h3||{}).wp||{},des=(S.state.h3||{}).des||{},key=JSON.stringify([wp,des,W.cwKey]);if(W.wpKey===key)return;W.wpKey=key;
  (W.wpPlanes||[]).forEach(p=>{p.parent&&p.parent.remove(p);p.material.map&&p.material.map.dispose();p.material.dispose();p.geometry.dispose()});W.wpPlanes=[];
  ROOMS3.forEach(r=>{const v=wp[r.k];if(!v)return;
    const edges=[{v:1,c:r.x0,a:r.z0,b:r.z1,nx:1,nz:0},{v:1,c:r.x1,a:r.z0,b:r.z1,nx:-1,nz:0},{v:0,c:r.z0,a:r.x0,b:r.x1,nx:0,nz:1},{v:0,c:r.z1,a:r.x0,b:r.x1,nx:0,nz:-1}];
    W.walls.forEach(w=>{if(w.fl!==r.fl||!w.mesh||w.mesh.userData.rail||w.gate!=null)return;const vert=Math.abs(w.x1-w.x2)<.01,hor=Math.abs(w.z1-w.z2)<.01;
      edges.forEach(e=>{let lo,hi;if(e.v&&vert&&Math.abs(w.x1-e.c)<.06){lo=Math.max(Math.min(w.z1,w.z2),e.a);hi=Math.min(Math.max(w.z1,w.z2),e.b)}else if(!e.v&&hor&&Math.abs(w.z1-e.c)<.06){lo=Math.max(Math.min(w.x1,w.x2),e.a);hi=Math.min(Math.max(w.x1,w.x2),e.b)}else return;
        if(hi-lo<.15)return;const L=hi-lo,cx=e.v?e.c:(lo+hi)/2,cz=e.v?(lo+hi)/2:e.c,m=w.mesh,h=m.userData.h,len=Math.hypot(w.x2-w.x1,w.z2-w.z1),dx=(w.x2-w.x1)/len,dz=(w.z2-w.z1)/len;
        const lx=(cx-m.position.x)*dx+(cz-m.position.z)*dz,sz=Math.sign(e.nx*(-dz)+e.nz*dx)||1;
        const mat=v.d&&des[v.d]?new THREE.MeshLambertMaterial({map:designTex(v.d,L,h)}):new THREE.MeshLambertMaterial({color:v.c||'#fff'});
        const p=new THREE.Mesh(new THREE.PlaneGeometry(L,h*.97),mat);p.position.set(lx,0,sz*.106);if(sz<0)p.rotation.y=Math.PI;p.userData.wp=1;m.add(p);W.wpPlanes.push(p)})})})}
/* ---------- hoa văn tự thiết kế (12×12 ô, 6 màu) ---------- */
const DES_N=12,DES_PAL=['#ffffff','#ffc2d1','#ff5f86','#f4c95d','#80ed99','#6bb6ff'];
const DES_PRE={'Sọc':i=>Math.floor(i%DES_N/2)%2?2:0,'Caro':i=>(Math.floor(i%DES_N/3)+Math.floor(i/DES_N/3))%2?1:0,'Chấm bi':i=>{const x=i%DES_N,y=Math.floor(i/DES_N);return (x%4===1&&y%4===1)||(x%4===3&&y%4===3)?2:0},
  'Trái tim':i=>{const x=i%DES_N,y=Math.floor(i/DES_N),H=['..........','.XX...XX..','XXXX.XXXX.','XXXXXXXXX.','.XXXXXXX..','..XXXXX...','...XXX....','....X.....'];const r=H[y-2];return r&&r[x-1]==='X'?2:1},'Kẻ ô':i=>i%DES_N%4===0||Math.floor(i/DES_N)%4===0?5:0};
function designTex(id,w=1,h=1){const d=((S.state.h3||{}).des||{})[id];const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');const pal=(d&&d.pal)||DES_PAL,px=(d&&d.px)||'0'.repeat(DES_N*DES_N);const s=96/DES_N;
  for(let i=0;i<DES_N*DES_N;i++){x.fillStyle=pal[+px[i]||0];x.fillRect((i%DES_N)*s,Math.floor(i/DES_N)*s,s+.5,s+.5)}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.magFilter=THREE.NearestFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.max(1,Math.round(w/.8)),Math.max(1,Math.round(h/.8)));return t}
function openDesigner(id,done){const des=(S.state.h3||{}).des||{};let d=id&&des[id]?{...des[id]}:{n:'Hoa văn '+(Object.keys(des).length+1),pal:[...DES_PAL],px:'0'.repeat(DES_N*DES_N)};let px=d.px.split(''),cur=2;
  const body=()=>`<div class="des-wrap"><div class="des-grid" id="desG" style="--n:${DES_N}">${px.map((v,i)=>`<i data-i="${i}" style="background:${d.pal[+v]}"></i>`).join('')}</div>
    <div class="des-pal">${d.pal.map((c,i)=>`<label class="${i===cur?'on':''}" data-pi="${i}"><span style="background:${c}"></span><input type="color" value="${c}" data-pc="${i}" aria-label="Đổi màu ${i+1}"></label>`).join('')}</div>
    <div class="chips">${Object.keys(DES_PRE).map(k=>`<button data-pre="${k}">${k}</button>`).join('')}<button data-pre="fill">🪣 Tô hết</button></div>
    <input id="desN" value="${esc(d.n)}" maxlength="24" aria-label="Tên hoa văn"><button class="btn" id="desOk">💾 Lưu hoa văn</button></div>`;
  const bind=b=>{const g=$('#desG');let down=false;const paint=e=>{const t=document.elementFromPoint(e.clientX,e.clientY);if(t&&t.dataset.i!=null){px[+t.dataset.i]=String(cur);t.style.background=d.pal[cur]}};
    g.onpointerdown=e=>{down=true;g.setPointerCapture(e.pointerId);paint(e)};g.onpointermove=e=>{if(down)paint(e)};g.onpointerup=()=>down=false;
    b.querySelectorAll('[data-pi]').forEach(x=>x.onclick=e=>{if(e.target.tagName==='INPUT'&&+x.dataset.pi!==cur){e.preventDefault()}cur=+x.dataset.pi;b.querySelectorAll('[data-pi]').forEach(y=>y.classList.toggle('on',+y.dataset.pi===cur))});
    b.querySelectorAll('[data-pc]').forEach(x=>x.oninput=()=>{d.pal[+x.dataset.pc]=x.value;d.n=$('#desN').value;b.innerHTML=body();bind(b)});
    b.querySelectorAll('[data-pre]').forEach(x=>x.onclick=()=>{const k=x.dataset.pre;px=px.map((v,i)=>String(k==='fill'?cur:DES_PRE[k](i)));d.n=$('#desN').value;b.innerHTML=body();bind(b)});
    $('#desOk').onclick=()=>{const nid=id||uid();setState({h3:{des:{[nid]:{n:$('#desN').value.trim()||d.n,pal:d.pal,px:px.join('')}}}},{silent:true});W.wpKey=null;applyWallpaper();syncItems();toast('Đã lưu hoa văn 🎨');closeSheet();done&&setTimeout(()=>done(nid),80)}};
  openSheet('Thiết kế hoa văn 🎨',body(),bind)}
function pickDesign(title,cb){const des=(S.state.h3||{}).des||{};openSheet(title,`<div class="des-list">${Object.entries(des).map(([id,d])=>`<button class="si" data-d="${id}"><canvas width="48" height="48" data-cv="${id}"></canvas><div class="nm">${esc(d.n)}</div></button>`).join('')}<button class="si" data-d="new"><div class="e">➕</div><div class="nm">Tạo hoa văn mới</div></button></div>`,b=>{
  b.querySelectorAll('[data-cv]').forEach(cv=>{const d=des[cv.dataset.cv],x=cv.getContext('2d'),s=48/DES_N;for(let i=0;i<DES_N*DES_N;i++){x.fillStyle=d.pal[+d.px[i]||0];x.fillRect((i%DES_N)*s,Math.floor(i/DES_N)*s,s+.5,s+.5)}});
  b.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const id=x.dataset.d;closeSheet();if(id==='new')setTimeout(()=>openDesigner(null,cb),80);else cb(id)})})}
/* giấy dán tường từng phòng */
const WP_COL=['#fff3e6','#fde8ef','#e8f4ff','#e9f7ef','#fff8d6','#efe5ff','#ffe3d3','#d8e2dc','#f8edeb','#cdb4db','#a2d2ff','#2f3e74'];
function openWallpaper(){const me=LV.me,cur=me&&roomRec(me.x,me.z,me.fl);let sel=(cur&&cur.k)||'living';const wp=(S.state.h3||{}).wp||{};
  const body=()=>{const r=ROOMS3.find(q=>q.k===sel);return `<p class="mu sm" style="margin:0">Mỗi lần dán 30🪙. Hoa văn tự thiết kế dùng được cho cả thảm.</p><div class="chips">${ROOMS3.map(q=>`<button data-r="${q.k}" aria-pressed="${q.k===sel}">${esc(q.n)}</button>`).join('')}</div>
    <b>${esc(r.n)} · Tầng ${r.fl+1}</b><div class="eb-col">${WP_COL.map(c=>`<button data-c="${c}" style="background:${c}" aria-label="Màu ${c}"></button>`).join('')}</div>
    <div class="row"><button class="btn ghost" id="wpDes">🎨 Dùng hoa văn tự thiết kế</button><button class="btn ghost" id="wpOff">🧽 Gỡ giấy dán</button></div>`};
  const set=v=>{if(v&&!spend(30))return;setState({h3:{wp:{[sel]:v}}},{silent:true});applyWallpaper();sfx('coin');toast(v?'Đã dán giấy tường 🖌️':'Đã gỡ giấy dán')};
  const bind=b=>{b.querySelectorAll('[data-r]').forEach(x=>x.onclick=()=>{sel=x.dataset.r;b.innerHTML=body();bind(b)});b.querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>set({c:x.dataset.c}));
    $('#wpOff').onclick=()=>set(null);$('#wpDes').onclick=()=>{const s=sel;closeSheet();setTimeout(()=>pickDesign('Chọn hoa văn dán tường',id=>{sel=s;set({d:id})}),80)}};
  openSheet('Giấy dán tường từng phòng 🖌️',body(),bind)}

/* ---------- ảnh thật treo tường ---------- */
const PHOTO_TEX=new Map();
function setPhotoTex(g,it){const p=g.userData.photoMesh;if(!p)return;const ph=it&&it.ph&&(S.photos||[]).find(x=>x.id===it.ph);g.userData.phWant=it&&it.ph||'';g.userData.phHave=ph?ph.id:'';
  if(!ph){p.material.map=emojiTex('🖼️');p.material.needsUpdate=true;return}let t=PHOTO_TEX.get(ph.id);if(!t){const im=new Image();t=new THREE.Texture(im);t.encoding=THREE.sRGBEncoding;im.onload=()=>{t.needsUpdate=true};im.src=ph.img;PHOTO_TEX.set(ph.id,t)}p.material.map=t;p.material.needsUpdate=true}
function pickPhoto(o){const ps=S.photos||[];if(!ps.length){toast('Album chưa có ảnh — thêm ảnh ở tab 📔 Kỷ niệm');return}
  openSheet('Chọn ảnh treo tường 🖼️',`<div class="ph-pick">${ps.slice(0,60).map(p=>`<button data-ph="${p.id}"><img src="${p.img}" alt="${esc(p.cap||'Ảnh')}" loading="lazy"></button>`).join('')}</div>`,b=>b.querySelectorAll('[data-ph]').forEach(x=>x.onclick=()=>{closeSheet();updItem(o.userData.item.id,{ph:x.dataset.ph});toast('Đã treo ảnh lên tường 🖼️')}))}
function viewPhoto(o){const ph=(S.photos||[]).find(x=>x.id===o.userData.item.ph);if(!ph)return pickPhoto(o);openSheet(ph.cap||'Ảnh kỷ niệm',`<img src="${ph.img}" alt="${esc(ph.cap||'Ảnh')}" style="width:100%;border-radius:14px">`)}

/* ---------- âm thanh: tiếng ồn, sấm, âm thanh nền theo phòng ---------- */
function noise(d=.2,f=1000,type='bandpass',v=.03,delay=0){const c=actx();if(!c||!sndOn())return;const n=Math.floor(c.sampleRate*d),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
  const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;fl.type=type;fl.frequency.value=f;g.gain.setValueAtTime(v,c.currentTime+delay);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(c.currentTime+delay)}
function chirp(f0,f1,d=.12,v=.02,delay=0){const c=actx();if(!c||!sndOn())return;const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f0,c.currentTime+delay);o.frequency.exponentialRampToValueAtTime(f1,c.currentTime+delay+d);g.gain.setValueAtTime(v,c.currentTime+delay);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);o.connect(g);g.connect(c.destination);o.start(c.currentTime+delay);o.stop(c.currentTime+delay+d+.05)}
const AMB={kitchen:()=>{noise(.5,3000,'highpass',.012);if(Math.random()<.5)[0,.1,.25].forEach(t=>tone(300+Math.random()*300,.05,'sine',.015,t))},living:()=>{tone(1800,.03,'square',.008);tone(1500,.03,'square',.008,.5)},
  office:()=>{for(let i=0;i<6;i++)tone(2000+Math.random()*800,.02,'square',.006,i*.09+Math.random()*.05)},bath:()=>chirp(1400,500,.1,.02),roof:()=>{chirp(1300,450,.1,.018);noise(.8,600,'lowpass',.008)},
  bed:()=>tone([1047,1319,1568][Math.floor(Math.random()*3)],1.2,'sine',.008),baby:()=>tone([784,988,1175][Math.floor(Math.random()*3)],1,'sine',.008),music:()=>tone([262,330,392,523][Math.floor(Math.random()*4)],.9,'triangle',.012),
  library:()=>noise(.25,2500,'bandpass',.01),attic:()=>{const c=actx();if(c)chirp(90,60,.6,.02)},arcade:()=>[0,.08,.16].forEach(t=>tone(600+Math.random()*900,.05,'square',.008,t)),cinema:()=>tone(55,1.2,'sine',.015),
  pet:()=>chirp(700,900,.15,.01),gym:()=>noise(.15,200,'lowpass',.02),garage:()=>{},hall:()=>{},balcony:()=>{},
  out:()=>{if(W.isNight){for(let i=0;i<4;i++)tone(4200,.03,'sine',.006,i*.07)}else{const f=2000+Math.random()*1500;chirp(f,f*1.4,.08,.012);chirp(f*1.2,f*.9,.1,.01,.12)}}};
function ambTick(){if(!ls.get('amb',true)||!sndOn()||S.tab!=='house'||document.hidden||!LV.me)return;const me=LV.me,r=roomRec(me.x,me.z,me.fl);
  if(W.weather==='rain'&&Math.random()<.6)noise(1.2,W.inHouse?700:1400,'lowpass',W.inHouse?.01:.02);
  const k=r?r.k:(inHouseXZ(me.x,me.z)?'':'out');(AMB[k]||(()=>{}))()}
setInterval(ambTick,2200);
/* sấm chớp khi mưa */
function thunder(){if(!W.ready||W.weather!=='rain'||S.tab!=='house')return;const f=$('.w3d .bolt');if(f){f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}W.flashUntil=W.t+.25;
  setTimeout(()=>{noise(2.2,120,'lowpass',.09);noise(1.2,300,'lowpass',.04,.1)},500+Math.random()*900)}
setInterval(()=>{if(Math.random()<.35)thunder()},14000);

/* ---------- hạt theo mùa: tuyết, hoa đào, lá vàng, đom đóm ---------- */
function seasonKind(){const m=new Date().getMonth()+1;return m===12||m===1?'snow':m<=4?'petal':m>=9?'leaf':'firefly'}
function dotTex(col){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const g=x.createRadialGradient(16,16,1,16,16,15);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)}
function buildSeason(){const k=seasonKind(),N=k==='firefly'?70:240,p=new Float32Array(N*3),R=seeded(9);for(let i=0;i<N;i++){p[i*3]=(R()-.5)*40;p[i*3+1]=R()*18;p[i*3+2]=(R()-.5)*40}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
  const map=k==='snow'?dotTex('rgba(255,255,255,1)'):k==='firefly'?dotTex('rgba(255,240,120,1)'):emojiTex(k==='petal'?'🌸':'🍂',64);
  const m=new THREE.PointsMaterial({map,size:k==='snow'?.35:k==='firefly'?.3:.45,transparent:true,depthWrite:false,alphaTest:.02,blending:k==='firefly'?THREE.AdditiveBlending:THREE.NormalBlending});
  W.season=new THREE.Points(g,m);W.season.userData.k=k;W.season.frustumCulled=false;W.scene.add(W.season);W.seasonSeed=Array.from({length:N},()=>Math.random()*6.28)}
function stepSeason(dt){if(!W.season)buildSeason();const s=W.season,k=s.userData.k,vis=!W.inHouse&&!vaultLight()&&(k!=='firefly'||W.isNight)&&quality()!=='low';s.visible=vis;if(!vis)return;
  const a=s.geometry.attributes.position.array,px=W.px||0,pz=W.pz||0,sp=k==='snow'?1.2:k==='firefly'?0:1.6;
  for(let i=0;i<a.length/3;i++){const ph=W.seasonSeed[i];let x=a[i*3],y=a[i*3+1],z=a[i*3+2];
    if(k==='firefly'){x+=Math.sin(W.t*.7+ph)*dt*.6;y=.5+Math.abs(Math.sin(W.t*.5+ph))*2.2;z+=Math.cos(W.t*.6+ph)*dt*.6}else{y-=sp*dt;x+=Math.sin(W.t+ph)*dt*.5;z+=Math.cos(W.t*.8+ph)*dt*.3;if(y<0)y=16+Math.random()*3}
    if(x<-20)x+=40;if(x>20)x-=40;if(z<-20)z+=40;if(z>20)z-=40;a[i*3]=x;a[i*3+1]=y;a[i*3+2]=z}
  s.position.set(px,0,pz);s.geometry.attributes.position.needsUpdate=true;if(k==='firefly')s.material.opacity=.6+Math.sin(W.t*3)*.3}
/* ---------- nắng qua cửa sổ ---------- */
function buildBeams(){W.beams=[];W.wallMeshes.forEach(m=>{const u=m.userData;if(!u.ext||u.rail||u.cw||!m.children.find(c=>!c.userData.wp))return;const win=m.children.find(c=>!c.userData.wp);const wp=m.localToWorld(win.position.clone()),fy=u.fl*F2Y;
    const g=new THREE.Group();g.position.set(wp.x-u.n.x*.12,wp.y,wp.z-u.n.z*.12);g.rotation.y=Math.atan2(-u.n.x,-u.n.z);const drop=wp.y-fy-.05,L=Math.hypot(1.8,drop);
    const mat=new THREE.MeshBasicMaterial({color:'#fff1c1',transparent:true,opacity:.13,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
    const sh=new THREE.Mesh(new THREE.PlaneGeometry(1,L),mat);sh.position.set(0,-drop/2,.9);sh.rotation.x=Math.atan2(-1.8,drop);g.add(sh);
    const pm=new THREE.Mesh(new THREE.PlaneGeometry(1.05,1.1),new THREE.MeshBasicMaterial({color:'#fff4cf',transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));pm.rotation.x=-Math.PI/2;pm.position.set(0,-drop+.02,1.8);g.add(pm);
    g.userData.fl=u.fl;g.userData.mats=[mat,pm.material];g.visible=false;W.scene.add(g);W.beams.push(g)})}
function stepBeams(){if(!W.beams)buildBeams();const h=new Date().getHours()+new Date().getMinutes()/60,day=clamp(Math.sin((h-6)/12*Math.PI)*1.6,0,1),on=day>.2&&W.weather!=='rain'&&W.inHouse&&!vaultLight();
  W.beams.forEach(b=>{b.visible=on&&b.userData.fl===LV.me.fl;if(b.visible){b.userData.mats[0].opacity=.1*day+.03;b.userData.mats[1].opacity=.16*day+.04}})}
/* ---------- đồ thông minh & đồ có hoạt ảnh ---------- */
const RGB=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff8fa8','#4cc9f0'];
function tick4(dt){if(!LV.me)return;const t=W.t,me=LV.me,pt=LV.ptPrev&&ptOn(LV.ptPrev)?LV.pt:null;stepSeason(dt);
  if(!W.t4||t-W.t4>.5){W.t4=t;stepBeams();rainGlass();if(W.atticLadder)W.atticLadder.visible=atticFound()&&(me.fl>=2||!W.inHouse);
    const g=ghState();(W.ghPots||[]).forEach((p,i)=>p.scale.setScalar(.5+Math.min(3,g.w)*.25+(i%2)*.05))}
  if(W.flashUntil&&t<W.flashUntil){W.hemi.intensity=1.6}
  let lights=[...W.itemObjs.values()].filter(x=>x.userData.light).length;
  W.itemObjs.forEach(o=>{const u=o.userData,it=u.item,b=u.cat&&u.cat.b;if(!b||!o.visible)return;
    if(b==='leds'){const on=u.on;u.bulbs.forEach((bl,i)=>bl.material.color.set(!on?'#6c757d':u.ledC==='rgb'?RGB[(i+Math.floor(t*3))%7]:(Math.sin(t*3+i)>-.3?u.ledC:'#b08900')))}
    else if(b==='curtain'){const want=u.smart?(W.isNight?0:1):(u.on?0:1);u.op+=(want-u.op)*Math.min(1,dt*3);u.panels.forEach(p=>{p.position.x=p.userData.s*(.6+u.op*.55);p.scale.x=1-u.op*.55})}
    else if(b==='wclock'){const d=new Date();u.hands[0].rotation.z=-((d.getHours()%12)+d.getMinutes()/60)/12*Math.PI*2;u.hands[1].rotation.z=-(d.getMinutes()+d.getSeconds()/60)/60*Math.PI*2}
    else if(b==='onsen'){u.steam.forEach((s,i)=>{const k=(t*.4+i*.25)%1;s.position.y=.4+k*1.2;s.material.opacity=.45*(1-k);s.position.x=(i-1.5)*.5+Math.sin(t+i)*.1})}
    else if(b==='robot'){const bot=u.bot;o.rotation.y=0;if(!u.on){bot.position.set(0,0,0);return}const r=roomRec(it.x,it.z,it.fl||0);bot.userData.a=bot.userData.a??Math.random()*6;const a=bot.userData.a,wx=o.position.x+bot.position.x,wz=o.position.z+bot.position.z;
      const nx=wx+Math.sin(a)*dt*.7,nz=wz+Math.cos(a)*dt*.7;if((r&&(nx<r.x0+.4||nx>r.x1-.4||nz<r.z0+.4||nz>r.z1-.4))||Math.random()<.003)bot.userData.a=a+Math.PI*(.5+Math.random());else{bot.position.x+=Math.sin(a)*dt*.7;bot.position.z+=Math.cos(a)*dt*.7}bot.rotation.y=a;
      if(typeof dustAt==='function')dustAt(wx,wz,it.fl||0,true)}
    else if(b==='mlight'){const r=roomRec(it.x,it.z,it.fl||0),inR=c=>c&&r&&(c.fl||0)===(it.fl||0)&&c.x>=r.x0&&c.x<=r.x1&&c.z>=r.z0&&c.z<=r.z1;const on=inR(me)||inR(pt);if(on!==u.on){u.on=on;applyOn(o)}}
    else if(b==='photo'&&u.phWant&&u.phWant!==u.phHave&&(!u.phT||t-u.phT>3)){u.phT=t;setPhotoTex(o,it)}
    else if(b==='speaker'&&u.on){const r=o.children[1];r.scale.setScalar(1+Math.abs(Math.sin(t*6))*.25)}
    else if(b==='screen'&&u.on){o.children[1].material=M(['#ffd6a5','#a0c4ff','#ffadad','#caffbf'][Math.floor(t*.7)%4],{emissive:'#444'})}})}
function rainGlass(){let g=W.wrap&&W.wrap.querySelector('.rainglass');if(!g&&W.wrap){g=document.createElement('div');g.className='rainglass';g.innerHTML=Array.from({length:28},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*4).toFixed(2)}s;animation-duration:${(2+Math.random()*3).toFixed(2)}s;--s:${(.6+Math.random()*.9).toFixed(2)}"></i>`).join('');W.wrap.appendChild(g);const b=document.createElement('div');b.className='bolt';W.wrap.appendChild(b)}
  if(g)g.hidden=!(W.weather==='rain'&&W.inHouse&&!vaultLight())}

/* ---------- hành động với đồ mới ---------- */
const _acts4=itemActs;itemActs=function(o){const base=_acts4(o),it=o.userData.item,c=C3[it.k],b=c&&c.b,A=[];const add=(n,e,fn)=>A.push({n,e,fn});const me=LV.me;
  const stand=(act,dz=0)=>{const p=itemAt(it,0,dz);me.x=p.x;me.z=p.z;me.ry=itRot(it)+Math.PI;me.act=act;me.sitOn=null;me.seatY=null;W.target=null;livePublish3D(true)};
  ({screen:()=>{add('Chiếu phim hẹn hò','🎬',()=>openDateRoom('cinema'));add(o.userData.on?'Tắt màn chiếu':'Bật màn chiếu','📽️',()=>toggleOn(o))},
    tread:()=>add('Chạy bộ','🏃',()=>{const p=itemAt(it,0,0);me.x=p.x;me.z=p.z;me.ry=itRot(it)+Math.PI;me.act='run';me.seatY=groundY(p.x,p.z,it.fl||0)+.17;me.sitOn=null;livePublish3D(true);gymReward('Chạy bộ')}),
    weights:()=>add('Nâng tạ','🏋️',()=>{stand('lift',.8);gymReward('Nâng tạ')}),
    arcade:()=>{add('Chơi arcade','🕹️',()=>{S.tab='games';ls.set('tab','games');render()});add('Đập kỷ lục nhanh','⚡',()=>quickTap())},
    claw:()=>add('Gắp thú (10🪙)','🧸',()=>clawGame()),
    petbed:()=>{add('Gọi các bé về phòng','🐾',()=>callPets());add('Vuốt ve các bé','🥰',()=>emoFx('🥰'))},cattree:()=>add('Gọi mèo lên trụ','🐈',()=>{callPets();emoFx('😺')}),
    drums:()=>add('Chơi trống','🥁',()=>openDrums()),onsen:()=>add('Ngâm onsen thư giãn','♨️',()=>{sitOnItem(o,'sit');emoFx('♨️');onceDay('onsen',()=>{addCoins(10);toast('Ngâm onsen thật thư thái ♨️ +10🪙')})}),
    bamboo:()=>add('Nghe gió thổi qua trúc','🎋',()=>{emoFx('🎋');[0,.3,.6].forEach(t=>tone(880+Math.random()*400,.6,'sine',.02,t))}),
    crib:()=>{add('Ru em bé','🎶',()=>{emoFx('🎶');[392,392,440,392,523,494].forEach((f,i)=>tone(f,.45,'sine',.04,i*.45))});add('Ước mơ tương lai','🌈',()=>openFuture())},
    bike2:()=>add('Đạp xe đôi','🚲',()=>{const p=itemAt(it,1,0);me.x=p.x;me.z=p.z;me.act='bike';me.sitOn=null;me.seatY=null;livePublish3D(true);toast('🚲 Lên xe! Dùng joystick để đạp · nút lớn để xuống xe');sfx('jump')}),
    car:()=>{add('Lái ô tô','🚗',()=>enterCar());add('Gara & sơn xe','🎨',()=>openGarage());add('Lái ra thị trấn','🏘️',()=>{gotoZone('town');enterCar()})},
    telescope:()=>add('Ngắm sao','🔭',()=>{if(!W.isNight){toast('☀️ Trời còn sáng — tối quay lại ngắm sao nhé');return}emoFx('🌠');onceDay('star',()=>{addCoins(15);toast('Thấy một ngôi sao băng! Ước điều gì đi 🌠 +15🪙')})}),
    crate:()=>add('Lục thùng đồ cũ','📦',()=>{emoFx('🧐');if(!onceDay('crate_'+it.id,()=>{const n=3+Math.floor(Math.random()*12);addCoins(n);toast(`Tìm thấy ${n}🪙 trong thùng cũ`)}))toast('Thùng này lục hôm nay rồi')}),
    photo:()=>{add('Chọn ảnh từ album','🖼️',()=>pickPhoto(o));if(it.ph)add('Xem ảnh lớn','🔍',()=>viewPhoto(o))},leds:()=>add(o.userData.on?'Tắt dây đèn':'Bật dây đèn','✨',()=>toggleOn(o)),
    grow:()=>{add('Tưới cây hạnh phúc','💧',()=>{if(!onceDay('grow_'+it.id,()=>{updItem(it.id,{w:(it.w||0)+1,t0:it.t0||Date.now()});emoFx('💧');addCoins(3);toast(`Cây hạnh phúc: ${GROW_N[growStage({...it,w:(it.w||0)+1})]} 🌱 +3🪙`)}))toast('Hôm nay bạn tưới rồi — mai tưới tiếp nhé')})},
    crug:()=>add('Chọn hoa văn thảm','🎨',()=>pickDesign('Chọn hoa văn cho thảm',id=>updItem(it.id,{des:id}))),
    bigwin:()=>add('Ngắm trời','🪟',()=>toast(W.isNight?'🌙 Trời đêm đầy sao…':W.weather==='rain'?'🌧️ Mưa rơi lộp độp trên kính':'☀️ Nắng đẹp quá!')),
    curtain:()=>add(o.userData.smart?'Rèm tự động (mở ngày · đóng đêm)':o.userData.on?'Mở rèm':'Kéo rèm','🎀',()=>{if(o.userData.smart){toast('🤖 Rèm tự mở lúc trời sáng và tự đóng khi trời tối');return}toggleOn(o)}),
    robot:()=>add(o.userData.on?'Cho robot về sạc':'Bật robot hút bụi','🤖',()=>{toggleOn(o);toast(o.userData.on?'🤖 Robot bắt đầu dọn phòng':'🤖 Robot về đế sạc')}),
    speaker:()=>{add('Hỏi loa: mấy giờ rồi?','🕰️',()=>say4(`Bây giờ là ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}. Hai bạn đã bên nhau ${countDays()} ngày.`));
      add(ls.get('bgm',false)?'Tắt nhạc nền':'Bật nhạc nền','🎵',()=>{bgmToggle(!ls.get('bgm',false));o.userData.on=ls.get('bgm',false);applyOn(o)});
      add('Thời tiết hôm nay','🌤️',()=>say4(W.weather==='rain'?'Hôm nay trời mưa, nhớ mang ô và giữ ấm nhé.':W.weather==='cloud'?'Hôm nay trời nhiều mây, mát mẻ dễ chịu.':'Hôm nay trời nắng đẹp, ra vườn chơi thôi!'));
      add('Đọc tin nhắn mới nhất','💌',()=>{const n=(S.notes||[]).slice().reverse().find(x=>x.from===partner()&&x.text);say4(n?`${charLabel(partner())} nhắn: ${n.text}`:'Chưa có tin nhắn mới.')})},
    mlight:()=>add('Đèn tự bật khi có người','💡',()=>toast('💡 Đèn cảm biến tự sáng khi có người trong phòng')),wclock:()=>add('Xem giờ','🕰️',()=>toast(`🕰️ ${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}`)),
  }[b]||(()=>{}))();
  ({guestbook:()=>add('Viết lưu bút','📖',()=>openGuest()),popcorn:()=>add('Ăn bỏng ngô','🍿',()=>emoFx('😋')),petbowl:()=>add('Đổ đồ ăn cho thú','🦴',()=>{callPets();emoFx('🐶')}),rock_horse:()=>add('Cưỡi ngựa bập bênh','🐴',()=>emoFx('🤠','happy')),
    bookcase_m:()=>add('Mở thư viện kỷ niệm','📚',()=>openTimeline())}[it.k]||(()=>{}))();
  if(!A.length)return base;return [...A,...base.filter(a=>!/^Ngắm /.test(a.n))]};
function gymReward(n){emoFx('💪');onceDay('gym_'+n,()=>{addCoins(8);toast(`${n} khoẻ người 💪 +8🪙`);window.skillXp&&skillXp('fit',6)})}
function say4(t){toast('🔊 '+t);try{if(sndOn()&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';u.rate=1;speechSynthesis.cancel();speechSynthesis.speak(u)}}catch(e){}}
function clawGame(){if(!spend(10))return;sfx('tap');emote3D(null,'🤞');setTimeout(()=>{if(Math.random()<.3){const k=['dec_bear','dec_bal','dec_gift','dec_cake'].filter(x=>C3[x])[Math.floor(Math.random()*4)]||'dec_bear';setState({inv3:{[k]:((S.state.inv3||{})[k]||0)+1}},{silent:true});sfx('fanfare');toast(`Gắp trúng ${C3[k].e} ${C3[k].n}! (đã vào Kho)`)}else{sfx('err');toast('Trượt rồi… thử lại nhé 🧸')}},900)}
function quickTap(){let n=0,t0=0,done=false;openSheet('Đập kỷ lục nhanh ⚡',`<p class="mu sm" style="margin:0">Bấm nút càng nhiều càng tốt trong 5 giây. Kỷ lục: <b>${ls.get('qtap',0)}</b></p><button class="btn big" id="qtB" style="font-size:28px;padding:28px">BẤM! 0</button>`,()=>{$('#qtB').onclick=()=>{if(done)return;if(!t0){t0=Date.now();setTimeout(()=>{done=true;const best=ls.get('qtap',0);if(n>best)ls.set('qtap',n);$('#qtB').textContent=`${n} lần ${n>best?'· Kỷ lục mới! 🏆':''}`;if(n>=30)onceDay('qtap',()=>{addCoins(10);toast('Tay nhanh quá! +10🪙')})},5000)}n++;tone(500+n*8,.04,'square',.03);$('#qtB').textContent='BẤM! '+n}})}
function openDrums(){LV.me.act='play';livePublish3D(true);const P=[['Trống cái','kick'],['Trống lẫn','snare'],['Chũm chọe','hat'],['Tom cao','tom1'],['Tom thấp','tom2'],['Crash','crash']];
  const hit={kick:()=>chirp(140,45,.35,.12),snare:()=>{noise(.18,1800,'bandpass',.08);tone(190,.08,'triangle',.04)},hat:()=>noise(.06,8000,'highpass',.05),tom1:()=>chirp(260,140,.25,.08),tom2:()=>chirp(160,80,.3,.09),crash:()=>noise(.9,6000,'highpass',.05)};
  openSheet('Bộ trống 🥁',`<div class="drums">${P.map(([n,k])=>`<button data-dk="${k}">${n}</button>`).join('')}</div><p class="mu sm" style="margin:0">Gõ thử nhịp: Cái – Chũm – Lẫn – Chũm…</p>`,b=>b.querySelectorAll('[data-dk]').forEach(x=>x.onpointerdown=()=>{hit[x.dataset.dk]();x.classList.add('on');setTimeout(()=>x.classList.remove('on'),120);bubble3D(LV.me,'🥁',700)}))}
function listSheet(title,key,ph,intro){const L=(S.state.h3||{})[key]||[];openSheet(title,`${intro?`<p class="mu sm" style="margin:0">${intro}</p>`:''}<div class="glist">${L.slice().reverse().map(x=>`<div class="card flat"><b>${esc(S.state.emoji[x.w]||'')} ${esc(charLabel(x.w))}</b> <small class="mu">${new Date(x.t).toLocaleDateString('vi-VN')}</small><p style="margin:4px 0 0">${esc(x.txt)}</p></div>`).join('')||'<p class="mu">Chưa có gì — viết dòng đầu tiên nhé!</p>'}</div>
  <textarea id="glTx" rows="2" maxlength="300" placeholder="${ph}"></textarea><button class="btn" id="glGo">Ghi lại</button>`,()=>{$('#glGo').onclick=()=>{const t=$('#glTx').value.trim();if(!t)return;setState({h3:{[key]:[...L,{w:S.me,t:Date.now(),txt:t}].slice(-80)}},{silent:true});sfx('love');toast('Đã ghi lại 💗');closeSheet();setTimeout(()=>listSheet(title,key,ph,intro),80)}})}
function openGuest(){listSheet('Sổ lưu bút 📖','guest','Viết đôi dòng lưu bút…','Sổ lưu bút chung trong thư viện kỷ niệm.')}
function openFuture(){listSheet('Ước mơ tương lai 🌈','future','Một điều ước cho tương lai của hai đứa…','Phòng em bé là nơi cất giữ những ước mơ về tương lai: ngôi nhà, đám cưới, tên con, chuyến đi…')}

/* ---------- đặt đồ nâng cao: treo tường mọi chỗ, xếp chồng, xoay 15°, chỉnh độ cao, hoàn tác ---------- */
const WALLB=['frame','window','photo','leds','bigwin','curtain','wclock'];
function snapWall(it){const c=C3[it.k];if(!c||!WALLB.includes(c.b))return it;let best=null,bd=1.8;
  W.walls.forEach(w=>{if(w.fl!==(it.fl||0)||w.gate!=null||!w.mesh||w.mesh.userData.rail)return;const dx=w.x2-w.x1,dz=w.z2-w.z1,L2=dx*dx+dz*dz;let t=clamp(((it.x-w.x1)*dx+(it.z-w.z1)*dz)/L2,.03,.97);const px=w.x1+t*dx,pz=w.z1+t*dz,d=Math.hypot(it.x-px,it.z-pz);if(d<bd){bd=d;best={px,pz,w,dx,dz}}});
  if(!best)return it;const {px,pz,dx,dz}=best,L=Math.hypot(dx,dz);let nx=-dz/L,nz=dx/L;if(nx*(it.x-px)+nz*(it.z-pz)<0){nx=-nx;nz=-nz}
  const ang=Math.atan2(nx,nz),rf=((Math.round(ang/(Math.PI/12))%24)+24)%24;return {...it,x:+(px+nx*.16).toFixed(2),z:+(pz+nz*.16).toFixed(2),r:Math.round(rf/6)%4,rf}}
const STACKB=['deco','stand','plant','cactus','tlamp','speaker','crate','grow','claw'];
function stackY(it,selfId){const c=C3[it.k];if(!c||!STACKB.includes(c.b))return 0;let top=0;const bb=new THREE.Box3();
  W.itemObjs.forEach((o,id)=>{if(id===selfId)return;const u=o.userData;if(!u.cat||!['table','roundtable','lowtable','desk','counter','crate','shelf','stand','bench'].includes(u.cat.b)||(u.item.fl||0)!==(it.fl||0))return;
    bb.setFromObject(o);if(it.x>bb.min.x+.05&&it.x<bb.max.x-.05&&it.z>bb.min.z+.05&&it.z<bb.max.z-.05){const h=bb.max.y-groundY(u.item.x,u.item.z,u.item.fl||0);if(h>top)top=h}});return top?+top.toFixed(2):0}
function snap4(){const h=S.state.h3||{};return JSON.stringify({items:h.items||[],cw:h.cw||{},inv:S.state.inv3||{}})}
function pushUndo(){if(!W.edit)return;W.undo=W.undo||[];const s=snap4();if(W.undo[W.undo.length-1]!==s)W.undo.push(s);if(W.undo.length>40)W.undo.shift()}
function undo4(){const s=(W.undo||[]).pop();if(!s){toast('Không còn thao tác để hoàn tác');return}const o=JSON.parse(s),cur=(S.state.h3||{}).cw||{},cw={...o.cw};Object.keys(cur).forEach(k=>{if(!(k in cw))cw[k]=null});
  const inv={...o.inv};Object.keys(S.state.inv3||{}).forEach(k=>{if(!(k in inv))inv[k]=0});W.sel=null;setState({h3:{items:o.items,cw},inv3:inv},{silent:true});syncItems();renderEditBar();toast('↶ Đã hoàn tác');sfx('tap')}
const _upd4=updItem;updItem=function(id,p){pushUndo();_upd4(id,p)};
function saveSel(){if(!W.sel)return;const it=W.sel.userData.item;const s=snapWall({...it,x:W.sel.position.x,z:W.sel.position.z});const y=stackY({...it,x:s.x,z:s.z},it.id);updItem(it.id,{x:s.x,z:s.z,fl:it.fl||0,r:s.r??it.r,rf:s.rf??it.rf,y:y||undefined})}
function placeNew(k){pushUndo();const me=LV.me,id=uid();let it=snapWall({id,k,x:+(me.x+Math.sin(me.ry)*1.6).toFixed(2),z:+(me.z+Math.cos(me.ry)*1.6).toFixed(2),fl:me.fl,r:Math.round(((me.ry+Math.PI)%(2*Math.PI))/(Math.PI/2))%4});
  const y=stackY(it);if(y)it.y=y;if(C3[k].b==='grow')it.t0=Date.now();
  setState({h3:{items:[...(S.state.h3.items||[]),it]},inv3:{[k]:((S.state.inv3||{})[k]||0)-1}},{silent:true});syncItems();const o=W.itemObjs.get(id);if(o)selectItem(o);questProg('decor');if(y)toast('Đã đặt lên mặt bàn/kệ 👌')}
const _editAct4=editAct;editAct=function(k){const it=W.sel&&W.sel.userData.item;if(k==='store'||k==='rot'||k==='here')pushUndo();
  if(k==='rot'&&it&&it.rf!=null){_upd4(it.id,{rf:(it.rf+6)%24});return}_editAct4(k)};
const _layout4=applyLayout;applyLayout=function(){pushUndo();_layout4()};
function renderEditBar4(){const b=$('#editBar');if(!b||!W.edit||b.querySelector('.eb-x'))return;const it=W.sel&&W.sel.userData.item,c=it&&C3[it.k],wallIt=c&&WALLB.includes(c.b);
  const x=document.createElement('div');x.className='eb-x';x.innerHTML=`${it?`<button class="btn ghost sm" data-x="l15">⟲ 15°</button><button class="btn ghost sm" data-x="r15">⟳ 15°</button>${wallIt?'<button class="btn ghost sm" data-x="up">⬆️ Treo cao</button><button class="btn ghost sm" data-x="dn">⬇️ Hạ thấp</button>':''}`:''}
    <button class="btn ghost sm" data-x="undo" ${W.undo&&W.undo.length?'':'disabled'}>↶ Hoàn tác</button><button class="btn ghost sm ${W.wallMode?'on':''}" data-x="wall">🧱 ${W.wallMode?'Đang xây tường…':'Xây/phá tường'}</button><button class="btn ghost sm" data-x="wp">🖌️ Giấy dán</button><button class="btn ghost sm" data-x="des">🎨 Hoa văn</button>`;
  b.prepend(x);x.querySelectorAll('[data-x]').forEach(y=>y.onclick=()=>{const k=y.dataset.x,it=W.sel&&W.sel.userData.item;
    if(k==='l15'||k==='r15'){const rf=it.rf!=null?it.rf:(it.r||0)*6;updItem(it.id,{rf:((rf+(k==='r15'?-1:1))%24+24)%24})}
    if(k==='up'||k==='dn')updItem(it.id,{wh:+clamp((it.wh||0)+(k==='up'?.2:-.2),-1.2,1.2).toFixed(2)});
    if(k==='undo')undo4();if(k==='wall'){W.wallMode=!W.wallMode;W.wallA=null;wallMarker(null);renderEditBar();if(W.wallMode)toast('🧱 Chạm điểm đầu rồi điểm cuối để xây tường (20🪙). Chạm vào tường tự xây để phá.')}
    if(k==='wp')openWallpaper();if(k==='des')pickDesign('Hoa văn của hai bạn',id=>openDesigner(id))})}
const _reb4=renderEditBar;renderEditBar=function(){_reb4();renderEditBar4()};
const _tog4=toggleEdit;toggleEdit=function(){_tog4();if(!W.edit){W.wallMode=false;W.wallA=null;wallMarker(null);W.undo=[]}};
/* tự xây / phá tường */
function wallMarker(p){if(!W.wallMk){W.wallMk=new THREE.Mesh(cyl(.12,.12,2.6,10),new THREE.MeshBasicMaterial({color:'#ff5f86',transparent:true,opacity:.7}));W.scene.add(W.wallMk)}W.wallMk.visible=!!p;if(p)W.wallMk.position.set(p.x,p.y+1.3,p.z)}
const _tap4=tap3D;tap3D=function(e){if(!(W.edit&&W.wallMode))return _tap4(e);const me=LV.me,y=groundY(me.x,me.z,me.fl),p=floorPoint(e,y);if(!p)return;const sx=Math.round(p.x*4)/4,sz=Math.round(p.z*4)/4;
  if(!W.wallA){const cw=(S.state.h3||{}).cw||{};const hit=W.walls.find(w=>w.cw&&w.fl===me.fl&&(()=>{const dx=w.x2-w.x1,dz=w.z2-w.z1,L2=dx*dx+dz*dz,t=clamp(((p.x-w.x1)*dx+(p.z-w.z1)*dz)/L2,0,1);return Math.hypot(p.x-(w.x1+t*dx),p.z-(w.z1+t*dz))<.35})());
    if(hit){openSheet('Phá tường 🔨',`<p style="margin:0">Phá bức tường tự xây này? (hoàn lại 10🪙)</p><button class="btn" id="cwDel">🔨 Phá tường</button>`,()=>{$('#cwDel').onclick=()=>{pushUndo();setState({h3:{cw:{[hit.cw]:null}}},{silent:true});addCoins(10);buildCustomWalls();applyWallpaper();closeSheet();sfx('pop');toast('Đã phá tường')}});return}
    W.wallA={x:sx,z:sz,y};wallMarker(W.wallA);return}
  let bx=sx,bz=sz;const a=W.wallA;const ang=Math.atan2(bz-a.z,bx-a.x);if(Math.abs(Math.sin(ang))<.18)bz=a.z;else if(Math.abs(Math.cos(ang))<.18)bx=a.x;const L=Math.hypot(bx-a.x,bz-a.z);
  W.wallA=null;wallMarker(null);if(L<.6){toast('Tường ngắn quá — chạm điểm cuối xa hơn');return}if(L>12){toast('Tường dài tối đa 12m');return}if(!spend(20))return;pushUndo();
  setState({h3:{cw:{[uid()]:{x1:a.x,z1:a.z,x2:bx,z2:bz,fl:me.fl,c:'#fde8ef'}}}},{silent:true});buildCustomWalls();applyWallpaper();sfx('coin');toast('🧱 Đã xây tường mới — dùng 🖌️ Giấy dán để trang trí')};
/* menu "Thêm": giấy dán tường, hoa văn, âm thanh nền */
const _hud4=hud;hud=function(k,e){if(k==='wp')return openWallpaper();if(k==='des')return pickDesign('Hoa văn của hai bạn',id=>openDesigner(id));
  if(k==='amb'){const on=!ls.get('amb',true);ls.set('amb',on);toast(on?'🎧 Đã bật âm thanh nền theo phòng':'🎧 Đã tắt âm thanh nền theo phòng');return}
  if(k==='more'){_hud4(k,e);const g=document.querySelector('.sheet .ixg');if(g){[['wp','🖌️','Giấy dán tường'],['des','🎨','Thiết kế hoa văn'],['amb','🎧',ls.get('amb',true)?'Tắt âm thanh phòng':'Bật âm thanh phòng']].forEach(([a,em,n])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;bt.onclick=()=>{closeSheet();setTimeout(()=>hud(a),60)};g.appendChild(bt)})}return}
  _hud4(k,e)};
/* xe đạp: gắn chiếc xe dưới nhân vật khi đang đạp (cả người ấy) */
function bikeFor(o,on){if(!o)return;if(on&&!o.userData.bike){const b=BUILD.bike2('#e63946');b.position.y=-.05;b.rotation.y=0;o.add(b);o.userData.bike=b}if(!on&&o.userData.bike){o.remove(o.userData.bike);o.userData.bike=null}if(on)o.userData.bike.children.slice(0,2).forEach(w=>w.rotation.x=W.t*8)}
W.ticks=W.ticks||[];W.ticks.push(()=>{if(!LV.me)return;bikeFor(W.meObj,LV.me.act==='bike');bikeFor(W.ptObj,LV.pt&&LV.pt.act==='bike');
  if(LV.me.act==='bike'&&LV.pt&&LV.pt.act==='bike'&&LV.ptPrev&&Math.hypot(LV.me.x-LV.pt.x,LV.me.z-LV.pt.z)<2.5&&W.t-(W.bkT||0)>6){W.bkT=W.t;bubble3D(LV.me,'💞',1500);onceDay('bike2',()=>{addCoins(20);toast('Đạp xe đôi cùng nhau 🚲💞 +20🪙')})}});
