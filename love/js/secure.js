/* ================= BẢO MẬT & DỮ LIỆU: mã hoá, quy tắc Firebase, đổi mã nhà, sao lưu, dung lượng, dọn dẹp, ghé thăm ================= */
const RULES_STRICT=`rules_version='2';
service cloud.firestore {
  match /databases/{d}/documents {
    match /couples/{c} {
      function member(){ return request.auth!=null && exists(/databases/$(d)/documents/couples/$(c)/members/$(request.auth.uid)); }
      match /members/{u} { allow create: if request.auth!=null && request.auth.uid==u; allow read, delete: if member(); }
      match /{p=**} { allow read, write: if member(); }
    }
    match /public/{id} { allow read, create, update: if request.auth!=null; }
  }
}`;
/* ---- mã hoá AES-GCM: khoá nằm trong link mời, không bao giờ lưu lên máy chủ ---- */
let CKEY=null,CKEY_S=null;
async function cryptoKey(){const fb=ls.get('fb',null);if(S.mode!=='firebase'||!fb||!fb.e||!crypto.subtle)return null;if(CKEY&&CKEY_S===fb.e)return CKEY;
  const raw=Uint8Array.from(atob(fb.e),c=>c.charCodeAt(0));CKEY=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);CKEY_S=fb.e;return CKEY}
const u8b64=u=>btoa(String.fromCharCode(...u)),b64u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function encTxt(s){const k=await cryptoKey();if(!k||!s)return s;const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(s)));const all=new Uint8Array(12+ct.length);all.set(iv);all.set(ct,12);return 'enc1:'+u8b64(all)}
const DEC_CACHE=new Map();
async function decTxt(s){if(typeof s!=='string'||!s.startsWith('enc1:'))return s;if(DEC_CACHE.has(s))return DEC_CACHE.get(s);const k=await cryptoKey();if(!k)return '🔒 Tin đã mã hoá — mở link mời mới để đọc';
  try{const all=b64u8(s.slice(5)),pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:all.slice(0,12)},k,all.slice(12));const out=new TextDecoder().decode(pt);DEC_CACHE.set(s,out);return out}catch(e){return '🔒 Không giải mã được (khoá khác)'}}
async function decList(list,fields=['text']){for(const x of list)for(const f of fields)if(typeof x[f]==='string'&&x[f].startsWith('enc1:'))x[f]=await decTxt(x[f]);return list}
function newKeyB64(){return u8b64(crypto.getRandomValues(new Uint8Array(32)))}
function enableEncryption(){const fb=ls.get('fb',null);if(!fb)return;if(fb.e){toast('Mã hoá đã bật');return}fb.e=newKeyB64();ls.set('fb',fb);CKEY=null;syncUrl();
  openSheet('Đã bật mã hoá 🔐',`<p style="margin:0">Từ giờ chữ trong tin nhắn và thư tương lai được mã hoá bằng khoá chỉ có trong <b>link mời</b>. Google/Firebase không đọc được.</p><p style="margin:0"><b>Quan trọng:</b> gửi lại link mời mới cho ${esc(nm(partner()))}, nếu không người ấy sẽ không đọc được tin mới.</p><button class="btn" id="encSh">📤 Gửi link mời mới</button>`,()=>{$('#encSh').onclick=()=>shareLink(inviteLink(),'Link mới (đã bật mã hoá) vào Nhà Của Đôi Ta:')})}
