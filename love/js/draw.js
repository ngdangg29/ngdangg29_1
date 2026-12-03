/* ================= 🎨 VẼ & ĐOÁN 2.0 (4.2) =================
   Mở toàn màn hình · nét vẽ sắc nét theo mật độ điểm ảnh, làm mượt · nét đang vẽ hiện ngay trên máy người ấy (P2P, dự phòng máy chủ)
   chọn 1 trong 3 từ (dễ / vừa / khó, 8 chủ đề) hoặc tự nghĩ từ · đồng hồ 60/90/120 giây hoặc không giới hạn
   gợi ý chữ cái tự mở dần + người vẽ mở thêm · đoán không cần dấu, không cần “con, cái…”, báo “gần đúng”
   điểm theo độ khó + tốc độ · chuỗi đoán đúng của hai đứa · 13 màu + màu tự chọn, 3 cỡ bút, tẩy, hoàn tác
   người vẽ thả cảm xúc gợi ý 👍👎🔥 · gửi tranh vào chat / lưu ảnh · chế độ 💝 Vẽ tặng người ấy */
const DRW={
 'Động vật':[['con mèo','con chó','con cá','con gà','con vịt','con thỏ','con voi','con rùa','con heo','con chim','con cua','con ếch','con ong','con rắn'],
   ['con bướm','con khỉ','con ngựa','con mực','con ốc sên','con nhện','con cá heo','con chuột','con cú mèo','con bò','con sứa','con cá mập'],
   ['con sư tử','con hươu cao cổ','con chim cánh cụt','con gấu trúc','con bạch tuộc','con khủng long','con lạc đà','con chuột túi','con công','con tắc kè hoa']],
 'Đồ ăn':[['quả táo','quả chuối','dưa hấu','bánh kem','quả trứng','cà rốt','quả cam','kẹo mút','quả nho'],
   ['bánh mì','ly trà sữa','kem ốc quế','bánh pizza','quả dứa','dâu tây','bắp ngô','bánh donut','hamburger','ly cà phê','quả ớt'],
   ['bát phở','bánh chưng','sushi','khoai tây chiên','bỏng ngô','bánh trung thu','quả bơ','bánh xèo','nồi lẩu']],
 'Đồ vật':[['cái ô','cái ghế','cái nhẫn','cái cốc','bóng đèn','quyển sách','cái mũ','đôi giày','hộp quà','bóng bay','cây nến','cái kéo'],
   ['đồng hồ','kính mắt','điện thoại','chìa khoá','cái gối','ti vi','máy ảnh','tai nghe','cái ba lô','cái quạt','cái thang','cái gương','đàn guitar','quả bóng đá'],
   ['bàn chải đánh răng','tủ lạnh','máy giặt','cái lược','ổ khoá','cái búa','cái loa','laptop','máy bay giấy','cái cân','nam châm']],
 'Thiên nhiên':[['mặt trời','mặt trăng','ngôi sao','cầu vồng','đám mây','bông hoa','chiếc lá','cây thông','ngọn núi','mưa'],
   ['cây dừa','sấm sét','tuyết','biển','hòn đảo','xương rồng','hoa hướng dương','người tuyết','hoa sen','cây nấm'],
   ['núi lửa','thác nước','sóng thần','dòng sông','lửa trại','nhật thực','sao băng','cực quang','hang động']],
 'Xe & nơi chốn':[['xe đạp','ô tô','máy bay','ngôi nhà','thuyền buồm','xe buýt'],
   ['tàu thuỷ','tàu hoả','tên lửa','trực thăng','xe máy','lâu đài','cây cầu','lều cắm trại','đu quay'],
   ['khinh khí cầu','xe cứu hoả','tháp Eiffel','kim tự tháp','ngọn hải đăng','cối xay gió','bệnh viện','bể bơi','tàu ngầm']],
 'Việt Nam':[['cái nón lá','đèn lồng','con diều','đôi đũa','hoa đào'],
   ['áo dài','bông lúa','con trâu','hoa mai','cây tre','ấm trà','xích lô','phin cà phê'],
   ['chùa Một Cột','thuyền thúng','múa lân','mâm ngũ quả','bánh tráng','ruộng bậc thang','Văn Miếu']],
 'Tình yêu':[['trái tim','bó hoa','gấu bông','lá thư','nụ hôn'],
   ['cái ôm','nắm tay','váy cưới','bánh cưới','nhẫn cầu hôn','hôn gió','thiệp cưới'],
   ['ngắm hoàng hôn','buổi hẹn hò','ổ khoá tình yêu','thần tình yêu','chụp ảnh cưới','xem phim cùng nhau','tuần trăng mật']],
 'Hành động':[['ngủ','khóc','cười','bơi'],
   ['chạy bộ','nhảy dây','đá bóng','nấu ăn','câu cá','đánh răng','đọc sách','tắm','lái xe','tưới cây'],
   ['hát karaoke','chụp ảnh','trượt tuyết','leo núi','lướt sóng','múa ba lê','tập yoga','ngáp','gọi điện','giặt đồ']]
};
const DRD=[{n:'Dễ',e:'🟢',p:20},{n:'Vừa',e:'🟡',p:30},{n:'Khó',e:'🔴',p:45}];
const DRC=['#2b1a30','#ffffff','#8a8a8a','#e0446c','#ff8fa8','#f08a24','#f0c040','#2b9348','#7ad36b','#3557d6','#5bc8f5','#8e5bd6','#8b5a2b'];
const DRS=[6,14,30],DR_MAX=320,DR_CL=new Set(['con','cai','chiec','qua','trai','bong','ly','coc','cay','ngoi','toa','doi','bat','to','cu','tam','canh','buc','cuon','quyen','hon','mot']);
const DR={key:'',base:null,bN:0,bLast:'',live:'',liveT:0,pend:[],cur:null,col:ls.get('drCol','#2b1a30'),sz:ls.get('drSz',1),er:false,tm:0,curPub:0,p2pT:0,rxT:0,rmT:0,k:1,raf:0,rv:-1,beep:0,clr:0};
const drFmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function drD(){const d=S.draw;if(!d)return null;const ph=d.phase||(d.win?'end':'draw');return {...d,phase:ph,end:d.end||(d.win?'win':''),lim:d.lim||0,dif:d.dif??1,hn:d.hn||0}}
function drSt(){return (S.state&&S.state.drawSt)||{}}
function drStUpd(win){const s=drSt(),st=win?(s.s||0)+1:0;setState({drawSt:{s:st,b:Math.max(s.b||0,st),n:(s.n||0)+(win?1:0),m:(s.m||0)+1}},{silent:true})}
function drSave(p,full){if(full){S.draw=p;S.B.doc('games/draw').set(p).catch(()=>{})}else{S.draw={...S.draw,...p};S.B.doc('games/draw').update(p).catch(()=>{})}}
function drPick3(){const rec=ls.get('drRecent',[]),cats=Object.keys(DRW),o=[];
  for(let dif=0;dif<3;dif++){let w,c,n=0;do{c=cats[Math.floor(Math.random()*cats.length)];const L=DRW[c][dif];w=L[Math.floor(Math.random()*L.length)];n++}while((rec.includes(w)||o.some(x=>x.w===w))&&n<40);o.push({w,c,d:dif})}return o}
