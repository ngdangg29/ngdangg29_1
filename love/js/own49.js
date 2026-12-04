/* ================= 4.9.1: 🐾 Quản lý thú cưng & 🏷️ Xưởng danh hiệu =================
   - 🐾 Cất/thả từng bé (cả hai cùng thấy), giới hạn số bé đi theo trên màn hình, ẩn thú của người ấy trên máy mình.
   - 🏷️ Ai cũng có khung tên riêng như khung Nhà phát triển: huy hiệu tự đặt, nhiều danh hiệu (xoay vòng), mẫu khung của riêng mình.
   - 🤖 Ra lệnh bằng lời cho AI để tạo mẫu: trong Claude dùng Claude thật; ở bản web dùng trợ lý cài sẵn hiểu từ khoá tiếng Việt. */

/* ---------- 🐾 thú cưng ---------- */
const PM49={max:ls.get('pm49_max',0),ptHide:ls.get('pm49_pt',false)};
function petE49(k){return k==='dragon'?'🐉':((PETS.find(p=>p.k===k)||{}).e||'🐾')}
function petHid49(p){return !!(((S.state||{}).petHide||{})[p.id])}
function petVis49(all){const away=p=>p.trip&&p.trip.until>Date.now();let L=all.filter(p=>!away(p)&&!petHid49(p));const mine=p=>!(p.by===partner()&&LV.ptPrev);
  if(PM49.ptHide)L=L.filter(mine);if(PM49.max>0){const a=L.filter(mine),b=L.filter(p=>!mine(p));L=[...a,...b].slice(0,PM49.max)}return L}
(function(){const _s=stepPets3D;stepPets3D=function(dt){const st=S.state;if(!st||!st.pets||!st.pets.length)return _s.apply(this,arguments);const all=st.pets,vis=petVis49(all);if(vis.length===all.length)return _s.apply(this,arguments);
  st.pets=vis;try{return _s.apply(this,arguments)}finally{st.pets=all}}})();
function petRef49(){setTimeout(()=>{try{if(W.ready)stepPets3D(0)}catch(e){}},40)}
function openPetMgr49(){const st=S.state,P=st.pets||[],hid=st.petHide||{},vis=new Set(petVis49(P).map(p=>p.id)),me=S.me;
  const row=p=>{const away=p.trip&&p.trip.until>Date.now(),h=!!hid[p.id],why=away?'✈️ đang đi chơi':h?'📦 đang cất':vis.has(p.id)?'🟢 đang đi theo':'⏸️ vượt giới hạn hiển thị';
    return `<div class="pm49r ${h?'off':''}"><span class="e">${petE49(p.k)}</span><div class="sp"><b>${esc(p.name)}</b> <span class="mu sm">cấp ${p.lvl||1}${p.by?` · của ${esc(nm(p.by))}`:''}</span><div class="mu sm">${why}</div></div>
      <button class="btn sm ${h?'':'ghost'}" data-pm="${p.id}" ${away?'disabled':''}>${h?'🐾 Thả ra':'📦 Cất'}</button></div>`};
  openSheet('🐾 Quản lý thú cưng',`${P.length?`<p class="mu sm" style="margin:0">Bé nào cất đi sẽ không đi theo trong thế giới 3D (cả hai cùng thấy), vẫn được chăm sóc & lên cấp bình thường ở tab 🐾.</p>
    <div class="row" style="gap:6px"><button class="btn ghost sm" id="pmAllOff">📦 Cất hết</button><button class="btn ghost sm" id="pmAllOn">🐾 Thả hết</button><button class="btn ghost sm" id="pmMine">Chỉ để bé của tôi</button></div>
    <div class="pm49l">${P.map(row).join('')}</div>
    <div class="fg-card col"><b>📱 Trên máy này</b><div class="row sm" style="gap:6px;flex-wrap:wrap">Tối đa đi theo: ${[[0,'Tất cả'],[1,'1'],[2,'2'],[3,'3'],[4,'4'],[6,'6']].map(([v,l])=>`<button class="chip ${PM49.max===v?'on':''}" data-pmx="${v}">${l}</button>`).join('')}</div>
      <label class="row sm"><input type="checkbox" id="pmPt" ${PM49.ptHide?'checked':''} style="width:auto"> Ẩn thú cưng của ${esc(nm(partner()))} trên màn hình của tôi</label></div>`
    :'<div class="cin-empty">🐾<b>Chưa có thú cưng</b><span class="mu sm">Nhận nuôi ở tab 🐾 Thú cưng nhé.</span></div>'}`,b=>{
    const set=p=>{setState({petHide:p},{silent:true});sfx('tap');petRef49();setTimeout(openPetMgr49,80)};
    b.querySelectorAll('[data-pm]').forEach(x=>x.onclick=()=>{const id=x.dataset.pm,h=!hid[id];set({[id]:h});const p=P.find(q=>q.id===id);toast(h?`📦 Đã cất ${p.name}`:`🐾 ${p.name} đi theo rồi`)});
    const q=s=>b.querySelector(s);if(q('#pmAllOff')){q('#pmAllOff').onclick=()=>{set(Object.fromEntries(P.map(p=>[p.id,true])));toast('📦 Đã cất hết thú cưng')};q('#pmAllOn').onclick=()=>{set(Object.fromEntries(P.map(p=>[p.id,false])));toast('🐾 Thả tất cả ra')};
      q('#pmMine').onclick=()=>{set(Object.fromEntries(P.map(p=>[p.id,!!p.by&&p.by!==me])));toast('🐾 Chỉ còn các bé của bạn đi theo')};
      b.querySelectorAll('[data-pmx]').forEach(x=>x.onclick=()=>{PM49.max=+x.dataset.pmx;ls.set('pm49_max',PM49.max);petRef49();sfx('tap');setTimeout(openPetMgr49,30)});q('#pmPt').onchange=e=>{PM49.ptHide=e.target.checked;ls.set('pm49_pt',PM49.ptHide);petRef49()}}})}