/* ---- đăng ký thành viên (cho quy tắc chặt) ---- */
async function registerMember(fs,root){try{const u=firebase.auth().currentUser;if(u)await fs.doc(root+'members/'+u.uid).set({t:Date.now(),w:ls.get('me',null)||''},{merge:true})}catch(e){}}
/* ---- đổi mã nhà: chép toàn bộ dữ liệu sang mã mới ---- */
const ALL_COLS=['notes','photos','quizzes','ideas','wchat','dates','caps','events','gifts','stickers','songs','backups'],ALL_DOCS=['couple/main','live/A','live/B','games/caro','games/ludo','games/draw'];
async function changeHouseCode(delOld){if(S.mode!=='firebase'){toast('Chỉ dùng được với đồng bộ Firebase');return}
  const fb=ls.get('fb',null),fs=firebase.firestore(),o='couples/'+fb.k+'/',k2=(uid()+uid()+uid()).replace(/[^a-z0-9]/g,''),n='couples/'+k2+'/';let cnt=0;const st=$('#chgSt');const prog=t=>{if(st)st.textContent=t};
  try{await registerMember(fs,n);
    for(const p of ALL_DOCS){const s=await fs.doc(o+p).get();if(s.exists){await fs.doc(n+p).set(s.data());cnt++}}
    for(const c of ALL_COLS){const q=await fs.collection(o+c).get();for(const d of q.docs){await fs.doc(n+c+'/'+d.id).set(d.data());cnt++;if(cnt%10===0)prog(`Đã chép ${cnt} mục…`)}}
    const bl=await fs.collection(o+'blobs').get();for(const d of bl.docs){const m=d.data();for(let i=0;i<m.n;i++){const c=await fs.doc(o+`blobs/${d.id}/c/${i}`).get();if(c.exists)await fs.doc(n+`blobs/${d.id}/c/${i}`).set(c.data())}await fs.doc(n+'blobs/'+d.id).set(m);cnt++;prog(`Đã chép ${cnt} mục (tệp)…`)}
    if(delOld){for(const p of ALL_DOCS)await fs.doc(o+p).delete().catch(()=>{});for(const c of ALL_COLS){const q=await fs.collection(o+c).get();for(const d of q.docs)await d.ref.delete().catch(()=>{})}for(const d of bl.docs){for(let i=0;i<d.data().n;i++)await fs.doc(o+`blobs/${d.id}/c/${i}`).delete().catch(()=>{});await d.ref.delete().catch(()=>{})}}
    fb.k=k2;fb.e=fb.e||newKeyB64();ls.set('fb',fb);prog(`Xong ${cnt} mục. Đang tải lại…`);toast('Đã đổi mã nhà — nhớ gửi link mời mới cho người ấy');setTimeout(()=>location.replace(connUrl(fb,S.me)),1200)}
  catch(e){prog('Lỗi: '+(e.message||e.code));toast('Đổi mã nhà chưa xong — dữ liệu cũ vẫn còn nguyên')}}
/* ---- sao lưu tự động hằng tuần + khôi phục ---- */
async function autoBackup(force){if(!S.state||S.mode==='visit')return;const wk=String(weekNo());if(!force&&ls.get('bkW','')===wk)return;
  try{const snap=JSON.parse(JSON.stringify(S.state));await S.B.doc('backups/w'+wk).set({t:Date.now(),by:S.me,state:snap});ls.set('bkW',wk);if(force)toast('Đã sao lưu 💾')}catch(e){if(force)toast('Chưa sao lưu được')}}
