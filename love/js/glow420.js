/* ================= 4.20: 💫 Hào quang & vệt sáng ĐÔI — cả hai cùng dùng, nhiều kiểu, nhiều màu, chủ đề cặp đôi =================
   · Hào quang & vệt lấp lánh mở cho CẢ HAI người (không cần cấp VIP).
   · 8 kiểu hào quang × 25 màu chính × màu phụ; vệt khi đi: chọn tới 3 hình xen kẽ, độ dày, cỡ.
   · 20 chủ đề đôi phối sẵn (mỗi người một nửa hợp nhau) — thả ❤️ để cùng chọn, “💌 Rủ người ấy” để người kia đồng ý là đổi cả hai.
   · Chỉnh được cho người ấy (người ấy nhận thông báo). */
const G20={cw:'',tex:{},t:0,last:{},k:{}};
const G20C=['#ff4d6d','#ff8fab','#ffafcc','#c9184a','#ff6b35','#f77f00','#ffd166','#ffd700','#fff3b0','#b9fbc0','#52b788','#2d6a4f','#80ffdb','#4cc9f0','#00b4d8','#3a86ff','#a9d6ff','#cdb4db','#c77dff','#7b2cbf','#b5179e','#ffffff','#adb5bd','#222222','rb'];
const G20S=[['ring','⭕ Vòng sáng'],['double','🪐 Vòng đôi'],['hearts','💞 Tim xoay'],['stars','✨ Sao bay'],['petals','🌸 Cánh hoa'],['pulse','🌊 Sóng toả'],['pillar','🔆 Cột sáng'],['magic','🔯 Vòng phép']];
const G20T=['✨','💖','💗','💕','🌸','🍀','🍃','🌼','⭐','🌟','🌙','☀️','❄️','🔥','⚡','💧','🫧','🎵','🎶','🦋','🐾','💎','🍬','🍓','🎀','💌','🌈','🪷','🧧','🎄','🦇','💠','🐚','👑'];
/* chủ đề đôi: [khoá, tên, mô tả, người 1, người 2] — mỗi người: [màu, màu phụ, kiểu, vệt] */
const G20TH=[
 ['love','💞 Đôi tim hồng','Hồng ngọt ngào, tim xoay quanh chân',['#ff4d6d','#ffafcc','hearts','💖✨'],['#ff8fab','#ffd6e0','hearts','💗✨']],
 ['sunmoon','☀️🌙 Mặt trời & Mặt trăng','Một người rực vàng, một người dịu bạc',['#ffd166','#ff6b35','stars','☀️✨'],['#a9d6ff','#cdb4db','magic','🌙⭐']],
 ['fireice','🔥❄️ Lửa & Băng','Cột sáng đỏ cam và xanh băng',['#ff6b35','#ffd166','pillar','🔥'],['#4cc9f0','#ffffff','pillar','❄️']],
 ['spring','🌸🍀 Mùa xuân','Cánh hoa hồng và lá xanh non',['#ffafcc','#ffd6e0','petals','🌸'],['#b9fbc0','#52b788','petals','🍀🍃']],
 ['ocean','🌊 Biển xanh','Sóng toả, bong bóng và vỏ sò',['#00b4d8','#80ffdb','pulse','🫧💧'],['#48cae4','#a9d6ff','pulse','🐚🫧']],
 ['galaxy','🌌 Ngân hà','Vòng phép tím xanh, sao lấp lánh',['#7b2cbf','#4cc9f0','magic','⭐🌟'],['#3a0ca3','#c77dff','magic','🌟✨']],
 ['royal','👑 Hoàng gia','Vàng kim và pha lê',['#ffd700','#fff3b0','double','👑✨'],['#ffffff','#ffd700','double','💎✨']],
 ['rainbow','🌈 Cầu vồng','Đổi màu liên tục cả hai',['rb','#ffffff','ring','🌈✨'],['rb','#ffffff','stars','🦋✨']],
 ['candy','🍬 Kẹo ngọt','Pastel hồng – xanh',['#ff99c8','#a9def9','hearts','🍬🍓'],['#a9def9','#ff99c8','hearts','🍬🎀']],
 ['dark','🖤 Bóng đêm ngầu','Đỏ thẫm và đen huyền bí',['#c9184a','#222222','double','🦇'],['#7b2cbf','#222222','magic','🖤✨']],
 ['music','🎵 Giai điệu','Nốt nhạc bay theo bước chân',['#c77dff','#ffafcc','pulse','🎵'],['#80ffdb','#a9d6ff','pulse','🎶']],
 ['butterfly','🦋 Bướm mộng mơ','Tím nhạt, xanh nhạt, bướm bay',['#cdb4db','#ffc8dd','petals','🦋'],['#bde0fe','#a2d2ff','petals','🦋✨']],
 ['xmas','🎄 Giáng sinh','Đỏ – xanh, tuyết rơi',['#e63946','#ffffff','stars','🎄❄️'],['#2a9d8f','#ffffff','stars','❄️⭐']],
 ['tet','🧧 Tết đoàn viên','Đỏ may mắn, vàng mai',['#e5383b','#ffd166','double','🧧'],['#ffd166','#e5383b','petals','🌼']],
 ['pets','🐾 Chó & Mèo','Dấu chân dễ thương',['#ffb4a2','#ffd6a5','ring','🐾'],['#a0c4ff','#bdb2ff','ring','🐾']],
 ['cyber','⚡ Cyberpunk','Neon hồng – lam, sóng điện',['#f72585','#4cc9f0','pulse','⚡'],['#4cc9f0','#f72585','pulse','💠']],
 ['nature','🌿 Thiên nhiên','Lá xanh và hoa cúc vàng',['#52b788','#b9fbc0','petals','🍃'],['#ffd166','#fff3b0','petals','🌼']],
 ['crystal','💎 Pha lê','Trong veo, lấp lánh',['#e0fbfc','#a9d6ff','stars','💎'],['#ffffff','#cdb4db','stars','✨']],
 ['sakura','🪷 Sen & Anh đào','Nhẹ nhàng kiểu Á Đông',['#ffafcc','#ffffff','magic','🪷'],['#ffc8dd','#ffffff','petals','🌸']],
 ['letter','💌 Thư tình','Phong thư và trái tim bay',['#ff4d6d','#fff3b0','ring','💌'],['#ff8fab','#fff3b0','ring','💕']]];
