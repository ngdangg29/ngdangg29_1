/* ================= 4.18: 👑 Đặc quyền VIP Người sáng tạo & khung tên đa dạng, tự thiết kế =================
   🏷️ Bộ vẽ khung mới: hình dáng (bo tròn, viên thuốc, vuông, cắt góc, gợn sóng), viền dày/mỏng, độ phát sáng, hướng màu nền, lớp bóng kính,
      hoạ tiết bên trong (sao, lấp lánh, tim, tuyết, cánh hoa, bong bóng, hoa giấy, kim tuyến), trang trí hai bên/trên đầu (cánh, tim, vương miện, mèo, nơ, hoa, lửa, sao),
      phông chữ (hiện đại, tròn, viết tay, cổ điển, máy đánh chữ), tên chữ chuyển màu.
   🎨 Bảng tự thiết kế chi tiết + thiết kế theo lời nói; Người sáng tạo thiết kế được khung tặng người ấy.
   ✨ 24 mẫu khung mới (một số dành riêng VIP / Người sáng tạo).
   🌟 Đặc quyền theo cấp VIP: hào quang dưới chân, vệt lấp lánh khi đi, quà VIP mỗi ngày, lưu thẻ khung vào album, 📣 loa VIP chạy chữ trên màn hình người ấy, 🎆 màn ra mắt pháo hoa. */
const V8={SH:['round','pill','square','cut','wave'],DE:['none','stars','sparkle','hearts','snow','petals','bubbles','confetti','glitter'],SI:['none','wings','hearts','crown','cat','bow','flower','fire','star'],FO:['modern','round','hand','serif','mono'],DI:['h','v','d']};
const V8N={shape:{round:'Bo tròn',pill:'Viên thuốc',square:'Vuông',cut:'Cắt góc',wave:'Gợn sóng'},deco:{none:'Không',stars:'⭐ Sao đêm',sparkle:'✦ Lấp lánh',hearts:'💗 Tim',snow:'❄️ Tuyết',petals:'🌸 Cánh hoa',bubbles:'🫧 Bong bóng',confetti:'🎊 Hoa giấy',glitter:'✨ Kim tuyến'},
  side:{none:'Không',wings:'🪽 Cánh thiên thần',hearts:'💖 Tim hai bên',crown:'👑 Vương miện',cat:'🐱 Tai mèo',bow:'🎀 Nơ',flower:'🌸 Hoa',fire:'🔥 Lửa',star:'⭐ Sao'},
  font:{modern:'Hiện đại',round:'Tròn dễ thương',hand:'Viết tay',serif:'Cổ điển',mono:'Máy đánh chữ'},dir:{h:'Ngang',v:'Dọc',d:'Chéo'}};
