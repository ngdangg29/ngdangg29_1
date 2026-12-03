/* ================= DỮ LIỆU TĨNH ================= */
const CATALOG=[
 // phòng khách
 {k:'sofa',e:'🛋️',n:'Sofa êm',p:150,c:'Phòng khách'},{k:'chair',e:'🪑',n:'Ghế gỗ',p:40,c:'Phòng khách'},
 {k:'tv',e:'📺',n:'TV',p:180,c:'Phòng khách'},{k:'clock',e:'🕰️',n:'Đồng hồ cổ',p:90,c:'Phòng khách'},
 {k:'frame',e:'🖼️',n:'Tranh treo',p:60,c:'Phòng khách'},{k:'lamp',e:'🪔',n:'Đèn dầu',p:35,c:'Phòng khách'},
 {k:'piano',e:'🎹',n:'Đàn piano',p:400,c:'Phòng khách'},{k:'guitar',e:'🎸',n:'Guitar',p:120,c:'Phòng khách'},
 {k:'game',e:'🎮',n:'Máy chơi game',p:160,c:'Phòng khách'},{k:'books',e:'📚',n:'Chồng sách',p:30,c:'Phòng khách'},
 {k:'radio',e:'📻',n:'Radio',p:70,c:'Phòng khách'},{k:'pc',e:'💻',n:'Laptop',p:220,c:'Phòng khách'},
 // phòng ngủ
 {k:'bed',e:'🛏️',n:'Giường đôi',p:250,c:'Phòng ngủ'},{k:'teddy',e:'🧸',n:'Gấu bông',p:45,c:'Phòng ngủ'},
 {k:'mirror',e:'🪞',n:'Gương',p:80,c:'Phòng ngủ'},{k:'candle',e:'🕯️',n:'Nến thơm',p:20,c:'Phòng ngủ'},
 {k:'bath',e:'🛁',n:'Bồn tắm',p:300,c:'Phòng ngủ'},{k:'luggage',e:'🧳',n:'Vali du lịch',p:60,c:'Phòng ngủ'},
 {k:'heartp',e:'💝',n:'Hộp quà tim',p:50,c:'Phòng ngủ'},{k:'ribbon',e:'🎀',n:'Nơ hồng',p:15,c:'Phòng ngủ'},
 // bếp
 {k:'cake',e:'🎂',n:'Bánh kem',p:40,c:'Bếp'},{k:'coffee',e:'☕',n:'Cà phê',p:15,c:'Bếp'},
 {k:'wine',e:'🍷',n:'Rượu vang',p:60,c:'Bếp'},{k:'pot',e:'🍲',n:'Nồi lẩu',p:55,c:'Bếp'},
 {k:'bento',e:'🍱',n:'Hộp cơm',p:25,c:'Bếp'},{k:'fruit',e:'🧺',n:'Giỏ trái cây',p:30,c:'Bếp'},
 {k:'tea',e:'🫖',n:'Ấm trà',p:35,c:'Bếp'},{k:'boba',e:'🧋',n:'Trà sữa',p:20,c:'Bếp'},
 // trang trí
 {k:'plant',e:'🪴',n:'Chậu cây',p:35,c:'Trang trí'},{k:'bouquet',e:'💐',n:'Bó hoa',p:40,c:'Trang trí'},
 {k:'rose',e:'🌹',n:'Hoa hồng',p:25,c:'Trang trí'},{k:'balloon',e:'🎈',n:'Bóng bay',p:10,c:'Trang trí'},
 {k:'lantern',e:'🏮',n:'Đèn lồng',p:30,c:'Trang trí'},{k:'xmas',e:'🎄',n:'Cây thông Noel',p:120,c:'Trang trí'},
 {k:'tank',e:'🐠',n:'Bể cá',p:110,c:'Trang trí'},{k:'disco',e:'🪩',n:'Quả cầu disco',p:90,c:'Trang trí'},
 {k:'star',e:'⭐',n:'Ngôi sao',p:15,c:'Trang trí'},{k:'gift',e:'🎁',n:'Hộp quà',p:30,c:'Trang trí'},
 // sân vườn
 {k:'tree',e:'🌳',n:'Cây lớn',p:90,c:'Sân vườn'},{k:'palm',e:'🌴',n:'Cây dừa',p:100,c:'Sân vườn'},
 {k:'pine',e:'🌲',n:'Cây thông',p:80,c:'Sân vườn'},{k:'sunfl',e:'🌻',n:'Hướng dương',p:20,c:'Sân vườn'},
 {k:'tulip',e:'🌷',n:'Tulip',p:20,c:'Sân vườn'},{k:'fount',e:'⛲',n:'Đài phun nước',p:350,c:'Sân vườn'},
 {k:'tent',e:'⛺',n:'Lều cắm trại',p:140,c:'Sân vườn'},{k:'swing',e:'🎠',n:'Đu quay',p:260,c:'Sân vườn'},
 {k:'car',e:'🚗',n:'Xe hơi',p:500,c:'Sân vườn'},{k:'bike',e:'🚲',n:'Xe đạp đôi',p:120,c:'Sân vườn'},
 {k:'moto',e:'🛵',n:'Xe máy',p:300,c:'Sân vườn'},{k:'mailbox',e:'📮',n:'Hòm thư',p:40,c:'Sân vườn'},
];
const CAT_BY=Object.fromEntries(CATALOG.map(x=>[x.k,x]));
const WALLS=[
 {k:'rose',n:'Hồng phấn',v:'#f6d3dc',p:0},{k:'cream',n:'Kem sữa',v:'#f3e7d3',p:0},
 {k:'mint',n:'Bạc hà',v:'#cdeee4',p:60},{k:'sky',n:'Xanh trời',v:'#cfe2fb',p:60},
 {k:'lav',n:'Oải hương',v:'#ded2f5',p:60},{k:'peach',n:'Đào',v:'#fbd9c4',p:60},
 {k:'stripe',n:'Sọc kẹo',v:'repeating-linear-gradient(90deg,#fbe1e8 0 18px,#fff4f7 18px 36px)',p:120},
 {k:'dots',n:'Chấm bi',v:'radial-gradient(#f39ab0 2.5px,transparent 3px) 0 0/22px 22px,#fff1f4',p:120},
 {k:'night',n:'Bầu trời đêm',v:'radial-gradient(#fff 1px,transparent 1.5px) 0 0/30px 30px,linear-gradient(#232a5c,#4a3a86)',p:200},
 {k:'brick',n:'Gạch đỏ',v:'linear-gradient(#e7c2b0 2px,transparent 2px) 0 0/40px 20px,linear-gradient(90deg,#e7c2b0 2px,transparent 2px) 0 0/40px 40px,#c9785e',p:150},
];
const FLOORS=[
 {k:'wood',n:'Gỗ sồi',v:'repeating-linear-gradient(90deg,#c48a5a 0 46px,#b57b4c 46px 48px),#c48a5a',p:0},
 {k:'tile',n:'Gạch trắng',v:'linear-gradient(#d9d9e3 1px,transparent 1px) 0 0/34px 34px,linear-gradient(90deg,#d9d9e3 1px,transparent 1px) 0 0/34px 34px,#f6f6fa',p:0},
 {k:'grass',n:'Cỏ xanh',v:'repeating-linear-gradient(100deg,#7cc66b 0 6px,#6db95c 6px 12px)',p:0},
 {k:'carpet',n:'Thảm hồng',v:'radial-gradient(#ffb8c8 3px,transparent 3.5px) 0 0/24px 24px,#f68aa5',p:100},
 {k:'dark',n:'Gỗ óc chó',v:'repeating-linear-gradient(90deg,#6b4532 0 46px,#5a3a2a 46px 48px)',p:100},
 {k:'check',n:'Caro',v:'conic-gradient(#f2f2f2 25%,#3b3b4a 0 50%,#f2f2f2 0 75%,#3b3b4a 0) 0 0/40px 40px',p:120},
 {k:'sand',n:'Cát biển',v:'radial-gradient(#e6c98f 1px,transparent 1.5px) 0 0/10px 10px,#f3dfb1',p:120},
 {k:'marble',n:'Đá cẩm thạch',v:'linear-gradient(135deg,#f4f1f6 0%,#e3dce8 30%,#f8f6fa 55%,#ddd3e4 100%)',p:180},
];
const W_BY=Object.fromEntries(WALLS.map(x=>[x.k,x])), F_BY=Object.fromEntries(FLOORS.map(x=>[x.k,x]));
const ROOMS=[{k:'living',n:'Phòng khách',e:'🛋️'},{k:'bed',n:'Phòng ngủ',e:'🛏️'},{k:'kitchen',n:'Bếp',e:'🍳'},{k:'garden',n:'Sân vườn',e:'🌳'}];
const PETS=[
 {k:'cat',e:'🐱',n:'Mèo',p:0},{k:'dog',e:'🐶',n:'Cún',p:0},{k:'bunny',e:'🐰',n:'Thỏ',p:150},
 {k:'ham',e:'🐹',n:'Hamster',p:120},{k:'fox',e:'🦊',n:'Cáo',p:250},{k:'panda',e:'🐼',n:'Gấu trúc',p:400},
 {k:'pen',e:'🐧',n:'Chim cánh cụt',p:300},{k:'duck',e:'🦆',n:'Vịt',p:100},{k:'uni',e:'🦄',n:'Kỳ lân',p:800},
];
const P_BY=Object.fromEntries(PETS.map(x=>[x.k,x]));
const FOODS=[
 {k:'fish',e:'🐟',n:'Cá',p:12,h:30},{k:'bone',e:'🍖',n:'Thịt',p:15,h:35},{k:'carrot',e:'🥕',n:'Cà rốt',p:8,h:20},
 {k:'milk',e:'🥛',n:'Sữa',p:6,h:15},{k:'cookie',e:'🍪',n:'Bánh quy',p:10,h:15,j:10},{k:'cake2',e:'🍰',n:'Bánh ngọt',p:25,h:30,j:25},
];
const FD_BY=Object.fromEntries(FOODS.map(x=>[x.k,x]));
const MOODS=['😍','🥰','😊','😐','😢','😤'];
const QUESTIONS=[
 'Khoảnh khắc nào khiến bạn biết mình đã thích người kia?','Món ăn nào làm bạn nhớ tới người ấy?','Nếu được đi du lịch cùng nhau ngay mai, bạn chọn đâu?',
 'Điều nhỏ nhặt nào người ấy làm khiến bạn thấy được yêu?','Bài hát nào là “bài hát của chúng mình”?','Bạn muốn cùng nhau học thêm điều gì?',
 'Kỷ niệm buồn cười nhất của hai đứa là gì?','Một điều bạn muốn cảm ơn người ấy mà chưa nói?','5 năm nữa bạn muốn hai đứa đang ở đâu, làm gì?',
 'Ngày hẹn hò hoàn hảo của bạn trông như thế nào?','Thói quen nào của người ấy bạn thấy đáng yêu nhất?','Bạn thích được an ủi theo cách nào khi buồn?',
 'Lần cãi nhau nào giúp hai đứa hiểu nhau hơn?','Biệt danh nào bạn muốn gọi người ấy?','Nếu tình yêu này là một bộ phim, nó tên gì?',
 'Điều gì ở bản thân bạn thay đổi từ khi yêu?','Bạn muốn cùng nhau đón Tết ở đâu?','Món quà ý nghĩa nhất bạn từng nhận từ người ấy?',
 'Bạn sợ điều gì nhất trong một mối quan hệ?','Một lời hứa nhỏ bạn muốn hai đứa cùng giữ?','Ba từ mô tả người ấy?',
 'Cách bạn thể hiện tình cảm nhiều nhất: lời nói, hành động, quà, thời gian hay chạm?','Lần đầu gặp, ấn tượng của bạn về người ấy là gì?',
 'Bạn muốn nuôi thú cưng gì cùng nhau ngoài đời?','Điều bạn mong người ấy hiểu về mình hơn?','Một ước mơ bạn chưa kể với ai?',
];
const DATE_IDEAS=['Đi xem phim','Nấu ăn cùng nhau','Picnic công viên','Uống trà sữa','Đi dạo bờ hồ','Chơi board game','Chụp ảnh photobooth','Ăn lẩu','Ngắm hoàng hôn','Đi chợ đêm','Karaoke','Viết thư tay cho nhau'];