(function(){if(typeof viewPets!=='function')return;const _v=viewPets;viewPets=function(m){_v.apply(this,arguments);const f=m.querySelector('#btnFood');if(f&&!m.querySelector('#btnPm49')){const b=document.createElement('button');b.className='btn ghost sm';b.id='btnPm49';b.textContent='📦 Cất bớt';b.onclick=openPetMgr49;f.after(b)}}})();

/* ---------- 🏷️ khung tên & danh hiệu ---------- */
const TG49={rotMs:6000,key:''};
function tg49(w){return ((S.state||{}).tag49||{})[w]||null}
const HEX49=/^#[0-9a-f]{6}$/i;
function cleanCs49(c){if(!c||typeof c!=='object')return null;const h=(v,d)=>typeof v==='string'&&HEX49.test(v)?v:d,A=(a,d)=>Array.isArray(a)&&a.length?[h(a[0],d[0]),h(a[1]||a[0],d[1])]:d;
  const bg=A(c.bg,['#ff4d6d','#c9184a']),bd=c.bd==='rb'||(Array.isArray(c.bd)&&c.bd[0]==='rb')?['rb']:A(c.bd,['#ffccd5','#ffffff']);
  return {n:String(c.n||'Mẫu của tôi').slice(0,20),e:[...String(c.e||'💖')].slice(0,2).join(''),bg,bd,fg:h(c.fg,'#ffffff'),sub:h(c.sub,bd[0]==='rb'?'#ffd6a5':bd[0]),stars:!!c.stars}}
