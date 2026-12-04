/* ================= 4.6: 🧍 Nhân vật & 🎥 camera =================
   - Hoạt cảnh: thở, chớp mắt, nhìn theo người ấy; nghiêng người khi rẽ; bước bậc thang; tóc/váy/áo choàng bay theo gió;
     biểu cảm theo tâm trạng; ngáp khi khuya, vươn vai buổi sáng; dấu chân trên cát/tuyết; nhép miệng khi nói/ghi âm; nhún theo nhạc.
   - Cử chỉ đôi: ôm khớp tay, 10 điệu nhảy đôi đồng bộ có nhạc, tạo dáng chụp ảnh đôi, tựa vai, xoa đầu, cõng/bế có dáng thật,
     ngủ cùng có nhạc ru, trò “đoán xem ai”, tư thế ngồi/nằm/tựa ở mọi nơi, thú cưng nhảy lên lòng.
   - Ngoại hình & trang bị: mắt, mày, má, mũi, miệng, tàn nhang; phụ kiện sau lưng; hào quang cấp cao; mũ/giáp/khiên + nhẫn/dây chuyền
     có chỉ số và hiện trên người; bộ chiến binh đôi; skin vũ khí giữ nguyên chỉ số.
   - Camera: làm mờ/né vật cản, bay ngắm cảnh, góc điện ảnh khi ôm/hôn/nhảy, nhớ zoom từng khu, nút căn sau lưng,
     góc nhìn thứ nhất mượt, xoá phông khi chụp, hiệu ứng tốc độ xe/rồng, quay video kèm nhạc, ẩn giao diện. */
const C46={mus:false,bpm:100,voice:false,fp:[],fpI:0,fpD:{},lap:{},occAll:null,occ:[],occT:0,occAllT:0,fade:new Map(),cin:null,cinKey:'',fly:null,zoom:ls.get('zoom46',{}),zk:'',zkT:0,dance:null,lul:null,aura:new Map()};
const c46=(k,d=true)=>ls.get('c46_'+k,d);
const nA46=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const sT46=()=>Date.now()/1000;
function st46(ch){return ch===W.meObj?LV.me:ch===W.ptObj?LV.pt:null}
function w46(ch){return ch===W.meObj?S.me:ch===W.ptObj?partner():null}
function ptHere46(){return !!(LV.pt&&LV.ptPrev&&ptOn(LV.ptPrev)&&W.ptObj)}
function hr46(){return typeof gxHour==='function'?gxHour():new Date().getHours()+new Date().getMinutes()/60}
function dark46(c,k=.72){try{return new THREE.Color(c).multiplyScalar(k).getHex()}catch(e){return 0x444444}}

/* ---------- dữ liệu ngoại hình ---------- */
const EYE46=[['','👀 Mặc định'],['smile','😊 Cười híp'],['big','🥺 To long lanh'],['cat','😼 Mắt mèo'],['sleepy','😪 Lim dim'],['star','🤩 Ngôi sao'],['lash','👁️ Mi cong'],['wink','😉 Nháy mắt']];
const BROW46=[['','🚫 Không'],['thin','Mảnh'],['thick','Đậm'],['soft','Cong hiền'],['angry','Cá tính']];
const BLUSH46=[['','🌸 Hồng nhạt'],['none','🚫 Không'],['peach','🍑 Màu đào'],['red','❤️ Đỏ hồng'],['heart','💗 Hình tim']];
const NOSE46=[['','🚫 Không'],['dot','• Chấm nhỏ'],['button','🔘 Nút tròn'],['cute','🌷 Hồng xinh']];
const MOUTH46=[['','⭕ Mặc định'],['smile','🙂 Cười'],['grin','😁 Cười tươi'],['cat','😺 Miệng mèo'],['open','😮 Ngạc nhiên'],['tongue','😛 Lè lưỡi'],['pout','😗 Chu môi']];
const BP46=[['','🚫 Không',0],['bag','🎒 Balo',0],['teddy','🧸 Gấu bông',60],['bouquet','💐 Bó hoa',80],['guitar','🎸 Đàn ghi-ta',120],['sword','⚔️ Kiếm sau lưng',120],['cape','🦸 Áo choàng',150],['wing','🪽 Cánh thiên thần',220],['devil','😈 Cánh ác ma',220],['jet','🚀 Balo phản lực',300]];
(function(){const _o=outfitOf;outfitOf=function(w){const r=_o(w),o=((S.state&&S.state.outfit)||{})[w]||{};['ey','br','bl','ns','mo','bp'].forEach(k=>{if(o[k])r[k]=String(o[k]).slice(0,12)});if(o.fr)r.fr=1;if(hexOk(o.bpc))r.bpc=o.bpc;return r}})();

/* ---------- giáp, khiên, trang sức (có chỉ số) ---------- */
const GSL46={h:['⛑️','Mũ'],a:['🦺','Giáp'],s:['🛡️','Khiên'],r:['💍','Nhẫn'],n:['📿','Dây chuyền']};
const GEAR46=[
 {id:'h_iron',sl:'h',e:'⛑️',n:'Mũ sắt',r:'c',df:4,hp:10,p:500,col:'#9aa5b1'},
 {id:'h_knight',sl:'h',e:'🪖',n:'Mũ hiệp sĩ',r:'r',df:7,hp:20,p:1400,col:'#c0c7d0'},
 {id:'h_dragon',sl:'h',e:'🐲',n:'Mũ rồng',r:'e',df:10,hp:40,p:15,cur:'gem',col:'#2a9d8f'},
 {id:'h_love',sl:'h',e:'💞',n:'Mũ Hiệp Sĩ Tình Yêu',r:'l',df:9,hp:30,p:25,cur:'gem',col:'#ff6b9a',set:'love'},
 {id:'a_leather',sl:'a',e:'🦺',n:'Giáp da',r:'c',df:6,hp:15,p:700,col:'#8d5a3b'},
 {id:'a_chain',sl:'a',e:'⛓️',n:'Giáp xích',r:'r',df:10,hp:30,p:1800,col:'#adb5bd'},
 {id:'a_gold',sl:'a',e:'🥇',n:'Giáp vàng',r:'e',df:14,hp:50,p:20,cur:'gem',col:'#f4c430'},
 {id:'a_love',sl:'a',e:'💗',n:'Giáp Hiệp Sĩ Tình Yêu',r:'l',df:13,hp:45,p:30,cur:'gem',col:'#ff6b9a',set:'love'},
 {id:'s_wood',sl:'s',e:'🪵',n:'Khiên gỗ',r:'c',df:5,p:450,col:'#a0522d'},
 {id:'s_iron',sl:'s',e:'🛡️',n:'Khiên sắt',r:'r',df:9,hp:10,p:1500,col:'#8d99ae'},
 {id:'s_heart',sl:'s',e:'❤️',n:'Khiên Trái Tim',r:'l',df:12,hp:20,p:25,cur:'gem',col:'#ff4d6d',set:'love'},
 {id:'r_ruby',sl:'r',e:'💍',n:'Nhẫn hồng ngọc',r:'r',cr:6,p:1200,col:'#e63946'},
 {id:'r_sapph',sl:'r',e:'💍',n:'Nhẫn lam ngọc',r:'r',as:8,p:1200,col:'#3a86ff'},
 {id:'r_couple',sl:'r',e:'💞',n:'Nhẫn đôi',r:'e',cr:4,as:4,hp:20,p:12,cur:'gem',col:'#ffd166',set:'love'},
 {id:'n_jade',sl:'n',e:'📿',n:'Dây chuyền ngọc bích',r:'r',hp:40,p:1300,col:'#2a9d8f'},
 {id:'n_wind',sl:'n',e:'🪶',n:'Dây chuyền gió',r:'r',ms:12,p:1600,col:'#90e0ef'},
 {id:'n_heart',sl:'n',e:'💝',n:'Dây chuyền trái tim',r:'e',ms:8,hp:15,cr:3,p:14,cur:'gem',col:'#ff6b9a'}];
function gDef46(id){return GEAR46.find(x=>x.id===id)}
function gear46(w){const g=((S.state&&S.state.gear46)||{})[w]||{},own=g.own||{},eq={};Object.keys(GSL46).forEach(k=>{const id=g[k];if(id&&own[id]&&gDef46(id))eq[k]=id});return {own,eq}}
function gStat46(w){const s={df:0,hp:0,cr:0,as:0,ms:0,love:0};Object.values(gear46(w).eq).forEach(id=>{const G=gDef46(id);['df','hp','cr','as','ms'].forEach(k=>s[k]+=G[k]||0);if(G.set==='love')s.love++});return s}
function setTier46(){if(!S.state||!LV.me||!ptHere46())return 0;if(Math.hypot(LV.me.x-LV.pt.x,LV.me.z-LV.pt.z)>8)return 0;const m=Math.min(gStat46(S.me).love,gStat46(partner()).love);return m>=4?2:m>=2?1:0}
function gTxt46(G){return [G.df&&`🛡️ -${G.df}% sát thương`,G.hp&&`❤️ +${G.hp} máu`,G.cr&&`🎯 +${G.cr}% chí mạng`,G.as&&`⚡ +${G.as}% tốc đánh`,G.ms&&`👟 +${G.ms}% tốc chạy`].filter(Boolean).join(' · ')}
(function(){const _m=plMax;plMax=function(){return _m()+(S.me?gStat46(S.me).hp:0)}})();
(function(){const _h=plHurt;plHurt=function(d,src){try{const s=gStat46(S.me),t=setTier46();d=Math.max(1,d*(1-Math.min(.5,s.df/100+(t===2?.1:t?.05:0))))}catch(e){}return _h(d,src)}})();
(function(){const _s=armStat;armStat=function(id,w){const r=_s(id,w);try{w=w||S.me;const g=gStat46(w),t=w===S.me?setTier46():0;r.c=Math.min(80,r.c+g.cr);r.s*=1+g.as/100;r.d*=1+(t===2?.15:t?.08:0)}catch(e){}return r}})();
/* skin vũ khí: đổi hình, giữ chỉ số */
const WSK46={m:['🗡️','⚔️','🔪','🪓','🏏','🪃','🔱','🦯','🎋','🌂','🥖','🍭','🌹','🪥'],r:['🏹','🔫','🪄','🎯','💘','🌟','🫧','🎆','🪀']};
function skin46(id,w){const s=((((S.state&&S.state.wskin)||{})[w||S.me])||{})[id];return s||armDef(id).e}
wpVis=function(){const me=W.meObj;if(!me||!S.me)return;const rig=rigOf(me),id=armsOf(S.me).eq,e=skin46(id,S.me),key=id+e+(rig?rig.arms[1].uuid:'');if(CB.sprKey===key&&CB.spr&&CB.spr.parent)return;
  if(CB.spr&&CB.spr.parent)CB.spr.parent.remove(CB.spr);CB.spr=null;CB.sprKey=key;CB.rig=rig;if(!rig||(id==='stick'&&!mobNear(14)))return;const s=emojiSprite(e,.55);s.position.set(0,-.4,.12);rig.arms[1].add(s);CB.spr=s};
ptWpVis=function(){const o=W.ptObj,pt=LV.pt;if(!o||!pt)return;const rig=rigOf(o),id=pt.wp||'',e=id?skin46(id,partner()):'',key=id+e+(rig?rig.arms[1].uuid:'');if(CB.ptKey===key&&(!id||(CB.ptSpr&&CB.ptSpr.parent)))return;
  if(CB.ptSpr&&CB.ptSpr.parent)CB.ptSpr.parent.remove(CB.ptSpr);CB.ptSpr=null;CB.ptKey=key;CB.ptRig=rig;if(!rig||!id)return;const s=emojiSprite(e,.55);s.position.set(0,-.4,.12);rig.arms[1].add(s);CB.ptSpr=s};
(function(){const _h=armHud;armHud=function(){_h();const b=W.wrap&&W.wrap.querySelector('#atkBtn b');if(b&&S.me){const e=skin46(armsOf(S.me).eq,S.me);if(b.textContent!==e)b.textContent=e}}})();
(function(){const _c=charKey;charKey=function(w){return _c(w)+'|'+JSON.stringify(gear46(w).eq)}})();

