/* ================= 4.40: 🏡 Đời sống đôi & cuộc gọi — đợt 1 của 85 ý tưởng mới =================
   · 🌙 Âm thanh ru ngủ (mưa, sóng, lửa trại, rừng đêm) trộn được, hẹn giờ tắt dần
   · 🎵 Nhạc nền nhà theo giờ & thời tiết (sáng tươi hơn, đêm chậm & êm, trời mưa trầm hơn)
   · 📅 Hẹn giờ gọi (cả hai cùng thấy, nhắc trước 5 phút, đến giờ hiện nút gọi) · 🛌 Ngủ cùng qua cuộc gọi
   · 🏠 Báo đã về an toàn một chạm · 💰 Chi tiêu chung (chia đôi, ai nợ ai, báo cáo tháng) · 🔥 Thử thách 21 ngày */
const ymd4=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hm4=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const vnd4=n=>Math.round(n).toLocaleString('vi-VN')+' đ';
function note4(t){try{sendNote(t)}catch(e){}}
/* top: bảng mở lên trên màn chơi nếu đang chơi (snd439 đã xử lý) */

/* ---------- 🌙 âm thanh ru ngủ ---------- */
const SL4={n:{},end:0,fade:1};const SL4D={rain:['🌧️','Mưa rơi'],wave:['🌊','Sóng biển'],fire:['🔥','Lửa trại'],night:['🦗','Rừng đêm']};
function sl4V(){return Object.assign({rain:0,wave:0,fire:0,night:0},ls.get('sl440',{})||{})}
function sl4Buf(c,brown){const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+.02*w)/1.02;a[i]=l*3.5}else a[i]=w}return b}
function sl4Make(k){const c=actx();if(!c)return null;SL4.wb=SL4.wb||sl4Buf(c,false);SL4.bb=SL4.bb||sl4Buf(c,true);const out=c.createGain();out.gain.value=0;out.connect(c.destination);const N={out,src:[],iv:0};
  const loop=b=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.start(0,Math.random()*1.5);N.src.push(s);return s},filt=(t,f,q)=>{const x=c.createBiquadFilter();x.type=t;x.frequency.value=f;if(q)x.Q.value=q;return x},gn=v=>{const g=c.createGain();g.gain.value=v;return g};
  const tick=(f,q,v,d)=>{try{const t=c.currentTime+Math.random()*.08,o=c.createBufferSource(),x=filt('bandpass',f,q),g=c.createGain();o.buffer=SL4.wb;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(x);x.connect(g);g.connect(out);o.start(t,Math.random()*1.5,d+.02)}catch(e){}};
  if(k==='rain'){const s=loop(SL4.wb),f=filt('bandpass',2600,.5),g=gn(.5);s.connect(f);f.connect(g);g.connect(out);N.iv=setInterval(()=>{if(Math.random()<.6)tick(3000+Math.random()*3000,4,.25,.03)},90)}
  else if(k==='wave'){const s=loop(SL4.bb),f=filt('lowpass',900),g=gn(.4),l=c.createOscillator(),lg=gn(.35);l.frequency.value=.085;l.connect(lg);lg.connect(g.gain);l.start();N.src.push(l);s.connect(f);f.connect(g);g.connect(out)}
  else if(k==='fire'){const s=loop(SL4.bb),f=filt('lowpass',420),g=gn(.9);s.connect(f);f.connect(g);g.connect(out);N.iv=setInterval(()=>{if(Math.random()<.35){const n=1+Math.floor(Math.random()*3);for(let i=0;i<n;i++)tick(1800+Math.random()*2500,1.5,.35,.012+Math.random()*.02)}},110)}
  else if(k==='night'){const s=loop(SL4.bb),f=filt('lowpass',360),g=gn(.25),l=c.createOscillator(),lg=gn(.18);l.frequency.value=.05;l.connect(lg);lg.connect(g.gain);l.start();N.src.push(l);s.connect(f);f.connect(g);g.connect(out);
    N.env=[4300,4700].map(fr=>{const o=c.createOscillator(),am=gn(.03),sq=c.createOscillator(),sg=gn(.03),e=gn(0);o.frequency.value=fr;sq.type='square';sq.frequency.value=28+Math.random()*6;sq.connect(sg);sg.connect(am.gain);o.connect(am);am.connect(e);e.connect(out);o.start();sq.start();N.src.push(o,sq);return e});
    N.iv=setInterval(()=>{const t=c.currentTime;N.env.forEach(e=>{if(Math.random()<.75){e.gain.setValueAtTime(1,t+Math.random()*.2);e.gain.setValueAtTime(0,t+.25+Math.random()*.2)}})},800)}
  return N}