function tgTitles49(c){return (c&&Array.isArray(c.titles)?c.titles:[]).filter(Boolean)}
function tgCurTitle49(c){const L=tgTitles49(c);if(!L.length)return '';if(c.rot&&L.length>1)return L[Math.floor(Date.now()/TG49.rotMs)%L.length];return L[Math.min(L.length-1,Math.max(0,c.ti||0))]}
(function(){const _v=vipOf;vipOf=function(w){const r=_v(w),c=tg49(w);if(!c)return {...r,gift:r.ok};let f=r.f;
  if(c.f==='my'&&c.cs){VIPF['my_'+w]=cleanCs49(c.cs);f='my_'+w}else if(c.f&&VIPF[c.f]&&(!VIPF[c.f].devOnly||r.dev)&&(!VIPF[c.f].vip||r.dev||r.ok))f=c.f;
  const L=tgTitles49(c);return {...r,gift:r.ok,ok:true,on:c.on!==false,f,title:L.length?tgCurTitle49(c):(c.titles?'':r.title),badge:c.badge||''}}})();
vipCanvas=function(w,fk,ttl,ov){const v=vipOf(w),F=(ov&&ov.F)||VIPF[fk||v.f]||VIPF.gold,s=2,name=charLabel(w),bdg=ov&&ov.badge!=null?ov.badge:v.badge,badge=bdg||`${F.e} ${v.dev?'DEV':v.gift?'VIP '+v.lv:'♡'}`,title=ttl!=null?ttl:v.title,c=document.createElement('canvas'),x=c.getContext('2d');
  const fN=`700 ${30*s}px "Be Vietnam Pro",sans-serif`,fB=`800 ${19*s}px "Be Vietnam Pro",sans-serif`,fT=`600 ${17*s}px "Be Vietnam Pro",sans-serif`;
  x.font=fN;const nw=x.measureText(name).width;x.font=fB;const bw=x.measureText(badge).width+22*s;x.font=fT;const tw=title?x.measureText(`« ${title} »`).width:0;
  const pad=7*s,W0=Math.min(1200,Math.ceil(Math.max(nw+bw+48*s,tw+48*s))),H=(title?92:64)*s;c.width=W0;c.height=H;
  const g=x.createLinearGradient(0,0,W0,H);g.addColorStop(0,F.bg[0]);g.addColorStop(1,F.bg[1]);const bd=x.createLinearGradient(0,0,W0,0);
  if(F.bd[0]==='rb')['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff595e'].forEach((q,i)=>bd.addColorStop(i/5,q));else{bd.addColorStop(0,F.bd[0]);bd.addColorStop(.5,F.bd[1]);bd.addColorStop(1,F.bd[0])}
  x.shadowColor=F.bd[0]==='rb'?'#ffca3a':F.bd[1];x.shadowBlur=10*s;rrect(x,pad,pad,W0-2*pad,H-2*pad,24*s);x.fillStyle=g;x.fill();x.shadowBlur=0;x.lineWidth=4*s;x.strokeStyle=bd;x.stroke();
  if(F.stars){const r=seeded(9);x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<40;i++){x.beginPath();x.arc(pad+r()*(W0-2*pad),pad+r()*(H-2*pad),r()*2*s,0,7);x.fill()}}
  const y1=title?38*s:H/2;rrect(x,pad+9*s,y1-17*s,bw,34*s,17*s);x.fillStyle=F.bg[0][0]==='#'&&lum49(F.bg[0])>.7?'rgba(255,255,255,.55)':'rgba(0,0,0,.32)';x.fill();x.strokeStyle=bd;x.lineWidth=2*s;x.stroke();
  x.textBaseline='middle';x.font=fB;x.fillStyle=F.sub;x.textAlign='center';x.fillText(badge,pad+9*s+bw/2,y1+1*s);x.font=fN;x.fillStyle=F.fg;x.textAlign='left';x.fillText(name,pad+9*s+bw+12*s,y1+2*s);
  if(title){x.font=fT;x.fillStyle=F.sub;x.textAlign='center';x.fillText(`« ${title} »`,W0/2,70*s)}return c};
