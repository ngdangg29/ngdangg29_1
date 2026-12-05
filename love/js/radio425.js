/* ================= 4.25: 📻 Radio xe — nghe nhạc YouTube khi lái =================
   - Nút 🎵 trên thanh lái mở Radio xe: đài trực tiếp 24/7, bài đã lưu & playlist của hai đứa, tìm bài bất kỳ trên YouTube,
     cùng các đài tổng hợp cũ (không cần mạng). Màn hình LCD nhỏ trên thanh lái hiện tần số + tên bài, chạm để mở Radio.
   - Tuỳ chọn “📻 Hiệu ứng radio xe”: tiếng dò đài khi đổi kênh, tiếng rè/lẹt xẹt nhẹ, âm lượng kiểu loa trong xe.
     (YouTube không cho trang web lọc trực tiếp tiếng trong trình phát, nên hiệu ứng được giả lập chồng lên.)
   - Tuỳ chọn “Xuống xe thì tạm dừng”: radio dừng khi rời xe, lên lại thì phát tiếp như xe thật. */
const RDX5={on:false,name:'',fm:'',was:false,paused:false,hiss:null,pop:0,t:0};
const RDX5_FM=['89.5','91.0','93.5','95.8','97.6','99.9','102.3','104.5','106.7'];
function rdx5Cfg(k,d){const o=ls.get('cr5',{})||{};return o[k]!==undefined?o[k]:d}
function rdx5Set(k,v){const o=ls.get('cr5',{})||{};o[k]=v;ls.set('cr5',o)}
function rdx5Yt(){return typeof muPlayVid==='function'&&!(typeof ytArt==='function'&&ytArt())}
function rdx5Fx(){return !!rdx5Cfg('fx',true)}
function rdx5Play(){return typeof YT0!=='undefined'&&!!YT0.p&&YT0.ready&&(YT0.st===1||YT0.st===3)}
function rdx5Syn(){return typeof djSt410==='function'&&djSt410()!=='off'}
/* tiếng dò đài */
function rdx5Tune(){if(!rdx5Fx()||!sndOn())return;try{noise(.45,1600,'bandpass',.03);for(let i=0;i<6;i++)tone(1250-i*150,.05,'sine',.012,.04+i*.06);tone(440,.08,'triangle',.02,.42)}catch(e){}}
function rdx5SynOff(){if(rdx5Syn())try{setState({car410:{dj:{st:'off',by:S.me,t:Date.now()}}},{silent:true})}catch(e){}}
function rdx5Start(name,i){RDX5.on=true;RDX5.paused=false;RDX5.name=name;RDX5.fm=RDX5_FM[(i||0)%RDX5_FM.length];rdx5SynOff();rdx5Tune();rdx5Ui();rdx5Re()}
function rdx5Live(i){const R=(typeof RADIO5!=='undefined'?RADIO5:[])[i];if(!R)return;if(!rdx5Yt())return rdx5NoYt();toast('📻 Đang dò đài '+R[1]+'…');rdx5Start(R[0]+' '+R[1],i);
  ytFind(R[2]).then(r=>{const v=(r||[]).filter(x=>x.t==='video'),x=v.find(y=>y.live)||v[0];if(!x){toast('Chưa dò được đài — thử đài khác');return}muPlayVid(x.id,[x.id]);toast('📻 FM '+RDX5.fm+' · '+(x.live?'Trực tiếp: ':'')+String(x.n||'').slice(0,40))}).catch(()=>toast('Chưa dò được đài — kiểm tra mạng'))}
function rdx5Saved(){if(!rdx5Yt())return rdx5NoYt();const sv=typeof muSaved==='function'?muSaved():[];if(!sv.length){toast('Chưa có bài đã lưu — lưu bài trong 🎵 Nhạc nhé');return}
  const id=sv[Math.floor(Math.random()*sv.length)];rdx5Start('💗 Bài đã lưu',7);muPlayVid(id,sv)}
