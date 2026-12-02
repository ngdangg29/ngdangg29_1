/* ================= KHUNG CHAT ================= */
/* Tin nhắn ở collection notes (tương thích Sổ tình yêu cũ). Ảnh nén nhúng thẳng trong tin.
   Video & tệp được cắt thành nhiều mảnh lưu ở blobs/<id>/c/<i> — dùng được với Firebase gói miễn phí, Claude và bộ nhớ máy. */
const CH_SIZE={firebase:700000,artifact:180000,local:400000};
const CH_MAX={firebase:25e6,artifact:8e6,local:1.5e6};
const REACTS=['❤️','😂','😮','😢','👍','🥰'];
const blobCache=new Map();
const fmtSize=n=>n>=1e6?(n/1e6).toFixed(1).replace('.',',')+' MB':n>=1e3?Math.round(n/1e3)+' KB':n+' B';
const fmtDur=s=>s?`${Math.floor(s/60)}:${pad(Math.round(s%60))}`:'';
const fileIcon=(n,t)=>/pdf/i.test(t||n)?'📕':/zip|rar|7z/i.test(n)?'🗜️':/docx?$/i.test(n)?'📘':/xlsx?|csv$/i.test(n)?'📗':/pptx?$/i.test(n)?'📙':/^audio/.test(t)?'🎵':/^video/.test(t)?'🎬':/^image/.test(t)?'🖼️':'📄';
function fileToB64(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=()=>rej(new Error('Không đọc được tệp'));r.readAsDataURL(file)})}
async function putBlob(file,onProg){
  if(file.size>CH_MAX[S.mode])throw {code:'too_big'};
  const b64=await fileToB64(file),CS=CH_SIZE[S.mode],n=Math.max(1,Math.ceil(b64.length/CS)),id=uid()+uid();
  for(let i=0;i<n;i++){await S.B.doc(`blobs/${id}/c/${i}`).set({d:b64.slice(i*CS,(i+1)*CS)});onProg&&onProg((i+1)/n)}
  await S.B.doc('blobs/'+id).set({n,type:file.type||'application/octet-stream',name:file.name||'tep',size:file.size,from:S.me,t:Date.now()});
  return id;
}
async function getBlob(id,onProg){
  if(blobCache.has(id))return blobCache.get(id);
  const meta=await S.B.doc('blobs/'+id).get();if(!meta.exists)throw new Error('Tệp không còn');
  const {n,type}=meta.data;let done=0;
  const parts=await Promise.all(Array.from({length:n},(_,i)=>S.B.doc(`blobs/${id}/c/${i}`).get().then(s=>{onProg&&onProg(++done/n);if(!s.exists)throw new Error('Thiếu một phần tệp');return s.data.d})));
  const bin=atob(parts.join('')),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  const blob=new Blob([u8],{type});blobCache.set(id,blob);return blob;
}
async function delBlob(id){try{const m=await S.B.doc('blobs/'+id).get();if(m.exists){for(let i=0;i<m.data.n;i++)await S.B.doc(`blobs/${id}/c/${i}`).delete();await S.B.doc('blobs/'+id).delete()}}catch(e){}}
async function saveFile(blob,name){
  if(S.mode==='artifact'&&window.claude){try{const d=await window.claude.use('downloads');if(d){await d.save({filename:name,data:blob});return}}catch(e){toast(e&&e.code==='rejected_extension'?'Loại tệp này không tải về được trong Claude — mở bản web nhé':e&&e.code==='declined'?'Đã hủy tải về':'Chưa tải về được');return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}
function videoPoster(file){return new Promise(res=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='metadata';const u=URL.createObjectURL(file);
  const done=x=>{clearTimeout(t);URL.revokeObjectURL(u);res(x)},t=setTimeout(()=>done({}),5000);
  v.onloadeddata=()=>{try{v.currentTime=Math.min(.5,(v.duration||1)/2)}catch(e){done({})}};
  v.onseeked=()=>{try{const sc=Math.min(1,480/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*sc);c.height=Math.round(v.videoHeight*sc);c.getContext('2d').drawImage(v,0,0,c.width,c.height);done({poster:c.toDataURL('image/jpeg',.7),dur:v.duration||0})}catch(e){done({dur:v.duration||0})}};
  v.onerror=()=>done({});v.src=u})}
function dataUrlToBlob(u){const [h,b]=u.split(',');const t=(h.match(/data:([^;]+)/)||[])[1]||'application/octet-stream',bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:t})}
function chatOverlay(html,bind){const sh=$('.chatsheet');if(!sh)return;closeOverlay();const o=document.createElement('div');o.className='cov';o.innerHTML=`<div class="covin" role="dialog" aria-modal="true"><button class="iconbtn covx" aria-label="Đóng">✕</button>${html}</div>`;
  o.onclick=e=>{if(e.target===o)closeOverlay()};sh.appendChild(o);o.querySelector('.covx').onclick=closeOverlay;bind&&bind(o)}
