/* ================= 4.12: 👤 Chỉnh sửa hộ người ấy (dành cho Nhà phát triển) =================
   - Nhà phát triển tạm vào vai người ấy NGAY TRÊN MÁY MÌNH để chỉnh hộ: nhân vật & trang phục, khung tên/danh hiệu,
     thú cưng, nhà cửa, vũ khí… — mọi thay đổi lưu thẳng vào dữ liệu của người ấy.
   - Có thanh báo luôn hiện trên đầu màn hình và nút ↩️ về tài khoản của mình; tải lại trang cũng tự về.
   - An toàn: không gửi tin nhắn/thư/quà thay người ấy, không ghi vị trí của người ấy (máy người ấy vẫn chơi bình thường).
   - Minh bạch: người ấy được báo “… đã vào chỉnh sửa hộ em lúc …” khi mở app.
   - Lưu ý: tuỳ chọn riêng từng máy (bật/tắt chỉ số, giới hạn thú hiện trên màn hình, âm thanh…) không đổi hộ được — người ấy tự chỉnh trên máy mình. */
const PX={on:false,orig:null,as:null,t0:0,col:null,n:0};
const PX_BLOCK=['wchat','notes','caps','gifts','stickers','quizzes'];
function pxCan412(){return !PX.on&&typeof isDev==='function'&&isDev()&&!!S.state&&S.mode!=='visit'}
function pxStart412(){if(!pxCan412()){toast(PX.on?'Đang chỉnh sửa hộ rồi':'Chỉ Nhà phát triển mới dùng được (⋯ → Nhà phát triển)');return}
  const me=S.me,pt=partner();openSheet('👤 Chỉnh sửa hộ '+esc(nm(pt)),`<p style="margin:0">Bạn sẽ tạm vào vai <b>${esc(nm(pt))}</b> trên máy này để chỉnh hộ (nhân vật, trang phục, khung tên, thú cưng, nhà cửa…). Thay đổi lưu thẳng vào dữ liệu của ${esc(nm(pt))}.</p>
    <ul class="mu sm" style="margin:0;padding-left:18px"><li>Không gửi tin nhắn, thư, quà thay ${esc(nm(pt))}.</li><li>Máy của ${esc(nm(pt))} vẫn chơi bình thường; ${esc(nm(pt))} sẽ được báo là bạn đã vào chỉnh hộ.</li><li>Tuỳ chọn riêng của máy (tắt chỉ số, âm thanh, số thú hiện…) thì ${esc(nm(pt))} tự chỉnh trên máy mình.</li></ul>
    <button class="btn" id="pxGo">👤 Vào vai ${esc(nm(pt))}</button>`,()=>{$('#pxGo').onclick=()=>{closeSheet();pxEnter412(me,pt)}})}
function pxEnter412(me,pt){PX.on=true;PX.orig=me;PX.as=pt;PX.t0=Date.now();PX.n=0;
  try{livePublish3D(true,true)}catch(e){}
  /* chặn gửi tin/thư/quà thay người ấy */
  if(S.B&&S.B.col&&!PX.col){PX.col=S.B.col;S.B.col=function(n){const c=PX.col.apply(this,arguments);if(!PX.on||!PX_BLOCK.includes(n))return c;
    return new Proxy(c,{get(t,k){if(k==='add'||k==='set')return()=>{toast('👤 Đang chỉnh sửa hộ — không gửi tin/thư/quà thay người ấy');return Promise.reject(new Error('proxy412'))};const v=t[k];return typeof v==='function'?v.bind(t):v}})}}
  S.me=pt;setState({proxy412:{[PX.t0]:{by:me,as:pt,t:PX.t0}}},{silent:true});
  try{if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,partner());drawChars()}catch(e){}
  try{if(W.ptObj)W.ptObj.visible=false}catch(e){}
  pxBar412();render();sfx('open');toast(`👤 Đang ở vai ${nm(pt)} — chỉnh xong bấm ↩️ ở thanh trên cùng`)}
