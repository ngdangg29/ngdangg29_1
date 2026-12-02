/* ================= CHAT NÂNG CAO: tin thoại, sticker, trả lời trích dẫn, ghim ================= */
const STICKERS=[['🥺','Nhớ quá à'],['💕','Thương nhiều'],['🍜','Ăn gì chưa?'],['😴','Ngủ ngon nha'],['🤗','Ôm cái nào'],['😤','Giận rồi đó'],['🥰','Yêu ghê'],['🙏','Xin lỗi mà'],['😘','Moa moa'],['🎉','Giỏi quá!'],['🌙','Chúc ngủ ngon'],['☀️','Chào buổi sáng'],
  ['💪','Cố lên!'],['🤔','Đang nghĩ…'],['😂','Cười xỉu'],['🫶','Mãi bên nhau'],['🎖️','Đi trực nha'],['📚','Đi học đây'],['🏃','Về liền'],['📞','Gọi mình đi'],['🍰','Thèm ngọt'],['🌧️','Trời mưa nhớ'],['🎁','Có quà nè'],['👀','Đang xem tin…']];
const STK_CACHE=new Map();
function stickerUrl(m){if(m.s==='c'&&safeImg(m.img))return safeImg(m.img);const i=+m.s||0,key='s'+i;if(STK_CACHE.has(key))return STK_CACHE.get(key);const [e,t]=STICKERS[i]||STICKERS[0];
  const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(120,110,96,0,7);x.fill();x.lineWidth=8;x.strokeStyle='#ff8fa8';x.stroke();
  x.font='96px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,120,100);
  x.font='800 30px "Baloo 2",sans-serif';x.lineWidth=7;x.strokeStyle='#fff';x.strokeText(t,120,212);x.fillStyle='#e0446c';x.fillText(t,120,212);const u=c.toDataURL('image/png');STK_CACHE.set(key,u);return u}
function canVoice(){return S.mode!=='artifact'&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)}
function setReply(m){CHAT.reply={id:m.id,from:m.from,p:(m.text||({img:'📷 Ảnh',video:'🎬 Video',file:'📎 Tệp',voice:'🎙️ Tin thoại',sticker:'Sticker'}[m.kind])||'').slice(0,60)};const rb=$('#replyBar');if(!rb)return;rb.hidden=false;
  rb.innerHTML=`<span>↩️ Trả lời <b>${esc(nm(m.from))}</b>: ${esc(CHAT.reply.p)}</span><button class="iconbtn" id="rpX" aria-label="Huỷ trả lời">✕</button>`;$('#rpX').onclick=()=>{CHAT.reply=null;rb.hidden=true};$('#chatTxt').focus()}