/* ---------- mở cho cả hai, không cần VIP ---------- */
(function(){V8PK.forEach(p=>{if(p[0]==='aura'||p[0]==='trail')p[3]=0});const _o=v8Ok;v8Ok=function(w,k){if(k==='aura'||k==='trail')return true;return _o.apply(this,arguments)};
  const _p=v8P;v8P=function(w){G20.cw=w;const P=_p(w);return {...P,trail:''}}})();
function g20P(w){return ((v8().p||{})[w])||{}}
function g20Tr(P){return arEmo420(P.tr!=null?P.tr:(P.trail||''))}
function arEmo420(s){return String(s||'').match(/\p{Extended_Pictographic}️?(‍\p{Extended_Pictographic}️?)*/gu)||[]}
function g20Key(P){return [P.aura||'',P.as||'ring',P.a2||''].join('|')}
/* ---------- hoạ tiết vẽ bằng canvas ---------- */
function g20Tex(sh,col){const k=sh+col;if(G20.tex[k])return G20.tex[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),m=64;x.fillStyle=col;x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=14;
  if(sh==='heart')v8Heart(x,m,m+8,46);else if(sh==='star')v8Star4(x,m,m,52);
  else if(sh==='petal'){x.beginPath();x.ellipse(m,m,24,52,0,0,7);x.fill();x.globalAlpha=.5;x.fillStyle='#fff';x.beginPath();x.ellipse(m,m-14,8,22,0,0,7);x.fill()}
  else if(sh==='fade'){const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,.95)');x.shadowBlur=0;x.fillStyle=g;x.fillRect(0,0,128,128)}
  else if(sh==='magic'){c.width=c.height=256;const y=c.getContext('2d'),M=128;y.strokeStyle=col;y.shadowColor=col;y.shadowBlur=10;y.lineWidth=5;[118,100,58].forEach(r=>{y.beginPath();y.arc(M,M,r,0,7);y.stroke()});y.lineWidth=3;
    const st=(n,r,s)=>{y.beginPath();for(let i=0;i<=n;i++){const a=i*s*Math.PI*2/n-Math.PI/2;y[i?'lineTo':'moveTo'](M+Math.cos(a)*r,M+Math.sin(a)*r)}y.stroke()};st(6,100,2);st(6,58,1);
    for(let i=0;i<12;i++){const a=i*Math.PI/6;y.save();y.translate(M+Math.cos(a)*109,M+Math.sin(a)*109);y.rotate(a);y.fillStyle=col;y.fillRect(-3,-5,6,10);y.restore()}}
  const t=new THREE.CanvasTexture(c);G20.tex[k]=t;return t}