/* ---------- dựng thêm chi tiết lên nhân vật ---------- */
(function(){const _m=makeChar;makeChar=function(w,o){o=o||outfitOf(w);const root=_m(w,o);try{decor46(root,w,o)}catch(e){console.warn('decor46',e)}return root}})();
function decor46(root,w,o){const r=root.userData.rig;if(!r||!r.head)return;const H=r.head,B=r.body,F={eyes:[],hl:[],mouth:null,blush:[],hair:[],twin:[],alt:[],brows:[]};r.f46=F;
  const G={eye:sph(.045,10,8),hl:sph(.014,6,6),mo:tor(.035,.01),bl:G3.geos.get('bl'),long:rbox(.6,.6,.2,.1),pony:cap(.08,.25),twin:sph(.12)};
  H.children.slice().forEach(c=>{if(!c.isMesh)return;const p=c.position,g=c.geometry;
    if(g===G.eye)F.eyes.push(c);else if(g===G.hl)F.hl.push(c);else if(g===G.mo)F.mouth=c;else if(G.bl&&g===G.bl)F.blush.push(c);
    else if(g===G.long||g===G.pony){const h=g===G.long?.3:.27,pv=new THREE.Group();pv.position.set(p.x,p.y+h,p.z);H.add(pv);c.position.set(0,-h,0);pv.add(c);F.hair.push(pv)}
    else if(g===G.twin&&Math.abs(p.x)>.3){const pv=new THREE.Group();pv.position.set(p.x,p.y+.12,p.z);H.add(pv);c.position.set(0,-.12,0);pv.add(c);F.twin.push(pv)}});
  B.children.forEach(c=>{if(c.isMesh&&(c.geometry===cone(.34,.46,18)||c.geometry===cyl(.17,.27,.62,16)))F.skirt=c});
  const animal=!F.eyes.length,eyeM=M('#2b1a30'),arc=geo('arc46',()=>new THREE.TorusGeometry(.04,.012,6,14,Math.PI));
  if(!animal){
    const ey=o.ey||'';
    if(ey==='big'){F.eyes.forEach(e=>{e.scale.multiplyScalar(1.3);mesh(sph(.009,6,6),'#ffffff',e.position.x-.014,e.position.y-.022,e.position.z+.035,H)});F.hl.forEach(h=>{h.scale.setScalar(1.5);h.position.y+=.012})}
    if(ey==='cat')F.eyes.forEach(e=>e.scale.set(.75,1.55,.6));
    if(ey==='sleepy'){F.eyes.forEach(e=>e.scale.set(1.1,.42,.6));F.hl.forEach(h=>h.visible=false)}
    if(ey==='lash')F.eyes.forEach(e=>{const s=Math.sign(e.position.x);for(let j=0;j<3;j++){const l=mesh(rbox(.008,.035,.008,.003),eyeM,e.position.x+s*(.026+j*.012),e.position.y+.05-j*.01,e.position.z+.004,H);l.rotation.z=-s*(.5+j*.35)}});
    if(ey==='smile'||ey==='wink'||ey==='star')F.eyes.forEach((e,i)=>{if(ey==='wink'&&i===1)return;e.visible=false;if(F.hl[i])F.hl[i].visible=false;e.userData.off=1;
      let a;if(ey==='star'){a=emojiSprite('⭐',.12);a.position.set(e.position.x,e.position.y,e.position.z+.04);H.add(a)}else a=mesh(arc,eyeM,e.position.x,e.position.y-.018,e.position.z+.012,H);F.alt.push(a)});
    const br=o.br||'';if(br){const hc=o.hc||(w==='A'?HAIRC[0]:HAIRC[1]);F.eyes.forEach(e=>{const s=Math.sign(e.position.x),th=br==='thick'?.024:br==='thin'?.01:.016;const b=mesh(rbox(.095,th,.016,th/2),hc,e.position.x,e.position.y+.088,e.position.z+.004,H);b.rotation.z=br==='angry'?s*.38:br==='soft'?-s*.2:s*.05;b.userData.r0=b.rotation.z;F.brows.push(b)})}
    const bl=o.bl||'';F.blush.forEach(b=>{if(bl==='none'||bl==='heart')b.visible=false;if(bl==='peach')b.material.color.set('#ffb38a');if(bl==='red'){b.material.color.set('#ff5c7a');b.material.opacity=.7}b.userData.op0=b.material.opacity});
    if(bl==='heart')F.blush.forEach(b=>{const s=emojiSprite('💗',.085);s.position.set(b.position.x,b.position.y,b.position.z+.03);H.add(s)});
    if(o.fr)F.blush.forEach(b=>{for(let j=0;j<3;j++)mesh(sph(.007,5,4),'#b5651d',b.position.x+(j-1)*.025,b.position.y+.03+(j%2)*.012,b.position.z+.03,H)});
    const ns=o.ns||'',skin=o.sk||(w==='A'?SKINS[1]:SKINS[0]);if(ns==='dot')mesh(sph(.014,8,6),'#c98d7a',0,-.045,.33,H);if(ns==='button')mesh(sph(.028,10,8),skin,0,-.05,.32,H);if(ns==='cute')mesh(sph(.022,10,8),'#ff9fb0',0,-.05,.326,H);
    /* miệng: gom vào một nhóm để nhép miệng & đổi biểu cảm */
    const mg=new THREE.Group();mg.position.set(0,-.1,.31);H.add(mg);F.mg=mg;const user=[];const mo=o.mo||'';
    if(F.mouth){F.mouth.position.set(0,0,0);mg.add(F.mouth);if(mo)F.mouth.visible=false;else user.push(F.mouth)}
    const smileG=geo('sm46',()=>new THREE.TorusGeometry(.045,.011,6,14,Math.PI));
    const add=(g,c,x,y,z,rz,sx,sy,sz)=>{const m=mesh(g,c,x,y,z,mg);if(rz)m.rotation.z=rz;if(sx)m.scale.set(sx,sy,sz);m.castShadow=false;return m};
    if(mo==='smile')user.push(add(smileG,'#7a3b3b',0,.012,0,Math.PI));
    if(mo==='grin'){user.push(add(geo('grin46',()=>new THREE.CircleGeometry(.05,16,Math.PI,Math.PI)),'#6b1f2e',0,.01,.004));user.push(add(geo('teeth46',()=>new THREE.PlaneGeometry(.08,.016)),'#ffffff',0,.002,.006))}
    if(mo==='cat')[-1,1].forEach(s=>user.push(add(geo('cat46',()=>new THREE.TorusGeometry(.022,.008,5,10,Math.PI)),'#7a3b3b',s*.021,.005,0,Math.PI)));
    if(mo==='open')user.push(add(sph(.03,10,8),'#5a1f2b',0,0,0,0,1,1.15,.35));
    if(mo==='tongue'){user.push(add(smileG,'#7a3b3b',0,.012,0,Math.PI));user.push(add(sph(.022,8,6),'#ff6f91',0,-.032,.004,0,1,.8,.4))}
    if(mo==='pout')user.push(add(sph(.022,8,6),'#e5657f',0,0,.004,0,1,.85,.6));
    F.user=user;F.mSmile=add(smileG,'#7a3b3b',0,.012,0,Math.PI);F.mSmile.visible=false;F.mSad=add(smileG,'#7a3b3b',0,-.02,0,0,.8,.8,.8);F.mSad.visible=false;
    F.eyes.forEach(e=>e.userData.s0=e.scale.clone())}
  back46(B,o,r);gearVis46(r,w);
}
/* phụ kiện sau lưng */
function back46(B,o,r){const k=o.bp||'';if(!k)return;const g=new THREE.Group();g.position.set(0,.3,-.2);B.add(g);r.bp46=g;g.userData.k=k;const c=o.bpc||'#e76f51';
  if(k==='bag'){mesh(rbox(.34,.38,.16,.06),c,0,0,-.08,g);mesh(rbox(.26,.14,.06,.03),dark46(c),0,-.08,-.17,g);[-1,1].forEach(s=>mesh(rbox(.05,.05,.34,.02),dark46(c,.6),s*.1,.19,.11,g))}
  else if(k==='wing'||k==='devil'){const col=k==='wing'?'#ffffff':'#5b1a2e';g.userData.wings=[-1,1].map(s=>{const p=new THREE.Group();p.position.set(s*.08,.06,-.06);g.add(p);const m=mesh(sph(.22,12,8),col,s*.21,.1,-.04,p);m.scale.set(.66,1.3,.12);m.rotation.z=-s*.55;const m2=mesh(sph(.16,10,6),col,s*.16,-.13,-.05,p);m2.scale.set(.6,1.05,.1);m2.rotation.z=-s*1.05;
      if(k==='devil'){const t=mesh(cone(.045,.16,6),'#2b0a14',s*.33,.3,-.04,p);t.rotation.z=-s*.6}return p})}
  else if(k==='cape'){const pv=new THREE.Group();pv.position.set(0,.16,-.03);g.add(pv);mesh(rbox(.46,.66,.03,.015),o.bpc||'#c1121f',0,-.33,0,pv);g.userData.cape=pv}
  else if(k==='jet'){[-1,1].forEach(s=>{mesh(cyl(.075,.075,.34,12),'#adb5bd',s*.09,0,-.1,g);const f=new THREE.Mesh(cone(.06,.2,8),new THREE.MeshBasicMaterial({color:'#ff9f1c',transparent:true,opacity:.85}));f.rotation.x=Math.PI;f.position.set(s*.09,-.28,-.1);g.add(f);(g.userData.fl=g.userData.fl||[]).push(f)})}
  else{const E={teddy:['🧸',.42,0],bouquet:['💐',.4,0],guitar:['🎸',.58,.7],sword:['🗡️',.58,2.35]}[k];if(E){const s=emojiSprite(E[0],E[1]);s.material.rotation=E[2];s.position.set(0,0,-.16);g.add(s)}}}
/* giáp, khiên, trang sức hiện trên người */
function gearVis46(r,w){if(!w||!S.state)return;const eq=gear46(w).eq,arm=[];r.g46=arm;r.j46=[];
  const H=eq.h&&gDef46(eq.h);if(H){const g=new THREE.Group();r.head.add(g);arm.push(g);mesh(geo('helm46',()=>new THREE.SphereGeometry(.375,20,12,0,Math.PI*2,0,Math.PI*.5)),H.col,0,.05,0,g);mesh(rbox(.58,.06,.07,.03),dark46(H.col),0,.12,.3,g);
    if(H.id==='h_iron')mesh(sph(.05),dark46(H.col),0,.43,0,g);if(H.id==='h_knight'){const c=mesh(rbox(.05,.2,.32,.03),'#c1121f',0,.47,-.02,g);c.rotation.x=-.2}
    if(H.id==='h_dragon')[-1,1].forEach(s=>{const h=mesh(cone(.05,.2,8),'#f4d35e',s*.19,.38,0,g);h.rotation.z=-s*.45});if(H.id==='h_love'){const s=emojiSprite('💗',.2);s.position.y=.5;g.add(s)}}
  const A=eq.a&&gDef46(eq.a);if(A){const g=new THREE.Group();r.body.add(g);arm.push(g);mesh(cap(.226,.17),A.col,0,.27,0,g);r.arms.forEach(a=>{const p=mesh(sph(.095,10,8),dark46(A.col,.85),0,.01,0,a);p.scale.set(1.15,.72,1.15);arm.push(p)});
    if(A.id==='a_love'||A.id==='a_gold'){const s=emojiSprite(A.id==='a_love'?'💗':'⭐',.15);s.position.set(0,.3,.25);g.add(s)}}
  const Sd=eq.s&&gDef46(eq.s);if(Sd){const g=new THREE.Group();g.position.set(-.1,-.2,.05);r.arms[0].add(g);arm.push(g);const d=mesh(cyl(.2,.2,.04,18),Sd.col,0,0,0,g);d.rotation.z=Math.PI/2;const rim=mesh(tor(.2,.02),dark46(Sd.col,.6),0,0,0,g);rim.rotation.y=Math.PI/2;
    if(Sd.id==='s_heart'){const s=emojiSprite('❤️',.18);s.position.set(-.05,0,0);g.add(s)}}
  const R=eq.r&&gDef46(eq.r);if(R&&r.arms[1].userData.hand){const h=r.arms[1].userData.hand,m=mesh(tor(.05,.012),'#ffd166',0,.03,0,h);m.rotation.x=Math.PI/2;mesh(sph(.02,8,6),R.col,0,.03,.05,h);r.j46.push(m)}
  const Nk=eq.n&&gDef46(eq.n);if(Nk){const m=mesh(tor(.185,.011),'#ffd166',0,.47,.01,r.body);m.rotation.x=Math.PI/2-.3;const pd=mesh(sph(.035,10,8),Nk.col,0,.39,.215,r.body);r.j46.push(m,pd)}}

/* ---------- hoạt cảnh mới ---------- */
function P46(r,ch,p,s){/* đặt dáng; s=-1 lật trái↔phải cho người thứ hai */const sw=s<0;const ax=p.ax||[0,0],az=p.az||[0,0],l=p.l||[0,0],lz=p.lz||[0,0];
  r.arms[0].rotation.x=sw?ax[1]:ax[0];r.arms[1].rotation.x=sw?ax[0]:ax[1];r.arms[0].rotation.z=sw?-az[1]:az[0];r.arms[1].rotation.z=sw?-az[0]:az[1];
  r.legs[0].rotation.x=sw?l[1]:l[0];r.legs[1].rotation.x=sw?l[0]:l[1];r.legs[0].rotation.z=sw?-lz[1]:lz[0];r.legs[1].rotation.z=sw?-lz[0]:lz[1];
  const k=sw?-1:1;r.body.rotation.x=p.bx||0;r.body.rotation.z=(p.bz||0)*k;r.body.rotation.y=(p.byr||0)*k;r.head.rotation.x=p.hx||0;r.head.rotation.y=(p.hy||0)*k;r.head.rotation.z=(p.hz||0)*k;
  const inn=ch.userData.inner;if(inn){if(p.by!=null)inn.position.y=p.by;if(p.rx!=null)inn.rotation.x=p.rx;if(p.iz!=null)inn.position.z=p.iz;if(p.ix!=null)inn.position.x=p.ix*k}}
const role46=ch=>{const w=w46(ch);return w?(w==='A'?1:-1):1};
const A46={
  sitg46:(r,t,ch)=>P46(r,ch,{l:[-1.5,-1.5],ax:[.45,.45],az:[.25,-.25],by:-.36,bx:-.05}),
  knee46:(r,t,ch)=>P46(r,ch,{l:[-2.4,-2.4],ax:[-1.25,-1.25],az:[-.35,.35],bx:.32,by:-.36,hx:.15}),
  lie46:(r,t,ch)=>P46(r,ch,{l:[0,.25],ax:[-2.95,-2.95],az:[.55,-.55],rx:-Math.PI/2,by:.08,hz:Math.sin(t*.6)*.06}),
  wall46:(r,t,ch)=>P46(r,ch,{l:[0,.3],lz:[0,.18],ax:[-1.15,-1.15],az:[-.75,.75],bx:-.12,hz:.08}),
  think46:(r,t,ch)=>P46(r,ch,{ax:[-.9,-2.35],az:[-.6,.45],hx:.12,hz:.18+Math.sin(t*.8)*.05}),
  cross46:(r,t,ch)=>P46(r,ch,{ax:[-1.2,-1.2],az:[-.8,.8],hz:Math.sin(t*.7)*.06,bx:-.04}),
  blind46:(r,t,ch)=>P46(r,ch,{ax:[-2.45,-2.45],az:[-.5,.5],bx:.1,iz:.05}),
  leansh46:(r,t,ch)=>P46(r,ch,{ax:[-.25,-.2],hz:-.42,bz:-.1,ix:.1,by:-.02}),
  leaned46:(r,t,ch)=>P46(r,ch,{ax:[-.15,-.15],hz:.22}),
  pat46:(r,t,ch)=>P46(r,ch,{ax:[-.2,-2.35],az:[0,.35+Math.sin(t*9)*.18],bx:.08}),
  patted46:(r,t,ch)=>P46(r,ch,{ax:[-.5,-.5],az:[-.3,.3],hx:.18+Math.sin(t*9)*.04,bx:.05}),
  heart46:(r,t,ch)=>P46(r,ch,{ax:[-2.95,-2.95],az:[-.48,.48],by:Math.abs(Math.sin(t*3))*.03,hz:Math.sin(t*2)*.08}),
  hhalfL46:(r,t,ch)=>P46(r,ch,{ax:[-2.75,-.1],az:[.55,0],hz:-.12,bz:-.06}),
  hhalfR46:(r,t,ch)=>P46(r,ch,{ax:[-.1,-2.75],az:[0,-.55],hz:.12,bz:.06}),
  backhug46:(r,t,ch)=>P46(r,ch,{ax:[-1.45,-1.45],az:[-.6,.6],hz:.22,iz:.12,bx:.1}),
  shy46:(r,t,ch)=>P46(r,ch,{ax:[-.7,-.7],az:[-.45,.45],hz:.2,hx:.1}),
  selfie46:(r,t,ch)=>P46(r,ch,{ax:[-.2,-2.3],az:[0,-.5],hz:-.1}),
  peace46:(r,t,ch)=>P46(r,ch,{ax:[-.1,-2.6],az:[0,.6],hz:.12,by:Math.abs(Math.sin(t*3))*.02}),
  happy46:(r,t,ch)=>P46(r,ch,{ax:[-.3,-.3],az:[.4,-.4],by:Math.abs(Math.sin(t*5))*.05}),
  yawnS46:(r,t,ch)=>P46(r,ch,{}),
};
const FACE46={knee46:'sad',lie46:'happy',blind46:'happy',leansh46:'closed',leaned46:'happy',pat46:'happy',patted46:'closed',heart46:'happy',hhalfL46:'happy',hhalfR46:'happy',backhug46:'closed',shy46:'closed',selfie46:'happy',peace46:'happy',happy46:'closed',
  hug:'closed',kiss:'closed',happy:'happy',dance:'happy',sad:'sad',sleep:'closed',slow:'closed',wave:'happy',think46:'o'};
