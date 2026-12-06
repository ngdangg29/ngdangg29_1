/* ================= HỆ THỐNG: phiên bản, báo lỗi, âm thanh, rung, mùa lễ, ngôn ngữ ================= */
const APP_VERSION='4.40.0';

/* ---- Báo lỗi tự động ---- */
const ERRS=[];
function logErr(msg,src){
  const e={t:new Date().toISOString(),msg:String(msg).slice(0,300),src:String(src||'').slice(0,200)};ERRS.push(e);if(ERRS.length>20)ERRS.shift();
  if(ERRS.length===1||Date.now()-(logErr.last||0)>20000){logErr.last=Date.now();setTimeout(()=>errToast(),50)}
}
addEventListener('error',e=>{if(e.message&&!/ResizeObserver|Script error/.test(e.message))logErr(e.message,(e.filename||'').split('/').pop()+':'+e.lineno)});
addEventListener('unhandledrejection',e=>{const r=e.reason;if(r&&(r.code||r.name==='AbortError'))return;logErr(r&&r.message||r,'promise')});
function errReport(){return `BÁO LỖI Nhà Của Đôi Ta ${APP_VERSION}\nChế độ: ${typeof S!=='undefined'?S.mode:'?'} · Tab: ${typeof S!=='undefined'?S.tab:'?'}\nMáy: ${navigator.userAgent}\nMàn hình: ${innerWidth}x${innerHeight} @${devicePixelRatio}\n`+ERRS.map(e=>`- ${e.t} ${e.msg} (${e.src})`).join('\n')}
function errToast(){
  if(typeof document==='undefined'||!document.body)return;document.querySelectorAll('.toast.err').forEach(x=>x.remove());
  const t=document.createElement('div');t.className='toast err';t.innerHTML='⚠️ Có lỗi nhỏ xảy ra. <button class="btn sm" style="margin-left:6px">📋 Sao chép báo lỗi</button>';
  document.body.appendChild(t);t.querySelector('button').onclick=async()=>{try{await navigator.clipboard.writeText(errReport());t.textContent='Đã sao chép — dán gửi Claude để sửa nhé 💗'}catch(e){t.textContent='Vào ⚙️ Cài đặt → Báo lỗi để xem'}setTimeout(()=>t.remove(),2500)};
  setTimeout(()=>t.remove(),9000);
}

/* ---- Có bản mới: kiểm tra version.json + service worker ---- */
function showUpdateBar(){
  if(document.getElementById('updBar'))return;
  const b=document.createElement('div');b.id='updBar';b.className='updbar';b.innerHTML=`<span>✨ Có bản mới của app</span><button class="btn sm" id="updGo">Tải lại</button>`;
  document.body.appendChild(b);document.getElementById('updGo').onclick=async()=>{try{if(typeof flushState==='function')await flushState()}catch(e){}
    try{const r=await navigator.serviceWorker?.getRegistration();if(r&&r.waiting)r.waiting.postMessage('skip')}catch(e){}setTimeout(()=>location.reload(),300)};
}
function watchSW(r){
  if(r.waiting&&navigator.serviceWorker.controller)showUpdateBar();
  r.addEventListener('updatefound',()=>{const n=r.installing;if(n)n.addEventListener('statechange',()=>{if(n.state==='installed'&&navigator.serviceWorker.controller)showUpdateBar()})});
}
function startVersionCheck(){
  if(typeof S!=='undefined'&&S.mode==='artifact')return;if(!/^https?:/.test(location.protocol))return;
  const check=()=>fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(v&&v.v&&v.v!==APP_VERSION)showUpdateBar()}).catch(()=>{});
  setTimeout(check,4000);setInterval(check,20*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
}

/* ---- Âm thanh tổng hợp (không cần tải tệp) & nhạc nền ---- */
const SND={ctx:null,on:null,bgm:null};
function sndOn(){if(SND.on===null)SND.on=ls.get('sound',true);return SND.on}
function actx(){if(!SND.ctx){const AC=window.AudioContext||window.webkitAudioContext,q=ls.get('actxq','auto'),o=q==='low'?{latencyHint:'interactive'}:q==='smooth'?{latencyHint:'playback'}:null;try{SND.ctx=o?new AC(o):new AC()}catch(e){try{SND.ctx=new AC()}catch(x){}}}if(SND.ctx&&SND.ctx.state==='suspended')SND.ctx.resume();return SND.ctx}
function tone(f,d=.12,type='sine',v=.08,delay=0){const c=actx();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime+delay);g.gain.linearRampToValueAtTime(v,c.currentTime+delay+.01);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+delay+d);o.connect(g);g.connect(c.destination);o.start(c.currentTime+delay);o.stop(c.currentTime+delay+d+.05)}
function sfx(k){
  if(!sndOn())return;
  ({coin:()=>{tone(988,.08,'square',.05);tone(1319,.18,'square',.05,.07)},tap:()=>tone(660,.05,'triangle',.05),step:()=>tone(140+Math.random()*30,.05,'triangle',.03),
    jump:()=>{tone(400,.1,'sine',.07);tone(700,.12,'sine',.05,.06)},love:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.25,'sine',.05,i*.09))},
    open:()=>{tone(523,.1,'triangle',.06);tone(784,.2,'triangle',.06,.08)},err:()=>tone(180,.2,'sawtooth',.05),
    note:()=>tone([523,587,659,698,784,880][Math.floor(Math.random()*6)],.4,'sine',.06),splash:()=>{for(let i=0;i<5;i++)tone(200+Math.random()*600,.08,'triangle',.03,i*.03)},
    pop:()=>{tone(300+Math.random()*400,.3,'triangle',.05)},msg:()=>{tone(880,.08,'sine',.06);tone(1175,.12,'sine',.05,.08)},fanfare:()=>{[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,.22,'square',.04,i*.12))}}[k]||(()=>{}))();
}
function bgmToggle(on){
  ls.set('bgm',on);if(SND.bgm){clearInterval(SND.bgm);SND.bgm=null}if(!on)return;
  const mel=[523,659,784,659,587,698,880,698,523,659,784,1047,988,784,659,587],bass=[131,131,175,175,147,147,196,196];let i=0;
  SND.bgm=setInterval(()=>{if(!sndOn()||document.hidden)return;tone(mel[i%mel.length],.45,'sine',.025);if(i%2===0)tone(bass[(i/2|0)%bass.length],.8,'triangle',.02);i++},420);
}
function haptic(p=15){try{if(ls.get('haptic',true)&&navigator.vibrate)navigator.vibrate(p)}catch(e){}}

