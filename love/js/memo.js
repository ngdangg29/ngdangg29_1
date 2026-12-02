/* ================= KỶ NIỆM ================= */
function upcomingDates(){
  const t=new Date();t.setHours(0,0,0,0);
  return (S.state.dates||[]).map(d=>{let dt=parseD(d.date);if(d.yearly){dt=new Date(t.getFullYear(),dt.getMonth(),dt.getDate());if(dt<t)dt.setFullYear(t.getFullYear()+1)}return {...d,date:dt,left:dayDiff(t,dt)}}).filter(d=>d.left>=0).sort((a,b)=>a.left-b.left);
}
const MEMO={sub:ls.get('memoSub','love')};
function viewMemo(m){
  const subs=[['love','💖 Kỷ niệm'],['notes','💬 Chat'],['album','📷 Album ảnh'],['dates','📅 Ngày & mốc']];
  m.innerHTML=`<h2 style="font-size:24px">Kỷ niệm</h2><div class="chips">${subs.map(([k,n])=>`<button data-sub="${k}" aria-pressed="${MEMO.sub===k}">${n}</button>`).join('')}</div><div id="memoBody" style="display:flex;flex-direction:column;gap:14px"></div>`;
  m.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{MEMO.sub=b.dataset.sub;ls.set('memoSub',MEMO.sub);render()});
  ({love:memoLove,notes:memoNotes,album:memoAlbum,dates:memoDates}[MEMO.sub]||memoLove)($('#memoBody'));
}
function memoNotes(m){
  const st=S.state,notes=S.notes.filter(n=>!n.del).slice(-3),un=chatUnread();
  const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(d)}
  const prev=n=>n.text?esc(n.text.length>80?n.text.slice(0,78)+'…':n.text):{img:'📷 Ảnh',video:'🎬 Video',file:'📎 '+esc(n.name||'Tệp')}[n.kind]||'';
  m.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row"><h3 style="font-size:18px">💬 Chat với ${esc(nm(partner()))}</h3><span class="sp"></span>${un?`<span class="pill">${un} tin mới</span>`:''}</div>
    ${notes.length?`<div class="notes">${notes.map(n=>`<div class="note ${n.from===S.me?'me':''}">${prev(n)}<small>${esc(st.emoji[n.from]||'')} ${new Date(n.t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'})}</small></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Chưa có tin nhắn nào.</p>'}
    <button class="btn" id="openChat2">Mở khung chat — gửi chữ, ảnh, video, link, tệp</button>
  </section>
  <section class="card" style="display:flex;flex-direction:column;gap:10px">
    <h3 style="font-size:18px">Tâm trạng 14 ngày qua</h3>
    <div class="cal">${days.map(d=>{const c=st.checkins[todayKey(d)]||{};return `<div><span class="mu">${pad(d.getDate())}/${pad(d.getMonth()+1)}</span><b>${c.A||'·'}</b><b>${c.B||'·'}</b></div>`}).join('')}</div>
    <div class="mu sm">Hàng trên: ${esc(nm('A'))} · hàng dưới: ${esc(nm('B'))}</div>
  </section>`;
  $('#openChat2').onclick=openChat;
}
async function compressImage(file){
  const url=URL.createObjectURL(file);
  try{
    const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Không đọc được ảnh'));i.src=url});
    let max=1280,q=.82,out='';
    for(let k=0;k<10;k++){const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<190000)break;if(q>.56)q-=.08;else max=Math.round(max*.82)}
    return out;
  }finally{URL.revokeObjectURL(url)}
}
const safeImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s)?s:'';
function memoAlbum(m){
  const ph=S.photos;
  m.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px">
    <div class="row"><h3 style="font-size:18px">Album ảnh chung</h3><span class="sp"></span><label class="btn sm" for="photoIn">📷 Thêm ảnh</label><input type="file" id="photoIn" accept="image/*" multiple hidden></div>
    <div id="upStat" class="mu sm" hidden></div>
    ${ph.length?`<div class="album">${ph.map(p=>{const src=safeImg(p.img);return src?`<button data-ph="${esc(p.id)}" aria-label="Xem ảnh ${esc(p.cap||'')}"><img src="${src}" alt="${esc(p.cap||'Ảnh kỷ niệm')}" loading="lazy"></button>`:''}).join('')}</div>`
      :'<div style="text-align:center;padding:18px 0"><div style="font-size:48px">🖼️</div><p class="mu sm">Chưa có ảnh nào. Thêm ảnh hẹn hò, ảnh chụp chung… cả hai đều xem được.</p></div>'}
    <p class="mu sm" style="margin:0">Ảnh được tự thu nhỏ (khoảng 150 KB/ảnh) để lưu nhanh. Hiển thị 90 ảnh mới nhất. Ảnh đầu tiên mỗi ngày +5 🪙.</p>
  </section>`;
  $('#photoIn').onchange=async e=>{
    const files=[...e.target.files].slice(0,10);e.target.value='';if(!files.length)return;
    const st=$('#upStat');st.hidden=false;S.busy=true;let ok=0;
    for(let i=0;i<files.length;i++){st.textContent=`Đang tải ảnh ${i+1}/${files.length}…`;
      try{const img=await compressImage(files[i]);await S.B.col('photos').add({from:S.me,t:Date.now(),img,cap:''});ok++;questProg('photo')}catch(err){toast(err&&err.code==='quota_exceeded'?'Hết dung lượng lưu ảnh':'Có ảnh không tải lên được')}}
    S.busy=false;st.hidden=true;
    if(ok){const k='photoCoin_'+todayKey();if(!ls.get(k,false)){ls.set(k,true);addCoins(5)}toast(`Đã thêm ${ok} ảnh 📷`)}
    render();
  };
  m.querySelectorAll('[data-ph]').forEach(b=>b.onclick=()=>openPhoto(b.dataset.ph));
}
function openPhoto(id){
  const p=S.photos.find(x=>x.id===id);if(!p)return;
  openSheet('Ảnh kỷ niệm',`<img src="${safeImg(p.img)}" alt="${esc(p.cap||'Ảnh kỷ niệm')}" style="width:100%;border-radius:16px">
    <div class="mu sm">${esc(S.state.emoji[p.from]||'')} ${esc(nm(p.from))} thêm lúc ${new Date(p.t).toLocaleString('vi-VN')}</div>
    <form id="fCap" style="display:flex;gap:8px"><input id="capIn" maxlength="120" placeholder="Ghi chú cho ảnh…" value="${esc(p.cap||'')}"><button class="btn" type="submit">Lưu</button></form>
    <button class="btn ghost" id="delPh" style="color:var(--rose)">🗑️ Xóa ảnh</button>`,b=>{
    $('#fCap').onsubmit=ev=>{ev.preventDefault();S.B.doc('photos/'+id).update({cap:$('#capIn').value.trim()}).then(()=>toast('Đã lưu ghi chú')).catch(()=>toast('Chưa lưu được'));closeSheet()};
    $('#delPh').onclick=e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để xóa vĩnh viễn';return}
      S.B.doc('photos/'+id).delete().then(()=>toast('Đã xóa ảnh')).catch(()=>toast('Không xóa được'));closeSheet()};
  });
}
function memoDates(m){
  const ups=upcomingDates(),past=milestones().filter(x=>x.date<=new Date()).slice(-6).reverse();
  m.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row"><h3 style="font-size:18px">Ngày quan trọng</h3><span class="sp"></span><button class="btn sm" id="btnAddDate">➕ Thêm</button></div>
    ${ups.length?`<div class="dl">${ups.map(u=>`<div class="d"><span style="font-size:22px">${esc(u.e)}</span><div class="sp"><b>${esc(u.title)}</b><div class="mu sm">${fmtD(u.date)}${u.yearly?' · hằng năm':''}</div></div><b style="color:var(--rose)">${u.left===0?'Hôm nay 🎉':'còn '+u.left+' ngày'}</b><button class="iconbtn" data-deld="${esc(u.id)}" aria-label="Xóa ${esc(u.title)}" style="width:32px;height:32px;font-size:14px">🗑️</button></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Thêm sinh nhật, ngày gặp nhau, ngày tỏ tình… để app nhắc trước 1 ngày.</p>'}
  </section>
  <section class="card" style="display:flex;flex-direction:column;gap:6px">
    <h3 style="font-size:18px">Cột mốc đã qua</h3>
    ${past.length?`<div class="dl">${past.map(p=>`<div class="d"><span style="font-size:20px">🏅</span><div class="sp"><b>${esc(p.n)}</b></div><span class="mu sm">${fmtD(p.date)}</span></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Cột mốc đầu tiên: 50 ngày. Sắp tới rồi!</p>'}
  </section>`;
  $('#btnAddDate').onclick=openAddDate;
  m.querySelectorAll('[data-deld]').forEach(b=>b.onclick=()=>{if(b.dataset.c){setState({dates:S.state.dates.filter(d=>d.id!==b.dataset.deld)})}else{b.dataset.c='1';b.textContent='✓';toast('Chạm lần nữa để xóa')}});
}
function openAddDate(){
  const html=`<form id="fDate" style="display:flex;flex-direction:column;gap:12px">
    <div class="field"><label for="dTitle">Tên ngày</label><input id="dTitle" maxlength="40" required placeholder="Sinh nhật ${esc(nm(partner()))}"></div>
    <div class="grid2"><div class="field"><label for="dDate">Ngày</label><input type="date" id="dDate" required></div>
    <div class="field"><label for="dE">Biểu tượng</label><select id="dE">${['🎂','💍','🌹','✈️','🎄','🧧','💌','🎓','🏠','⭐'].map(x=>`<option>${x}</option>`).join('')}</select></div></div>
    <label class="row sm"><input type="checkbox" id="dY" checked style="width:auto"> Lặp lại hằng năm</label>
    <button class="btn" type="submit">Lưu</button></form>`;
  openSheet('Thêm ngày quan trọng',html,()=>{$('#fDate').onsubmit=ev=>{ev.preventDefault();
    setState({dates:[...(S.state.dates||[]),{id:uid(),title:$('#dTitle').value.trim(),date:$('#dDate').value,e:$('#dE').value,yearly:$('#dY').checked}]});closeSheet();toast('Đã lưu ngày quan trọng')}});
}


function memoLove(m){const T=timelineItems(),cap=(S.caps||[]).filter(c=>c.to===S.me&&c.openAt<=todayKey()&&!c.opened).length,bk=S.state.bucket||[];
  m.innerHTML=`<div class="lovegrid">${[['diary','📍','Nhật ký hẹn hò',(S.dates||[]).length+' buổi hẹn'],['caps','⏳','Thư gửi tương lai',cap?cap+' thư đã mở được!':(S.caps||[]).length+' thư'],['bucket','✅','100 điều làm cùng nhau',bk.filter(b=>b.done).length+'/'+bk.length+' đã làm'],['tl','💞','Dòng thời gian',T.length+' dấu mốc'],['cal','📅','Lịch chung',(S.events||[]).filter(e=>e.date>=todayKey()).length+' lịch sắp tới'],['gift','🎁','Hộp quà bí mật','Đặt quà trong nhà 3D'],['card','💌','Thiệp tự thiết kế','Tạo & gửi thiệp'],['book','📘','Xuất sổ kỷ niệm','Tệp in được']].map(([k,e,n,s])=>`<button class="gcard" data-lv="${k}"><b>${e}</b><h3>${n}</h3><span class="mu sm">${s}</span></button>`).join('')}</div>`;
  m.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>({diary:openDiary,caps:openCapsules,bucket:openBucket,tl:openTimeline,cal:()=>openCalendar(),gift:openGiftSend,card:openCard,book:exportBook})[b.dataset.lv]())}