function bindChat2(){
  const box=$('#chatList'),pan=$('#stkPanel');
  $('#chStk').onclick=()=>{pan.hidden=!pan.hidden;if(pan.hidden)return;const mine=(S.stickers||[]);
    pan.innerHTML=`<div class="stkg">${STICKERS.map((s,i)=>`<button data-stk="${i}"><img src="${stickerUrl({s:i})}" alt="${esc(s[1])}"></button>`).join('')}${mine.map(s=>`<button data-cstk="${esc(s.id)}"><img src="${safeImg(s.img)}" alt="Sticker riêng"></button>`).join('')}<label class="stkadd" for="stkNew">➕<span>Tạo từ ảnh</span></label><input type="file" id="stkNew" accept="image/*" hidden></div>`;
    pan.querySelectorAll('[data-stk]').forEach(b=>b.onclick=()=>{sendStk({s:b.dataset.stk})});
    pan.querySelectorAll('[data-cstk]').forEach(b=>b.onclick=()=>{const st=mine.find(x=>x.id===b.dataset.cstk);if(st)sendStk({s:'c',img:st.img})});
    $('#stkNew').onchange=async e=>{const f=e.target.files[0];if(!f)return;const img=await makeSticker(f);if(img){await S.B.col('stickers').add({from:S.me,t:Date.now(),img});toast('Đã tạo sticker riêng 🎨');pan.hidden=true}}};
  const sendStk=o=>{pan.hidden=true;S.B.col('notes').add({from:S.me,t:Date.now(),kind:'sticker',...o}).then(()=>questProg('chat')).catch(()=>toast('Chưa gửi được'));sfx('msg')};
  box.addEventListener('click',async e=>{const g=e.target.closest('[data-goto]');if(g){const el=box.querySelector(`[data-mid="${CSS.escape(g.dataset.goto)}"]`);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flashm');setTimeout(()=>el.classList.remove('flashm'),1200)}return}
    const v=e.target.closest('[data-voice]');if(v){const m=S.notes.find(n=>n.id===v.dataset.voice);if(!m)return;const vp=v.querySelector('.vp');vp.textContent='⏳';try{const blob=await getBlob(m.blob);const a=new Audio(URL.createObjectURL(blob));vp.textContent='⏸️';a.onended=()=>{vp.textContent='▶️'};await a.play()}catch(err){vp.textContent='▶️';toast('Không phát được tin thoại')}}});
  $('#pinBar').addEventListener('click',e=>{const g=e.target.closest('[data-goto]');if(g){const el=box.querySelector(`[data-mid="${CSS.escape(g.dataset.goto)}"]`);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})}});
  // vuốt phải để trả lời
  let sx=null,sid=null;box.addEventListener('touchstart',e=>{const c=e.target.closest('.cm');if(!c)return;sx=e.touches[0].clientX;sid=c.dataset.mid},{passive:true});
  box.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(dx>70){const m=S.notes.find(n=>n.id===sid);if(m&&!m.del){setReply(m);haptic(10)}}sx=null},{passive:true});
  // ghi âm: giữ nút 🎙️
  const mic=$('#chMic');if(!mic||mic.hidden)return;let rec=null,chunks=[],t0=0,stream=null;
  const start=async e=>{e.preventDefault();try{stream=await navigator.mediaDevices.getUserMedia({audio:true});const mt=MediaRecorder.isTypeSupported('audio/webm')?'audio/webm':'audio/mp4';rec=new MediaRecorder(stream,{mimeType:mt});chunks=[];rec.ondataavailable=x=>chunks.push(x.data);rec.start();t0=Date.now();mic.classList.add('rec');mic.textContent='⏺️';haptic(20)}catch(err){toast('Chưa được cấp quyền micro')}};
  const stop=async()=>{if(!rec)return;const r=rec;rec=null;mic.classList.remove('rec');mic.textContent='🎙️';await new Promise(res=>{r.onstop=res;r.stop()});stream.getTracks().forEach(t=>t.stop());const dur=(Date.now()-t0)/1000;if(dur<.8){toast('Giữ nút lâu hơn để ghi âm');return}
    const type=r.mimeType||'audio/webm',f=new File(chunks,'tin-thoai.'+(type.includes('mp4')?'m4a':'webm'),{type});const p={label:'Đang gửi tin thoại…',prog:0};CHAT.pending.push(p);chatRefresh();
    try{const blob=await putBlob(f,x=>{p.prog=x;chatRefresh()});await S.B.col('notes').add({from:S.me,t:Date.now(),kind:'voice',blob,dur,size:f.size,type})}catch(err){toast('Chưa gửi được tin thoại')}CHAT.pending.splice(CHAT.pending.indexOf(p),1);chatRefresh()};
  mic.addEventListener('pointerdown',start);mic.addEventListener('pointerup',stop);mic.addEventListener('pointerleave',stop);mic.addEventListener('pointercancel',stop);
}
async function makeSticker(f){try{const u=URL.createObjectURL(f),i=await new Promise((r,j)=>{const im=new Image();im.onload=()=>r(im);im.onerror=j;im.src=u});const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d'),s=Math.min(i.width,i.height);
  x.save();x.beginPath();x.arc(120,120,112,0,7);x.clip();x.drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,240,240);x.restore();x.lineWidth=10;x.strokeStyle='#fff';x.beginPath();x.arc(120,120,112,0,7);x.stroke();URL.revokeObjectURL(u);return c.toDataURL('image/webp',.8).startsWith('data:image/webp')?c.toDataURL('image/webp',.8):c.toDataURL('image/png')}catch(e){toast('Không đọc được ảnh');return ''}}
