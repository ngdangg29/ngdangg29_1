/* ================= 3.9: Tương tác đôi & trò chơi đôi =================
   - Cõng/bế: người cõng có nút ⬇️ Bỏ xuống, người được cõng có 🙋 Xin xuống; nắm tay có 🤝 Buông tay. Hai máy cùng nhả ngay, không còn kẹt.
   - 5 trò chơi đôi thời gian thực: Oẳn tù tì, Bạn chọn gì, Tâm đầu ý hợp, Ai nhanh tay hơn, Thẻ thử thách tình yêu.
   - Tab Trò chơi: tìm kiếm, lọc theo nhóm, “Chơi gần đây”, ⭐ yêu thích. */
/* ---------- 1. cõng / bế / nắm tay: buông ra chủ động ---------- */
function sendIx(k,extra){const me=LV.me;if(!me)return;me.ix={k,id:uid(),to:partner(),...(extra||{})};livePublish3D(true)}
function dropCarry(){const me=LV.me;if(!me)return;const k=me.link;me.link='';W.target=null;sendIx('drop');bubble3D(me,k==='hand'?'🤝':'⬇️',1500);toast(k==='hand'?'🤝 Đã buông tay':`⬇️ Đã đặt ${nm(partner())} xuống`);sfx('tap');livePublish3D(true)}
function getDown(){const k=W.link&&W.link.k;if(!k)return;const me=LV.me;endLink(k==='hand'?'🤝 Đã buông tay':'🙋 Đã xuống');if(me.act==='sit'){me.act='';me.seatY=null}sendIx('down');livePublish3D(true)}
(function(){const _g=gotIx3D;gotIx3D=function(ix){
  if(ix.k==='drop'){if(W.link){const k=W.link.k;endLink(k==='hand'?`🤝 ${nm(partner())} đã buông tay`:`⬇️ ${nm(partner())} đã đặt bạn xuống`);const me=LV.me;if(me&&me.act==='sit'&&(k==='piggy'||k==='carry')){me.act='';me.seatY=null}}return}
  if(ix.k==='down'){const me=LV.me;if(me&&me.link){me.link='';toast(`🙋 ${nm(partner())} đã xuống`);livePublish3D(true)}return}
  return _g(ix)}})();
function linkPill(){const w=W.wrap;if(!w||!LV.me)return;let el=w.querySelector('#linkPill');const me=LV.me,p=LV.pt,L=W.link;
  let html='';
  if(me.link==='piggy'||me.link==='carry')html=`<span>${me.link==='piggy'?'🎒 Đang cõng':'👐 Đang bế'} ${esc(nm(partner()))}</span><button data-lk="drop">⬇️ Bỏ xuống</button>`;
  else if(me.link==='hand')html=`<span>🤝 Đang nắm tay</span><button data-lk="drop">Buông tay</button>`;
  else if(L&&(L.k==='piggy'||L.k==='carry'))html=`<span>${L.k==='piggy'?'🎒 Được cõng':'👐 Được bế'}</span><button data-lk="down">🙋 Xin xuống</button>`;
  else if(L&&L.k==='hand')html=`<span>🤝 Đang nắm tay</span><button data-lk="down">Buông tay</button>`;
  else if(L&&(L.k==='slow'||L.k==='cuddle'))html=`<span>${L.k==='slow'?'🕺 Đang khiêu vũ':'🛌 Đang ôm ngủ'}</span><button data-lk="down">Dừng</button>`;
  if(!html){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='linkPill';el.className='link-pill';w.appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest('[data-lk]');if(!b)return;e.stopPropagation();
    if(b.dataset.lk==='drop')dropCarry();else{const k=W.link&&W.link.k;if(k==='slow'||k==='cuddle'){standUp();endLink()}else getDown()}linkPill()})}
  el.hidden=false;if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}}