function rdx5List(ref,n,i){if(!rdx5Yt())return rdx5NoYt();rdx5Start('📜 '+(n||'Playlist'),i);muPlayList(ref,{shuf:true,quiet:true})}
function rdx5Search(q){q=String(q||'').trim();if(!q)return;if(!rdx5Yt())return rdx5NoYt();toast('🔎 Đang tìm “'+q+'”…');
  ytFind(q).then(r=>{const v=(r||[]).filter(x=>x.t==='video');if(!v.length){toast('Không tìm thấy bài nào');return}rdx5Start('🔎 '+q.slice(0,24),8);muPlayVid(v[0].id,v.slice(0,15).map(x=>x.id));toast('🎵 '+String(v[0].n||'').slice(0,50))}).catch(()=>toast('Chưa tìm được — kiểm tra mạng'))}
function rdx5Synth(k){if(typeof djSet410!=='function')return;if(k!=='off'&&rdx5Play())try{YT0.p.pauseVideo()}catch(e){}RDX5.on=false;djSet410(k);rdx5Tune();rdx5Re()}
function rdx5NoYt(){toast('Bản chạy trong Claude không phát được YouTube — mở app trên điện thoại để nghe; tạm dùng đài tổng hợp nhé')}
function rdx5Off(){try{if(YT0.p)YT0.p.pauseVideo()}catch(e){}RDX5.on=false;rdx5SynOff();rdx5Ui();rdx5Re()}
/* bảng Radio xe */
function rdx5Re(){const b=document.querySelector('.sheet .rdx5');if(b)rdx5Body(b)}
function rdx5Body(b){const yt=rdx5Yt(),live=typeof RADIO5!=='undefined'?RADIO5:[],L=typeof muList==='function'?muList():[],sv=typeof muSaved==='function'?muSaved():[],pl=rdx5Play(),syn=rdx5Syn();
  const tt=pl?(YT0.title||(typeof ytT==='function'?ytT(YT0.vid):'')||'Đang phát…'):syn?(DJ410[djSt410()][0]+' '+DJ410[djSt410()][1]+' (đài tổng hợp)'):'Radio đang tắt';
  const tg=(k,l,on)=>`<label class="row sm cr5-tg"><input type="checkbox" data-crt="${k}" ${on?'checked':''}><span>${l}</span></label>`;
  b.innerHTML=`<div class="cr5-lcd ${pl||syn?'on':''}"><div class="cr5-fm">${pl&&RDX5.fm?'FM '+RDX5.fm:syn?'AUX':'— —'}</div><div class="cr5-tt"><span>${esc(pl&&RDX5.name?RDX5.name+' · ':'')}${esc(tt)}</span></div></div>
    ${yt?`<div class="row cr5-ctl"><button class="btn ghost" data-cr="prev" aria-label="Bài trước">⏮</button><button class="btn" data-cr="play" aria-label="Phát / tạm dừng">${pl?'⏸':'▶️'}</button><button class="btn ghost" data-cr="next" aria-label="Bài sau">⏭</button><button class="btn ghost" data-cr="off" aria-label="Tắt radio">⏻</button></div>
    <label class="row sm" style="gap:8px">🔈<input type="range" id="rdx5Vol" min="0" max="100" value="${ls.get('muVol',85)}" style="flex:1">🔊</label>
    <div class="lbl">📡 Đài trực tiếp 24/7 (YouTube)</div><div class="g-chips">${live.map(([e,n],i)=>`<button class="chip ${pl&&RDX5.name===e+' '+n?'on':''}" data-crl="${i}">${e} ${esc(n)}</button>`).join('')}</div>
    <div class="lbl">💗 Nhạc của hai đứa</div><div class="g-chips"><button class="chip" data-cr="saved">💾 Bài đã lưu (${sv.length})</button>${L.slice(0,8).map((x,i)=>`<button class="chip" data-crp="${i}">📜 ${esc(x.n||'Playlist '+(i+1))}</button>`).join('')}<button class="chip" data-cr="full">🎵 Mở trình nhạc đầy đủ</button></div>
    <form class="row cr5-s" style="gap:6px"><input id="rdx5Q" placeholder="Tìm bài, ca sĩ trên YouTube…" enterkeyhint="search" autocomplete="off"><button class="btn sm" type="submit">🔎</button></form>`
    :`<div class="mu sm">Bản chạy trong Claude không phát được YouTube — mở app trên điện thoại (GitHub Pages) để nghe nhạc YouTube trong xe.</div>`}
    ${typeof DJ410!=='undefined'?`<div class="lbl">🎹 Đài tổng hợp (không cần mạng, cả hai cùng nghe)</div><div class="g-chips">${Object.keys(DJ410).filter(k=>k!=='off').map(k=>`<button class="chip ${djSt410()===k?'on':''}" data-crs="${k}">${DJ410[k][0]} ${esc(DJ410[k][1])}</button>`).join('')}</div>`:''}
    <div class="lbl">⚙️ Tuỳ chọn</div>${tg('fx','📻 Hiệu ứng radio xe: tiếng dò đài khi đổi kênh, tiếng rè nhẹ, âm lượng kiểu loa trong xe',rdx5Fx())}
    ${tg('pause','⏏️ Xuống xe thì tạm dừng radio, lên xe phát tiếp',rdx5Cfg('pause',true))}${tg('lcd','🖥️ Hiện màn hình radio trên thanh lái',rdx5Cfg('lcd',true))}
    <div class="mu sm">Hiệu ứng được giả lập chồng lên tiếng nhạc (YouTube không cho chỉnh trực tiếp âm thanh trong trình phát).</div>`;
  b.onclick=e=>{const x=e.target.closest('[data-cr],[data-crl],[data-crp],[data-crs]');if(!x)return;haptic&&haptic(8);
    if(x.dataset.crl!=null)return rdx5Live(+x.dataset.crl);if(x.dataset.crp!=null){const it=L[+x.dataset.crp];return it&&rdx5List(it.ref,it.n,(+x.dataset.crp+1)%9)}if(x.dataset.crs)return rdx5Synth(x.dataset.crs);
    const k=x.dataset.cr;if(k==='saved')rdx5Saved();else if(k==='full'){closeSheet();setTimeout(()=>{YT0.tab=YT0.p&&YT0.ready?'now':'search';openYT()},60)}else if(k==='off')rdx5Off();
    else if(k==='play'){if(YT0.p&&YT0.ready){muToggle();rdx5Tune();setTimeout(rdx5Re,400)}else{const L0=L[0];if(L0)rdx5List(L0.ref,L0.n,1);else if(sv.length)rdx5Saved();else rdx5Live(0)}}
    else if(k==='next'){muNext();rdx5Tune();setTimeout(rdx5Re,600)}else if(k==='prev'){muPrev();rdx5Tune();setTimeout(rdx5Re,600)}};
  b.querySelectorAll('[data-crt]').forEach(i=>i.onchange=()=>{rdx5Set(i.dataset.crt,i.checked);rdx5Vol();rdx5Ui();if(i.dataset.crt==='fx'&&i.checked)rdx5Tune()});
  const v=b.querySelector('#rdx5Vol');if(v)v.oninput=e=>{ls.set('muVol',+e.target.value);rdx5Vol(true)};
  const f=b.querySelector('.cr5-s');if(f)f.onsubmit=e=>{e.preventDefault();const q=b.querySelector('#rdx5Q');rdx5Search(q.value);q.blur()}}