function drStart(dw,mode){const d={v:2,drawer:dw,phase:mode==='free'?'free':'pick',opts:drPick3(),word:'',cat:'',dif:1,strokes:[],cur:'',guesses:[],win:'',end:'',hn:0,lim:ls.get('drLim',90),t:Date.now(),t0:mode==='free'?Date.now():0,rx:null};
  drSave(d,true);DR.pend=[];DR.live='';
  if(dw!==S.me){const on=typeof ptOn==='function'&&LV.ptPrev&&ptOn(LV.ptPrev);if(!on)sendNote(`🎨 Đến lượt bạn vẽ nè! Vào 🎮 Trò chơi → Vẽ & đoán để chọn từ nhé`)}
  DR.key='';gDraw($('#gameArea'))}
function drChoose(w,c,dif){const r=ls.get('drRecent',[]);ls.set('drRecent',[w,...r.filter(x=>x!==w)].slice(0,80));DR.pend=[];DR.live='';
  drSave({phase:'draw',word:w,cat:c,dif,t0:Date.now(),lim:ls.get('drLim',90),strokes:[],cur:'',guesses:[],hn:0,win:'',end:''});sfx('open');haptic(12)}
function drEnd(kind){const d=drD();if(!d||d.phase!=='draw')return;drSave({phase:'end',end:kind,cur:''});drStUpd(false)}
/* ---------- đoán ---------- */
function drNorm(s){return unAcc(s).replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function drAcc(s){return String(s||'').normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu,' ').replace(/\s+/g,' ').trim()}
function drCore(s,acc){const p=(acc?drAcc(s):drNorm(s)).split(' ');if(p.length>1&&DR_CL.has(unAcc(p[0])))p.shift();return p.join(' ')}
function drLev(a,b){if(Math.abs(a.length-b.length)>3)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function drMatch(g,w){if(!g||!w)return 0;const hasD=/[^\x00-\x7f]/.test(String(g).normalize('NFC')),sq=s=>s.replace(/ /g,'');
  const A=drCore(g,hasD),B=drCore(w,hasD);if(A&&(A===B||sq(A)===sq(B)))return 2;const fg=hasD?drAcc(g):drNorm(g),fw=hasD?drAcc(w):drNorm(w);if(fg===fw||sq(fg)===sq(fw))return 2;
  const a=sq(drCore(g)),b=sq(drCore(w));if(!a)return 0;if(a===b)return 1;if(a.length>=3&&(b.includes(a)||a.includes(b)))return 1;if(drLev(a,b)<=(b.length>=7?2:1))return 1;return drNorm(w).split(' ').some(x=>x.length>=4&&drLev(a,x)<=1)?1:0}
/* ---------- gợi ý chữ, đồng hồ, điểm ---------- */
function drIdx(w){const r=[];[...(w||'')].forEach((ch,i)=>{if(ch!==' ')r.push(i)});return r}
function drOrder(d){const ix=drIdx(d.word);let h=7;for(const ch of d.word)h=(h*31+ch.charCodeAt(0))%1e9;const r=seeded(h+(d.t%1e6)+1);for(let i=ix.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}return ix}
function drEl(d){return d.t0?(Date.now()-d.t0)/1000:0}
function drLeft(d){return d.lim?Math.max(0,d.lim-drEl(d)):Infinity}
function drRevN(d){if(!d.word)return 0;const n=drIdx(d.word).length;let k=d.hn||0;if(d.lim&&d.t0){const f=drEl(d)/d.lim;k+=(f>.5?1:0)+(f>.75?1:0)}return Math.min(k,Math.max(0,n-1))}
function drBlanks(d,all){const ch=[...(d.word||'')],rv=new Set(all?drIdx(d.word):drOrder(d).slice(0,drRevN(d)));let h='<span class="drw-wd">';
  ch.forEach((c,i)=>{h+=c===' '?'</span><span class="drw-wd">':`<i>${rv.has(i)?esc(c):'_'}</i>`});return h+'</span>'}
function drPts(d){const base=(DRD[d.dif]||DRD[1]).p,bonus=d.lim?Math.round(25*Math.max(0,drLeft(d)/d.lim)):10;return Math.max(10,base+bonus-5*(d.hn||0))}
/* ---------- nét vẽ: định dạng "màu|cỡ|x,y,…" trên khung 1000×1000 (đọc được cả nét kiểu cũ 340px) ---------- */
function drParse(s){if(s.indexOf('|')>0){const [c,w,p]=s.split('|');return {c:/^#[0-9a-f]{6}$/i.test(c)||c==='E'?c:'#2b1a30',w:+w||14,p:p?p.split(',').map(Number):[]}}
  const a=s.split(','),f=1000/340;return {c:a[0],w:5*f,p:a.slice(1).map(v=>+v*f)}}
function drStroke(x,s,k){const S0=drParse(s),p=S0.p;if(p.length<2)return;x.save();x.lineCap=x.lineJoin='round';x.lineWidth=Math.max(1,S0.w*k);
  if(S0.c==='E'){x.globalCompositeOperation='destination-out';x.strokeStyle=x.fillStyle='#000'}else x.strokeStyle=x.fillStyle=S0.c;
  if(p.length<4){x.beginPath();x.arc(p[0]*k,p[1]*k,S0.w*k/2,0,7);x.fill();x.restore();return}
  x.beginPath();x.moveTo(p[0]*k,p[1]*k);let i=2;for(;i<p.length-2;i+=2)x.quadraticCurveTo(p[i]*k,p[i+1]*k,(p[i]+p[i+2])/2*k,(p[i+1]+p[i+3])/2*k);x.lineTo(p[i]*k,p[i+1]*k);x.stroke();x.restore()}
function drSer(c){return `${c.c}|${Math.round(c.w)}|${c.p.join(',')}`}
function drSimp(p,eps){const n=p.length/2;if(n<3)return p.slice();const keep=new Uint8Array(n);keep[0]=keep[n-1]=1;const st=[[0,n-1]];
  while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const ax=p[a*2],ay=p[a*2+1],bx=p[b*2],by=p[b*2+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1;
    for(let i=a+1;i<b;i++){const d=Math.abs(dy*p[i*2]-dx*p[i*2+1]+bx*ay-by*ax)/L;if(d>md){md=d;mi=i}}if(md>eps&&mi>0){keep[mi]=1;st.push([a,mi],[mi,b])}}
  const o=[];for(let i=0;i<n;i++)if(keep[i])o.push(p[i*2],p[i*2+1]);return o}
function drReq(){if(DR.raf)return;DR.raf=requestAnimationFrame(()=>{DR.raf=0;drPaint()})}
function drPaint(){const cv=document.getElementById('drCv'),d=drD();if(!cv||!d||!DR.base)return;const x=cv.getContext('2d'),B=DR.base,bc=B.getContext('2d'),L=d.strokes||[];
  let from=DR.bN;if(!(L.length>=DR.bN&&(DR.bN===0||L[DR.bN-1]===DR.bLast))){bc.clearRect(0,0,B.width,B.height);from=0}
  for(let i=from;i<L.length;i++)drStroke(bc,L[i],DR.k);DR.bN=L.length;DR.bLast=L[L.length-1]||'';
  x.clearRect(0,0,cv.width,cv.height);x.drawImage(B,0,0);
  if(d.drawer!==S.me){const now=Date.now();DR.pend=DR.pend.filter(q=>!L.includes(q.s)&&now-q.t<10000);DR.pend.forEach(q=>drStroke(x,q.s,DR.k));
    const lv=DR.live&&now-DR.liveT<2500?DR.live:(d.cur||'');if(lv)drStroke(x,lv,DR.k)}
  else if(DR.cur)drStroke(x,drSer(DR.cur),DR.k)}
function drResize(){const cv=document.getElementById('drCv'),ov=document.getElementById('drwOv');if(!cv||!ov)return;const d=drD(),role=d&&d.drawer===S.me?'d':'g',ph=d?d.phase:'';
  const reserve=ph==='end'?300:role==='d'?(ph==='free'?250:356):300,w=Math.min(ov.clientWidth-24,556),size=Math.round(Math.max(230,Math.min(w,innerHeight-reserve)));
  const dpr=Math.min(3,devicePixelRatio||1),px=Math.round(size*dpr);cv.style.width=cv.style.height=size+'px';if(cv.width!==px){cv.width=cv.height=px}
  if(!DR.base)DR.base=document.createElement('canvas');if(DR.base.width!==px){DR.base.width=DR.base.height=px}DR.k=px/1000;DR.bN=0;DR.bLast='';drPaint()}
/* ---------- truyền nét trực tiếp ---------- */
function drLivePub(force){const d=S.draw;if(!d||!DR.cur)return;const now=performance.now();
  if(typeof P2P!=='undefined'&&P2P.state==='open'){if(force||now-DR.p2pT>45){DR.p2pT=now;p2pSendFast({k:'drw',t:d.t,s:drSer(DR.cur)})}return}
  if(force||now-DR.curPub>450){DR.curPub=now;const s=drSer(DR.cur);S.B.doc('games/draw').update({cur:s.length>7000?'':s}).catch(()=>{})}}
function drP2P(m){try{if(typeof P2P!=='undefined'&&P2P.state==='open')p2pSend(m)}catch(e){}}
function drRecv(m){const d=S.draw;if(!d||m.t!==d.t)return;if(m.s!=null){DR.live=m.s;DR.liveT=Date.now()}if(m.c){DR.live='';DR.pend.push({s:m.c,t:Date.now()})}if(m.x){DR.pend=[];DR.live=''}
  if(m.rx)drRx(m.rx);drReq()}
(function(){if(typeof p2pRecv!=='function')return;const _r=p2pRecv;p2pRecv=function(m){if(m&&m.k==='drw'){P2P.lastRecv=Date.now();drRecv(m);return}_r(m)}})();
function drCommit(){const c=DR.cur;DR.cur=null;S.busy=false;if(!c)return;const d=S.draw;if(!d)return;const s=drSer({...c,p:drSimp(c.p,1.4)}),st=[...(d.strokes||[]),s];
  if(st.length>DR_MAX){toast(`Tranh đã đủ ${DR_MAX} nét — dùng ↶ hoặc 🗑 để vẽ tiếp`);drPaint();return}
  drP2P({k:'drw',t:d.t,c:s});drSave({strokes:st,cur:''});drPaint()}
function drCanDraw(){const d=drD();return d&&d.drawer===S.me&&(d.phase==='draw'||d.phase==='free')}
function drBindCv(){const cv=$('#drCv');if(!cv||!drCanDraw())return;
  const P=e=>{const r=cv.getBoundingClientRect();return [clamp(Math.round((e.clientX-r.left)/r.width*1000),0,1000),clamp(Math.round((e.clientY-r.top)/r.height*1000),0,1000)]};
  cv.onpointerdown=e=>{if(!drCanDraw())return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}const [x,y]=P(e);DR.cur={c:DR.er?'E':DR.col,w:DR.er?DRS[2]*1.5:DRS[DR.sz],p:[x,y]};S.busy=true;drReq();drLivePub(true)};
  cv.onpointermove=e=>{if(!DR.cur)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const ev of (evs.length?evs:[e])){const [x,y]=P(ev),p=DR.cur.p;if(Math.hypot(x-p[p.length-2],y-p[p.length-1])<3)continue;p.push(x,y)}drReq();drLivePub()};
  cv.onpointerup=cv.onpointercancel=()=>drCommit()}
/* ---------- cảm xúc thả lên tranh ---------- */
function drRx(rx){if(!rx||rx.t<=DR.rxT)return;DR.rxT=rx.t;if(Date.now()-rx.t>6000)return;const el=$('#drRx');if(!el)return;el.textContent=rx.e;el.classList.remove('go');void el.offsetWidth;el.classList.add('go');if(rx.w!==S.me){sfx('pop');haptic(10)}}
function drSendRx(e){const d=S.draw;if(!d)return;const rx={e,t:Date.now(),w:S.me};drP2P({k:'drw',t:d.t,rx});drSave({rx});drRx(rx)}
/* ---------- xuất ảnh ---------- */
function drImg(type,q){const d=drD()||{},n=1080,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);
  const L=document.createElement('canvas');L.width=L.height=n;const lx=L.getContext('2d');(d.strokes||[]).forEach(s=>drStroke(lx,s,n/1000));x.drawImage(L,0,0);
  x.fillStyle='rgba(43,26,48,.7)';x.font='600 32px system-ui,sans-serif';x.textAlign='right';x.fillText(`${d.word?'🎨 '+d.word:'💝 Vẽ tặng'} · ${nm(d.drawer||S.me)}`,n-26,n-26);return c.toDataURL(type||'image/png',q)}
