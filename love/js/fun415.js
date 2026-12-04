/* ================= 4.15: 🎬🎵 Video & nhạc ngay trong game (32 tính năng) =================
   Phim: 19 xem nổi trong game (cửa sổ phim kéo thả, đổi cỡ, vẫn đồng bộ) · 20 hình-trong-hình của máy (tệp video) · 21 màn chiếu 3D trong nhà hiện phim đang chiếu
     · 22 nhãn "🎬 đang chiếu" trên màn hình game · 23 hẹn lịch xem phim · 24 bình chọn phim trong hàng chờ · 25 đánh dấu cảnh · 26 bình luận theo giây (chữ bay trên phim)
     · 27 nhật ký phim đã xem + chấm sao · 28 thống kê giờ xem cùng · 29 rạp tối · 30 tua ±10 giây cho cả hai · 31 hẹn giờ tắt phim · 32 tự dừng khi người ấy rời rạp
     · 33 link YouTube trong chat có nút 🎬 Chiếu cùng / 🎵 Nghe · 34 phím tắt rạp trên máy tính · 35 lưu khoảnh khắc phim vào album
   Nhạc: 36 loa 3D (nhạc nhỏ dần khi đi xa nhà) · 37 nhạc theo khu vực · 38 gợi ý theo giờ & thời tiết · 39 nốt nhạc bay quanh nhân vật · 40 khoe bài đang nghe trên đầu nhân vật
     · 41 đài trực tiếp 24/7 · 42 báo thức bằng nhạc · 43 tìm lời bài hát · 44 bài hát của ngày · 45 lịch sử nghe · 46 tặng bài hát · 47 hẹn giờ tắt nhỏ dần
     · 48 mở bài êm (to dần) · 49 hàng chờ nhạc chung của hai người · 50 điều khiển từ màn hình khoá / tai nghe */
function X5(k,d){const o=ls.get('x415',{})||{};return o[k]!==undefined?o[k]:d}
function X5s(k,v){const o=ls.get('x415',{})||{};o[k]=v;ls.set('x415',o)}
function cin5(){return (S.state&&S.state.cin415)||{}}
function cin5Set(p){setState({cin415:p},{silent:true})}
function mu5(){return (S.state&&S.state.mu415)||{}}
function mu5Set(p){setState({mu415:p},{silent:true})}
function hm5(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
const F5={lastPos:-1,src:'',ptSt:'',sleepAt:0,cmOpen:false,spat:-1,zone:'',zoneT:0,noteT:0,lastVid:'',fadeT:0};
/* ---------- tua cho cả hai ---------- */
function c5Seek(pos){const d=cinDt();if(!cinLive())return;pos=Math.max(0,pos);const r=+d.rate||1;if(d.ps!=null)cinSet({ps:pos,pb:S.me});else cinSet({t0:Date.now()-pos/r*1000,pb:S.me});
  try{cinYT('seekTo',[pos,true])}catch(e){}const v=document.getElementById('cinVid');if(v)try{v.currentTime=pos}catch(e){}C4.key0=C4.key0&&c4Src()&&!['file','yt'].includes(c4Src().t)?'':C4.key0;F5.lastPos=pos;cinTick()}
/* ---------- 19: xem nổi trong game ---------- */
const PIP5={on:false};
function pip5Open(){if(!cinLive()){toast('Chưa có phim đang chiếu');return}if(S.mode==='artifact'){toast('Bản chạy trong Claude không phát phim trong trang — dùng app/web');return}const s=c4Src();
  try{if(typeof CF!=='undefined'&&CF.fs)cfExit()}catch(e){}closeSheet();clearTimeout(CIN.leaveTm);CIN.leaveTm=null;
  const sz=X5('pipSz','m'),el=document.createElement('div');el.id='pip415';el.className='pip415 '+sz;
  el.innerHTML=`<div class="pip-hd"><span class="pip-dg" title="Kéo để di chuyển">⠿</span><b>${esc((s.n||'Phim').slice(0,40))}</b><span id="pipT"></span></div>${c4PlayerHtml(s)}<div class="pip-bt"><button data-pp="b10" aria-label="Lùi 10 giây">⏪</button><button data-pp="play" id="pipPa" aria-label="Phát/Tạm dừng">⏯</button><button data-pp="f10" aria-label="Tới 10 giây">⏩</button><button data-pp="sz" aria-label="Đổi cỡ">⤢</button><button data-pp="open" aria-label="Mở rạp">🎬</button><button data-pp="x" aria-label="Thôi xem">✕</button></div>`;
  document.body.appendChild(el);PIP5.on=true;CIN.open=true;CIN.key='';C4.key0='';C4.yt={cur:0,at:0,st:-1};cinBeat(true);cinTick();
  const pos=X5('pipPos',null);if(pos){el.style.left=pos[0]+'px';el.style.top=pos[1]+'px';el.style.right='auto';el.style.bottom='auto'}
  el.addEventListener('click',e=>{const b=e.target.closest('[data-pp]');if(!b)return;const k=b.dataset.pp;if(k==='play')c4PauseAll();else if(k==='b10')c5Seek(c4PosF()-10);else if(k==='f10')c5Seek(c4PosF()+10);
    else if(k==='sz'){const L=['s','m','l'],n=L[(L.indexOf(X5('pipSz','m'))+1)%3];X5s('pipSz',n);el.className='pip415 '+n;pip5Clamp()}else if(k==='open'){pip5Close(false);setTimeout(openCinema,40)}else if(k==='x')pip5Close(true)});
  const dg=el.querySelector('.pip-hd');let st=null;dg.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();const r=el.getBoundingClientRect();st={dx:e.clientX-r.left,dy:e.clientY-r.top};try{dg.setPointerCapture(e.pointerId)}catch(x){}});
  dg.addEventListener('pointermove',e=>{if(!st)return;el.style.left=(e.clientX-st.dx)+'px';el.style.top=(e.clientY-st.dy)+'px';el.style.right='auto';el.style.bottom='auto';pip5Clamp()});
  ['pointerup','pointercancel'].forEach(t=>dg.addEventListener(t,()=>{if(!st)return;st=null;const r=el.getBoundingClientRect();X5s('pipPos',[Math.round(r.left),Math.round(r.top)])}));
  toast('🗗 Đang xem nổi — vẫn đi lại, chơi trong game được; 🎬 để mở lại rạp')}