let lkT=0;W.ticks.push(dt=>{lkT+=dt;if(lkT>.25){lkT=0;linkPill()}
  /* tự gỡ trạng thái kẹt: người ấy offline hoặc cách quá xa */
  const me=LV.me;if(me&&me.link&&me.link!=='carried'&&(!LV.ptPrev||!ptOn(LV.ptPrev))){me.link=''}});

/* ---------- 2. trò chơi đôi thời gian thực ---------- */
const WYR=[['Đi biển','Lên núi'],['Ăn phở','Ăn bún chả'],['Xem phim ở nhà','Ra rạp'],['Mùa hè','Mùa đông'],['Trà sữa','Cà phê'],['Nuôi mèo','Nuôi chó'],['Du lịch trong nước','Du lịch nước ngoài'],['Dậy sớm','Thức khuya'],
 ['Nhận thư tay','Nhận hoa'],['Hẹn hò buổi sáng','Hẹn hò buổi tối'],['Nấu ăn cùng nhau','Đi ăn ngoài'],['Ngồi xe máy chở nhau','Đi bộ dạo phố'],['Tiệc đông người','Hai đứa yên tĩnh'],['Ngọt','Cay'],
 ['Chụp ảnh thật nhiều','Ngắm cảnh không chụp'],['Kỷ niệm bất ngờ','Kỷ niệm lên kế hoạch'],['Nhà phố','Nhà vườn'],['Đọc sách','Chơi game'],['Hát karaoke','Đi xem ca nhạc'],['Mưa nằm nghe nhạc','Nắng đi dã ngoại'],
 ['Một tuần không điện thoại','Một tuần không đồ ngọt'],['Biết trước tương lai','Quay lại quá khứ'],['Nói “thương” mỗi ngày','Ôm mỗi ngày'],['Đi phượt xe máy','Đi tour thoải mái'],['Lẩu','Nướng'],['Kem','Bánh ngọt'],
 ['Ngủ nướng cuối tuần','Dậy sớm đi chợ'],['Nhắn tin','Gọi điện'],['Quà handmade','Quà mua sẵn'],['Cắm trại','Khách sạn'],['Ngắm bình minh','Ngắm hoàng hôn'],['Nhạc ballad','Nhạc sôi động'],
 ['Một ngày ở công viên giải trí','Một ngày ở spa'],['Đi chợ đêm','Đi trung tâm thương mại'],['Làm bánh','Trồng cây'],['Phim kinh dị','Phim tình cảm'],['Tóc ngắn','Tóc dài'],['Áo đôi','Giày đôi'],
 ['Sống ở thành phố','Sống ở quê'],['Có 1 tỷ ngay','Có thêm 10 năm tuổi trẻ'],['Đọc được suy nghĩ','Tàng hình'],['Nhảy dù','Lặn biển'],['Bữa sáng trên giường','Bữa tối dưới nến'],['Tết ở nhà nội','Tết đi du lịch'],
 ['Cãi nhau làm lành ngay','Để mai bình tĩnh nói'],['Ăn sáng bánh mì','Ăn sáng xôi'],['Đạp xe đôi','Chèo thuyền đôi'],['Nhìn sao','Nghe mưa'],['Ở nhà gối ôm','Ra ngoài đi dạo'],['Tình yêu sét đánh','Lâu ngày sinh tình']];