/* 10 điệu nhảy đôi — nhịp theo đồng hồ chung nên hai máy nhảy khớp nhau */
const DANCE46=[['waltz','🎻','Valse lãng mạn',90],['tango','🌹','Tango nồng nàn',112],['cha','💃','Cha-cha-cha',118],['disco','🪩','Disco 70s',118],['robot','🤖','Nhảy robot',100],
  ['kpop','🎤','K-pop sôi động',124],['salsa','🌶️','Salsa',132],['swing','🎷','Swing nhún nhảy',136],['twist','🌀','Twist xoay hông',128],['heart','💞','Vũ điệu trái tim',96]];
const DMUS46={waltz:{r:262,w:'sine',d:1,m:[0,4,7,12,7,4,2,5,9,14,9,5,0,4,7,11,7,2,0,'',4,7,12,'']},tango:{r:220,w:'triangle',d:2,m:[0,'',0,3,7,'',5,3,2,'',2,5,8,7,5,3]},
  cha:{r:247,w:'square',d:2,m:[0,4,7,4,9,'',7,7,7,'',5,4,2,4,0,'']},disco:{r:196,w:'square',d:2,m:[0,12,0,12,3,15,3,15,5,17,5,17,7,19,5,17]},robot:{r:165,w:'square',d:2,m:[0,0,7,'',0,0,10,'',0,0,12,10,7,'',5,'']},
  kpop:{r:294,w:'sawtooth',d:2,m:[0,3,7,10,12,10,7,3,5,8,12,15,12,8,7,'']},salsa:{r:233,w:'triangle',d:2,m:[0,'',7,0,'',7,9,'',5,'',12,5,'',12,9,7]},swing:{r:262,w:'triangle',d:2,m:[0,4,7,9,10,9,7,4,5,9,12,14,15,14,12,9]},
  twist:{r:247,w:'square',d:2,m:[0,0,12,0,7,'',5,7,0,0,12,0,10,'',7,5]},heart:{r:262,w:'sine',d:1,m:[4,7,12,11,9,7,9,4,5,9,12,14,12,11,9,7]}};
function dbeat46(k){const D=DANCE46.find(x=>x[0]===k);return sT46()*(D?D[3]:100)/60}
const DF46={
  waltz:(r,ch,b,s)=>{const ph=b*Math.PI*2/3,sw=Math.sin(ph);P46(r,ch,{l:[sw*.4,-sw*.4],ax:[-1.55,-1.05],az:[-.55,.35],byr:sw*.35,hz:sw*.12,by:Math.abs(sw)*.05},s)},
  tango:(r,ch,b,s)=>{const st=Math.floor(b/2)%4,lu=st%2?[-.7,.45]:[.45,-.7];P46(r,ch,{l:lu,ax:[-1.5,-1.45],az:[1.15,.25],bx:-.15,hy:(Math.floor(b)%2?.7:-.7),by:-.04},s)},
  cha:(r,ch,b,s)=>{const q=Math.sin(b*Math.PI*2),h=Math.sin(b*Math.PI);P46(r,ch,{l:[q*.5,-q*.5],ax:[-1.1,-1.1],az:[.5*h,-.5*h],bz:h*.15,by:Math.abs(q)*.04},s)},
  disco:(r,ch,b,s)=>{const up=Math.floor(b)%2;P46(r,ch,{l:[Math.abs(Math.sin(b*Math.PI))*-.35,0],ax:[.1,up?-2.6:-.4],az:[.55,up?-.5:.45],by:Math.abs(Math.sin(b*Math.PI))*.06,hz:up?-.12:.12},s)},
  robot:(r,ch,b,s)=>{const g=Math.floor(b)%4,A=[[-1.57,0],[0,-1.57],[-1.57,-1.57],[0,0]][g];P46(r,ch,{l:[g===1?-.3:0,g===3?-.3:0],ax:A,az:[0,0],hy:[.5,-.5,0,0][g],byr:[.2,-.2,0,0][g]},s)},
  kpop:(r,ch,b,s)=>{const g=Math.floor(b/2)%4,bo=Math.abs(Math.sin(b*Math.PI))*.08,P=[{ax:[-.3,-2.8],az:[.3,-.7]},{ax:[-1.3,-1.3],az:[-.9,.9]},{ax:[-2.5+Math.sin(b*Math.PI*2)*.4,-.3],az:[.6,0]},{ax:[-2.9,-2.9],az:[-.48,.48]}][g];P46(r,ch,{...P,l:[Math.sin(b*Math.PI)*.35,-Math.sin(b*Math.PI)*.35],by:bo,hx:Math.sin(b*Math.PI*2)*.15},s)},
  salsa:(r,ch,b,s)=>{const q=Math.sin(b*Math.PI);P46(r,ch,{l:[q*.5,-q*.5],ax:[-1+q*.2,-1-q*.2],az:[.6+q*.2,-.6+q*.2],bz:q*.2,by:Math.abs(q)*.03},s)},
  swing:(r,ch,b,s)=>{const q=Math.sin(b*Math.PI),k=Math.floor(b)%2;P46(r,ch,{l:k?[-1,0]:[0,-1],ax:[q*1.3,-q*1.3],az:[.3,-.3],by:Math.abs(q)*.15},s)},
  twist:(r,ch,b,s)=>{const q=Math.sin(b*Math.PI);P46(r,ch,{l:[q*.2,-q*.2],ax:[-1,-1],az:[-.4+q*.5,.4+q*.5],byr:q*.7,by:-Math.abs(Math.sin(b*Math.PI/4))*.12},s)},
  heart:(r,ch,b,s)=>{P46(r,ch,{ax:[-2.95,-2.95],az:[-.48,.48],bz:Math.sin(b*Math.PI/2)*.15,by:Math.abs(Math.sin(b*Math.PI))*.03,l:[Math.sin(b*Math.PI/2)*.2,-Math.sin(b*Math.PI/2)*.2]},s)}};
DANCE46.forEach(([k])=>{A46['d_'+k]=(r,t,ch)=>DF46[k](r,ch,dbeat46(k),role46(ch));FACE46['d_'+k]='happy'});

/* bọc animChar: kênh phụ được đặt lại mỗi khung rồi mới áp dáng mới + lớp sống động */
(function(){const _a=animChar;animChar=function(ch,anim,t,sp){const r=ch.userData.rig,inn=ch.userData.inner;if(!r||!inn)return _a(ch,anim,t,sp);
  r.head.rotation.x=0;r.head.rotation.y=0;r.body.rotation.y=0;r.body.rotation.z=0;r.legs[0].rotation.z=0;r.legs[1].rotation.z=0;inn.rotation.z=0;inn.position.z=0;inn.position.x=0;r.body.scale.set(1,1,1);
  const f=A46[anim];if(f){_a(ch,'idle',t,sp);f(r,t,ch)}else _a(ch,anim,t,sp);
  try{post46(ch,anim,t,r,inn)}catch(e){if(!C46.perr){C46.perr=1;console.warn('post46',e)}}}})();
function carriedK46(ch){if(ch===W.meObj&&LV.me&&LV.me.link==='carried')return W.link&&W.link.k;if(ch===W.ptObj&&LV.ptPrev&&LV.ptPrev.lk==='carried')return LV.me&&(LV.me.link==='piggy'||LV.me.link==='carry')?LV.me.link:'piggy';return ''}
function carrierK46(ch){if(ch===W.meObj&&LV.me&&(LV.me.link==='piggy'||LV.me.link==='carry'))return LV.me.link;if(ch===W.ptObj&&LV.ptPrev&&(LV.ptPrev.lk==='piggy'||LV.ptPrev.lk==='carry'))return LV.ptPrev.lk;return ''}
function post46(ch,anim,t,r,inn){
  const u=ch.userData.c46||(ch.userData.c46={blinkT:t+1+Math.random()*3,blinkE:0,ry:ch.rotation.y,lean:0,look:0,idle0:t,ph:Math.random()*6,t:t,ov:null,ovCd:t+20}),dt=Math.min(.1,Math.max(0,t-u.t));u.t=t;
  const st=st46(ch),F=r.f46||{},other=ch===W.meObj?(ptHere46()?W.ptObj:null):ch===W.ptObj?W.meObj:null;
  const life=c46('life'),idleish=anim==='idle'||anim==='sit'||anim==='happy'||anim==='sad'||anim==='wave'||anim==='cross46'||anim==='wall46'||anim==='think46';
  const moving=anim==='walk'||anim==='run'||anim==='carryw';
  /* 1. nhìn theo người ấy */
  let lookT=0;if(life&&other&&idleish&&((st46(other)||{}).fl||0)===((st||{}).fl||0)){const dx=other.position.x-ch.position.x,dz=other.position.z-ch.position.z,d=Math.hypot(dx,dz);if(d<4.5&&d>.3)lookT=clamp(nA46(Math.atan2(dx,dz)-ch.rotation.y),-1.05,1.05)}
  u.look+=(lookT-u.look)*Math.min(1,dt*4);if(Math.abs(u.look)>.005){r.head.rotation.y+=u.look*.85;r.body.rotation.y+=u.look*.15}
  /* 2. nghiêng người khi rẽ, đổ người khi chạy */
  const w=dt>0?nA46(ch.rotation.y-u.ry)/dt:0;u.ry=ch.rotation.y;const leanT=c46('lean')&&moving?clamp(-w*(anim==='run'?.075:.05),-.3,.3):0;u.lean+=(leanT-u.lean)*Math.min(1,dt*8);inn.rotation.z=u.lean;
  if(anim==='run'&&c46('lean'))r.body.rotation.x+=.16;
  /* 3. bước bậc thang: nhấc chân cao hơn */
  if(st&&typeof onStairs==='function'&&onStairs(st.x,st.z)&&(st.fl||0)===0){if(moving){r.legs[0].rotation.x=r.legs[0].rotation.x*1.35-.28;r.legs[1].rotation.x=r.legs[1].rotation.x*1.35-.28;r.body.rotation.x+=.13;if(r.arms)r.arms.forEach(a=>{a.rotation.x=a.rotation.x*1.45-.12})}else if(anim==='idle'){r.legs[0].rotation.x=-.45;r.legs[1].rotation.x=.08}}
  /* 4. thở */
  if(life&&!moving&&anim!=='swim'){const b=Math.sin(t*2.4+u.ph);r.body.scale.set(1+b*.008,1+b*.02,1+b*.012)}
  /* 5. ngáp khuya / vươn vai sáng */
  if(anim!=='idle')u.idle0=t;
  if(c46('yawn')&&!u.ov&&anim==='idle'&&t-u.idle0>7&&t>u.ovCd){const h=hr46();const k=(h>=22||h<5)?'yawn':(h>=6&&h<9.5)?'stretch':'';if(k){u.ov={k,t0:t};u.ovCd=t+25+Math.random()*20}}
  let ovE=0;if(u.ov){const k=(t-u.ov.t0)/2.6;if(k>=1||anim!=='idle')u.ov=null;else ovE=Math.sin(Math.PI*k)}
  if(u.ov&&u.ov.k==='yawn'){r.arms[1].rotation.x=-2.45*ovE;r.arms[1].rotation.z=.55*ovE;r.head.rotation.x-=.28*ovE}
  if(u.ov&&u.ov.k==='stretch'){r.arms[0].rotation.z=2.85*ovE;r.arms[1].rotation.z=-2.85*ovE;r.body.rotation.x-=.15*ovE;inn.position.y+=.03*ovE}
  /* 6. cõng / bế có dáng thật */
  const cd=carriedK46(ch),cr=carrierK46(ch);
  if(cd==='piggy'){P46(r,ch,{l:[-1.3,-1.3],lz:[-.42,.42],ax:[-1.75,-1.75],az:[-.5,.5],bx:.32,hz:.15})}
  else if(cd==='carry'){P46(r,ch,{l:[-1.05,-1.05],ax:[-2.55,-2.55],az:[-.45,.45],rx:-.75,hz:.2})}
  if(cr==='piggy'){r.arms[0].rotation.x=r.arms[1].rotation.x=.75;r.arms[0].rotation.z=-.3;r.arms[1].rotation.z=.3;r.body.rotation.x=.22}
  /* 7. ôm khớp tay: một người vòng qua cổ, người kia ôm eo; sát lại gần */
  if((anim==='hug'||anim==='kiss')&&other){const d=Math.hypot(other.position.x-ch.position.x,other.position.z-ch.position.z);if(d<1.5){const ro=role46(ch);
    if(anim==='hug'){if(ro>0){r.arms[0].rotation.x=r.arms[1].rotation.x=-1.95;r.arms[0].rotation.z=-.78;r.arms[1].rotation.z=.78}else{r.arms[0].rotation.x=r.arms[1].rotation.x=-1.3;r.arms[0].rotation.z=-.88;r.arms[1].rotation.z=.88}r.head.rotation.z=.26*ro;r.body.rotation.x=.12;inn.position.z=clamp((d-.48)/2,0,.28)}
    else{r.body.rotation.x=.18;r.head.rotation.x=.12;r.head.rotation.z=.18*ro;inn.position.z=clamp((d-.4)/2,0,.3)}}}
  /* 8. nhún theo nhạc gần đó */
  if(c46('bob')&&C46.mus&&(anim==='idle'||anim==='sit')&&!u.ov){const b=t*C46.bpm/60*Math.PI;if(anim==='idle')inn.position.y+=Math.abs(Math.sin(b))*.035;r.head.rotation.z+=Math.sin(b)*.1;r.arms[0].rotation.x+=Math.sin(b)*.12;r.arms[1].rotation.x-=Math.sin(b)*.12}
  /* 9. tóc, váy, áo choàng, cánh bay theo chuyển động & gió */
  if(c46('sway')){const v=st?Math.hypot(st.vx||0,st.vz||0):moving?(anim==='run'?5.2:2.6):0,out=!W.inHouse,wind=out?(typeof GX!=='undefined'&&GX.storm?2.2:W.weather==='rain'?1.5:1):.3;
    F.hair&&F.hair.forEach(h=>{h.rotation.x=Math.min(.55,v*.08)+Math.sin(t*3.1+u.ph)*.035*wind});F.twin&&F.twin.forEach((h,i)=>{h.rotation.x=Math.min(.45,v*.07);h.rotation.z=Math.sin(t*3+i)*.06*wind});
    if(F.skirt){const k=moving?1:0;F.skirt.scale.set(1+Math.sin(t*9)*.035*k+Math.sin(t*2+u.ph)*.012*wind,1,1+Math.cos(t*9)*.03*k);F.skirt.rotation.x=-Math.min(.12,v*.02)}
    const bp=r.bp46;if(bp){if(bp.userData.cape)bp.userData.cape.rotation.x=-(.08+Math.min(.75,v*.12)+Math.sin(t*4+u.ph)*.05*wind);
      if(bp.userData.wings){const fl=st&&st.act==='dragon'||anim==='jump'?9:2.2,a=Math.sin(t*fl+u.ph)*(fl>3?.5:.18);bp.userData.wings.forEach((g,i)=>g.rotation.y=(i?-1:1)*(.2+a))}
      if(bp.userData.fl)bp.userData.fl.forEach(f=>{const s=.7+Math.random()*.6*(moving||anim==='jump'?1.6:.5);f.scale.set(1,s,1)})}}
  /* 10. mặt: chớp mắt, biểu cảm theo tâm trạng, nhép miệng */
  if(F.eyes&&F.eyes.length){let mood=FACE46[anim]||'';if(u.ov)mood='closed';if(cd)mood='happy';
    if(!mood&&c46('mood')){if(!u.mT||t-u.mT>2){u.mT=t;const ww=w46(ch);u.mk=ww&&typeof moodOf==='function'?(moodOf(ww)||{}).k:''}if(u.mk==='happy')mood='happy';else if(u.mk==='sad')mood='sad';else{const h=hr46();if(h>=23||h<5)mood='sleepy'}}
    if(life&&t>u.blinkT){u.blinkE=t+.12;u.blinkT=t+(Math.random()<.2?.25:2.4+Math.random()*3.4)}
    const blink=life&&t<u.blinkE,eo=mood==='closed'||blink?.1:mood==='sleepy'?.45:mood==='sad'?.8:1;
    F.eyes.forEach((e,i)=>{if(e.userData.off)return;const s0=e.userData.s0;if(s0)e.scale.set(s0.x,s0.y*eo,s0.z);if(F.hl[i])F.hl[i].visible=eo>.5});
    F.alt&&F.alt.forEach(a=>{a.visible=!blink});
    if(F.brows&&F.brows.length)F.brows.forEach(b=>{b.rotation.z=b.userData.r0+(mood==='sad'?-Math.sign(b.position.x)*.25:0)});
    const useMood=c46('mood')&&(mood==='happy'||mood==='closed')?'smile':c46('mood')&&mood==='sad'?'sad':'';
    if(F.mSmile){F.mSmile.visible=useMood==='smile'&&!(F.user&&F.user.length&&F.user[0]!==F.mouth);F.mSad.visible=useMood==='sad';F.user&&F.user.forEach(m=>m.visible=!F.mSad.visible&&!F.mSmile.visible)}
    F.blush&&F.blush.forEach(b=>{if(b.visible&&b.userData.op0!=null)b.material.opacity=Math.min(.95,b.userData.op0*(mood==='happy'||mood==='closed'?1.45:1))});
    const talk=c46('lip')&&st&&((st.talkU||0)>W.t||(ch===W.meObj&&C46.voice)||(ch===W.ptObj&&LV.ptPrev&&LV.ptPrev.tk46));
    if(F.mg)F.mg.scale.set(1,talk?1+Math.abs(Math.sin(t*17+Math.sin(t*5)*2))*1.3:u.ov&&u.ov.k==='yawn'?1+ovE*1.6:1,1)}
  if(r.g46){const m=ls.get('c46_gear','all'),v=m==='all'||(m==='fight'&&typeof mobNear==='function'&&mobNear(22));if(r.g46v!==v){r.g46v=v;r.g46.forEach(g=>g.visible=v)}}
}