function pip5Clamp(){const el=document.getElementById('pip415');if(!el||el.style.right!=='auto')return;const r=el.getBoundingClientRect();el.style.left=Math.max(0,Math.min(innerWidth-r.width,r.left))+'px';el.style.top=Math.max(0,Math.min(innerHeight-r.height-56,r.top))+'px'}
addEventListener('resize',pip5Clamp);
function pip5Close(leave){const el=document.getElementById('pip415');if(el)el.remove();if(!PIP5.on)return;PIP5.on=false;CIN.key='';C4.key0='';if(leave){CIN.open=false;cinBeat(false);toast('Đã thôi xem phim')}}
(function(){const _o=openCinema;openCinema=function(){if(PIP5.on)pip5Close(false);return _o.apply(this,arguments)}})();
(function(){const _c=closeSheet;closeSheet=function(){const r=_c.apply(this,arguments);if(PIP5.on){CIN.open=true;clearTimeout(CIN.leaveTm);CIN.leaveTm=null}return r}})();
/* 20: hình-trong-hình của máy (tệp video) */
function pip5Sys(){const v=document.getElementById('cinVid');if(v&&document.pictureInPictureEnabled&&v.requestPictureInPicture){v.requestPictureInPicture().then(()=>toast('📺 Đang xem hình-trong-hình — rời app vẫn xem được')).catch(()=>toast('Máy chưa cho hình-trong-hình'));return}
  if(v&&v.webkitSetPresentationMode){try{v.webkitSetPresentationMode('picture-in-picture');return}catch(e){}}toast(c4Src()&&c4Src().t==='yt'?'YouTube trong app khác không cho hình-trong-hình của máy — dùng 🗗 Xem nổi trong game':'Chỉ tệp video (.mp4…) mới dùng được hình-trong-hình của máy')}
/* ---------- 21: màn chiếu 3D trong nhà hiện phim đang chiếu ---------- */
function scr5(){if(typeof W==='undefined'||!W.itemObjs||!window.THREE)return;const s=cinLive()?c4Src():null;
  const url=s?(s.t==='yt'?`https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`:(s.th&&/i\.ytimg\.com/.test(s.th)?s.th:'')):'';
  W.itemObjs.forEach(o=>{const u=o.userData;if(!u||!u.cat||u.cat.b!=='screen')return;o.traverse(m=>{if(!m.isMesh||!m.userData.screen)return;const want=url||(s?'#play':'');if(m.userData.u5===want)return;m.userData.u5=want;if(!m.userData.m0)m.userData.m0=m.material;
    if(!want){m.material=m.userData.m0;return}if(!url){m.material=new THREE.MeshBasicMaterial({color:'#2a1730'});return}
    const L=new THREE.TextureLoader();L.setCrossOrigin('anonymous');L.load(url,t=>{if(m.userData.u5!==want)return;try{t.encoding=THREE.sRGBEncoding}catch(e){}m.material=new THREE.MeshBasicMaterial({map:t})},undefined,()=>{})})})}
setInterval(()=>{try{scr5()}catch(e){}},3000);
/* ---------- 22: nhãn "đang chiếu" trên màn hình game ---------- */
function hud5(){const w=typeof W!=='undefined'&&W.wrap;if(!w)return;let c=document.getElementById('cin5h');const d=cinDt(),plan=cin5().plan,live=cinLive(),show=S.tab==='house'&&!W.edit&&!PIP5.on&&!CIN.open&&(live||(plan&&plan.at>Date.now()&&plan.at-Date.now()<6*3600e3));
  if(!show){if(c)c.remove();return}if(!c){c=document.createElement('button');c.id='cin5h';c.className='cin5h';c.onclick=e=>{e.stopPropagation();if(cinLive()){const m=document.getElementById('cin5m');if(m){m.remove();return}const mm=document.createElement('div');mm.id='cin5m';mm.className='cin5m';
      mm.innerHTML='<button data-c5m="pip">🗗 Xem nổi trong game</button><button data-c5m="open">🎬 Vào rạp</button>';mm.onclick=ev=>{const b=ev.target.closest('[data-c5m]');if(!b)return;ev.stopPropagation();mm.remove();b.dataset.c5m==='pip'?pip5Open():openCinema()};c.after(mm)}else openCinema()};w.appendChild(c)}
  const s=live?c4Src(d):null,txt=live?`🎬 ${d.ps!=null?'⏸️':'▶️'} ${(s.n||'Phim').slice(0,22)} · ${cinFmt(cinPos())}`:`🗓️ Hẹn xem “${(plan.n||'phim').slice(0,18)}” ${hm5(plan.at)}`;if(c.textContent!==txt)c.textContent=txt}
setInterval(()=>{try{hud5()}catch(e){}},1000);
/* ---------- nhịp chung: bình luận theo giây, rời rạp, hẹn giờ tắt, nhật ký, thống kê, rạp tối, đồng hồ xem nổi ---------- */
setInterval(()=>{if(!S.state||!S.me)return;const d=cinDt(),live=cinLive(),s=live?c4Src(d):null;
  const pt=document.getElementById('pipT');if(pt&&live)pt.textContent=(d.ps!=null?'⏸️ ':'')+cinFmt(cinPos());const pa=document.getElementById('pipPa');if(pa)pa.textContent=d.ps!=null?'▶️':'⏸️';
  if(PIP5.on&&!live)pip5Close(true);
  const sh=document.querySelector('.sheet');if(sh&&document.getElementById('cinSt'))sh.classList.toggle('cin-dark',!!X5('dark',false));
  if(!live||!CIN.open){F5.lastPos=-1;F5.ptSt='';return}
  const pos=c4PosF(),key=s.u;if(F5.src!==key){F5.src=key;F5.lastPos=pos;log5(s)}
  /* 26: bình luận đến đúng giây thì bay trên phim */
  if(d.ps==null&&F5.lastPos>=0&&pos>F5.lastPos&&pos-F5.lastPos<3)(cin5().cm||[]).filter(c=>c&&c.u===key&&c.pos>F5.lastPos&&c.pos<=pos).forEach(c=>dan5(c));F5.lastPos=pos;
  /* 32: người ấy rời rạp thì tạm dừng */
  const w=cinWho(partner()).st;if(F5.ptSt==='in'&&w!=='in'&&d.ps==null&&X5('autoPause',true)){cinSet({ps:c4PosF(),pb:S.me});toast(`⏸️ ${nm(partner())} vừa rời rạp — đã tạm dừng chờ người ấy`)}F5.ptSt=w;
  /* 31: hẹn giờ tắt phim */
  if(F5.sleepAt&&Date.now()>F5.sleepAt){F5.sleepAt=0;if(d.ps==null)cinSet({ps:c4PosF(),pb:S.me});toast('🌙 Hết giờ hẹn — đã tạm dừng phim. Ngủ ngon nha 💤')}
  /* 28: thống kê xem cùng (máy A đếm khi cả hai cùng trong rạp và phim đang chạy) */
  if(S.me==='A'&&w==='in'&&d.ps==null){F5.acc=(F5.acc||0)+.5;if(F5.acc>=30){const k=log5k(s),L=cin5().log||{};cin5Set({tot:(cin5().tot||0)+F5.acc,log:{[k]:{min:((L[k]||{}).min||0)+F5.acc/60}}});F5.acc=0}}},500);