async function drToChat(){const d=drD();if(!d||!(d.strokes||[]).length){toast('Tranh còn trống');return}try{const img=await compressImage(dataUrlToBlob(drImg('image/jpeg',.88)));
  await S.B.col('notes').add({from:S.me,t:Date.now(),kind:'img',img,text:d.word?`🎨 Tranh “${d.word}”`:`💝 Tranh ${nm(d.drawer)} vẽ tặng`});toast('Đã gửi tranh vào chat 💬');sfx('msg')}catch(e){toast('Chưa gửi được tranh — thử lại nhé')}}
async function drDl(){const u=drImg('image/png');try{const f=new File([dataUrlToBlob(u)],'tranh-ve-doan.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Tranh vẽ'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=u;a.download='tranh-ve-doan-'+Date.now()+'.png';document.body.appendChild(a);a.click();a.remove()}
/* ---------- giao diện toàn màn hình ---------- */
function drOv(){let o=document.getElementById('drwOv');if(!o){o=document.createElement('div');o.id='drwOv';o.className='drw';document.body.appendChild(o);document.body.classList.add('drw-open');DR.key='';if(!DR.tm)DR.tm=setInterval(drTick,250);addEventListener('resize',drResize)}return o}
function drRemove(){clearInterval(DR.tm);DR.tm=0;removeEventListener('resize',drResize);const o=document.getElementById('drwOv');if(o)o.remove();document.body.classList.remove('drw-open');DR.key='';DR.cur=null;S.busy=false}
function drPill(){const d=drD();if(!d)return'';const me=S.me;return d.phase==='pick'&&d.drawer===me?' <span class="pill">Đến lượt bạn vẽ</span>':d.phase==='draw'&&d.drawer!==me?' <span class="pill">Đoán ngay</span>':d.phase==='free'&&d.drawer!==me?' <span class="pill">Đang vẽ tặng bạn</span>':''}
function drStHtml(){const s=drSt();return `<div class="mu sm" style="text-align:center">🔥 Chuỗi đoán đúng: <b>${s.s||0}</b> · Kỷ lục: <b>${s.b||0}</b> · Đúng ${s.n||0}/${s.m||0} ván</div>`}
function drHead(timer){return `<header class="drw-hd"><b>🎨 Vẽ & đoán</b>${timer?'<span class="drw-tm" id="drTm"></span>':''}<span class="drw-st" id="drSt"></span><span class="sp"></span><button class="drw-x" id="drX" aria-label="Đóng">✕</button></header>`}
function drBuild(o,d,role){const pt=partner(),me=S.me;let h='';const cvw=`<div class="drw-cvw"><canvas id="drCv" width="10" height="10" aria-label="Khung vẽ"></canvas><div class="drw-rx" id="drRx"></div></div>`;
  if(!d){h=drHead()+`<div class="drw-hero">🎨</div><p style="margin:0;text-align:center">Một người vẽ, người kia đoán. Nét vẽ hiện <b>ngay lúc đang vẽ</b> trên máy người ấy. Đoán càng nhanh càng nhiều xu!</p>
      <button class="btn" id="drMe">✏️ Tôi vẽ trước</button><button class="btn ghost" id="drPt">🙋 Mời ${esc(nm(pt))} vẽ</button><button class="btn ghost" id="drFree">💝 Vẽ tặng ${esc(nm(pt))}</button>${drStHtml()}`}
  else if(d.phase==='pick'&&role==='d'){const L=ls.get('drLim',90);h=drHead()+`<h3 style="margin:0">Chọn một từ để vẽ</h3><div class="drw-opts" id="drOpts"></div>
      <div class="row" style="gap:8px"><button class="btn ghost sm" id="drRr" style="flex:1">🔄 Đổi 3 từ khác</button></div>
      <form class="drw-f" id="drCwF"><input id="drCw" maxlength="24" placeholder="✍️ Hoặc tự nghĩ một từ…" autocomplete="off"><button class="btn" type="submit">Vẽ</button></form>
      <div class="mu sm">⏱ Thời gian mỗi ván</div><div class="drw-chips">${[[60,'60 giây'],[90,'90 giây'],[120,'2 phút'],[0,'∞ Thong thả']].map(([v,l])=>`<button class="chip ${L===v?'on':''}" data-lim="${v}">${l}</button>`).join('')}</div>
      <p class="mu sm" style="margin:0">Hết nửa thời gian tự mở 1 chữ, còn ¼ mở thêm 1 chữ. Dễ ${DRD[0].p} · Vừa ${DRD[1].p} · Khó ${DRD[2].p} xu + thưởng tốc độ tới 25 xu.</p>`}
  else if(d.phase==='pick'){h=drHead()+`<div class="drw-wait"><i>✏️</i><p><b>${esc(nm(d.drawer))}</b> đang chọn từ để vẽ…</p></div><button class="btn ghost" id="drMe">✏️ Để tôi vẽ thay</button>${drStHtml()}`}
  else if(d.phase==='draw'&&role==='d'){h=drHead(1)+`<div class="drw-info"><span>Vẽ:</span><span class="drw-word">${esc(d.word)}</span><span class="mu sm">${(DRD[d.dif]||DRD[1]).e} ${esc(d.cat||'')}</span><span class="sp"></span>
      <button class="drw-tb" id="drHn" title="Mở thêm 1 chữ cho người đoán">💡</button><button class="drw-tb" id="drSk" title="Bỏ qua từ này">⏭️</button></div>
      <div class="drw-bl sm" id="drBl" title="Người ấy đang thấy"></div>${cvw}
      <div class="drw-tools">${DRC.map(c=>`<button class="drw-sw" data-c="${c}" style="background:${c}" aria-label="Màu ${c}"></button>`).join('')}<input type="color" class="drw-cc" id="drCC" value="${esc(DR.col)}" aria-label="Chọn màu khác"></div>
      <div class="drw-tools">${DRS.map((s,i)=>`<button class="drw-tb" data-sz="${i}" aria-label="Cỡ bút ${i+1}"><i style="width:${4+i*5}px;height:${4+i*5}px"></i></button>`).join('')}
        <button class="drw-tb" id="drEr" aria-label="Tẩy">🧽</button><button class="drw-tb" id="drUn" aria-label="Hoàn tác">↶</button><button class="drw-tb" id="drCl">🗑</button></div>
      <div class="drw-tools"><span class="mu sm" style="flex:none">Gợi ý nhanh:</span>${['👍','👎','🔥','😂','🤏'].map(e=>`<button class="drw-tb sm" data-rx="${e}" aria-label="Gửi ${e}">${e}</button>`).join('')}</div><div class="drw-feed" id="drFeed"></div>`}
  else if(d.phase==='draw'){h=drHead(1)+`<div class="drw-info"><span><b>${esc(nm(d.drawer))}</b> đang vẽ</span><span class="mu sm">· ${esc(d.cat||'')} · ${drIdx(d.word).length} chữ cái</span></div>
      <div class="drw-bl" id="drBl"></div>${cvw}<form class="drw-f" id="drF"><input id="drG" maxlength="30" placeholder="Đoán xem là gì… (không cần dấu)" autocomplete="off" enterkeyhint="send"><button class="btn" type="submit">Đoán</button></form>
      <div class="row" style="gap:8px"><span class="mu sm sp">Gần đúng sẽ có 🔥 báo hiệu</span><button class="btn ghost sm" id="drGv">🏳️ Chịu thua</button></div><div class="drw-feed" id="drFeed"></div>`}
  else if(d.phase==='free'&&role==='d'){h=drHead()+`<div class="drw-info"><span>💝 Vẽ tặng <b>${esc(nm(pt))}</b> — vẽ gì cũng được!</span></div>${cvw}
      <div class="drw-tools">${DRC.map(c=>`<button class="drw-sw" data-c="${c}" style="background:${c}" aria-label="Màu ${c}"></button>`).join('')}<input type="color" class="drw-cc" id="drCC" value="${esc(DR.col)}" aria-label="Chọn màu khác"></div>
      <div class="drw-tools">${DRS.map((s,i)=>`<button class="drw-tb" data-sz="${i}" aria-label="Cỡ bút ${i+1}"><i style="width:${4+i*5}px;height:${4+i*5}px"></i></button>`).join('')}
        <button class="drw-tb" id="drEr" aria-label="Tẩy">🧽</button><button class="drw-tb" id="drUn" aria-label="Hoàn tác">↶</button><button class="drw-tb" id="drCl">🗑</button></div>
      <button class="btn" id="drSend">💌 Xong — gửi tranh vào chat</button>`}
  else if(d.phase==='free'){h=drHead()+`<div class="drw-info"><span>💝 <b>${esc(nm(d.drawer))}</b> đang vẽ tặng bạn…</span></div>${cvw}
      <div class="drw-tools" style="justify-content:center">${['❤️','😍','👏','🥹','😂'].map(e=>`<button class="drw-tb" data-rx="${e}" aria-label="Gửi ${e}">${e}</button>`).join('')}</div>`}
  else{h=drHead()+`<div class="drw-res" id="drRes"></div>${d.word?`<div class="drw-bl">${drBlanks(d,1)}</div>`:''}${cvw}
      <div class="row" style="gap:8px"><button class="btn" id="drMe" style="flex:1">✏️ Tôi vẽ tiếp</button><button class="btn ghost" id="drPt" style="flex:1">🔁 ${esc(nm(pt))} vẽ</button></div>
      <div class="row" style="gap:8px"><button class="btn ghost sm" id="drChat" style="flex:1">💬 Gửi vào chat</button><button class="btn ghost sm" id="drDl" style="flex:1">⬇️ Lưu ảnh</button><button class="btn ghost sm" id="drFree" style="flex:1">💝 Vẽ tặng</button></div>
      <div class="drw-feed" id="drFeed"></div>${drStHtml()}`}
  o.innerHTML=`<div class="drw-in">${h}</div>`;o.scrollTop=0;
  const on=(id,f)=>{const el=o.querySelector('#'+id);if(el)el.onclick=f};
  on('drX',()=>{const a=$('#gameArea');if(a)closeGame(a);else{G.cur=null;drRemove()}});
  on('drMe',()=>drStart(me));on('drPt',()=>drStart(pt));on('drFree',()=>drStart(me,'free'));on('drChat',drToChat);on('drDl',drDl);
  on('drRr',()=>{drSave({opts:drPick3()});sfx('tap')});on('drGv',()=>drEnd('give'));on('drSk',()=>drEnd('skip'));
  on('drHn',()=>{const x=drD();if(!x||x.hn>=3)return toast('Đã gợi ý tối đa 3 lần');drSave({hn:x.hn+1});toast('💡 Đã mở thêm 1 chữ cho người đoán (−5 xu thưởng)')});
  on('drSend',async()=>{await drToChat();drSave({phase:'end',end:'free',cur:''})});
  on('drUn',()=>{const x=S.draw;if(!x||!(x.strokes||[]).length)return;drP2P({k:'drw',t:x.t,x:1});drSave({strokes:x.strokes.slice(0,-1),cur:''});drPaint();sfx('tap')});
  on('drCl',e=>{const x=S.draw;if(!x||!(x.strokes||[]).length)return;if(Date.now()-DR.clr>2500){DR.clr=Date.now();e.currentTarget.textContent='Xoá?';setTimeout(()=>{const b=$('#drCl');if(b)b.textContent='🗑'},2500);return}
    DR.clr=0;drP2P({k:'drw',t:x.t,x:1});drSave({strokes:[],cur:''});drPaint();e.currentTarget.textContent='🗑';sfx('splash')});
  on('drEr',()=>{DR.er=!DR.er;drTools()});
  o.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{DR.col=b.dataset.c;DR.er=false;ls.set('drCol',DR.col);drTools();sfx('tap')});
  const cc=o.querySelector('#drCC');if(cc)cc.oninput=()=>{DR.col=cc.value;DR.er=false;ls.set('drCol',DR.col);drTools()};
  o.querySelectorAll('[data-sz]').forEach(b=>b.onclick=()=>{DR.sz=+b.dataset.sz;ls.set('drSz',DR.sz);drTools()});
  o.querySelectorAll('[data-rx]').forEach(b=>b.onclick=()=>drSendRx(b.dataset.rx));
  o.querySelectorAll('[data-lim]').forEach(b=>b.onclick=()=>{ls.set('drLim',+b.dataset.lim);o.querySelectorAll('[data-lim]').forEach(x=>x.classList.toggle('on',x===b))});
  const cw=o.querySelector('#drCwF');if(cw)cw.onsubmit=e=>{e.preventDefault();const w=$('#drCw').value.trim().normalize('NFC').replace(/\s+/g,' ').slice(0,24);if(w.length<2)return toast('Từ cần ít nhất 2 chữ');drChoose(w,'Tự chọn',1)};
  const f=o.querySelector('#drF');if(f)f.onsubmit=e=>{e.preventDefault();drGuess()};
  if(o.querySelector('#drCv')){DR.bN=0;DR.bLast='';drResize();drBindCv()}drTools();
  if(d&&d.phase==='end'&&role==='d'&&d.end==='win'&&!ls.get('drw'+d.t,false)){ls.set('drw'+d.t,true);addCoins(d.pts||30);questProg('game');sfx('fanfare');toast(`🎉 ${nm(d.win)} đoán đúng! +${d.pts||30}🪙`)}
  if(d&&d.phase==='end'&&d.end==='time')sfx('err');if(d&&d.phase==='draw'&&role==='g')setTimeout(()=>{const i=$('#drG');if(i&&matchMedia('(pointer:fine)').matches)i.focus()},60)}
function drTools(){const o=document.getElementById('drwOv');if(!o)return;o.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',!DR.er&&b.dataset.c===DR.col));
  o.querySelectorAll('[data-sz]').forEach(b=>b.classList.toggle('on',!DR.er&&+b.dataset.sz===DR.sz));const er=o.querySelector('#drEr');if(er)er.classList.toggle('on',DR.er)}
function drGuess(){const inp=$('#drG');if(!inp)return;const g=inp.value.trim().normalize('NFC').slice(0,30);if(!g)return;inp.value='';const d=drD();if(!d||d.phase!=='draw')return;
  const r=drMatch(g,d.word),ok=r===2,gs=[...(d.guesses||[]),{w:S.me,g,ok,c:r===1}].slice(-30),p={guesses:gs};
  if(ok&&!d.win){const pts=drPts(d);Object.assign(p,{win:S.me,phase:'end',end:'win',pts,tw:Math.round(drEl(d)),cur:''});lbAdd('draw',S.me);addCoins(pts);questProg('game');sfx('fanfare');haptic([20,40,20]);drStUpd(true);toast(`🎉 Đoán đúng! +${pts}🪙 (người vẽ cũng +${pts})`)}
  else if(r===1){toast('🔥 Gần đúng rồi! Thử lại xem');sfx('note');haptic(15)}else sfx('tap');
  drSave(p);if(!ok)inp.focus()}
function drFeed(d){const el=$('#drFeed');if(!el)return;const gs=(d.guesses||[]).slice(-8).reverse();
  const h=gs.map(g=>`<div class="drw-g ${g.ok?'ok':g.c?'near':''}"><b>${esc(nm(g.w))}:</b> ${esc(g.g)} ${g.ok?'✅':g.c?'🔥 gần đúng':''}</div>`).join('');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}}