/* ---------- đồng bộ hoạt cảnh mới giữa hai máy ---------- */
(function(){const _ld=liveData;liveData=function(){const d=_ld();try{const m=LV.me;if(m&&m.emoAnim&&(A46[m.emoAnim]||m.emoAnim==='hug'||m.emoAnim==='kiss')&&W.t<m.emoUntil)d.a46={k:m.emoAnim,u:+(m.emoUntil-W.t).toFixed(1)};if(C46.voice)d.tk46=1}catch(e){}return d}})();
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){_ar(d,f);try{if(!d||d.w!==partner()||!LV.pt||LV.ptPrev!==d)return;const c=LV.pt,a=d.a46;if(a&&A46[a.k]||a&&(a.k==='hug'||a.k==='kiss')){if(c.a46k!==a.k+a.u){c.a46k=a.k+a.u;c.emoAnim=a.k;c.emoUntil=W.t+Math.min(30,a.u)}}else c.a46k=''}catch(e){}}})();
/* nhép miệng: bong bóng chữ → nói 1–3 giây; giữ nút ghi âm → nói liên tục */
(function(){const _b=bubble3D;bubble3D=function(c,txt,ms){const r=_b(c,txt,ms);try{const s=String(txt||'');if(c&&s.replace(/\p{Extended_Pictographic}|\s|️|‍/gu,'').length>1)c.talkU=W.t+Math.min(3.2,.5+s.length*.09)}catch(e){}return r}})();
['pointerdown','pointerup','pointercancel','pointerleave'].forEach(ev=>document.addEventListener(ev,e=>{const m=e.target&&e.target.closest&&e.target.closest('#chMic');if(!m&&ev!=='pointerup')return;const on=ev==='pointerdown'&&!!m;if(on===C46.voice)return;C46.voice=on;try{if(LV.me)livePublish3D(true)}catch(x){}},true));

/* ---------- cử chỉ đôi mới trong bảng Tương tác ---------- */
IX3.push({k:'dance46',e:'🪩',n:'Nhảy đôi (10 điệu)',a:'dance'},{k:'pose46',e:'📸',n:'Tạo dáng chụp ảnh',a:'happy'},{k:'lean46',e:'🫂',n:'Tựa vai',a:'leansh46'},{k:'pat46',e:'🤲',n:'Xoa đầu',a:'pat46'},{k:'guess46',e:'🙈',n:'Đoán xem ai',a:'blind46'});
const fwd46=ry=>({x:Math.sin(ry||0),z:Math.cos(ry||0)}),rgt46=ry=>({x:-Math.cos(ry||0),z:Math.sin(ry||0)});
function go46(tx,tz,cb){const me=LV.me,p=LV.pt;if(p&&me.fl!==p.fl){me.fl=p.fl||0;me.x=tx;me.z=tz;cb();return}if(Math.hypot(tx-me.x,tz-me.z)>20){me.x=tx;me.z=tz;cb();return}if(Math.hypot(tx-me.x,tz-me.z)<.2){cb();return}walkTo(tx,tz,cb)}
function play46(anim,sec,e){const me=LV.me;if(!me)return;me.emoAnim=anim;me.emoUntil=W.t+sec;me.emoA=anim;if(e)bubble3D(me,e,2500);try{livePublish3D(true)}catch(x){}}
function ix46(k,extra){const me=LV.me;me.ix={k,id:uid(),to:partner(),...(extra||{})};try{livePublish3D(true)}catch(e){}if(Date.now()-LV.cool>60000){LV.cool=Date.now();addCoins(5)}try{questProg('ix')}catch(e){}}
function needPt46(what){if(ptHere46())return true;toast(`${charLabel(partner())} cần đang online trong nhà để ${what}`);return false}
const K46={
  dance46:()=>openDance46(),pose46:()=>openPose46(),
  lean46:()=>{if(!needPt46('tựa vai'))return;const p=LV.pt,R=rgt46(p.ry);go46(p.x+R.x*.5,p.z+R.z*.5,()=>{LV.me.ry=p.ry||0;play46('leansh46',9,'🫂');ix46('lean46');sfx('love')})},
  pat46:()=>{if(!needPt46('xoa đầu'))return;const p=LV.pt,f=fwd46(p.ry);go46(p.x+f.x*.62,p.z+f.z*.62,()=>{const me=LV.me;me.ry=Math.atan2(p.x-me.x,p.z-me.z);play46('pat46',5,'🤲');ix46('pat46');sfx('love')})},
  guess46:()=>{if(!needPt46('chơi “đoán xem ai”'))return;const p=LV.pt,f=fwd46(p.ry);go46(p.x-f.x*.42,p.z-f.z*.42,()=>{LV.me.ry=p.ry||0;play46('blind46',12,'🙈');ix46('guess46');toast(`🙈 Đã bịt mắt ${charLabel(partner())} — chờ người ấy đoán nhé!`)})}};
(function(){const _d=doIx3D;doIx3D=function(k){if(K46[k])return K46[k]();return _d(k)}})();
(function(){const _g=gotIx3D;gotIx3D=function(ix){if(!ix||!/46$/.test(ix.k))return _g(ix);const me=LV.me,inH=W.ready&&S.tab==='house'&&me,pn=charLabel(partner()),e=S.state.emoji[partner()]||'';
  const face=()=>{if(LV.pt&&me)me.ry=Math.atan2(LV.pt.x-me.x,LV.pt.z-me.z)};sfx('love');haptic([30,50,30]);
  if(ix.k==='lean46'){toast(`🫂 ${pn} tựa đầu vào vai bạn`);if(inH){me.ry=LV.pt?LV.pt.ry||0:me.ry;play46('leaned46',9)}return}
  if(ix.k==='pat46'){toast(`🤲 ${pn} xoa đầu bạn`);if(inH){face();play46('patted46',5)}return}
  if(ix.k==='guess46'){notify('Nhà Của Đôi Ta',`🙈 Có ai đó vừa bịt mắt bạn…`);if(inH)guessUI46();else toast(`🙈 Có ai đó bịt mắt bạn trong nhà — vào xem ngay!`);return}
  if(ix.k==='guessok46'){toast(`💞 ${pn} đoán đúng là bạn!`);if(me){me.emoUntil=0;play46('happy46',3,'💞')}return}
  if(ix.k==='dance46'){const D=DANCE46.find(x=>x[0]===ix.d);if(!D)return;toast(`${D[1]} ${pn} mời bạn nhảy ${D[2]}!`);if(inH){face();startDance46(ix.d,false)}return}
  if(ix.k==='pose46'){const P=POSE46.find(x=>x[0]===ix.p);if(!P)return;toast(`📸 ${pn} rủ bạn tạo dáng: ${P[2]}`);if(inH&&P[4]){if(ix.ry!=null)me.ry=ix.ry;play46(P[4],10)}return}
  return _g(ix)}})();
function guessUI46(){document.querySelectorAll('.guess46').forEach(x=>x.remove());const right=charLabel(partner()),fake=['🐱 Mèo hàng xóm','🎅 Ông già Noel','🥷 Người lạ bí ẩn','🦸 Siêu nhân','👻 Con ma nhỏ','🐻 Gấu bông biết đi'].sort(()=>Math.random()-.5).slice(0,2);
  const opts=[`${S.state.emoji[partner()]||'💞'} ${right}`,...fake].sort(()=>Math.random()-.5),el=document.createElement('div');el.className='guess46';
  el.innerHTML=`<div class="g46-in"><div class="g46-e">🙈</div><b>Ai đang bịt mắt bạn đấy?</b><div class="g46-o">${opts.map(o=>`<button class="btn ghost" data-g="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;document.body.appendChild(el);
  const end=setTimeout(()=>el.remove(),15000);el.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g.includes(right)){clearTimeout(end);el.querySelector('.g46-in').innerHTML=`<div class="g46-e">💞</div><b>Đúng rồi! Là ${esc(right)}</b>`;sfx('fanfare');
      onceDay('guess46',()=>{addCoins(10);toast('🙈 Đoán đúng người thương +10🪙')});ix46('guessok46');if(LV.me){play46('happy46',3,'💞');try{burst(LV.me.x,LV.me.y+1.6,LV.me.z,['#ff6b9a','#ffd166','#fff'],24,2.2,1.2,.12,2)}catch(x){}}setTimeout(()=>el.remove(),1800)}
    else{b.disabled=true;b.textContent='❌ '+b.textContent;sfx('tap');toast('Sai rồi! Đoán lại đi 😝')}})}
/* nhảy đôi có nhạc */
function openDance46(){openSheet('🪩 Nhảy đôi',`<p class="mu sm" style="margin:0">${ptHere46()?`Chọn điệu — ${esc(charLabel(partner()))} sẽ nhảy cùng bạn, nhạc và động tác khớp nhịp trên cả hai máy.`:'Người ấy chưa online — bạn vẫn nhảy một mình được.'}</p>
  <div class="ixg">${DANCE46.map(([k,e,n,b])=>`<button class="btn ghost" data-dn="${k}"><b style="font-size:26px">${e}</b>${esc(n)}<small class="mu">${b} BPM</small></button>`).join('')}</div>`,b=>b.querySelectorAll('[data-dn]').forEach(x=>x.onclick=()=>{closeSheet();const k=x.dataset.dn;
    if(ptHere46()){const p=LV.pt,me=LV.me,dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz)||1;go46(p.x+dx/d*1.05,p.z+dz/d*1.05,()=>{me.ry=Math.atan2(p.x-me.x,p.z-me.z);startDance46(k,true);ix46('dance46',{d:k})})}else startDance46(k,true)}))}
function startDance46(k,lead){const D=DANCE46.find(x=>x[0]===k);if(!D||!LV.me)return;play46('d_'+k,16,D[1]);C46.dance={k,until:W.t+16};if(lead)toast(`${D[1]} ${D[2]} — 16 giây`);music46(k)}
function music46(k){if(C46.dIv)clearInterval(C46.dIv);const D=DANCE46.find(x=>x[0]===k),Mu=DMUS46[k];if(!D||!Mu)return;let last=-1;
  C46.dIv=setInterval(()=>{const me=LV.me;if(!me||me.emoAnim!=='d_'+k||W.t>me.emoUntil){clearInterval(C46.dIv);C46.dIv=null;C46.dance=null;return}const step=Math.floor(sT46()*D[3]/60*Mu.d);if(step===last)return;last=step;
    if(!sndOn()||document.hidden)return;const n=Mu.m[step%Mu.m.length],len=60/D[3]/Mu.d;if(n!==''&&n!=null)tone(Mu.r*Math.pow(2,n/12),len*.9,Mu.w,Mu.w==='sine'?.05:.03);
    if(step%(Mu.d*2)===0)tone(Mu.r/2*Math.pow(2,(Mu.m[step%Mu.m.length]||0)%12/12),len*1.6,'triangle',.035);if(Mu.d===2&&step%2===1)noise(.03,6000,'highpass',.012);
    if(k==='heart'&&step%4===0&&me){try{burst(me.x,me.y+2,me.z,['#ff6b9a','#ffb3c6'],8,1.4,1.2,.1,1)}catch(e){}}},25)}