function dan5(c){const fx=document.getElementById('cinFx');if(!fx)return;const s=document.createElement('span');s.className='dan5'+(c.by===S.me?' me':'');s.textContent=(c.by===S.me?'':'💬 ')+c.txt;s.style.top=(8+Math.random()*55)+'%';fx.appendChild(s);setTimeout(()=>s.remove(),7000)}
/* 27: nhật ký phim */
function log5k(s){return (s.t+'_'+(s.id||s.u)).replace(/[^\w-]/g,'_').slice(0,80)}
function log5(s){const k=log5k(s),L=cin5().log||{};if(L[k])return;const all=Object.entries(L);let p={[k]:{n:s.n||C4T[s.t],th:s.th||'',u:s.u,t:Date.now(),by:S.me,min:0,st:{}}};
  if(all.length>=60){const old=all.sort((a,b)=>(a[1].t||0)-(b[1].t||0))[0][0];p[old]=null}cin5Set({log:p})}
/* ---------- 33: link YouTube trong chat ---------- */
if(typeof linkCard==='function')(function(){const _l=linkCard;linkCard=function(raw){const h=_l.apply(this,arguments);const m=String(raw||'').match(/https?:\/\/[^\s<]+/),id=m?ytId(m[0]):'';if(!h||!id)return h;
  return h+`<span class="lc415"><button data-l415="cin" data-id="${id}">🎬 Chiếu cùng</button><button data-l415="mu" data-id="${id}">🎵 Nghe</button><button data-l415="q" data-id="${id}">➕ Hàng chờ</button></span>`}})();
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-l415]');if(!b)return;e.preventDefault();e.stopPropagation();const id=b.dataset.id,k=b.dataset.l415;
  if(k==='cin'){closeSheet();setTimeout(()=>c4Start({t:'yt',id,u:'https://youtu.be/'+id}),80)}else if(k==='mu'){if(typeof muPlayVid==='function')muPlayVid(id,[id]);toast('🎵 Đang mở bài trong trình phát nhạc')}
  else c4QAdd({k:uid(),t:'yt',id,u:'https://youtu.be/'+id,n:ytT(id),th:`https://i.ytimg.com/vi/${id}/mqdefault.jpg`,by:S.me})},true);
/* ---------- 34: phím tắt rạp ---------- */
document.addEventListener('keydown',e=>{if(!CIN.open||!document.getElementById('cinSt')||!cinLive())return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;const k=e.key;
  if(k===' '){e.preventDefault();c4PauseAll()}else if(k==='ArrowLeft'){e.preventDefault();c5Seek(c4PosF()-10)}else if(k==='ArrowRight'){e.preventDefault();c5Seek(c4PosF()+10)}
  else if(k==='f'||k==='F'){try{CF.fs?cfExit():cfEnter()}catch(x){}}else if(k==='m'||k==='M'){ls.set('cinMute',!ls.get('cinMute',false));c4ApplyVol(true);toast(ls.get('cinMute',false)?'🔇 Tắt tiếng phim':'🔈 Bật tiếng phim')}else if(k==='c'||k==='C'){try{cfChat(!CF.chat)}catch(x){}}});
/* ---------- 35: lưu khoảnh khắc ---------- */
function snap5(){const s=c4Src(),pos=c4PosF();if(!s)return;const cap=`🎬 ${s.n||C4T[s.t]} — ${cinFmt(pos)}`;let img='';const v=document.getElementById('cinVid');
  if(v&&v.videoWidth){try{const c=document.createElement('canvas');c.width=Math.min(960,v.videoWidth);c.height=Math.round(c.width*v.videoHeight/v.videoWidth);c.getContext('2d').drawImage(v,0,0,c.width,c.height);img=c.toDataURL('image/jpeg',.82)}catch(e){img=''}}
  if(!img&&s.t==='yt')img=`https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`;if(!img&&s.th)img=s.th;if(!img){toast('Nguồn này không cho chụp hình — chụp màn hình máy nhé');return}
  S.B.col('photos').add({from:S.me,t:Date.now(),img,cap}).then(()=>toast('📸 Đã lưu khoảnh khắc vào album')).catch(()=>toast('Chưa lưu được'))}