/* ================= TIỆN ÍCH ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pad=n=>String(n).padStart(2,'0');
const todayKey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseD=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const fmtD=s=>{const d=typeof s==='string'?parseD(s):s;return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`};
const dayDiff=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
const ls={get(k,d){try{const v=localStorage.getItem('ndt_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('ndt_'+k,JSON.stringify(v))}catch(e){}}};
function deepMerge(t,s){for(const k in s){const v=s[k];if(v&&typeof v==='object'&&!Array.isArray(v)){if(!t[k]||typeof t[k]!=='object'||Array.isArray(t[k]))t[k]={};deepMerge(t[k],v)}else t[k]=v}return t}
function toast(msg){document.querySelectorAll('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
function floatAt(x,y,e='💗',n=6){for(let i=0;i<n;i++){const f=document.createElement('div');f.className='float';f.textContent=e;f.style.left=(x+(Math.random()*60-30))+'px';f.style.top=(y+(Math.random()*20-10))+'px';f.style.animationDelay=(i*0.08)+'s';document.body.appendChild(f);setTimeout(()=>f.remove(),2000)}}

/* ================= TRẠNG THÁI & ĐỒNG BỘ ================= */
function defaultState(){
  const room=(wall,floor,items)=>({wall,floor,items});
  return {v:2,startDate:'',names:{A:'Anh iu',B:'Em iu'},emoji:{A:'👦',B:'👧'},countFirstDay:true,coins:300,members:{},
    house:{rooms:{
      living:room('rose','wood',[{id:'s1',k:'sofa',x:50,y:88,s:1.6,f:0},{id:'s2',k:'plant',x:15,y:86,s:1.1,f:0},{id:'s3',k:'frame',x:50,y:40,s:1,f:0}]),
      bed:room('lav','carpet',[{id:'s4',k:'bed',x:50,y:90,s:1.7,f:0},{id:'s5',k:'teddy',x:80,y:85,s:1,f:0}]),
      kitchen:room('cream','tile',[{id:'s6',k:'pot',x:40,y:82,s:1.1,f:0},{id:'s7',k:'coffee',x:65,y:82,s:.9,f:0}]),
      garden:room('sky','grass',[{id:'s8',k:'tree',x:20,y:80,s:2,f:0},{id:'s9',k:'tulip',x:60,y:90,s:1,f:0}]),
    }},
    inv:{}, themes:{wall:['rose','cream','lav','sky'],floor:['wood','tile','grass','carpet']},
    pets:[], foods:{fish:2,carrot:2}, dates:[], checkins:{}, pings:{}, best:{}, tree:{xp:0,stage:0,w:{}}, roadmap:{}, readChat:{}, outfit:{}, ownHats:[], ownWear:[], charName:{}, nick:{}, sets:{}};
}
const S={wchat:[],mode:'local',B:null,state:null,me:null,myId:null,user:null,notes:[],photos:[],quizzes:[],ideas:[],caro:null,
  writeChain:Promise.resolve(),readOnly:false,tab:ls.get('tab','home'),busy:false,pendingRender:false,synced:false,loadedOnce:{},remDone:false};