function drUpd(d,role){const st=$('#drSt');if(st){const s=drSt().s||0;st.textContent=s?`🔥 ${s}`:''}
  if(!d)return;if(d.phase==='pick'&&role==='d'){const el=$('#drOpts');const opts=d.opts&&d.opts.length?d.opts:drPick3(),k=opts.map(x=>x.w).join('|');
    if(el&&el.dataset.k!==k){el.dataset.k=k;el.innerHTML=opts.map((x,i)=>{const D=DRD[x.d]||DRD[1];return `<button class="drw-op" data-pk="${i}"><span style="font-size:22px">${D.e}</span><b>${esc(x.w)}</b><small>${esc(x.c)} · ${D.n}<br>+${D.p}🪙</small></button>`}).join('');
      el.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{const x=opts[+b.dataset.pk];drChoose(x.w,x.c,x.d)})}}
  if(d.phase==='draw'){const bl=$('#drBl');if(bl){const h=drBlanks(d);if(bl.dataset.h!==h){bl.dataset.h=h;bl.innerHTML=h}}const hn=$('#drHn');if(hn)hn.disabled=d.hn>=3;drTm(d)}
  if(d.phase==='end'){const r=$('#drRes');if(r){const w=`“<b>${esc(d.word||'')}</b>”`;r.innerHTML=d.end==='win'?`🎉 <b>${esc(nm(d.win))}</b> đoán đúng ${w}${d.tw!=null?` sau ${drFmt(d.tw)}`:''} · <b>+${d.pts||30}🪙</b> mỗi người`
      :d.end==='time'?`⏰ Hết giờ! Từ khoá là ${w}`:d.end==='skip'?`⏭️ ${esc(nm(d.drawer))} đã bỏ qua từ ${w}`:d.end==='give'?`🏳️ Chịu thua — từ khoá là ${w}`:d.end==='free'?`💝 ${esc(nm(d.drawer))} đã vẽ tặng ${esc(nm(d.drawer===S.me?partner():S.me))} bức tranh này`:`Ván đã kết thúc`}}
  drFeed(d);if(d.rx)drRx(d.rx);drReq()}