function sl4Kill(k){const N=SL4.n[k];if(!N)return;delete SL4.n[k];clearInterval(N.iv);try{N.out.gain.setTargetAtTime(0,N.out.context.currentTime,.3)}catch(e){}setTimeout(()=>{N.src.forEach(s=>{try{s.stop()}catch(e){}});try{N.out.disconnect()}catch(e){}},1500)}
function sl4Sync(){const V=sl4V();let f=1;if(SL4.end){const left=SL4.end-Date.now();if(left<=0){SL4.end=0;ls.set('sl440',{});Object.keys(SL4.n).forEach(sl4Kill);toast('🌙 Đã tắt âm thanh ru ngủ — ngủ ngon nhé');return}if(left<60000)f=left/60000}
  Object.keys(SL4D).forEach(k=>{const v=+V[k]||0;if(v>0&&sndOn()){const N=SL4.n[k]||(SL4.n[k]=sl4Make(k));if(N)N.out.gain.setTargetAtTime(v/100*.7*f,N.out.context.currentTime,.4)}else if(SL4.n[k])sl4Kill(k)})}
setInterval(()=>{if(Object.keys(SL4.n).length||SL4.end)sl4Sync()},1000);
function openSl4(){const V=sl4V(),left=SL4.end?Math.ceil((SL4.end-Date.now())/60000):0;
  openSheet('🌙 Âm thanh ru ngủ',`<div class="md-cfg mx9">${Object.entries(SL4D).map(([k,[e,n]])=>`<label class="row sm mx9r"><span>${e} ${n}</span><input type="range" data-sl="${k}" min="0" max="100" step="5" value="${V[k]}"><b>${V[k]}%</b></label>`).join('')}
    <div class="lbl">⏲️ Tự tắt dần sau</div><div class="g-chips">${[[15,'15 phút'],[30,'30 phút'],[60,'1 giờ'],[0,'Không hẹn']].map(([m,n])=>`<button class="chip ${(m?left>0&&Math.abs(left-m)<m/2:!SL4.end)?'on':''}" data-slt="${m}">${n}</button>`).join('')}</div>
    ${left>0?`<div class="mu sm">Còn khoảng ${left} phút, phút cuối nhỏ dần rồi tắt.</div>`:''}
    <div class="g-chips"><button class="chip" data-slp="rain:60,night:25">☔ Đêm mưa</button><button class="chip" data-slp="wave:70">🏖️ Bờ biển</button><button class="chip" data-slp="fire:60,night:30">🏕️ Cắm trại</button><button class="chip" data-slp="night:60,rain:15">🌲 Rừng đêm</button></div>
    <button class="btn ghost sm" id="sl4Off">⏹️ Tắt hết</button><div class="mu sm">Âm thanh tạo ngay trên máy, không tốn dữ liệu. Để máy cạnh gối; trên iPhone nên giữ app mở.</div></div>`,b=>{
    b.querySelectorAll('[data-sl]').forEach(x=>x.oninput=()=>{const V=sl4V();V[x.dataset.sl]=+x.value;ls.set('sl440',V);x.nextElementSibling.textContent=x.value+'%';sl4Sync()});
    b.querySelectorAll('[data-slt]').forEach(x=>x.onclick=()=>{const m=+x.dataset.slt;SL4.end=m?Date.now()+m*60000:0;toast(m?`⏲️ Sẽ tắt dần sau ${m} phút`:'Đã bỏ hẹn giờ');openSl4()});
    b.querySelectorAll('[data-slp]').forEach(x=>x.onclick=()=>{const V={rain:0,wave:0,fire:0,night:0};x.dataset.slp.split(',').forEach(p=>{const [k,v]=p.split(':');V[k]=+v});ls.set('sl440',V);sl4Sync();openSl4()});
    b.querySelector('#sl4Off').onclick=()=>{ls.set('sl440',{});SL4.end=0;sl4Sync();openSl4()}})}

