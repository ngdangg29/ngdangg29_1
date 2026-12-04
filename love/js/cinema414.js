/* ================= 4.14: 🎬 Rạp phim — tìm phim ngay trong rạp · nhiều nguồn phim · hàng chờ · cài đặt nâng cao =================
   - 🔎 Tìm phim/video YouTube ngay trong rạp (gợi ý từ khoá, lọc phim dài), ▶️ chiếu ngay hoặc ➕ thêm hàng chờ; nút mở app YouTube + 📋 dán link.
   - 🔗 Chiếu từ nhiều nguồn: YouTube, Vimeo, Dailymotion, Google Drive, Facebook, TikTok, Archive.org, file .mp4/.webm/.m3u8, hoặc trang web bất kỳ (nếu trang cho nhúng).
   - 🌐 Nguồn phim: danh sách trang/ứng dụng xem phim tự sửa được (thêm/xoá/khôi phục); trang không cho nhúng (Netflix, FPT Play, VieON…)
     thì mở ứng dụng riêng và dùng ⏱️ đếm ngược 3-2-1 để hai người cùng bấm Play / cùng tạm dừng.
   - 📜 Hàng chờ chung, tự chiếu video tiếp theo; 🔁 lặp lại.
   - ⚙️ Cài đặt: âm lượng (máy này), tốc độ phát (cả hai, vẫn đồng bộ), phụ đề, tự đồng bộ & độ lệch cho phép,
     bấm dừng/tua ngay trên trình phát là dừng/tua cho cả hai, tự dừng nhạc nền khi chiếu phim. */