/* ---------- dựng hào quang theo kiểu ---------- */
(function(){const _m=v8AuraMesh;v8AuraMesh=function(col){const P=g20P(G20.cw),st=P.as||'ring',rb=col==='rb',c1=rb?'#ff4d6d':col,c2=P.a2||(rb?'#4cc9f0':col);
  if(st==='ring'&&!P.a2){const g=_m.apply(this,arguments);g.userData.key=g20Key(P);return g}
  const g=new THREE.Group(),O={transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.NormalBlending,fog:false,toneMapped:false},parts=[],U={rb,parts,st,key:g20Key(P)};
  const mat=(c,o)=>new THREE.MeshBasicMaterial({...O,color:c,opacity:o});
  const flat=(geo,m,y)=>{const me=new THREE.Mesh(geo,m);me.rotation.x=-Math.PI/2;me.position.y=y;g.add(me);return me};
  const spr=(sh,c,s,data)=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:g20Tex(sh,c),transparent:true,depthWrite:false,fog:false,toneMapped:false}));p.scale.set(s,s,s);p.userData=data;g.add(p);parts.push(p);return p};
  if(st==='magic'){U.r1=flat(new THREE.CircleGeometry(.95,48),new THREE.MeshBasicMaterial({...O,map:g20Tex('magic',c1),color:'#ffffff',opacity:.9}),.07);flat(new THREE.CircleGeometry(.7,48),mat(c2,.22),.06)}
  else{U.r1=flat(new THREE.RingGeometry(st==='double'?.5:.56,.66,48),mat(c1,.9,1),.07);flat(new THREE.CircleGeometry(.66,48),mat(c2,st==='pillar'?.2:.32),.06)}
  if(st==='double'){const o=flat(new THREE.RingGeometry(.76,.82,48),mat(c2,.85,1),.075);o.userData={spin:-2.2};parts.push(o)}
  if(st==='hearts')for(let i=0;i<6;i++)spr('heart',i%2?c2:c1,.3,{orb:1,a:i*Math.PI/3,r:.72,y:.28,bob:i});
  if(st==='stars')for(let i=0;i<7;i++)spr('star',i%2?c2:c1,.16+.05*(i%3),{orb:1,a:i*.9,r:.45+.07*(i%4),y:.2,climb:i/7});
  if(st==='petals')for(let i=0;i<8;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.3,.56),new THREE.MeshBasicMaterial({...O,map:g20Tex('petal',i%2?c2:c1),color:'#ffffff',opacity:.95}));const a=i*Math.PI/4;p.rotation.set(-Math.PI/2,0,-a);p.position.set(Math.sin(a)*.7,.09,Math.cos(a)*.7);g.add(p)}
  if(st==='pulse')for(let i=0;i<3;i++){const r=flat(new THREE.RingGeometry(.86,.94,48),mat(i%2?c2:c1,.6),.065);r.userData={wave:i/3};parts.push(r)}
  if(st==='pillar'){const cy=new THREE.Mesh(new THREE.CylinderGeometry(.58,.66,2.3,32,1,true),new THREE.MeshBasicMaterial({...O,blending:THREE.AdditiveBlending,map:g20Tex('fade',c1),color:c1,opacity:.75}));cy.position.y=1.15;g.add(cy);U.cyl=cy;
    for(let i=0;i<6;i++)spr('star',c2,.12,{orb:1,a:i*1.05,r:.55,y:0,climb:i/6,fast:1})}
  g.userData=U;return g}})();