const MIND=[['Tối nay ăn gì?',['🍜 Phở/bún','🍕 Pizza','🍲 Lẩu','🍣 Sushi']],['Cuối tuần đi đâu?',['🏞️ Công viên','🎬 Rạp phim','🛍️ Mua sắm','🏠 Ở nhà']],['Màu của tình yêu?',['❤️ Đỏ','💗 Hồng','💜 Tím','💙 Xanh']],
 ['Thú cưng nên nuôi?',['🐱 Mèo','🐶 Chó','🐰 Thỏ','🐹 Hamster']],['Quà dễ thương nhất?',['💐 Hoa','🧸 Gấu bông','💌 Thư tay','🍫 Socola']],['Đồ uống hợp hẹn hò?',['🧋 Trà sữa','☕ Cà phê','🥤 Sinh tố','🍵 Trà']],
 ['Chuyến đi mơ ước?',['🗼 Paris','🗻 Nhật Bản','🏝️ Maldives','🏔️ Sa Pa']],['Thời điểm lãng mạn nhất?',['🌅 Bình minh','🌇 Hoàng hôn','🌙 Nửa đêm','🌧️ Trời mưa']],['Món tráng miệng?',['🍦 Kem','🍰 Bánh kem','🍮 Flan','🍧 Chè']],
 ['Mùa đẹp nhất?',['🌸 Xuân','☀️ Hạ','🍂 Thu','❄️ Đông']],['Thể loại phim?',['😂 Hài','💕 Tình cảm','👻 Kinh dị','🚀 Hành động']],['Nếu có 1 ngày nghỉ?',['😴 Ngủ','🎮 Chơi game','🚗 Đi chơi','📚 Đọc sách']],
 ['Bữa sáng?',['🥖 Bánh mì','🍚 Xôi','🍜 Phở','🥣 Ngũ cốc']],['Kiểu hẹn hò?',['🍽️ Ăn tối','🎡 Công viên','🏕️ Cắm trại','🎤 Karaoke']],['Con vật giống người ấy nhất?',['🐱 Mèo','🐶 Cún','🐼 Gấu trúc','🐰 Thỏ']],
 ['Tên con đầu lòng bắt đầu bằng?',['A–D','E–K','L–P','Q–Z']],['Số con mong muốn?',['1','2','3','Tuỳ duyên']],['Nhà tương lai có?',['🏊 Hồ bơi','🌳 Vườn','📚 Thư viện','🎮 Phòng game']],
 ['Bài hát của hai đứa nên là?',['🎸 Ballad','🎹 Piano','🎧 Lo-fi','🎤 Pop']],['Nếu trúng số sẽ?',['✈️ Du lịch','🏠 Mua nhà','💼 Kinh doanh','🏦 Tiết kiệm']]];
const DARES=['Khen người ấy 3 điều thật lòng','Gửi một tấm ảnh selfie mặt hài nhất','Hát 1 đoạn bài hát hai đứa thích (gửi tin thoại)','Kể kỷ niệm đầu tiên bạn nhớ về người ấy','Gọi video 5 phút không cầm điện thoại lên mặt',
 'Viết 1 bài thơ 4 câu tặng người ấy','Gửi 10 sticker liên tiếp','Kể 1 bí mật nhỏ chưa từng nói','Đặt biệt danh mới cho người ấy','Nói “thương” bằng 3 thứ tiếng','Vẽ chân dung người ấy trong 1 phút',
 'Gửi bài hát làm bạn nhớ tới người ấy','Kể điều bạn biết ơn người ấy hôm nay','Bắt chước giọng người ấy (tin thoại)','Lên kế hoạch buổi hẹn tiếp theo trong 2 phút','Chụp bầu trời chỗ bạn gửi người ấy',
 'Nhắn 1 lời hứa nhỏ cho tuần này','Kể giấc mơ gần nhất','Chọn món người ấy sẽ ăn tối nay','Gửi 1 ảnh cũ của hai đứa và kể lại','Làm 10 cái hít đất/squat tặng người ấy','Nhảy 15 giây gửi video',
 'Kể 3 thói quen dễ thương của người ấy','Đọc 1 đoạn sách bằng giọng truyền cảm','Ôm gối thật chặt và gửi ảnh “ôm từ xa”','Gửi lời chúc ngủ ngon sớm 1 tiếng','Nói 1 điều muốn hai đứa cùng thay đổi',
 'Tả người ấy bằng 3 emoji','Kể lần bạn ghen nhất','Đặt lịch hẹn gọi điện tối mai','Gửi 1 tin nhắn sến nhất có thể','Pha 1 cốc nước và “mời” người ấy qua ảnh','Chọn trang phục cho buổi hẹn tới của người ấy',
 'Hứa nấu 1 món cho người ấy lần gặp tới','Kể điều bạn thích nhất ở giọng nói người ấy','Cùng nhau đếm ngược đến ngày gặp tiếp theo','Kể 1 câu chuyện cười','Gửi ảnh góc làm việc/học của bạn',
 'Nói tên 5 món người ấy thích ăn','Tặng người ấy 100 xu trong app 💸'];
