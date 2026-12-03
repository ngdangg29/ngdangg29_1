/* ================= 3.5: Rạp phim hẹn hò mới =================
   - Mời người ấy vào xem (thiệp mời bật lên máy người ấy: Vào xem / Để sau), biết người ấy đã nhận lời hay chưa.
   - Biết ai đang ngồi trong rạp: "đang xem cùng" · "đã thoát lúc 21:05" · "chưa vào rạp"; báo ngay khi người ấy vào/thoát.
   - Xem đồng bộ: tạm dừng/tiếp tục cho cả hai, đồng bộ lại đúng giây; thả cảm xúc bay trên màn hình; phim đã chiếu gần đây.
   - Không tải lại video khi dữ liệu thay đổi (trước đây mở lại bảng là phát lại từ đầu đoạn). */
const CIN={open:false,key:'',hbT:0,leaveTm:null,seenRx:'',pt:null,ps:null};
function cinDt(){return S.state.dateRoom||{}}
function cinLive(){const d=cinDt();return d.kind==='cinema'&&ytId(d.vid)&&d.t0&&Date.now()-d.t0<3*3600e3}
function cinPos(){const d=cinDt();if(d.ps!=null)return Math.max(0,Math.floor(d.ps));return Math.max(0,Math.floor((Date.now()-d.t0)/1000))}
function cinFmt(s){s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')}
function cinWho(w){const c=(S.state.cin||{})[w]||{};const now=Date.now();if(c.on&&now-(c.hb||0)<45e3)return {st:'in',t:c.join||c.hb};if(c.on||c.out)return {st:'out',t:c.out||c.hb};return {st:'none'}}
function cinHm(t){return t?new Date(t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}):''}
function cinBeat(on){const me=S.me,now=Date.now(),cur=(S.state.cin||{})[me]||{};
  const v=on?{on:1,hb:now,join:cur.on&&now-(cur.hb||0)<45e3?cur.join||now:now,out:cur.out||0}:{on:0,hb:cur.hb||now,join:cur.join||0,out:now};
  setState({cin:{[me]:v}},{silent:true});CIN.hbT=now}
function cinYT(func,args){const f=document.getElementById('cinFrame');if(!f||!f.contentWindow)return;try{f.contentWindow.postMessage(JSON.stringify({event:'command',func,args:args||[]}),'*')}catch(e){}}
function cinSet(p){setState({dateRoom:{...cinDt(),...p}},{silent:true})}
function cinPlay(vid){const id=ytId(vid);if(!id){toast('Link YouTube chưa đúng — dán link dạng youtube.com/watch?v=… hoặc youtu.be/…');return false}
  const rec=[id,...(S.state.cinRec||[]).filter(x=>x!==id)].slice(0,8);setState({dateRoom:{kind:'cinema',vid:id,t0:Date.now(),by:S.me,ps:null,inv:cinDt().inv||null},cinRec:rec},{silent:true});return true}
function cinInvite(){const pt=partner();cinSet({inv:{to:pt,from:S.me,t:Date.now()},invR:null});sendNote(`🎬 ${nm(S.me)} mời bạn vào rạp xem phim cùng! Mở 🏡 → thị trấn → Rạp phim, hoặc bấm “Vào xem” trên thiệp mời.`);
  try{sfx('love')}catch(e){}toast(`💌 Đã gửi lời mời tới ${nm(pt)}`);cinStatus()}