/* danh hiệu thành tựu (meta) không đè lên khung có danh hiệu */
(function(){const _t=attachTag;attachTag=function(o,w){_t.apply(this,arguments);const v=vipOf(w);if(o.userData.ttl)o.userData.ttl.position.y=v.on&&v.title?2.3:2.17}})();
W.ticks.push(()=>{if(!W.ready||!S.state||!S.me)return;const pt=partner(),k=JSON.stringify([S.state.tag49||{},tgCurTitle49(tg49(S.me)),tgCurTitle49(tg49(pt))]);if(k===TG49.key)return;TG49.key=k;if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,pt)});
(function(){const _l=liveStatus3D;liveStatus3D=function(){_l.apply(this,arguments);const el=$('#hudPt'),pt=partner();if(!el||!S.state)return;const v=vipOf(pt),c=el.querySelector('.vip-chip');if(!v.on){if(c)c.remove();return}
  const F=VIPF[v.f]||VIPF.gold,t=v.badge||`${F.e} ${v.dev?'DEV':v.gift?'VIP'+v.lv:''}`.trim();let ch=c;if(!ch){const b=el.querySelector('b');if(!b)return;ch=document.createElement('span');ch.className='vip-chip';b.after(ch)}
  ch.style.background=`linear-gradient(90deg,${F.bg[0]},${F.bg[1]})`;ch.style.color=F.sub;if(ch.textContent!==t)ch.textContent=t}})();
function tgSave49(p){const c=tg49(S.me)||{};setState({tag49:{[S.me]:{on:c.on!==false,...p}}},{silent:true})}

/* ---------- 🤖 trợ lý tạo mẫu ---------- */
const COL49=[['hồng pastel',['#ffd6e0','#ffc2d1'],1],['hồng nhạt',['#ffe5ec','#ffc2d1'],1],['pastel',['#e2ece9','#cddafd'],1],['hồng',['#ff8fab','#fb6f92']],['đỏ',['#9d0208','#d00000']],['cam',['#f48c06','#e85d04']],['vàng',['#7a5a00','#f0a202']],['gold',['#7a5a00','#f0a202']],
  ['xanh ngọc',['#0b525b','#52b69a']],['mint',['#b7e4c7','#74c69d'],1],['xanh dương',['#03254c','#1167b1']],['xanh biển',['#03254c','#1167b1']],['xanh da trời',['#90e0ef','#48cae4'],1],['xanh lá',['#081c15','#2d6a4f']],['xanh lục',['#081c15','#2d6a4f']],['xanh',['#03254c','#1167b1']],
  ['tím',['#3c096c','#7b2cbf']],['lavender',['#e0c3fc','#c8b6ff'],1],['đen',['#0b090a','#2b2d42']],['trắng',['#ffffff','#e9ecef'],1],['bạc',['#adb5bd','#6c757d']],['nâu',['#432818','#99582a']],['kem',['#fff1e6','#f8edeb'],1],['be',['#fff1e6','#ede0d4'],1],['neon',['#10002b','#240046']]];