/* Bộ chuyển đổi kho dữ liệu: cùng một giao diện cho Claude (db), Firebase và bộ nhớ máy */
function flatten(o,pre=[],out=[]){for(const k in o){const v=o[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length)flatten(v,pre.concat(k),out);else out.push([pre.concat(k),v])}return out}
function wrapStore(docFn,colFn,fire){
  const snapOf=s=>({id:s.id,exists:!!s.exists,data:s.exists?s.data():null,fromCache:!!(s.metadata&&s.metadata.fromCache)});
  return {
    doc(p){const r=docFn(p);return{
      listen:(n,e)=>r.onSnapshot(s=>n(snapOf(s)),e||(()=>{})),
      get:()=>r.get().then(snapOf),
      set:d=>r.set(d),
      update:d=>{if(!fire)return r.update(d);const fl=flatten(d);if(!fl.length)return Promise.resolve();const FP=firebase.firestore.FieldPath,a=[];fl.forEach(([s,v])=>a.push(new FP(...s),v));return r.update(...a)},
      delete:()=>r.delete()}},
    col(p){const c=colFn(p);return{
      add:d=>c.add(d),
      listen:(field,lim,cb,e)=>c.orderBy(field,'desc').limit(lim).onSnapshot(q=>cb(q.docs.map(d=>({id:d.id,...d.data()}))),e||(()=>{}))}}
  };
}
function localStore(){
  let data=ls.get('db',null);
  if(!data){data={};const old=ls.get('state',null);if(old){const notes=old.notesLocal||[];delete old.notesLocal;data['couple/main']=old;notes.forEach(n=>{data['notes/'+uid()]=n})}}
  const subs=new Set(),cl=x=>JSON.parse(JSON.stringify(x));
  const save=()=>{try{localStorage.setItem('ndt_db',JSON.stringify(data))}catch(e){toast('Bộ nhớ trình duyệt đã đầy — xóa bớt ảnh hoặc bật đồng bộ Firebase.');throw {code:'quota_exceeded'}}};
  const emit=()=>setTimeout(()=>subs.forEach(f=>f()));
  return {
    doc(p){return{
      listen(n){const f=()=>n({id:p.split('/').pop(),exists:p in data,data:p in data?cl(data[p]):null,fromCache:false});subs.add(f);setTimeout(f);return()=>subs.delete(f)},
      get(){return Promise.resolve({id:p.split('/').pop(),exists:p in data,data:p in data?cl(data[p]):null,fromCache:false})},
      set(d){data[p]=cl(d);save();emit();return Promise.resolve()},
      update(d){if(!(p in data))return Promise.reject({code:'invalid_argument'});deepMerge(data[p],cl(d));save();emit();return Promise.resolve()},
      delete(){delete data[p];save();emit();return Promise.resolve()}}},
    col(p){const depth=p.split('/').length+1;return{
      add(d){data[p+'/'+uid()]=cl(d);save();emit();return Promise.resolve()},
      listen(field,lim,cb){const f=()=>cb(Object.keys(data).filter(k=>k.startsWith(p+'/')&&k.split('/').length===depth).map(k=>({id:k.split('/').pop(),...cl(data[k])})).sort((a,b)=>(b[field]||0)-(a[field]||0)).slice(0,lim));subs.add(f);setTimeout(f);return()=>subs.delete(f)}}}
  };
}
const FB_V='10.12.2';
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('Không tải được thư viện Firebase (kiểm tra mạng)'));document.head.appendChild(s)})}
async function firebaseStore(fb){
  const base=`https://www.gstatic.com/firebasejs/${FB_V}/`;
  if(!window.firebase){await loadScript(base+'firebase-app-compat.js');await Promise.all([loadScript(base+'firebase-auth-compat.js'),loadScript(base+'firebase-firestore-compat.js')])}
  if(!firebase.apps.length)firebase.initializeApp(fb.c);
  try{await firebase.auth().signInAnonymously()}catch(e){console.warn('Đăng nhập ẩn danh chưa bật',e)}
  if(fb.k!=='_visit_')await registerMember(firebase.firestore(),'couples/'+fb.k+'/');
  const fs=firebase.firestore(),root='couples/'+fb.k+'/';
  if(!S.persistTried){S.persistTried=true;try{await fs.enablePersistence({synchronizeTabs:true})}catch(e){}}
  return wrapStore(p=>fs.doc(root+p),p=>fs.collection(root+p),true);
}
function parseFirebaseConfig(txt){
  const c={};String(txt).replace(/["']?(\w+)["']?\s*:\s*["']([^"']+)["']/g,(_,k,v)=>{c[k]=v});
  return c.apiKey&&c.projectId&&c.appId?c:null;
}
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const b64d=s=>JSON.parse(decodeURIComponent(escape(atob(s))));
/* ================= DỄ DÙNG CHO NGƯỜI MỚI ================= */
/* APP_FB: dán firebaseConfig vào đây để có link mời NGẮN (?nha=…&ai=B). Để null thì dùng link dài (?j=…). */
const APP_FB={apiKey:"AIzaSyDOeg9zhLwkk3WElR8V54-a6ynakff4oJ0",authDomain:"hdangiuhgiangiu.firebaseapp.com",projectId:"hdangiuhgiangiu",storageBucket:"hdangiuhgiangiu.firebasestorage.app",messagingSenderId:"167877239086",appId:"1:167877239086:web:26621f7e4a74ae00ab9abf",measurementId:"G-GYPY0210NX"}; // CẤU HÌNH FIREBASE GẮN CỐ ĐỊNH (Cách A) — điền vào để mọi máy tự kết nối
const APP_HOUSE={k:'178c343ffde99311d8057096',e:'ZqwgTuKKASpMDmhGCzw8WQpsoo0pA3y5HIYCumysqp4='}; // mã nhà chung cố định của hai người
/* Kết nối luôn nằm trong địa chỉ trang (?nha / ?j) để khi "Thêm vào MH chính" (iPhone dùng bộ nhớ riêng) app vẫn vào đúng nhà. */
function connUrl(fb,w){
  const base=location.origin+location.pathname;if(!fb)return base;
  if(APP_FB&&fb.c&&fb.c.projectId===APP_FB.projectId)return `${base}?nha=${encodeURIComponent(fb.k)}${w?'&ai='+w:''}`;
  const j={c:fb.c,k:fb.k};if(fb.e)j.e=fb.e;if(w)j.w=w;return `${base}?j=${encodeURIComponent(b64e(j))}`;
}
function inviteLink(w){return connUrl(ls.get('fb',null),w||partner())}
function readJoinHash(){
  const q=new URLSearchParams(location.search);let fb=null,w=null,bad=false;
  const take=s=>{try{const j=b64d(s);if(j&&j.c&&j.k){fb={c:j.c,k:j.k};if(j.e)fb.e=j.e;w=j.w||null}else bad=true}catch(e){bad=true}};
  if(location.hash.startsWith('#join='))take(decodeURIComponent(location.hash.slice(6)));
  if(q.get('j'))take(q.get('j'));
  if(q.get('nha')&&APP_FB){fb={c:APP_FB,k:q.get('nha')};w=q.get('ai')}
  if(bad&&!fb){setTimeout(()=>toast('Link mời không đúng — nhờ người ấy gửi lại nhé'),300);return}
  if(!fb)return;
  const cur=ls.get('fb',null),isNew=!cur||cur.k!==fb.k;
  ls.set('fb',fb);
  if(w==='A'||w==='B'){if(isNew||!ls.get('me',null))ls.set('me',w)}else if(isNew)ls.set('me',null);
  if(isNew){S.joined=true;ls.set('tourDone',false)}
}
function syncUrl(){if(S.mode!=='firebase')return;const u=connUrl(ls.get('fb',null),S.me);if(u!==location.href)history.replaceState(null,'',u)}

const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const UA=navigator.userAgent;
const inAppName=()=>/Zalo/i.test(UA)?'Zalo':/FBAN|FBAV|FB_IAB|Messenger/i.test(UA)?'Facebook/Messenger':/Instagram/i.test(UA)?'Instagram':/TikTok|musical_ly|Bytedance/i.test(UA)?'TikTok':/\bLine\//i.test(UA)?'LINE':'';
const isIOS=()=>/iPhone|iPad|iPod/i.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isAndroid=()=>/Android/i.test(UA);
let installEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(S.tab==='home')requestRender()});
addEventListener('appinstalled',()=>{installEvt=null;ls.set('installed',true);toast('Đã cài app 🎉 Mở từ biểu tượng trên màn hình chính nhé')});

/* Thẻ nhắc nhở ở Trang chủ: cài app / bật thông báo — chỉ bản web */
function easyCards(){
  if(S.mode==='artifact')return '';
  let h='';
  const app=inAppName();
  if(app)h+=`<section class="card easy warn"><b>⚠️ Bạn đang mở trong ${app}</b><span class="sm">Trình duyệt của ${app} không lưu app lâu dài. Bấm để xem cách mở bằng trình duyệt chính.</span><button class="btn" data-easy="install">Xem cách mở</button></section>`;
  else if(!isStandalone()&&!ls.get('hideInstall',false))h+=`<section class="card easy"><b>📲 Cài app lên màn hình chính</b><span class="sm">Lần sau chỉ cần chạm biểu tượng là vào nhà, không cần tìm link.</span><div class="row"><button class="btn" data-easy="install">${installEvt?'Cài ngay (1 chạm)':'Xem cách cài'}</button><button class="btn ghost sm" data-easy="later">Để sau</button></div></section>`;
  else if('Notification' in window&&Notification.permission==='default'&&!ls.get('hideNotif',false))h+=`<section class="card easy"><b>🔔 Bật thông báo</b><span class="sm">Biết ngay khi ${esc(nm(partner()))} nhắn tin, gửi ảnh, ôm bạn trong biệt thự.</span><div class="row"><button class="btn" data-easy="notif">Bật thông báo</button><button class="btn ghost sm" data-easy="nolater">Để sau</button></div></section>`;
  return h;
}
function bindEasy(m){
  m.querySelectorAll('[data-easy]').forEach(b=>b.onclick=async()=>{const k=b.dataset.easy;
    if(k==='install'){if(installEvt){installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;render()}else openInstallGuide()}
    if(k==='later'){ls.set('hideInstall',true);render()}
    if(k==='nolater'){ls.set('hideNotif',true);render()}
    if(k==='notif'){try{const r=await Notification.requestPermission();toast(r==='granted'?'Đã bật thông báo 🔔':'Chưa bật được — có thể bật lại trong Cài đặt');if(r==='granted')notifyTest()}catch(e){toast('Máy này chưa hỗ trợ thông báo')}render()}
  });
}
function stepList(steps){return `<ol class="bigsteps">${steps.map(s=>`<li><span class="ic">${s[0]}</span><span>${s[1]}</span></li>`).join('')}</ol>`}
function openInstallGuide(){
  const app=inAppName(),link=S.mode==='firebase'?connUrl(ls.get('fb',null),S.me):location.href;
  let html='';
  if(app)html=`<p style="margin:0">Bạn đang mở link bên trong <b>${app}</b>. Hãy mở bằng trình duyệt chính của máy:</p>
    ${stepList(isIOS()?[['⋯','Bấm nút <b>⋯</b> hoặc biểu tượng la bàn ở góc màn hình'],['🧭','Chọn <b>Mở bằng Safari</b> (hoặc “Mở trong trình duyệt”)'],['📲','Trong Safari, làm tiếp các bước cài app']]
      :[['⋮','Bấm nút <b>⋮</b> hoặc <b>⋯</b> ở góc trên bên phải'],['🌐','Chọn <b>Mở bằng trình duyệt</b> / <b>Mở trong Chrome</b>'],['📲','Trong Chrome, làm tiếp các bước cài app']])}
    <p class="mu sm" style="margin:0">Không thấy nút đó? Sao chép link rồi dán vào ${isIOS()?'Safari':'Chrome'}:</p>`;
  else if(isIOS())html=`<p style="margin:0">Trên iPhone/iPad, dùng <b>Safari</b>:</p>${stepList([['<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="4" y="10" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>','Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới cùng'],['➕','Kéo xuống, chọn <b>Thêm vào MH chính</b>'],['✅','Bấm <b>Thêm</b> ở góc trên bên phải'],['🏡','Ra màn hình chính, chạm biểu tượng <b>Đôi Ta</b> để mở']])}`;
  else if(isAndroid())html=installEvt?`<p style="margin:0">Máy bạn cài được bằng 1 chạm:</p><button class="btn" id="doInstall" style="padding:14px">📲 Cài app ngay</button>`
    :`<p style="margin:0">Trên Android, dùng <b>Chrome</b>:</p>${stepList([['⋮','Bấm nút <b>⋮</b> ở góc trên bên phải'],['📲','Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>'],['✅','Bấm <b>Cài đặt</b> / <b>Thêm</b>'],['🏡','Chạm biểu tượng <b>Đôi Ta</b> trên màn hình chính để mở']])}`;
  else html=`<p style="margin:0">Trên máy tính có thể dùng ngay trong trình duyệt. Muốn cài lên điện thoại: mở link này trên điện thoại hoặc quét mã QR trong ⚙️ Cài đặt.</p>`;
  html+=`<input id="gLink" readonly value="${esc(link)}" aria-label="Link app"><div class="row"><button class="btn ghost" id="gCopy">📋 Sao chép link</button></div>
    <p class="mu sm" style="margin:0">Không cần tài khoản, không cần mật khẩu. Dữ liệu nằm trong link riêng của hai bạn.</p>`;
  openSheet('Cài app lên điện thoại',html,()=>{
    $('#gCopy').onclick=()=>copyText($('#gLink'));
    const d=$('#doInstall');if(d)d.onclick=async()=>{installEvt.prompt();try{await installEvt.userChoice}catch(e){}installEvt=null;closeSheet();render()};
  });
}
const TOUR=[
 ['💗','Đếm ngày yêu','Trang đầu hiện số ngày hai bạn bên nhau. Mỗi ngày bấm một biểu tượng cảm xúc để <b>điểm danh</b>, nhận xu 🪙. Bấm <b>Nhớ</b> để người ấy nhận được ngay.'],
 ['🏡','Biệt thự chung','<b>Chạm sàn</b> để nhân vật đi. <b>Chạm đồ vật</b> để ngồi, nằm, chơi đàn. <b>Chạm người ấy</b> để ôm, hôn, nhảy cùng. Gõ chữ vào ô “Nói gì đó…” để nói chuyện. Nút <b>👗</b> mở phòng thay đồ: đổi đồ, đặt tên nhân vật, biệt danh, chọn đồ cho người ấy.'],
 ['🛍️','Trang trí & nuôi thú cưng','Dùng xu mua nội thất, nút ✏️ Sắp xếp để kéo đồ. Tab 🐾 để nhận nuôi và cho thú cưng ăn mỗi ngày.'],
 ['🎮','Trò chơi & kỷ niệm','Chơi caro, đố nhau, lật thẻ để kiếm xu. Tab 📔 để nhắn tin, đăng ảnh chung, ghi ngày quan trọng.'],
 ['💡','Cần thêm gì cứ nói','Nút 💡 trên cùng để bình chọn tính năng mới. Nút ⚙️ để đổi tên, chữ to, xem lại hướng dẫn này.'],
];
function openTour(i=0){
  const t=TOUR[i];
  openSheet(`Hướng dẫn nhanh · ${i+1}/${TOUR.length}`,`<div class="tour"><div class="tic">${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}</p></div>
    <div class="dots">${TOUR.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
    <div class="row">${i>0?'<button class="btn ghost" id="tPrev">← Trước</button>':'<button class="btn ghost" id="tSkip">Bỏ qua</button>'}<span class="sp"></span><button class="btn" id="tNext">${i<TOUR.length-1?'Tiếp →':'Bắt đầu thôi 💞'}</button></div>`,()=>{
    const done=()=>{ls.set('tourDone',true);closeSheet();if(S.mode!=='artifact'&&!isStandalone()&&(isIOS()||isAndroid()||inAppName()))setTimeout(openInstallGuide,250)};
    $('#tNext').onclick=()=>i<TOUR.length-1?openTour(i+1):done();
    const p=$('#tPrev');if(p)p.onclick=()=>openTour(i-1);
    const s=$('#tSkip');if(s)s.onclick=done;
  });
}
function openWelcome(){
  const st=S.state;
  openSheet('Chào mừng về nhà 💞',`<div class="tour"><div class="tic">${esc(st.emoji[S.me])}❤️${esc(st.emoji[partner()])}</div>
    <h3>Chào ${esc(nm(S.me))}!</h3><p><b>${esc(nm(partner()))}</b> đã mời bạn vào ngôi nhà chung. Hai bạn đã bên nhau <b>${countDays().toLocaleString('vi-VN')} ngày</b> rồi đó.</p>
    <p class="mu sm">Không phải ${esc(nm(S.me))}? <button class="btn ghost sm" id="wSw">Tôi là ${esc(nm(partner()))}</button></p></div>
    <button class="btn" id="wGo" style="padding:14px">Vào nhà 🏡</button>`,()=>{
    $('#wGo').onclick=()=>{closeSheet();openTour(0)};
    $('#wSw').onclick=()=>{ls.set('me',partner());S.me=partner();closeSheet();LV.started=false;LV.me=null;liveInit();syncUrl();render();openTour(0)};
  });
}
function firstRunHelp(){
  if(S.helpShown)return;S.helpShown=true;
  if(S.joined){setTimeout(openWelcome,400);return}
  if(!ls.get('tourDone',false))setTimeout(()=>openTour(0),500);
}
function applyBig(){document.documentElement.classList.toggle('big',!!ls.get('big',false))}
async function shareLink(url,text){
  if(navigator.share){try{await navigator.share({title:'Nhà Của Đôi Ta',text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  const t=document.createElement('textarea');t.value=url;document.body.appendChild(t);await copyText(t);t.remove();
}

/* Gom các thay đổi trong ~0,4 giây thành 1 lần ghi (tiết kiệm lượt ghi Firebase) */
function setState(patch,{silent}={}){
  deepMerge(S.state,patch);
  S.pendingPatch=deepMerge(S.pendingPatch||{},JSON.parse(JSON.stringify(patch)));
  clearTimeout(S.flushT);S.flushT=setTimeout(flushState,150);
  renderTop();
  if(!silent)render();
}
function flushState(){
  clearTimeout(S.flushT);const p=S.pendingPatch;if(!p)return S.writeChain;S.pendingPatch=null;
  S.writeChain=S.writeChain.then(()=>S.B.doc('couple/main').update(p)).catch(e=>{
    if(e&&(e.code==='invalid_argument'||e.code==='permission-denied')){S.readOnly=true;toast(S.mode==='firebase'?'Firebase từ chối ghi — kiểm tra Rules của Firestore.':'Bạn chỉ có quyền xem — nhờ người tạo cấp quyền Contributor/Editor.')}
    else if(e&&e.code==='quota_exceeded')toast('Kho dữ liệu đã đầy.');
    else toast('Chưa lưu được, kiểm tra mạng nhé.');
  });
  return S.writeChain;
}
addEventListener('pagehide',()=>flushState());
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushState()});
function addCoins(n){setState({coins:Math.max(0,(S.state.coins||0)+n)},{silent:true});renderTop()}
function spend(n){if((S.state.coins||0)<n){toast('Chưa đủ xu 🪙 — chơi mini game hoặc điểm danh để kiếm thêm.');return false}addCoins(-n);return true}

let swReg=null;
async function boot(){
  bindChrome();applyOneHand();applySeason();applyLang();
  if(await bootVisit()){subscribeAll();return}
  readJoinHash();
  const inClaude=!!(window.claude&&typeof window.claude.use==='function');
  if(inClaude){
    let db=null,user=null;
    try{[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')])}catch(e){}
    if(db){S.mode='artifact';S.user=user;try{S.myId=user?await user.id():null}catch(e){}S.B=wrapStore(p=>db.doc(p),p=>db.collection(p),false)}
  }
  let adopt=null;
  if(APP_FB&&!inClaude){const cur=ls.get('fb',null);if(!cur||cur.k!==APP_HOUSE.k){adopt=cur&&cur.c&&cur.c.projectId===APP_FB.projectId?cur.k:'local';ls.set('fb',{c:APP_FB,k:APP_HOUSE.k,e:APP_HOUSE.e})}}
  if(!S.B){const fb=ls.get('fb',null);if(fb&&!inClaude){try{S.B=await firebaseStore(fb);S.mode='firebase';if(adopt)await adoptHouse(adopt)}catch(e){toast((e&&e.message)||'Không kết nối được Firebase — tạm dùng dữ liệu trên máy')}}}
  if(!S.B){S.mode='local';S.B=localStore()}
  if(!inClaude&&'serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').then(r=>{swReg=r;watchSW(r)}).catch(()=>{})}
  startVersionCheck();
  subscribeAll();
}
function subscribeAll(){
  let loaded=false;
  const tm=setTimeout(()=>{if(!loaded)$('#main').innerHTML='<div class="splash"><div><div class="beat">💗</div><p class="mu">Chưa kết nối được dữ liệu chung. Kiểm tra mạng, trang sẽ tự cập nhật khi kết nối lại.</p></div></div>'},10000);
  S.B.doc('couple/main').listen(snap=>{
    if(!snap.fromCache){loaded=true;clearTimeout(tm);S.synced=true}
    if(!snap.exists){if(!snap.fromCache){S.state=null;renderSetup()}return}
    S.state=deepMerge(defaultState(),snap.data||{});
    if(S.pendingPatch)deepMerge(S.state,JSON.parse(JSON.stringify(S.pendingPatch)));
    resolveMe();
    if(!S.me){renderWho();return}
    checkPing();liveInit();syncUrl();requestRender();reminders();firstRunHelp();if(!S.dailyDone&&S.mode!=='visit'){S.dailyDone=true;setTimeout(()=>{loginReward();reminders2();autoBackup();cleanup();achCheck()},1800)}if(W.ready){syncItems();applyPaint();refreshLoveTree();updLandSigns();farmSync();vaultSync()}initPrivNick();S.wdRefresh&&S.wdRefresh();S.chatRefresh&&S.chatRefresh();updChatBadge();
  },e=>{loaded=true;clearTimeout(tm);toast('Mất kết nối dữ liệu chung ('+((e&&(e.code||e.message))||'lỗi')+')');if(!S.state)$('#main').innerHTML=`<div class="splash"><div><div style="font-size:40px">⚠️</div><p class="mu">Không đọc được dữ liệu chung.${S.mode==='firebase'?' Kiểm tra Rules của Firestore và bật đăng nhập Ẩn danh (xem hướng dẫn trong Cài đặt).':''}</p><button class="btn ghost" onclick="openSettings()">Mở cài đặt</button></div></div>`});
  S.B.col('notes').listen('t',200,async d=>{await decList(d);S.notes=d.reverse();onNew('notes',S.notes,'tin nhắn mới');if(S.tab==='memo')requestRender();updDot();updChatBadge();S.chatRefresh&&S.chatRefresh()});
  S.B.col('photos').listen('t',90,d=>{S.photos=d;onNew('photos',d,'ảnh mới');if(S.tab==='memo')requestRender()});
  S.B.col('quizzes').listen('t',40,d=>{S.quizzes=d;onNew('quizzes',d,'bộ câu đố mới cho bạn');refreshGamePanel()});
  S.B.col('ideas').listen('t',100,d=>{S.ideas=d;S.rmRefresh&&S.rmRefresh()});
  S.B.col('wchat').listen('t',60,d=>{S.wchat=d.reverse();onNew('wchat',S.wchat,'tin nhắn ở tủ đồ 👗');S.wdRefresh&&S.wdRefresh();updW()});
  S.B.doc('games/caro').listen(s=>{const prev=S.caro;S.caro=s.exists?s.data:null;caroNotify(prev);refreshGamePanel()});
  S.B.doc('games/vault').listen(s=>{if(s.exists&&s.data&&s.data.ps)vaultApply(s.data)});
  S.B.doc('games/ludo').listen(s=>{const p=S.ludo;S.ludo=s.exists?s.data:null;if(p&&S.ludo&&S.ludo.turn===S.me&&p.turn!==S.me&&!S.ludo.win)notify('Cờ cá ngựa 🐎','Đến lượt bạn gieo!');refreshGamePanel()});
  S.B.doc('games/draw').listen(s=>{S.draw=s.exists?s.data:null;if(S.tab==='games'&&G.cur==='draw')gDraw($('#gameArea'))});
  S.B.col('dates').listen('date',100,d=>{S.dates=d.sort((a,b)=>String(b.date).localeCompare(String(a.date)))});
  S.B.col('caps').listen('t',100,async d=>{await decList(d);S.caps=d});
  S.B.col('events').listen('t',300,d=>{S.events=d});
  S.B.col('gifts').listen('t',50,d=>{const prev=S.gifts||[];S.gifts=d;const nw=d.filter(g=>g.to===S.me&&!g.opened&&!prev.some(p=>p.id===g.id));if(prev.length&&nw.length){toast(`🎁 ${nm(partner())} vừa để một hộp quà trong phòng khách!`);notify('Nhà Của Đôi Ta','Có hộp quà bí mật đang chờ bạn mở 🎁')}});
  S.B.col('stickers').listen('t',60,d=>{S.stickers=d});
  S.B.col('songs').listen('t',100,d=>{S.songs=d});
}
function onNew(kind,list,label){
  if(!S.state||!S.me)return;
  const key='seen_'+kind,seen=ls.get(key,0),mx=Math.max(seen,0,...list.map(x=>x.t||0));
  if(!S.loadedOnce[kind]){S.loadedOnce[kind]=true;if(!seen){ls.set(key,mx);return}}
  const fresh=list.filter(x=>x.from===partner()&&(x.t||0)>seen);
  if(fresh.length){const msg=`${S.state.emoji[partner()]} ${nm(partner())}: ${fresh.length} ${label}`,f=fresh[fresh.length-1];if(!(kind==='notes'&&typeof CHAT!=='undefined'&&CHAT.open))toast(msg);notify(msg,f.text||({img:'📷 Ảnh',video:'🎬 Video',file:'📎 Tệp '+(f.name||'')}[f.kind])||f.cap||'Mở app để xem')}
  ls.set(key,mx);
}
function notify(title,body){
  try{if(S.mode==='artifact'||!('Notification' in window)||Notification.permission!=='granted'||!document.hidden)return;
    if(swReg)swReg.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:'ndt-'+Date.now()});else new Notification(title,{body,icon:'icon-192.png'})}catch(e){}
}
function reminders(){
  if(S.remDone)return;S.remDone=true;
  const k='rem_'+todayKey();if(ls.get(k,false))return;ls.set(k,true);
  const msgs=[];
  upcomingDates().filter(d=>d.left<=1).forEach(d=>msgs.push(`${d.e} ${d.title} ${d.left===0?'là hôm nay!':'là ngày mai!'}`));
  const nx=nextMilestone();if(nx&&dayDiff(new Date(),nx.date)<=1)msgs.push(`🎉 Cột mốc ${nx.n} ${dayDiff(new Date(),nx.date)===0?'là hôm nay!':'vào ngày mai!'}`);
  if(msgs.length){setTimeout(()=>toast(msgs.join(' · ')),1200);msgs.forEach(m=>notify('Nhà Của Đôi Ta',m))}
}
function resolveMe(){
  S.me=null;
  if(S.mode==='artifact'&&S.myId&&S.state.members&&S.state.members[S.myId])S.me=S.state.members[S.myId];
  if(!S.me){const l=ls.get('me',null);if(l==='A'||l==='B')S.me=l}
}
function partner(){return S.me==='A'?'B':'A'}
function nm(w){return (S.state&&S.state.names&&S.state.names[w])||(w==='A'?'Anh iu':'Em iu')}
function requestRender(){const a=document.activeElement;if(S.busy||(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&$('#main').contains(a))){S.pendingRender=true;renderTop();return}render()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(S.pendingRender&&!S.busy){S.pendingRender=false;render()}},50));
function checkPing(){
  if(!S.me||!S.state.pings)return;
  const p=S.state.pings[partner()],seen=ls.get('pingSeen',0);
  if(p&&p.t>seen){ls.set('pingSeen',p.t);if(Date.now()-p.t<6*3600e3){const m=`${S.state.emoji[partner()]} ${nm(partner())} vừa gửi: ${p.msg||'Nhớ bạn quá!'}`;toast(m);notify('Nhà Của Đôi Ta',m);floatAt(innerWidth/2,innerHeight/2,'💗',10)}}
}
function updDot(){const d=$('#memoDot');if(!d||!S.state)return;const r=ls.get('readNotes',0);d.hidden=!S.notes.some(n=>n.from===partner()&&n.t>r)}