/* tạo dáng chụp ảnh đôi */
const POSE46=[['heart2','💞','Tim đôi (mỗi người nửa trái tim)','hhalfL46','hhalfR46','side'],['heartup','🫶','Tim trên đầu','heart46','heart46','side'],['backhug','🫂','Ôm từ phía sau','backhug46','shy46','behind'],
  ['cheek','😘','Hôn má','kiss','shy46','side'],['selfie','🤳','Selfie đôi','selfie46','peace46','side'],['peace','✌️','Cùng giơ chữ V','peace46','peace46','side'],['shoulder','🫂','Tựa vai','leansh46','leaned46','side'],
  ['princess','👐','Bế công chúa','carry','',''],['piggy','🎒','Cõng trên lưng','piggy','','']];
function openPose46(){openSheet('📸 Tạo dáng chụp ảnh',`<p class="mu sm" style="margin:0">Chọn dáng — hai nhân vật tự vào vị trí, quay về phía camera rồi đếm ngược chụp ảnh.${ptHere46()?'':' (Người ấy chưa online: bạn tạo dáng một mình.)'}</p>
  <div class="ixg">${POSE46.map(([k,e,n])=>`<button class="btn ghost" data-ps="${k}"><b style="font-size:26px">${e}</b>${esc(n)}</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-ps]').forEach(x=>x.onclick=()=>{closeSheet();pose46(x.dataset.ps)}))}
function pose46(k){const P=POSE46.find(x=>x[0]===k),me=LV.me;if(!P||!me)return;const snap=d=>setTimeout(()=>{if(S.tab==='house')photoMode()},d);
  if(!P[5]){if(!needPt46(P[2].toLowerCase()))return;doIx3D(P[3]);snap(3200);return}
  const ry=W.yaw;if(ptHere46()){const p=LV.pt,f=fwd46(ry),R=rgt46(ry),tx=P[5]==='behind'?p.x-f.x*.38:p.x+R.x*.62,tz=P[5]==='behind'?p.z-f.z*.38:p.z+R.z*.62;
    go46(tx,tz,()=>{me.ry=ry;play46(P[3],10,P[1]);ix46('pose46',{p:k,ry:+ry.toFixed(2)});if(LV.pt){LV.pt.ry=ry;LV.pt.emoAnim=P[4];LV.pt.emoUntil=W.t+10}snap(900)})}
  else{me.ry=ry;play46(P[3]==='kiss'||P[3]==='backhug46'?'heart46':P[3],10,P[1]);snap(700)}}
/* tư thế ở mọi nơi: ngồi bệt, bó gối, nằm, tựa tường, ngồi lên đồ vật */
const POS46=[['sitg46','🧘','Ngồi bệt'],['knee46','🙇','Ngồi bó gối'],['lie46','🛌','Nằm ngắm trời'],['wall46','🧱','Tựa tường / tựa cây'],['obj46','🪑','Ngồi lên đồ vật gần nhất'],['think46','🤔','Đứng suy tư'],['cross46','🙅','Khoanh tay']];
function openPos46(){openSheet('🧘 Tư thế',`<p class="mu sm" style="margin:0">Giữ tư thế tới khi bạn di chuyển. Người ấy cũng thấy.</p><div class="ixg">${POS46.map(([k,e,n])=>`<button class="btn ghost" data-po="${k}"><b style="font-size:26px">${e}</b>${esc(n)}</button>`).join('')}</div>`,
  b=>b.querySelectorAll('[data-po]').forEach(x=>x.onclick=()=>{closeSheet();setPos46(x.dataset.po)}))}
function setPos46(k){const me=LV.me;if(!me||!W.ready)return;if(me.act==='car'||me.act==='dragon'){toast('Xuống xe/rồng trước đã nhé');return}W.target=null;if(me.act)standUp();
  if(k==='obj46'){let best=null,bd=2.6;W.itemObjs.forEach(o=>{const it=o.userData.item;if((it.fl||0)!==(me.fl||0))return;const d=Math.hypot(it.x-me.x,it.z-me.z);if(d<bd){bd=d;best=o}});
    if(best){const bb=new THREE.Box3().setFromObject(best),top=bb.max.y,c=bb.getCenter(new THREE.Vector3());if(top-groundY(c.x,c.z,me.fl||0)<1.35&&top>0){me.x=c.x;me.z=c.z;me.seatY=top-.03;me.act='sit';me.sitOn=null;me.ry=W.yaw;livePublish3D(true);bubble3D(me,'🪑',1500);return}}
    toast('Không có đồ vật vừa tầm gần đây — ngồi bệt nhé');k='sitg46'}
  if(k==='wall46'&&W.inHouse){let best=null,bd=1.6;(W.wallMeshes||[]).forEach(m=>{const u=m.userData;if(u.fl!==me.fl||!u.n)return;const dx=me.x-m.position.x,dz=me.z-m.position.z,d=Math.abs(dx*u.n.x+dz*u.n.z),along=Math.abs(-dx*u.n.z+dz*u.n.x);if(d<bd&&along<((m.geometry.parameters&&m.geometry.parameters.width)||3)/2+.2){bd=d;best={m,s:Math.sign(dx*u.n.x+dz*u.n.z)||1,d}}});
    if(best){const n=best.m.userData.n,s=best.s,mv=.3-best.d;me.x+=n.x*s*mv;me.z+=n.z*s*mv;me.ry=Math.atan2(n.x*s,n.z*s)}}
  else if(k==='wall46')me.ry=W.yaw;
  me.act=k;livePublish3D(true);bubble3D(me,(POS46.find(x=>x[0]===k)||[])[1]||'🙂',1400)}

/* ---------- nhịp nền ---------- */
function musicNear46(){const me=LV.me;if(!me)return false;let on=false,bpm=104;
  try{if(W.party&&performance.now()<W.party)on=true;if(typeof MS!=='undefined'&&MS.party&&W.t<MS.party)on=true;if(SND.slow)on=true;if(typeof YT0!=='undefined'&&YT0.st===1)on=true;if(typeof PN!=='undefined'&&PN.song)on=true;
    if(typeof GT!=='undefined'&&GT.on)on=true;if(typeof DB!=='undefined'&&DB.on)on=true;if(C46.dance){on=true;const D=DANCE46.find(x=>x[0]===C46.dance.k);if(D)bpm=D[3]}}catch(e){}C46.bpm=bpm;return on}
/* dấu chân trên cát & tuyết */
function surf46(c){if(!c||(c.fl||0)>0||inHouseXZ(c.x,c.z))return '';const gy=groundY(c.x,c.z,0);if(gy<-.25)return '';if(c.x>29&&c.x<54&&c.z>16&&c.z<46)return 'sand';if(typeof seasonNow==='function'&&seasonNow()==='snow')return 'snow';return ''}
function fpTick46(){if(!c46('fp')||!W.ready)return;const L=[[LV.me,'me']];if(ptHere46())L.push([LV.pt,'pt']);
  L.forEach(([c,k])=>{if(!c)return;const last=C46.fpD[k]||(C46.fpD[k]={x:c.x,z:c.z,s:1});const d=Math.hypot(c.x-last.x,c.z-last.z);if(d<.5)return;if(d>3){last.x=c.x;last.z=c.z;return}
    const ry=Math.atan2(c.x-last.x,c.z-last.z);last.x=c.x;last.z=c.z;last.s=-last.s;const sf=surf46(c);if(!sf||c.act)return;
    let m=C46.fp[C46.fpI%40];C46.fpI++;if(!m){m=new THREE.Mesh(geo('fp46',()=>new THREE.CircleGeometry(.07,10)),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false}));m.scale.set(1,1.7,1);W.scene.add(m);C46.fp.push(m)}
    const R=rgt46(ry);m.position.set(c.x+R.x*.1*last.s,groundY(c.x,c.z,0)+.025,c.z+R.z*.1*last.s);m.rotation.set(-Math.PI/2,0,ry);m.material.color.set(sf==='sand'?'#a88a5c':'#8fa6bf');m.material.opacity=.55;m.userData.t=performance.now();m.visible=true})}
function fpFade46(){const now=performance.now();C46.fp.forEach(m=>{if(!m.visible)return;const a=(now-m.userData.t)/12000;if(a>=1){m.visible=false;return}m.material.opacity=.55*(1-a*a)})}
/* thú cưng nhảy lên lòng khi chủ ngồi */
function lapTick46(dt){if(!W.pets||!S.state)return;const on=c46('lap'),pets=(S.state.pets||[]).filter(p=>!(p.trip&&p.trip.until>Date.now()));
  [[LV.me,W.meObj,'me'],[ptHere46()?LV.pt:null,W.ptObj,'pt']].forEach(([c,o,k])=>{const L=C46.lap[k]||(C46.lap[k]={t:0,id:null,k:0});if(!c||!o){L.t=0;return}
    const seat=c.act==='sit'&&(k==='me'?c.seatY!=null:c.sy!=null)&&!c.link&&!carriedK46(o);L.t=seat&&on?L.t+dt:0;if(L.t<1.2){L.k=0;return}
    const mine=pets.find(p=>k==='me'?!(p.by===partner()&&LV.ptPrev):(p.by===partner()&&LV.ptPrev));const po=mine&&W.pets.get(mine.id);if(!po)return;
    if(L.k===0){L.x0=po.position.x;L.y0=po.position.y;L.z0=po.position.z}L.k=Math.min(1,L.k+dt*2);const f=fwd46(c.ry),tx=o.position.x+f.x*.3,ty=o.position.y+.47,tz=o.position.z+f.z*.3,e=L.k;
    po.position.set(L.x0+(tx-L.x0)*e,L.y0+(ty-L.y0)*e+Math.sin(Math.PI*e)*.5,L.z0+(tz-L.z0)*e);po.rotation.y=(c.ry||0)+Math.PI/2;if(e>=1&&!L.hb){L.hb=1;try{bubble3D(c,'🐾💗',1600)}catch(x){}}if(e<1)L.hb=0})}
/* ngủ cùng nhau: nhạc ru + tim bay */
const LUL46=[392,392,466,392,392,466,392,466,622,587,523,523,466,349,392,415,349,349,392,415,349,415,587,523,466,523,587,466];
function lulTick46(){const me=LV.me,p=LV.pt,on=c46('lull')&&me&&me.act==='sleep'&&ptHere46()&&p.act==='sleep'&&Math.hypot(me.x-p.x,me.z-p.z)<2.8;
  if(on&&!C46.lul){let i=0;C46.lul=setInterval(()=>{if(sndOn()&&!document.hidden){tone(LUL46[i%LUL46.length],1.1,'sine',.028);if(i%3===0)tone(LUL46[i%LUL46.length]/2,2,'triangle',.018)}i++;
      if(i%5===0&&LV.me&&LV.pt){try{puff((LV.me.x+LV.pt.x)/2,LV.me.y+1.2,(LV.me.z+LV.pt.z)/2,i%10?'💤':'💞',1,.35)}catch(e){}}},720);toast('🌙 Ngủ ngon nhé… nhạc ru đang phát');onceDay('sleep46',()=>{addCoins(15);toast('💤 Ngủ cùng nhau +15🪙')})}
  if(!on&&C46.lul){clearInterval(C46.lul);C46.lul=null}}