const DUO={k:'',tm:null,goT:0,pressed:false,lastId:''};
function duoS(g){return (S.state.duo||{})[g]||{}}
function duoSet(g,p){setState({duo:{[g]:p}},{silent:true})}
function duoHere(g){const h=(duoS(g).here||{})[partner()];return h&&Date.now()-h<20e3}
function duoNew(g,extra){const id=uid();duoSet(g,{id,picks:null,t:Date.now(),by:S.me,...extra});return id}
const DUOG={
  rps:{n:'Oẳn tù tì',e:'✊',d:'Cùng ra tay — thắng 3 ván trước là vô địch',
    q:()=>({}),opts:()=>[['r','✊ Búa'],['p','✋ Bao'],['s','✌️ Kéo']],
    res:(a,b)=>a===b?0:((a==='r'&&b==='s')||(a==='s'&&b==='p')||(a==='p'&&b==='r'))?1:-1},
  wyr:{n:'Bạn chọn gì?',e:'🤔',d:'Cùng chọn 1 trong 2 — xem hai đứa hợp nhau bao nhiêu',q:()=>({q:Math.floor(Math.random()*WYR.length)}),opts:s=>WYR[s.q||0].map((x,i)=>[String(i),x])},
  mind:{n:'Tâm đầu ý hợp',e:'💞',d:'Đoán ý nhau — chọn trùng nhau được điểm',q:()=>({q:Math.floor(Math.random()*MIND.length)}),opts:s=>MIND[s.q||0][1].map((x,i)=>[String(i),x]),title:s=>MIND[s.q||0][0]},
  react:{n:'Ai nhanh tay hơn',e:'⚡',d:'Chờ chữ BẤM! hiện lên rồi chạm thật nhanh — bấm sớm là thua',q:()=>({delay:2000+Math.floor(Math.random()*3500)})},
};
function openDuo(g){const G=DUOG[g];DUO.k=g;DUO.lastId='';const pt=partner();
  const html=`<div class="duo-top"><span class="mu sm" id="duoWho"></span><span class="sp"></span><b id="duoSc"></b></div><div class="duo-stage" id="duoStage"></div>
    <div class="row" style="gap:6px"><button class="btn ghost sm" id="duoNew">🔄 Ván mới</button><button class="btn ghost sm" id="duoInv">📣 Rủ ${esc(nm(pt))}</button><span class="sp"></span><span class="mu sm">${esc(G.d)}</span></div>`;
  openSheet(`${G.e} ${G.n}`,html,()=>{GC.on=true;const s=duoS(g);if(!s.id||Date.now()-(s.t||0)>6*3600e3)duoNew(g,{...G.q(),sc:{A:0,B:0},m:0,n:0});
    $('#duoNew').onclick=()=>{duoNew(g,{...G.q()});DUO.lastId=''};$('#duoInv').onclick=()=>gInvite(G.n,G.e);duoTick(true)})}