const EMO49=[['nữ hoàng','👑'],['vương miện','👑'],['công chúa','👸'],['hoàng tử','🤴'],['vua','👑'],['tim','💖'],['trái tim','💖'],['hoa anh đào','🌸'],['hoa hồng','🌹'],['hoa','🌸'],['mèo','🐱'],['thỏ','🐰'],['cún','🐶'],['chó','🐶'],['gấu','🧸'],['sao','⭐'],['trăng','🌙'],['mặt trời','☀️'],['lửa','🔥'],['kim cương','💎'],['bướm','🦋'],['thiên thần','😇'],['ác quỷ','😈'],['nàng tiên','🧚'],['tiên','🧚'],['kẹo','🍬'],['dâu','🍓'],['bánh','🍰'],['cầu vồng','🌈'],['tuyết','❄️'],['băng','❄️'],['nhạc','🎵'],['game','🎮'],['rồng','🐉'],['kỳ lân','🦄'],['ngọc','💎'],['nơ','🎀'],['ruy băng','🎀'],['hôn','💋'],['ngủ','😴'],['xinh','✨'],['lấp lánh','✨']];
function lum49(h){const n=parseInt(h.slice(1),16);return ((n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114)/255}
function localTag49(q){const t=' '+q.toLowerCase().normalize('NFC')+' ',out={};const qt=q.match(/[“"']([^”"']{1,40})[”"']/g)||[];
  const cut=s=>s.split(/[,.;!?\n]| và | với | nền | khung | màu /)[0].trim();
  const grab=re=>{const m=q.match(re);return m?cut(m[1]).replace(/^[“"']|[”"']$/g,'').trim():''};
  let title=qt.length?qt[0].slice(1,-1):grab(/(?:danh hiệu|danh hieu|dòng chữ|chữ|title)\s*(?:là|:)?\s*(.{2,40})/i);let badge=grab(/(?:huy hiệu|nhãn|badge|biệt danh)\s*(?:là|:)?\s*(.{1,20})/i);if(qt.length>1&&!badge)badge=qt[1].slice(1,-1);
  const add=grab(/thêm danh hiệu\s*(?:là|:)?\s*(.{2,40})/i);if(add){out.add=[add.slice(0,26)];if(title===add)title=''}
  if(/xoay vòng|luân phiên|đổi liên tục/.test(t))out.rot=!/tắt xoay|không xoay|bỏ xoay/.test(t);
  const cols=[];let rest=t;COL49.forEach(([k,v,l])=>{const i=rest.indexOf(' '+k);if(i>=0){cols.push({i,v,l});rest=rest.slice(0,i)+' '.repeat(k.length+1)+rest.slice(i+k.length+1)}});cols.sort((a,b)=>a.i-b.i);
  let emo='';for(const [k,e] of EMO49)if(t.includes(' '+k)){emo=e;break}const stars=/sao|lấp lánh|ngân hà|vũ trụ|galaxy|bầu trời đêm/.test(t),rb=/cầu vồng|rainbow|7 màu|bảy màu/.test(t);
  if(cols.length||emo||stars||rb){const c0=cols[0]||{v:['#ff4d6d','#c9184a']},c1=cols[1],light=c0.l||lum49(c0.v[0])>.7;const bd=rb?['rb']:c1?[c1.v[0],c1.v[1]]:light?['#ffffff',c0.v[1]]:['#ffffff',c0.v[1]];
    out.style={n:(cols.map(c=>COL49.find(x=>x[1]===c.v)[0]).join(' ')||'Mẫu riêng').replace(/^./,s=>s.toUpperCase()).slice(0,20),e:emo||'💖',bg:c0.v,bd,fg:light?'#3a1f2b':'#ffffff',sub:light?(c1?c1.v[1]:'#c9184a'):(bd[0]==='rb'?'#ffd6a5':'#ffe5ec'),stars}}
  if(title)out.title=title.slice(0,26);if(badge)out.badge=((emo&&!/\p{Extended_Pictographic}/u.test(badge)?emo+' ':'')+badge).slice(0,16);
  out.say=Object.keys(out).length?'✨ Trợ lý đã dựng mẫu theo lời bạn':'🤔 Chưa hiểu lắm — thử: “khung tím ngân hà có sao, danh hiệu "Công chúa của anh", huy hiệu Nữ hoàng”';return out}
async function aiSample49(){try{if(!(window.claude&&typeof window.claude.use==='function'))return null;return await window.claude.use('sample')}catch(e){return null}}
async function aiTag49(q){const sp=await aiSample49();if(!sp)return {...localTag49(q),src:'local'};const c=tg49(S.me)||{},v=vipOf(S.me);
  const ins=`Bạn là trợ lý thiết kế "khung tên" trên đầu nhân vật trong game tình yêu "Nhà Của Đôi Ta". Người chơi tên "${charLabel(S.me)}" ra lệnh bằng tiếng Việt. Hiện tại: khung ${JSON.stringify(VIPF[v.f]||{})}, huy hiệu "${v.badge||''}", danh hiệu ${JSON.stringify(tgTitles49(c))}, xoay vòng: ${!!c.rot}.
Trả về DUY NHẤT một đối tượng JSON (không giải thích), chỉ gồm các khoá cần đổi:
{"style":{"n":"tên mẫu ≤20 ký tự","e":"1 emoji","bg":["#rrggbb","#rrggbb"],"bd":["#rrggbb","#rrggbb"] hoặc "rb" (viền cầu vồng),"fg":"#rrggbb màu tên","sub":"#rrggbb màu huy hiệu & danh hiệu","stars":true/false},"badge":"huy hiệu ngắn ≤14 ký tự, nên mở đầu bằng emoji","title":"danh hiệu đang dùng ≤26 ký tự","add":["danh hiệu thêm vào bộ sưu tập"],"rot":true/false,"say":"1 câu tiếng Việt dễ thương báo đã làm gì"}
Màu chữ phải tương phản rõ với nền. Không dùng nội dung thô tục, xúc phạm. Nếu lệnh chỉ xin gợi ý danh hiệu thì trả "add" gồm 3–5 danh hiệu.
Lệnh: ${q.slice(0,400)}`;
  let r=null;try{r=typeof sp.json==='function'?await sp.json(ins,{modelTier:'quick'}):null}catch(e){if(e&&(e.code==='not_granted'||e.code==='rate_limited'))return {...localTag49(q),src:'local',err:e.code};}
  if(!r)try{const a=await sp(ins,{modelTier:'quick'}),m=(a.text||'').match(/\{[\s\S]*\}/);r=m?JSON.parse(m[0]):null}catch(e){return {...localTag49(q),src:'local',err:e&&e.code}}
  if(!r||typeof r!=='object')return {...localTag49(q),src:'local'};const o={src:'ai'};if(r.style)o.style=r.style;['badge','title','say'].forEach(k=>{if(typeof r[k]==='string'&&r[k].trim())o[k]=r[k].trim()});if(Array.isArray(r.add))o.add=r.add.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim().slice(0,26)).slice(0,6);if(typeof r.rot==='boolean')o.rot=r.rot;return o}
function tgApply49(o,save){const c=tg49(S.me)||{},p={};if(o.style){const cs=cleanCs49(o.style);p.cs=cs;p.f='my';if(save){const sv=[{id:uid(),cs,t:Date.now()},...((c.saved||[]).filter(x=>JSON.stringify(x.cs)!==JSON.stringify(cs)))].slice(0,8);p.saved=sv}}
  if(o.badge!=null)p.badge=String(o.badge).slice(0,16);let L=tgTitles49(c);if(o.title){const t=String(o.title).slice(0,26);L=[t,...L.filter(x=>x!==t)].slice(0,12);p.ti=0}if(o.add&&o.add.length)L=[...L,...o.add.filter(x=>!L.includes(x))].slice(0,12);if(o.title||o.add)p.titles=L;if(o.rot!=null)p.rot=o.rot;tgSave49(p)}
const TGX49=['Khung hồng pastel có sao lấp lánh, danh hiệu "Công chúa của anh"','Khung tím ngân hà, huy hiệu 👑 Nữ hoàng','Viền cầu vồng, nền đen, danh hiệu "Người yêu số 1"','Gợi ý 5 danh hiệu dễ thương cho em','Bật xoay vòng danh hiệu','Khung trắng viền vàng sang trọng như Nhà phát triển'];
function openTag49(){const me=S.me,c=tg49(me)||{},v=vipOf(me),L=tgTitles49(c),cur=c.rot&&L.length>1?-1:Math.min(L.length-1,c.ti||0),SV=c.saved||[];
  openSheet('🏷️ Khung tên & danh hiệu',`<div class="tg49pv"><img id="tgPv" alt="Xem trước khung tên"></div>
    <label class="row sm"><input type="checkbox" id="tgOn" ${v.on?'checked':''} style="width:auto"> Hiện khung tên trên đầu nhân vật (${esc(nm(partner()))} cũng thấy)</label>
    <div class="fg-card col tg49ai"><b>🤖 Ra lệnh cho AI</b><textarea id="tgQ" rows="2" maxlength="400" placeholder="Ví dụ: khung hồng pastel có sao lấp lánh, danh hiệu “Công chúa của anh”, huy hiệu 👑 Nữ hoàng"></textarea>
      <div class="row" style="gap:4px;flex-wrap:wrap">${TGX49.map((x,i)=>`<button class="chip" data-tx="${i}">${esc(x.length>28?x.slice(0,27)+'…':x)}</button>`).join('')}</div>
      <button class="btn" id="tgGo">✨ Tạo mẫu</button><div id="tgRes" class="mu sm" aria-live="polite"></div></div>
    <div class="fg-card col"><b>🎖️ Danh hiệu (${L.length}/12)</b><div class="tg49L">${L.map((t,i)=>`<span class="chip ${i===cur?'on':''}"><button data-ti="${i}">${i===cur?'✓ ':''}${esc(t)}</button><button data-td="${i}" aria-label="Xoá danh hiệu">✕</button></span>`).join('')||'<span class="mu sm">Chưa có — thêm bên dưới hoặc nhờ AI gợi ý</span>'}</div>
      <form class="row" id="tgAddF" style="gap:6px"><input id="tgAdd" maxlength="26" placeholder="Thêm danh hiệu mới…" style="flex:1"><button class="btn sm" type="submit">➕</button></form>
      <label class="row sm"><input type="checkbox" id="tgRot" ${c.rot?'checked':''} style="width:auto"> 🔄 Xoay vòng các danh hiệu mỗi 6 giây</label>
      <div class="field"><label for="tgBd">Huy hiệu bên trái tên (để trống = mặc định)</label><input id="tgBd" maxlength="16" value="${esc(c.badge||'')}" placeholder="Ví dụ: 👑 Nữ hoàng"></div></div>
    <div class="fg-card col"><b>🎨 Kiểu khung</b><div class="vp-grid">${[...SV.map(s=>['sv:'+s.id,s.cs]),...Object.entries(VIPF).filter(([k,F])=>!k.startsWith('my_')&&(!F.devOnly||v.dev)&&(!F.vip||v.dev||v.gift))].map(([k,F])=>{const on=k.startsWith('sv:')?(c.f==='my'&&JSON.stringify(c.cs)===JSON.stringify(F)):c.f!=='my'&&v.f===k;
      return `<button class="vp-it ${on?'on':''}" data-tf="${esc(k)}"><img alt="" data-tp="${esc(k)}"><span>${esc(F.e+' '+F.n)}${k.startsWith('sv:')?' · của tôi':''}</span></button>`}).join('')}</div>${SV.length?'<button class="btn ghost sm" id="tgClr">🗑️ Xoá các mẫu của tôi</button>':''}</div>`,b=>{
    const q=s=>b.querySelector(s),pv=(o)=>{try{q('#tgPv').src=vipCanvas(me,null,o&&o.title!=null?o.title:undefined,o).toDataURL()}catch(e){}};pv();const SVm=Object.fromEntries(SV.map(s=>['sv:'+s.id,s.cs]));
    b.querySelectorAll('img[data-tp]').forEach(im=>{const k=im.dataset.tp;try{im.src=vipCanvas(me,k.startsWith('sv:')?null:k,'',k.startsWith('sv:')?{F:SVm[k]}:null).toDataURL()}catch(e){}});
    const re=()=>setTimeout(openTag49,80);q('#tgOn').onchange=e=>{tgSave49({on:e.target.checked});toast(e.target.checked?'🏷️ Đã hiện khung tên':'Đã ẩn khung tên')};
    b.querySelectorAll('[data-tx]').forEach(x=>x.onclick=()=>{q('#tgQ').value=TGX49[+x.dataset.tx];q('#tgQ').focus()});
    q('#tgGo').onclick=async()=>{const text=q('#tgQ').value.trim();if(!text){q('#tgQ').focus();return}const btn=q('#tgGo'),out=q('#tgRes');btn.disabled=true;btn.textContent='⏳ AI đang thiết kế…';out.textContent='';
      let o;try{o=await aiTag49(text)}catch(e){o={...localTag49(text),src:'local'}}btn.disabled=false;btn.textContent='✨ Tạo mẫu';if(!b.isConnected)return;
      const has=o.style||o.badge||o.title||(o.add&&o.add.length)||o.rot!=null;out.innerHTML='';const p=document.createElement('div');p.textContent=(o.say||'')+(o.src==='ai'?' · 🤖 Claude':' · 🧩 trợ lý cài sẵn')+(o.err==='not_granted'?' (chưa cho phép AI)':o.err==='rate_limited'?' (AI đang bận, thử lại sau)':'');out.appendChild(p);
      if(o.add&&o.add.length){const d=document.createElement('div');d.textContent='Danh hiệu: '+o.add.join(' · ');out.appendChild(d)}
      if(!has)return;const st=o.style?cleanCs49(o.style):null;pv({F:st||undefined,badge:o.badge,title:o.title});const r=document.createElement('div');r.className='row';r.style.gap='6px';r.innerHTML='<button class="btn sm" data-ok>✅ Dùng mẫu này</button><button class="btn ghost sm" data-no>↩️ Bỏ</button>';out.appendChild(r);
      r.querySelector('[data-ok]').onclick=()=>{tgApply49({...o,style:st},true);sfx('fanfare');toast('🏷️ Đã áp dụng khung tên mới');try{puff(LV.me.x,2.3,LV.me.z,'✨',8,.5)}catch(e){}re()};r.querySelector('[data-no]').onclick=()=>{pv();out.textContent=''}};
    q('#tgQ').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();q('#tgGo').click()}};
    b.querySelectorAll('[data-ti]').forEach(x=>x.onclick=()=>{tgSave49({ti:+x.dataset.ti,rot:false});sfx('tap');re()});
    b.querySelectorAll('[data-td]').forEach(x=>x.onclick=()=>{const i=+x.dataset.td,N=L.filter((_,j)=>j!==i);tgSave49({titles:N,ti:Math.max(0,Math.min(N.length-1,(c.ti||0)>i?(c.ti||0)-1:(c.ti||0)))});re()});
    q('#tgAddF').onsubmit=e=>{e.preventDefault();const t=q('#tgAdd').value.trim().slice(0,26);if(!t)return;if(L.length>=12){toast('Tối đa 12 danh hiệu');return}tgSave49({titles:[...L.filter(x=>x!==t),t],ti:L.filter(x=>x!==t).length});toast('🎖️ Đã thêm & đội danh hiệu');re()};
    q('#tgRot').onchange=e=>{tgSave49({rot:e.target.checked});toast(e.target.checked?'🔄 Danh hiệu sẽ xoay vòng':'Đã tắt xoay vòng')};
    q('#tgBd').onchange=e=>{tgSave49({badge:e.target.value.trim().slice(0,16)});toast('🏷️ Đã đổi huy hiệu');re()};
    b.querySelectorAll('[data-tf]').forEach(x=>x.onclick=()=>{const k=x.dataset.tf;if(k.startsWith('sv:'))tgSave49({f:'my',cs:SVm[k]});else tgSave49({f:k});sfx('tap');re()});
    const cl=q('#tgClr');if(cl)cl.onclick=()=>{tgSave49({saved:[],...(c.f==='my'?{f:'love'}:{})});re()}})}

/* ---------- lối vào ---------- */
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._o49){g._o49=1;[['🏷️','Khung tên & danh hiệu',openTag49],['🐾','Cất bớt thú cưng',openPetMgr49]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.prepend(b)})}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['🏷️','Khung tên & danh hiệu','danh hieu khung ten vip huy hieu ai tao mau title',()=>openTag49()],['🐾','Quản lý thú cưng — cất bớt','cat thu cung an pet giau bot',()=>openPetMgr49()]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
(function(){if(typeof openTitles!=='function')return;const _o=openTitles;openTitles=function(){_o.apply(this,arguments);const s=document.querySelector('.sheet .ttls');if(s&&!document.getElementById('ttl49')){const b=document.createElement('button');b.className='btn';b.id='ttl49';b.textContent='🏷️ Tự đặt danh hiệu & khung tên (có AI)';b.onclick=()=>{closeSheet();setTimeout(openTag49,60)};s.before(b)}}})();