const V8F={modern:'"Be Vietnam Pro",sans-serif',round:'"Baloo 2","Be Vietnam Pro",sans-serif',hand:'"Segoe Script","Brush Script MT","Snell Roundhand","Apple Chancery",cursive',serif:'Georgia,"Times New Roman",serif',mono:'"Courier New",Menlo,monospace'};
/* --- 24 mẫu mới --- */
Object.assign(VIPF,{
 neonp:{n:'Neon hồng',e:'💗',bg:['#14001f','#2a0038'],bd:['#ff4fd8','#ff9bf0'],fg:'#ffe6fb',sub:'#ff9bf0',glow:30,bw:3,shape:'pill',font:'round'},
 neonb:{n:'Neon xanh',e:'⚡',bg:['#000d1a','#001f33'],bd:['#00e5ff','#7df9ff'],fg:'#e6fdff',sub:'#7df9ff',glow:30,bw:3,shape:'cut',font:'mono'},
 goldlux:{n:'Hoàng kim lấp lánh',e:'👑',bg:['#2b1d00','#5c4300'],bd:['#fff6c2','#d4a017'],fg:'#fff8dc',sub:'#ffe08a',deco:'glitter',side:'crown',shine:1,ng:['#fff6c2','#f0b90b'],font:'serif',vip:1},
 blackgold:{n:'Hắc kim',e:'🖤',bg:['#050505','#1c1c1c'],bd:['#d4af37','#8a6d1d'],fg:'#f5e6b8',sub:'#d4af37',shape:'cut',bw:3,font:'serif',ng:['#f5e6b8','#d4af37'],vip:1},
 ruby:{n:'Hồng ngọc',e:'❤️‍🔥',bg:['#4a0010','#a4133c'],bd:['#ffb3c1','#ff4d6d'],fg:'#fff0f3',sub:'#ffb3c1',deco:'sparkle',shine:1,vip:1},
 sapphire:{n:'Lam ngọc',e:'💠',bg:['#001233','#023e8a'],bd:['#caf0f8','#48cae4'],fg:'#ffffff',sub:'#90e0ef',deco:'sparkle',shine:1,vip:1},
 pearl:{n:'Ngọc trai',e:'🦪',bg:['#fdfcfb','#e2d1c3'],bd:['#ffffff','#b8a99a'],fg:'#4a3f35',sub:'#8d7b68',shine:1,deco:'bubbles',font:'serif'},
 ocean:{n:'Đại dương',e:'🌊',bg:['#00b4d8','#03045e'],bd:['#caf0f8','#90e0ef'],fg:'#ffffff',sub:'#caf0f8',deco:'bubbles',dir:'v',shape:'wave'},
 sunset:{n:'Hoàng hôn',e:'🌇',bg:['#ff7b00','#8338ec'],bd:['#ffd6a5','#ffadad'],fg:'#ffffff',sub:'#ffe5b4',dir:'h'},
 forest:{n:'Rừng xanh',e:'🌿',bg:['#1b4332','#40916c'],bd:['#d8f3dc','#95d5b2'],fg:'#ffffff',sub:'#d8f3dc',side:'flower',deco:'petals'},
 candy:{n:'Kẹo ngọt',e:'🍭',bg:['#ffc8dd','#bde0fe'],bd:['#ffffff','#ffafcc'],fg:'#5a189a',sub:'#7b2cbf',deco:'confetti',shape:'pill',font:'round'},
 lavdream:{n:'Lavender mộng mơ',e:'🪻',bg:['#e0c3fc','#8ec5fc'],bd:['#ffffff','#c8b6ff'],fg:'#3c096c',sub:'#5a189a',deco:'sparkle',dir:'d',font:'hand'},
 kitty:{n:'Mèo hồng',e:'🐱',bg:['#ffe5ec','#ffc2d1'],bd:['#ffffff','#ff8fab'],fg:'#6a0f2f',sub:'#c9184a',side:'cat',deco:'hearts',shape:'pill',font:'round'},
 angel:{n:'Thiên thần',e:'😇',bg:['#ffffff','#e0fbfc'],bd:['#ffffff','#ffd166'],fg:'#3d405b',sub:'#b08900',side:'wings',deco:'sparkle',glow:22,shine:1,vip:1},
 devil:{n:'Tiểu ác ma',e:'😈',bg:['#1a0000','#5c0000'],bd:['#ff4d4d','#8b0000'],fg:'#ffe5e5',sub:'#ff8080',side:'fire',shape:'cut',vip:1},
 tet:{n:'Tết đỏ vàng',e:'🧧',bg:['#9d0208','#d00000'],bd:['#ffd60a','#ffc300'],fg:'#fff3b0',sub:'#ffd60a',side:'flower',deco:'confetti',font:'serif'},
 noel:{n:'Giáng sinh',e:'🎄',bg:['#0b3d20','#14532d'],bd:['#ffffff','#e63946'],fg:'#ffffff',sub:'#ffccd5',deco:'snow',side:'star'},
 valentine:{n:'Valentine',e:'💘',bg:['#ff758f','#c9184a'],bd:['#ffffff','#ffccd5'],fg:'#ffffff',sub:'#ffe5ec',side:'hearts',deco:'hearts',shape:'pill',glow:18},
 cyber:{n:'Cyberpunk',e:'🤖',bg:['#0d0221','#261447'],bd:['#f6019d','#2de2e6'],fg:'#2de2e6',sub:'#f6019d',glow:26,shape:'cut',font:'mono',dir:'d',ng:['#2de2e6','#f6019d'],vip:1},
 moon:{n:'Bạc ánh trăng',e:'🌙',bg:['#2b2d42','#8d99ae'],bd:['#ffffff','#edf2f4'],fg:'#ffffff',sub:'#edf2f4',deco:'stars',shine:1,dir:'v'},
 cloud:{n:'Mây trời',e:'☁️',bg:['#a2d2ff','#ffffff'],bd:['#ffffff','#a2d2ff'],fg:'#1d3557',sub:'#457b9d',dir:'v',shape:'wave',font:'round'},
 wood:{n:'Gỗ mộc',e:'🪵',bg:['#6f4518','#a47148'],bd:['#ffe8d6','#bc8a5f'],fg:'#fff8f0',sub:'#ffe8d6',shape:'square',font:'serif'},
 galaxy2:{n:'Tinh vân',e:'🔮',bg:['#240046','#ff006e'],bd:['#e0aaff','#ffbe0b'],fg:'#ffffff',sub:'#ffd6ff',deco:'stars',dir:'d',glow:20,ng:['#ffffff','#e0aaff'],vip:1},
 creator:{n:'Người sáng tạo',e:'🌟',bg:['#0b090a','#3a0ca3'],bd:['rb'],fg:'#ffffff',sub:'#ffd166',side:'crown',deco:'glitter',glow:24,shine:1,ng:['#ffd166','#ff4d6d'],devOnly:1}});
/* --- làm sạch kiểu khung (giữ các thuộc tính mới) --- */
(function(){const _c=cleanCs49;cleanCs49=function(c){const r=_c.apply(this,arguments);if(!r||!c)return r;const h=v=>typeof v==='string'&&HEX49.test(v)?v:null,inS=(v,L)=>L.includes(v)?v:undefined,num=(v,a,b)=>v==null||isNaN(+v)?undefined:Math.max(a,Math.min(b,+v));
  const o={...r,shape:inS(c.shape,V8.SH),deco:inS(c.deco,V8.DE),side:inS(c.side,V8.SI),font:inS(c.font,V8.FO),dir:inS(c.dir,V8.DI),bw:num(c.bw,1,10),glow:num(c.glow,0,40),shine:c.shine?1:undefined};
  if(Array.isArray(c.ng)&&h(c.ng[0]))o.ng=[h(c.ng[0]),h(c.ng[1])||h(c.ng[0])];Object.keys(o).forEach(k=>o[k]===undefined&&delete o[k]);if(o.deco==='none')delete o.deco;if(o.side==='none')delete o.side;return o}})();
/* --- bộ vẽ khung --- */
function v8Path(x,a,b,w,h,r,sh){if(sh==='cut'){const c=Math.min(r,h/2.4);x.beginPath();x.moveTo(a+c,b);x.lineTo(a+w-c,b);x.lineTo(a+w,b+c);x.lineTo(a+w,b+h-c);x.lineTo(a+w-c,b+h);x.lineTo(a+c,b+h);x.lineTo(a,b+h-c);x.lineTo(a,b+c);x.closePath();return}
  if(sh==='wave'){const n=Math.max(6,Math.round(w/(h*.55))),st=w/n,amp=h*.06;x.beginPath();x.moveTo(a+r,b);for(let i=0;i<n;i++){const xx=a+i*st;x.quadraticCurveTo(xx+st/2,b-amp*2*(i%2?1:-1)*.5,xx+st,b)}
    x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);for(let i=n;i>0;i--){const xx=a+i*st;x.quadraticCurveTo(xx-st/2,b+h+amp*(i%2?1:-1),xx-st,b+h)}x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();return}
  rrect(x,a,b,w,h,sh==='pill'?h/2:sh==='square'?Math.min(r,6):r)}