/* ================= KHUNG ================= */
function bindChrome(){
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;ls.set('tab',S.tab);stopGames();render();window.scrollTo(0,0)});
  $('#btnSettings').onclick=()=>openSettings();
  $('#btnRoadmap').onclick=()=>S.state&&S.me&&openRoadmap();
  $('#btnChat').onclick=()=>S.state&&S.me&&openChat();
}
function renderTop(){
  if(!S.state)return;
  $('#coins').textContent=(S.state.coins||0).toLocaleString('vi-VN');const g=$('#gems');if(g)g.textContent=S.state.gems||0;
}
function render(){
  if(!S.state){renderSetup();return}
  if(!S.me){renderWho();return}
  $('#tabs').hidden=false;renderTop();
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false'));
  $('#main').classList.toggle('m3d',S.tab==='house');document.body.classList.toggle('in3d',S.tab==='house');
  const v={home:viewHome,house:viewHouse,pets:viewPets,games:viewGames,memo:viewMemo}[S.tab]||viewHome;
  v($('#main'));updDot();
}

/* ================= BẢNG CHỌN EMOJI (màn tạo nhà & cài đặt) ================= */
const EMOJI_SETS=[
 ['🧑 Người','👦 👧 🧒 🧑 👨 👩 🧔 👱‍♂️ 👱‍♀️ 👨‍🦱 👩‍🦱 👨‍🦰 👩‍🦰 👨‍🦳 👩‍🦳 👨‍🦲 🧑‍🦲 👴 👵 👶 🧕 👲 🤴 👸 🤵 👰 🦸‍♂️ 🦸‍♀️ 🧙‍♂️ 🧙‍♀️ 🧚‍♀️ 🧜‍♀️ 🧛‍♂️ 🥷 💂 👮 👨‍✈️ 🧑‍🚀 👨‍🍳 👩‍🍳 👨‍🎓 👩‍🎓 👨‍⚕️ 👩‍⚕️ 👨‍💻 👩‍💻 👨‍🎤 👩‍🎤 👨‍🎨 👩‍🎨 🧑‍🌾 🧑‍🏫 🎅 🤶'],
 ['😊 Mặt cười','😀 😁 😄 😊 🙂 😉 😍 🥰 😘 😚 😋 😛 😜 🤪 😎 🤓 🥳 🤩 😇 🤗 🤭 🫢 😌 😴 🥺 😢 😭 😤 😡 🤯 😳 🫣 🤔 🫡 🤠 😈 👻 🤖 👽 🎃 😺 😻 😽 🙈 🙉 🙊'],
 ['🐾 Động vật','🐶 🐱 🐭 🐹 🐰 🦊 🐻 🐼 🐻‍❄️ 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦅 🦉 🦇 🐺 🐗 🐴 🦄 🐝 🦋 🐌 🐞 🐢 🐍 🦖 🐙 🦑 🦀 🐠 🐬 🐳 🦈 🦭 🐊 🦓 🦒 🐘 🦛 🦘 🦥 🦦 🦔 🐿️ 🦩 🦚 🦜 🕊️'],
 ['💗 Tình yêu','❤️ 🧡 💛 💚 💙 💜 🤎 🖤 🤍 🩷 🩵 💗 💖 💘 💝 💞 💓 💕 💟 ❣️ 💌 💋 💍 💐 🌹 🥀 🫶 💑 💏 👩‍❤️‍👨 💒 🏩'],
 ['🌸 Thiên nhiên','🌸 🌺 🌻 🌼 🌷 🪷 💮 🍀 🌿 🌱 🌵 🌴 🌳 🍁 🍂 🍄 🌈 ☀️ 🌤️ ⛅ 🌙 🌛 ⭐ 🌟 ✨ ⚡ 🔥 ❄️ ☃️ 🌊 💧 🌍 🪐'],
 ['🍓 Đồ ăn','🍓 🍒 🍑 🍉 🍍 🥭 🍋 🍊 🍎 🍐 🍇 🥑 🥕 🌽 🍠 🍞 🥐 🧇 🥞 🍕 🍔 🍟 🌭 🍿 🍙 🍜 🍲 🍣 🍤 🥟 🍦 🍩 🍪 🎂 🍰 🧁 🍫 🍬 🍭 🧋 ☕ 🍵 🥤'],
 ['🎈 Khác','🎈 🎀 🎁 🎉 🎊 🧸 🪅 🎮 🎧 🎸 🎹 🎤 📷 🎨 ⚽ 🏀 🏸 🎾 🏓 ⛳ 🚲 🛵 🚗 ✈️ 🚀 ⛵ 🏡 🏰 🗼 🎡 🎠 👑 💎 🔮 🪄 🎖️ 🏆 🇻🇳 ⭐'],
];
function emojiField(id,val,label){return `<div class="field"><label for="${id}">${label}</label><div class="emo-f"><button type="button" class="emo-cur" data-ep="${id}" aria-label="Chọn biểu tượng">${esc(val)}</button><input id="${id}" value="${esc(val)}" maxlength="16" aria-label="${label} (gõ hoặc chọn)"></div></div>`}
function bindEmojiPick(root){
  root.querySelectorAll('[data-ep]').forEach(b=>{const id=b.dataset.ep,inp=root.querySelector('#'+CSS.escape(id));
    inp.oninput=()=>{const v=cleanEmo?cleanEmo(inp.value):inp.value;b.textContent=v||'❔'};
    b.onclick=()=>{const old=root.querySelector('.emo-panel');const same=old&&old.dataset.for===id;if(old)old.remove();if(same)return;
      const p=document.createElement('div');p.className='emo-panel';p.dataset.for=id;let tab=0;
      const draw=()=>{p.innerHTML=`<div class="chips">${EMOJI_SETS.map((s,i)=>`<button type="button" data-et="${i}" aria-pressed="${i===tab}">${s[0]}</button>`).join('')}</div><div class="emo-grid">${EMOJI_SETS[tab][1].split(' ').map(e=>`<button type="button" data-e="${e}" aria-label="${e}">${e}</button>`).join('')}</div>`;
        p.querySelectorAll('[data-et]').forEach(x=>x.onclick=()=>{tab=+x.dataset.et;draw()});
        p.querySelectorAll('[data-e]').forEach(x=>x.onclick=()=>{inp.value=x.dataset.e;b.textContent=x.dataset.e;p.remove();typeof sfx==='function'&&sfx('tap')})};
      draw();b.closest('.grid2').after(p)}})}