/* ---------- bảng rạp phim ---------- */
function openCinema(){const live=cinLive(),d=cinDt(),id=live?ytId(d.vid):'',pt=partner();
  const rec=(S.state.cinRec||[]).filter(x=>x!==id).slice(0,6);
  const vid=live?(S.mode==='artifact'?`<div class="cin-art"><b>🎬 Đang chiếu</b><span class="mu sm">Bản chạy trong Claude không phát YouTube ngay trong trang — bấm nút để mở đúng đoạn đang chiếu.</span><a class="btn" id="cinOut" target="_blank" rel="noopener" href="#">▶️ Xem trên YouTube</a></div>`
      :`<div class="vid cin-v"><iframe id="cinFrame" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Phim"></iframe><div class="cin-fx" id="cinFx"></div></div>`)
    :`<div class="cin-empty">🍿<b>Rạp đang trống</b><span class="mu sm">Dán link YouTube bên dưới để chiếu — rồi mời ${esc(nm(pt))} vào xem cùng.</span></div>`;
  const html=`<div class="cin-st" id="cinSt"></div>${vid}
    ${live?`<div class="row cin-ctl"><span class="mu sm" id="cinTime"></span><span class="sp"></span><button class="btn ghost sm" id="cinPause"></button><button class="btn ghost sm" id="cinSync" title="Đồng bộ đúng giây với người ấy">🔄 Đồng bộ</button><button class="btn ghost sm" id="cinStop">⏹️ Dừng</button></div>
      <div class="row cin-rx">${['😂','😍','😱','😭','👏','💗','🍿'].map(e=>`<button data-rx="${e}" aria-label="Thả ${e}">${e}</button>`).join('')}</div>`:''}
    <button class="btn mint" id="cinInv" style="width:100%"></button>
    <form id="fCin" class="row" style="flex-wrap:nowrap"><input id="cinU" placeholder="Dán link YouTube… (video, shorts, youtu.be, live)" enterkeyhint="go"><button class="btn" type="submit">🎬 Chiếu</button></form>
    ${rec.length?`<div class="lbl">🕘 Đã chiếu gần đây</div><div class="cin-rec">${rec.map(r=>`<button data-rec="${r}" aria-label="Chiếu lại"><img src="https://i.ytimg.com/vi/${r}/mqdefault.jpg" alt="" loading="lazy" onerror="this.style.display='none'"><span>▶️</span></button>`).join('')}</div>`:''}`;
  clearTimeout(CIN.leaveTm);CIN.leaveTm=null;
  openSheet('🎬 Rạp phim hẹn hò',html,()=>{CIN.open=true;CIN.key='';CIN.ps=undefined;CIN.seenRx=(cinDt().rx||{}).id||'';CIN.pt=cinWho(pt).st;
    const cur=(S.state.cin||{})[S.me]||{};if(!(cur.on&&Date.now()-(cur.hb||0)<45e3))cinBeat(true);
    const d0=cinDt();if(d0.inv&&d0.inv.to===S.me&&!(d0.invR&&d0.invR.t>d0.inv.t))cinSet({invR:{by:S.me,a:'ok',t:Date.now()}});
    $('#fCin').onsubmit=e=>{e.preventDefault();if(cinPlay($('#cinU').value)){const w=cinWho(pt);if(w.st!=='in')cinInvite();setTimeout(openCinema,60)}};
    document.querySelectorAll('.sheet [data-rec]').forEach(b=>b.onclick=()=>{if(cinPlay(b.dataset.rec))setTimeout(openCinema,60)});
    const st=$('#cinStop');if(st)st.onclick=()=>{cinSet({t0:0,ps:null});sendNote('⏹️ Đã dừng chiếu phim');setTimeout(openCinema,60)};
    const sy=$('#cinSync');if(sy)sy.onclick=()=>{const p=cinPos();if(cinDt().ps==null)cinSet({t0:Date.now()-p*1000});CIN.key='';cinTick();toast('🔄 Đã đồng bộ cả hai về '+cinFmt(p))};
    const pa=$('#cinPause');if(pa)pa.onclick=()=>{const d=cinDt();if(d.ps!=null){cinSet({t0:Date.now()-d.ps*1000,ps:null,pb:S.me});toast('▶️ Tiếp tục cho cả hai')}else{cinSet({ps:cinPos(),pb:S.me});toast('⏸️ Đã tạm dừng cho cả hai')}cinTick()};
    document.querySelectorAll('.sheet [data-rx]').forEach(b=>b.onclick=()=>{const rx={e:b.dataset.rx,by:S.me,id:uid(),t:Date.now()};cinSet({rx});cinFloat(rx.e,true)});
    $('#cinInv').onclick=cinInvite;cinTick()})}