function duoTick(force){const g=DUO.k;if(!g||!document.getElementById('duoStage')){DUO.k='';return}const G=DUOG[g],s=duoS(g),me=S.me,pt=partner(),pk=s.picks||{},mine=pk[me],their=pk[pt];
  const hb=(s.here||{})[me];if(!hb||Date.now()-hb>8e3)duoSet(g,{here:{[me]:Date.now()}});
  $('#duoWho').innerHTML=duoHere(g)?`🟢 ${esc(nm(pt))} đang chơi cùng`:`⚪ ${esc(nm(pt))} chưa vào — bấm 📣 Rủ`;
  const sc=s.sc||{A:0,B:0};$('#duoSc').textContent=g==='rps'||g==='react'?`${nm(me)} ${sc[me]||0} – ${sc[pt]||0} ${nm(pt)}`:`💞 Hợp nhau ${s.m||0}/${s.n||0}`;
  const st=$('#duoStage'),key=JSON.stringify([s.id,pk,s.q]);if(!force&&st.dataset.k===key&&g!=='react')return;st.dataset.k=key;
  const both=mine!=null&&their!=null;
  if(g==='react'){duoReact(st,s,mine,their,both);return}
  const opts=G.opts(s),lab=v=>(opts.find(o=>o[0]===v)||[,'?'])[1];
  const title=G.title?G.title(s):g==='wyr'?'Bạn chọn cái nào?':'Ra tay nào!';
  if(!both){st.innerHTML=`<h3>${esc(title)}</h3><div class="duo-opts">${opts.map(([v,l])=>`<button class="duo-o ${mine===v?'on':''}" data-o="${v}" ${mine!=null?'disabled':''}>${esc(l)}</button>`).join('')}</div>
      <p class="mu sm">${mine!=null?`Bạn đã chọn — chờ ${esc(nm(pt))}…`:their!=null?`${esc(nm(pt))} đã chọn xong, tới lượt bạn!`:'Hai bạn cùng chọn, chọn xong mới lộ đáp án.'}</p>`;
    st.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{duoSet(g,{picks:{[me]:b.dataset.o}});sfx('tap');duoDone(g)});return}
  let msg='';if(g==='rps'){const r=G.res(mine,their);msg=r>0?'🎉 Bạn thắng ván này!':r<0?`😝 ${esc(nm(pt))} thắng ván này!`:'🤝 Hoà!'}
  else msg=mine===their?'💞 Trùng ý nhau! Hợp ghê':'🙈 Khác nhau rồi — kể cho nhau nghe lý do đi';
  st.innerHTML=`<h3>${esc(title)}</h3><div class="duo-rev"><div><small>${esc(nm(me))}</small><b>${esc(lab(mine))}</b></div><div class="vs">VS</div><div><small>${esc(nm(pt))}</small><b>${esc(lab(their))}</b></div></div><p class="duo-msg">${msg}</p><button class="btn" id="duoNext">▶️ Ván tiếp</button>`;
  $('#duoNext').onclick=()=>{duoNew(g,G.q());DUO.lastId=''};
  if(DUO.lastId!==s.id){DUO.lastId=s.id;if(g==='rps'&&G.res(mine,their)>0||g!=='rps'&&mine===their){sfx('coin');onceDay('duo_'+g,()=>{addCoins(15);toast('Chơi đôi vui ghê +15🪙')})}}}
/* chấm điểm: người chọn sau cùng cập nhật điểm (chỉ 1 máy ghi) */
function duoDone(g){setTimeout(()=>{const s=duoS(g),pk=s.picks||{},me=S.me,pt=partner();if(pk[me]==null||pk[pt]==null||s.scored===s.id)return;const sc={...(s.sc||{A:0,B:0})};
  if(g==='rps'){const r=DUOG.rps.res(pk[me],pk[pt]);if(r>0)sc[me]=(sc[me]||0)+1;else if(r<0)sc[pt]=(sc[pt]||0)+1;duoSet(g,{sc,scored:s.id})}
  else if(g==='react'){const a=+pk[me],b=+pk[pt],w=a<0&&b<0?null:a<0?pt:b<0?me:a<b?me:b<a?pt:null;if(w)sc[w]=(sc[w]||0)+1;duoSet(g,{sc,scored:s.id})}
  else duoSet(g,{m:(s.m||0)+(pk[me]===pk[pt]?1:0),n:(s.n||0)+1,scored:s.id})},350)}