/* ---------- chuyển động thêm + vệt khi đi ---------- */
W.ticks.push(dt=>{if(!W.ready||!S.state||!S.me)return;G20.t+=dt;const t=G20.t;[[W.meObj,S.me],[W.ptObj,partner()]].forEach(([o,w])=>{if(!o)return;const P=g20P(w);let a=o.userData.aura8;
  if(a&&a.userData.key!==undefined&&a.userData.key!==g20Key(P)&&P.aura){o.remove(a);a.traverse(m=>{m.geometry&&m.geometry.dispose();m.material&&m.material.dispose()});o.userData.aura8=null;a=null}
  if(a&&a.userData.parts){const U=a.userData;U.parts.forEach(p=>{const d=p.userData;if(d.spin)p.rotation.z+=dt*d.spin;
      if(d.orb){const ang=d.a+t*(d.fast?2.4:1.3);let y=d.y;if(d.bob!=null)y+=Math.sin(t*3+d.bob)*.08;if(d.climb!=null){const c=(d.climb+t*(d.fast?.5:.28))%1;y=.15+c*(d.fast?2.1:1.4);p.material.opacity=1-c}p.position.set(Math.cos(ang)*d.r,y,Math.sin(ang)*d.r)}
      if(d.wave!=null){const c=(d.wave+t*.45)%1,s=.45+c*1.05;p.scale.set(s,s,s);p.material.opacity=.7*(1-c)}
      if(U.rb&&p.material&&p.material.color)p.material.color.setHSL((t*.15+(d.a||d.wave||0)*.1)%1,.85,.62)});if(U.cyl){U.cyl.material.opacity=.55+.2*Math.sin(t*2.4);if(U.rb)U.cyl.material.color.setHSL((t*.15)%1,.85,.6)}}
  const E=g20Tr(P);if(!E.length||!o.visible)return;const wp=new THREE.Vector3();o.getWorldPosition(wp);const l=G20.last[w];if(!l){G20.last[w]=wp.clone();return}
  const gap=[.95,.6,.35][P.td==null?1:P.td],sz=[.2,.28,.4][P.tz==null?1:P.tz];if(wp.distanceTo(l)>gap){G20.last[w]=wp.clone();G20.k[w]=((G20.k[w]||0)+1)%E.length;try{puff(wp.x,wp.y+.25,wp.z,E[G20.k[w]],1,sz)}catch(e){}}})});
/* ---------- lưu & thông báo ---------- */
function g20(){return (S.state&&S.state.glow420)||{}}
function g20Save(w,patch,quiet){const P={...patch};if('tr' in P)P.trail='';v8Set({p:{[w]:P}});if(w!==S.me&&!quiet)setState({glow420:{note:{id:uid(),by:S.me,to:w,txt:`${charLabel(S.me)} vừa chỉnh hào quang & vệt sáng cho bạn 💫`,t:Date.now()}}},{silent:true})}
function g20Apply(th,sw,only){const T=G20TH.find(x=>x[0]===th);if(!T)return;const mk=x=>({aura:x[0],a2:x[1],as:x[2],tr:x[3],trail:'',th}),P={[S.me]:mk(sw?T[4]:T[3])};if(!only)P[partner()]=mk(sw?T[3]:T[4]);v8Set({p:P})}
setInterval(()=>{if(!S.state||!S.me)return;const d=g20(),n=d.note;if(n&&n.id&&n.to===S.me&&n.by!==S.me&&ls.get('g20n','')!==n.id&&Date.now()-n.t<120000){ls.set('g20n',n.id);toast(n.txt,4000)}
  const pr=d.prop;if(pr&&pr.id&&pr.by!==S.me&&pr.st==='wait'&&Date.now()-pr.t<600000&&ls.get('g20p','')!==pr.id&&!document.getElementById('g20i')){const T=G20TH.find(x=>x[0]===pr.th);if(!T)return;
    const el=document.createElement('div');el.id='g20i';el.className='cl413r ar9i';el.innerHTML=`<div class="av">💫</div><div class="sp"><b>${esc(charLabel(pr.by))} rủ dùng chung “${esc(T[1])}”</b><span>${esc(T[2])}</span></div><button class="no" aria-label="Không">✕</button><button class="ok" aria-label="Đồng ý">💞</button>`;
    document.body.appendChild(el);try{sfx('love')}catch(e){}el.querySelector('.ok').onclick=()=>{ls.set('g20p',pr.id);el.remove();g20Apply(pr.th,!pr.sw);setState({glow420:{prop:{...pr,st:'ok'}}},{silent:true});try{if(S.tab==='house')fireworks(2)}catch(e){}toast('💞 Đã đổi cả hai sang “'+T[1]+'”')};
    el.querySelector('.no').onclick=()=>{ls.set('g20p',pr.id);el.remove();setState({glow420:{prop:{...pr,st:'no'}}},{silent:true})}}
  if(pr&&pr.by===S.me&&pr.st!=='wait'&&ls.get('g20r','')!==pr.id){ls.set('g20r',pr.id);const T=G20TH.find(x=>x[0]===pr.th);toast(pr.st==='ok'?`💞 ${nm(partner())} đã đồng ý dùng “${T?T[1]:''}”!`:`${nm(partner())} muốn chọn chủ đề khác nhé`)}},1500);