/* ---------- 🎵 nhạc nền nhà theo giờ & thời tiết ---------- */
if(typeof gm9Def==='function')(function(){const _d=gm9Def;gm9Def=function(k){const D=_d.apply(this,arguments);if(!D||!D.home)return D;const o={...D},h=new Date().getHours();
  if(h>=5&&h<10){o.bpm=Math.round(o.bpm*1.08);o.n+=' · buổi sáng'}else if(h>=21||h<5){o.bpm=Math.round(o.bpm*.88);o.lp=Math.min(o.lp||4200,2800);o.n+=' · đêm khuya'}
  if(typeof W!=='undefined'&&W.weather==='rain'){o.bpm=Math.round(o.bpm*.92);o.lp=Math.min(o.lp||4200,2600);o.n+=' · trời mưa'}return o}})();

/* ---------- 📅 hẹn giờ gọi ---------- */
function cs4(){return (S.state&&S.state.cs440)||{}}
function openCs4(){const c=cs4(),on=c.t&&c.t>Date.now()-30*60e3,d=new Date(Date.now()+60*60e3);d.setMinutes(Math.ceil(d.getMinutes()/15)*15,0,0);
  const at=h=>{const x=new Date();x.setHours(h,0,0,0);if(x<=Date.now())x.setDate(x.getDate()+1);return x.getTime()},loc=t=>{const x=new Date(t);return ymd4(x)+'T'+hm4(t)};
  openSheet('📅 Hẹn giờ gọi',`<div class="md-cfg">${on?`<div class="card flat"><b>📞 Đã hẹn ${c.k==='video'?'gọi video':'gọi thoại'} lúc ${hm4(c.t)} ${ymd4(new Date(c.t))===ymd4()?'hôm nay':'ngày '+new Date(c.t).toLocaleDateString('vi-VN')}</b>${c.n?`<div class="sm">${esc(c.n)}</div>`:''}<div class="mu sm">Do ${esc(nm(c.by))} đặt · cả hai cùng được nhắc trước 5 phút</div><button class="btn ghost sm" id="cs4X">Huỷ hẹn</button></div>`:''}
    <div class="lbl">${on?'Đổi giờ hẹn':'Chọn giờ'}</div><div class="g-chips">${[[15,'+15 phút'],[30,'+30 phút'],[60,'+1 giờ']].map(([m,n])=>`<button class="chip" data-cst="${Date.now()+m*60e3}">${n}</button>`).join('')}${[20,21,22].map(h=>`<button class="chip" data-cst="${at(h)}">${h}:00</button>`).join('')}</div>
    <input type="datetime-local" id="cs4T" value="${loc(d.getTime())}"><div class="g-chips"><button class="chip on" data-csk="audio">📞 Gọi thoại</button><button class="chip" data-csk="video">🎥 Gọi video</button></div>
    <input id="cs4N" maxlength="80" placeholder="Ghi chú (vd: kể chuyện hôm nay 💗)"><button class="btn" id="cs4S">📅 Đặt hẹn & báo người ấy</button></div>`,b=>{let kind='audio';
    b.querySelectorAll('[data-cst]').forEach(x=>x.onclick=()=>{b.querySelector('#cs4T').value=loc(+x.dataset.cst)});
    b.querySelectorAll('[data-csk]').forEach(x=>x.onclick=()=>{kind=x.dataset.csk;b.querySelectorAll('[data-csk]').forEach(y=>y.classList.toggle('on',y===x))});
    b.querySelector('#cs4S').onclick=()=>{const t=new Date(b.querySelector('#cs4T').value).getTime();if(!t||t<Date.now()-60e3)return toast('Chọn một thời điểm sắp tới');const n=b.querySelector('#cs4N').value.trim();
      setState({cs440:{t,by:S.me,k:kind,n,id:uid()}},{silent:true});note4(`📅 Hẹn ${kind==='video'?'gọi video':'gọi điện'} lúc ${hm4(t)}${ymd4(new Date(t))===ymd4()?' tối nay':' ngày '+new Date(t).toLocaleDateString('vi-VN')}${n?' — '+n:''} 💗`);toast('📅 Đã hẹn — người ấy sẽ được nhắc');closeSheet()};
    const x=b.querySelector('#cs4X');if(x)x.onclick=()=>{setState({cs440:{t:0,id:''}},{silent:true});note4('📅 Mình huỷ hẹn gọi nhé, hẹn lúc khác 🙏');closeSheet()}})}