/* ---------- hàng công cụ trong rạp & thẻ ✨ Thêm ---------- */
(function(){const _o=openCinema;openCinema=function(){const r=_o.apply(this,arguments);try{cin5Inject()}catch(e){console.warn('fun415',e)}return r}})();
function cin5Inject(){const b=document.getElementById('sheetBody');if(!b)return;const tabs=b.querySelector('.c4-tabs');if(tabs&&!tabs.querySelector('[data-c4t=more]')){const c=document.createElement('button');c.className='chip'+(C4.tab==='more'?' on':'');c.dataset.c4t='more';c.textContent='✨ Thêm';c.onclick=()=>c4Tab('more');tabs.appendChild(c)}
  if(C4.tab==='more')c4Tab('more',true);const ctl=b.querySelector('.cin-ctl');if(!ctl||b.querySelector('.c5-row'))return;const s=c4Src();
  const row=document.createElement('div');row.className='g-chips c5-row';
  row.innerHTML=`<button class="chip" data-c5="b10">⏪ 10s</button><button class="chip" data-c5="f10">10s ⏩</button><button class="chip" data-c5="pip">🗗 Xem nổi trong game</button>${s&&s.t==='file'?'<button class="chip" data-c5="spip">📺 Hình-trong-hình</button>':''}<button class="chip" data-c5="bm">📌 Đánh dấu cảnh</button><button class="chip" data-c5="cm">💬 Bình luận giây này</button><button class="chip" data-c5="snap">📸 Lưu khoảnh khắc</button><button class="chip" data-c5="sleep">🌙 Hẹn tắt${F5.sleepAt?' ('+Math.ceil((F5.sleepAt-Date.now())/60000)+'′)':''}</button><button class="chip" data-c5="av">🎛️ Âm thanh</button>`;
  ctl.after(row);const f=document.createElement('form');f.id='c5cm';f.className='row c5-cm';f.hidden=true;f.innerHTML='<input id="c5cmI" maxlength="80" placeholder="Bình luận hiện đúng giây này cho cả hai…" autocomplete="off"><button class="btn sm" type="submit">Gửi</button>';row.after(f);
  f.onsubmit=e=>{e.preventDefault();const i=$('#c5cmI'),t=i.value.trim();if(!t)return;const s2=c4Src();const L=[...(cin5().cm||[]),{k:uid(),u:s2.u,pos:Math.round(c4PosF()*10)/10,txt:t,by:S.me,t:Date.now()}].slice(-300);cin5Set({cm:L});dan5({txt:t,by:S.me});i.value='';f.hidden=true;toast('💬 Đã ghim bình luận ở '+cinFmt(c4PosF()))};
  row.onclick=e=>{const x=e.target.closest('[data-c5]');if(!x)return;const k=x.dataset.c5;
    if(k==='b10')c5Seek(c4PosF()-10);else if(k==='f10')c5Seek(c4PosF()+10);else if(k==='pip')pip5Open();else if(k==='spip')pip5Sys();else if(k==='snap')snap5();else if(k==='av'){closeSheet();setTimeout(openAV,60)}
    else if(k==='cm'){f.hidden=!f.hidden;if(!f.hidden)$('#c5cmI').focus()}
    else if(k==='bm'){const s2=c4Src(),pos=Math.floor(c4PosF());const L=[...(cin5().bm||[]),{k:uid(),u:s2.u,n:s2.n||'',pos,by:S.me,t:Date.now()}].slice(-100);cin5Set({bm:L});toast(`📌 Đã đánh dấu cảnh ở ${cinFmt(pos)} — xem ở ✨ Thêm`)}
    else if(k==='sleep'){const opts=[0,15,30,45,60,90],cur=F5.sleepAt?Math.ceil((F5.sleepAt-Date.now())/60000):0,next=opts[(opts.findIndex(o=>o>=cur)+1)%opts.length];F5.sleepAt=next?Date.now()+next*60000:0;x.textContent='🌙 Hẹn tắt'+(next?' ('+next+'′)':'');toast(next?`🌙 Phim tự dừng sau ${next} phút`:'🌙 Đã tắt hẹn giờ')}}}
(function(){const _t=c4Tab;c4Tab=function(k,first){if(k!=='more')return _t.apply(this,arguments);C4.tab='more';ls.set('cin4tab','more');document.querySelectorAll('.sheet [data-c4t]').forEach(x=>x.classList.toggle('on',x.dataset.c4t==='more'));const b=$('#c4Body');if(!b)return;b.innerHTML=more5Html();more5Bind(b)}})();
/* 24: bình chọn trong hàng chờ */
(function(){const _t=c4Tab;c4Tab=function(k){const r=_t.apply(this,arguments);if(k==='queue'){const q=c4Cfg().q||[],b=$('#c4Body');if(!b||!q.length)return r;
  b.querySelectorAll('.md-r').forEach((row,i)=>{const it=q[i];if(!it)return;const v=it.v||{},n=Object.values(v).filter(Boolean).length,mine=!!v[S.me];const bt=document.createElement('button');bt.className='btn ghost sm v5'+(mine?' on':'');bt.textContent=(mine?'❤️':'🤍')+(n?' '+n:'');
    bt.onclick=()=>{const L=[...(c4Cfg().q||[])];if(!L[i])return;L[i]={...L[i],v:{...(L[i].v||{}),[S.me]:!mine}};c4Set({q:L});c4Tab('queue')};const a=row.querySelector('.md-a');a&&a.prepend(bt)});
  const ch=b.querySelector('.g-chips');if(ch&&!ch.querySelector('#v5s')){const s=document.createElement('button');s.className='chip';s.id='v5s';s.textContent='❤️ Xếp theo bình chọn';s.onclick=()=>{const L=[...(c4Cfg().q||[])].map((x,i)=>[x,i]).sort((a,b)=>Object.values(b[0].v||{}).filter(Boolean).length-Object.values(a[0].v||{}).filter(Boolean).length||a[1]-b[1]).map(x=>x[0]);c4Set({q:L});c4Tab('queue');toast('❤️ Phim được cả hai thích lên đầu')};ch.appendChild(s)}}return r}})();