function cinFloat(e,mine){const fx=document.getElementById('cinFx')||document.querySelector('.cin-st');if(!fx)return;for(let i=0;i<5;i++){const s=document.createElement('span');s.className='cin-fl';s.textContent=e;s.style.left=(mine?55:10)+Math.random()*35+'%';s.style.animationDelay=i*.12+'s';fx.appendChild(s);setTimeout(()=>s.remove(),2600)}}
/* ---------- cập nhật trạng thái, đồng bộ video (không tải lại iframe) ---------- */
function cinStatus(){const el=document.getElementById('cinSt');if(!el)return;const pt=partner(),w=cinWho(pt),d=cinDt(),E=S.state.emoji||{};
  const inv=d.inv&&d.inv.from===S.me&&Date.now()-d.inv.t<30*60e3?d.inv:null,r=inv&&d.invR&&d.invR.t>inv.t?d.invR:null;
  const st=w.st==='in'?`<b class="ok">● Đang xem cùng bạn</b><span class="mu sm">vào lúc ${cinHm(w.t)}</span>`:w.st==='out'?`<b class="off">● Đã thoát rạp</b><span class="mu sm">lúc ${cinHm(w.t)}</span>`:`<b class="off">● Chưa vào rạp</b>`;
  const ivs=w.st==='in'?'':r?(r.a==='ok'?'<span class="pill sm">✅ Đã nhận lời</span>':'<span class="pill sm">⏰ Hẹn để sau</span>'):inv?`<span class="pill sm">💌 Đã mời lúc ${cinHm(inv.t)} · chờ trả lời</span>`:'';
  const h=`<span class="av">${E[pt]||'💗'}</span><div class="sp"><b>${esc(nm(pt))}</b><div class="row" style="gap:6px;flex-wrap:wrap">${st}${ivs}</div></div>`;if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}
  const b=document.getElementById('cinInv');if(b){b.hidden=w.st==='in';b.textContent=inv&&!r?`💌 Nhắc lại lời mời ${nm(pt)}`:`💌 Mời ${nm(pt)} vào xem cùng`}}
function cinTick(){if(!CIN.open)return;const d=cinDt();cinStatus();if(!cinLive())return;const id=ytId(d.vid),pos=cinPos();
  const t=document.getElementById('cinTime');if(t)t.textContent=(d.ps!=null?'⏸️ Đang tạm dừng ở ':'▶️ Đang chiếu · ')+cinFmt(pos)+(d.by?` · ${nm(d.pb||d.by)}`:'');
  const pa=document.getElementById('cinPause');if(pa)pa.textContent=d.ps!=null?'▶️ Tiếp tục':'⏸️ Tạm dừng';
  const a=document.getElementById('cinOut');if(a)a.href=`https://www.youtube.com/watch?v=${id}&t=${pos}s`;
  const f=document.getElementById('cinFrame');if(f){const k=id+'|'+d.t0;
    if(!CIN.key){CIN.key=k;CIN.ps=d.ps;f.src=`https://www.youtube.com/embed/${id}?autoplay=${d.ps!=null?0:1}&playsinline=1&rel=0&enablejsapi=1&start=${pos}`}
    else if(CIN.key.split('|')[0]!==id){CIN.key='';cinTick();return}
    else{if(k!==CIN.key){CIN.key=k;if(d.ps==null){cinYT('seekTo',[pos,true]);cinYT('playVideo')}}
      if((d.ps!=null)!==(CIN.ps!=null)){if(d.ps!=null){cinYT('pauseVideo');cinYT('seekTo',[d.ps,true])}else{cinYT('seekTo',[pos,true]);cinYT('playVideo')}if(d.pb&&d.pb!==S.me)toast(d.ps!=null?`⏸️ ${nm(d.pb)} tạm dừng phim`:`▶️ ${nm(d.pb)} cho phim chạy tiếp`)}
      CIN.ps=d.ps}}
  const rx=d.rx;if(rx&&rx.id!==CIN.seenRx){CIN.seenRx=rx.id;if(rx.by!==S.me&&Date.now()-rx.t<15e3)cinFloat(rx.e,false)}}