setInterval(()=>{if(!S.state)return;const c=cs4();if(!c.t||!c.id)return;const dt=c.t-Date.now();
  if(dt<=5*60e3&&dt>0&&!ls.get('cs5_'+c.id)){ls.set('cs5_'+c.id,1);toast(`📞 5 phút nữa đến giờ gọi cho ${nm(partner())}`);try{notify('📅 Sắp đến giờ gọi',`5 phút nữa gọi cho ${nm(partner())} nhé 💗`)}catch(e){}}
  if(dt<=0&&dt>-10*60e3&&!ls.get('cs0_'+c.id)){ls.set('cs0_'+c.id,1);try{notify('📞 Đến giờ gọi rồi',`Gọi cho ${nm(partner())} thôi 💗`)}catch(e){}
    if(typeof CL==='undefined'||CL.st==='off')openSheet('📞 Đến giờ gọi rồi!',`<p>Đã hẹn ${c.k==='video'?'gọi video':'gọi thoại'} với <b>${esc(nm(partner()))}</b> lúc ${hm4(c.t)}.${c.n?'<br>'+esc(c.n):''}</p><div class="row" style="gap:6px"><button class="btn" data-g4="audio" style="flex:1">📞 Gọi thoại</button><button class="btn ghost" data-g4="video" style="flex:1">🎥 Gọi video</button></div>`,b=>b.querySelectorAll('[data-g4]').forEach(x=>x.onclick=()=>{closeSheet();clStart(x.dataset.g4)}))}},15000);

/* ---------- 🛌 ngủ cùng qua cuộc gọi ---------- */
let WL4=null;
async function sleep4(on){if(on){if(typeof CL==='undefined'||CL.st!=='on')return toast('Gọi cho người ấy trước, rồi bật 🌙 Ngủ cùng');MX9.sleep=true;
    try{CL.loc.getVideoTracks().forEach(t=>t.enabled=false);CL.cam=false;clUI()}catch(e){}MX9.af=Math.min(MX9.af,.5);try{avBitrate()}catch(e){}if(!MX9.proc&&typeof avLiveSwap==='function')avLiveSwap('audio');
    try{WL4=await navigator.wakeLock.request('screen')}catch(e){}let o=document.getElementById('sl4ov');if(!o){o=document.createElement('div');o.id='sl4ov';o.className='sl4ov';document.body.appendChild(o);
      let last=0;o.addEventListener('click',()=>{const n=Date.now();if(n-last<450)sleep4(false);last=n})}
    const up=()=>{const e=document.getElementById('sl4ov');if(!e)return;e.innerHTML=`<div class="t">${hm4(Date.now())}</div><div>🌙 Đang ngủ cùng ${esc(nm(partner()))}</div><small>Video tắt · micro chỉ gửi khi có tiếng · nhạc trò chơi tắt<br>Chạm 2 lần để thoát</small>`};up();SL4.ck=setInterval(()=>{if(CL.st!=='on')return sleep4(false);up()},20000);
    toast('🛌 Ngủ ngon — cuộc gọi vẫn giữ, màn hình tối để đỡ tốn pin')}
  else{MX9.sleep=false;MX9.af=1;try{avBitrate()}catch(e){}clearInterval(SL4.ck);document.getElementById('sl4ov')?.remove();try{WL4&&WL4.release()}catch(e){}WL4=null}}