function v8Heart(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy+s*.35);x.bezierCurveTo(cx-s,cy-s*.35,cx-s*.45,cy-s,cx,cy-s*.45);x.bezierCurveTo(cx+s*.45,cy-s,cx+s,cy-s*.35,cx,cy+s*.35);x.fill()}
function v8Star4(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy-s);x.quadraticCurveTo(cx,cy,cx+s,cy);x.quadraticCurveTo(cx,cy,cx,cy+s);x.quadraticCurveTo(cx,cy,cx-s,cy);x.quadraticCurveTo(cx,cy,cx,cy-s);x.fill()}
function v8Deco(x,F,a,b,w,h,s){const d=F.deco||(F.stars?'stars':''),r=seeded(17+w%97);if(!d)return;x.save();
  if(d==='stars'){x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<40;i++){x.beginPath();x.arc(a+r()*w,b+r()*h,r()*2*s,0,7);x.fill()}}
  else if(d==='sparkle'){x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<14;i++)v8Star4(x,a+r()*w,b+r()*h,(2+r()*4)*s)}
  else if(d==='glitter'){for(let i=0;i<70;i++){x.fillStyle=`rgba(255,${220+r()*35|0},${150+r()*100|0},${.4+r()*.5})`;x.fillRect(a+r()*w,b+r()*h,(1+r()*1.6)*s,(1+r()*1.6)*s)}x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<6;i++)v8Star4(x,a+r()*w,b+r()*h,(3+r()*3)*s)}
  else if(d==='hearts'){for(let i=0;i<12;i++){x.fillStyle=`rgba(255,${120+r()*100|0},${170+r()*60|0},${.35+r()*.35})`;v8Heart(x,a+r()*w,b+r()*h,(4+r()*5)*s)}}
  else if(d==='snow'){x.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<34;i++){x.beginPath();x.arc(a+r()*w,b+r()*h,(.8+r()*2.2)*s,0,7);x.fill()}}
  else if(d==='petals'){for(let i=0;i<14;i++){x.save();x.translate(a+r()*w,b+r()*h);x.rotate(r()*6.3);x.fillStyle=`rgba(255,${170+r()*50|0},${200+r()*40|0},.55)`;x.beginPath();x.ellipse(0,0,4.5*s,2.2*s,0,0,7);x.fill();x.restore()}}
  else if(d==='bubbles'){x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.2*s;for(let i=0;i<14;i++){x.beginPath();x.arc(a+r()*w,b+r()*h,(2+r()*6)*s,0,7);x.stroke()}}
  else if(d==='confetti'){const C=['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff8fab'];for(let i=0;i<34;i++){x.save();x.translate(a+r()*w,b+r()*h);x.rotate(r()*6.3);x.fillStyle=C[i%C.length];x.globalAlpha=.6;x.fillRect(-2*s,-1*s,4*s,2*s);x.restore()}}
  x.restore()}
const V8SE={wings:'🪽',hearts:'💖',cat:'🐱',bow:'🎀',flower:'🌸',fire:'🔥',star:'⭐',crown:'👑'};
vipCanvas=function(w,fk,ttl,ov){const v=vipOf(w),F=(ov&&ov.F)||VIPF[fk||v.f]||VIPF.gold,s=2,name=charLabel(w),bdg=ov&&ov.badge!=null?ov.badge:v.badge,badge=bdg||`${F.e} ${v.dev?'DEV':v.gift?'VIP '+v.lv:'♡'}`,title=ttl!=null?ttl:v.title,c=document.createElement('canvas'),x=c.getContext('2d');
  const fam=V8F[F.font]||V8F.modern,it=F.font==='hand'?'italic ':'',fN=`${it}700 ${30*s}px ${fam}`,fB=`800 ${19*s}px ${fam}`,fT=`${it}600 ${17*s}px ${fam}`;
  x.font=fN;const nw=x.measureText(name).width;x.font=fB;const bw=x.measureText(badge).width+22*s;x.font=fT;const tw=title?x.measureText(`« ${title} »`).width:0;
  const side=F.side&&F.side!=='crown'?34*s:0,top=F.side==='crown'?24*s:0,pad=7*s+Math.round((F.glow||10)/10*s),BW=Math.ceil(Math.max(nw+bw+48*s,tw+48*s)),W0=Math.min(1400,BW+2*side+2*(pad-7*s)),H0=(title?92:64)*s,H=H0+top+2*(pad-7*s);c.width=W0;c.height=H;
  const bx=side+pad,by=top+pad,bwid=W0-2*side-2*pad,bh=H-top-2*pad,dir=F.dir||'d';
  const g=dir==='h'?x.createLinearGradient(bx,0,bx+bwid,0):dir==='v'?x.createLinearGradient(0,by,0,by+bh):x.createLinearGradient(bx,by,bx+bwid,by+bh);g.addColorStop(0,F.bg[0]);g.addColorStop(1,F.bg[1]);
  const bd=x.createLinearGradient(bx,0,bx+bwid,0);if(F.bd[0]==='rb')['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff595e'].forEach((q,i)=>bd.addColorStop(i/5,q));else{bd.addColorStop(0,F.bd[0]);bd.addColorStop(.5,F.bd[1]);bd.addColorStop(1,F.bd[0])}
  const sh=F.shape||'round';x.shadowColor=F.bd[0]==='rb'?'#ffca3a':F.bd[1];x.shadowBlur=(F.glow!=null?F.glow:10)*s;v8Path(x,bx,by,bwid,bh,24*s,sh);x.fillStyle=g;x.fill();x.shadowBlur=0;
  x.save();v8Path(x,bx,by,bwid,bh,24*s,sh);x.clip();v8Deco(x,F,bx,by,bwid,bh,s);if(F.shine){const gl=x.createLinearGradient(0,by,0,by+bh*.55);gl.addColorStop(0,'rgba(255,255,255,.38)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(bx,by,bwid,bh*.55)}x.restore();
  v8Path(x,bx,by,bwid,bh,24*s,sh);x.lineWidth=(F.bw||4)*s;x.strokeStyle=bd;x.stroke();
  if(F.side){const e=V8SE[F.side]||'',fs=F.side==='crown'?30*s:30*s;x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';x.textBaseline='middle';
    if(F.side==='crown')x.fillText(e,W0/2,top-2*s+pad*.5);else{const cy=by+bh/2;x.fillText(e,side/2+pad*.4,cy);x.save();x.translate(W0-side/2-pad*.4,cy);if(F.side==='wings')x.scale(-1,1);x.fillText(e,0,0);x.restore()}}
  const ox=bx+9*s,y1=by+(title?31*s:bh/2);rrect(x,ox,y1-17*s,bw,34*s,17*s);x.fillStyle=F.bg[0][0]==='#'&&lum49(F.bg[0])>.7?'rgba(255,255,255,.55)':'rgba(0,0,0,.32)';x.fill();x.strokeStyle=bd;x.lineWidth=2*s;x.stroke();
  x.textBaseline='middle';x.font=fB;x.fillStyle=F.sub;x.textAlign='center';x.fillText(badge,ox+bw/2,y1+1*s);x.font=fN;x.textAlign='left';
  if(F.ng){const ng=x.createLinearGradient(ox+bw+12*s,0,ox+bw+12*s+nw,0);ng.addColorStop(0,F.ng[0]);ng.addColorStop(1,F.ng[1]);x.fillStyle=ng}else x.fillStyle=F.fg;x.fillText(name,ox+bw+12*s,y1+2*s);
  if(title){x.font=fT;x.fillStyle=F.sub;x.textAlign='center';x.fillText(`« ${title} »`,W0/2,by+63*s)}c._h0=H0;return c};
vipSprite=function(w){const c=vipCanvas(w),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false})),h=(vipOf(w).title?.36:.26)*(c.height/(c._h0||c.height));sp.scale.set(h*c.width/c.height,h,1);sp.renderOrder=10;return sp};

