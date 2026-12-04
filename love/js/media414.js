/* ================= 4.14: 🔎 Tìm YouTube ngay trong app (không cần khoá) · 🎵 Nhạc nền: nguồn nhạc & cài đặt nâng cao =================
   - Tìm video/bài hát/playlist YouTube ngay trong app qua máy chủ tìm kiếm mở (Piped), tự đổi máy chủ khi một máy lỗi;
     có khoá API YouTube thì dùng khoá trước. Gợi ý từ khoá khi gõ. Vẫn có nút mở app YouTube để tìm rồi 📋 dán link.
   - 🎵 Nhạc: nút 🎵 trên thanh trên cùng; tab 🌐 Nguồn nhạc (YouTube Music, Spotify, Zing MP3, NhacCuaTui, SoundCloud, Apple Music…
     tự thêm/bớt trang; dán link Spotify/SoundCloud/Apple Music/Zing để phát ngay trong app) và tab ⚙️ Cài đặt
     (âm lượng, tốc độ, hẹn giờ tắt, tự dừng nhạc khi xem phim/gọi, máy chủ tìm kiếm, khoá API). */
const MD={cache:{},sleep:0,sleepT:null,web:null};
const PIPED=['https://api.piped.private.coffee','https://pipedapi.ducks.party','https://pipedapi.kavin.rocks','https://pipedapi.adminforge.de','https://pipedapi.nosebs.ru','https://pipedapi.leptons.xyz','https://pipedapi.reallyaweso.me','https://api.piped.yt'];
function mdFetch(u,ms){const c=window.AbortController?new AbortController():null,t=setTimeout(()=>{try{c&&c.abort()}catch(e){}},ms||7000);
  return fetch(u,c?{signal:c.signal}:{}).then(r=>{clearTimeout(t);if(!r.ok)throw new Error('HTTP '+r.status);return r.json()},e=>{clearTimeout(t);throw e})}
async function mdPipedMore(){const c=ls.get('pipedL',null);if(c&&Date.now()-c.t<864e5)return c.l||[];
  try{const j=await mdFetch('https://piped-instances.kavin.rocks/',5000);const l=(Array.isArray(j)?j:[]).map(x=>String(x.api_url||'').replace(/\/$/,'')).filter(Boolean);ls.set('pipedL',{t:Date.now(),l});return l}catch(e){ls.set('pipedL',{t:Date.now(),l:[]});return []}}