if(typeof avRemoteVol==='function')(function(){const _r=avRemoteVol;avRemoteVol=function(){const r=_r.apply(this,arguments);if(MX9.sleep){const v=document.getElementById('clRV');try{if(AVS.bsN)AVS.bsN.gain.value*=.6;else if(v)v.volume*=.6}catch(e){}}return r}})();
setInterval(()=>{const el=document.getElementById('cl413');if(!el||el.querySelector('[data-cl4=sl]'))return;const bt=el.querySelector('.cl-bt');if(!bt)return;const b=document.createElement('button');b.dataset.cl4='sl';b.setAttribute('aria-label','Ngủ cùng qua cuộc gọi');b.textContent='🌙';
  b.addEventListener('click',e=>{e.stopPropagation();sleep4(!MX9.sleep)});const end=bt.querySelector('.end');end?end.before(b):bt.appendChild(b)},900);

/* ---------- 🏠 báo đã về an toàn ---------- */
function safe4(){const t=`🏠 ${nm(S.me)} đã về đến nơi an toàn lúc ${hm4(Date.now())} — yên tâm nhé 💗`;note4(t);try{haptic([20,40,20])}catch(e){}toast('🏠 Đã báo cho '+nm(partner()));ls.set('safe440',Date.now())}

/* ---------- 💰 chi tiêu chung ---------- */
const EXC4=[['an','🍜','Ăn uống'],['di','🛵','Đi lại'],['qua','🎁','Quà'],['nha','🏠','Nhà cửa'],['vui','🎬','Giải trí'],['mua','🛒','Mua sắm'],['sk','💊','Sức khoẻ'],['khac','➕','Khác']];
function ex4L(){const o=(S.state&&S.state.ex440&&S.state.ex440.items)||{};return Object.entries(o).map(([i,x])=>({i,...x})).filter(x=>x&&!x.del&&x.a>0).sort((a,b)=>b.t-a.t)}
function ex4Net(){let n=0;ex4L().forEach(x=>{const sh=x.sp==='half'?x.a/2:x.sp==='other'?x.a:0;n+=x.by===S.me?sh:-sh});return n}
function ex4Amt(v){v=String(v||'').toLowerCase().replace(/\s/g,'').replace(/[.,](?=\d{3}\b)/g,'');let m=1;if(/tr$|triệu$/.test(v)){m=1e6;v=v.replace(/tr$|triệu$/,'')}else if(/k$|nghìn$|ngàn$/.test(v)){m=1e3;v=v.replace(/k$|nghìn$|ngàn$/,'')}const n=parseFloat(v.replace(',','.'));return n>0?Math.round(n*m):0}
function openEx4(mo){const now=new Date(),M=mo||ymd4(now).slice(0,7),L=ex4L(),LM=L.filter(x=>ymd4(new Date(x.t)).slice(0,7)===M&&x.c!=='settle'),tot=LM.reduce((a,x)=>a+x.a,0),net=ex4Net(),pt=partner();
  const byC=EXC4.map(([k,e,n])=>[e,n,LM.filter(x=>x.c===k).reduce((a,x)=>a+x.a,0)]).filter(x=>x[2]>0).sort((a,b)=>b[2]-a[2]),mx=Math.max(1,...byC.map(x=>x[2]));
  const paid=w=>LM.filter(x=>x.by===w).reduce((a,x)=>a+x.a,0),[yy,mm]=M.split('-').map(Number),shift=d=>{const x=new Date(yy,mm-1+d,1);return ymd4(x).slice(0,7)};
  openSheet('💰 Chi tiêu chung',`<div class="md-cfg ex4">
    <div class="ex4-bal ${Math.abs(net)<1?'ok':''}">${Math.abs(net)<1?'✅ Hai bạn không ai nợ ai':net>0?`${esc(nm(pt))} đang nợ bạn <b>${vnd4(net)}</b>`:`Bạn đang nợ ${esc(nm(pt))} <b>${vnd4(-net)}</b>`}${Math.abs(net)>=1?'<button class="btn ghost sm" id="ex4St">Đã thanh toán</button>':''}</div>
    <div class="lbl">➕ Ghi khoản chi</div><input id="ex4A" inputmode="decimal" placeholder="Số tiền (vd: 120k, 1,5tr, 85000)"><div class="g-chips">${EXC4.map(([k,e,n],i)=>`<button class="chip ${i===0?'on':''}" data-exc="${k}">${e} ${n}</button>`).join('')}</div>
    <div class="g-chips"><button class="chip on" data-exw="${S.me}">Tôi trả</button><button class="chip" data-exw="${pt}">${esc(nm(pt))} trả</button></div>
    <div class="g-chips"><button class="chip on" data-exs="half">➗ Chia đôi</button><button class="chip" data-exs="own">👤 Của riêng người trả</button><button class="chip" data-exs="other">🤝 Trả hộ người kia</button></div>
    <input id="ex4N" maxlength="60" placeholder="Ghi chú (vd: lẩu cuối tuần)"><button class="btn" id="ex4Add">Lưu khoản chi</button>
    <div class="row" style="justify-content:space-between;align-items:center"><button class="btn ghost sm" data-exm="${shift(-1)}">◀</button><b>Tháng ${mm}/${yy} · ${vnd4(tot)}</b><button class="btn ghost sm" data-exm="${shift(1)}">▶</button></div>
    <div class="mu sm">${esc(nm(S.me))} đã trả ${vnd4(paid(S.me))} · ${esc(nm(pt))} đã trả ${vnd4(paid(pt))}</div>
    ${byC.map(([e,n,v])=>`<div class="ex4-bar"><span>${e} ${n}</span><i style="width:${Math.round(v/mx*100)}%"></i><b>${vnd4(v)}</b></div>`).join('')||'<div class="mu sm">Tháng này chưa có khoản chi nào.</div>'}
    <div class="ex4-list">${LM.slice(0,40).map(x=>{const c=EXC4.find(y=>y[0]===x.c)||EXC4[7];return `<div class="ex4-it"><span>${c[1]}</span><div><b>${vnd4(x.a)}</b> <small>${esc(x.n||c[2])}</small><br><small class="mu">${new Date(x.t).toLocaleDateString('vi-VN')} · ${esc(nm(x.by))} trả · ${x.sp==='half'?'chia đôi':x.sp==='other'?'trả hộ':'riêng'}</small></div><button class="btn ghost sm" data-exd="${x.i}" aria-label="Xoá">✕</button></div>`}).join('')}</div></div>`,b=>{
    let cat='an',who=S.me,sp='half';const grp=(a,set)=>b.querySelectorAll(`[${a}]`).forEach(x=>x.onclick=()=>{set(x.getAttribute(a));b.querySelectorAll(`[${a}]`).forEach(y=>y.classList.toggle('on',y===x))});
    grp('data-exc',v=>cat=v);grp('data-exw',v=>who=v);grp('data-exs',v=>sp=v);
    b.querySelector('#ex4Add').onclick=()=>{const a=ex4Amt(b.querySelector('#ex4A').value);if(!a)return toast('Nhập số tiền, vd 120k');const id=uid();setState({ex440:{items:{[id]:{by:who,a,c:cat,sp,n:b.querySelector('#ex4N').value.trim(),t:Date.now()}}}},{silent:true});toast('💰 Đã lưu '+vnd4(a));try{sfx('coin')}catch(e){}openEx4(M)};
    b.querySelectorAll('[data-exm]').forEach(x=>x.onclick=()=>openEx4(x.dataset.exm));b.querySelectorAll('[data-exd]').forEach(x=>x.onclick=()=>{if(!confirm('Xoá khoản chi này?'))return;setState({ex440:{items:{[x.dataset.exd]:{del:1}}}},{silent:true});openEx4(M)});
    const st=b.querySelector('#ex4St');if(st)st.onclick=()=>{const n=ex4Net();if(Math.abs(n)<1)return;if(!confirm(`Ghi nhận ${n>0?nm(pt)+' đã trả bạn':'bạn đã trả '+nm(pt)} ${vnd4(Math.abs(n))}?`))return;
      setState({ex440:{items:{[uid()]:{by:n>0?pt:S.me,a:Math.round(Math.abs(n)),c:'settle',sp:'other',n:'Thanh toán',t:Date.now()}}}},{silent:true});toast('✅ Đã cân bằng sổ chi tiêu');openEx4(M)};
    b.querySelector('#ex4A').addEventListener('keydown',e=>{if(e.key==='Enter')b.querySelector('#ex4Add').click()})})}