/* ================= THIẾT LẬP ================= */
function renderSetup(){
  $('#tabs').hidden=true;
  const m=$('#main');
  m.innerHTML=`<div class="card" style="margin-top:8px">
    <h1 style="font-size:28px">Bắt đầu ngôi nhà của hai bạn 💞</h1>
    <p class="mu sm">Điền một lần, người kia mở cùng đường link là thấy chung một ngôi nhà.</p>
    <form id="fSetup" style="display:flex;flex-direction:column;gap:12px">
      <div class="grid2">
        <div class="field"><label for="nA">Tên của Anh iu</label><input id="nA" value="Anh iu" maxlength="20" required></div>
        ${emojiField('eA','👦','Biểu tượng')}
        <div class="field"><label for="nB">Tên của Em iu</label><input id="nB" value="Em iu" maxlength="20" required></div>
        ${emojiField('eB','👧','Biểu tượng')}
      </div>
      <div class="field"><label for="sd">Ngày bắt đầu yêu nhau</label><input type="date" id="sd" required max="${todayKey()}"></div>
      <div class="field"><label for="meSel">Bạn là ai trên máy này?</label><select id="meSel"><option value="A">Anh iu</option><option value="B">Em iu</option></select></div>
      <button class="btn" type="submit">Tạo nhà 🏡</button>
    </form></div>
    ${S.mode==='local'?'<div class="card" style="display:flex;flex-direction:column;gap:8px"><b>Người ấy đã tạo nhà rồi?</b><p class="mu sm" style="margin:0">Mở link mời người ấy gửi, hoặc quét mã QR. Muốn tự tạo nhà dùng chung 2 máy: kết nối Firebase trong cài đặt.</p><button class="btn ghost" id="toSync">⚙️ Kết nối 2 máy</button></div>':''}`;
  const ts=$('#toSync');if(ts)ts.onclick=()=>openSettings();
  bindEmojiPick($('#fSetup'));
  $('#fSetup').onsubmit=async ev=>{
    ev.preventDefault();
    const st=defaultState();
    st.names={A:$('#nA').value.trim()||'Anh iu',B:$('#nB').value.trim()||'Em iu'};
    st.emoji={A:$('#eA').value.trim()||'👦',B:$('#eB').value.trim()||'👧'};
    st.startDate=$('#sd').value;
    const me=$('#meSel').value;
    if(S.mode==='artifact'&&S.myId)st.members={[S.myId]:me};
    ls.set('me',me);S.me=me;S.state=st;
    try{await S.B.doc('couple/main').set(st)}catch(e){toast(S.mode==='firebase'?'Firebase từ chối ghi — kiểm tra Rules.':'Không tạo được — tài khoản này chỉ có quyền xem.');return}
    liveInit();syncUrl();render();toast('Chào mừng về nhà 💗');firstRunHelp();
  };
}
function renderWho(){
  $('#tabs').hidden=true;
  $('#main').innerHTML=`<div class="card" style="margin-top:8px;text-align:center;display:flex;flex-direction:column;gap:14px">
    <h1 style="font-size:26px">Bạn là ai? 💭</h1><p class="mu sm" style="margin:0">Chọn một lần, lần sau mở app sẽ tự nhận ra bạn.</p>
    <div class="grid2">${['A','B'].map(w=>`<button class="card" data-me="${w}" style="display:flex;flex-direction:column;align-items:center;gap:6px"><span style="font-size:44px">${esc(S.state.emoji[w])}</span><b>${esc(nm(w))}</b></button>`).join('')}</div></div>`;
  document.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{
    const w=b.dataset.me;S.me=w;ls.set('me',w);
    if(S.mode==='artifact'&&S.myId)setState({members:{[S.myId]:w}},{silent:true});
    liveInit();syncUrl();render();firstRunHelp();
  });
}

