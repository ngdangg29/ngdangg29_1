/* ================= MINI GAME ================= */
let G={stop:null,cur:null,know:{view:'list'}};
function stopGames(){if(G.stop){G.stop();G.stop=null}S.busy=false}
function bestOf(g){const b=S.state.best[g]||{};return b}
function setBest(g,score,lowerBetter){const b=bestOf(g)[S.me];if(b==null||(lowerBetter?score<b:score>b)){setState({best:{[g]:{[S.me]:score}}},{silent:true});return true}return false}
function viewGames(m){
  const keep=(['caro','know','ludo','draw'].includes(G.cur))?G.cur:null,keepKnow=G.know;
  stopGames();G.cur=null;
  const bm=bestOf('memory'),bc=bestOf('catch'),c=S.caro,sc=(c&&c.score)||{A:0,B:0};
  const waitMe=S.quizzes.filter(q=>q.from===partner()&&!q.ans).length;
  const myTurn=c&&!c.win&&c.turn===S.me;
  m.innerHTML=`<h2 style="font-size:24px">Trò chơi đôi ta</h2>
  <div class="games">
    <button class="gcard" data-g="caro"><b>⭕</b><h3>Cờ caro đôi${myTurn?' <span class="pill">Đến lượt bạn</span>':''}</h3><span class="mu sm">Chơi cùng người ấy, 5 quân liền là thắng. Thắng +30 🪙</span><span class="sm">Tỉ số: ${esc(nm('A'))} ${sc.A||0} – ${sc.B||0} ${esc(nm('B'))}</span></button>
    <button class="gcard" data-g="know"><b>🧠</b><h3>Ai hiểu ai hơn${waitMe?` <span class="pill">${waitMe} bộ chờ bạn</span>`:''}</h3><span class="mu sm">Ra câu đố về bản thân, người kia đoán. Đúng mỗi câu +10 🪙</span><span class="sm">${knowScoreLine()}</span></button>
    <button class="gcard" data-g="memory"><b>🃏</b><h3>Lật thẻ tình yêu</h3><span class="mu sm">Ghép 8 cặp thẻ. Ít lượt = nhiều xu (tới 50 🪙)</span><span class="sm">Kỷ lục: ${esc(nm('A'))} ${bm.A??'–'} · ${esc(nm('B'))} ${bm.B??'–'} lượt</span></button>
    <button class="gcard" data-g="catch"><b>🧺</b><h3>Hứng tim</h3><span class="mu sm">Hứng ❤️, né 💔. Điểm ÷2 = xu (tới 60 🪙)</span><span class="sm">Kỷ lục: ${esc(nm('A'))} ${bc.A??'–'} · ${esc(nm('B'))} ${bc.B??'–'}</span></button>
    <button class="gcard" data-g="quiz"><b>💬</b><h3>Câu hỏi yêu thương</h3><span class="mu sm">Bốc thẻ câu hỏi để hai bạn hiểu nhau hơn. +5 🪙/ngày</span></button>
    <button class="gcard" data-g="wheel"><b>🎡</b><h3>Vòng quay hẹn hò</h3><span class="mu sm">Không biết đi đâu? Quay để chọn buổi hẹn.</span></button>
    <button class="gcard" data-g="ludo"><b>🐎</b><h3>Cờ cá ngựa đôi${S.ludo&&!S.ludo.win&&S.ludo.turn===S.me?' <span class="pill">Đến lượt bạn</span>':''}</h3><span class="mu sm">Gieo xúc xắc, đá quân, về đích trước. Thắng +40 🪙</span></button>
    <button class="gcard" data-g="draw"><b>🎨</b><h3>Vẽ & đoán hình${S.draw&&!S.draw.win&&S.draw.drawer!==S.me?' <span class="pill">Đoán ngay</span>':''}</h3><span class="mu sm">Một người vẽ, người kia đoán theo thời gian thực. +30 🪙</span></button>
    <button class="gcard" data-g="trivia"><b>🧩</b><h3>Đố vui theo chủ đề</h3><span class="mu sm">Việt Nam, ẩm thực, phim nhạc, tình yêu… so điểm với nhau.</span></button>
    <button class="gcard" data-g="race"><b>🏁</b><h3>Đua vượt vòng 3D</h3><span class="mu sm">Chạy, nhảy qua các vòng trong thị trấn, so thời gian.</span></button>
    <button class="gcard" data-g="chal"><b>🎯</b><h3>Thử thách cặp đôi</h3><span class="mu sm">Mỗi ngày một thử thách, cả hai làm +80 🪙</span></button>
    <button class="gcard" data-g="board"><b>🏆</b><h3>Bảng xếp hạng</h3><span class="mu sm">Ai thắng nhiều hơn?</span></button>
    <button class="gcard" data-g="music"><b>🎤</b><h3>Nhạc của hai đứa</h3><span class="mu sm">Danh sách bài hát, hát cùng nhau.</span></button>
  </div>
  <div id="gameArea"></div>`;
  m.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>openGame(b.dataset.g));
  if(keep){openGame(keep,true);if(keep==='know'&&keepKnow&&keepKnow.view==='result'){G.know=keepKnow;gKnow($('#gameArea'))}}
}
function openGame(g,noScroll){
  stopGames();G.cur=g;if(g==='know')G.know={view:'list'};
  if(g==='race'){G.cur=null;S.tab='house';ls.set('tab','house');render();setTimeout(()=>{const me=LV.me;if(me){me.x=0;me.z=46;me.fl=0}startRace()},W.ready?100:2500);return}
  if(g==='chal'){G.cur=null;openChallenge();return}if(g==='board'){G.cur=null;openBoard();return}if(g==='music'){G.cur=null;openMusic();return}
  ({memory:gMemory,catch:gCatch,quiz:gQuiz,wheel:gWheel,caro:gCaro,know:gKnow,ludo:gLudo,draw:gDraw,trivia:a=>gTrivia(a)})[g]($('#gameArea'));
  if(!noScroll)$('#gameArea').scrollIntoView({behavior:'smooth',block:'start'});
}
function refreshGamePanel(){
  if(S.tab!=='games'||!S.state||!S.me)return;const a=$('#gameArea');if(!a)return;
  if(G.cur==='caro')gCaro(a);
  else if(G.cur==='ludo')gLudo(a);
  else if(G.cur==='draw')gDraw(a);
  else if(G.cur==='know'&&G.know.view==='list')gKnow(a);
  else if(!G.cur)requestRender();
}
function closeGame(a){stopGames();G.cur=null;a.innerHTML=''}