/* hào quang theo cấp chiến binh */
function auraTier46(w){if(!c46('aura')||!w)return 0;const L=warLv(w);return L>=40?4:L>=25?3:L>=12?2:L>=5?1:0}
function ringTex46(){return C46.rtex||(C46.rtex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,20,64,64,62);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.15)');g.addColorStop(.8,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);return t})())}
function pillarTex46(){return C46.ptex||(C46.ptex=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),g=x.createLinearGradient(0,64,0,0);g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,4,64);return new THREE.CanvasTexture(c)})())}
function auraBuild46(o,tier){const old=C46.aura.get(o);if(old){o.remove(old.g);old.g.traverse(x=>{if(x.material&&!x.isSprite)x.material.dispose()})}C46.aura.delete(o);if(!tier)return;
  const col=['','#7ad3ff','#b388ff','#ffd166','#ff6b9a'][tier],g=new THREE.Group(),add=THREE.AdditiveBlending;
  const ring=new THREE.Mesh(geo('ar46',()=>new THREE.PlaneGeometry(1.5,1.5)),new THREE.MeshBasicMaterial({map:ringTex46(),color:col,transparent:true,opacity:.85,blending:add,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.04;g.add(ring);
  let pil=null;if(tier>=3){pil=new THREE.Mesh(geo('ap46',()=>new THREE.CylinderGeometry(.48,.55,2.4,20,1,true)),new THREE.MeshBasicMaterial({map:pillarTex46(),color:col,transparent:true,opacity:.35,blending:add,depthWrite:false,side:THREE.DoubleSide}));pil.position.y=1.2;g.add(pil)}
  const sp=[];if(tier>=2)for(let i=0;i<(tier>=3?6:4);i++){const s=emojiSprite(tier>=4?['💗','✨','🌈'][i%3]:'✨',.16);g.add(s);sp.push(s)}o.add(g);C46.aura.set(o,{g,ring,pil,sp,tier})}
function auraTick46(){const t=W.t;C46.aura.forEach((a,o)=>{a.ring.rotation.z=t*.6;a.ring.material.opacity=.6+Math.sin(t*2.4)*.2;if(a.tier>=4)a.ring.material.color.setHSL((t*.15)%1,.9,.65);if(a.pil)a.pil.material.opacity=.25+Math.sin(t*1.7)*.08;
  a.sp.forEach((s,i)=>{const k=t*1.3+i/a.sp.length*Math.PI*2;s.position.set(Math.cos(k)*.62,.4+((t*.5+i*.37)%1)*1.6,Math.sin(k)*.62)});a.g.visible=o.visible!==false})}
function auraCheck46(){[[W.meObj,S.me],[W.ptObj,ptHere46()?partner():null]].forEach(([o,w])=>{if(!o)return;const t=w?auraTier46(w):0,cur=C46.aura.get(o);if((cur?cur.tier:0)!==t)auraBuild46(o,t)})}
/* chip bộ chiến binh đôi */
function setChip46(){const w=W.wrap;if(!w)return;let el=w.querySelector('#set46');const t=setTier46();if(!t){if(el)el.hidden=true;return}if(!el){el=document.createElement('div');el.id='set46';el.className='set46';w.appendChild(el)}el.hidden=false;const h=t===2?'💞 Bộ chiến binh đôi: +15% sát thương · -10% sát thương nhận':'💞 Bộ đôi (2 món): +8% sát thương · -5% nhận';if(el.textContent!==h)el.textContent=h}
let slow46=0,mid46=0;
W.ticks.push(dt=>{if(!W.ready||!LV.me)return;try{
  if(S.me){const g=gStat46(S.me);if(g.ms)W.spMul=(W.spMul||1)*(1+g.ms/100)}
  lapTick46(dt);if(C46.aura.size)auraTick46();
  mid46+=dt;if(mid46>.25){mid46=0;C46.mus=musicNear46();fpTick46();fpFade46();
    const me=LV.me,p=LV.pt,mA=me.anim||'',pA=ptHere46()?(p.act||(p.emoAnim&&W.t<p.emoUntil?p.emoAnim:'')):'',near=ptHere46()&&Math.hypot(me.x-p.x,me.z-p.z),hot=x=>x==='hug'||x==='kiss'||/^d_/.test(x)||x==='backhug46',key=hot(mA)||hot(pA)?mA+'|'+pA:'';
    if(key&&key!==C46.cinKey&&c46('cin')&&near<(/d_/.test(key)?3.2:1.9)&&!C46.fly&&W.cam!=='fp'&&me.act!=='car'&&performance.now()-(W.lastDrag||0)>800){const dn=/d_/.test(key);C46.cin={t:0,dur:dn?14:3.8,side:Math.random()<.5?1:-1,R:dn?4.4:2.9}}C46.cinKey=key}
  slow46+=dt;if(slow46>1){slow46=0;lulTick46();auraCheck46();setChip46();
    if(S.me&&W.meObj&&charKey(S.me)!==LV.ofKeyMe){LV.ofKeyMe=charKey(S.me);rebuildChar(W.meObj,S.me);attachTag(W.meObj,S.me)}}
}catch(e){if(!C46.terr){C46.terr=1;console.warn('c46 tick',e)}}});

/* ---------- camera ---------- */
const V46={};function v46(k){return V46[k]||(V46[k]=new THREE.Vector3())}
function occAll46(){const skip=new Set([W.meObj,W.ptObj,W.entG].filter(Boolean)),L=[];const walk=o=>{if(skip.has(o)||o.isSprite||o.isPoints||o.isLine)return;
    if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&!o.userData.noOcc){const mats=Array.isArray(o.material)?o.material:[o.material];if(!mats.some(m=>!m||m.transparent&&m.opacity<.95||m.isShaderMaterial)){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(!g.boundingBox)g.computeBoundingBox();
      const s=o.scale,mx=Math.max(Math.abs(s.x),Math.abs(s.y),Math.abs(s.z)),rad=g.boundingSphere.radius*mx,h=(g.boundingBox.max.y-g.boundingBox.min.y)*Math.abs(s.y);if(rad>.8&&rad<60&&h>.6)L.push(o)}}
    o.children.forEach(walk)};W.scene.children.forEach(walk);C46.occAll=L;C46.occAllT=performance.now()}
function occNear46(){const me=LV.me;if(!C46.occAll||performance.now()-C46.occAllT>20000)occAll46();const c=v46('oc');C46.occ=C46.occAll.filter(o=>{if(!o.parent)return false;o.getWorldPosition(c);return Math.hypot(c.x-me.x,c.z-me.z)-o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z)<24})}
function vis46(o){while(o){if(!o.visible)return false;o=o.parent}return true}
function fade46(m,now){let v=C46.fade.get(m);if(!v){if(C46.fade.size>14)return;const m0=m.material,mk=x=>{const c=x.clone();c.transparent=true;c.opacity=.26;c.depthWrite=false;return c};v={m0,t:now};m.material=Array.isArray(m0)?m0.map(mk):mk(m0);C46.fade.set(m,v)}v.t=now}
function unfade46(m){const v=C46.fade.get(m);if(!v)return;const cur=m.material;(Array.isArray(cur)?cur:[cur]).forEach(x=>{try{x.dispose()}catch(e){}});m.material=v.m0;C46.fade.delete(m)}
function fadeClear46(){if(C46.fade.size)[...C46.fade.keys()].forEach(unfade46);C46.pull=null}
let RC46=null;
function occ46(dt){const mode=ls.get('c46_occ','fade');if(mode==='off'){fadeClear46();return}const me=LV.me,cam=W.camera;C46.occT-=dt;if(C46.occT<=0){C46.occT=.8;occNear46()}
  const T=v46('ot').set(me.x,me.y+1.1,me.z),dir=v46('od').copy(cam.position).sub(T),len=dir.length();if(len<.8){fadeClear46();return}dir.divideScalar(len);
  if(!RC46)RC46=new THREE.Raycaster();RC46.set(T,dir);RC46.near=.5;RC46.far=len;const now=performance.now();
  C46.of=(C46.of||0)+1;let hits=C46.lastHits||[];if(C46.of%2===0){hits=RC46.intersectObjects(C46.occ,false).filter(h=>vis46(h.object));C46.lastHits=hits}
  if(mode==='fade')hits.forEach(h=>fade46(h.object,now));
  else{const h=hits[0],want=h?Math.max(1.1,h.distance-.35):len;C46.pull=C46.pull==null?want:C46.pull+(want-C46.pull)*Math.min(1,dt*(want<C46.pull?20:3));if(C46.pull<len-.02)cam.position.copy(T).addScaledVector(dir,C46.pull)}
  C46.fade.forEach((v,m)=>{if(now-v.t>400)unfade46(m)})}
function cin46(dt){const c=C46.cin;if(!c)return false;const me=LV.me,p=LV.pt;c.t+=dt;if(c.t>c.dur||!me||!ptHere46()||W.edit||W.cam==='fp'||performance.now()-(W.lastDrag||0)<300||me.moving){C46.cin=null;return false}
  const mx=(me.x+p.x)/2,mz=(me.z+p.z)/2,my=Math.max(me.y||0,p.y||0)+1.05,a=Math.atan2(p.x-me.x,p.z-me.z)+Math.PI/2*c.side+Math.sin(c.t*.35)*.55;
  const tx=mx+Math.sin(a)*c.R,tz=mz+Math.cos(a)*c.R,ty=my+.3+Math.sin(c.t*.5)*.18,k=c.t<=dt*1.5?1:Math.min(1,dt*2.4),cp=W.camera.position;cp.x+=(tx-cp.x)*k;cp.y+=(ty-cp.y)*k;cp.z+=(tz-cp.z)*k;W.camera.lookAt(mx,my-.12,mz);return true}
function fly46(dt){const F=C46.fly,cam=W.camera;let mx=F.joy.x,mz=F.joy.y;const K=F.keys||{};if(K.KeyW||K.ArrowUp)mz=-1;if(K.KeyS||K.ArrowDown)mz=1;if(K.KeyA||K.ArrowLeft)mx=-1;if(K.KeyD||K.ArrowRight)mx=1;
  const up=(K.Space||F.up>0?1:0)-(K.KeyZ||F.up<0?1:0),yaw=W.yaw,lp=clamp((W.pitch-.55)*1.4,-.95,1.25),cl=Math.cos(lp);
  const fx=-Math.sin(yaw)*cl,fy=-Math.sin(lp),fz=-Math.cos(yaw)*cl,sp=(F.fast?24:9)*dt;
  F.p.x+=(fx*-mz+Math.cos(yaw)*mx)*sp;F.p.z+=(fz*-mz-Math.sin(yaw)*mx)*sp;F.p.y+=(fy*-mz+up)*sp;
  F.p.x=clamp(F.p.x,-240,240);F.p.z=clamp(F.p.z,-240,240);let gy=0;try{gy=groundY(F.p.x,F.p.z,0)}catch(e){}F.p.y=clamp(F.p.y,Math.max(.7,gy+.6),130);
  cam.position.lerp(F.p,Math.min(1,dt*10));cam.lookAt(cam.position.x+fx,cam.position.y+fy,cam.position.z+fz)}
function flyOn46(on){if(on===!!C46.fly)return;const w=W.wrap;if(on){if(!W.ready||!W.camera)return;if(LV.me&&(LV.me.act==='car'||LV.me.act==='ride')){toast('Xuống xe trước khi bay ngắm cảnh nhé');return}
    C46.fly={p:W.camera.position.clone(),joy:{x:0,y:0},keys:{},up:0,fast:false};C46.cin=null;const h=document.createElement('div');h.className='fly46';h.innerHTML=`<span>🔭 Bay ngắm cảnh</span><button data-fy="u" aria-label="Bay lên">⬆️</button><button data-fy="d" aria-label="Hạ xuống">⬇️</button><button data-fy="f" aria-label="Bay nhanh">🐇</button><button data-fy="x" aria-label="Thoát">✕</button>`;w.appendChild(h);
    h.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-fy]');if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.fy;if(k==='u')C46.fly.up=1;if(k==='d')C46.fly.up=-1;if(k==='f'){C46.fly.fast=!C46.fly.fast;b.classList.toggle('on',C46.fly.fast)}if(k==='x')flyOn46(false)});
    ['pointerup','pointercancel','pointerleave'].forEach(ev=>h.addEventListener(ev,()=>{if(C46.fly)C46.fly.up=0}));toast('🔭 Joystick/WASD để bay · kéo màn hình để nhìn · ⬆️⬇️ (hoặc Space/Z) lên xuống · O để thoát')}
  else{C46.fly=null;const h=w&&w.querySelector('.fly46');if(h)h.remove();toast('🎥 Camera về lại nhân vật')}}
(function(){const _p=stepPlayer;stepPlayer=function(dt){const F=C46.fly;if(!F)return _p(dt);F.joy.x=W.joy.x;F.joy.y=W.joy.y;const jx=W.joy.x,jy=W.joy.y,k=W.keys;F.keys=k;W.joy.x=0;W.joy.y=0;W.keys={};W.target=null;try{_p(dt)}finally{W.joy.x=jx;W.joy.y=jy;W.keys=k}}})();
function fps46(dt){if(!c46('fps'))return;const cam=W.camera,me=LV.me,dir=v46('fd');cam.getWorldDirection(dir);const sp=Math.hypot(me.vx||0,me.vz||0);C46.fpB=(C46.fpB||0)+dt*(sp>.1?sp*2.7:0);
  const P=C46.fpP||(C46.fpP=cam.position.clone()),k=Math.min(1,dt*14),by=sp>.1?Math.sin(C46.fpB)*.035:0;P.x+=(cam.position.x-P.x)*k;P.y+=(cam.position.y+by-P.y)*k;P.z+=(cam.position.z-P.z)*k;
  const D=C46.fpDir||(C46.fpDir=dir.clone());D.lerp(dir,Math.min(1,dt*16)).normalize();cam.position.copy(P);cam.lookAt(P.x+D.x,P.y+D.y,P.z+D.z)}
function fov46(dt){const me=LV.me,cam=W.camera;if(!cam||me.act==='car'||me.act==='ride')return;let f=55;if(W.cam==='fp'&&c46('fps'))f+=12;
  if(me.act==='dragon'&&typeof DG!=='undefined'&&c46('spd'))f+=Math.min(16,Math.hypot(DG.vx||0,DG.vz||0)*1.1);C46.fov=(C46.fov||55)+(f-(C46.fov||55))*Math.min(1,dt*3);if(Math.abs(cam.fov-C46.fov)>.05){cam.fov=C46.fov;cam.updateProjectionMatrix()}}
(function(){const _s=stepCamera;stepCamera=function(dt){if(C46.fly&&W.camera){fly46(dt);return}if(W.camera&&LV.me&&!W.pano&&cin46(dt))return;_s(dt);const me=LV.me;if(!me||!W.camera)return;
  try{if(W.cam==='fp'&&!W.edit&&!W.watchPt&&!W.pano)fps46(dt);else{C46.fpP=null;C46.fpDir=null}
    if(!W.pano&&!W.edit&&!W.watchPt&&W.cam!=='fp'&&me.act!=='car'&&me.act!=='ride'&&!/^(ride48|boat48|boat48P|bus48|bb48)$/.test(me.act||''))occ46(dt);else fadeClear46();fov46(dt)}catch(e){if(!C46.cerr){C46.cerr=1;console.warn('cam46',e)}}}})();
/* nhớ mức zoom từng khu */
function zKey46(){const me=LV.me;if(!me)return '';const now=performance.now();if(now-C46.zkT<500)return C46.zk;C46.zkT=now;let k='out';if(W.inHouse)k='h'+(me.fl||0);else if(typeof ZONES!=='undefined'){let b=null,bd=1e9;ZONES.forEach(z=>{const d=Math.hypot(z.x-me.x,z.z-me.z);if(d<bd){bd=d;b=z}});if(b&&bd<(b.r||12)+6)k=b.k}return C46.zk=k}
function zSave46(){if(!c46('zoom')||!LV.me)return;const k=zKey46();C46.zoom[k]=+W.dist.toFixed(2);clearTimeout(C46.zT);C46.zT=setTimeout(()=>ls.set('zoom46',C46.zoom),600)}
(function(){const _c=camAssist;camAssist=function(dt){const d0=W.dist;_c(dt);if(!c46('zoom')||W.cam==='fp'||W.cam==='free'||W.edit||C46.cin)return;const v=C46.zoom[zKey46()];if(v==null)return;W.dist=d0+(v-d0)*Math.min(1,dt*2.2)}})();
(function(){const _r=camReset;camReset=function(){if(LV.me){delete C46.zoom[zKey46()];ls.set('zoom46',C46.zoom)}C46.cin=null;return _r()}})();
function zoomBind46(){const w=W.wrap;if(!w||w.dataset.z46)return;w.dataset.z46=1;const pts=new Set();w.addEventListener('wheel',()=>zSave46(),{passive:true});
  w.addEventListener('pointerdown',e=>pts.add(e.pointerId));['pointerup','pointercancel'].forEach(ev=>w.addEventListener(ev,e=>pts.delete(e.pointerId)));w.addEventListener('pointermove',()=>{if(pts.size===2)zSave46()})}
/* nút 🧭 xoay camera về sau lưng — chỉ hiện khi camera đang lệch nhiều */
function rcTick46(){const w=W.wrap;if(!w||!LV.me)return;let b=w.querySelector('#rc46');const me=LV.me,off=Math.abs(nA46(W.yaw-(me.ry+Math.PI))),show=c46('rc')&&!W.edit&&!C46.fly&&W.cam!=='fp'&&me.act!=='car'&&me.act!=='ride'&&off>1.25&&performance.now()-(W.lastDrag||0)>1500&&S.tab==='house';
  if(!b){if(!show)return;b=document.createElement('button');b.id='rc46';b.className='rc46';b.setAttribute('aria-label','Xoay camera về sau lưng');b.textContent='🧭';b.addEventListener('pointerdown',e=>{e.stopPropagation()});b.onclick=e=>{e.stopPropagation();camReset();b.hidden=true};w.appendChild(b)}b.hidden=!show}