/* ---------- giao diện ---------- */
const G20V={tab:'th',sel:'',sw:false};
function g20Sw(c){return c==='rb'?'background:linear-gradient(90deg,#ff595e,#ffca3a,#8ac926,#1982c4,#6a4c93)':'background:'+c}
function g20Pv(s,lbl){const [c1,c2,st,tr]=s;return `<span class="g20pv" style="--c1:${c1==='rb'?'#ff4d6d':c1};--c2:${c2||c1}"><i class="${c1==='rb'?'rb':''}">${(G20S.find(x=>x[0]===st)||G20S[0])[1].split(' ')[0]}</i><em>${arEmo420(tr).slice(0,2).join('')}</em>${lbl?`<small>${esc(lbl)}</small>`:''}</span>`}
function openGlow420(tab){if(tab)G20V.tab=tab;const pt=partner(),tabs=[['th','💞 Chủ đề đôi'],['me','💫 Của tôi'],['pt','💗 Của '+nm(pt)]];
  openSheet('💫 Hào quang & vệt sáng đôi',`<div class="g-chips">${tabs.map(([k,l])=>`<button class="chip ${G20V.tab===k?'on':''}" data-gt="${k}">${esc(l)}</button>`).join('')}</div><div id="g20b">${G20V.tab==='th'?g20ThHtml():g20EdHtml(G20V.tab==='me'?S.me:pt)}</div>`,b=>{
    b.querySelectorAll('[data-gt]').forEach(x=>x.onclick=()=>openGlow420(x.dataset.gt));if(G20V.tab==='th')g20ThBind(b);else g20EdBind(b,G20V.tab==='me'?S.me:pt)})}