/* ================= TRANG CHỦ ================= */
function countDays(){
  const s=parseD(S.state.startDate),n=new Date();
  return dayDiff(s,n)+(S.state.countFirstDay?1:0);
}
function ymd(){
  const s=parseD(S.state.startDate),n=new Date();
  let y=n.getFullYear()-s.getFullYear(),m=n.getMonth()-s.getMonth(),d=n.getDate()-s.getDate();
  if(d<0){m--;d+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}
  if(m<0){y--;m+=12}
  return {y,m,d};
}
function milestones(){
  const s=parseD(S.state.startDate),off=S.state.countFirstDay?1:0,list=[];
  [50,100,200,300,365,500,520,600,700,800,900,1000,1314,1500,2000,2500,3000,3650,5000,10000].forEach(n=>{const d=new Date(s);d.setDate(d.getDate()+n-off);list.push({n:n+' ngày',short:n,date:d})});
  for(let y=1;y<=50;y++){const d=new Date(s);d.setFullYear(s.getFullYear()+y);list.push({n:y+' năm',short:y+'N',date:d})}
  return list.sort((a,b)=>a.date-b.date);
}
function nextMilestone(){const t=new Date();t.setHours(0,0,0,0);return milestones().find(m=>m.date>=t)}
function streak(){
  let n=0;const d=new Date();
  if(!(S.state.checkins[todayKey(d)]||{})[S.me])d.setDate(d.getDate()-1);
  while((S.state.checkins[todayKey(d)]||{})[S.me]){n++;d.setDate(d.getDate()-1)}
  return n;
}
let clockTimer=null;
function viewHome(m){
  const st=S.state,days=countDays(),{y,m:mo,d}=ymd(),nx=nextMilestone();
  const today=st.checkins[todayKey()]||{},mine=today[S.me],theirs=today[partner()];
  const left=nx?dayDiff(new Date(),nx.date):0;
  const prevM=milestones().filter(x=>x.date<new Date()).pop();
  const span=nx&&prevM?dayDiff(prevM.date,nx.date):(nx?dayDiff(parseD(st.startDate),nx.date):1);
  const pct=nx?clamp(100-left/Math.max(1,span)*100,2,100):100;
  const upcoming=upcomingDates().slice(0,3);
  m.innerHTML=`
  <section class="hero">
    <div class="couple">
      <div class="who">${avaHtml('A')}<span>${esc(nm('A'))}</span></div>
      <div class="beat">❤️</div>
      <div class="who">${avaHtml('B')}<span>${esc(nm('B'))}</span></div>
    </div>
    <div class="days"><div class="t">Đã yêu nhau</div><div class="n" id="dayN">${days.toLocaleString('vi-VN')}</div><div class="t">ngày</div></div>
    <div class="ymd"><div><b>${y}</b><small>năm</small></div><div><b>${mo}</b><small>tháng</small></div><div><b>${d}</b><small>ngày</small></div><div><b id="clk">--:--:--</b><small>giờ:phút:giây</small></div></div>
    <div class="since">Từ ${fmtD(st.startDate)} · Hôm nay ${fmtD(new Date())}</div>
  </section>
  ${easyCards()}
  <section class="hubrow">${[['eco','🎯','Nhiệm vụ'],['wheel','🎡','Vòng quay'],['cal','📅','Lịch chung'],['bucket','✅','100 điều'],['gift','🎁','Gửi quà'],['card','💌','Thiệp'],['prof','💑','Hồ sơ'],['chal','🎯','Thử thách']].map(([k,e,n])=>`<button data-hub="${k}"><b>${e}</b>${T(n)}</button>`).join('')}</section>
  ${meetCard()}

  <div class="grid2">
    <button class="btn" id="btnMiss" style="padding:14px">💌 Nhớ ${esc(nm(partner()))}</button>
    <button class="btn ghost" id="btnHug" style="padding:14px">🤗 Gửi ôm</button>
  </div>

  <section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row"><h3 style="font-size:18px">Điểm danh hôm nay</h3><span class="sp"></span><span class="mu sm">🔥 chuỗi ${streak()} ngày</span></div>
    <div class="mu sm">${mine?`Bạn đã điểm danh ${mine}. `:'Chọn tâm trạng để nhận <b>+50 🪙</b>. '}${theirs?`${esc(nm(partner()))}: ${theirs}`:`${esc(nm(partner()))} chưa điểm danh.`}</div>
    <div class="moods">${MOODS.map(x=>`<button data-mood="${x}" aria-pressed="${mine===x}" aria-label="Tâm trạng ${x}">${x}</button>`).join('')}</div>
    ${mine&&theirs?'<div class="sm" style="color:var(--mint);font-weight:600">Cả hai đã điểm danh hôm nay 💞 +20 🪙 thưởng đôi</div>':''}
  </section>

  ${treeCard()}

  ${nx?`<section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="ms"><div class="badge">${esc(String(nx.short))}</div><div class="sp"><div class="lbl">Cột mốc tiếp theo</div><div class="fd" style="font-size:20px">${esc(nx.n)} — ${fmtD(nx.date)}</div><div class="mu sm">${left===0?'Chính là hôm nay! 🎉':'còn '+left+' ngày'}</div></div></div>
    <div class="prog"><i style="width:${pct}%"></i></div></section>`:''}

  <section class="card" style="display:flex;flex-direction:column;gap:6px">
    <div class="row"><h3 style="font-size:18px">Ngày quan trọng sắp tới</h3><span class="sp"></span><button class="btn ghost sm" data-go="memo">Xem tất cả</button></div>
    ${upcoming.length?`<div class="dl">${upcoming.map(u=>`<div class="d"><span style="font-size:22px">${esc(u.e)}</span><div class="sp"><b>${esc(u.title)}</b><div class="mu sm">${fmtD(u.date)}</div></div><b style="color:var(--rose)">${u.left===0?'Hôm nay':u.left+' ngày'}</b></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Chưa có ngày nào. Thêm sinh nhật, ngày gặp nhau… ở tab Kỷ niệm.</p>'}
  </section>`;
  tickClock();clearInterval(clockTimer);clockTimer=setInterval(tickClock,1000);
  m.querySelectorAll('[data-mood]').forEach(b=>b.onclick=ev=>checkin(b.dataset.mood,ev));
  $('#btnMiss').onclick=ev=>ping('Nhớ bạn quá! 💗',ev,'💗');
  $('#btnHug').onclick=ev=>ping('Ôm một cái thật chặt 🤗',ev,'🤗');
  const bw=$('#btnWater');if(bw)bw.onclick=water;
  bindEasy(m);bindMeet(m);
  m.querySelectorAll('[data-hub]').forEach(b=>b.onclick=()=>({eco:()=>openEcoHub(),wheel:openWheel,cal:()=>openCalendar(),bucket:openBucket,gift:openGiftSend,card:openCard,prof:openProfile,chal:openChallenge})[b.dataset.hub]());
  m.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{S.tab=b.dataset.go;ls.set('tab',S.tab);render()});
}
function tickClock(){const c=$('#clk');if(!c){clearInterval(clockTimer);return}const n=new Date();c.textContent=`${pad(n.getHours())}:${pad(n.getMinutes())}:${pad(n.getSeconds())}`;const dn=$('#dayN');if(dn){const v=countDays().toLocaleString('vi-VN');if(dn.textContent!==v)dn.textContent=v}}
function checkin(mood,ev){
  const k=todayKey(),cur=S.state.checkins[k]||{},first=!cur[S.me];
  let bonus=first?50:0;
  if(first&&cur[partner()])bonus+=20;
  const s=streak()+ (first?1:0);
  if(first&&s>0&&s%7===0)bonus+=100;
  setState({checkins:{[k]:{[S.me]:mood}},coins:(S.state.coins||0)+bonus});if(first)questProg('checkin');
  if(bonus){toast(`Điểm danh thành công +${bonus} 🪙${s%7===0?' (thưởng chuỗi 7 ngày!)':''}`);floatAt(ev.clientX,ev.clientY,'🪙',5)}
}
function ping(msg,ev,e){
  const last=(S.state.pings[S.me]||{}).t||0;
  if(Date.now()-last<15000){toast('Từ từ thôi, vừa gửi xong mà 😄');return}
  setState({pings:{[S.me]:{t:Date.now(),msg}}},{silent:true});
  floatAt(ev.clientX,ev.clientY,e,8);
  toast(S.mode!=='local'?`Đã gửi tới ${nm(partner())} — họ sẽ thấy khi mở app.`:'Đã lưu. Bật chế độ dùng chung để người ấy nhận được nhé.');
}