/* ---- Mùa lễ tự động ---- */
const TET={2025:'2025-01-29',2026:'2026-02-17',2027:'2027-02-06',2028:'2028-01-26',2029:'2029-02-13',2030:'2030-02-03'};
const TRUNGTHU={2025:'2025-10-06',2026:'2026-09-25',2027:'2027-09-15',2028:'2028-10-03',2029:'2029-09-22',2030:'2030-09-12'};
function season(d=new Date()){
  const y=d.getFullYear(),near=(k,b,a)=>{if(!k)return false;const x=dayDiff(parseD(k),d);return x>=-b&&x<=a};
  if(near(TET[y],10,7)||near(TET[y+1],10,7))return {k:'tet',n:'Tết Nguyên Đán',e:'🧧',accent:'#d62828',deco:['🧧','🌸','🏮']};
  if(d.getMonth()===1&&d.getDate()>=10&&d.getDate()<=15)return {k:'val',n:'Valentine',e:'💝',accent:'#e0446c',deco:['💝','🌹','💌']};
  if(near(TRUNGTHU[y],7,2))return {k:'tt',n:'Trung thu',e:'🥮',accent:'#f08c00',deco:['🏮','🥮','🌕']};
  if(d.getMonth()===11&&d.getDate()>=15)return {k:'xmas',n:'Giáng sinh',e:'🎄',accent:'#2b9348',deco:['🎄','🎁','⛄']};
  if(d.getMonth()===2&&d.getDate()===8)return {k:'w83',n:'Quốc tế Phụ nữ',e:'💐',accent:'#c9184a',deco:['💐','🌷','💗']};
  if(d.getMonth()===9&&d.getDate()===20)return {k:'w2010',n:'Phụ nữ Việt Nam',e:'🌹',accent:'#c9184a',deco:['🌹','💐','💗']};
  return null;
}
function applySeason(){const s=season();document.documentElement.dataset.season=s?s.k:'';const b=document.getElementById('seasonTag');if(b){b.hidden=!s;if(s)b.textContent=s.e}}

/* ---- Ngôn ngữ (Việt / English) cho các nhãn giao diện chính ---- */
const EN={'Đếm ngày':'Days','Biệt thự':'Villa','Thú cưng':'Pets','Trò chơi':'Games','Kỷ niệm':'Memories','Cài đặt':'Settings','Lưu':'Save','Đóng':'Close','Gửi':'Send','Mua đồ':'Shop','Sắp xếp':'Arrange','Tương tác':'Interact','Nhảy':'Jump','Chạy':'Run','Góc nhìn':'Camera','Chụp ảnh':'Photo','Tủ đồ':'Wardrobe','Nhiệm vụ':'Quests','Thành tựu':'Achievements','Vòng quay':'Lucky wheel','Chợ':'Market','Trang trại':'Farm','Câu cá':'Fishing','Ngồi':'Sit','Ngủ':'Sleep','Nấu ăn':'Cook','Bật/tắt':'Toggle','Mở':'Open','Ôm':'Hug','Hôn':'Kiss','Đập tay':'High five','Nhảy cùng':'Dance','Tặng hoa':'Give flower','Thu hoạch':'Harvest','Tưới':'Water','Gieo hạt':'Plant','Vuốt ve':'Pet','Lấy sữa':'Get milk','Nhặt trứng':'Get eggs','Mua đất':'Buy land','Hẹn hò':'Date','Đua':'Race','Hồ sơ':'Profile','Lịch chung':'Calendar','Nhật ký hẹn hò':'Date diary','Thư tương lai':'Future letters','100 điều':'100 things','Dòng thời gian':'Timeline','Đã yêu nhau':'Together for','ngày':'days','Hôm nay':'Today','Chat':'Chat','Thử thách':'Challenge','Bảng xếp hạng':'Leaderboard','Quà bí mật':'Secret gift','Thiệp':'Card','Đang trong app':'Online','Nói':'Say'};
function T(s){return ls.get('lang','vi')==='en'&&EN[s]?EN[s]:s}
function applyLang(){document.documentElement.lang=ls.get('lang','vi');document.querySelectorAll('[data-t]').forEach(el=>{const k=el.dataset.t;if(!el.dataset.vi)el.dataset.vi=el.textContent;el.textContent=T(el.dataset.vi)})}