/* ---------- 🔥 thử thách 21 ngày ---------- */
const CH4P=[['🌅','Dậy trước 6 giờ 30'],['💧','Uống đủ 2 lít nước'],['📖','Đọc sách 15 phút'],['🍬','Không ăn đồ ngọt'],['🚶','Đi bộ 5.000 bước'],['🛌','Ngủ trước 23 giờ'],['🔤','Học tiếng Anh 10 phút'],['📵','Không lướt mạng sau 22 giờ'],['🧘','Tập thể dục 10 phút'],['🙏','Nói lời cảm ơn nhau mỗi ngày']];
function ch4L(){const o=(S.state&&S.state.ch440&&S.state.ch440.list)||{};return Object.entries(o).map(([i,x])=>({i,...x})).filter(x=>x&&!x.del&&x.st).sort((a,b)=>b.t-a.t)}
function ch4Day(x){const a=new Date(x.st+'T00:00:00'),b=new Date(ymd4()+'T00:00:00');return Math.round((b-a)/864e5)}
function ch4Cnt(x,w){return Object.keys(((x.ck||{})[w])||{}).length}
function openCh4(){const L=ch4L(),pt=partner();
  openSheet('🔥 Thử thách 21 ngày',`<div class="md-cfg">${L.map(x=>{const d=ch4Day(x),row=w=>{const ck=(x.ck||{})[w]||{};return `<div class="ch4-row"><small>${esc(nm(w))}</small>${[...Array(21)].map((_,i)=>`<i class="${ck['d'+i]?'y':i<d?'n':i===d?'t':''}"></i>`).join('')}<b>${ch4Cnt(x,w)}/21</b></div>`},doneT=((x.ck||{})[S.me]||{})['d'+d];
    return `<div class="card flat ch4"><div class="row" style="justify-content:space-between"><b>${x.e} ${esc(x.n)}</b><button class="btn ghost sm" data-chx="${x.i}" aria-label="Xoá">✕</button></div><small class="mu">${d>20?'Đã hết 21 ngày':d<0?'Bắt đầu từ ngày mai':'Ngày '+(d+1)+'/21'}</small>${row(S.me)}${row(pt)}
      ${d>=0&&d<=20?`<button class="btn sm" data-chk="${x.i}" ${doneT?'disabled':''}>${doneT?'✅ Hôm nay đã xong':'✅ Hôm nay tôi đã làm'}</button>`:''}</div>`}).join('')||'<div class="mu sm">Chưa có thử thách nào — chọn một thói quen tốt để hai bạn cùng giữ trong 21 ngày.</div>'}
    <div class="lbl">➕ Thử thách mới (cả hai cùng làm)</div><div class="g-chips">${CH4P.map(([e,n],i)=>`<button class="chip" data-chp="${i}">${e} ${n}</button>`).join('')}</div>
    <div class="row" style="gap:6px"><input id="ch4N" maxlength="40" placeholder="Hoặc tự đặt thử thách…" style="flex:1"><button class="btn sm" id="ch4A">Bắt đầu</button></div><div class="mu sm">Đủ 21/21 ngày: mỗi người +50 xu 🪙</div></div>`,b=>{
    const mk=(e,n)=>{setState({ch440:{list:{[uid()]:{e,n,st:ymd4(),by:S.me,t:Date.now(),ck:{}}}}},{silent:true});note4(`🔥 ${nm(S.me)} rủ bạn cùng thử thách 21 ngày: ${e} ${n}`);toast('🔥 Bắt đầu thử thách!');openCh4()};
    b.querySelectorAll('[data-chp]').forEach(x=>x.onclick=()=>{const [e,n]=CH4P[+x.dataset.chp];mk(e,n)});b.querySelector('#ch4A').onclick=()=>{const n=b.querySelector('#ch4N').value.trim();if(n)mk('⭐',n)};
    b.querySelectorAll('[data-chk]').forEach(x=>x.onclick=()=>{const it=ch4L().find(y=>y.i===x.dataset.chk);if(!it)return;const d=ch4Day(it);if(d<0||d>20)return;setState({ch440:{list:{[it.i]:{ck:{[S.me]:{['d'+d]:1}}}}}},{silent:true});try{sfx('coin');haptic(15)}catch(e){}
      const it2=ch4L().find(y=>y.i===it.i);if(it2&&ch4Cnt(it2,S.me)>=21&&!ls.get('ch21_'+it.i)){ls.set('ch21_'+it.i,1);try{addCoins(50)}catch(e){}toast('🏆 Hoàn thành 21/21 ngày! +50 xu');note4(`🏆 ${nm(S.me)} đã hoàn thành thử thách 21 ngày: ${it.n}`)}else toast('✅ Giữ chuỗi tốt lắm!');openCh4()});
    b.querySelectorAll('[data-chx]').forEach(x=>x.onclick=()=>{if(!confirm('Xoá thử thách này?'))return;setState({ch440:{list:{[x.dataset.chx]:{del:1}}}},{silent:true});openCh4()})})}