function pxExit412(){if(!PX.on)return;const as=PX.as,mins=Math.max(1,Math.round((Date.now()-PX.t0)/60000));
  setState({proxy412:{[PX.t0]:{by:PX.orig,as,t:PX.t0,end:Date.now()}}},{silent:true});
  S.me=PX.orig;PX.on=false;if(PX.col&&S.B){S.B.col=PX.col;PX.col=null}
  try{if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,partner());drawChars()}catch(e){}
  const b=document.getElementById('px412');if(b)b.remove();render();try{livePublish3D(true)}catch(e){}sfx('tap');toast(`↩️ Đã về tài khoản ${nm(S.me)} · đã chỉnh hộ ${nm(as)} ${mins} phút`)}
function pxBar412(){let b=document.getElementById('px412');if(!PX.on){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='px412';b.className='px412';document.body.appendChild(b);b.addEventListener('click',e=>{if(e.target.closest('[data-px]'))pxExit412()})}
  b.innerHTML=`<span>👤 Đang chỉnh sửa hộ <b>${esc(nm(PX.as))}</b></span><button data-px aria-label="Về tài khoản của tôi">↩️ Về ${esc(nm(PX.orig))}</button>`}
/* không ghi vị trí/hiện diện thay người ấy */
(function(){const _p=livePublish3D;livePublish3D=function(){if(PX.on)return;return _p.apply(this,arguments)}})();
(function(){if(typeof p2pPos!=='function')return;const _p=p2pPos;p2pPos=function(){if(PX.on)return false;return _p.apply(this,arguments)}})();
/* giữ ẩn nhân vật kia khi đang chỉnh hộ (tránh hiện lẫn) */
W.ticks=W.ticks||[];W.ticks.push(()=>{if(PX.on&&W.ptObj)W.ptObj.visible=false});
/* phía người được chỉnh hộ: báo khi mở app */
function pxNotice412(){if(!S.state||!S.me)return;const L=Object.values(S.state.proxy412||{}).filter(v=>v&&v.as===S.me&&v.by!==S.me&&v.end);if(!L.length)return;const seen=ls.get('px412seen',0),nw=L.filter(v=>v.end>seen);if(!nw.length)return;
  ls.set('px412seen',Math.max(...nw.map(v=>v.end)));const v=nw[nw.length-1],d=new Date(v.t),hh=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
  setTimeout(()=>toast(`🛠️ ${nm(v.by)} đã vào chỉnh sửa hộ ${nm(S.me)} lúc ${hh} ${d.getDate()}/${d.getMonth()+1} 💞`),1500)}
setInterval(()=>{if(!PX.on)pxNotice412()},8000);setTimeout(()=>{if(!PX.on)pxNotice412()},3000);
/* lối vào: menu ⋯ (chỉ nhà phát triển), Góc nhà phát triển, tìm kiếm */
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._px412&&(pxCan412()||PX.on)){g._px412=1;const b=document.createElement('button');b.className='btn ghost';
  b.innerHTML=PX.on?`<b style="font-size:26px">↩️</b>Về tài khoản ${esc(nm(PX.orig))}`:`<b style="font-size:26px">👤</b>Chỉnh sửa hộ ${esc(nm(partner()))}`;b.onclick=()=>{closeSheet();setTimeout(PX.on?pxExit412:pxStart412,60)};g.prepend(b)}}return r}})();
(function(){if(typeof openDev!=='function')return;const _o=openDev;openDev=function(){const r=_o.apply(this,arguments);setTimeout(()=>{const s=document.getElementById('sheetBody');if(s&&pxCan412()&&!document.getElementById('pxDv')){const b=document.createElement('button');b.id='pxDv';b.className='btn ghost';b.textContent=`👤 Chỉnh sửa hộ ${nm(partner())}`;b.onclick=()=>{closeSheet();setTimeout(pxStart412,60)};s.prepend(b)}},50);return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();if(pxCan412()||PX.on){const n=PX.on?'Về tài khoản của tôi':'Chỉnh sửa hộ '+nm(partner());L.push({e:'👤',n,k:norm44(n+' chinh sua ho tai khoan nguoi yeu vao acc dang nhap'),f:()=>(PX.on?pxExit412:pxStart412)()})}return L}})();
/* mỗi lần dữ liệu đồng bộ, core gọi resolveMe() → giữ vai đang chỉnh hộ */
(function(){if(typeof resolveMe!=='function')return;const _r=resolveMe;resolveMe=function(){const r=_r.apply(this,arguments);if(PX.on&&PX.as)S.me=PX.as;return r}})();
