/* ================= 4.24: Chat khi đang chơi trò chơi trực tuyến (Đấu trường đôi) =================
   - Nút 💬 trên thanh trò chơi: mở khung chat gọn dưới bàn chơi (chữ to, emoji & câu nhanh, Enter gửi), số tin chưa đọc.
   - Gửi tức thì qua kênh trò chơi (P2P, dự phòng máy chủ) → bong bóng nổi trên bàn chơi của người ấy gần như không trễ.
   - Tin được lưu vào khung chat chung (đánh dấu 🎮); tin người ấy nhắn từ chỗ khác cũng hiện lên khi đang chơi.
   - Phím tắt: Enter (máy tính) mở ô nhắn khi trò chơi không dùng bàn phím. */
const AC={log:[],open:false,un:0,seen:new Set(),seenT:0};
const AC_QK=['GG 👏','Hay quá!','Đợi chút ⏳','Tới lượt bạn 👉','Ván nữa nha 🔁','Ăn gian nha 😤','Hihi 😝','Thua rồi 😭'],AC_EM=['😂','😍','😘','😎','😱','😤','👍','💗'];
function acOn(){return typeof AR!=='undefined'&&AR.on&&!AR.local&&!!document.getElementById('ar419')}
function acAdd(m){if(!m||!m.i||AC.seen.has(m.i))return false;AC.seen.add(m.i);AC.log.push(m);AC.log=AC.log.slice(-60);return true}
function acSend(t){t=String(t||'').trim().slice(0,200);if(!t||!acOn())return;const m={i:uid(),w:S.me,x:t,ts:Date.now()};acAdd(m);arTx({t:'c',id:AR.id,c:m});acFloat(m);acRender();try{sfx('tap');haptic(8)}catch(e){}
  (async()=>{try{await S.B.col('notes').add({from:S.me,text:await encTxt(t),t:m.ts,ag:AR.g.k,ci:m.i})}catch(e){}})()}
function acGot(m){if(!acAdd(m))return;acFloat(m);if(!AC.open)AC.un++;acRender();acBadge();try{sfx('msg')}catch(e){}}
/* bong bóng nổi trên bàn chơi */
function acFloat(m){const el=document.getElementById('ar419');if(!el||!ls.get('acFloat',true))return;let f=el.querySelector('.ac-fl');if(!f){f=document.createElement('div');f.className='ac-fl';el.appendChild(f)}
  const d=document.createElement('div');d.className='ac-bb '+(m.w===S.me?'me':'pt');d.innerHTML=`<b>${esc((S.state.emoji||{})[m.w]||'')} ${esc(arNm(m.w))}</b>${esc(m.x)}`;d.onclick=()=>acOpen(true);
  f.appendChild(d);while(f.children.length>3)f.firstChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),300)},Math.min(9000,3500+m.x.length*80))}
function acDock(){const el=document.getElementById('ar419');if(!el)return null;let d=el.querySelector('.ac-dock');if(d)return d;
  d=document.createElement('div');d.className='ac-dock';d.hidden=true;
  d.innerHTML=`<div class="ac-log" id="acLog"></div><div class="ac-qk">${AC_EM.map(e=>`<button type="button" data-aq="${e}">${e}</button>`).join('')}${AC_QK.map(e=>`<button type="button" class="ph" data-aq="${esc(e)}">${esc(e)}</button>`).join('')}</div>
    <form class="ac-in"><input id="acIn" maxlength="200" placeholder="Nhắn cho ${esc(arNm(partner()))}…" autocomplete="off" enterkeyhint="send"><button type="submit" aria-label="Gửi">➤</button><button type="button" class="x" aria-label="Thu gọn">⌄</button></form>`;
  const ft=el.querySelector('.ar-ft');ft?el.insertBefore(d,ft):el.appendChild(d);
  d.querySelectorAll('[data-aq]').forEach(b=>b.onclick=()=>{const i=d.querySelector('#acIn'),v=b.dataset.aq;if(b.classList.contains('ph')||!i.value.trim())acSend(v);else{i.value+=v;i.focus()}});
  const i=d.querySelector('#acIn');i.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')acOpen(false)};i.onkeyup=e=>e.stopPropagation();
  d.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v)return;acSend(v);i.value='';i.focus()};d.querySelector('.x').onclick=()=>acOpen(false);return d}