/* hiệu ứng tốc độ: xe chạy nhanh, rồng bay nhanh */
function spdTick46(dt){const w=W.wrap,me=LV.me;if(!w||!me)return;let op=0;if(c46('spd')){if(me.act==='car'){const av=Math.abs(W.carV||0);op=clamp((av-13)/12,0,.65)}else if(me.act==='dragon'&&typeof DG!=='undefined'){const s=Math.hypot(DG.vx||0,DG.vz||0);op=clamp((s-5)/8,0,.7)}}
  let el=w.querySelector('.spd46');if(!el){if(!op)return;el=document.createElement('div');el.className='spd46';w.appendChild(el)}C46.spd=(C46.spd||0)+(op-(C46.spd||0))*Math.min(1,dt*4);el.style.opacity=C46.spd.toFixed(2);el.hidden=C46.spd<.02;
  if(C46.spd>.3&&W.t-(C46.windT||0)>.7){C46.windT=W.t;try{noise(.6,420,'lowpass',.018*C46.spd)}catch(e){}}
  /* xe ở chế độ bám xa: lùi thêm khi chạy nhanh */
  if(me.act==='car'&&typeof drvCam==='function'&&drvCam()==='far'&&W.camera){const av=Math.abs(W.carV||0),k=Math.min(.6,av*.025);if(k>.01){const cp=W.camera.position,dx=cp.x-me.x,dy=cp.y-me.y,dz=cp.z-me.z;cp.set(me.x+dx*(1+k),me.y+dy*(1+k*.6),me.z+dz*(1+k))}}}
W.ticks.push(dt=>{if(!W.ready)return;try{zoomBind46();rcTick46();spdTick46(dt)}catch(e){}});

/* ---------- 📸 xoá phông: lấy nét vào hai nhân vật, làm mờ hậu cảnh ---------- */
function focus46(){try{const me=LV.me,cam=W.camera;let x=me.x,y=me.y+1,z=me.z;if(ptHere46()&&Math.hypot(LV.pt.x-me.x,LV.pt.z-me.z)<3.5){x=(x+LV.pt.x)/2;z=(z+LV.pt.z)/2}
  const v=new THREE.Vector3(x,y,z),d=v.distanceTo(cam.position);v.project(cam);return {x:(v.x+1)/2,y:(1-v.y)/2,r:clamp(3.2/Math.max(1,d),.2,.55)}}catch(e){return {x:.5,y:.55,r:.3}}}
function dofImg46(img){const f=img._f46||{x:.5,y:.55,r:.3},Wd=img.width,H=img.height,c=document.createElement('canvas');c.width=Wd;c.height=H;const x=c.getContext('2d');
  const sm=document.createElement('canvas'),k=6;sm.width=Math.max(8,Wd/k|0);sm.height=Math.max(8,H/k|0);const sx=sm.getContext('2d');sx.imageSmoothingQuality='high';sx.drawImage(img,0,0,sm.width,sm.height);
  const sm2=document.createElement('canvas');sm2.width=Math.max(4,sm.width/2|0);sm2.height=Math.max(4,sm.height/2|0);sm2.getContext('2d').drawImage(sm,0,0,sm2.width,sm2.height);sx.drawImage(sm2,0,0,sm.width,sm.height);
  x.imageSmoothingQuality='high';x.drawImage(sm,0,0,Wd,H);
  const sh=document.createElement('canvas');sh.width=Wd;sh.height=H;const hx=sh.getContext('2d');hx.drawImage(img,0,0);hx.globalCompositeOperation='destination-in';const R=f.r*Wd,cx=f.x*Wd,cy=f.y*H;
  hx.save();hx.translate(cx,cy);hx.scale(1,1.7);const g=hx.createRadialGradient(0,0,R*.55,0,0,R*1.3);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');hx.fillStyle=g;hx.fillRect(-Wd*2,-H*2,Wd*4,H*4);hx.restore();
  x.drawImage(sh,0,0);const ni=new Image();ni.src=c.toDataURL('image/png');return ni}
(function(){const _pe=photoEdit;photoEdit=function(img){if(!img._f46)img._f46=focus46();_pe(img);const sv=$('#phSave');if(!sv||$('#phDof'))return;const b=document.createElement('button');b.className='btn ghost';b.id='phDof';b.type='button';
  b.textContent=img._dof?'✓ Đã xoá phông — bấm để bỏ':'🌫️ Xoá phông (lấy nét nhân vật)';sv.before(b);
  b.onclick=()=>{if(img._dof){photoEdit(img._orig);return}b.disabled=true;b.textContent='Đang xử lý…';setTimeout(()=>{const ni=dofImg46(img);ni.onload=()=>{ni._dof=1;ni._orig=img;ni._f46=img._f46;photoEdit(ni)}},30)}}})();

/* ---------- 🎬 quay video kèm nhạc nền ---------- */
const VMUS46=[['','🔇 Không nhạc'],['love','💗 Lãng mạn'],['happy','🎈 Vui tươi'],['lofi','🎧 Lo-fi'],['epic','⚔️ Hùng tráng']];
const VTR46={love:{bpm:76,w:'sine',r:262,m:[4,7,11,12,11,7,9,7,5,9,12,14,12,9,7,4],b:[0,0,-3,-3,-7,-7,-5,-5]},happy:{bpm:120,w:'square',r:330,m:[0,4,7,4,9,7,4,2,0,4,7,12,11,7,9,7],b:[0,0,5,5,7,7,0,0]},
  lofi:{bpm:84,w:'triangle',r:220,m:[7,'',10,'',12,10,7,'',5,'',7,'',3,'',2,''],b:[0,0,-4,-4,-2,-2,-7,-7]},epic:{bpm:100,w:'sawtooth',r:196,m:[0,0,7,7,8,7,5,3,0,0,7,7,10,8,7,''],b:[0,0,-4,-4,-5,-5,-7,-7]}};
function vMusic46(kind,ctx,out,dur){const T=VTR46[kind];if(!T)return;const st=ctx.currentTime+.1,step=60/T.bpm/2,n=Math.ceil(dur/step);
  for(let i=0;i<n;i++){const t0=st+i*step,m=T.m[i%T.m.length];const note=(f,len,wave,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=wave;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+len);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+len+.05)};
    if(m!==''&&m!=null)note(T.r*Math.pow(2,m/12),step*.95,T.w,T.w==='sine'?.09:.04);const bb=T.b;if(i%2===0)note(T.r/2*Math.pow(2,bb[(i/2|0)%bb.length]/12),step*1.9,'triangle',.07)}}
recVideo=function(){if(W.rec)return;const cv=W.canvas;if(!cv||!cv.captureStream||!window.MediaRecorder){toast('Máy chưa hỗ trợ quay video màn hình 3D');return}let dur=ls.get('vDur46',15),mus=ls.get('vMus46','love'),sfxOn=ls.get('vSfx46',true);
  openSheet('🎬 Quay video',`<div class="lbl">⏱️ Thời lượng</div><div class="row chipsx">${[10,15,30].map(s=>`<button class="btn ${s===dur?'':'ghost'} sm" data-vd="${s}">${s} giây</button>`).join('')}</div>
    <div class="lbl">🎵 Nhạc nền</div><div class="row chipsx" style="flex-wrap:wrap">${VMUS46.map(([k,n])=>`<button class="btn ${k===mus?'':'ghost'} sm" data-vm="${k}">${n}</button>`).join('')}</div>
    <label class="row sm"><input type="checkbox" id="vSfx" ${sfxOn?'checked':''} style="width:auto"> 🔊 Ghi cả âm thanh trong game</label><button class="btn" id="vGo">⏺️ Bắt đầu quay</button><p class="mu sm" style="margin:0">Mẹo: bấm 🧹 Ẩn giao diện hoặc 🔭 Bay ngắm cảnh trước khi quay để có cảnh đẹp nhất.</p>`,b=>{
    const re=()=>{b.querySelectorAll('[data-vd]').forEach(x=>x.classList.toggle('ghost',+x.dataset.vd!==dur));b.querySelectorAll('[data-vm]').forEach(x=>x.classList.toggle('ghost',x.dataset.vm!==mus))};
    b.querySelectorAll('[data-vd]').forEach(x=>x.onclick=()=>{dur=+x.dataset.vd;ls.set('vDur46',dur);re()});b.querySelectorAll('[data-vm]').forEach(x=>x.onclick=()=>{mus=x.dataset.vm;ls.set('vMus46',mus);re()});
    $('#vSfx').onchange=e=>{sfxOn=e.target.checked;ls.set('vSfx46',sfxOn)};$('#vGo').onclick=()=>{closeSheet();setTimeout(()=>rec46(dur,mus,sfxOn),250)}})};