function g20ThHtml(){const lk=g20().like||{},me=lk[S.me]||[],pl=lk[partner()]||[],both=G20TH.filter(t=>me.includes(t[0])&&pl.includes(t[0])),cur=g20P(S.me).th,pcur=g20P(partner()).th,sel=G20V.sel;
  const T=G20TH.find(t=>t[0]===sel),sw=G20V.sw;
  return `<div class="mu sm">Thả ❤️ vào chủ đề mình thích — chủ đề cả hai cùng thả sẽ hiện 💞. Chọn một chủ đề rồi “Rủ người ấy” để cùng đổi.</div>
  ${both.length?`<div class="card flat sm">💞 Cả hai cùng thích: <b>${both.map(t=>esc(t[1])).join(', ')}</b></div>`:''}
  ${T?`<div class="g20sel"><b>${esc(T[1])}</b><div class="g20pair">${g20Pv(sw?T[4]:T[3],charLabel(S.me))}<button class="btn ghost sm" id="g20Sw" aria-label="Đổi bên">🔁</button>${g20Pv(sw?T[3]:T[4],charLabel(partner()))}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" id="g20Ask" style="flex:1">💌 Rủ ${esc(nm(partner()))} cùng dùng</button><button class="btn ghost sm" id="g20Both">✅ Đổi luôn cả hai</button><button class="btn ghost sm" id="g20Me">Chỉ mình tôi</button></div></div>`:''}
  <div class="g20grid">${G20TH.map(t=>{const L=me.includes(t[0]),P=pl.includes(t[0]);return `<div class="g20th ${sel===t[0]?'on':''}" data-gth="${t[0]}"><div class="g20pair">${g20Pv(t[3])}${g20Pv(t[4])}</div><b>${esc(t[1])}</b><small>${esc(t[2])}</small>
    <div class="g20lk"><button class="chip sm ${L?'on':''}" data-glk="${t[0]}" aria-label="Thích">${L?'❤️':'🤍'}</button>${P?`<span title="${esc(nm(partner()))} thích">💗 ${esc(nm(partner()))}</span>`:''}${L&&P?'<span>💞</span>':''}${cur===t[0]||pcur===t[0]?'<span class="pill sm">đang dùng</span>':''}</div></div>`}).join('')}</div>
  <button class="btn ghost sm" id="g20Rnd">🎲 Chọn ngẫu nhiên một chủ đề</button>`}
function g20ThBind(b){b.querySelectorAll('[data-gth]').forEach(x=>x.onclick=e=>{if(e.target.closest('[data-glk]'))return;G20V.sel=x.dataset.gth;G20V.sw=false;openGlow420('th');setTimeout(()=>{const s=document.querySelector('.g20sel');s&&s.scrollIntoView({block:'nearest'})},80)});
  b.querySelectorAll('[data-glk]').forEach(x=>x.onclick=e=>{e.stopPropagation();const k=x.dataset.glk,L=[...((g20().like||{})[S.me]||[])],i=L.indexOf(k);if(i>=0)L.splice(i,1);else L.push(k);setState({glow420:{like:{[S.me]:L}}},{silent:true});sfx('tap');
    if(i<0&&(((g20().like||{})[partner()])||[]).includes(k))toast('💞 Cả hai cùng thích chủ đề này!');openGlow420('th')});
  const q=s=>b.querySelector(s);if(q('#g20Rnd'))q('#g20Rnd').onclick=()=>{G20V.sel=G20TH[Math.floor(Math.random()*G20TH.length)][0];openGlow420('th')};
  if(q('#g20Sw'))q('#g20Sw').onclick=()=>{G20V.sw=!G20V.sw;openGlow420('th')};
  if(q('#g20Both'))q('#g20Both').onclick=()=>{g20Apply(G20V.sel,G20V.sw);setState({glow420:{note:{id:uid(),by:S.me,to:partner(),txt:`💫 ${charLabel(S.me)} đã đổi hai bạn sang chủ đề “${G20TH.find(t=>t[0]===G20V.sel)[1]}”`,t:Date.now()}}},{silent:true});toast('💞 Đã đổi cả hai');openGlow420('th')};
  if(q('#g20Me'))q('#g20Me').onclick=()=>{g20Apply(G20V.sel,G20V.sw,true);toast('💫 Đã đổi cho bạn');openGlow420('th')};
  if(q('#g20Ask'))q('#g20Ask').onclick=()=>{setState({glow420:{prop:{id:uid(),th:G20V.sel,sw:G20V.sw,by:S.me,t:Date.now(),st:'wait'}}},{silent:true});try{sendNote(`💫 ${nm(S.me)} rủ bạn dùng chung hào quang “${G20TH.find(t=>t[0]===G20V.sel)[1]}” — vào app để đồng ý nhé!`)}catch(e){}toast(`💌 Đã rủ ${nm(partner())} — chờ người ấy đồng ý`)}}
function g20EdHtml(w){const P=g20P(w),E=g20Tr(P),mine=w===S.me;
  return `${mine?'':`<div class="card flat sm">💗 Bạn đang chỉnh cho <b>${esc(charLabel(w))}</b> — người ấy sẽ nhận thông báo.</div>`}
  <div class="g20pair" style="justify-content:center">${g20Pv([P.aura||'#ffffff',P.a2,P.as||'ring',E.join('')],P.aura?charLabel(w):'Đang tắt hào quang')}</div>
  <div class="lbl">💫 Hào quang</div><div class="g-chips d8w"><button class="chip ${!P.aura?'on':''}" data-ga="">Tắt</button>${G20S.map(([k,l])=>`<button class="chip ${P.aura&&(P.as||'ring')===k?'on':''}" data-gs="${k}">${l}</button>`).join('')}</div>
  <div class="lbl">Màu chính</div><div class="g20sw">${G20C.map(c=>`<button class="${P.aura===c?'on':''}" data-gc="${c}" style="${g20Sw(c)}" aria-label="Màu ${c}"></button>`).join('')}</div>
  <div class="lbl">Màu phụ</div><div class="g20sw"><button class="${!P.a2?'on':''}" data-g2="" aria-label="Giống màu chính">=</button>${G20C.filter(c=>c!=='rb').map(c=>`<button class="${P.a2===c?'on':''}" data-g2="${c}" style="${g20Sw(c)}" aria-label="Màu phụ ${c}"></button>`).join('')}</div>
  <div class="lbl">🌠 Vệt khi đi <span class="mu sm">(chọn tối đa 3 hình, xen kẽ nhau)</span></div><div class="g-chips d8w"><button class="chip ${!E.length?'on':''}" data-gtr="">Tắt</button>${G20T.map(e=>`<button class="chip ${E.includes(e)?'on':''}" data-gtr="${e}">${e}</button>`).join('')}</div>
  <div class="row" style="gap:12px;flex-wrap:wrap"><span class="sm">Độ dày: ${[['0','Thưa'],['1','Vừa'],['2','Dày']].map(([v,l])=>`<button class="chip sm ${String(P.td==null?1:P.td)===v?'on':''}" data-gtd="${v}">${l}</button>`).join('')}</span>
   <span class="sm">Cỡ: ${[['0','Nhỏ'],['1','Vừa'],['2','To']].map(([v,l])=>`<button class="chip sm ${String(P.tz==null?1:P.tz)===v?'on':''}" data-gtz="${v}">${l}</button>`).join('')}</span></div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="g20R">🎲 Ngẫu nhiên</button><button class="btn ghost sm" id="g20Off">Tắt hết</button>${mine?`<button class="btn ghost sm" id="g20Cp">📋 Lấy giống ${esc(nm(partner()))}</button>`:''}</div>`}
function g20EdBind(b,w){const re=()=>openGlow420(),sv=p=>{g20Save(w,{...p,th:''});sfx('tap');re()},P=g20P(w);
  b.querySelectorAll('[data-ga]').forEach(x=>x.onclick=()=>sv({aura:''}));
  b.querySelectorAll('[data-gs]').forEach(x=>x.onclick=()=>sv({as:x.dataset.gs,aura:P.aura||'#ff8fab'}));
  b.querySelectorAll('[data-gc]').forEach(x=>x.onclick=()=>sv({aura:x.dataset.gc}));
  b.querySelectorAll('[data-g2]').forEach(x=>x.onclick=()=>sv({a2:x.dataset.g2,aura:P.aura||'#ff8fab'}));
  b.querySelectorAll('[data-gtr]').forEach(x=>x.onclick=()=>{const e=x.dataset.gtr;let E=g20Tr(P);if(!e)E=[];else if(E.includes(e))E=E.filter(y=>y!==e);else{E.push(e);if(E.length>3)E.shift()}sv({tr:E.join('')})});
  b.querySelectorAll('[data-gtd]').forEach(x=>x.onclick=()=>sv({td:+x.dataset.gtd}));b.querySelectorAll('[data-gtz]').forEach(x=>x.onclick=()=>sv({tz:+x.dataset.gtz}));
  const q=s=>b.querySelector(s),R=a=>a[Math.floor(Math.random()*a.length)];
  q('#g20R').onclick=()=>{const E=new Set();const n=1+Math.floor(Math.random()*2);while(E.size<n)E.add(R(G20T));sv({aura:R(G20C),a2:R(G20C.filter(c=>c!=='rb')),as:R(G20S)[0],tr:[...E].join(''),td:1,tz:1})};
  q('#g20Off').onclick=()=>sv({aura:'',tr:''});if(q('#g20Cp'))q('#g20Cp').onclick=()=>{const o=g20P(partner());sv({aura:o.aura||'',a2:o.a2||'',as:o.as||'ring',tr:g20Tr(o).join(''),td:o.td==null?1:o.td,tz:o.tz==null?1:o.tz})}}
/* lối vào: bảng Đặc quyền, nút ⋯ trong 3D, tìm kiếm */
(function(){const _b=v8PerkBind;v8PerkBind=function(b,re){_b.apply(this,arguments);b.querySelectorAll('[data-v8a],[data-v8t]').forEach(x=>{const r=x.parentElement;if(r&&r.previousElementSibling&&r.previousElementSibling.classList.contains('lbl'))r.previousElementSibling.remove();r&&r.remove()});
  const c=b.querySelector('.v8pk')||b;if(!c.querySelector('#g20Open')){const d=document.createElement('button');d.className='btn sm';d.id='g20Open';d.textContent='💫 Hào quang & vệt sáng đôi (cả hai cùng dùng)';d.onclick=()=>{closeSheet();setTimeout(()=>openGlow420('th'),60)};const lv=c.querySelector('.v8lv');lv?lv.after(d):c.appendChild(d)}}})();
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._g20){g._g20=1;const b=document.createElement('button');b.className='btn ghost';b.innerHTML='<b style="font-size:26px">💫</b>Hào quang đôi';b.onclick=()=>{closeSheet();setTimeout(()=>openGlow420(),60)};g.prepend(b)}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'💫',n:'Hào quang & vệt sáng đôi',k:norm44('hao quang vet sang lap lanh aura trail chu de doi cap doi mau sac di lai'),f:()=>openGlow420('th')});return L}})();