/* ---- Cờ caro 10x10, đồng bộ qua tài liệu games/caro ---- */
const CN=10;
function caroNew(){
  const c=S.caro,x=c?(c.x==='A'?'B':'A'):'A';
  const d={b:'.'.repeat(CN*CN),x,turn:x,win:'',line:[],last:-1,score:(c&&c.score)||{A:0,B:0},t:Date.now()};
  S.caro=d;S.B.doc('games/caro').set(d).catch(()=>toast('Chưa lưu được ván mới'));gCaro($('#gameArea'));
}
function caroWin(b,i,s){const r=Math.floor(i/CN),c=i%CN;
  for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const cells=[i];for(const k of [1,-1]){let rr=r+dr*k,cc=c+dc*k;while(rr>=0&&rr<CN&&cc>=0&&cc<CN&&b[rr*CN+cc]===s){cells.push(rr*CN+cc);rr+=dr*k;cc+=dc*k}}if(cells.length>=5)return cells}return null}
function caroMove(i){
  const c=S.caro;if(!c||c.win||c.turn!==S.me||c.b[i]!=='.')return;
  const sym=c.x===S.me?'X':'O',b=c.b.slice(0,i)+sym+c.b.slice(i+1),line=caroWin(b,i,sym);
  const patch={b,turn:partner(),last:i,t:Date.now()};
  if(line){patch.win=S.me;patch.line=line;patch.score={A:c.score.A||0,B:c.score.B||0,[S.me]:(c.score[S.me]||0)+1};addCoins(30);toast('Bạn thắng! +30 🪙');floatAt(innerWidth/2,innerHeight/2,'🏆',8)}
  else if(!b.includes('.'))patch.win='draw';
  S.caro={...c,...patch};S.B.doc('games/caro').update(patch).catch(()=>toast('Chưa gửi được nước đi'));gCaro($('#gameArea'));
}
function caroNotify(prev){
  const c=S.caro;if(!c||!prev||!S.state||!S.me)return;
  if(c.turn===S.me&&prev.turn!==S.me&&!c.win){notify('Cờ caro ⭕',`${nm(partner())} đã đi, đến lượt bạn!`);if(!(S.tab==='games'&&G.cur==='caro'))toast(`⭕ ${nm(partner())} đã đi, đến lượt bạn`)}
  if(c.win&&c.win===partner()&&!prev.win){toast(`${nm(partner())} thắng ván caro rồi 😝`);notify('Cờ caro ⭕',`${nm(partner())} thắng ván này!`)}
}
function gCaro(a){
  if(!a)return;G.cur='caro';const c=S.caro;
  const head=`<div class="row"><h3>⭕ Cờ caro đôi</h3><span class="sp"></span><button class="btn ghost sm" id="gx">Đóng</button></div>`;
  if(!c){a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px">${head}<p class="mu sm" style="margin:0">Chưa có ván nào. Bắt đầu rồi rủ ${esc(nm(partner()))} vào chơi nhé — mỗi người đi khi đến lượt, không cần online cùng lúc.</p><button class="btn" id="cnew">Bắt đầu ván mới</button></section>`;
    $('#gx').onclick=()=>closeGame(a);$('#cnew').onclick=caroNew;return}
  const mySym=c.x===S.me?'X':'O',icon=s=>s==='X'?'❌':s==='O'?'⭕':'';
  const st=c.win==='draw'?'Hòa rồi!':c.win?(c.win===S.me?'Bạn thắng 🎉':`${esc(nm(c.win))} thắng`):c.turn===S.me?`Đến lượt bạn (${icon(mySym)})`:`Chờ ${esc(nm(partner()))} đi…`;
  const line=new Set(c.line||[]);
  a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:10px">${head}
    <div class="row sm"><b>${st}</b><span class="sp"></span><span class="mu">${esc(nm('A'))} ${c.score.A||0} – ${c.score.B||0} ${esc(nm('B'))}</span></div>
    <div class="caro" role="grid" aria-label="Bàn cờ caro">${[...c.b].map((s,i)=>`<button data-c="${i}" class="${i===c.last?'last':''} ${line.has(i)?'win':''}" aria-label="Ô ${i+1}${s!=='.'?' '+s:''}" ${s!=='.'||c.win||c.turn!==S.me?'tabindex="-1"':''}>${icon(s)}</button>`).join('')}</div>
    <div class="row"><span class="mu sm">Bạn là ${icon(mySym)} · ${icon('X')} đi trước</span><span class="sp"></span><button class="btn ${c.win?'':'ghost'} sm" id="cnew">${c.win?'Ván mới':'Bỏ ván, chơi lại'}</button></div></section>`;
  $('#gx').onclick=()=>closeGame(a);
  a.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>caroMove(+b.dataset.c));
  $('#cnew').onclick=e=>{const bt=e.currentTarget;if(!c.win&&!bt.dataset.c){bt.dataset.c='1';bt.textContent='Chạm lần nữa để xác nhận';return}caroNew()};
}

/* ---- Ai hiểu ai hơn: đố nhau về bản thân ---- */
const KNOW_Q=['Món ăn mình thích nhất?','Đồ uống mình hay gọi nhất?','Màu mình thích nhất?','Nơi mình muốn đi du lịch nhất?','Mình sợ nhất con gì?','Ca sĩ / nhóm nhạc mình thích?','Bộ phim mình xem đi xem lại?','Mùa mình thích nhất trong năm?','Mình thường ngủ lúc mấy giờ?','Biệt danh hồi nhỏ của mình?','Điều làm mình bực nhất?','Món quà mình mong được tặng?','Môn thể thao mình thích?','Mình thích được gọi bằng tên gì?','Mình hay làm gì khi buồn?','Ước mơ hồi nhỏ của mình?'];
function knowScoreLine(){const t={A:[0,0],B:[0,0]};S.quizzes.forEach(q=>{if(!q.ans)return;const g=q.from==='A'?'B':'A';t[g][0]+=q.ans.score||0;t[g][1]+=(q.items||[]).length});
  return `Đoán đúng: ${esc(nm('A'))} ${t.A[0]}/${t.A[1]} · ${esc(nm('B'))} ${t.B[0]}/${t.B[1]}`}
function gKnow(a){
  if(!a)return;G.cur='know';const v=G.know||(G.know={view:'list'});
  const head=t=>`<div class="row"><h3>🧠 ${t}</h3><span class="sp"></span><button class="btn ghost sm" id="gx">${v.view==='list'?'Đóng':'← Quay lại'}</button></div>`;
  const back=()=>{$('#gx').onclick=()=>{if(v.view==='list')closeGame(a);else{G.know={view:'list'};S.busy=false;gKnow(a)}}};
  if(v.view==='list'){
    const forMe=S.quizzes.filter(q=>q.from===partner()&&!q.ans),mine=S.quizzes.filter(q=>q.from===S.me),done=S.quizzes.filter(q=>q.from===partner()&&q.ans);
    a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px">${head('Ai hiểu ai hơn')}
      <div class="sm">${knowScoreLine()}</div>
      <button class="btn" id="kNew">✍️ Ra đề về bạn cho ${esc(nm(partner()))}</button>
      <div class="lbl">Đề chờ bạn trả lời</div>
      ${forMe.length?forMe.map(q=>`<div class="row"><span>${esc(S.state.emoji[q.from])} ${(q.items||[]).length} câu · ${fmtD(new Date(q.t))}</span><span class="sp"></span><button class="btn sm" data-play="${esc(q.id)}">Trả lời</button></div>`).join(''):`<p class="mu sm" style="margin:0">Chưa có. Nhắc ${esc(nm(partner()))} ra đề nhé!</p>`}
      <div class="lbl">Đề bạn đã ra</div>
      ${mine.length?mine.slice(0,8).map(q=>`<div class="row sm"><span>${fmtD(new Date(q.t))} · ${(q.items||[]).length} câu</span><span class="sp"></span>${q.ans?`<b style="color:var(--mint)">${esc(nm(partner()))} đúng ${q.ans.score}/${q.items.length}</b>`:'<span class="mu">chưa trả lời</span>'}</div>`).join(''):'<p class="mu sm" style="margin:0">Bạn chưa ra đề nào.</p>'}
      ${done.length?`<div class="lbl">Bạn đã đoán</div>${done.slice(0,5).map(q=>`<div class="row sm"><span>${fmtD(new Date(q.t))}</span><span class="sp"></span><b>${q.ans.score}/${q.items.length} đúng</b></div>`).join('')}`:''}
    </section>`;
    back();$('#kNew').onclick=()=>{G.know={view:'create'};gKnow(a)};
    a.querySelectorAll('[data-play]').forEach(b=>b.onclick=()=>{G.know={view:'play',id:b.dataset.play,i:0,picks:[]};gKnow(a)});
    return;
  }
  if(v.view==='create'){
    S.busy=true;
    const row=i=>`<fieldset class="kq"><legend>Câu ${i+1}${i>=3?' (không bắt buộc)':''}</legend>
      <select id="kq${i}" aria-label="Chọn câu hỏi ${i+1}">${KNOW_Q.map((q,j)=>`<option ${j===(i*3)%KNOW_Q.length?'selected':''}>${esc(q)}</option>`).join('')}<option value="__">✏️ Tự viết câu hỏi…</option></select>
      <input id="kc${i}" placeholder="Câu hỏi của bạn" maxlength="80" hidden>
      <input id="ka${i}" placeholder="Đáp án ĐÚNG" maxlength="40">
      <input id="kw${i}" placeholder="2–3 đáp án sai, cách nhau dấu phẩy" maxlength="120"></fieldset>`;
    a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px">${head('Ra đề về bạn')}
      <p class="mu sm" style="margin:0">Điền ít nhất 3 câu. ${esc(nm(partner()))} sẽ chọn trong các đáp án đã trộn.</p>
      <form id="kForm" style="display:flex;flex-direction:column;gap:10px">${[0,1,2,3,4].map(row).join('')}<button class="btn" type="submit">Gửi đề 💌 (+20 🪙)</button></form></section>`;
    back();
    [0,1,2,3,4].forEach(i=>{$('#kq'+i).onchange=e=>{$('#kc'+i).hidden=e.target.value!=='__'}});
    $('#kForm').onsubmit=async ev=>{ev.preventDefault();const items=[];
      for(let i=0;i<5;i++){const q=$('#kq'+i).value==='__'?$('#kc'+i).value.trim():$('#kq'+i).value;const c=$('#ka'+i).value.trim();const w=[...new Set($('#kw'+i).value.split(/[,;]/).map(s=>s.trim()).filter(s=>s&&s!==c))].slice(0,3);
        if(!q||!c)continue;if(w.length<2){toast(`Câu ${i+1}: cần ít nhất 2 đáp án sai`);return}
        const o=[c,...w].sort(()=>Math.random()-.5);items.push({q,o,c:o.indexOf(c)})}
      if(items.length<3){toast('Cần ít nhất 3 câu có đáp án đúng');return}
      try{await S.B.col('quizzes').add({from:S.me,t:Date.now(),items})}catch(e){toast('Chưa gửi được đề, thử lại nhé');return}
      S.busy=false;const k='knowCoin_'+todayKey();if(!ls.get(k,false)){ls.set(k,true);addCoins(20)}
      toast(`Đã gửi đề cho ${nm(partner())} 💌`);G.know={view:'list'};gKnow(a)};
    return;
  }
  if(v.view==='play'){
    const q=S.quizzes.find(x=>x.id===v.id);if(!q){G.know={view:'list'};gKnow(a);return}
    S.busy=true;const it=q.items[v.i];
    a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px">${head(`Câu ${v.i+1}/${q.items.length}`)}
      <div class="qcard" style="min-height:110px;font-size:20px">${esc(it.q.replace('mình',nm(q.from)))}</div>
      <div class="opts">${it.o.map((o,j)=>`<button class="btn ghost" data-o="${j}">${esc(o)}</button>`).join('')}</div></section>`;
    back();
    a.querySelectorAll('[data-o]').forEach(b=>b.onclick=async()=>{
      const j=+b.dataset.o;a.querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(+x.dataset.o===it.c)x.classList.add('ok')});if(j!==it.c)b.classList.add('bad');
      v.picks.push(j);
      await new Promise(r=>setTimeout(r,900));
      if(v.i+1<q.items.length){v.i++;gKnow(a);return}
      const score=v.picks.filter((p,k)=>p===q.items[k].c).length;S.busy=false;
      try{await S.B.doc('quizzes/'+q.id).update({ans:{picks:v.picks,score,t:Date.now()}})}catch(e){toast('Chưa lưu được kết quả')}
      G.know={view:'result',score,n:q.items.length};gKnow(a);
      if(score)addCoins(score*10);
    });
  }
  if(v.view==='result'){const score=v.score,n=v.n;
      a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px;text-align:center"><div style="font-size:54px">${score===n?'🏆':score>=n/2?'💞':'🙈'}</div><h3>Bạn đoán đúng ${score}/${n} câu</h3><p class="mu sm" style="margin:0">+${score*10} 🪙 · ${score===n?'Hiểu nhau tuyệt đối!':'Hỏi thêm người ấy để hiểu hơn nhé.'}</p><button class="btn" id="kBack">Về danh sách</button></section>`;
      $('#kBack').onclick=()=>{G.know={view:'list'};gKnow(a)};
  }
}