function more5Html(){const c=cin5(),s=cinLive()?c4Src():null,u=s&&s.u,bm=(c.bm||[]).filter(x=>x&&x.u===u),cm=(c.cm||[]).filter(x=>x&&x.u===u).sort((a,b)=>a.pos-b.pos),plan=c.plan&&c.plan.at>Date.now()-3600e3?c.plan:null;
  const log=Object.entries(c.log||{}).filter(([,v])=>v).sort((a,b)=>(b[1].t||0)-(a[1].t||0)),cur=s?(c.log||{})[log5k(s)]:null,stars=(st,k)=>[1,2,3,4,5].map(i=>`<button class="st5 ${i<=(st||0)?'on':''}" data-st5="${k}" data-v="${i}">★</button>`).join('');
  const tg=(id,l,on)=>`<label class="row sm md-tg"><input type="checkbox" id="${id}" ${on?'checked':''}><span>${l}</span></label>`,tot=Math.round((c.tot||0)/60);
  return `<div class="md-cfg">
  <div class="lbl">🗓️ Hẹn lịch xem phim</div>${plan?`<div class="card flat sm">🍿 <b>${esc(plan.n||'Xem phim')}</b> lúc <b>${hm5(plan.at)} ${new Date(plan.at).getDate()}/${new Date(plan.at).getMonth()+1}</b> · ${esc(nm(plan.by))} hẹn <button class="btn ghost sm" id="p5x">Huỷ hẹn</button></div>`:''}
  <form id="p5f" class="row" style="gap:6px;flex-wrap:wrap"><input id="p5n" placeholder="Xem phim gì? (không bắt buộc)" maxlength="50" style="flex:1;min-width:140px"><input id="p5t" type="datetime-local" style="flex:1;min-width:170px"><button class="btn sm" type="submit">🗓️ Hẹn</button></form>
  ${s?`<div class="lbl">⭐ Chấm phim đang chiếu</div><div class="row" style="gap:10px;align-items:center"><span class="sm">Bạn:</span>${stars(cur&&cur.st&&cur.st[S.me],log5k(s))}<span class="mu sm">${esc(nm(partner()))}: ${cur&&cur.st&&cur.st[partner()]?'★'.repeat(cur.st[partner()]):'chưa chấm'}</span></div>`:''}
  ${s?`<div class="lbl">📌 Cảnh đã đánh dấu (${bm.length})</div>${bm.length?`<div class="pr-list">${bm.map(x=>`<div class="pr-row"><span class="e">📌</span><div class="sp"><b class="sm">${cinFmt(x.pos)}</b><div class="mu sm">${esc(nm(x.by))} đánh dấu</div></div><button class="btn sm" data-bm5="${x.pos}">▶️ Tới cảnh</button><button class="btn ghost sm" data-bmx="${x.k}">✕</button></div>`).join('')}</div>`:'<div class="mu sm">Bấm 📌 Đánh dấu cảnh lúc đang xem để lưu cảnh hay.</div>'}
  <div class="lbl">💬 Bình luận theo giây (${cm.length})</div>${cm.length?`<div class="pr-list">${cm.slice(0,40).map(x=>`<div class="pr-row"><span class="e">💬</span><div class="sp"><b class="sm">${esc(x.txt)}</b><div class="mu sm">${cinFmt(x.pos)} · ${esc(nm(x.by))}</div></div><button class="btn ghost sm" data-bm5="${Math.max(0,x.pos-2)}">▶️</button></div>`).join('')}</div>`:'<div class="mu sm">Bấm 💬 Bình luận giây này — chữ sẽ bay trên phim đúng giây đó cho cả hai (kể cả khi xem lại).</div>'}`:''}
  <div class="lbl">⚙️ Tuỳ chọn</div>${tg('x5dark','🌑 Rạp tối: làm tối bảng rạp, viền phim phát sáng',X5('dark',false))}${tg('x5ap','⏸️ Tự tạm dừng khi người ấy rời rạp',X5('autoPause',true))}
  <div class="lbl">📖 Phim đã xem cùng · tổng ${tot>=60?Math.floor(tot/60)+' giờ ':''}${tot%60} phút xem cùng</div>${log.length?`<div class="md-res">${log.slice(0,30).map(([k,v])=>mdRowHtml({n:v.n,th:v.th,ch:`${new Date(v.t).toLocaleDateString('vi-VN')} · ${Math.round(v.min||0)} phút xem cùng · ${nm(S.me)} ${v.st&&v.st[S.me]?'★'.repeat(v.st[S.me]):'–'} · ${nm(partner())} ${v.st&&v.st[partner()]?'★'.repeat(v.st[partner()]):'–'}`},`<button class="btn sm" data-lg5="${esc(k)}">▶️</button>`)).join('')}</div>`:'<div class="mu sm">Chưa có phim nào — chiếu phim là tự ghi vào nhật ký.</div>'}</div>`}
function more5Bind(b){const pf=$('#p5f'),pt=$('#p5t');const d0=new Date(Date.now()+3600e3);d0.setMinutes(0,0,0);pt.value=new Date(d0-d0.getTimezoneOffset()*60000).toISOString().slice(0,16);
  pf.onsubmit=e=>{e.preventDefault();const at=new Date(pt.value).getTime();if(!at||at<Date.now()){toast('Chọn giờ trong tương lai nhé');return}const n=$('#p5n').value.trim();cin5Set({plan:{at,n,by:S.me,id:uid()}});
    try{sendText(`🗓️ Hẹn xem phim${n?` “${n}”`:''} lúc ${hm5(at)} ngày ${new Date(at).getDate()}/${new Date(at).getMonth()+1} nha 🍿`)}catch(x){}toast('🗓️ Đã hẹn — app sẽ nhắc cả hai trước 5 phút');c4Tab('more')};
  const px=$('#p5x');if(px)px.onclick=()=>{cin5Set({plan:null});c4Tab('more')};
  b.querySelectorAll('[data-st5]').forEach(x=>x.onclick=()=>{cin5Set({log:{[x.dataset.st5]:{st:{[S.me]:+x.dataset.v}}}});toast('⭐ Đã chấm '+x.dataset.v+' sao');c4Tab('more')});
  b.querySelectorAll('[data-bm5]').forEach(x=>x.onclick=()=>{c5Seek(+x.dataset.bm5);toast('▶️ Tới '+cinFmt(+x.dataset.bm5)+' cho cả hai')});
  b.querySelectorAll('[data-bmx]').forEach(x=>x.onclick=()=>{cin5Set({bm:(cin5().bm||[]).filter(y=>y&&y.k!==x.dataset.bmx)});c4Tab('more')});
  b.querySelectorAll('[data-lg5]').forEach(x=>x.onclick=()=>{const v=(cin5().log||{})[x.dataset.lg5];if(!v)return;const s=c4Parse(v.u);if(s)c4Start(s,{n:v.n,th:v.th})});
  const ch=(id,k)=>{const e=$('#'+id);if(e)e.onchange=()=>{X5s(k,e.checked);if(k==='dark'){const sh=document.querySelector('.sheet');if(sh)sh.classList.toggle('cin-dark',e.checked)}}};ch('x5dark','dark');ch('x5ap','autoPause')}
/* 23: nhắc lịch xem phim */
setInterval(()=>{const p=cin5().plan;if(!p||!p.at)return;const left=p.at-Date.now(),k='p5n_'+p.id;
  if(left<5*60e3&&left>0&&!ls.get(k+'a',false)){ls.set(k+'a',true);toast(`🗓️ 5 phút nữa tới giờ xem phim${p.n?` “${p.n}”`:''} 🍿`);try{notify('Sắp tới giờ xem phim 🍿',p.n||'Vào rạp cùng nhau nhé')}catch(e){}}
  if(left<=0&&left>-10*60e3&&!ls.get(k+'b',false)){ls.set(k+'b',true);try{sfx('fanfare')}catch(e){}try{notify('Tới giờ xem phim rồi 🍿',p.n||'')}catch(e){}if(!document.getElementById('scrim')){openSheet('🍿 Tới giờ xem phim!',`<div class="cin-empty">🎬<b>${esc(p.n||'Giờ hẹn xem phim')}</b><span class="mu sm">${esc(nm(p.by))} đã hẹn lúc ${hm5(p.at)}</span></div><button class="btn" id="p5go">🎬 Vào rạp ngay</button>`,()=>{$('#p5go').onclick=()=>{closeSheet();setTimeout(()=>{C4.tab='search';openCinema()},60)}})}else toast('🍿 Tới giờ xem phim rồi! Vào 🎬 Rạp nhé')}},5000);