function duoReact(st,s,mine,their,both){const me=S.me,pt=partner();
  if(both){const a=+mine,b=+their,f=v=>v<0?'Bấm sớm ❌':v+' ms';const w=a<0&&b<0?'Cả hai bấm sớm 😅':a<0?`${nm(pt)} thắng!`:b<0?'Bạn thắng!':a<b?'⚡ Bạn nhanh hơn!':b<a?`⚡ ${nm(pt)} nhanh hơn!`:'Hoà!';
    if(st.dataset.done!==s.id){st.dataset.done=s.id;st.innerHTML=`<div class="duo-rev"><div><small>${esc(nm(me))}</small><b>${f(a)}</b></div><div class="vs">VS</div><div><small>${esc(nm(pt))}</small><b>${f(b)}</b></div></div><p class="duo-msg">${esc(w)}</p><button class="btn" id="duoNext">▶️ Ván tiếp</button>`;
      $('#duoNext').onclick=()=>duoNew('react',DUOG.react.q())}return}
  if(mine!=null){if(st.dataset.wait!==s.id){st.dataset.wait=s.id;st.innerHTML=`<div class="duo-react wait">✅ ${mine<0?'Bấm sớm rồi!':mine+' ms'}<small>Chờ ${esc(nm(pt))}…</small></div>`}return}
  if(st.dataset.run===s.id)return;st.dataset.run=s.id;clearTimeout(DUO.tm);DUO.goT=0;
  st.innerHTML=`<div class="duo-react" id="rx">⏳ Chuẩn bị…<small>Chạm khi màn hình chuyển xanh</small></div>`;const rx=$('#rx');
  DUO.tm=setTimeout(()=>{if(!rx.isConnected)return;DUO.goT=performance.now();rx.className='duo-react go';rx.innerHTML='BẤM!';try{tone(880,.12,'square',.05)}catch(e){}},s.delay||3000);
  rx.onpointerdown=e=>{e.preventDefault();if(duoS('react').picks&&duoS('react').picks[me]!=null)return;const v=DUO.goT?Math.round(performance.now()-DUO.goT):-1;clearTimeout(DUO.tm);duoSet('react',{picks:{[me]:v}});duoDone('react');haptic&&haptic(15)}}
setInterval(()=>{if(DUO.k)duoTick(false)},500);
/* thẻ thử thách */
function openDares(){const st=S.state.dare||{},cur=st.i!=null?DARES[st.i]:null,done=st.done||0;
  openSheet('🎴 Thẻ thử thách tình yêu',`<div class="dare-card ${cur?'':'back'}" id="dCard">${cur?`<small>${esc(nm(st.by))} rút cho ${esc(nm(st.to))}</small><b>${esc(cur)}</b>`:'<b>🎴</b><small>Rút một thẻ cho người ấy</small>'}</div>
    <div class="row" style="gap:8px"><button class="btn" id="dDraw" style="flex:1">🎴 Rút thẻ cho ${esc(nm(partner()))}</button>${cur&&st.to===S.me&&!st.ok?'<button class="btn mint" id="dOk" style="flex:1">✅ Mình làm xong</button>':''}</div>
    <p class="mu sm" style="margin:0">${cur?(st.ok?`✅ ${esc(nm(st.to))} đã hoàn thành!`:`Chờ ${esc(nm(st.to))} làm thử thách…`):''} Đã hoàn thành ${done} thử thách cùng nhau.</p>`,()=>{GC.on=true;
    $('#dDraw').onclick=()=>{const i=Math.floor(Math.random()*DARES.length);setState({dare:{i,by:S.me,to:partner(),ok:false,t:Date.now()}},{silent:true});sendNote(`🎴 Thử thách cho ${nm(partner())}: “${DARES[i]}”`);setTimeout(openDares,60)};
    const ok=$('#dOk');if(ok)ok.onclick=()=>{setState({dare:{ok:true,done:done+1}},{silent:true});addCoins(20);sfx('fanfare');toast('Hoàn thành thử thách +20🪙');sendNote(`✅ Mình đã làm xong thử thách: “${cur}”`);setTimeout(openDares,60)}})}