/* ================= 🌟 đặc quyền ================= */
function v8(){return (S.state&&S.state.vip418)||{}}
function v8Set(p){setState({vip418:p},{silent:true})}
function v8Lv(w){const v=vipOf(w);return v.dev?10:v.gift?v.lv:0}
function v8P(w){return ((v8().p||{})[w])||{}}
const V8PK=[['aura','💫','Hào quang dưới chân nhân vật',1],['gift','🎁','Quà VIP mỗi ngày (xu & 💎 theo cấp)',1],['card','📸','Lưu thẻ khung tên vào album',1],['trail','🌠','Vệt lấp lánh khi đi lại',3],['shout','📣','Loa VIP: chạy chữ trên màn hình người ấy',5],['fx','🎆','Màn ra mắt: pháo hoa + tim bay cho cả hai cùng thấy',7]];
const V8AC=['#ff4d6d','#ffd166','#4cc9f0','#b5179e','#52b788','#ffffff','rb'];
function v8Ok(w,k){const p=V8PK.find(q=>q[0]===k);return p&&v8Lv(w)>=p[3]}
/* hào quang + vệt sáng (hai máy cùng thấy) */
const V8R={aura:{},last:{},t:0};
function v8AuraMesh(col){const g=new THREE.Group(),rb=col==='rb',O={transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false,toneMapped:false},m1=new THREE.MeshBasicMaterial({...O,blending:THREE.NormalBlending,color:rb?'#ff4d6d':col,opacity:.9}),m2=new THREE.MeshBasicMaterial({...O,color:rb?'#4cc9f0':col,opacity:.3});
  const r1=new THREE.Mesh(new THREE.RingGeometry(.52,.66,48),m1),r2=new THREE.Mesh(new THREE.CircleGeometry(.66,48),m2);[r1,r2].forEach(m=>{m.rotation.x=-Math.PI/2;g.add(m)});r1.position.y=.07;r2.position.y=.06;g.userData={r1,rb};return g}
W.ticks.push(dt=>{if(!W.ready||!S.state||!S.me)return;V8R.t+=dt;[[W.meObj,S.me],[W.ptObj,partner()]].forEach(([o,w])=>{if(!o)return;const P=v8P(w),want=P.aura&&v8Ok(w,'aura')&&o.visible?P.aura:'';let a=o.userData.aura8;
  if(a&&a.userData.col!==want){o.remove(a);a.traverse(m=>{m.geometry&&m.geometry.dispose();m.material&&m.material.dispose()});a=o.userData.aura8=null}
  if(want&&!a){a=v8AuraMesh(want);a.userData.col=want;o.add(a);o.userData.aura8=a}
  if(a){a.rotation.y+=dt*.8;const k=.7+.3*Math.sin(V8R.t*3);a.userData.r1.material.opacity=k;if(a.userData.rb)a.userData.r1.material.color.setHSL((V8R.t*.15)%1,.8,.6)}
  const tr=P.trail&&v8Ok(w,'trail')&&o.visible?P.trail:'';if(!tr)return;const wp=new THREE.Vector3();o.getWorldPosition(wp);const l=V8R.last[w];if(!l){V8R.last[w]=wp.clone();return}
  if(wp.distanceTo(l)>.7){V8R.last[w]=wp.clone();try{puff(wp.x,wp.y+.25,wp.z,tr,1,.26)}catch(e){}}})});
/* loa VIP & màn ra mắt */
function v8ShowShout(sh){if(!sh||!sh.txt)return;const old=document.getElementById('shout418');if(old)old.remove();const F=VIPF[vipOf(sh.by).f]||VIPF.gold,el=document.createElement('div');el.id='shout418';el.className='shout418';
  el.style.background=`linear-gradient(90deg,${F.bg[0]},${F.bg[1]})`;el.style.color=F.fg;el.style.borderColor=F.bd[0]==='rb'?'#ffca3a':F.bd[1];el.innerHTML=`<span>📣 <b>${esc(charLabel(sh.by))}</b>: ${esc(sh.txt)}</span>`;document.body.appendChild(el);setTimeout(()=>el.remove(),11000)}
function v8RunFx(f){try{sfx('fanfare')}catch(e){}if(S.tab==='house'&&W.ready){try{fireworks(4)}catch(e){}const o=f.by===S.me?W.meObj:W.ptObj;if(o){const p=new THREE.Vector3();o.getWorldPosition(p);for(let i=0;i<4;i++)setTimeout(()=>{try{puff(p.x,p.y+1.6,p.z,['💖','✨','👑','🌟'][i],3,.4)}catch(e){}},i*350)}}
  toast(`🎆 ${charLabel(f.by)} vừa ra mắt với khung VIP!`)}