function closeOverlay(){const o=document.querySelector('.cov');if(o){o.querySelectorAll('video').forEach(v=>{v.pause();URL.revokeObjectURL(v.src)});o.remove()}}
function linkify(raw){
  return esc(raw).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"])/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u.length>48?u.slice(0,45)+'…':u}</a>`).replace(/\n/g,'<br>');
}
function linkCard(raw){
  const m=String(raw||'').match(/https?:\/\/[^\s<]+/);if(!m)return '';let u;try{u=new URL(m[0])}catch(e){return ''}
  const yt=(u.hostname.includes('youtube.com')&&u.searchParams.get('v'))||(u.hostname==='youtu.be'&&u.pathname.slice(1));
  const host=u.hostname.replace(/^www\./,'');
  const name=/youtu/.test(host)?'YouTube':/tiktok/.test(host)?'TikTok':/facebook|fb\.watch/.test(host)?'Facebook':/instagram/.test(host)?'Instagram':/spotify/.test(host)?'Spotify':/google\.[a-z.]+\/maps|maps\.app\.goo|goo\.gl\/maps/.test(u.href)?'Google Maps':/shopee/.test(host)?'Shopee':/zalo/.test(host)?'Zalo':host;
  const ic=/YouTube/.test(name)?'▶️':/Maps/.test(name)?'📍':/Spotify/.test(name)?'🎵':/Shopee/.test(name)?'🛍️':'🔗';
  return `<a class="lcard" href="${esc(u.href)}" target="_blank" rel="noopener noreferrer">${yt&&/^[\w-]{6,20}$/.test(yt)?`<img src="https://i.ytimg.com/vi/${yt}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">`:''}<span><b>${ic} ${esc(name)}</b><small>${esc(u.href.length>60?u.href.slice(0,57)+'…':u.href)}</small></span></a>`;
}
function dayLabel(t){const d=new Date(t),k=todayKey(d),y=new Date();y.setDate(y.getDate()-1);return k===todayKey()?'Hôm nay':k===todayKey(y)?'Hôm qua':fmtD(d)}
function msgHtml(m){
  const mine=m.from===S.me,time=new Date(m.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
  if(m.del)return `<div class="cm ${mine?'me':''}" data-mid="${esc(m.id)}"><div class="cb recalled">Tin nhắn đã được thu hồi</div></div>`;
  let body='';
  if(m.kind==='img'){const s=safeImg(m.img);body=s?`<button class="cimg" data-view="${esc(m.id)}" aria-label="Xem ảnh"><img src="${s}" alt="Ảnh" loading="lazy"></button>`:''}
  else if(m.kind==='video')body=`<button class="cvid" data-play="${esc(m.id)}" aria-label="Phát video">${safeImg(m.poster)?`<img src="${safeImg(m.poster)}" alt="">`:'<span class="ph">🎬</span>'}<span class="playic">▶</span><span class="vmeta">${fmtDur(m.dur)} · ${fmtSize(m.size||0)}</span></button>`;
  else if(m.kind==='voice')body=`<button class="cvoice" data-voice="${esc(m.id)}"><span class="vp">▶️</span><span class="vw">${'▮'.repeat(12)}</span><small>${fmtDur(m.dur)}</small></button>`;
  else if(m.kind==='sticker')body=`<img class="cstk" src="${stickerUrl(m)}" alt="Sticker">`;
  else if(m.kind==='file')body=`<button class="cfile" data-file="${esc(m.id)}"><span class="fi">${fileIcon(m.name,m.type)}</span><span class="sp"><b>${esc(m.name)}</b><small>${fmtSize(m.size||0)} · chạm để tải về</small></span></button>`;
  const text=m.text?`<div class="ct">${linkify(m.text)}</div>${m.kind?'':linkCard(m.text)}`:'';
  const rs=Object.entries(m.r||{}).filter(([,v])=>v).map(([w,v])=>`<span title="${esc(nm(w))}">${esc(v)}</span>`).join('');
  const q=m.reply?`<button class="cquote" data-goto="${esc(m.reply.id)}"><b>${esc(nm(m.reply.from))}</b>${esc(m.reply.p||'')}</button>`:'';
  return `<div class="cm ${mine?'me':''} ${m.kind==='sticker'?'stk':''}" data-mid="${esc(m.id)}"><div class="cb ${m.kind?'media':''}">${q}${body}${text}<small>${time}${(S.state.pins||[]).includes(m.id)?' 📌':''}</small></div>${rs?`<div class="creact">${rs}</div>`:''}</div>`;
}
function chatListHtml(){
  const list=S.notes;let last='',h='';
  if(!list.length)return `<div class="cempty"><div style="font-size:48px">💬</div><p>Bắt đầu trò chuyện với ${esc(nm(partner()))}.<br>Gửi chữ, ảnh, video, link hoặc tệp đều được.</p></div>`;
  list.forEach(m=>{const d=dayLabel(m.t);if(d!==last){h+=`<div class="cday">${d}</div>`;last=d}h+=msgHtml(m)});
  const mineLast=[...list].reverse().find(m=>m.from===S.me),seen=((S.state.readChat||{})[partner()])||0;
  if(mineLast&&seen>=mineLast.t)h+=`<div class="cseen">Đã xem ${esc(S.state.emoji[partner()])}</div>`;
  return h;
}
const CHAT={pending:[],open:false,lastRead:0};
function chatUnread(){const r=ls.get('readNotes',0);return S.notes.filter(n=>n.from===partner()&&n.t>r).length}
function updChatBadge(){const b=$('#chatBadge');if(!b||!S.state)return;const n=chatUnread();b.hidden=!n;b.textContent=n>9?'9+':n}
function markChatRead(){
  if(!CHAT.open)return;const mx=Math.max(0,...S.notes.map(n=>n.t||0));ls.set('readNotes',mx);updChatBadge();updDot();
  const theirLast=Math.max(0,...S.notes.filter(n=>n.from===partner()).map(n=>n.t||0)),mine=((S.state.readChat||{})[S.me])||0;
  if(theirLast>mine&&Date.now()-CHAT.lastRead>4000){CHAT.lastRead=Date.now();setState({readChat:{[S.me]:theirLast}},{silent:true})}
}
function chatRefresh(){
  const box=$('#chatList');if(!box)return;const atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<80;
  box.innerHTML=chatListHtml()+CHAT.pending.map(p=>`<div class="cm me"><div class="cb pend">⏳ ${esc(p.label)} ${Math.round(p.prog*100)}%</div></div>`).join('');
  if(atEnd)box.scrollTop=box.scrollHeight;markChatRead();
  const pb=$('#pinBar');if(pb){const pins=(S.state.pins||[]).map(id=>S.notes.find(n=>n.id===id)).filter(Boolean);pb.hidden=!pins.length;pb.innerHTML=pins.map(p=>`<button data-goto="${esc(p.id)}">📌 ${esc((p.text||({img:'📷 Ảnh',video:'🎬 Video',file:'📎 '+(p.name||''),voice:'🎙️ Tin thoại',sticker:'Sticker'}[p.kind])||'').slice(0,40))}</button>`).join('')}
  const st=$('#chatSt');if(st&&LV.me){const on=ptOn(LV.ptPrev),typing=LV.ptPrev&&LV.ptPrev.typ&&Date.now()-LV.ptPrev.typ<6000;if(typing){st.textContent='đang nhập…';st.classList.add('on');return}st.textContent=on?'Đang trong app':LV.ptPrev&&LV.ptPrev.hb?'Hoạt động lúc '+new Date(LV.ptPrev.hb).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}):'';st.classList.toggle('on',on)}
}
async function sendText(t){
  t=t.trim();if(!t)return;
  const rp=CHAT.reply;CHAT.reply=null;const rb=$('#replyBar');if(rb)rb.hidden=true;
  try{await S.B.col('notes').add({from:S.me,text:await encTxt(t.slice(0,2000)),t:Date.now(),...(rp?{reply:rp}:{})});questProg('chat')}catch(e){toast(e&&e.code==='quota_exceeded'?'Hết dung lượng lưu trữ':'Chưa gửi được, thử lại nhé');throw e}
  const k='noteCoin_'+todayKey();if(!ls.get(k,false)){ls.set(k,true);addCoins(10)}
}
async function sendFiles(files,caption){
  for(const f of files){
    const isImg=/^image\//.test(f.type),isVid=/^video\//.test(f.type);
    const p={label:isImg?'Đang gửi ảnh…':`Đang gửi ${isVid?'video':'tệp'} ${f.name}…`,prog:0};CHAT.pending.push(p);chatRefresh();
    try{
      if(isImg&&!(f.type==='image/gif'&&f.size<180000)){const img=await compressImage(f);p.prog=1;await S.B.col('notes').add({from:S.me,t:Date.now(),kind:'img',img,text:caption||''})}
      else if(f.type==='image/gif'){const img='data:image/gif;base64,'+await fileToB64(f);await S.B.col('notes').add({from:S.me,t:Date.now(),kind:'img',img,text:caption||''})}
      else{
        if(f.size>CH_MAX[S.mode]){toast(`${f.name} quá lớn (tối đa ${fmtSize(CH_MAX[S.mode])}${S.mode==='local'?' khi chưa bật đồng bộ':''})`);continue}
        const meta=isVid?await videoPoster(f):{};
        const blob=await putBlob(f,x=>{p.prog=x;chatRefresh()});
        await S.B.col('notes').add({from:S.me,t:Date.now(),kind:isVid?'video':'file',blob,name:f.name||'tep',size:f.size,type:f.type||'',poster:meta.poster||'',dur:meta.dur||0,text:caption||''});
      }
    }catch(e){toast(e&&e.code==='too_big'?'Tệp quá lớn':e&&e.code==='quota_exceeded'?'Hết dung lượng lưu trữ — xóa bớt tệp cũ':'Gửi chưa được: '+(e&&e.message||'lỗi mạng'))}
    finally{CHAT.pending.splice(CHAT.pending.indexOf(p),1);chatRefresh()}
  }
}
function openChat(){
  const html=`<div class="chat-head"><span class="ava-s">${esc(S.state.emoji[partner()])}</span><div class="sp"><b>${esc(charLabel(partner()))}</b><div class="mu sm" id="chatSt"></div></div><button class="iconbtn" id="chatX" aria-label="Đóng">✕</button></div>
    <div class="pinbar" id="pinBar" hidden></div><div class="chat-list" id="chatList" aria-live="polite"></div>
    <div class="replybar" id="replyBar" hidden></div><div class="stkpanel" id="stkPanel" hidden></div>
    <div class="chat-tray" id="chatTray" hidden>
      <label class="trayb" for="chPick"><b>🖼️</b>Ảnh / Video</label><input type="file" id="chPick" accept="image/*,video/*" multiple hidden>
      <label class="trayb" for="chCam"><b>📷</b>Chụp ảnh</label><input type="file" id="chCam" accept="image/*" capture="environment" hidden>
      <label class="trayb" for="chFile"><b>📎</b>Tệp</label><input type="file" id="chFile" multiple hidden>
      <span class="mu sm traynote">Video, tệp tối đa ${fmtSize(CH_MAX[S.mode])}${S.mode==='local'?' (bật đồng bộ để gửi tệp lớn hơn)':''}. Dán link vào ô chat là gửi được link.</span>
    </div>
    <form class="chat-in" id="chatForm"><button type="button" class="iconbtn" id="chPlus" aria-label="Gửi ảnh, video, tệp">➕</button><button type="button" class="iconbtn" id="chStk" aria-label="Sticker">🙂</button><textarea id="chatTxt" rows="1" maxlength="2000" placeholder="Nhắn ${esc(nm(partner()))}…" aria-label="Tin nhắn">${esc(ls.get('draftNote',''))}</textarea><button type="button" class="iconbtn" id="chMic" aria-label="Giữ để ghi âm" ${canVoice()?'':'hidden'}>🎙️</button><button class="btn" type="submit" aria-label="Gửi">➤</button></form>`;
  openSheet('Chat',html,()=>{
    const sh=$('#scrim .sheet');sh.classList.add('chatsheet');sh.querySelector('.hd').hidden=true;
    CHAT.open=true;S.chatRefresh=chatRefresh;chatRefresh();const box=$('#chatList');box.scrollTop=box.scrollHeight;
    const ta=$('#chatTxt'),grow=()=>{ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};grow();
    ta.oninput=()=>{ls.set('draftNote',ta.value);grow();if(LV.me&&Date.now()-(LV.me.typ||0)>3500){LV.me.typ=Date.now();livePublish3D(true)}};
    bindChat2();
    ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();$('#chatForm').requestSubmit()}};
    ta.onpaste=e=>{const fs=[...(e.clipboardData&&e.clipboardData.files||[])];if(fs.length){e.preventDefault();sendFiles(fs)}};
    $('#chatForm').onsubmit=async e=>{e.preventDefault();const t=ta.value;if(!t.trim())return;ta.value='';ls.set('draftNote','');grow();try{await sendText(t)}catch(err){ta.value=t;grow()}};
    $('#chPlus').onclick=()=>{const tr=$('#chatTray');tr.hidden=!tr.hidden};
    ['chPick','chCam','chFile'].forEach(id=>{$('#'+id).onchange=e=>{const fs=[...e.target.files];e.target.value='';$('#chatTray').hidden=true;if(fs.length)sendFiles(fs)}});
    $('#chatX').onclick=closeSheet;
    sh.addEventListener('dragover',e=>{e.preventDefault()});sh.addEventListener('drop',e=>{e.preventDefault();const fs=[...(e.dataTransfer&&e.dataTransfer.files||[])];if(fs.length)sendFiles(fs)});
    box.addEventListener('click',chatClick);
    let pt=null;box.addEventListener('pointerdown',e=>{const c=e.target.closest('.cm');if(!c)return;pt=setTimeout(()=>{pt=null;msgMenu(c.dataset.mid)},480)});
    ['pointerup','pointerleave','pointercancel','scroll'].forEach(ev=>box.addEventListener(ev,()=>{if(pt){clearTimeout(pt);pt=null}},{passive:true}));
    box.addEventListener('contextmenu',e=>{const c=e.target.closest('.cm');if(c){e.preventDefault();msgMenu(c.dataset.mid)}});
    box.addEventListener('dblclick',e=>{const c=e.target.closest('.cm');if(c)react(c.dataset.mid,'❤️')});
  });
}
async function chatClick(e){
  const v=e.target.closest('[data-view]'),pl=e.target.closest('[data-play]'),fi=e.target.closest('[data-file]');
  const find=id=>S.notes.find(n=>n.id===id);
  if(v){const m=find(v.dataset.view);if(!m)return;chatOverlay(`<img src="${safeImg(m.img)}" alt="Ảnh" class="covmedia"><div class="row" style="justify-content:center"><button class="btn" id="vAlb">📷 Lưu vào album chung</button><button class="btn ghost" id="vDl">⬇️ Tải về</button></div>`,()=>{
    $('#vAlb').onclick=()=>{S.B.col('photos').add({from:S.me,t:Date.now(),img:m.img,cap:m.text||''}).then(()=>toast('Đã lưu vào album 📷')).catch(()=>toast('Chưa lưu được'));closeOverlay()};
    $('#vDl').onclick=()=>saveFile(dataUrlToBlob(m.img),'anh-'+todayKey(new Date(m.t))+(m.img.startsWith('data:image/gif')?'.gif':'.jpg'))});return}
  if(pl||fi){const el=pl||fi,m=find(el.dataset.play||el.dataset.file);if(!m)return;
    const lab=el.querySelector('small,.vmeta'),old=lab&&lab.textContent;
    try{const blob=await getBlob(m.blob,x=>{if(lab)lab.textContent='Đang tải '+Math.round(x*100)+'%'});if(lab)lab.textContent=old;
      if(pl){const url=URL.createObjectURL(blob);chatOverlay(`<video src="${url}" controls autoplay playsinline class="covmedia" style="background:#000"></video><div class="row" style="justify-content:center"><button class="btn ghost" id="vDl">⬇️ Tải về</button></div><p class="mu sm" style="margin:0;text-align:center">Không phát được? Bấm Tải về để xem bằng ứng dụng của máy.</p>`,()=>{$('#vDl').onclick=()=>saveFile(blob,m.name||'video.mp4')});}
      else saveFile(blob,m.name||'tep');
    }catch(err){if(lab)lab.textContent=old;toast('Không tải được: '+(err&&err.message||'lỗi mạng'))}}
}
function msgMenu(id){
  const m=S.notes.find(n=>n.id===id);if(!m||m.del)return;const mine=m.from===S.me;
  chatOverlay(`<div class="react-row">${REACTS.map(r=>`<button data-r="${r}" aria-label="Thả ${r}">${r}</button>`).join('')}</div>
    <div class="row"><button class="btn ghost" id="mRep">↩️ Trả lời</button><button class="btn ghost" id="mPin">${(S.state.pins||[]).includes(id)?'📌 Bỏ ghim':'📌 Ghim'}</button>${m.text?'<button class="btn ghost" id="mCopy">📋 Sao chép chữ</button>':''}${m.kind==='img'?'<button class="btn ghost" id="mAlb">📷 Lưu vào album</button>':''}${mine?'<button class="btn ghost" id="mDel" style="color:var(--rose)">↩️ Thu hồi</button>':''}</div>`,()=>{
    const back=closeOverlay;
    document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{react(id,b.dataset.r);back()});
    $('#mRep').onclick=()=>{setReply(m);back()};
    $('#mPin').onclick=()=>{let p=[...(S.state.pins||[])];p=p.includes(id)?p.filter(x=>x!==id):[id,...p].slice(0,3);setState({pins:p},{silent:true});back();chatRefresh()};
    const c=$('#mCopy');if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(m.text);toast('Đã sao chép')}catch(e){toast('Máy chưa cho sao chép')}back()};
    const a=$('#mAlb');if(a)a.onclick=()=>{S.B.col('photos').add({from:S.me,t:Date.now(),img:m.img,cap:m.text||''}).then(()=>toast('Đã lưu vào album 📷'));back()};
    const d=$('#mDel');if(d)d.onclick=async e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để thu hồi';return}
      try{await S.B.doc('notes/'+id).set({from:m.from,t:m.t,del:true});if(m.blob)delBlob(m.blob);toast('Đã thu hồi')}catch(err){toast('Chưa thu hồi được')}back()};
  });
}
function react(id,r){const m=S.notes.find(n=>n.id===id);if(!m||m.del)return;const cur=(m.r||{})[S.me];S.B.doc('notes/'+id).update({r:{[S.me]:cur===r?'':r}}).catch(()=>toast('Chưa thả cảm xúc được'))}