function rdx5Open(){openSheet('📻 Radio xe','<div class="rdx5"></div>',sh=>{const b=(sh&&sh.querySelector?sh:document).querySelector('.rdx5');if(b)rdx5Body(b)})}
/* nút 🎵 trên thanh lái & mục ⋯ mở Radio xe */
(function(){const _d=dv5Do;dv5Do=function(k){if(k==='dj'||k==='radio'){haptic&&haptic(8);return rdx5Open()}return _d.apply(this,arguments)}})();
dv5Dj=function(){return true};
/* âm lượng kiểu loa trong xe */
function rdx5K(){return rdx5Fx()&&typeof dv5In==='function'&&dv5In()?.8:1}
if(typeof mu5Vol==='function'){const _v=mu5Vol;mu5Vol=function(){return Math.round(_v.apply(this,arguments)*rdx5K())}}
function rdx5Vol(force){try{if(typeof YT0==='undefined'||!YT0.p||!YT0.ready)return;if(typeof mc22Spat==='function'&&mc22Spat())return;if(typeof F5!=='undefined'&&F5.fading)return;
  const v=typeof mu5Vol==='function'?mu5Vol():Math.round(ls.get('muVol',85)*rdx5K());if(force||v!==RDX5.vol){RDX5.vol=v;YT0.p.setVolume(v)}}catch(e){}}