function acOpen(v){const d=acDock();if(!d)return;AC.open=v==null?d.hidden:!!v;d.hidden=!AC.open;if(AC.open){AC.un=0;acRender();if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>{const i=d.querySelector('#acIn');i&&i.focus()},50)}acBadge()}
function acRender(){const d=document.querySelector('#ar419 .ac-dock');if(!d||d.hidden)return;const L=d.querySelector('#acLog');
  L.innerHTML=AC.log.length?AC.log.map(m=>`<div class="ac-m ${m.w===S.me?'me':'pt'}"><span>${esc(m.x)}</span></div>`).join(''):`<div class="ac-empty">Nhắn gì đó cho ${esc(arNm(partner()))} trong lúc chơi nhé 💬</div>`;L.scrollTop=L.scrollHeight}
function acBadge(){const b=document.querySelector('#ar419 [data-ar=chat]');if(!b)return;let n=b.querySelector('i');if(!n){n=document.createElement('i');b.appendChild(n)}n.hidden=!AC.un;n.textContent=AC.un>9?'9+':AC.un}
/* gắn nút 💬 vào thanh trò chơi */
(function(){const _u=arUI;arUI=function(){const r=_u.apply(this,arguments);try{const el=document.getElementById('ar419');if(el&&!AR.local){const hd=el.querySelector('.ar-hd'),hp=hd.querySelector('[data-ar=help]');
    const b=document.createElement('button');b.dataset.ar='chat';b.setAttribute('aria-label','Chat khi chơi');b.className='ac-btn';b.textContent='💬';b.addEventListener('click',e=>{e.stopPropagation();acOpen()});hd.insertBefore(b,hp);
    AC.open=false;AC.un=0;acBadge();AC.log.slice(-2).forEach(m=>{if(Date.now()-m.ts<20000)acFloat(m)})}}catch(e){}return r}})();
/* nhận tin qua kênh trò chơi (trước bộ lọc id ván, để tin vẫn tới khi hai bên vừa đổi ván) */
(function(){const _r=arRx;arRx=function(m){if(m&&m.t==='c'&&m.c){if(acOn())acGot(m.c);return}return _r.apply(this,arguments)}})();
/* Enter mở ô nhắn khi trò chơi không dùng bàn phím */
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!acOn()||AC.open||(AR.g&&AR.g.key))return;const t=e.target;if(t&&/INPUT|TEXTAREA/.test(t.tagName))return;e.preventDefault();acOpen(true)});
/* tin người ấy nhắn từ khung chat thường khi mình đang chơi → hiện trên bàn chơi; tin 🎮 đã nhận qua kênh trò chơi thì bỏ qua */
setInterval(()=>{try{if(!S.notes||!S.me)return;const L=S.notes;if(!AC.seenT){AC.seenT=L.length?Math.max(...L.map(m=>m.t||0)):Date.now();return}
  const fresh=L.filter(m=>(m.t||0)>AC.seenT&&!m.del);if(!fresh.length)return;AC.seenT=Math.max(...fresh.map(m=>m.t||0));if(!acOn())return;
  fresh.forEach(m=>{if(m.from===S.me&&!m.ci)return;const id=m.ci||('n'+(m.id||m.t));if(m.ci&&AC.seen.has(m.ci))return;const x=m.kind==='sticker'?((typeof STICKERS!=='undefined'&&STICKERS[+m.s])||['🖼️'])[0]:(m.text||({img:'📷 Ảnh',video:'🎬 Video',voice:'🎙️ Tin thoại',file:'📎 Tệp'}[m.kind]||''));
    if(x)(m.from===S.me?acAdd({i:id,w:m.from,x,ts:m.t}):acGot({i:id,w:m.from,x,ts:m.t}))})}catch(e){}},700);
/* khi đang chơi: không bật thông báo/bong bóng trùng của khung chat thường */
(function(){const _o=onNew;onNew=function(kind){if(kind==='notes'&&acOn()&&typeof CHAT!=='undefined'){const o=CHAT.open;CHAT.open=true;try{return _o.apply(this,arguments)}finally{CHAT.open=o}}return _o.apply(this,arguments)}})();
(function(){if(typeof gcBubble!=='function')return;const _b=gcBubble;gcBubble=function(m){if(acOn())return;return _b.apply(this,arguments)}})();