function openBackups(){S.B.col('backups').listen('t',8,list=>{if(!$('#bkList'))return;$('#bkList').innerHTML=list.length?list.map(b=>`<div class="qrow"><span class="qe">💾</span><div class="sp"><b>${new Date(b.t).toLocaleString('vi-VN')}</b><div class="mu sm">${esc(nm(b.by))} · ${(JSON.stringify(b.state||{}).length/1024).toFixed(0)} KB</div></div><button class="btn ghost sm" data-rs="${esc(b.id)}">Khôi phục</button></div>`).join(''):'<p class="mu sm">Chưa có bản sao lưu.</p>';
  $('#bkList').querySelectorAll('[data-rs]').forEach(x=>x.onclick=e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa';return}const b=list.find(y=>y.id===x.dataset.rs);if(!b)return;const st={...b.state,members:S.state.members};S.B.doc('couple/main').set(st).then(()=>{toast('Đã khôi phục bản sao lưu');closeSheet()})})});
  openSheet('Sao lưu & khôi phục 💾',`<p class="mu sm" style="margin:0">App tự sao lưu dữ liệu nhà (xu, nội thất, thú cưng, trang trại, cài đặt…) mỗi tuần. Ảnh và tin nhắn không nằm trong bản sao lưu vì đã lưu riêng.</p><button class="btn" id="bkNow">💾 Sao lưu ngay</button><div id="bkList"><p class="mu sm">Đang tải…</p></div>`,()=>{$('#bkNow').onclick=()=>autoBackup(true)})}
/* ---- dung lượng & dọn dẹp ---- */
function storageStats(){const sz=s=>typeof s==='string'?s.length*.75:0;const c={'Ảnh album':0,'Ảnh trong chat':0,'Video':0,'Tệp':0,'Tin thoại':0,'Sticker':0,'Dữ liệu nhà':JSON.stringify(S.state||{}).length,'Nhật ký hẹn hò':0};
  S.photos.forEach(p=>c['Ảnh album']+=sz(p.img));S.notes.forEach(n=>{if(n.kind==='img')c['Ảnh trong chat']+=sz(n.img);if(n.kind==='video')c['Video']+=n.size||0;if(n.kind==='file')c['Tệp']+=n.size||0;if(n.kind==='voice')c['Tin thoại']+=n.size||0});
  (S.stickers||[]).forEach(s=>c['Sticker']+=sz(s.img));(S.dates||[]).forEach(d=>c['Nhật ký hẹn hò']+=sz(d.img));return c}
function openStorage(){const c=storageStats(),tot=Object.values(c).reduce((a,b)=>a+b,0),lim=S.mode==='firebase'?1024e6:S.mode==='artifact'?200e6:5e6;
  openSheet('Dung lượng 📦',`<div class="fd" style="font-size:26px">${fmtSize(Math.round(tot))} <span class="mu sm">/ khoảng ${fmtSize(lim)}${S.mode==='firebase'?' (gói miễn phí Firebase)':''}</span></div><div class="prog"><i style="width:${Math.min(100,tot/lim*100)}%"></i></div>
    ${Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="qrow"><span class="sp">${k}</span><b>${fmtSize(Math.round(v))}</b></div>`).join('')}
    <p class="mu sm" style="margin:0">Số liệu tính trên 200 tin và 90 ảnh gần nhất đang tải.</p><button class="btn ghost" id="cleanNow">🧹 Dọn dữ liệu tạm</button><button class="btn ghost" id="cleanOld" style="color:var(--rose)">🗑️ Xoá video/tệp cũ hơn 90 ngày</button>`,()=>{
    $('#cleanNow').onclick=()=>cleanup(true);
    $('#cleanOld').onclick=async e=>{const bt=e.currentTarget;if(!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để xoá vĩnh viễn';return}const old=S.notes.filter(n=>(n.kind==='video'||n.kind==='file')&&Date.now()-n.t>90*864e5);for(const n of old){await delBlob(n.blob);await S.B.doc('notes/'+n.id).set({from:n.from,t:n.t,del:true}).catch(()=>{})}toast(`Đã xoá ${old.length} tệp cũ`);closeSheet()}})}
async function cleanup(manual){const last=ls.get('cleanT',0);if(!manual&&Date.now()-last<7*864e5)return;ls.set('cleanT',Date.now());let n=0;
  try{const d=S.draw;if(d&&d.win&&Date.now()-d.t>864e5){await S.B.doc('games/draw').update({strokes:[],guesses:[]});n++}
    const co=S.state.cook;if(co&&co.r&&Date.now()-co.t>864e5){setState({cook:{r:'',by:'',t:0,done:true}},{silent:true});n++}
    const ch=S.state.chal||{},keep=Object.keys(ch).sort().slice(-14);if(Object.keys(ch).length>14){setState({chal:Object.fromEntries(keep.map(k=>[k,ch[k]]))},{silent:true});n++}
    const ck=S.state.checkins||{};if(Object.keys(ck).length>400){const kk=Object.keys(ck).sort().slice(-400);S.B.doc('couple/main').update({checkins:Object.fromEntries(kk.map(k=>[k,ck[k]]))}).catch(()=>{});n++}
    if(S.mode!=='artifact'){S.B.col('backups').listen('t',20,list=>{list.slice(4).forEach(b=>S.B.doc('backups/'+b.id).delete().catch(()=>{}))})}
    Object.keys(localStorage).filter(k=>/^ndt_(fishN|quiz|noteCoin|photoCoin|knowCoin|rem|rem2|tg|cafe|together|drw)_/.test(k)&&!k.includes(todayKey())).forEach(k=>{localStorage.removeItem(k);n++})}catch(e){}
  if(manual)toast(`Đã dọn ${n} mục dữ liệu tạm 🧹`)}
/* ---- ghé thăm nhà bạn bè (chỉ xem) ---- */
async function shareHome(){if(S.mode!=='firebase'){toast('Tính năng ghé thăm cần bật đồng bộ Firebase (bản web)');return}
  const fb=ls.get('fb',null),id=ls.get('shareId',null)||(uid()+uid());ls.set('shareId',id);const st=S.state;
  const snap={t:Date.now(),names:st.names,emoji:st.emoji,startDate:st.startDate,countFirstDay:st.countFirstDay,outfit:st.outfit||{},charName:st.charName||{},h3:{items:(st.h3||{}).items||[],paint:(st.h3||{}).paint||{}},land:st.land||{},tree:st.tree||{},pets:(st.pets||[]).map(p=>({id:p.id,k:p.k,name:p.name,lvl:p.lvl,acc:p.acc||'',by:p.by}))};
  try{await firebase.firestore().doc('public/'+id).set(snap);const url=location.origin+location.pathname+'?xem='+encodeURIComponent(b64e({c:fb.c,id}));
    openSheet('Mời bạn bè ghé thăm 🏡',`<p style="margin:0">Bạn bè mở link này sẽ xem được ngôi nhà 3D của hai bạn (chỉ xem, không thấy tin nhắn, ảnh hay dữ liệu riêng). Bấm lại nút này để cập nhật nhà mới nhất.</p><input readonly value="${esc(url)}"><div class="row"><button class="btn" id="shV">📤 Gửi link</button><button class="btn ghost" id="cpV">📋 Sao chép</button></div>`,()=>{$('#shV').onclick=()=>shareLink(url,'Ghé thăm nhà 3D của tụi mình nè 🏡');$('#cpV').onclick=()=>{const t=document.createElement('textarea');t.value=url;document.body.appendChild(t);copyText(t);t.remove()}})}
  catch(e){toast('Chưa chia sẻ được — kiểm tra Rules có phần /public (xem Cài đặt → Bảo mật)')}}
function memStore(seed){const data={'couple/main':seed},subs=new Set(),emit=()=>setTimeout(()=>subs.forEach(f=>f()));const ok=()=>Promise.resolve();
  return {doc(p){return{listen(n){const f=()=>n({id:p,exists:p in data,data:data[p]?JSON.parse(JSON.stringify(data[p])):null,fromCache:false});subs.add(f);setTimeout(f);return()=>subs.delete(f)},get(){return Promise.resolve({exists:p in data,data:data[p]})},set(d){data[p]=d;emit();return ok()},update(d){if(data[p])deepMerge(data[p],d);emit();return ok()},delete(){delete data[p];emit();return ok()}}},
    col(){return{add:ok,listen(f,l,cb){setTimeout(()=>cb([]));return()=>{}}}}}}
async function bootVisit(){const q=new URLSearchParams(location.search).get('xem');if(!q)return false;
  try{const j=b64d(q);await firebaseStore({c:j.c,k:'_visit_'});const s=await firebase.firestore().doc('public/'+j.id).get();if(!s.exists)throw new Error('Nhà này chưa được chia sẻ');
    const d=s.data(),st=deepMerge(defaultState(),{...d,coins:0});S.mode='visit';S.B=memStore(st);ls.set('me','A');S.tab='house';S.readOnly=true;
    document.body.classList.add('visit');const b=document.createElement('div');b.className='updbar';b.innerHTML=`<span>👀 Đang ghé thăm nhà của ${esc(d.names.A)} & ${esc(d.names.B)} · chỉ xem</span>`;document.body.appendChild(b);return true}
  catch(e){toast('Không mở được nhà để ghé thăm: '+(e.message||''));return false}}

/* ---- Cách A: nhà chung gắn cố định — chuyển dữ liệu cũ (nhà Firebase riêng hoặc dữ liệu trên máy) vào nhà chung nếu nhà chung còn trống ---- */
async function adoptHouse(from){
  try{const fs=firebase.firestore(),n='couples/'+APP_HOUSE.k+'/';const has=await fs.doc(n+'couple/main').get();if(has.exists)return;
    if(from==='local'){const raw=ls.get('db',null);if(!raw||!raw['couple/main'])return;toast('Đang chuyển dữ liệu trên máy vào nhà chung…');
      const st={...raw['couple/main'],members:{}};await fs.doc(n+'couple/main').set(st);
      for(const [p,d] of Object.entries(raw)){if(/^(notes|photos|dates|caps|events|songs|ideas|wchat|quizzes)\//.test(p))await fs.doc(n+p).set(d)}
      toast('Đã chuyển dữ liệu vào nhà chung 🏡');return}
    const o='couples/'+from+'/';const old=await fs.doc(o+'couple/main').get();if(!old.exists)return;toast('Đang chuyển nhà cũ vào nhà chung…');
    for(const p of ALL_DOCS){const d=await fs.doc(o+p).get();if(d.exists)await fs.doc(n+p).set(d.data())}
    for(const c of ALL_COLS){const q=await fs.collection(o+c).get();for(const d of q.docs)await fs.doc(n+c+'/'+d.id).set(d.data())}
    const bl=await fs.collection(o+'blobs').get();for(const d of bl.docs){const m=d.data();for(let i=0;i<m.n;i++){const c=await fs.doc(o+`blobs/${d.id}/c/${i}`).get();if(c.exists)await fs.doc(n+`blobs/${d.id}/c/${i}`).set(c.data())}await fs.doc(n+'blobs/'+d.id).set(m)}
    toast('Đã chuyển dữ liệu vào nhà chung 🏡')}catch(e){console.warn('adopt',e)}}