/* ================= 🎵 Nhạc trong game ================= */
function mu5Vol(){return ls.get('muVol',85)}
/* 36: loa 3D — nhạc nhỏ dần khi đi xa nhà */
setInterval(()=>{try{if(typeof YT0==='undefined'||!YT0.p||!YT0.ready||F5.fading)return;if(!X5('spat',false)||S.tab!=='house'||!LV.me){if(F5.spat>=0){F5.spat=-1;YT0.p.setVolume(mu5Vol())}return}
  const me=LV.me,d=me.fl>0?0:Math.hypot(me.x,me.z),k=Math.max(.15,Math.min(1,1-(d-10)/70)),v=Math.round(mu5Vol()*k);if(Math.abs(v-F5.spat)>=3){F5.spat=v;YT0.p.setVolume(v)}}catch(e){}},500);
/* 37: nhạc theo khu vực */
setInterval(()=>{try{if(!X5('zone',false)||S.tab!=='house'||!LV.me||typeof ZONES==='undefined'||!window.YT0)return;const me=LV.me,Z=ZONES.filter(q=>Math.hypot(q.x-me.x,q.z-me.z)<q.r).sort((a,b)=>a.r-b.r)[0],zk=Z?Z.k:'';
  if(zk===F5.zone)return;F5.zone=zk;const q=(X5('zoneQ',{})||{})[zk];if(!q||Date.now()-F5.zoneT<20000)return;F5.zoneT=Date.now();ytFind(q).then(r=>{const v=r.filter(x=>x.t==='video');if(!v.length)return;muPlayVid(v[0].id,v.slice(0,15).map(x=>x.id));toast(`🎵 ${Z.e} ${Z.n}: ${q}`)}).catch(()=>{})}catch(e){}},2500);
/* 38 + 41: gợi ý theo giờ/thời tiết và đài trực tiếp trong thẻ Tìm bài */
const RADIO5=[['☕','Lofi','lofi hip hop radio live'],['🇻🇳','Chill Việt','nhạc chill việt live 24/7'],['🎹','Piano','piano thư giãn live 24/7'],['🎷','Jazz','jazz cafe live radio'],['🏮','Nhạc Hoa','nhạc hoa lời việt live'],['💜','K-pop','kpop live radio 24/7'],['🌙','Ngủ ngon','nhạc ngủ ngon live']];
function tod5(){const h=new Date().getHours(),rain=typeof W!=='undefined'&&/rain|storm|mưa/i.test(String(W.weather||''));const L=[];if(rain)L.push('Nhạc mưa buồn');
  L.push(h<5?'Nhạc ngủ ngon piano':h<10?'Nhạc buổi sáng tươi vui':h<14?'Nhạc chill buổi trưa':h<18?'Acoustic buổi chiều':h<22?'Nhạc tình yêu buổi tối':'Nhạc đêm khuya nhẹ nhàng');return L}