setInterval(()=>{if(!S.state||!S.me)return;const d=v8();const sh=d.shout;if(sh&&sh.id&&ls.get('sh418','')!==sh.id&&Date.now()-sh.t<60000){ls.set('sh418',sh.id);v8ShowShout(sh)}
  const f=d.fx;if(f&&f.id&&ls.get('fx418','')!==f.id&&Date.now()-f.t<60000){ls.set('fx418',f.id);v8RunFx(f)}},1500);
function v8Gift(){const me=S.me,lv=v8Lv(me);if(!lv){toast('Cần khung VIP để nhận quà');return}if(((v8().daily||{})[me])===todayKey()){toast('🎁 Hôm nay nhận rồi — mai quay lại nhé');return}
  const xu=vipOf(me).dev?2000:300*lv,gm=vipOf(me).dev?20:2*lv;v8Set({daily:{[me]:todayKey()}});addCoins(xu);setState({gems:(S.state.gems||0)+gm},{silent:true});try{renderTop()}catch(e){}sfx('fanfare');toast(`🎁 Quà VIP: +${xu.toLocaleString('vi-VN')} xu · +${gm} 💎`)}
function v8Card(){try{const c=vipCanvas(S.me),img=c.toDataURL('image/png');S.B.col('photos').add({from:S.me,t:Date.now(),img,cap:'🏷️ Thẻ khung tên của '+charLabel(S.me)}).then(()=>toast('📸 Đã lưu thẻ khung tên vào album')).catch(()=>toast('Chưa lưu được'))}catch(e){toast('Chưa lưu được')}}
function v8PerkHtml(w){const lv=v8Lv(w),P=v8P(w),dev=vipOf(w).dev;
  return `<div class="fg-card col v8pk"><b>🌟 Đặc quyền ${dev?'Người sáng tạo':'VIP '+lv}</b>
   <div class="v8lv">${V8PK.map(([k,e,n,l])=>`<div class="v8r ${lv>=l?'':'off'}"><span>${e}</span><span class="sp">${n}</span><span class="pill sm">${lv>=l?'✓':'VIP '+l+'+'}</span></div>`).join('')}</div>
   ${lv>=1?`<div class="lbl">💫 Hào quang</div><div class="row" style="gap:6px;flex-wrap:wrap"><button class="chip ${!P.aura?'on':''}" data-v8a="">Tắt</button>${V8AC.map(c=>`<button class="chip v8c ${P.aura===c?'on':''}" data-v8a="${c}" style="${c==='rb'?'background:linear-gradient(90deg,#ff595e,#ffca3a,#8ac926,#1982c4,#6a4c93)':'background:'+c}" aria-label="Màu ${c}"></button>`).join('')}</div>`:''}
   ${lv>=3?`<div class="lbl">🌠 Vệt khi đi</div><div class="row" style="gap:6px;flex-wrap:wrap">${['','✨','💖','🌸','⭐','❄️','🔥','🫧','🎵'].map(e=>`<button class="chip ${P.trail===e||(!P.trail&&!e)?'on':''}" data-v8t="${e}">${e||'Tắt'}</button>`).join('')}</div>`:''}
   <div class="row" style="gap:6px;flex-wrap:wrap">${lv>=1?`<button class="btn sm" data-v8="gift">🎁 Nhận quà hôm nay</button><button class="btn ghost sm" data-v8="card">📸 Lưu thẻ vào album</button>`:''}${lv>=7?'<button class="btn ghost sm" data-v8="fx">🎆 Ra mắt</button>':''}</div>
   ${lv>=5?`<form class="row" id="v8Sh" style="gap:6px"><input id="v8ShT" maxlength="80" placeholder="📣 Loa VIP — chữ chạy trên màn hình ${esc(nm(partner()))}…" style="flex:1"><button class="btn sm" type="submit">📣</button></form>`:''}
   ${lv?'':`<div class="mu sm">Nhà phát triển ${esc(nm(devW()))} tặng VIP để mở đặc quyền; cấp càng cao càng nhiều quyền.</div>`}</div>`}
function v8PerkBind(b,re){b.querySelectorAll('[data-v8a]').forEach(x=>x.onclick=()=>{v8Set({p:{[S.me]:{aura:x.dataset.v8a}}});sfx('tap');toast(x.dataset.v8a?'💫 Đã bật hào quang':'Đã tắt hào quang');re()});
  b.querySelectorAll('[data-v8t]').forEach(x=>x.onclick=()=>{v8Set({p:{[S.me]:{trail:x.dataset.v8t}}});sfx('tap');re()});
  b.querySelectorAll('[data-v8]').forEach(x=>x.onclick=()=>{const k=x.dataset.v8;if(k==='gift'){v8Gift();re()}else if(k==='card')v8Card();else if(k==='fx'){const l=v8().fx;if(l&&Date.now()-l.t<30000){toast('Chờ chút rồi ra mắt tiếp nhé');return}closeSheet();v8Set({fx:{id:uid(),by:S.me,t:Date.now()}})}});
  const f=b.querySelector('#v8Sh');if(f)f.onsubmit=e=>{e.preventDefault();const t=b.querySelector('#v8ShT').value.trim();if(!t)return;const l=v8().shout;if(l&&l.by===S.me&&Date.now()-l.t<45000){toast('📣 Loa nghỉ 45 giây giữa hai lần phát');return}v8Set({shout:{id:uid(),by:S.me,txt:t.slice(0,80),t:Date.now()}});b.querySelector('#v8ShT').value='';toast('📣 Đã phát loa VIP')}}