function mdDur(s){s=+s||0;if(!s)return '';const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=Math.floor(s%60);return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function mdViews(v){v=+v||0;return v>=1e9?(v/1e9).toFixed(1)+' tỷ':v>=1e6?(v/1e6).toFixed(1)+' tr':v>=1e3?Math.round(v/1e3)+' N':v?String(v):''}
async function ytFindPiped(b,q,o){const j=await mdFetch(`${b}/search?q=${encodeURIComponent(q)}&filter=${o.type==='playlist'?'playlists':'videos'}`,7000);
  if(!j||!Array.isArray(j.items))throw new Error('máy chủ trả lời lạ');
  return j.items.map(it=>{const pl=it.type==='playlist',id=pl?((/list=([\w-]+)/.exec(it.url||'')||[])[1]):ytId('https://youtube.com'+(it.url||''));if(!id)return null;
    return {id,t:pl?'playlist':'video',n:it.name||it.title||'',ch:it.uploaderName||'',dur:it.duration>0?it.duration:0,live:it.duration===-1,th:pl?(it.thumbnail||''):`https://i.ytimg.com/vi/${id}/mqdefault.jpg`,v:it.views||0,cnt:it.videos||0}}).filter(Boolean)}
async function ytFindKey(q,o,key){const tp=o.type==='playlist'?'playlist':'video';
  const j=await mdFetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&type=${tp}${tp==='video'?'&videoEmbeddable=true':''}${o.long&&tp==='video'?'&videoDuration=long':''}&q=${encodeURIComponent(q)}&key=${encodeURIComponent(key)}`,8000);
  if(j.error)throw new Error(j.error.message||'khoá API lỗi');const dec=s=>{const t=document.createElement('textarea');t.innerHTML=s;return t.value};
  const out=(j.items||[]).map(it=>({id:it.id.videoId||it.id.playlistId,t:tp,n:dec(it.snippet.title),ch:dec(it.snippet.channelTitle||''),th:((it.snippet.thumbnails||{}).medium||{}).url||'',dur:0,live:it.snippet.liveBroadcastContent==='live'})).filter(x=>x.id);
  if(tp==='video'&&out.length){try{const d=await mdFetch(`https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${out.map(x=>x.id).join(',')}&key=${encodeURIComponent(key)}`,6000);
    (d.items||[]).forEach(v=>{const r=out.find(x=>x.id===v.id);if(!r)return;const m=/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec((v.contentDetails||{}).duration||'')||[];r.dur=(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0);r.v=+((v.statistics||{}).viewCount)||0})}catch(e){}}
  return out}
/* tìm YouTube: khoá API (nếu có) → các máy chủ Piped (nhớ máy chạy được) → danh sách máy chủ mới nhất */
async function ytFind(q,o={}){q=String(q||'').trim();if(!q)return [];const ck=(o.type||'v')+(o.long?'L':'')+'|'+q;if(MD.cache[ck])return MD.cache[ck];
  let res=null,err='';const key=ls.get('ytKey','');
  if(key){try{res=await ytFindKey(q,o,key);MD.via='khoá API YouTube'}catch(e){err=e.message}}
  if(!res){const ok=ls.get('pipedOk',''),L=[...new Set([ok,...PIPED].filter(Boolean))];
    for(const b of L){try{res=await ytFindPiped(b,q,o);ls.set('pipedOk',b);MD.via=b.replace(/^https?:\/\//,'');break}catch(e){err=e.message||'lỗi mạng'}}
    if(!res){for(const b of (await mdPipedMore()).filter(x=>!L.includes(x)).slice(0,8)){try{res=await ytFindPiped(b,q,o);ls.set('pipedOk',b);MD.via=b.replace(/^https?:\/\//,'');break}catch(e){}}}}
  if(!res)throw new Error(err||'không có máy chủ tìm kiếm');
  if(o.long)res=res.filter(r=>r.t!=='video'||!r.dur||r.dur>=1200||r.live);
  res.forEach(r=>{if(r.t==='video'&&r.n&&typeof ytTSave==='function')ytTSave(r.id,r.n)});MD.cache[ck]=res;return res}
/* gợi ý từ khoá như ô tìm của YouTube */
function ytSuggest(q){q=String(q||'').trim();if(!q||S.mode==='artifact')return Promise.resolve([]);return new Promise(res=>{const cb='__ys'+Math.random().toString(36).slice(2),s=document.createElement('script');let done=false;
  const fin=v=>{if(done)return;done=true;clearTimeout(t);try{delete window[cb]}catch(e){window[cb]=undefined}s.remove();res(v)},t=setTimeout(()=>fin([]),3000);
  window[cb]=d=>fin(((d&&d[1])||[]).map(x=>Array.isArray(x)?x[0]:x).filter(x=>typeof x==='string').slice(0,8));s.onerror=()=>fin([]);
  s.src=`https://suggestqueries-clients6.youtube.com/complete/search?client=youtube&ds=yt&hl=vi&gl=VN&q=${encodeURIComponent(q)}&callback=${cb}`;document.head.appendChild(s)})}
function mdSuggestBind(inp,dl){if(!inp||!dl||inp._sg)return;inp._sg=1;let tm=0;inp.addEventListener('input',()=>{clearTimeout(tm);const v=inp.value;if(v.length<2)return;tm=setTimeout(()=>ytSuggest(v).then(L=>{if(inp.value!==v)return;dl.innerHTML=L.map(x=>`<option value="${esc(x)}">`).join('')}),260)})}
/* hàng kết quả dùng chung (rạp phim, nhạc) */
function mdRowHtml(r,acts){return `<div class="md-r"><div class="md-th">${r.th?`<img src="${esc(r.th)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`:''}${r.live?'<i class="lv">● TRỰC TIẾP</i>':r.dur?`<i>${mdDur(r.dur)}</i>`:r.t==='playlist'?`<i>📜 ${r.cnt||''}</i>`:''}</div>
  <div class="sp"><b>${esc(r.n||'Video')}</b><small>${esc(r.ch||'')}${r.v?' · '+mdViews(r.v)+' lượt xem':''}${r.t==='playlist'?' · playlist':''}</small></div><div class="md-a">${acts}</div></div>`}
function mdYtSearchUrl(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q||'')}
async function mdClip(inp){let t=(inp&&inp.value||'').trim();if(!t){try{t=(await navigator.clipboard.readText()||'').trim()}catch(e){}}return t}

/* ================= 🎵 Nhạc: tìm không cần khoá, tab Nguồn nhạc & Cài đặt ================= */
muSearch=async function(q){if(!q)return;YT0.q0=q;YT0.res=[];YT0.searching=true;YT0.serr='';if(YT0.tab==='search')muRender();
  try{YT0.res=await ytFind(q,{type:YT0.st0==='playlist'?'playlist':'video'})}catch(e){YT0.serr=e.message||'lỗi'}YT0.searching=false;if(YT0.tab==='search')muRender()};
muResHtml=function(r){return mdRowHtml(r,`<button class="btn sm" data-mrp2="${r.id}" data-mrt="${r.t}" aria-label="Phát">▶️</button><button class="btn ghost sm" data-mrs="${r.id}" data-mrt="${r.t}" aria-label="Lưu">💾</button>${r.t==='video'?`<button class="btn ghost sm" data-mcin="${r.id}" aria-label="Chiếu trong rạp phim">🎬</button>`:''}`)};
const MU_SITES=[{e:'🔴',n:'YouTube Music',u:'https://music.youtube.com'},{e:'🟢',n:'Spotify',u:'https://open.spotify.com'},{e:'🟣',n:'Zing MP3',u:'https://zingmp3.vn'},{e:'🔵',n:'NhacCuaTui',u:'https://www.nhaccuatui.com'},{e:'🟠',n:'SoundCloud',u:'https://soundcloud.com'},{e:'🍎',n:'Apple Music',u:'https://music.apple.com'}];
function muSites(){const L=((S.state||{}).music||{}).sites;return Array.isArray(L)?L:MU_SITES}
function muWebParse(u){u=String(u||'').trim();let m;
  if(m=/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/.exec(u))return {n:'Spotify',src:`https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator`,h:m[1]==='track'?152:352};
  if(/(^|\/\/)(www\.|m\.)?soundcloud\.com\/|on\.soundcloud\.com\//.test(u))return {n:'SoundCloud',src:`https://w.soundcloud.com/player/?url=${encodeURIComponent(u)}&auto_play=true&visual=false&show_comments=false`,h:166};
  if(/music\.apple\.com\//.test(u))return {n:'Apple Music',src:u.replace('://music.apple.com','://embed.music.apple.com'),h:/\/album\/.*\?i=|\/song\//.test(u)?175:450};
  if(m=/zingmp3\.vn\/(bai-hat|album|playlist)\/[^/]+\/([A-Z0-9]{8})\.html/.exec(u))return {n:'Zing MP3',src:`https://zingmp3.vn/embed/${m[1]==='bai-hat'?'song':m[1]}/${m[2]}?start=true`,h:m[1]==='bai-hat'?180:420};
  return null}
function muWebPlay(u){if(ytId(u)||ytListId(u)){muPlayLink(u);return true}const w=muWebParse(u);if(!w){toast('Chưa nhận ra link — dán link YouTube, Spotify, SoundCloud, Apple Music hoặc Zing MP3');return false}
  if(S.mode==='artifact'){window.open(u,'_blank','noopener');return true}try{if(YT0.p&&YT0.ready&&YT0.st===1)YT0.p.pauseVideo()}catch(e){}
  let el=document.getElementById('mw414');if(!el){el=document.createElement('div');el.id='mw414';el.className='mw414';document.body.appendChild(el)}
  el.innerHTML=`<div class="mw-hd"><span class="mw-dg" title="Kéo để di chuyển">⠿</span><b>🎧 ${esc(w.n)}</b><span class="sp"></span><button data-mw="sm" aria-label="Thu nhỏ">▁</button><button data-mw="x" aria-label="Tắt">✕</button></div><iframe src="${esc(w.src)}" style="height:${w.h}px" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="${esc(w.n)}"></iframe>`;
  el.classList.remove('sm');el.onclick=e=>{const b=e.target.closest('[data-mw]');if(!b)return;if(b.dataset.mw==='x'){el.remove();MD.web=null}else el.classList.toggle('sm')};
  const dg=el.querySelector('.mw-dg');let st=null;dg.addEventListener('pointerdown',e=>{e.preventDefault();const r=el.getBoundingClientRect();st={dx:e.clientX-r.left,dy:e.clientY-r.top};try{dg.setPointerCapture(e.pointerId)}catch(x){}});
  dg.addEventListener('pointermove',e=>{if(!st)return;el.style.left=Math.max(0,Math.min(innerWidth-60,e.clientX-st.dx))+'px';el.style.top=Math.max(0,Math.min(innerHeight-60,e.clientY-st.dy))+'px';el.style.right='auto';el.style.bottom='auto'});
  ['pointerup','pointercancel'].forEach(t=>dg.addEventListener(t,()=>{st=null}));MD.web={u,n:w.n};
  const rec=[{u,n:w.n,t:Date.now()},...(ls.get('muWebRec',[])||[]).filter(x=>x.u!==u)].slice(0,8);ls.set('muWebRec',rec);if(document.getElementById('scrim'))closeSheet();
  toast(`🎧 Đang mở ${w.n}${w.n==='Spotify'?' — đăng nhập Spotify trên trình duyệt để nghe trọn bài':''}`);return true}
function muTabsHtml(T){return `<div class="g-chips">${[['now','▶️ Đang phát'],['lists','📜 Playlist'],['search','🔎 Tìm bài'],['web','🌐 Nguồn nhạc'],['cfg','⚙️ Cài đặt']].map(([k,l])=>`<button class="chip ${T===k?'on':''}" data-mt="${k}">${l}</button>`).join('')}</div>`}
(function(){const _r=muRender;muRender=function(soft){const T=YT0.tab;if(soft&&T!=='now')return;const b=$('#muBody');if(!b)return;
  if(T==='web'||T==='cfg'){b.innerHTML=muTabsHtml(T)+(T==='web'?muWebHtml():muCfgHtml());muBind(b);T==='web'?muWebBind(b):muCfgBind(b);return}
  _r.apply(this,arguments);const ch=b.querySelector('.g-chips');if(ch&&!ch.querySelector('[data-mt=web]')){ch.outerHTML=muTabsHtml(T);muBind(b)}
  if(T==='search'){const key=ls.get('ytKey',''),q=YT0.q0||'';const card=[...b.querySelectorAll('.card.flat.sm')].find(x=>/Tìm thẳng trên YouTube/.test(x.textContent));
    const res=YT0.searching?'<div class="mu sm md-wait">🔎 Đang tìm…</div>':YT0.serr?`<div class="card flat sm">⚠️ Chưa tìm được (${esc(YT0.serr)}). Máy chủ tìm kiếm miễn phí đôi lúc bận — thử lại, hoặc tìm trên app YouTube rồi 📋 dán link.</div>`:(YT0.res||[]).map(muResHtml).join('');
    const html=`<div class="g-chips"><button class="chip ${YT0.st0!=='playlist'?'on':''}" data-mst="video">🎵 Bài hát</button><button class="chip ${YT0.st0==='playlist'?'on':''}" data-mst="playlist">📜 Playlist</button><a class="chip" target="_blank" rel="noopener" href="${mdYtSearchUrl(q||'nhạc')}" id="muYtApp">▶️ Tìm trên app YouTube</a></div><div class="pr-list md-res" id="muRes">${res}</div>`;
    if(card)card.outerHTML=html;else{const r=b.querySelector('#muRes');if(r)r.outerHTML=`<div class="pr-list md-res" id="muRes">${res}</div>`}
    const qi=$('#muQ');if(qi&&!$('#muDL')){qi.setAttribute('list','muDL');qi.insertAdjacentHTML('afterend','<datalist id="muDL"></datalist>');mdSuggestBind(qi,$('#muDL'));qi.addEventListener('input',()=>{const a=$('#muYtApp');if(a)a.href=mdYtSearchUrl(qi.value)})}
    const sm=[...b.querySelectorAll('details.mu-help summary')].find(x=>/khoá API/.test(x.textContent));if(sm&&!key)sm.textContent='🔑 Tuỳ chọn: gắn khoá API YouTube (tìm nhanh, ổn định hơn)';
    muBind(b);b.querySelectorAll('[data-mcin]').forEach(x=>x.onclick=e=>{e.preventDefault();const r=(YT0.res||[]).find(y=>y.id===x.dataset.mcin);closeSheet();setTimeout(()=>{if(cinPlay({t:'yt',id:x.dataset.mcin,u:'https://youtu.be/'+x.dataset.mcin},r?{n:r.n,th:r.th}:null))openCinema()},80)})}}})();
function muWebHtml(){const L=muSites(),rec=ls.get('muWebRec',[])||[],ed=MD.edit;
  return `<div class="card flat sm">Dán link bài hát/playlist <b>Spotify, SoundCloud, Apple Music, Zing MP3</b> (hoặc YouTube) để phát ngay trong app. Các trang khác bấm để mở trang/ứng dụng.</div>
  <form id="mwF" class="row" style="flex-wrap:nowrap;gap:6px"><input id="mwU" placeholder="Dán link nhạc…" enterkeyhint="go" autocomplete="off"><button class="btn ghost" type="button" id="mwP" aria-label="Dán link đã sao chép">📋</button><button class="btn" type="submit">▶️</button></form>
  ${rec.length?`<div class="lbl">🕘 Vừa nghe</div><div class="pr-list">${rec.map((x,i)=>`<div class="pr-row"><span class="e">🎧</span><div class="sp"><b>${esc(x.n)}</b><div class="mu sm" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:52vw">${esc(x.u.replace(/^https?:\/\//,''))}</div></div><button class="btn sm" data-mwr="${i}">▶️</button></div>`).join('')}</div>`:''}
  <div class="row"><div class="lbl" style="flex:1">🌐 Trang nghe nhạc</div><button class="btn ghost sm" id="mwE">${ed?'✅ Xong':'✏️ Sửa danh sách'}</button></div>
  <div class="md-sites">${L.map((s,i)=>`<a class="md-site" ${ed?'':`href="${esc(s.u)}" target="_blank" rel="noopener"`} data-msi="${i}"><b>${esc(s.e||'🌐')}</b><span>${esc(s.n)}</span>${ed?`<i data-msx="${i}" aria-label="Xoá">✕</i>`:''}</a>`).join('')}</div>
  ${ed?`<form id="msF" class="dv-form"><div class="row" style="gap:6px;flex-wrap:nowrap"><input id="msE" placeholder="🎵" maxlength="4" style="width:56px;flex:none;text-align:center"><input id="msN" placeholder="Tên trang (vd: Nhạc của tui)" maxlength="30"></div><input id="msU" placeholder="Địa chỉ (https://…)" inputmode="url"><div class="row" style="gap:6px"><button class="btn" type="submit" style="flex:1">➕ Thêm trang</button><button class="btn ghost" type="button" id="msR">↺ Mặc định</button></div></form>`:''}`}
function muWebBind(b){const f=$('#mwF');f.onsubmit=e=>{e.preventDefault();const u=$('#mwU').value.trim();if(u&&muWebPlay(u)){const i=$('#mwU');if(i)i.value='';muRender()}};
  $('#mwP').onclick=async()=>{const t=await mdClip($('#mwU'));if(!t){toast('Sao chép link bài hát trước rồi bấm 📋');$('#mwU').focus();return}if(muWebPlay(t))muRender()};
  b.querySelectorAll('[data-mwr]').forEach(x=>x.onclick=()=>{const r=(ls.get('muWebRec',[])||[])[+x.dataset.mwr];if(r)muWebPlay(r.u)});
  $('#mwE').onclick=()=>{MD.edit=!MD.edit;muRender()};
  b.querySelectorAll('[data-msx]').forEach(x=>x.onclick=e=>{e.preventDefault();e.stopPropagation();const L=[...muSites()];L.splice(+x.dataset.msx,1);setState({music:{sites:L}},{silent:true});muRender()});
  const sf=$('#msF');if(sf){sf.onsubmit=e=>{e.preventDefault();let u=$('#msU').value.trim(),n=$('#msN').value.trim();if(!u){toast('Nhập địa chỉ trang');return}if(!/^https?:\/\//.test(u))u='https://'+u;
      if(!n)try{n=new URL(u).hostname.replace(/^www\./,'')}catch(x){n=u}setState({music:{sites:[...muSites(),{e:$('#msE').value.trim()||'🎵',n,u}]}},{silent:true});toast('➕ Đã thêm '+n);muRender()};
    $('#msR').onclick=()=>{setState({music:{sites:MU_SITES}},{silent:true});muRender()}}}
function muCfgHtml(){const r=ls.get('muRate',1),sl=MD.sleep&&MD.sleep>Date.now()?Math.ceil((MD.sleep-Date.now())/60000):0,key=ls.get('ytKey','');
  const tg=(id,l,on)=>`<label class="row sm md-tg"><input type="checkbox" id="${id}" ${on?'checked':''}><span>${l}</span></label>`;
  return `<div class="md-cfg">
  <div class="lbl">🔊 Âm lượng nhạc</div><label class="row sm" style="gap:8px">🔈<input type="range" id="mcVol" min="0" max="100" value="${ls.get('muVol',85)}" style="flex:1">🔊</label>
  <div class="mu sm">iPhone/iPad: âm lượng do nút bên hông máy quyết định (Apple không cho trang web tự chỉnh).</div>
  <div class="lbl">⏩ Tốc độ phát</div><div class="g-chips">${[.75,1,1.25,1.5].map(v=>`<button class="chip ${r===v?'on':''}" data-mcr="${v}">${v===1?'Bình thường':v+'×'}</button>`).join('')}</div>
  <div class="lbl">🌙 Hẹn giờ tắt nhạc ${sl?`<span class="pill sm">còn ${sl} phút</span>`:''}</div><div class="g-chips">${[[0,'Tắt hẹn giờ'],[15,'15 phút'],[30,'30 phút'],[60,'1 giờ'],[90,'1,5 giờ']].map(([v,l])=>`<button class="chip ${(!v&&!sl)?'on':''}" data-mcs="${v}">${l}</button>`).join('')}</div>
  <div class="lbl">🤝 Tự động</div>
  ${tg('mcCin','🎬 Tạm dừng nhạc khi đang chiếu phim trong rạp (phát lại khi thoát rạp)',ls.get('muDuckCin',true))}
  <div class="mu sm" style="margin:4px 0 2px">📞 Khi đang gọi thoại/video:</div><div class="g-chips">${[['duck','🔉 Vẫn phát, nhỏ lại'],['keep','🔊 Giữ nguyên'],['pause','⏸️ Tạm dừng']].map(([v,l])=>`<button class="chip ${muCallMode()===v?'on':''}" data-mcc="${v}">${l}</button>`).join('')}</div>
  ${tg('mcAuto','🎮 Tự phát playlist ⭐ mặc định làm nhạc nền khi vào nhà 3D',ls.get('muAuto',false))}
  ${tg('mcTop','🎵 Hiện nút nhạc trên thanh trên cùng',ls.get('muTopBtn',true))}
  <div class="lbl">🔎 Tìm kiếm</div><div class="mu sm">Đang tìm qua: <b>${esc(MD.via||(key?'khoá API YouTube':(ls.get('pipedOk','')||PIPED[0]).replace(/^https?:\/\//,'')))}</b>. Máy chủ miễn phí, không cần đăng nhập; máy nào lỗi app tự đổi máy khác.</div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="mcRe">🔄 Đổi máy chủ tìm kiếm</button><button class="btn ghost sm" id="mcCc">🧹 Xoá bộ nhớ tìm kiếm</button></div>
  <details class="sm mu-help"><summary>🔑 Khoá API YouTube ${key?'(đã gắn)':'(tuỳ chọn, ổn định hơn)'}</summary><ol><li>Vào <b>console.cloud.google.com</b> → tạo dự án (miễn phí).</li><li>“API và dịch vụ” → “Thư viện” → bật <b>YouTube Data API v3</b>.</li><li>“Thông tin xác thực” → <b>Khoá API</b> → sao chép, dán vào ô dưới. Khoá chỉ lưu trên máy này; khoảng 100 lần tìm mỗi ngày.</li></ol>
    <div class="row" style="gap:6px"><input id="mcKey" placeholder="AIza…" value="${esc(key)}" autocomplete="off" style="flex:1"><button class="btn sm" id="mcKeyS">Lưu</button></div></details></div>`}
function muCfgBind(b){const v=$('#mcVol');v.oninput=e=>{ls.set('muVol',+e.target.value);try{YT0.p.setVolume(typeof mu5Vol==='function'?mu5Vol():+e.target.value)}catch(x){}};
  b.querySelectorAll('[data-mcr]').forEach(x=>x.onclick=()=>{const r=+x.dataset.mcr;ls.set('muRate',r);try{YT0.p.setPlaybackRate(r)}catch(e){}muRender()});
  b.querySelectorAll('[data-mcs]').forEach(x=>x.onclick=()=>{muSleep(+x.dataset.mcs);muRender()});
  const ch=(id,k,f)=>{const e=$('#'+id);if(e)e.onchange=()=>{ls.set(k,e.checked);f&&f(e.checked)}};
  ch('mcCin','muDuckCin');b.querySelectorAll('[data-mcc]').forEach(x=>x.onclick=()=>{ls.set('muCallMode',x.dataset.mcc);muRender()});ch('mcAuto','muAuto',on=>{if(on&&!muDefRef())toast('Thêm một playlist ở tab 📜 Playlist trước nhé')});ch('mcTop','muTopBtn',()=>muTopBtn());
  $('#mcRe').onclick=()=>{const cur=ls.get('pipedOk','');const L=PIPED.filter(x=>x!==cur);ls.set('pipedOk',L[Math.floor(Math.random()*L.length)]);MD.cache={};MD.via='';toast('🔄 Sẽ dùng máy chủ khác ở lần tìm sau');muRender()};
  $('#mcCc').onclick=()=>{MD.cache={};toast('🧹 Đã xoá kết quả tìm đã nhớ')};
  $('#mcKeyS').onclick=()=>{ls.set('ytKey',$('#mcKey').value.trim());MD.cache={};toast($('#mcKey').value.trim()?'🔑 Đã lưu khoá trên máy này':'Đã gỡ khoá');muRender()}}
function muSleep(min){clearTimeout(MD.sleepT);MD.sleep=0;if(!min){toast('🌙 Đã tắt hẹn giờ');return}MD.sleep=Date.now()+min*60000;
  MD.sleepT=setTimeout(()=>{MD.sleep=0;try{YT0.p&&YT0.p.pauseVideo()}catch(e){}const w=document.getElementById('mw414');if(w)w.remove();toast('🌙 Hết giờ hẹn — đã tắt nhạc. Ngủ ngon nha 💤')},min*60000);toast(`🌙 Nhạc sẽ tự tắt sau ${min} phút`)}
/* áp tốc độ đã chọn khi bài mới bắt đầu */
(function(){const _s=ytState;ytState=function(e){const r=_s.apply(this,arguments);try{if(e.data===1){const rt=ls.get('muRate',1);if(rt!==1&&YT0.p.getPlaybackRate()!==rt)YT0.p.setPlaybackRate(rt)}}catch(x){}muTopBtn();return r}})();
/* tự dừng nhạc khi gọi (phần rạp phim tự xử lý trong cinema414) */
/* 4.22: chế độ nhạc khi gọi xử lý trong chat422.js (mặc định vẫn phát, giảm nhỏ) */
/* 🎵 nút nhạc trên thanh trên cùng */
function muTopBtn(){const top=document.querySelector('header.top');if(!top)return;let b=document.getElementById('btnMusic');const show=ls.get('muTopBtn',true);
  if(!show){if(b)b.remove();return}if(!b){b=document.createElement('button');b.className='iconbtn';b.id='btnMusic';b.setAttribute('aria-label','Nhạc nền');b.textContent='🎵';b.onclick=()=>{if(!S.state||!S.me)return;YT0.tab=YT0.p&&YT0.ready?'now':(YT0.tab==='now'?'search':YT0.tab);openYT()};
    const c=document.getElementById('btnChat');c?c.after(b):top.appendChild(b)}b.classList.toggle('on',!!(YT0.p&&YT0.st===1))}
setTimeout(muTopBtn,500);
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎵',n:'Nhạc nền & tìm bài hát',k:norm44('nhac nen tim bai hat nghe nhac youtube spotify zing soundcloud am luong hen gio tat'),f:()=>{YT0.tab='search';openYT()}});return L}})();