function radio5(q,n){toast('📻 Đang dò đài '+n+'…');ytFind(q).then(r=>{const v=r.filter(x=>x.t==='video'),x=v.find(y=>y.live)||v[0];if(!x){toast('Chưa dò được đài');return}muPlayVid(x.id,[x.id]);YT0.tab='now';setTimeout(()=>muRender(),500);toast('📻 '+(x.live?'Đang phát trực tiếp: ':'Đang phát: ')+x.n.slice(0,40))}).catch(()=>toast('Chưa dò được đài — thử lại'))}
/* 43–46, 49: thêm vào thẻ Đang phát / Tìm bài / Cài đặt của nhạc */
(function(){const _r=muRender;muRender=function(soft){const r=_r.apply(this,arguments);try{mu5Inject(soft)}catch(e){console.warn('mu5',e)}return r}})();
function mu5Inject(soft){const b=$('#muBody');if(!b)return;const T=YT0.tab;
  if(T==='search'&&!b.querySelector('.r5')){const f=b.querySelector('#muS');if(f){const d=document.createElement('div');d.className='r5';
      d.innerHTML=`<div class="lbl">🕐 Hợp lúc này</div><div class="g-chips">${tod5().map(x=>`<button class="chip" data-t5="${esc(x)}">${x}</button>`).join('')}</div><div class="lbl">📻 Đài trực tiếp 24/7</div><div class="g-chips">${RADIO5.map(([e,n,q],i)=>`<button class="chip" data-r5="${i}">${e} ${n}</button>`).join('')}</div>`;
      f.after(d);d.querySelectorAll('[data-t5]').forEach(x=>x.onclick=()=>{$('#muQ').value=x.dataset.t5;muSearch(x.dataset.t5)});d.querySelectorAll('[data-r5]').forEach(x=>x.onclick=()=>{const R=RADIO5[+x.dataset.r5];radio5(R[2],R[1])})}
    b.querySelectorAll('#muRes .md-r').forEach((row,i)=>{const it=(YT0.res||[])[i];if(!it||it.t!=='video'||row.querySelector('[data-mq5]'))return;const bt=document.createElement('button');bt.className='btn ghost sm';bt.dataset.mq5=it.id;bt.textContent='👫';bt.title='Thêm vào hàng chờ chung';
      bt.onclick=()=>{mu5Set({q:[...(mu5().q||[]),{k:uid(),id:it.id,n:it.n,by:S.me}].slice(-60)});toast('👫 Đã thêm vào hàng chờ chung')};const a=row.querySelector('.md-a');a&&a.appendChild(bt)})}
  if(T==='now'&&!b.querySelector('.m5')){const vid=YT0.vid,ttl=YT0.title||ytT(vid)||'',sod=mu5().sod,q=mu5().q||[],hist=(ls.get('muHist',[])||[]).filter(x=>x.id!==vid).slice(0,8);const d=document.createElement('div');d.className='m5 md-cfg';
    d.innerHTML=`${sod&&sod.d===todayKey()?`<div class="mu-inv"><img src="${ytThumb(sod.id)}" alt=""><div class="sp"><b>🎶 Bài hát của ngày</b><div class="sm">${esc(sod.n||'')} · ${esc(nm(sod.by))} chọn</div></div><button class="btn sm" data-m5="sodp">▶️</button></div>`:''}
      ${vid&&YT0.p?`<div class="g-chips"><a class="chip" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent('lời bài hát '+ttl)}">📝 Lời bài hát</a><button class="chip" data-m5="gift">🎁 Tặng bài này</button><button class="chip" data-m5="sod">🎶 Đặt làm bài của ngày</button><button class="chip" data-m5="q">👫 Thêm hàng chờ chung</button></div>`:''}
      <div class="lbl">👫 Hàng chờ chung của hai đứa (${q.length})</div>${q.length?`<div class="row" style="gap:6px"><button class="btn sm" data-m5="qp">▶️ Phát hàng chờ chung</button><button class="btn ghost sm" data-m5="qc">🗑️ Xoá hết</button></div><div class="pr-list">${q.slice(0,30).map((x,i)=>`<div class="pr-row mu-row"><img src="${ytThumb(x.id)}" alt="" loading="lazy"><div class="sp"><b class="sm">${esc(x.n||'Bài hát')}</b><div class="mu sm">${esc(nm(x.by))} thêm</div></div><button class="btn ghost sm" data-m5qp="${i}">▶️</button><button class="btn ghost sm" data-m5qx="${i}">✕</button></div>`).join('')}</div>`:'<div class="mu sm">Ở 🔎 Tìm bài bấm 👫 để thêm — cả hai cùng góp bài.</div>'}
      ${hist.length?`<div class="lbl">🕘 Vừa nghe</div><div class="mu-q">${hist.map(x=>`<button data-m5h="${x.id}"><img src="${ytThumb(x.id)}" alt="" loading="lazy"><span>${esc(x.n||'Bài hát')}</span></button>`).join('')}</div>`:''}`;
    b.appendChild(d);d.onclick=e=>{const x=e.target.closest('[data-m5],[data-m5qp],[data-m5qx],[data-m5h]');if(!x)return;const k=x.dataset.m5;
      if(k==='sodp')muPlayVid(sod.id,[sod.id]);else if(k==='gift')gift5();else if(k==='sod'){mu5Set({sod:{id:YT0.vid,n:YT0.title||'',by:S.me,d:todayKey(),t:Date.now()}});toast('🎶 Đã đặt làm bài hát của ngày');muRender()}
      else if(k==='q'){mu5Set({q:[...(mu5().q||[]),{k:uid(),id:YT0.vid,n:YT0.title||'',by:S.me}].slice(-60)});toast('👫 Đã thêm');muRender()}
      else if(k==='qp'){const L=mu5().q||[];if(L.length){muPlayVid(L[0].id,L.map(y=>y.id));setTimeout(()=>muRender(),400)}}else if(k==='qc'){mu5Set({q:[]});muRender()}
      else if(x.dataset.m5qp!=null){const L=mu5().q||[],i=+x.dataset.m5qp;muPlayVid(L[i].id,L.map(y=>y.id));setTimeout(()=>muRender(),400)}
      else if(x.dataset.m5qx!=null){const L=[...(mu5().q||[])];L.splice(+x.dataset.m5qx,1);mu5Set({q:L});muRender()}
      else if(x.dataset.m5h){const H=(ls.get('muHist',[])||[]).map(y=>y.id);muPlayVid(x.dataset.m5h,H);setTimeout(()=>muRender(),400)}}}
  if(T==='cfg'&&!b.querySelector('.c5m')){const d=document.createElement('div');d.className='c5m md-cfg';const tg=(id,l,on)=>`<label class="row sm md-tg"><input type="checkbox" id="${id}" ${on?'checked':''}><span>${l}</span></label>`;const al=X5('alarm',{on:false,hm:'06:30',q:'Nhạc buổi sáng tươi vui'});
    d.innerHTML=`<button class="btn" data-c5m="av">🎛️ Âm thanh & thiết bị (loa, tai nghe, micro, EQ…)</button><div class="lbl">✨ Nhạc trong game</div>
      ${tg('x5sp','🔊 Loa 3D: nhạc nhỏ dần khi đi xa biệt thự, to dần khi về nhà',X5('spat',false))}${tg('x5fi','🌅 Mở bài êm: mỗi bài to dần trong 3 giây',X5('fadeIn',false))}
      ${tg('x5nt','🎶 Nốt nhạc bay quanh nhân vật khi đang nghe nhạc',X5('notes',true))}${tg('x5sh','💬 Khoe bài đang nghe trên đầu nhân vật (người ấy thấy)',X5('show',false))}
      ${tg('x5zn','🗺️ Nhạc theo khu vực: đi tới đâu tự đổi nhạc hợp nơi đó',X5('zone',false))}<button class="btn ghost sm" data-c5m="zq">🗺️ Chọn nhạc cho từng khu vực</button>
      <div class="lbl">⏰ Báo thức bằng nhạc (khi app đang mở)</div><div class="row" style="gap:6px;flex-wrap:wrap"><input type="time" id="x5ah" value="${esc(al.hm)}" style="width:120px"><input id="x5aq" value="${esc(al.q)}" placeholder="Bài/kiểu nhạc muốn nghe" style="flex:1;min-width:140px"><button class="btn sm ${al.on?'':'ghost'}" data-c5m="al">${al.on?'⏰ Đang bật':'Bật báo thức'}</button></div>
      <div class="mu sm">🔒 Màn hình khoá / nút tai nghe: điều khiển phát, dừng, chuyển bài (trên máy hỗ trợ).</div>`;
    b.appendChild(d);d.onclick=e=>{const x=e.target.closest('[data-c5m]');if(!x)return;const k=x.dataset.c5m;if(k==='av'){closeSheet();setTimeout(openAV,60)}else if(k==='zq')zone5UI();
      else if(k==='al'){const on=!X5('alarm',{}).on;X5s('alarm',{on,hm:$('#x5ah').value||'06:30',q:$('#x5aq').value.trim()||'Nhạc buổi sáng tươi vui',last:''});toast(on?`⏰ Báo thức ${$('#x5ah').value} — để app mở nhé`:'Đã tắt báo thức');muRender()}};
    [['x5sp','spat'],['x5fi','fadeIn'],['x5nt','notes'],['x5sh','show'],['x5zn','zone']].forEach(([id,k])=>{const e=$('#'+id);if(e)e.onchange=()=>X5s(k,e.checked)})}}
function zone5UI(){if(typeof ZONES==='undefined')return;const Q=X5('zoneQ',{})||{},def={beach:'nhạc biển chill',farm:'nhạc đồng quê',house:'nhạc tình yêu nhẹ nhàng',garden:'acoustic chill',town:'nhạc trẻ sôi động',forest:'nhạc thiên nhiên thư giãn'};
  openSheet('🗺️ Nhạc theo khu vực',`<div class="mu sm">Gõ kiểu nhạc/tên bài cho từng nơi (để trống = giữ nhạc đang phát).</div><div class="md-cfg">${ZONES.map(z=>`<label class="row sm" style="gap:8px;flex-wrap:nowrap"><span style="width:130px;flex:none">${z.e} ${esc(z.n)}</span><input data-zq="${z.k}" value="${esc(Q[z.k]!=null?Q[z.k]:(def[z.k]||''))}" placeholder="vd: lofi chill"></label>`).join('')}</div><button class="btn" id="zq5">💾 Lưu & bật</button>`,
    b=>{$('#zq5').onclick=()=>{const o={};b.querySelectorAll('[data-zq]').forEach(i=>{if(i.value.trim())o[i.dataset.zq]=i.value.trim()});X5s('zoneQ',o);X5s('zone',true);F5.zone='';toast('🗺️ Đã bật nhạc theo khu vực');closeSheet()}})}
function gift5(){const vid=YT0.vid;if(!vid)return;const t=YT0.title||'bài hát';openSheet('🎁 Tặng bài hát',`<div class="mu-inv"><img src="${ytThumb(vid)}" alt=""><div class="sp"><b>${esc(t)}</b></div></div><input id="g5m" maxlength="120" placeholder="Lời nhắn kèm theo (vd: Bài này làm anh nhớ em 💗)"><button class="btn" id="g5s">🎁 Gửi tặng ${esc(nm(partner()))}</button>`,
  ()=>{$('#g5s').onclick=()=>{const m=$('#g5m').value.trim();sendText(`🎁 Tặng ${nm(partner())} bài “${t}”${m?' — '+m:''} https://youtu.be/${vid}`).then(()=>{toast('🎁 Đã gửi tặng');closeSheet()}).catch(()=>{})}})}
/* 39, 40, 45, 48, 50: theo dõi bài đang phát */
(function(){const _s=ytState;ytState=function(e){const r=_s.apply(this,arguments);try{if(e.data===1&&YT0.vid&&YT0.vid!==F5.lastVid){F5.lastVid=YT0.vid;const id=YT0.vid,n=YT0.title||ytT(id)||'';
  ls.set('muHist',[{id,n,t:Date.now()},...(ls.get('muHist',[])||[]).filter(x=>x.id!==id)].slice(0,50));
  if(X5('fadeIn',false)&&!F5.spatOn){F5.fading=true;const v=mu5Vol();let i=0;YT0.p.setVolume(0);clearInterval(F5.fadeT);F5.fadeT=setInterval(()=>{i++;try{YT0.p.setVolume(Math.round(v*i/12))}catch(x){}if(i>=12){clearInterval(F5.fadeT);F5.fading=false;F5.spat=-1}},250)}
  if(X5('show',false)&&LV.me&&n){LV.me.say='🎵 '+n.slice(0,40);LV.me.sayId=uid();try{bubble3D(LV.me,LV.me.say,5000);livePublish3D(true)}catch(x){}}ms5(n,id)}
  if(e.data===1||e.data===2)try{navigator.mediaSession&&(navigator.mediaSession.playbackState=e.data===1?'playing':'paused')}catch(x){}}catch(x){}return r}})();
setInterval(()=>{try{if(!X5('notes',true)||typeof YT0==='undefined'||YT0.st!==1||S.tab!=='house'||!LV.me||!W.ready||document.hidden)return;const me=LV.me;puff(me.x+(Math.random()-.5)*.8,(me.y||0)+2.1,me.z+(Math.random()-.5)*.8,Math.random()<.5?'🎵':'🎶',1,.32)}catch(e){}},1700);
function ms5(n,id){if(!('mediaSession' in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:n||'Nhạc',artist:'Nhà Của Đôi Ta',album:'🎵 Nhạc của hai đứa',artwork:[{src:`https://i.ytimg.com/vi/${id}/mqdefault.jpg`,sizes:'320x180',type:'image/jpeg'}]});
  const A=[['play',()=>YT0.p&&YT0.p.playVideo()],['pause',()=>YT0.p&&YT0.p.pauseVideo()],['nexttrack',()=>muNext()],['previoustrack',()=>muPrev()]];A.forEach(([k,f])=>{try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}})}catch(e){}}