/* ================= 🎨 bảng tự thiết kế ================= */
const D8={who:'',cs:null,badge:'',title:''};
function d8Rand(){const r=()=>'#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0'),pk=L=>L[Math.floor(Math.random()*L.length)],bg0=r();const light=lum49(bg0)>.6;
  return {n:'Ngẫu nhiên',e:pk(['💖','👑','🌸','✨','🐰','🦋','🔥','💎','🌙','🍓']),bg:[bg0,r()],bd:Math.random()<.2?['rb']:['#ffffff',r()],fg:light?'#2b2d42':'#ffffff',sub:light?'#6a0f2f':'#ffe5ec',shape:pk(V8.SH),deco:pk(V8.DE),side:pk(V8.SI),font:pk(V8.FO),dir:pk(V8.DI),bw:2+Math.floor(Math.random()*5),glow:Math.floor(Math.random()*30),shine:Math.random()<.5?1:undefined}}
function openDesign418(who){const me=S.me,pt=partner(),dev=isDev();D8.who=who&&dev?who:me;const w=D8.who,v=vipOf(w),c=tg49(w)||{};D8.cs={...(VIPF[v.f]||VIPF.gold)};delete D8.cs.devOnly;delete D8.cs.vip;D8.badge=c.badge||'';D8.title=v.title||'';d8Open()}
function d8Open(){const F=D8.cs,w=D8.who,me=S.me,pt=partner(),dev=isDev(),col=(id,v,l)=>`<label class="d8c"><input type="color" id="${id}" value="${HEX49.test(v||'')?v:'#ffffff'}"><span>${l}</span></label>`,
  chips=(k,L,N)=>`<div class="g-chips d8w">${L.map(x=>`<button class="chip ${(F[k]||L[0])===x?'on':''}" data-d8k="${k}" data-d8v="${x}">${N[x]}</button>`).join('')}</div>`,rb=F.bd[0]==='rb';
  openSheet('🎨 Tự thiết kế khung tên',`<div class="tg49pv"><img id="d8Pv" alt="Xem trước"></div>
   ${dev?`<div class="g-chips"><button class="chip ${w===me?'on':''}" data-d8w="${me}">Khung của tôi</button><button class="chip ${w===pt?'on':''}" data-d8w="${pt}">🎁 Thiết kế tặng ${esc(nm(pt))}</button></div>`:''}
   <div class="fg-card col"><b>✍️ Thiết kế theo lời</b><div class="row" style="gap:6px"><input id="d8Q" maxlength="200" placeholder="vd: neon tím phát sáng, cánh thiên thần, có tim, chữ viết tay" style="flex:1"><button class="btn sm" id="d8Go">✨</button></div>
     <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="d8R">🎲 Ngẫu nhiên</button><select id="d8From" style="flex:1;min-width:150px"><option value="">Bắt đầu từ mẫu có sẵn…</option>${Object.entries(VIPF).filter(([k,f])=>!k.startsWith('my_')&&(!f.devOnly||dev)).map(([k,f])=>`<option value="${k}">${f.e} ${esc(f.n)}</option>`).join('')}</select></div></div>
   <div class="fg-card col"><b>🖌️ Màu sắc</b><div class="d8g">${col('d8b0',F.bg[0],'Nền 1')}${col('d8b1',F.bg[1],'Nền 2')}${col('d8d0',rb?'#ffffff':F.bd[0],'Viền 1')}${col('d8d1',rb?'#ffffff':F.bd[1],'Viền 2')}${col('d8fg',F.fg,'Tên')}${col('d8sb',F.sub,'Huy hiệu & danh hiệu')}</div>
     <label class="row sm md-tg"><input type="checkbox" id="d8rb" ${rb?'checked':''}><span>🌈 Viền cầu vồng</span></label><label class="row sm md-tg"><input type="checkbox" id="d8ng" ${F.ng?'checked':''}><span>Tên chữ chuyển màu</span></label>${F.ng?col('d8n1',F.ng[1],'Màu cuối của tên'):''}
     <label class="row sm md-tg"><input type="checkbox" id="d8sh" ${F.shine?'checked':''}><span>✨ Lớp bóng kính</span></label><div class="lbl">Hướng màu nền</div>${chips('dir',V8.DI,V8N.dir)}</div>
   <div class="fg-card col"><b>📐 Hình dáng & viền</b>${chips('shape',V8.SH,V8N.shape)}<label class="row sm">Độ dày viền <input type="range" id="d8bw" min="1" max="10" value="${F.bw||4}" style="flex:1"></label><label class="row sm">Phát sáng <input type="range" id="d8gl" min="0" max="40" value="${F.glow!=null?F.glow:10}" style="flex:1"></label></div>
   <div class="fg-card col"><b>🎀 Trang trí</b><div class="lbl">Hoạ tiết bên trong</div>${chips('deco',V8.DE,V8N.deco)}<div class="lbl">Hai bên / trên đầu</div>${chips('side',V8.SI,V8N.side)}<div class="lbl">Phông chữ</div>${chips('font',V8.FO,V8N.font)}</div>
   <div class="fg-card col"><b>🔤 Chữ</b><div class="field"><label for="d8e">Biểu tượng mẫu</label><input id="d8e" maxlength="4" value="${esc(F.e||'')}"></div><div class="field"><label for="d8bd">Huy hiệu bên trái tên (để trống = mặc định)</label><input id="d8bd" maxlength="16" value="${esc(D8.badge)}" placeholder="vd: 👑 Nữ hoàng"></div>
     <div class="field"><label for="d8t">Danh hiệu dưới tên</label><input id="d8t" maxlength="26" value="${esc(D8.title)}" placeholder="vd: Người yêu số 1"></div><div class="field"><label for="d8n">Tên mẫu</label><input id="d8n" maxlength="20" value="${esc(F.n||'Mẫu của tôi')}"></div></div>
   <button class="btn" id="d8Save">💾 ${w===me?'Lưu & dùng khung này':'🎁 Tặng khung này cho '+esc(nm(pt))}</button><button class="btn ghost" id="d8Tag">🏷️ Mở Xưởng danh hiệu (AI, nhiều danh hiệu)</button>`,b=>{
   const q=s=>b.querySelector(s),pv=()=>{try{q('#d8Pv').src=vipCanvas(D8.who,null,D8.title,{F:cleanCs49(D8.cs)||D8.cs,badge:D8.badge}).toDataURL()}catch(e){}};pv();const re=()=>{const y=b.closest('.sheet')&&b.closest('.sheet').scrollTop;d8Open();setTimeout(()=>{const sh=document.querySelector('.sheet');if(sh&&y!=null)sh.scrollTop=y},0)};
   const bind=(id,f,ev='input')=>{const e=q('#'+id);if(e)e.addEventListener(ev,()=>{f(e);pv()})};
   bind('d8b0',e=>F.bg=[e.value,F.bg[1]]);bind('d8b1',e=>F.bg=[F.bg[0],e.value]);bind('d8d0',e=>{if(F.bd[0]!=='rb')F.bd=[e.value,F.bd[1]]});bind('d8d1',e=>{if(F.bd[0]!=='rb')F.bd=[F.bd[0],e.value]});
   bind('d8fg',e=>{F.fg=e.value;if(F.ng)F.ng=[e.value,F.ng[1]]});bind('d8sb',e=>F.sub=e.value);bind('d8n1',e=>F.ng=[F.fg,e.value]);bind('d8bw',e=>F.bw=+e.value);bind('d8gl',e=>F.glow=+e.value);
   bind('d8rb',e=>{F.bd=e.checked?['rb']:[q('#d8d0').value,q('#d8d1').value]},'change');bind('d8ng',e=>{F.ng=e.checked?[F.fg,'#ffd166']:undefined;re()},'change');bind('d8sh',e=>F.shine=e.checked?1:undefined,'change');
   bind('d8e',e=>F.e=e.value.trim()||'💖');bind('d8bd',e=>D8.badge=e.value.trim());bind('d8t',e=>D8.title=e.value.trim());bind('d8n',e=>F.n=e.value.trim()||'Mẫu của tôi');
   b.querySelectorAll('[data-d8k]').forEach(x=>x.onclick=()=>{F[x.dataset.d8k]=x.dataset.d8v;b.querySelectorAll(`[data-d8k="${x.dataset.d8k}"]`).forEach(y=>y.classList.toggle('on',y===x));pv()});
   b.querySelectorAll('[data-d8w]').forEach(x=>x.onclick=()=>openDesign418(x.dataset.d8w));
   q('#d8R').onclick=()=>{D8.cs=d8Rand();re()};q('#d8From').onchange=e=>{const k=e.target.value;if(!k)return;D8.cs={...VIPF[k]};delete D8.cs.devOnly;delete D8.cs.vip;re()};
   q('#d8Go').onclick=()=>{const t=q('#d8Q').value.trim();if(!t)return;const o=localTag49(t),x=v8Words(t);if(o.title&&Object.keys(v8Words(o.title)).length)delete o.title;if(o.style)D8.cs={...D8.cs,...o.style};Object.assign(D8.cs,x);if(o.badge)D8.badge=o.badge;if(o.title)D8.title=o.title;toast(Object.keys(x).length||o.style?'✨ Đã dựng theo lời bạn':'🤔 Chưa hiểu — thử: “neon hồng, cánh thiên thần, tim, viết tay”');re()};
   q('#d8Q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();q('#d8Go').click()}};
   q('#d8Save').onclick=()=>{const cs=cleanCs49(D8.cs);if(D8.who===S.me){tgApply49({style:cs,badge:D8.badge,title:D8.title||undefined},true);toast('🏷️ Đã dùng khung mới')}
     else{const c=tg49(D8.who)||{},sv=[{id:uid(),cs,t:Date.now()},...(c.saved||[])].slice(0,8),L=D8.title?[D8.title,...(c.titles||[]).filter(x=>x!==D8.title)].slice(0,12):c.titles;
       setState({tag49:{[D8.who]:{on:true,f:'my',cs,saved:sv,badge:D8.badge||c.badge||'',...(L?{titles:L,ti:0}:{})}}},{silent:true});try{sendNote(`🎨 ${nm(S.me)} vừa thiết kế khung tên “${cs.n}” tặng bạn 💝 (đổi lại ở ⋯ → Khung tên & danh hiệu)`)}catch(e){}toast(`🎁 Đã tặng khung cho ${nm(D8.who)}`)}
     sfx('fanfare');try{puff(LV.me.x,2.3,LV.me.z,'✨',8,.5)}catch(e){}closeSheet()};
   q('#d8Tag').onclick=()=>{closeSheet();setTimeout(openTag49,60)}})}
/* hiểu thêm từ khoá kiểu dáng */
function v8Words(q){const t=' '+q.toLowerCase().normalize('NFC')+' ',o={},has=re=>re.test(t);
  if(has(/viên thuốc|bo tròn hết|tròn trịa/))o.shape='pill';else if(has(/vuông/))o.shape='square';else if(has(/cắt góc|góc cạnh|kim cương cắt/))o.shape='cut';else if(has(/gợn sóng|lượn sóng|sóng/))o.shape='wave';
  if(has(/kim tuyến|nhũ|glitter/))o.deco='glitter';else if(has(/lấp lánh|long lanh/))o.deco='sparkle';else if(has(/hoa giấy|confetti|tiệc/))o.deco='confetti';else if(has(/bong bóng|bọt/))o.deco='bubbles';else if(has(/tuyết|giáng sinh|noel/))o.deco='snow';else if(has(/cánh hoa|hoa rơi|anh đào/))o.deco='petals';else if(has(/ tim|trái tim/))o.deco='hearts';else if(has(/ sao|ngân hà|vũ trụ/))o.deco='stars';
  if(has(/cánh thiên thần|đôi cánh| cánh /))o.side='wings';else if(has(/vương miện|nữ hoàng|hoàng gia/))o.side='crown';else if(has(/tai mèo| mèo/))o.side='cat';else if(has(/ nơ|ruy băng/))o.side='bow';else if(has(/ lửa|rực cháy/))o.side='fire';else if(has(/hai bên.*hoa|hoa hai bên/))o.side='flower';else if(has(/tim hai bên/))o.side='hearts';
  if(has(/viết tay|uốn lượn|thư pháp/))o.font='hand';else if(has(/cổ điển|sang trọng|quý tộc/))o.font='serif';else if(has(/dễ thương|cute|tròn/))o.font='round';else if(has(/máy đánh chữ|công nghệ|hacker/))o.font='mono';
  if(has(/neon|phát sáng|rực sáng|toả sáng/))o.glow=30;if(has(/không phát sáng|tắt sáng/))o.glow=0;if(has(/bóng kính|bóng loáng|gương/))o.shine=1;
  if(has(/viền dày/))o.bw=7;if(has(/viền mỏng/))o.bw=2;if(has(/chữ chuyển màu|tên chuyển màu|gradient/))o.ng=['#ffffff','#ffd166'];if(has(/dọc/))o.dir='v';if(has(/ngang/))o.dir='h';return o}
(function(){const _a=aiTag49;aiTag49=async function(q){const o=await _a.apply(this,arguments),x=v8Words(q);if(o.src==='local'&&o.title&&Object.keys(v8Words(o.title)).length)delete o.title;if(Object.keys(x).length){const base=o.style||{...(VIPF[vipOf(S.me).f]||VIPF.gold)};delete base.devOnly;delete base.vip;o.style={...base,...x};if(!o.say||/Chưa hiểu/.test(o.say))o.say='✨ Đã dựng kiểu khung theo lời bạn'}return o}})();

/* ================= lối vào ================= */
(function(){const _o=openTag49;openTag49=function(){_o.apply(this,arguments);const b=document.getElementById('sheetBody');if(!b||b.querySelector('#d8Open'))return;const pv=b.querySelector('.tg49pv');if(!pv)return;
  const r=document.createElement('div');r.className='row';r.style.gap='6px';r.innerHTML='<button class="btn sm" id="d8Open" style="flex:1">🎨 Tự thiết kế chi tiết</button><button class="btn ghost sm" id="d8Pk" style="flex:1">🌟 Đặc quyền VIP</button>';pv.after(r);
  r.querySelector('#d8Open').onclick=()=>{closeSheet();setTimeout(()=>openDesign418(),60)};r.querySelector('#d8Pk').onclick=()=>{closeSheet();setTimeout(openPerk418,60)}}})();
function openPerk418(){openSheet('🌟 Đặc quyền VIP',v8PerkHtml(S.me),b=>v8PerkBind(b,()=>setTimeout(openPerk418,60)))}
(function(){const _r=dvRender;dvRender=function(){_r.apply(this,arguments);const b=document.getElementById('dvBody');if(!b||!S.state)return;const dev=isDev(),pt=partner();
  if(DV.tab==='vip'&&vipOf(S.me).ok&&!b.querySelector('#d8In')){const d=document.createElement('div');d.id='d8In';d.className='col';d.style.gap='8px';
    d.innerHTML=`<div class="row" style="gap:6px"><button class="btn sm" data-d8i="me" style="flex:1">🎨 Tự thiết kế khung</button><button class="btn ghost sm" data-d8i="tag" style="flex:1">🏷️ Xưởng danh hiệu (AI)</button></div>${v8PerkHtml(S.me)}`;
    const ref=b.querySelector('.vp-grid')||b.lastElementChild;(b.querySelector('label.row')||ref).before(d);v8PerkBind(d,()=>setTimeout(dvRender,60));
    d.querySelectorAll('[data-d8i]').forEach(x=>x.onclick=()=>{closeSheet();setTimeout(()=>x.dataset.d8i==='me'?openDesign418():openTag49(),60)})}
  if(DV.tab==='perk'&&dev&&!b.querySelector('#d8Cr')){const d=document.createElement('div');d.id='d8Cr';d.className='fg-card col';const pv=vipOf(pt);
    d.innerHTML=`<b>🌟 Đặc quyền Người sáng tạo</b><div class="mu sm">Khung “Người sáng tạo” độc quyền, mọi đặc quyền VIP cấp 10, quà 2.000 xu + 20 💎 mỗi ngày, thiết kế khung tặng người ấy.</div>
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" data-d8c="gift">🎨 Thiết kế khung tặng ${esc(nm(pt))}</button><button class="btn ghost sm" data-d8c="me">🎨 Khung của tôi</button><button class="btn ghost sm" data-d8c="use">🌟 Dùng khung Người sáng tạo</button>
      <button class="btn ghost sm" data-d8c="max">⬆️ VIP 10 cho ${esc(nm(pt))}</button><button class="btn ghost sm" data-d8c="pk">💫 Hào quang, loa, ra mắt…</button></div><div class="mu sm">${esc(nm(pt))}: ${pv.gift?'VIP '+pv.lv:'chưa có VIP'}</div>`;
    const cards=b.querySelectorAll('.fg-card');(cards[0]||b.lastElementChild).before(d);
    d.querySelectorAll('[data-d8c]').forEach(x=>x.onclick=()=>{const k=x.dataset.d8c;if(k==='gift'){closeSheet();setTimeout(()=>openDesign418(pt),60)}else if(k==='me'){closeSheet();setTimeout(()=>openDesign418(),60)}else if(k==='pk'){closeSheet();setTimeout(openPerk418,60)}
      else if(k==='use'){setState({tag49:{[S.me]:{on:true,f:'creator'}},vip:{[S.me]:{f:'creator',on:true}}},{silent:true});sfx('fanfare');toast('🌟 Đã dùng khung Người sáng tạo')}
      else if(k==='max'){setState({vip:{[pt]:{ok:true,lv:10,on:true}}},{silent:true});try{sendNote(`👑 ${nm(S.me)} vừa nâng bạn lên VIP 10 — mở hết đặc quyền! (⋯ → Khung tên & danh hiệu → 🌟)`)}catch(e){}toast(`⬆️ ${nm(pt)} đã là VIP 10`);setTimeout(dvRender,80)}})}}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['🎨','Tự thiết kế khung tên','thiet ke khung ten vip custom mau sac vien',()=>openDesign418()],['🌟','Đặc quyền VIP','dac quyen vip hao quang loa qua moi ngay ra mat',()=>openPerk418()]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