Object.entries(DUOG).forEach(([k,G])=>addGame({grp:'Tương tác đôi',e:G.e,n:G.n,sub:()=>{const s=duoS(k);return duoHere(k)?'🟢 Người ấy đang chơi':G.d.split('—')[0]},open:()=>openDuo(k)}));
addGame({grp:'Tương tác đôi',e:'🎴',n:'Thẻ thử thách tình yêu',sub:()=>{const d=S.state.dare||{};return d.to===S.me&&!d.ok&&d.i!=null?'🔔 Bạn có thử thách mới':`${DARES.length} thẻ`},open:openDares});
/* ---------- 3. tab Trò chơi: tìm kiếm, lọc nhóm, gần đây, yêu thích ---------- */
function gRecent(){return ls.get('gRecent',[])}function gFav(){return ls.get('gFav',[])}
GAMES31.forEach(g=>{const _o=g.open;g.open=function(){ls.set('gRecent',[g.n,...gRecent().filter(x=>x!==g.n)].slice(0,8));return _o.apply(this,arguments)}});
(function(){const _v=viewGames;viewGames=function(m){_v(m);const box=m.querySelector('.g31');if(!box||m.querySelector('#gTools'))return;
  const grps=[...new Set(GAMES31.map(g=>g.grp))],t=document.createElement('div');t.id='gTools';t.className='g-tools';
  const chip=(k,l)=>`<button class="chip ${(ls.get('gGrp','')===k)?'on':''}" data-gg="${esc(k)}">${esc(l)}</button>`;
  const rc=gRecent().map(n=>GAMES31.find(g=>g.n===n)).filter(Boolean),fv=gFav().map(n=>GAMES31.find(g=>g.n===n)).filter(Boolean);
  const strip=(L,title)=>L.length?`<div class="lbl">${title}</div><div class="g-strip">${L.map(g=>`<button data-gq="${GAMES31.indexOf(g)}"><span>${g.e}</span><small>${esc(g.n)}</small></button>`).join('')}</div>`:'';
  t.innerHTML=`<input id="gSearch" type="search" placeholder="🔎 Tìm trò chơi… (${GAMES31.length} trò)" autocomplete="off"><div class="g-chips">${chip('','Tất cả')}${chip('fav','⭐ Yêu thích')}${grps.map(g=>chip(g,g)).join('')}</div>${strip(fv,'⭐ Yêu thích')}${strip(rc,'🕘 Chơi gần đây')}`;
  box.before(t);t.querySelectorAll('[data-gq]').forEach(b=>b.onclick=()=>GAMES31[+b.dataset.gq].open());
  /* ngôi sao yêu thích trên từng thẻ */
  box.querySelectorAll('[data-g31]').forEach(b=>{const g=GAMES31[+b.dataset.g31],s=document.createElement('i');s.className='g-star'+(gFav().includes(g.n)?' on':'');s.textContent='★';s.title='Yêu thích';
    s.onclick=e=>{e.stopPropagation();const f=gFav(),on=f.includes(g.n);ls.set('gFav',on?f.filter(x=>x!==g.n):[g.n,...f]);s.classList.toggle('on',!on);toast(on?'Đã bỏ yêu thích':'⭐ Đã thêm vào yêu thích')};b.appendChild(s)});
  const apply=()=>{const q=($('#gSearch').value||'').trim().toLowerCase(),grp=ls.get('gGrp','');box.querySelectorAll('.card').forEach(c=>{let any=false;const title=(c.querySelector('b')||{}).textContent||'';
    c.querySelectorAll('[data-g31]').forEach(b=>{const g=GAMES31[+b.dataset.g31];const ok=(!q||g.n.toLowerCase().includes(q))&&(!grp||(grp==='fav'?gFav().includes(g.n):g.grp===grp));b.hidden=!ok;any=any||ok});c.hidden=!any})};
  $('#gSearch').oninput=apply;t.querySelectorAll('[data-gg]').forEach(b=>b.onclick=()=>{ls.set('gGrp',b.dataset.gg);t.querySelectorAll('[data-gg]').forEach(x=>x.classList.toggle('on',x===b));apply()});apply()}})();