/* ---------- lối vào: menu ⋯, tìm kiếm, menu 🎙️ ---------- */
const LF4=[['🏠','Báo đã về an toàn',()=>safe4(),'bao da ve an toan ve nha roi'],['💰','Chi tiêu chung',()=>openEx4(),'chi tieu chung chia tien no tien so chi tieu thang'],['🔥','Thử thách 21 ngày',()=>openCh4(),'thu thach 21 ngay thoi quen tot'],
  ['📅','Hẹn giờ gọi',()=>openCs4(),'hen gio goi lich goi dien nhac goi'],['🌙','Âm thanh ru ngủ',()=>openSl4(),'am thanh ru ngu mua song bien lua trai rung dem ngu ngon'],['🎚️','Bộ trộn âm thanh',()=>openMx9(),'bo tron am thanh']];
(function(){const _h=hud;hud=function(k){const r=_h.apply(this,arguments);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._lf4){g._lf4=1;LF4.slice(0,5).forEach(([e,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${e}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(b)})}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();LF4.slice(0,5).forEach(([e,n,f,k])=>L.push({e,n,k:norm44(k),f}));return L}})();
if(typeof cv9Menu==='function')(function(){const _m=cv9Menu;cv9Menu=function(){const r=_m.apply(this,arguments);const m=document.getElementById('cv9m');if(m&&!m.querySelector('[data-cs4]')){const c=cs4(),b=document.createElement('button');b.dataset.cs4='1';b.textContent=c.t>Date.now()?`📅 Hẹn gọi lúc ${hm4(c.t)}`:'📅 Hẹn giờ gọi';b.addEventListener('click',e=>{e.stopPropagation();m.remove();openCs4()});m.appendChild(b)}return r}})();