/* ---- Cây tình yêu ---- */
const TREE=[{n:'Hạt mầm',e:'🌰',x:0},{n:'Mầm non',e:'🌱',x:30},{n:'Cây con',e:'🌿',x:100},{n:'Cây nhỏ',e:'🪴',x:220},{n:'Cây lớn',e:'🌳',x:400},{n:'Cây nở hoa',e:'🌸',x:700},{n:'Cây kết trái',e:'🍎',x:1100},{n:'Cây tình yêu vĩnh cửu',e:'💖',x:1600}];
function treeStage(xp){let s=0;TREE.forEach((t,i)=>{if(xp>=t.x)s=i});return s}
function treeDry(){const w=S.state.tree.w||{},k=Object.keys(w).sort();return k.length?dayDiff(parseD(k[k.length-1]),new Date()):0}
function treeCard(){
  const t=S.state.tree||{},xp=t.xp||0,s=treeStage(xp),cur=TREE[s],nx=TREE[s+1],w=(t.w||{})[todayKey()]||{},dry=treeDry(),wilt=dry>=3&&xp>0;
  const pct=nx?(xp-cur.x)/(nx.x-cur.x)*100:100;
  return `<section class="card" style="display:flex;flex-direction:column;gap:10px">
    <div class="row" style="gap:14px;flex-wrap:nowrap"><div class="treepic ${wilt?'wilt':''}" aria-hidden="true">${cur.e}</div>
      <div class="sp" style="display:flex;flex-direction:column;gap:6px"><div class="lbl">Cây tình yêu</div><div class="fd" style="font-size:20px">${cur.n}${wilt?' · đang héo':''}</div>
        <div class="prog"><i style="width:${clamp(pct,2,100)}%;background:linear-gradient(90deg,#8fd8a0,var(--mint))"></i></div>
        <div class="mu sm">${nx?`${xp}/${nx.x} điểm → ${nx.n} ${nx.e}`:'Đã đạt cấp cao nhất 💖'} · hôm nay ${['A','B'].map(x=>`${esc(S.state.emoji[x])}${w[x]?'✅':'⬜'}`).join(' ')}</div></div></div>
    <button class="btn mint" id="btnWater" ${w[S.me]?'disabled':''}>${w[S.me]?'Hôm nay bạn đã tưới 💧':'💧 Tưới cây hôm nay (+10)'}</button>
    ${wilt?`<div class="sm" style="color:var(--rose)">Đã ${dry} ngày chưa ai tưới cây!</div>`:'<div class="mu sm">Cả hai cùng tưới trong ngày: thêm +10 điểm và +20 🪙. Cây lớn thêm một bậc: +60 🪙.</div>'}</section>`;
}
function water(ev){
  const k=todayKey(),w=(S.state.tree.w||{})[k]||{};
  if(w[S.me]){toast('Hôm nay bạn tưới rồi, mai tưới tiếp nhé 💧');return}
  let xp=(S.state.tree.xp||0)+10,coins=S.state.coins||0,msg='Đã tưới cây 💧 +10 điểm';
  if(w[partner()]){xp+=10;coins+=20;msg='Cả hai cùng tưới hôm nay 💞 +20 điểm, +20 🪙'}
  const old=S.state.tree.stage||0,ns=treeStage(xp),patch={tree:{xp,w:{[k]:{[S.me]:1}}},coins};
  if(ns>old){patch.tree.stage=ns;patch.coins+=60;msg=`Cây đã lớn thành ${TREE[ns].n} ${TREE[ns].e}! +60 🪙`}
  setState(patch);toast(msg);floatAt(ev.clientX,ev.clientY,'💧',6);questProg('water');if(W.ready)refreshLoveTree();achCheck();
}
function gMemory(a){
  const set=['💗','🌹','🧸','💍','🍫','🎀','💌','🌙'];
  const deck=[...set,...set].map((e,i)=>({e,i})).sort(()=>Math.random()-.5);
  let open=[],done=new Set(),moves=0,lock=false;S.busy=true;
  a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row"><h3>🃏 Lật thẻ</h3><span class="sp"></span><span class="mu sm">Lượt: <b id="mv">0</b></span><button class="btn ghost sm" id="gx">Đóng</button></div><div class="mem" id="mem">${deck.map((c,i)=>`<button data-i="${i}" aria-label="Thẻ ${i+1}"><span>${c.e}</span></button>`).join('')}</div></section>`;
  $('#gx').onclick=()=>{stopGames();a.innerHTML=''};
  G.stop=()=>{S.busy=false};
  a.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.i;if(lock||done.has(i)||open.includes(i))return;
    b.classList.add('open');open.push(i);
    if(open.length===2){moves++;$('#mv').textContent=moves;const [x,y]=open;
      if(deck[x].e===deck[y].e){done.add(x);done.add(y);open=[];setTimeout(()=>{a.querySelector(`[data-i="${x}"]`).classList.add('done');a.querySelector(`[data-i="${y}"]`).classList.add('done')},250);
        if(done.size===16){const coins=clamp(50-(moves-8)*3,10,50);const rec=setBest('memory',moves,true);S.busy=false;addCoins(coins);questProg('game');
          setTimeout(()=>{a.querySelector('.card').insertAdjacentHTML('beforeend',`<div class="row"><b>Hoàn thành sau ${moves} lượt! +${coins} 🪙 ${rec?'· Kỷ lục mới 🏆':''}</b><span class="sp"></span><button class="btn sm" id="again">Chơi lại</button></div>`);$('#again').onclick=()=>gMemory(a)},400)}}
      else{lock=true;setTimeout(()=>{a.querySelector(`[data-i="${x}"]`).classList.remove('open');a.querySelector(`[data-i="${y}"]`).classList.remove('open');open=[];lock=false},700)}}
  });
}
function gCatch(a){
  a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row"><h3>🧺 Hứng tim</h3><span class="sp"></span><span class="sm">Điểm <b id="sc">0</b> · Mạng <b id="lv">❤️❤️❤️</b></span><button class="btn ghost sm" id="gx">Đóng</button></div>
  <canvas id="cv" width="360" height="440" aria-label="Khu vực chơi hứng tim"></canvas><p class="mu sm" style="margin:0">Kéo ngón tay / chuột hoặc dùng phím ← → để di chuyển giỏ.</p><div class="row"><button class="btn" id="go">Bắt đầu</button></div></section>`;
  const cv=$('#cv'),ctx=cv.getContext('2d');let raf=0,run=false,keys={};
  const W=360,H=440;let bx=W/2,items=[],score=0,lives=3,t0=0,last=0,spawn=0;
  const draw=()=>{ctx.clearRect(0,0,W,H);ctx.font='30px serif';ctx.textAlign='center';ctx.textBaseline='middle';items.forEach(o=>ctx.fillText(o.e,o.x,o.y));ctx.font='44px serif';ctx.fillText('🧺',bx,H-30)};
  const loop=ts=>{if(!run)return;const dt=Math.min(40,ts-(last||ts));last=ts;const el=(ts-t0)/1000;
    if(keys.ArrowLeft)bx-=dt*.45;if(keys.ArrowRight)bx+=dt*.45;bx=clamp(bx,24,W-24);
    spawn-=dt;if(spawn<=0){spawn=Math.max(260,850-el*14);const r=Math.random();items.push({x:20+Math.random()*(W-40),y:-20,v:.12+Math.random()*.08+el*.004,e:r<.22?'💔':r<.3?'💎':'❤️'})}
    items.forEach(o=>o.y+=o.v*dt);
    items=items.filter(o=>{if(o.y>H-56&&o.y<H-10&&Math.abs(o.x-bx)<34){if(o.e==='💔'){lives--;}else score+=o.e==='💎'?5:1;return false}if(o.y>H+20){return false}return true});
    $('#sc').textContent=score;$('#lv').textContent='❤️'.repeat(Math.max(0,lives))||'💀';draw();
    if(lives<=0){run=false;S.busy=false;const coins=Math.min(60,Math.floor(score/2));const rec=setBest('catch',score,false);addCoins(coins);questProg('game');
      ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fff';ctx.font='bold 26px sans-serif';ctx.fillText('Hết lượt!',W/2,H/2-30);ctx.font='18px sans-serif';ctx.fillText(`${score} điểm · +${coins} xu${rec?' · Kỷ lục!':''}`,W/2,H/2+6);
      $('#go').textContent='Chơi lại';$('#go').disabled=false;return}
    raf=requestAnimationFrame(loop)};
  const move=ev=>{if(!run)return;const r=cv.getBoundingClientRect();bx=clamp((ev.clientX-r.left)/r.width*W,24,W-24)};
  cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',move);
  const kd=e=>{if(run&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){keys[e.key]=true;e.preventDefault()}},ku=e=>{keys[e.key]=false};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  draw();
  $('#go').onclick=()=>{items=[];score=0;lives=3;last=0;spawn=0;run=true;S.busy=true;$('#go').disabled=true;raf=requestAnimationFrame(ts=>{t0=ts;loop(ts)})};
  G.stop=()=>{run=false;cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);S.busy=false};
  $('#gx').onclick=()=>{stopGames();a.innerHTML=''};
}
function gQuiz(a){
  let i=Math.floor(Math.random()*QUESTIONS.length);
  const k='quiz_'+todayKey();
  a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px"><div class="row"><h3>💬 Câu hỏi yêu thương</h3><span class="sp"></span><button class="btn ghost sm" id="gx">Đóng</button></div>
  <div class="qcard" id="qc"></div><div class="row"><button class="btn" id="qn">Bốc câu khác</button><button class="btn ghost" id="qs">💌 Gửi câu trả lời vào sổ</button></div>
  <p class="mu sm" style="margin:0">Mẹo: hai người cùng trả lời rồi so sánh. Ghi câu trả lời vào Sổ tình yêu ở tab Kỷ niệm.</p></section>`;
  const show=()=>{$('#qc').textContent=QUESTIONS[i]};show();
  $('#qn').onclick=()=>{i=(i+1+Math.floor(Math.random()*(QUESTIONS.length-1)))%QUESTIONS.length;show()};
  $('#qs').onclick=()=>{ls.set('draftNote','Hỏi: '+QUESTIONS[i]+'\nĐáp: ');S.tab='memo';ls.set('tab','memo');render();setTimeout(()=>{const t=$('#noteTxt');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}},50)};
  $('#gx').onclick=()=>{a.innerHTML=''};
  if(!ls.get(k,false)){ls.set(k,true);addCoins(5);toast('+5 🪙 cho câu hỏi hôm nay')}
}
function gWheel(a){
  const ideas=DATE_IDEAS,n=ideas.length,cols=['#ff8fa8','#ffd27a','#8fd8c9','#a9b8ff','#f6a3d9','#ffc0a1'];
  a.innerHTML=`<section class="card" style="display:flex;flex-direction:column;gap:12px;align-items:center"><div class="row" style="width:100%"><h3>🎡 Vòng quay hẹn hò</h3><span class="sp"></span><button class="btn ghost sm" id="gx">Đóng</button></div>
  <div style="position:relative;width:min(320px,100%)"><canvas id="wh" width="320" height="320" style="background:none"></canvas><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-size:28px">🔻</div></div>
  <div class="fd" id="wr" style="font-size:22px;min-height:28px;text-align:center"></div><button class="btn" id="spin">Quay!</button></section>`;
  const cv=$('#wh'),c=cv.getContext('2d');let ang=0,raf=0;
  const draw=()=>{c.clearRect(0,0,320,320);for(let i=0;i<n;i++){const s=ang+i*2*Math.PI/n,e=s+2*Math.PI/n;c.beginPath();c.moveTo(160,160);c.arc(160,160,150,s,e);c.fillStyle=cols[i%cols.length];c.fill();
    c.save();c.translate(160,160);c.rotate(s+Math.PI/n);c.fillStyle='#3a1838';c.font='600 12px "Be Vietnam Pro",sans-serif';c.textAlign='right';c.fillText(ideas[i],140,4);c.restore()}
    c.beginPath();c.arc(160,160,22,0,7);c.fillStyle='#fff';c.fill();c.font='22px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('💗',160,161);c.textBaseline='alphabetic'};
  draw();
  $('#spin').onclick=()=>{const start=ang,target=ang+Math.PI*2*(5+Math.random()*3),t0=performance.now(),dur=3200;$('#spin').disabled=true;$('#wr').textContent='';
    const step=t=>{const p=Math.min(1,(t-t0)/dur),ease=1-Math.pow(1-p,3);ang=start+(target-start)*ease;draw();if(p<1)raf=requestAnimationFrame(step);else{
      const pointer=(-Math.PI/2-ang)%(2*Math.PI);const norm=(pointer+4*Math.PI)%(2*Math.PI);const idx=Math.floor(norm/(2*Math.PI/n));$('#wr').textContent='💞 '+ideas[idx];$('#spin').disabled=false}};raf=requestAnimationFrame(step)};
  G.stop=()=>cancelAnimationFrame(raf);
  $('#gx').onclick=()=>{stopGames();a.innerHTML=''};
}