/* 47: hẹn giờ tắt — nhỏ dần trong phút cuối */
(function(){if(typeof muSleep!=='function')return;const _m=muSleep;muSleep=function(min){_m.apply(this,arguments);clearTimeout(F5.sfT);clearInterval(F5.sfI);if(!min)return;F5.sfT=setTimeout(()=>{let i=0;const v=mu5Vol();F5.fading=true;F5.sfI=setInterval(()=>{i++;try{YT0.p&&YT0.p.setVolume(Math.round(v*(1-i/30)))}catch(e){}if(i>=30){clearInterval(F5.sfI);F5.fading=false;setTimeout(()=>{try{YT0.p&&YT0.p.setVolume(v)}catch(e){}},3000)}},1900)},Math.max(0,min*60000-60000))}})();
/* 42: báo thức bằng nhạc */
setInterval(()=>{const a=X5('alarm',{});if(!a||!a.on||!S.state)return;const d=new Date(),hm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),k=todayKey();if(hm!==a.hm||a.last===k)return;X5s('alarm',{...a,last:k});
  toast('⏰ Báo thức! Chào buổi sáng 🌞');try{notify('⏰ Báo thức','Dậy thôi nào 🌞')}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}
  ytFind(a.q||'nhạc buổi sáng').then(r=>{const v=r.filter(x=>x.t==='video');if(v.length)muPlayVid(v[0].id,v.slice(0,12).map(x=>x.id))}).catch(()=>{})},15000);
/* 44: báo khi người ấy đổi bài hát của ngày */
setInterval(()=>{const s=mu5().sod;if(!s||s.by===S.me||s.d!==todayKey()||ls.get('sod5',0)>=s.t)return;ls.set('sod5',s.t);toast(`🎶 ${nm(s.by)} chọn bài hát của ngày: ${(s.n||'').slice(0,40)} — mở 🎵 để nghe`)},6000);