/* đóng bảng = rời rạp (chờ một nhịp để mở lại bảng không bị tính là thoát) */
(function(){const _c=closeSheet;closeSheet=function(){const r=_c.apply(this,arguments);if(CIN.open){CIN.open=false;CIN.key='';clearTimeout(CIN.leaveTm);CIN.leaveTm=setTimeout(()=>{CIN.leaveTm=null;if(!CIN.open)cinBeat(false)},700)}return r}})();
addEventListener('pagehide',()=>{if(CIN.open)cinBeat(false)});
document.addEventListener('visibilitychange',()=>{if(CIN.open&&!document.hidden)cinBeat(true)});
/* nhịp chung: giữ "đang xem", báo người ấy vào/thoát, thiệp mời */
setInterval(()=>{if(!S.state||!S.me)return;const pt=partner();
  if(CIN.open){if(Date.now()-CIN.hbT>15e3&&!document.hidden)cinBeat(true);const w=cinWho(pt).st;
    if(CIN.pt&&w!==CIN.pt){if(w==='in'){toast(`🍿 ${nm(pt)} đã vào rạp xem cùng bạn!`);try{sfx('love')}catch(e){}}else if(CIN.pt==='in'){toast(`🚪 ${nm(pt)} đã thoát rạp`)}}CIN.pt=w;cinTick()}
  const d=cinDt(),iv=d.inv;if(iv&&iv.to===S.me&&Date.now()-iv.t<20*60e3&&cinLive()&&ls.get('cinInvSeen',0)<iv.t&&!CIN.open){ls.set('cinInvSeen',iv.t);
    try{notify('Lời mời xem phim 🎬',`${nm(iv.from)} mời bạn vào rạp xem phim cùng`)}catch(e){}
    if(document.getElementById('scrim')){toast(`🎬 ${nm(iv.from)} mời bạn xem phim — mở 🏡 → Rạp phim để vào`);return}
    openSheet('💌 Lời mời xem phim',`<div class="cin-empty">🎬<b>${esc(nm(iv.from))} mời bạn vào rạp xem phim cùng!</b><span class="mu sm">Phim ${cinDt().ps!=null?"đang tạm dừng ở":"đang chiếu tới"} ${cinFmt(cinPos())}. Vào ngay để xem đồng bộ.</span></div>
      <div class="row" style="gap:8px"><button class="btn" id="ivOk" style="flex:1">🍿 Vào xem</button><button class="btn ghost" id="ivNo" style="flex:1">⏰ Để sau</button></div>`,()=>{
      $('#ivOk').onclick=()=>{cinSet({invR:{by:S.me,a:'ok',t:Date.now()}});closeSheet();setTimeout(openCinema,60)};
      $('#ivNo').onclick=()=>{cinSet({invR:{by:S.me,a:'later',t:Date.now()}});sendNote('⏰ Mình xem phim sau nhé!');closeSheet()}})}
  const r=d.invR;if(iv&&iv.from===S.me&&r&&r.by===pt&&r.t>iv.t&&ls.get('cinRSeen',0)<r.t){ls.set('cinRSeen',r.t);toast(r.a==='ok'?`✅ ${nm(pt)} đã nhận lời, đang vào rạp!`:`⏰ ${nm(pt)} hẹn xem sau`)}
},1000);
(function(){const _o=openDateRoom;openDateRoom=function(kind){if(kind==='cinema')return openCinema();return _o(kind)}})();