const C4={tab:ls.get('cin4tab','search'),res:[],q:ls.get('cin4q',''),busy:false,err:'',long:false,yt:{cur:0,at:0,st:-1},lastSeek:0,cmdT:0,key0:'',rateA:null,volA:null,mPaused:false,endK:'',edit:false,go:false,diffOk:true};
function c4Cfg(){return (S.state&&S.state.cin414)||{}}
function c4Set(p){setState({cin414:p},{silent:true})}
function c4Src(d){d=d||cinDt();if(d.src&&d.src.t&&(d.src.u||d.src.id))return d.src;const y=ytId(d.vid);return y?{t:'yt',id:y,u:'https://youtu.be/'+y}:null}
function c4Rate(){return +cinDt().rate||1}
function c4Vol(){return ls.get('cinMute',false)?0:ls.get('cinVol',100)}
const C4T={yt:'YouTube',vimeo:'Vimeo',dm:'Dailymotion',gd:'Google Drive',fb:'Facebook',tt:'TikTok',ar:'Archive.org',file:'Tệp video',web:'Trang web'};
const C4E={yt:'▶️',vimeo:'🎞️',dm:'🐉',gd:'📁',fb:'📘',tt:'🎵',ar:'🏛️',file:'📼',web:'🌐'};
function c4Parse(raw){let u=String(raw||'').trim();if(!u)return null;const y=ytId(u);if(y)return {t:'yt',id:y,u:'https://youtu.be/'+y};
  if(!/^https?:\/\//i.test(u)){if(/^[\w-]+(\.[\w-]+)+(\/|$)/i.test(u))u='https://'+u;else return null}let m;
  if(m=/vimeo\.com\/(?:video\/|channels\/[\w-]+\/)?(\d{5,})/.exec(u))return {t:'vimeo',id:m[1],u};
  if(m=/(?:dailymotion\.com\/(?:embed\/)?video\/|dai\.ly\/)([a-z0-9]+)/i.exec(u))return {t:'dm',id:m[1],u};
  if(m=/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/.exec(u))return {t:'gd',id:m[1],u};
  if(m=/archive\.org\/(?:details|embed)\/([^/?#]+)/.exec(u))return {t:'ar',id:m[1],u};
  if(m=/tiktok\.com\/@[^/]+\/video\/(\d+)/.exec(u))return {t:'tt',id:m[1],u};
  if(/facebook\.com\/(?:.+\/videos?\/|watch\/?\?v=|reel\/)|fb\.watch\//.test(u))return {t:'fb',u};
  if(/\.(mp4|webm|m4v|mov|ogv|m3u8)(\?|#|$)/i.test(u))return {t:'file',u,hls:/\.m3u8/i.test(u)?1:0};
  return {t:'web',u}}
function c4Embed(s,pos,ap){pos=Math.floor(pos||0);ap=ap?1:0;switch(s.t){
  case 'vimeo':return `https://player.vimeo.com/video/${s.id}?autoplay=${ap}&playsinline=1&title=0&byline=0&portrait=0#t=${pos}s`;
  case 'dm':return `https://www.dailymotion.com/embed/video/${s.id}?autoplay=${ap}&start=${pos}&queue-enable=false&sharing-enable=false`;
  case 'gd':return `https://drive.google.com/file/d/${s.id}/preview`;
  case 'ar':return `https://archive.org/embed/${s.id}`;
  case 'tt':return `https://www.tiktok.com/embed/v2/${s.id}`;
  case 'fb':return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(s.u)}&show_text=false&autoplay=${ap?'true':'false'}`;
  default:return s.u}}
function c4YtSrc(id,pos,ap){const cc=ls.get('cinCC','off');let u=`https://www.youtube.com/embed/${id}?autoplay=${ap?1:0}&playsinline=1&rel=0&enablejsapi=1&start=${Math.floor(pos)}&hl=vi`;
  if(cc!=='off')u+=`&cc_load_policy=1&cc_lang_pref=${cc}`;if(/^https?:/.test(location.origin))u+='&origin='+encodeURIComponent(location.origin);return u}
/* ---------- giờ chiếu có tốc độ ---------- */
cinLive=function(){const d=cinDt();return d.kind==='cinema'&&!!c4Src(d)&&!!d.t0&&Date.now()-d.t0<8*3600e3};
cinPos=function(){const d=cinDt();if(d.ps!=null)return Math.max(0,Math.floor(d.ps));return Math.max(0,Math.floor((Date.now()-d.t0)/1000*(+d.rate||1)))};
function c4PosF(){const d=cinDt();if(d.ps!=null)return Math.max(0,+d.ps);return Math.max(0,(Date.now()-d.t0)/1000*(+d.rate||1))}
cinPlay=function(raw,meta){const s=raw&&typeof raw==='object'&&raw.t?raw:c4Parse(raw);
  if(!s){toast('Chưa nhận ra link — dán link YouTube, Vimeo, Dailymotion, Google Drive, Facebook, file .mp4/.m3u8 hoặc địa chỉ trang web');return false}
  const m=meta||{},src={t:s.t,id:s.id||'',u:s.u||'',n:m.n||(s.t==='yt'?ytT(s.id):'')||'',th:m.th||(s.t==='yt'?`https://i.ytimg.com/vi/${s.id}/mqdefault.jpg`:''),hls:s.hls?1:0};
  if(!src.n&&s.t!=='yt'){try{src.n=decodeURIComponent(new URL(src.u).pathname.split('/').filter(Boolean).pop()||new URL(src.u).hostname).slice(0,80)}catch(e){src.n=C4T[s.t]}}
  const rec=[src,...(c4Cfg().rec||[]).filter(x=>x&&x.u!==src.u)].slice(0,12);
  setState({dateRoom:{kind:'cinema',vid:s.t==='yt'?s.id:null,src,t0:Date.now(),by:S.me,pb:S.me,ps:null,rate:1,inv:cinDt().inv||null,cd:null},cin414:{rec},...(s.t==='yt'?{cinRec:[s.id,...(S.state.cinRec||[]).filter(x=>x!==s.id)].slice(0,8)}:{})},{silent:true});
  if(s.t==='yt'&&!src.n&&typeof ytFetchT==='function')ytFetchT(s.id).then(t=>{const d=cinDt();if(t&&d.src&&d.src.u===src.u&&!d.src.n)cinSet({src:{...d.src,n:t}})}).catch(()=>{});
  C4.go=false;C4.endK='';return true};
function c4Start(s,meta){if(!cinPlay(s,meta))return;const w=cinWho(partner());if(w.st!=='in')cinInvite();setTimeout(()=>{openCinema();C4.top=1;[0,120,400].forEach(t=>setTimeout(()=>{const sh=document.querySelector('.sheet');if(sh&&C4.top)sh.scrollTop=0},t));setTimeout(()=>{C4.top=0},500);if(ls.get('cinAutoFs',false)&&typeof cfEnter==='function')setTimeout(()=>{try{cfEnter()}catch(e){}},300)},60)}
/* lệnh gửi vào YouTube: ghi lại lúc mình ra lệnh (để phân biệt với người dùng tự bấm trên trình phát), âm lượng theo cài đặt */
(function(){const _y=cinYT;cinYT=function(f,a,raw){if(f==='pauseVideo'||f==='playVideo'||f==='seekTo')C4.cmdT=Date.now();if(f==='setVolume'&&!raw)a=[Math.round(((a&&a[0]!=null)?a[0]:100)*c4Vol()/100)];return _y(f,a)}})();
/* ---------- giao diện ---------- */
function c4PlayerHtml(s){if(!s)return `<div class="cin-empty">🍿<b>Rạp đang trống</b><span class="mu sm">Tìm phim ở 🔎 bên dưới, dán link ở 🔗, hoặc chọn trang ở 🌐 — rồi mời ${esc(nm(partner()))} vào xem cùng.</span></div>`;
  if(S.mode==='artifact')return `<div class="cin-art"><b>🎬 Đang chiếu</b><span class="mu sm">Bản chạy trong Claude không phát phim ngay trong trang — bấm nút để mở đúng đoạn đang chiếu.</span><a class="btn" ${s.t==='yt'?'id="cinOut"':''} target="_blank" rel="noopener" href="${esc(s.u)}">▶️ Mở ${esc(C4T[s.t])}</a></div>`;
  const fx='<div class="cin-fx" id="cinFx"></div>';
  if(s.t==='yt')return `<div class="vid cin-v"><iframe id="cinFrame" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Phim"></iframe>${fx}</div>`;
  if(s.t==='file')return `<div class="vid cin-v"><video id="cinVid" playsinline controls preload="auto"></video><button class="c4-go" id="c4Go" hidden>▶️ Chạm để xem</button>${fx}</div>`;
  return `<div class="vid cin-v${s.t==='tt'?' tall':''}"><iframe id="cinFrameX" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Phim"></iframe>${fx}</div>`}
function c4NowHtml(s){const d=cinDt();if(!s)return '';const q=(c4Cfg().q||[]).length;
  return `<div class="c4-now"><span class="e">${C4E[s.t]||'🎬'}</span><div class="sp"><b>${esc(s.n||C4T[s.t])}</b><small>${esc(C4T[s.t])}${(+d.rate||1)!==1?` · ⏩ ${d.rate}×`:''}${c4Cfg().loop?' · 🔁 lặp':''}${q?` · 📜 ${q} trong hàng chờ`:''}</small></div><a class="btn ghost sm" href="${esc(s.u)}" target="_blank" rel="noopener" aria-label="Mở trang gốc">↗️</a></div>
    ${s.t==='web'?`<div class="c4-hint">🌐 Trang trắng hoặc báo lỗi? Trang đó <b>không cho mở trong ứng dụng khác</b> → bấm ↗️ để mở riêng, rồi dùng <b>⏱️ Đếm ngược</b> ở tab 🌐 để cùng bấm Play.</div>`:''}
    ${['gd','fb','tt','ar','web'].includes(s.t)?`<div class="mu sm">Nguồn này không cho app điều khiển trình phát: tạm dừng/tua thì báo cho nhau bằng ⏸️ bên dưới (hiện thông báo trên máy người ấy).</div>`:''}`}
openCinema=function(){const live=cinLive(),d=cinDt(),s=live?c4Src(d):null,pt=partner();
  const tabs=[['search','🔎 Tìm phim'],['link','🔗 Dán link'],['sites','🌐 Nguồn phim'],['queue',`📜 Hàng chờ${(c4Cfg().q||[]).length?' ('+(c4Cfg().q||[]).length+')':''}`],['cfg','⚙️ Cài đặt']];
  const html=`<div class="cin-st" id="cinSt"></div>${c4PlayerHtml(s)}${c4NowHtml(s)}
    ${live?`<div class="row cin-ctl"><span class="mu sm" id="cinTime"></span><span class="sp"></span><button class="btn ghost sm" id="cinPause"></button><button class="btn ghost sm" id="cinSync" title="Đồng bộ đúng giây với người ấy">🔄 Đồng bộ</button><button class="btn ghost sm" id="cinStop">⏹️ Dừng</button></div>
      <div class="row cin-rx">${['😂','😍','😱','😭','👏','💗','🍿'].map(e=>`<button data-rx="${e}" aria-label="Thả ${e}">${e}</button>`).join('')}</div>`:''}
    <button class="btn mint" id="cinInv" style="width:100%"></button>
    <div class="g-chips c4-tabs">${tabs.map(([k,l])=>`<button class="chip ${C4.tab===k?'on':''}" data-c4t="${k}">${l}</button>`).join('')}</div><div id="c4Body" class="c4-body"></div>`;
  clearTimeout(CIN.leaveTm);CIN.leaveTm=null;C4.key0='';C4.rateA=null;C4.volA=null;C4.yt={cur:0,at:0,st:-1};
  openSheet('🎬 Rạp phim hẹn hò',html,b=>{CIN.open=true;CIN.key='';CIN.ps=undefined;CIN.seenRx=(cinDt().rx||{}).id||'';CIN.pt=cinWho(pt).st;
    const cur=(S.state.cin||{})[S.me]||{};if(!(cur.on&&Date.now()-(cur.hb||0)<45e3))cinBeat(true);
    const d0=cinDt();if(d0.inv&&d0.inv.to===S.me&&!(d0.invR&&d0.invR.t>d0.inv.t))cinSet({invR:{by:S.me,a:'ok',t:Date.now()}});
    const st=$('#cinStop');if(st)st.onclick=()=>{cinSet({t0:0,ps:null});sendNote('⏹️ Đã dừng chiếu phim');setTimeout(openCinema,60)};
    const sy=$('#cinSync');if(sy)sy.onclick=()=>{const p=c4PosF();CIN.key='';C4.key0='';C4.lastSeek=0;cinTick();toast('🔄 Đã đồng bộ cả hai về '+cinFmt(p))};
    const pa=$('#cinPause');if(pa)pa.onclick=()=>c4PauseAll();
    b.querySelectorAll('[data-rx]').forEach(x=>x.onclick=()=>{const rx={e:x.dataset.rx,by:S.me,id:uid(),t:Date.now()};cinSet({rx});cinFloat(rx.e,true)});
    $('#cinInv').onclick=cinInvite;b.querySelectorAll('[data-c4t]').forEach(x=>x.onclick=()=>c4Tab(x.dataset.c4t));
    const go=$('#c4Go');if(go)go.onclick=()=>{C4.go=true;go.hidden=true;const v=$('#cinVid');if(v)v.play().catch(()=>{})};
    c4Tab(C4.tab,true);cinTick()})};
function c4PauseAll(){const d=cinDt(),r=+d.rate||1;if(d.ps!=null){cinSet({t0:Date.now()-d.ps/r*1000,ps:null,pb:S.me});toast('▶️ Tiếp tục cho cả hai')}else{cinSet({ps:c4PosF(),pb:S.me});toast('⏸️ Đã tạm dừng cho cả hai')}cinTick()}
function c4Tab(k,first){C4.tab=k;ls.set('cin4tab',k);document.querySelectorAll('.sheet [data-c4t]').forEach(x=>x.classList.toggle('on',x.dataset.c4t===k));const b=$('#c4Body');if(!b)return;
  b.innerHTML=k==='search'?c4SearchHtml():k==='link'?c4LinkHtml():k==='sites'?c4SitesHtml():k==='queue'?c4QueueHtml():c4CfgHtml();
  (k==='search'?c4SearchBind:k==='link'?c4LinkBind:k==='sites'?c4SitesBind:k==='queue'?c4QueueBind:c4CfgBind)(b);
  if(!first)try{b.previousElementSibling.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
/* ---------- 🔎 tìm phim ---------- */
const C4Q=['Phim lẻ hay','Phim hoạt hình','Phim tình cảm Hàn Quốc','Phim hài Việt Nam','Trailer phim chiếu rạp','Phim ngắn cảm động','Phim tài liệu thiên nhiên','Live concert','Hài độc thoại','Phim kinh dị'];
function c4ResActs(i){return `<button class="btn sm" data-c4p="${i}">▶️ Chiếu</button><button class="btn ghost sm" data-c4a="${i}" aria-label="Thêm vào hàng chờ">➕</button>`}
function c4ResHtml(){if(C4.busy)return '<div class="mu sm md-wait">🔎 Đang tìm…</div>';if(C4.err)return `<div class="card flat sm">⚠️ Chưa tìm được (${esc(C4.err)}). Máy chủ tìm kiếm miễn phí đôi lúc bận — bấm 🔎 thử lại, hoặc <b>▶️ Tìm trên app YouTube</b> rồi 📋 dán link.</div>`;
  if(!C4.res.length)return C4.q?'<div class="mu sm">Không thấy kết quả — thử từ khoá khác.</div>':'<div class="mu sm">Gõ tên phim, ca sĩ, chương trình… hoặc chọn gợi ý ở trên.</div>';
  return C4.res.map((r,i)=>mdRowHtml(r,c4ResActs(i))).join('')}
function c4SearchHtml(){return `<form id="c4F" class="row" style="flex-wrap:nowrap;gap:6px"><input id="c4Q" list="c4DL" placeholder="Tìm phim, video trên YouTube…" value="${esc(C4.q)}" enterkeyhint="search" autocomplete="off"><button class="btn" type="submit" aria-label="Tìm">🔎</button></form><datalist id="c4DL"></datalist>
  <div class="g-chips">${C4Q.map(x=>`<button class="chip" data-c4s="${esc(x)}">${x}</button>`).join('')}</div>
  <div class="g-chips"><button class="chip ${C4.long?'on':''}" id="c4L">🎞️ Chỉ video dài (trên 20 phút)</button><a class="chip" id="c4YT" target="_blank" rel="noopener" href="${mdYtSearchUrl(C4.q||'phim')}">▶️ Tìm trên app YouTube</a><button class="chip" id="c4Pa">📋 Dán link đã sao chép</button></div>
  <div class="md-res" id="c4Res">${c4ResHtml()}</div>`}
async function c4Search(q){q=String(q||'').trim();if(!q)return;C4.q=q;ls.set('cin4q',q);C4.busy=true;C4.err='';C4.res=[];c4ResUpd();
  try{C4.res=await ytFind(q,{long:C4.long})}catch(e){C4.err=e.message||'lỗi'}C4.busy=false;c4ResUpd()}
function c4ResUpd(){const r=$('#c4Res');if(!r)return;r.innerHTML=c4ResHtml();c4ResBind(r)}
function c4Item(r){return {k:uid(),t:'yt',id:r.id,u:'https://youtu.be/'+r.id,n:r.n||'',th:r.th||'',by:S.me}}
function c4QAdd(it){const q=[...(c4Cfg().q||[]),it].slice(-50);c4Set({q});toast(`➕ Đã thêm vào hàng chờ (${q.length})`);const t=document.querySelector('.sheet [data-c4t=queue]');if(t)t.textContent=`📜 Hàng chờ (${q.length})`}
function c4ResBind(r){r.querySelectorAll('[data-c4p]').forEach(x=>x.onclick=()=>{const it=C4.res[+x.dataset.c4p];if(!it)return;if(it.t==='playlist'){toast('Rạp chiếu từng video — chọn video nhé');return}c4Start({t:'yt',id:it.id,u:'https://youtu.be/'+it.id},{n:it.n,th:it.th})});
  r.querySelectorAll('[data-c4a]').forEach(x=>x.onclick=()=>{const it=C4.res[+x.dataset.c4a];if(it)c4QAdd(c4Item(it))})}
function c4SearchBind(b){const f=$('#c4F'),q=$('#c4Q');f.onsubmit=e=>{e.preventDefault();q.blur();c4Search(q.value)};mdSuggestBind(q,$('#c4DL'));
  q.addEventListener('input',()=>{const a=$('#c4YT');if(a)a.href=mdYtSearchUrl(q.value||'phim')});q.addEventListener('change',()=>{if(q.value.trim()&&q.value.trim()!==C4.q&&document.activeElement!==q)c4Search(q.value)});
  b.querySelectorAll('[data-c4s]').forEach(x=>x.onclick=()=>{q.value=x.dataset.c4s;c4Search(x.dataset.c4s)});
  $('#c4L').onclick=()=>{C4.long=!C4.long;$('#c4L').classList.toggle('on',C4.long);if(C4.q)c4Search(C4.q)};
  $('#c4Pa').onclick=async()=>{const t=await mdClip(null);if(!t){toast('Trên YouTube: Chia sẻ → Sao chép đường liên kết, rồi quay lại bấm 📋');return}c4Start(t)};
  c4ResBind($('#c4Res'))}
/* ---------- 🔗 dán link & đã chiếu ---------- */
function c4LinkHtml(){const rec=(c4Cfg().rec||[]).filter(Boolean),old=(S.state.cinRec||[]).filter(id=>!rec.some(r=>r.t==='yt'&&r.id===id)).map(id=>({t:'yt',id,u:'https://youtu.be/'+id,n:ytT(id),th:`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}));const L=[...rec,...old].slice(0,12);C4.rec=L;
  return `<form id="fCin" class="row" style="flex-wrap:nowrap;gap:6px"><input id="cinU" placeholder="Dán link phim / video / trang web…" enterkeyhint="go" autocomplete="off" inputmode="url"><button class="btn ghost" type="button" id="c4Pa2" aria-label="Dán">📋</button><button class="btn" type="submit">🎬 Chiếu</button></form>
  <div class="row" style="gap:6px"><button class="btn ghost sm" id="c4QL" style="flex:1">➕ Thêm link vào hàng chờ</button></div>
  <details class="sm mu-help"><summary>Dán được link gì?</summary><ul><li>▶️ <b>YouTube</b> (video, shorts, live) — điều khiển & đồng bộ đầy đủ.</li><li>📼 <b>Tệp video</b> .mp4 / .webm / .m3u8 — điều khiển & đồng bộ đầy đủ.</li><li>🎞️ Vimeo, 🐉 Dailymotion — đồng bộ khi bắt đầu, tạm dừng.</li><li>📁 Google Drive (tệp chia sẻ “Bất kỳ ai có đường liên kết”), 📘 Facebook, 🎵 TikTok, 🏛️ Archive.org (kho phim cũ miễn phí).</li><li>🌐 Trang web khác: mở thử ngay trong rạp; nếu trang chặn thì mở riêng và dùng ⏱️ đếm ngược.</li></ul></details>
  ${L.length?`<div class="lbl">🕘 Đã chiếu gần đây</div><div class="cin-rec c4-rec">${L.map((r,i)=>`<button data-c4r="${i}" aria-label="Chiếu lại">${r.th?`<img src="${esc(r.th)}" alt="" loading="lazy" onerror="this.style.display='none'">`:`<b>${C4E[r.t]||'🎬'}</b>`}<span>${esc((r.n||C4T[r.t]||'').slice(0,40))}</span></button>`).join('')}</div>`:''}`}
function c4LinkBind(b){$('#fCin').onsubmit=e=>{e.preventDefault();const v=$('#cinU').value.trim();if(v)c4Start(v)};
  $('#c4Pa2').onclick=async()=>{const t=await mdClip($('#cinU'));if(!t){toast('Sao chép link trước rồi bấm 📋');$('#cinU').focus();return}c4Start(t)};
  $('#c4QL').onclick=()=>{const v=$('#cinU').value.trim(),s=c4Parse(v);if(!s){toast('Dán link vào ô trước');return}c4QAdd({k:uid(),...s,n:s.t==='yt'?ytT(s.id):'',th:s.t==='yt'?`https://i.ytimg.com/vi/${s.id}/mqdefault.jpg`:'',by:S.me});$('#cinU').value=''};
  b.querySelectorAll('[data-c4r]').forEach(x=>x.onclick=()=>{const r=C4.rec[+x.dataset.c4r];if(r)c4Start(r,{n:r.n,th:r.th})})}
/* ---------- 🌐 nguồn phim & xem chung bằng đếm ngược ---------- */
const C4_SITES=[{e:'▶️',n:'YouTube',u:'https://m.youtube.com',m:'open'},{e:'🅽',n:'Netflix',u:'https://www.netflix.com',m:'open'},{e:'📺',n:'FPT Play',u:'https://fptplay.vn',m:'open'},{e:'🟢',n:'VieON',u:'https://vieon.vn',m:'open'},
  {e:'🌌',n:'Galaxy Play',u:'https://galaxyplay.vn',m:'open'},{e:'📡',n:'TV360',u:'https://tv360.vn',m:'open'},{e:'🍎',n:'Apple TV',u:'https://tv.apple.com',m:'open'},{e:'📦',n:'Prime Video',u:'https://www.primevideo.com',m:'open'},
  {e:'🎞️',n:'Vimeo',u:'https://vimeo.com/watch',m:'open'},{e:'🏛️',n:'Phim cổ điển miễn phí',u:'https://archive.org/details/feature_films',m:'open'}];
function c4Sites(){const L=c4Cfg().sites;return Array.isArray(L)?L:C4_SITES}
function c4SitesHtml(){const L=c4Sites(),ed=C4.edit,d=cinDt();
  return `<div class="c4-wp"><b>🍿 Xem chung trên ứng dụng khác</b><span class="mu sm">Netflix, FPT Play, VieON… không cho mở trong ứng dụng khác. Hai người cùng mở đúng phim trên máy mình (cùng tua tới một chỗ), rồi bấm đếm ngược để cùng bấm Play đúng lúc.</span>
    <div class="row" style="gap:6px"><button class="btn" id="c4Cd" style="flex:1">⏱️ Đếm ngược 3-2-1 · Play</button><button class="btn ghost" id="c4CdP" style="flex:1">⏸️ Cùng tạm dừng</button></div></div>
  <div class="row"><div class="lbl" style="flex:1">🌐 Trang & ứng dụng xem phim</div><button class="btn ghost sm" id="c4E">${ed?'✅ Xong':'✏️ Sửa danh sách'}</button></div>
  <div class="md-sites">${L.map((s,i)=>`<a class="md-site" ${ed?'':`href="${esc(s.u)}" target="_blank" rel="noopener"`} data-c4si="${i}"><b>${esc(s.e||'🌐')}</b><span>${esc(s.n)}</span>${s.m==='embed'?'<small>mở trong rạp</small>':''}${ed?`<i data-c4sx="${i}" aria-label="Xoá">✕</i>`:''}</a>`).join('')}</div>
  ${ed?`<form id="c4SF" class="dv-form"><div class="row" style="gap:6px;flex-wrap:nowrap"><input id="c4SE" placeholder="🎬" maxlength="4" style="width:56px;flex:none;text-align:center"><input id="c4SN" placeholder="Tên trang" maxlength="30"></div><input id="c4SU" placeholder="Địa chỉ (https://…)" inputmode="url">
    <label class="row sm md-tg"><input type="checkbox" id="c4SM"><span>Mở ngay trong rạp (chỉ chọn khi trang cho phép nhúng; nếu không sẽ mở riêng)</span></label>
    <div class="row" style="gap:6px"><button class="btn" type="submit" style="flex:1">➕ Thêm trang</button><button class="btn ghost" type="button" id="c4SR">↺ Mặc định</button></div></form>`:'<div class="mu sm">Bấm ✏️ để thêm trang xem phim hay dùng, xoá trang không cần.</div>'}`}
function c4SitesBind(b){$('#c4Cd').onclick=()=>c4Count('go');$('#c4CdP').onclick=()=>c4Count('pause');$('#c4E').onclick=()=>{C4.edit=!C4.edit;c4Tab('sites')};
  b.querySelectorAll('[data-c4si]').forEach(x=>x.addEventListener('click',e=>{if(C4.edit){e.preventDefault();return}const s=c4Sites()[+x.dataset.c4si];if(s&&s.m==='embed'){e.preventDefault();c4Start({t:'web',u:s.u},{n:s.n})}}));
  b.querySelectorAll('[data-c4sx]').forEach(x=>x.onclick=e=>{e.preventDefault();e.stopPropagation();const L=[...c4Sites()];L.splice(+x.dataset.c4sx,1);c4Set({sites:L});c4Tab('sites')});
  const f=$('#c4SF');if(f){f.onsubmit=e=>{e.preventDefault();let u=$('#c4SU').value.trim(),n=$('#c4SN').value.trim();if(!u){toast('Nhập địa chỉ trang');return}if(!/^https?:\/\//.test(u))u='https://'+u;
      if(!n)try{n=new URL(u).hostname.replace(/^www\./,'')}catch(x){n=u}c4Set({sites:[...c4Sites(),{e:$('#c4SE').value.trim()||'🎬',n,u,m:$('#c4SM').checked?'embed':'open'}]});toast('➕ Đã thêm '+n);c4Tab('sites')};
    $('#c4SR').onclick=()=>{c4Set({sites:C4_SITES});c4Tab('sites')}}}
function c4Count(k){cinSet({cd:{id:uid(),at:Date.now()+3600,by:S.me,k}});toast(k==='go'?'⏱️ Đếm ngược — chuẩn bị bấm Play!':'⏱️ Đếm ngược — chuẩn bị bấm dừng!');try{sfx('tap')}catch(e){}}
setInterval(()=>{if(!S.state)return;const c=cinDt().cd;let o=document.getElementById('c4cd');if(!c||!c.at||Date.now()>c.at+1800||Date.now()<c.at-5000){if(o)o.remove();return}
  if(!o){o=document.createElement('div');o.id='c4cd';o.className='c4cd';(document.fullscreenElement||document.body).appendChild(o);if(c.by!==S.me)try{notify('⏱️ Xem chung',`${nm(c.by)} bắt đầu đếm ngược`)}catch(e){}}
  const left=Math.ceil((c.at-Date.now())/1000),txt=left>0?String(left):(c.k==='go'?'▶️ BẤM PLAY!':'⏸️ BẤM DỪNG!');
  if(o.dataset.t!==txt){o.dataset.t=txt;o.innerHTML=`<div><small>${esc(nm(c.by))} ${c.k==='go'?'đếm ngược cùng xem':'đếm ngược cùng dừng'}</small><b class="${left>0?'n':'go'}">${txt}</b></div>`;try{left>0?sfx('tap'):sfx('fanfare')}catch(e){}try{navigator.vibrate&&navigator.vibrate(left>0?40:[80,40,80])}catch(e){}}},120);
/* ---------- 📜 hàng chờ ---------- */
function c4QueueHtml(){const q=c4Cfg().q||[],cf=c4Cfg();
  return `<div class="g-chips"><button class="chip ${cf.auto!==false?'on':''}" id="c4Au">▶️ Tự chiếu video tiếp theo</button><button class="chip ${cf.loop?'on':''}" id="c4Lp">🔁 Lặp lại video đang chiếu</button>${q.length?'<button class="chip" id="c4Nx">⏭️ Chiếu tiếp ngay</button><button class="chip" id="c4Cl">🗑️ Xoá hết</button>':''}</div>
  ${q.length?`<div class="md-res">${q.map((it,i)=>`<div class="md-r"><div class="md-th">${it.th?`<img src="${esc(it.th)}" alt="" loading="lazy">`:`<b class="e">${C4E[it.t]||'🎬'}</b>`}<i>${i+1}</i></div><div class="sp"><b>${esc(it.n||C4T[it.t]||'Video')}</b><small>${esc(C4T[it.t]||'')} · ${esc(nm(it.by))} thêm</small></div>
    <div class="md-a"><button class="btn sm" data-c4qp="${i}" aria-label="Chiếu ngay">▶️</button>${i?`<button class="btn ghost sm" data-c4qu="${i}" aria-label="Lên đầu">⬆️</button>`:''}<button class="btn ghost sm" data-c4qx="${i}" aria-label="Bỏ">✕</button></div></div>`).join('')}</div>`
    :'<div class="cin-empty" style="font-size:26px">📜<b>Hàng chờ trống</b><span class="mu sm">Ở 🔎 Tìm phim bấm ➕ để xếp phim xem tiếp — cả hai cùng thêm được.</span></div>'}`}
function c4QueueBind(b){const q=()=>[...(c4Cfg().q||[])],re=()=>c4Tab('queue');
  $('#c4Au').onclick=()=>{c4Set({auto:c4Cfg().auto===false});re()};$('#c4Lp').onclick=()=>{c4Set({loop:!c4Cfg().loop});re()};
  const nx=$('#c4Nx');if(nx)nx.onclick=()=>c4Next(true);const cl=$('#c4Cl');if(cl)cl.onclick=()=>{if(cl.dataset.c!=='1'){cl.dataset.c='1';cl.textContent='Chắc chưa? Chạm lần nữa';return}c4Set({q:[]});re()};
  b.querySelectorAll('[data-c4qp]').forEach(x=>x.onclick=()=>{const L=q(),it=L.splice(+x.dataset.c4qp,1)[0];c4Set({q:L});if(it)c4Start(it,{n:it.n,th:it.th})});
  b.querySelectorAll('[data-c4qu]').forEach(x=>x.onclick=()=>{const L=q(),it=L.splice(+x.dataset.c4qu,1)[0];L.unshift(it);c4Set({q:L});re()});
  b.querySelectorAll('[data-c4qx]').forEach(x=>x.onclick=()=>{const L=q();L.splice(+x.dataset.c4qx,1);c4Set({q:L});re()})}
function c4Next(manual){const L=[...(c4Cfg().q||[])],it=L.shift();if(!it){if(manual)toast('Hàng chờ trống');return false}c4Set({q:L});if(cinPlay(it,{n:it.n,th:it.th})){toast('⏭️ Chiếu tiếp: '+(it.n||C4T[it.t]));if(CIN.open)setTimeout(openCinema,60)}return true}
function c4Ended(){const d=cinDt(),s=c4Src(d);if(!s||d.ps!=null)return;const k=s.u+'|'+d.t0;if(C4.endK===k)return;C4.endK=k;const cf=c4Cfg();
  if(cf.loop){cinSet({t0:Date.now(),ps:null});CIN.key='';C4.key0='';return}
  if(cf.auto===false||!(cf.q||[]).length){toast('🎬 Hết phim rồi! Tìm phim tiếp ở 🔎 nhé');return}
  /* người bấm chiếu chuyển bài; nếu người ấy không chuyển trong 6 giây thì máy này chuyển */
  const go=()=>{const d2=cinDt();if(d2.t0===d.t0&&c4Src(d2)&&c4Src(d2).u===s.u)c4Next()};if(d.by===S.me)go();else setTimeout(go,6000)}
/* ---------- ⚙️ cài đặt ---------- */
function c4CfgHtml(){const d=cinDt(),r=+d.rate||1,cc=ls.get('cinCC','off'),tol=ls.get('cinTol',2),tg=(id,l,on)=>`<label class="row sm md-tg"><input type="checkbox" id="${id}" ${on?'checked':''}><span>${l}</span></label>`;
  return `<div class="md-cfg">
  <div class="lbl">🔊 Âm lượng phim (máy này)</div><div class="row sm" style="gap:8px"><button class="btn ghost sm" id="c4Mu">${ls.get('cinMute',false)?'🔇':'🔈'}</button><input type="range" id="c4V" min="0" max="100" value="${ls.get('cinVol',100)}" style="flex:1"><span id="c4Vt" style="width:36px;text-align:right">${ls.get('cinVol',100)}%</span></div>
  <div class="mu sm">iPhone/iPad: âm lượng chỉnh bằng nút bên hông máy (Apple không cho trang web tự chỉnh); nút 🔇 vẫn dùng được.</div>
  <div class="lbl">⏩ Tốc độ phát (cả hai, vẫn đồng bộ)</div><div class="g-chips">${[.5,.75,1,1.25,1.5,2].map(v=>`<button class="chip ${r===v?'on':''}" data-c4rt="${v}">${v===1?'Bình thường':v+'×'}</button>`).join('')}</div>
  <div class="lbl">💬 Phụ đề YouTube (máy này)</div><div class="g-chips">${[['off','Tắt'],['vi','Tiếng Việt'],['en','Tiếng Anh'],['ko','Tiếng Hàn'],['zh-Hans','Tiếng Trung']].map(([k,l])=>`<button class="chip ${cc===k?'on':''}" data-c4cc="${k}">${l}</button>`).join('')}</div>
  <div class="mu sm">Chỉ hiện khi video có phụ đề ngôn ngữ đó (hoặc phụ đề tự dịch của YouTube).</div>
  <div class="lbl">🔄 Đồng bộ</div>
  ${tg('c4AS','Tự đồng bộ: lệch quá mức cho phép là tự tua về đúng giây của cả hai',ls.get('cinAS',true))}
  <div class="g-chips"><span class="mu sm" style="align-self:center">Độ lệch cho phép:</span>${[1,2,4,8].map(v=>`<button class="chip ${tol===v?'on':''}" data-c4tl="${v}">${v} giây</button>`).join('')}</div>
  ${tg('c4Mir','Bấm dừng/phát/tua ngay trên trình phát là dừng/phát/tua cho cả hai',ls.get('cinMirror',true))}
  <div class="lbl">🎬 Khác</div>
  ${tg('c4Fs','⛶ Tự vào toàn màn hình khi bấm chiếu',ls.get('cinAutoFs',false))}
  ${tg('c4Md','🎵 Tạm dừng nhạc nền khi đang chiếu phim',ls.get('muDuckCin',true))}
  ${tg('c4Au2','▶️ Hết phim tự chiếu video tiếp theo trong hàng chờ (cả hai)',c4Cfg().auto!==false)}
  ${tg('c4Lp2','🔁 Lặp lại video đang chiếu (cả hai)',!!c4Cfg().loop)}
  <div class="lbl">🔎 Tìm kiếm</div><div class="mu sm">Tìm qua máy chủ mở miễn phí (không cần đăng nhập) hoặc khoá API YouTube nếu đã gắn — chỉnh ở 🎵 Nhạc → ⚙️ Cài đặt.</div><button class="btn ghost sm" id="c4Key">🔑 Máy chủ tìm kiếm & khoá API</button></div>`}
function c4CfgBind(b){const v=$('#c4V');v.oninput=()=>{ls.set('cinVol',+v.value);$('#c4Vt').textContent=v.value+'%';c4ApplyVol(true)};
  $('#c4Mu').onclick=()=>{ls.set('cinMute',!ls.get('cinMute',false));$('#c4Mu').textContent=ls.get('cinMute',false)?'🔇':'🔈';c4ApplyVol(true)};
  b.querySelectorAll('[data-c4rt]').forEach(x=>x.onclick=()=>{const nr=+x.dataset.c4rt,d=cinDt(),or=+d.rate||1;if(nr===or)return;if(d.ps!=null||!d.t0)cinSet({rate:nr});else{const p=c4PosF();cinSet({rate:nr,t0:Date.now()-p/nr*1000})}
    toast(`⏩ Tốc độ ${nr}× cho cả hai`);c4Tab('cfg')});
  b.querySelectorAll('[data-c4cc]').forEach(x=>x.onclick=()=>{ls.set('cinCC',x.dataset.c4cc);CIN.key='';cinTick();c4Tab('cfg');toast(x.dataset.c4cc==='off'?'Đã tắt phụ đề':'💬 Đã bật phụ đề (tải lại phim)')});
  b.querySelectorAll('[data-c4tl]').forEach(x=>x.onclick=()=>{ls.set('cinTol',+x.dataset.c4tl);c4Tab('cfg')});
  const ch=(id,f)=>{const e=$('#'+id);if(e)e.onchange=()=>f(e.checked)};
  ch('c4AS',on=>ls.set('cinAS',on));ch('c4Mir',on=>ls.set('cinMirror',on));ch('c4Fs',on=>ls.set('cinAutoFs',on));ch('c4Md',on=>ls.set('muDuckCin',on));ch('c4Au2',on=>c4Set({auto:on}));ch('c4Lp2',on=>c4Set({loop:on}));
  $('#c4Key').onclick=()=>{closeSheet();setTimeout(()=>{YT0.tab='cfg';openYT()},80)}}
function c4ApplyVol(force){const v=c4Vol(),duck=typeof CL!=='undefined'&&CL.st==='on'?.35:1;if(!force&&C4.volA===v*duck)return;C4.volA=v*duck;
  cinYT('setVolume',[Math.round(v*duck)],true);if(v===0)cinYT('mute',[],true);else cinYT('unMute',[],true);const vid=$('#cinVid');if(vid){vid.muted=v===0;try{vid.volume=Math.min(1,v*duck/100)}catch(e){}}}
/* ---------- YouTube: nghe trạng thái trình phát để tự đồng bộ & phản chiếu thao tác ---------- */
function c4Listen(){const f=$('#cinFrame');if(!f||!f.contentWindow)return;try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:'c4',channel:'widget'}),'*')}catch(e){}}
addEventListener('message',e=>{const f=document.getElementById('cinFrame');if(!f||e.source!==f.contentWindow)return;let m;try{m=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}if(!m||!m.event)return;
  if(m.event==='onReady'||m.event==='initialDelivery'){C4.rateA=null;C4.volA=null}
  const info=m.info;if(m.event==='infoDelivery'&&info){if(info.currentTime!=null){C4.yt.cur=+info.currentTime;C4.yt.at=Date.now()}if(info.playerState!=null)c4YtState(+info.playerState)}
  if(m.event==='onStateChange'&&info!=null)c4YtState(+(typeof info==='object'?info.playerState:info))});
function c4YtState(st){const prev=C4.yt.st;if(st===prev)return;C4.yt.st=st;const d=cinDt();if(!cinLive())return;
  if(st===0){c4Ended();return}if(st===1)C4.go=true;
  if(!ls.get('cinMirror',true)||Date.now()-C4.cmdT<2500||Date.now()-(C4.loadT||0)<4000)return;
  const cur=C4.yt.cur+(C4.yt.at?(Date.now()-C4.yt.at)/1000*(+d.rate||1):0);
  if(st===2&&d.ps==null){C4.cmdT=Date.now();cinSet({ps:cur,pb:S.me});CIN.ps=cur;toast('⏸️ Đã tạm dừng cho cả hai')}
  else if(st===1&&d.ps!=null&&prev===2){C4.cmdT=Date.now();const r=+d.rate||1;cinSet({t0:Date.now()-cur/r*1000,ps:null,pb:S.me});CIN.ps=null;CIN.key=c4Src()?c4Src().id+'|'+cinDt().t0:'';toast('▶️ Tiếp tục cho cả hai')}}
/* ---------- nhịp: nạp & điều khiển trình phát theo nguồn ---------- */
(function(){const _t=cinTick;cinTick=function(){if(!CIN.open)return _t.apply(this,arguments);const d=cinDt(),live=cinLive(),s=live?c4Src(d):null,now=Date.now();
  /* YouTube: tự nạp với phụ đề/origin, rồi để phần cũ điều khiển */
  const f=document.getElementById('cinFrame');if(f&&s&&s.t==='yt'&&!CIN.key){const pos=cinPos();CIN.key=s.id+'|'+d.t0;CIN.ps=d.ps;C4.loadT=now;C4.yt={cur:pos,at:now,st:-1};C4.rateA=null;C4.volA=null;
    f.onload=()=>{c4Listen();setTimeout(c4Listen,800);setTimeout(c4Listen,2500)};f.src=c4YtSrc(s.id,pos,d.ps==null)}
  const r=_t.apply(this,arguments);if(!s)return r;const rate=+d.rate||1,tol=ls.get('cinTol',2);
  if(s.t==='yt'&&f){if(C4.rateA!==rate){C4.rateA=rate;cinYT('setPlaybackRate',[rate],true)}c4ApplyVol();
    if(now-C4.yt.at>4000&&now-(C4.lisT||0)>4000){C4.lisT=now;c4Listen()}
    if(ls.get('cinAS',true)&&d.ps==null&&C4.yt.st===1&&now-C4.yt.at<2500&&now-C4.lastSeek>6000&&now-(C4.loadT||0)>3000){const cur=C4.yt.cur+(now-C4.yt.at)/1000*rate,exp=c4PosF();
      if(Math.abs(cur-exp)>tol){C4.lastSeek=now;cinYT('seekTo',[exp,true])}}}
  else if(s.t==='file')c4TickFile(d,s);else if(S.mode!=='artifact')c4TickFrame(d,s);
  c4Music(d);const t=document.getElementById('cinTime');if(t&&rate!==1)t.textContent+=` · ${rate}×`;return r}})();
function c4TickFile(d,s){const v=document.getElementById('cinVid');if(!v)return;const now=Date.now(),key=s.u+'|'+d.t0,rate=+d.rate||1,tol=ls.get('cinTol',2);
  if(C4.key0!==key){C4.key0=key;C4.loadT=now;c4LoadFile(v,s);return}c4ApplyVol();if(v.playbackRate!==rate)v.playbackRate=rate;if(v.readyState<1)return;const pos=c4PosF();
  if(d.ps!=null){if(!v.paused){C4.cmdT=now;v.pause()}if(Math.abs(v.currentTime-d.ps)>1){C4.cmdT=now;v.currentTime=d.ps}}
  else{if(v.ended)return;if(ls.get('cinAS',true)&&Math.abs(v.currentTime-pos)>tol&&now-C4.lastSeek>4000){C4.cmdT=now;C4.lastSeek=now;v.currentTime=Math.min(pos,(v.duration||pos+1)-.5)}
    if(v.paused){C4.cmdT=now;v.play().then(()=>{C4.go=true;const g=$('#c4Go');if(g)g.hidden=true}).catch(()=>{const g=$('#c4Go');if(g&&!C4.go)g.hidden=false})}}}
function c4LoadFile(v,s){const go=()=>{v.src=s.u};
  if(!v._c4){v._c4=1;v.addEventListener('ended',c4Ended);v.addEventListener('loadedmetadata',()=>{C4.cmdT=Date.now();try{v.currentTime=c4PosF()}catch(e){}});
    v.addEventListener('error',()=>{if(v.src)toast('⚠️ Không phát được tệp này — link cần là tệp video trực tiếp và cho phép xem công khai')});
    const mir=k=>()=>{if(!ls.get('cinMirror',true)||Date.now()-C4.cmdT<1500||!cinLive())return;const d=cinDt(),r=+d.rate||1;C4.cmdT=Date.now();
      if(k==='pause'&&d.ps==null&&!v.ended){cinSet({ps:v.currentTime,pb:S.me});toast('⏸️ Đã tạm dừng cho cả hai')}
      else if(k==='play'&&d.ps!=null){cinSet({t0:Date.now()-v.currentTime/r*1000,ps:null,pb:S.me});toast('▶️ Tiếp tục cho cả hai')}
      else if(k==='seeked'&&d.ps==null&&Math.abs(v.currentTime-c4PosF())>2){cinSet({t0:Date.now()-v.currentTime/r*1000,pb:S.me});toast('⏩ Đã tua cho cả hai tới '+cinFmt(v.currentTime))}
      else if(k==='seeked'&&d.ps!=null)cinSet({ps:v.currentTime,pb:S.me})};
    ['pause','play','seeked'].forEach(k=>v.addEventListener(k,mir(k)))}
  if(s.hls&&!v.canPlayType('application/vnd.apple.mpegurl')){const run=()=>{try{if(C4.hls)C4.hls.destroy();C4.hls=new Hls();C4.hls.loadSource(s.u);C4.hls.attachMedia(v)}catch(e){toast('⚠️ Không phát được luồng .m3u8')}};
    if(window.Hls)run();else{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';sc.onload=run;sc.onerror=()=>toast('Không tải được trình phát .m3u8');document.head.appendChild(sc)}}else go()}
function c4TickFrame(d,s){const f=document.getElementById('cinFrameX');if(!f)return;const key=s.u+'|'+d.t0,ps=d.ps!=null;
  if(C4.key0!==key){C4.key0=key;C4.psX=ps;f.src=c4Embed(s,c4PosF(),!ps);return}
  if(ps!==C4.psX){C4.psX=ps;const by=d.pb&&d.pb!==S.me;
    if(s.t==='vimeo'){const w=f.contentWindow,post=o=>{try{w.postMessage(JSON.stringify(o),'https://player.vimeo.com')}catch(e){}};if(ps){post({method:'pause'});post({method:'setCurrentTime',value:d.ps})}else{post({method:'setCurrentTime',value:c4PosF()});post({method:'play'})}}
    else if(s.t==='dm')f.src=c4Embed(s,c4PosF(),!ps);
    if(by)toast(ps?`⏸️ ${nm(d.pb)} tạm dừng — bấm dừng trên phim nhé`:`▶️ ${nm(d.pb)} cho phim chạy tiếp`)}}
/* tạm dừng nhạc nền khi đang chiếu phim, phát lại khi dừng phim / rời rạp */
function c4Music(d){try{if(typeof YT0==='undefined'||!YT0.p||!YT0.ready)return;const playing=CIN.open&&cinLive()&&d.ps==null;
  if(playing&&ls.get('muDuckCin',true)&&YT0.st===1){YT0.p.pauseVideo();C4.mPaused=true;toast('🎵 Tạm dừng nhạc nền khi xem phim')}
  else if(!playing&&C4.mPaused){C4.mPaused=false;YT0.p.playVideo()}}catch(e){}}
setInterval(()=>{if(!CIN.open&&C4.mPaused)c4Music(cinDt())},1500);
/* lối vào từ tìm kiếm toàn app */
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎬',n:'Rạp phim: tìm phim & xem cùng',k:norm44('rap phim tim phim xem phim cung youtube netflix chieu phim dem nguoc hang cho'),f:()=>{C4.tab='search';openCinema()}});return L}})();