function rec46(dur,mus,sfxOn){if(W.rec)return;const cv=W.canvas;let ctx=null,bus=null,dest=null;try{if(mus||sfxOn){ctx=actx();if(ctx&&ctx.createMediaStreamDestination){dest=ctx.createMediaStreamDestination();bus=ctx.createGain();bus.connect(ctx.destination);bus.connect(dest)}}}catch(e){dest=null}
  const audio=!!(dest&&dest.stream.getAudioTracks().length),types=audio?['video/mp4;codecs=avc1,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']:['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];
  const mt=types.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}})||'';let vs,st,rec;
  try{vs=cv.captureStream(30);st=audio?new MediaStream([...vs.getVideoTracks(),...dest.stream.getAudioTracks()]):vs;rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:5e6}:{})}catch(e){toast('Không quay được trên máy này');return}
  const _ao=audOut;if(audio&&sfxOn)audOut=c=>AUD.dest||bus;if(audio&&mus)vMusic46(mus,ctx,bus,dur+.5);
  const ch=[],bd=document.createElement('div');bd.className='rec44';document.body.appendChild(bd);let s=dur;const upd=()=>bd.innerHTML=`<i></i> REC ${s}s${mus?' 🎵':''} <button class="iconbtn" data-stop aria-label="Dừng quay">■</button>`;upd();W.rec=true;
  const iv=setInterval(()=>{s--;if(s<=0){if(rec.state!=='inactive')rec.stop()}else upd()},1000);bd.onclick=e=>{if(e.target.closest('[data-stop]')&&rec.state!=='inactive')rec.stop()};
  rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  rec.onstop=()=>{W.rec=false;clearInterval(iv);bd.remove();audOut=_ao;try{bus&&setTimeout(()=>bus.disconnect(),300)}catch(e){}vs.getTracks().forEach(t=>t.stop());const type=(mt||'video/webm').split(';')[0],blob=new Blob(ch,{type}),url=URL.createObjectURL(blob),ext=type.includes('mp4')?'mp4':'webm',name=`doi-ta-${Date.now()}.${ext}`;
    if(!blob.size){toast('Video trống — thử lại nhé');return}C46.lastVid={size:blob.size,type,audio};
    openSheet('🎬 Video vừa quay',`<video src="${url}" controls playsinline autoplay loop style="width:100%;border-radius:14px;background:#000"></video><div class="row"><button class="btn" id="vdSh">📤 Chia sẻ</button><a class="btn ghost" id="vdDl" href="${url}" download="${name}">⬇️ Tải về</a></div><p class="mu sm" style="margin:0">${(blob.size/1048576).toFixed(1)} MB · ${ext.toUpperCase()}${audio?' · có âm thanh':''}</p>`,()=>{
      $('#vdSh').onclick=async()=>{const f=new File([blob],name,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Nhà Của Đôi Ta'})}catch(e){}}else $('#vdDl').click()}})};
  rec.start(500);tone(880,.08,'sine',.05);toast(`🎬 Đang quay ${dur} giây${mus?' kèm nhạc':''} — cứ chơi bình thường nhé`)}

/* ---------- 🧹 ẩn giao diện để ngắm cảnh ---------- */
function noUi46(on){on=on==null?!document.body.classList.contains('noui46'):on;document.body.classList.toggle('noui46',on);const w=W.wrap;if(!w)return;w.classList.toggle('noui46',on);let x=w.querySelector('.ui46x');
  if(on&&!x){x=document.createElement('button');x.className='ui46x';x.textContent='👁️';x.setAttribute('aria-label','Hiện lại giao diện');x.onclick=e=>{e.stopPropagation();noUi46(false)};x.addEventListener('pointerdown',e=>e.stopPropagation());w.appendChild(x)}if(x)x.hidden=!on;
  setTimeout(()=>{try{resizeW()}catch(e){}},60);if(on)toast('🧹 Đã ẩn giao diện — bấm 👁️ góc trên hoặc phím U để hiện lại')}
addEventListener('keydown',e=>{if(S.tab!=='house'||/INPUT|TEXTAREA|SELECT/.test((document.activeElement&&document.activeElement.tagName)||'')||$('#scrim'))return;
  if(e.code==='KeyU')noUi46();if(e.code==='KeyO')flyOn46(!C46.fly);if(e.code==='Escape'&&document.body.classList.contains('noui46'))noUi46(false);if(e.code==='KeyG'&&!e.repeat)openPos46()});

/* ---------- giao diện: xem trước 3D, khuôn mặt & phụ kiện ---------- */
function preview46(cv,w){if(!cv||!window.THREE)return;try{const cw=cv.clientWidth||300,chh=cv.clientHeight||240,R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(cw,chh,false);R.outputEncoding=THREE.sRGBEncoding;
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a7a70,1.05));const dl=new THREE.DirectionalLight(0xffffff,.75);dl.position.set(2,3,4);sc.add(dl);
  const cam=new THREE.PerspectiveCamera(28,cw/chh,.1,50);cam.position.set(0,1.0,4.6);cam.lookAt(0,.78,0);let ch=charHolder(w),key=charKey(w);sc.add(ch);const t0=performance.now();
  const loop=()=>{if(!cv.isConnected){R.dispose();try{R.forceContextLoss()}catch(e){}return}const k=charKey(w);if(k!==key){key=k;sc.remove(ch);ch=charHolder(w);sc.add(ch)}const t=(performance.now()-t0)/1000;ch.rotation.y=Math.sin(t*.55)*.75+(cv.dataset.back?Math.PI:0);animChar(ch,'idle',t);R.render(sc,cam);requestAnimationFrame(loop)};loop()}
  catch(e){cv.replaceWith(Object.assign(document.createElement('p'),{className:'mu sm',textContent:'(Máy này chưa xem trước 3D được — đóng bảng để xem trong nhà)'}))}}
function drawChars46(){if(W.ready){try{drawChars()}catch(e){}}}
function openLook46(){const o=()=>outfitOf(S.me),sec=(k,L,lab)=>`<div class="lbl">${lab}</div><div class="row chipsx lk46-r">${L.map(([v,n,p])=>`<button class="btn ${(o()[k]||'')===v?'':'ghost'} sm" data-lk="${k}|${v}">${n}${p&&!owned('bp',v)?` · ${p}🪙`:''}</button>`).join('')}</div>`;
  openSheet('🧑‍🎨 Khuôn mặt & phụ kiện',`<div class="lk46"><canvas id="lkCv" class="lk46-cv"></canvas><div class="row" style="gap:6px"><button class="btn ghost sm" id="lkTurn">🔄 Xem phía sau</button><button class="btn ghost sm" id="lkWd">👕 Phòng thay đồ</button></div>
    ${sec('ey',EYE46,'👀 Mắt')}${sec('br',BROW46,'✏️ Lông mày')}${sec('bl',BLUSH46,'🌸 Má hồng')}${sec('ns',NOSE46,'👃 Mũi')}${sec('mo',MOUTH46,'👄 Miệng')}
    <label class="row sm"><input type="checkbox" id="lkFr" ${o().fr?'checked':''} style="width:auto"> ✨ Tàn nhang</label>${sec('bp',BP46,'🎒 Đeo sau lưng')}
    <label class="row sm">🎨 Màu balo / áo choàng <input type="color" id="lkBpc" value="${o().bpc||'#e76f51'}" style="width:64px;padding:0"></label><p class="mu sm" style="margin:0">Đổi là nhân vật trong nhà đổi ngay, ${esc(nm(partner()))} cũng thấy.</p></div>`,b=>{
    const cv=$('#lkCv');preview46(cv,S.me);$('#lkTurn').onclick=()=>{if(cv.dataset.back)delete cv.dataset.back;else cv.dataset.back=1};$('#lkWd').onclick=()=>{closeSheet();setTimeout(()=>openWardrobe('me'),60)};
    const set=(k,v)=>{setState({outfit:{[S.me]:{...outfitOf(S.me),[k]:v}}},{silent:true});drawChars46()};
    b.querySelectorAll('[data-lk]').forEach(x=>x.onclick=()=>{const [k,v]=x.dataset.lk.split('|');if(k==='bp'){const B=BP46.find(z=>z[0]===v);if(B&&B[2]&&!buyWear('bp',v,B[2],B[1]))return}set(k,v);sfx('tap');
      b.querySelectorAll(`[data-lk^="${k}|"]`).forEach(q=>{q.classList.toggle('ghost',q!==x);if(k==='bp')q.textContent=q.textContent.replace(/ · \d+🪙$/,owned('bp',q.dataset.lk.split('|')[1])||!(BP46.find(z=>z[0]===q.dataset.lk.split('|')[1])||[])[2]?'':'$&')})});
    $('#lkFr').onchange=e=>set('fr',e.target.checked?1:0);$('#lkBpc').onchange=e=>set('bpc',e.target.value)})}
(function(){const _w=openWardrobe;openWardrobe=function(...a){const r=_w(...a);try{const hd=document.querySelector('.sheet .hd'),x=$('#sheetX');if(hd&&x&&!hd.querySelector('#wd46')){const b=document.createElement('button');b.id='wd46';b.className='btn ghost sm';b.textContent='🧑‍🎨 Mặt & phụ kiện';b.onclick=()=>{closeSheet();setTimeout(openLook46,60)};hd.insertBefore(b,x)}}catch(e){}return r}})();
/* ---------- Lò rèn: tab giáp & trang sức, skin vũ khí ---------- */
const FG46={sw:''};
function gearHtml46(){const g=gear46(S.me),st=gStat46(S.me),pl=gStat46(partner()),t=setTier46();
  return `<canvas id="gCv" class="lk46-cv sm"></canvas><div class="fg-card col"><b>🛡️ Đang mặc</b><div class="row" style="gap:6px;flex-wrap:wrap">${Object.entries(GSL46).map(([k,[e,n]])=>{const G=g.eq[k]&&gDef46(g.eq[k]);return `<span class="pill sm">${G?G.e+' '+esc(G.n):e+' '+n+': trống'}</span>`}).join('')}</div>
    <div class="mu sm">Tổng cộng: ${gTxt46(st)||'chưa có chỉ số'} · Máu tối đa <b>${plMax()}</b></div>
    <div class="mu sm">💞 Bộ Hiệp Sĩ Tình Yêu — bạn ${st.love}/4 món, ${esc(nm(partner()))} ${pl.love}/4. Cả hai mặc từ 2 món và đứng gần nhau: +8% sát thương, -5% sát thương nhận; đủ 4 món: +15% và -10%.${t?` <b style="color:#ff4d8d">Đang kích hoạt cấp ${t}!</b>`:''}</div>
    <label class="row sm">Hiện giáp trên người <select id="gShow" style="width:auto">${[['all','Luôn hiện'],['fight','Chỉ khi gần quái'],['off','Ẩn']].map(([v,n])=>`<option value="${v}" ${ls.get('c46_gear','all')===v?'selected':''}>${n}</option>`).join('')}</select></label></div>
    ${Object.entries(GSL46).map(([sl,[se,sn]])=>`<div class="lbl">${se} ${sn}</div>`+GEAR46.filter(G=>G.sl===sl).map(G=>{const R=RAR[G.r],has=g.own[G.id],eq=g.eq[sl]===G.id;return `<div class="fg-card ${eq?'eq':''}"><div class="fg-e">${G.e}</div><div class="sp"><b style="color:${R[1]}">${esc(G.n)}</b> <span class="fg-rar" style="background:${R[1]}">${R[0]}</span>${G.set?' <span class="pill sm">💞 Bộ đôi</span>':''}<div class="mu sm">${gTxt46(G)}</div></div>
      ${!has?`<button class="btn sm" data-gb="${G.id}">${G.cur==='gem'?G.p+'💎':fmtN(G.p)+'🪙'}</button>`:eq?`<button class="btn ghost sm" data-gu="${sl}">Tháo</button>`:`<button class="btn sm" data-ge="${G.id}">Mặc</button>`}</div>`}).join('')).join('')}`}
function buyGear46(id){const G=gDef46(id);if(!G||gear46(S.me).own[id])return;if(G.cur==='gem'){if((S.state.gems||0)<G.p){toast(`Chưa đủ 💎 (cần ${G.p})`);return}setState({gems:(S.state.gems||0)-G.p},{silent:true});renderTop()}else if(!spend(G.p))return;
  setState({gear46:{[S.me]:{own:{[id]:1},[G.sl]:id}}},{silent:true});sfx('coin');haptic(15);toast(`🛡️ Đã mua & mặc ${G.e} ${G.n}`);drawChars46()}
function skinHtml46(){const a=armsOf(S.me),ids=Object.keys(a.own);if(!ids.includes(FG46.sw))FG46.sw=a.eq;const id=FG46.sw,A=armDef(id),cur=skin46(id,S.me),L=WSK46[A.t==='r'?'r':'m'];
  return `<p class="mu sm" style="margin:0">Đổi hình dáng vũ khí — <b>giữ nguyên mọi chỉ số</b>. Mỗi skin mua một lần 120🪙, dùng mãi.</p><div class="row chipsx" style="flex-wrap:wrap">${ids.map(k=>`<button class="btn ${k===id?'':'ghost'} sm" data-sw="${k}">${skin46(k,S.me)} ${esc(armDef(k).n)}</button>`).join('')}</div>
    <div class="fg-card col"><b>${cur} ${esc(A.n)}</b><div class="sk46">${[A.e,...L.filter(e=>e!==A.e)].map(e=>{const def=e===A.e,own=def||owned('ws',id+e);return `<button class="${e===cur?'on':''}" data-sk="${e}" aria-label="Skin ${e}">${e}${own?'':'<small>120🪙</small>'}</button>`}).join('')}</div></div>`}
(function(){const _f=fgRender;fgRender=function(){const tab=FG.tab,mine=tab==='gear46'||tab==='skin46';if(mine)FG.tab='shop';_f();FG.tab=tab;const b=$('#fgBody');if(!b)return;const ch=b.querySelector('.g-chips');if(!ch)return;
  ch.insertAdjacentHTML('beforeend',`<button class="chip ${tab==='gear46'?'on':''}" data-fg46="gear46">🛡️ Giáp & trang sức</button><button class="chip ${tab==='skin46'?'on':''}" data-fg46="skin46">🎨 Skin vũ khí</button>`);
  ch.querySelectorAll('[data-fg46]').forEach(x=>x.onclick=()=>{FG.tab=x.dataset.fg46;fgRender()});if(!mine)return;ch.querySelectorAll('[data-fg]').forEach(x=>x.classList.remove('on'));
  while(ch.nextSibling)ch.nextSibling.remove();const d=document.createElement('div');d.className='fg46';d.style.cssText='display:flex;flex-direction:column;gap:8px';d.innerHTML=tab==='gear46'?gearHtml46():skinHtml46();b.appendChild(d);const re=()=>setTimeout(fgRender,60);
  if(tab==='gear46'){preview46($('#gCv'),S.me);d.querySelectorAll('[data-gb]').forEach(x=>x.onclick=()=>{buyGear46(x.dataset.gb);re()});d.querySelectorAll('[data-ge]').forEach(x=>x.onclick=()=>{const G=gDef46(x.dataset.ge);setState({gear46:{[S.me]:{[G.sl]:G.id}}},{silent:true});sfx('tap');toast(`✅ Đã mặc ${G.e} ${G.n}`);drawChars46();re()});
    d.querySelectorAll('[data-gu]').forEach(x=>x.onclick=()=>{setState({gear46:{[S.me]:{[x.dataset.gu]:''}}},{silent:true});sfx('tap');drawChars46();re()});const gs=$('#gShow');if(gs)gs.onchange=e=>{ls.set('c46_gear',e.target.value);drawChars46()}}
  else{d.querySelectorAll('[data-sw]').forEach(x=>x.onclick=()=>{FG46.sw=x.dataset.sw;fgRender()});d.querySelectorAll('[data-sk]').forEach(x=>x.onclick=()=>{const id=FG46.sw,e=x.dataset.sk,A=armDef(id);if(e!==A.e&&!buyWear('ws',id+e,120,'skin '+e))return;setState({wskin:{[S.me]:{[id]:e===A.e?'':e}}},{silent:true});sfx('tap');toast(`🎨 ${A.n} giờ mang hình ${e}`);re()})}}})();
/* ---------- cài đặt, menu, tìm kiếm ---------- */
(function(){const _h=prefsHtml,_b=bindPrefs;const T=[['life','🧍 Thở, chớp mắt, nhìn theo người ấy'],['lean','🏃 Nghiêng người khi rẽ, đổ người khi chạy'],['sway','💇 Tóc, váy, áo choàng bay theo gió'],['mood','😊 Biểu cảm khuôn mặt theo tâm trạng'],['yawn','💤 Ngáp khi khuya, vươn vai buổi sáng'],['lip','🗣️ Nhép miệng khi nói & ghi âm'],
    ['bob','🕺 Tự nhún theo nhạc'],['fp','👣 Dấu chân trên cát, tuyết'],['lap','🐾 Thú cưng nhảy lên lòng khi ngồi'],['lull','🌙 Nhạc ru khi ngủ cùng nhau'],['aura','🌟 Hào quang theo cấp chiến binh'],['cin','📽️ Góc quay điện ảnh khi ôm, hôn, nhảy'],['zoom','🔍 Nhớ mức zoom từng khu'],['rc','🧭 Nút xoay camera về sau lưng'],['fps','👁️ Góc nhìn thứ nhất mượt, góc rộng'],['spd','💨 Hiệu ứng tốc độ khi lái xe, cưỡi rồng']];
  prefsHtml=function(){return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">🧍 Nhân vật & camera</h3>
    ${T.map(([k,n])=>`<label class="row sm"><input type="checkbox" data-c46="${k}" ${c46(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')}
    <div class="field"><label for="c46Occ">Khi vật cản che nhân vật</label><select id="c46Occ">${[['fade','🪟 Làm mờ tường, mái, nhà che khuất'],['pull','🎥 Kéo camera lại gần'],['off','Không xử lý']].map(([v,n])=>`<option value="${v}" ${ls.get('c46_occ','fade')===v?'selected':''}>${n}</option>`).join('')}</select></div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" data-c46b="look">🧑‍🎨 Mặt & phụ kiện</button><button class="btn ghost sm" data-c46b="gear">🛡️ Giáp & trang sức</button><button class="btn ghost sm" data-c46b="fly">🔭 Bay ngắm cảnh</button><button class="btn ghost sm" data-c46b="noui">🧹 Ẩn giao diện</button></div>
    <p class="mu sm" style="margin:0">Phím tắt: G tư thế · O bay ngắm cảnh · U ẩn giao diện.</p></div>`+_h()};
  bindPrefs=function(){_b();const b=$('#sheetBody');if(!b)return;b.querySelectorAll('[data-c46]').forEach(x=>x.onchange=e=>{ls.set('c46_'+x.dataset.c46,e.target.checked);if(x.dataset.c46==='aura')auraCheck46()});const o=$('#c46Occ');if(o)o.onchange=e=>{ls.set('c46_occ',e.target.value);fadeClear46()};
    b.querySelectorAll('[data-c46b]').forEach(x=>x.onclick=()=>{const k=x.dataset.c46b;closeSheet();setTimeout(()=>{if(k==='look')openLook46();if(k==='gear')openForge('gear46');if(k==='fly')need3D(()=>flyOn46(true))();if(k==='noui')need3D(()=>noUi46(true))()},80)})}})();
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['🧑‍🎨','Mặt & phụ kiện',openLook46],['🛡️','Giáp & trang sức',()=>openForge('gear46')],['🧘','Tư thế (G)',openPos46],['🪩','Nhảy đôi',openDance46],['📸','Tạo dáng đôi',openPose46],['🔭','Bay ngắm cảnh (O)',()=>flyOn46(true)],['🧹','Ẩn giao diện (U)',()=>noUi46(true)]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(b)})}})();
(function(){const _s=searchIndex;searchIndex=function(){const L=_s();[['🧑‍🎨','Khuôn mặt & phụ kiện','mat may ma mui mieng balo canh ao choang',()=>openLook46()],['🛡️','Giáp, khiên & trang sức','mu giap khien nhan day chuyen bo doi',()=>openForge('gear46')],['🎨','Skin vũ khí','doi hinh vu khi',()=>openForge('skin46')],
    ['🧘','Tư thế: ngồi, nằm, tựa tường','ngoi bet bo goi nam tua',need3D(()=>openPos46())],['🪩','Nhảy đôi 10 điệu','valse tango cha disco kpop salsa',need3D(()=>openDance46())],['📸','Tạo dáng chụp ảnh đôi','tim cong be selfie',need3D(()=>openPose46())],
    ['🔭','Bay ngắm cảnh','camera tu do flycam',need3D(()=>flyOn46(true))],['🧹','Ẩn giao diện','ngam canh chup anh hud',need3D(()=>noUi46(true))],['🎬','Quay video có nhạc','ghi hinh clip 15 giay',need3D(()=>recVideo())]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();

/* 💡 bỏ khỏi bộ câu hỏi các ý tưởng đã làm ở 4.6 */
(function(){if(typeof PROPOSE==='undefined')return;const B=new Set([1,2,9,14,102,106,112,228,229,230,231,232,233,234,235,237,238,239,240,241,242,243,244,245,258,259,260,261,263,265,266,267,268,269,386].map(n=>'i'+String(n).padStart(3,'0')));for(let i=PROPOSE.length-1;i>=0;i--)if(B.has(PROPOSE[i][3]))PROPOSE.splice(i,1)})();