/* tiếng rè nền nhẹ khi radio đang phát trong xe */
function rdx5Hiss(on,spd){const c=actx();if(!c)return;if(!RDX5.hiss){if(!on)return;const n=c.sampleRate*2,buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
    const s=c.createBufferSource();s.buffer=buf;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=.6;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(c.destination);s.start();RDX5.hiss={s,g}}
  const tgt=on?.0045+Math.min(.004,(spd||0)*.0005):0;try{RDX5.hiss.g.gain.setTargetAtTime(tgt,c.currentTime,.25)}catch(e){}}
/* màn hình LCD trên thanh lái */
function rdx5Ui(){const w=W.wrap;if(!w)return;let el=w.querySelector('#rdx5Lcd');const me=LV.me,inC=me&&me.act==='car',pl=rdx5Play(),syn=rdx5Syn();
  const show=inC&&rdx5Cfg('lcd',true)&&(pl||syn)&&S.tab==='house';if(!show){if(el)el.style.display='none';return}
  if(!el){el=document.createElement('button');el.type='button';el.id='rdx5Lcd';el.className='cr5-chip dv5x';el.setAttribute('aria-label','Mở radio xe');el.innerHTML='<b></b><span><i></i></span>';el.addEventListener('click',e=>{e.stopPropagation();rdx5Open()});w.appendChild(el)}
  el.style.display='';const fm=pl?(RDX5.on&&RDX5.fm?'FM '+RDX5.fm:'📻'):'AUX',tt=pl?((RDX5.on&&RDX5.name?RDX5.name+' · ':'')+(YT0.title||'Đang phát…')):(DJ410[djSt410()][0]+' '+DJ410[djSt410()][1]);
  const b=el.querySelector('b'),i=el.querySelector('i');if(b.textContent!==fm)b.textContent=fm;if(i.textContent!==tt){i.textContent=tt;i.style.animationDuration=Math.max(6,tt.length*.28)+'s'}}
/* vòng lặp: lên/xuống xe, âm lượng, tiếng rè */
W.ticks.push(dt=>{RDX5.t+=dt;if(RDX5.t<.25)return;const d=RDX5.t;RDX5.t=0;try{
  const inC=typeof dv5In==='function'&&dv5In()&&S.tab==='house',pl=rdx5Play();
  if(inC!==RDX5.was){RDX5.was=inC;if(!inC){if(RDX5.on&&pl&&rdx5Cfg('pause',true)){try{YT0.p.pauseVideo()}catch(e){}RDX5.paused=true;toast('📻 Radio xe tạm dừng — lên xe sẽ phát tiếp')}}
    else{if(RDX5.paused&&YT0.p&&YT0.ready){RDX5.paused=false;rdx5Tune();try{YT0.p.playVideo()}catch(e){}}}rdx5Vol(true)}
  else if(inC)rdx5Vol();
  rdx5Hiss(inC&&rdx5Fx()&&YT0&&YT0.st===1&&sndOn(),Math.abs(W.carV||0));
  if(inC&&rdx5Fx()&&YT0&&YT0.st===1&&sndOn()){RDX5.pop-=d;if(RDX5.pop<=0){RDX5.pop=3+Math.random()*7;try{noise(.025,4200,'highpass',.012);if(Math.random()<.4)noise(.02,3000,'highpass',.009,.06)}catch(e){}}}
  rdx5Ui()}catch(e){}});