function drTm(d){const tm=$('#drTm');if(!tm)return;const l=drLeft(d);tm.textContent=d.lim?'⏱ '+drFmt(l):'⏱ ∞';tm.classList.toggle('low',!!d.lim&&l<=10)}
function drTick(){if(S.tab!=='games'||G.cur!=='draw'){drRemove();return}const d=drD();if(!d||d.phase!=='draw'){if(DR.live&&Date.now()-DR.liveT>2500){DR.live='';drReq()}return}
  drTm(d);const rv=drRevN(d);if(rv!==DR.rv){DR.rv=rv;const bl=$('#drBl');if(bl){const h=drBlanks(d);bl.dataset.h=h;bl.innerHTML=h}if(rv>0&&d.drawer!==S.me)sfx('note')}
  if(d.lim){const l=drLeft(d),c=Math.ceil(l);if(c<=5&&c>0&&c!==DR.beep){DR.beep=c;tone(880,.06,'square',.03)}
    if(l<=0&&!d.win&&(d.drawer===S.me||l<=0&&drEl(d)>d.lim+3))drEnd('time')}
  if(DR.live&&Date.now()-DR.liveT>2500){DR.live='';drReq()}}
function gDraw(a){G.cur='draw';clearTimeout(DR.rmT);G.stop=()=>{clearTimeout(DR.rmT);DR.rmT=setTimeout(()=>{if(G.cur!=='draw')drRemove()},0)};
  const d=drD(),o=drOv(),role=!d?'start':d.drawer===S.me?'d':'g',key=!d?'start':[d.t,d.phase,role].join('|');
  if(DR.key!==key){DR.key=key;drBuild(o,d,role)}drUpd(d,role)}
function drNew(){drStart(S.me)}
