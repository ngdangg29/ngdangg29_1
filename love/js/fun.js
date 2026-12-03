/* ================= NHÀ 3D 3.1 – ĐỢT D (1/2): Chơi nhanh · Sáng tạo · Trò chơi tình yêu =================
   Nối chữ, Ai là triệu phú, Bầu cua (xu trong game, không quy đổi tiền thật), Xếp gạch, Chạy vô tận,
   Vẽ chung, Làm nhạc beat, Xây lâu đài cát, Trang trí bánh, Đoán cảm xúc, Ai hiểu ai 1 phút, Viết tiếp thư, Hẹn hò theo cốt truyện. */
function strHash(t){let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%2147483647;return h||1}
function cvLoop(cv,step){let last=performance.now();const f=t=>{if(!cv.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;if(step(dt)!==false)requestAnimationFrame(f)};requestAnimationFrame(f)}
function dailyCoins(k,n,msg){const key='dc_'+k+'_'+todayKey();if(ls.get(key))return 0;ls.set(key,1);addCoins(n);toast(msg||`+${n}🪙`);return n}
function savePhoto(cv,cap){try{S.B.col('photos').add({from:S.me,t:Date.now(),img:cv.toDataURL('image/jpeg',.82),cap}).then(()=>{toast('Đã lưu vào album 📷');questProg('photo')}).catch(()=>toast('Chưa lưu được'))}catch(e){toast('Chưa lưu được')}}
function sendNote(text){S.B.col('notes').add({from:S.me,t:Date.now(),text}).catch(()=>{})}
const nmP=()=>esc(charLabel(partner())),nmMe=()=>esc(charLabel(S.me));
function syncPoll(id,key,fn){let last=JSON.stringify((S.state||{})[key]||'');const iv=setInterval(()=>{if(!$(id)){clearInterval(iv);return}const cur=JSON.stringify(S.state[key]||'');if(cur!==last){last=cur;fn()}},800)}

/* ---------- 1. NỐI CHỮ ---------- */
const WC_DICT=('bàn tay|tay chân|chân trời|trời xanh|xanh lá|lá cây|cây cối|cối xay|xay lúa|lúa gạo|gạo nếp|nếp nhà|nhà cửa|cửa sổ|sổ tay|tay áo|áo dài|dài dòng|dòng sông|sông nước|nước mắt|mắt kính|kính trọng|trọng lượng|lượng sức|sức khỏe|khỏe mạnh|mạnh mẽ|mẽ đay|học sinh|sinh nhật|nhật ký|ký ức|ức chế|chế biến|biến hóa|hóa học|học hành|hành trình|trình bày|bày tỏ|tỏ tình|tình yêu|yêu thương|thương nhớ|nhớ nhung|nhung lụa|lụa là|là lượt|lượt về|về nhà|nhà ga|ga tàu|tàu thủy|thủy thủ|thủ đô|đô thị|thị trấn|trấn an|an toàn|toàn bộ|bộ đội|đội ngũ|ngũ cốc|cốc nước|nước ngọt|ngọt ngào|ngào ngạt|hoa hồng|hồng hào|hào hoa|hoa quả|quả cam|cam kết|kết bạn|bạn bè|bè bạn|bạn thân|thân thiết|thiết kế|kế hoạch|hoạch định|định mệnh|mệnh lệnh|lệnh bài|bài hát|hát ca|ca sĩ|sĩ quan|quan tâm|tâm hồn|hồn nhiên|nhiên liệu|liệu pháp|pháp luật|luật sư|sư tử|tử tế|tế bào|bào ngư|ngư dân|dân tộc|tộc người|người yêu|yêu đời|đời sống|sống động|động vật|vật lý|lý do|do dự|dự án|án mạng|mạng lưới|lưới điện|điện thoại|thoại kịch|kịch bản|bản đồ|đồ chơi|chơi vui|vui vẻ|vẻ đẹp|đẹp trai|trai tráng|mặt trời|trời mưa|mưa phùn|phùn phụt|biển cả|cả nhà|nhà hàng|hàng xóm|xóm làng|làng quê|quê hương|hương thơm|thơm tho|tho thẻ|thẻ bài|bài học|học tập|tập thể|thể thao|thao trường|trường học|học bổng|bổng lộc|lộc non|non sông|sông núi|núi rừng|rừng xanh|xanh biếc|ánh sáng|sáng tạo|tạo hình|hình ảnh|ảnh cưới|cưới hỏi|hỏi han|han gỉ|mùa xuân|xuân sắc|sắc đẹp|đẹp đôi|đôi mắt|mắt môi|môi son|son sắt|sắt thép|thép gai|gai góc|góc phố|phố cổ|cổ tích|tích cực|cực kỳ|kỳ diệu|diệu kỳ|kỳ nghỉ|nghỉ ngơi|ngơi nghỉ|bánh mì|mì tôm|tôm hùm|hùm beo|con mèo|mèo con|con đường|đường phố|phố phường|phường xã|xã hội|hội họa|họa sĩ|sĩ diện|diện mạo|mạo hiểm|hiểm nguy|nguy hiểm|hiểm họa|giấc mơ|mơ màng|màng nhện|nhện con|con tim|tim gan|gan dạ|dạ hội|hội ngộ|ngộ nghĩnh|nghĩnh nghĩnh|cà phê|phê bình|bình yên|yên tĩnh|tĩnh lặng|lặng im|im lặng|lặng lẽ|lẽ phải|phải lòng|lòng tin|tin nhắn|nhắn tin|tin tức|tức giận|giận hờn|hờn dỗi|dỗi hờn|chim én|én nhạn|trăng tròn|tròn trịa|nắng vàng|vàng bạc|bạc tình|tình cảm|cảm ơn|ơn nghĩa|nghĩa vụ|vụ mùa|mùa hè|hè phố|ngôi sao|sao chổi|chổi tre|tre làng|làng xóm|xóm giềng|giềng mối|mối tình|tình bạn|bạn đời|đời người|người thân|thân yêu|yêu kiều|kiều diễm|diễm lệ|lệ thuộc|thuộc lòng|lòng tốt|tốt bụng|bụng dạ|dạ dày|dày dặn|dặn dò|dò đường|đường xa|xa xôi|xôi gấc|gấc chín|chín chắn|chắn gió|gió mùa|mùa thu|thu hoạch|hoạch toán|toán học|học trò|trò chơi|chơi đùa|đùa giỡn|giỡn hớt').split('|');
const WC_NEXT={};WC_DICT.forEach(w=>{const a=w.split(' ')[0];(WC_NEXT[a]=WC_NEXT[a]||[]).push(w)});
const wcNorm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[^\p{L}\s]/gu,'').trim().replace(/\s+/g,' ');
let WC={mode:'',ch:[]};
function openWordChain(){openSheet('🔤 Nối chữ',`<p class="mu sm" style="margin:0">Từ ghép 2 tiếng. Tiếng đầu của từ sau phải trùng tiếng cuối của từ trước. Không lặp lại từ đã dùng.</p>
  <button class="btn" id="wcAi">🤖 Đấu với máy</button><button class="btn ghost" id="wcPv">💞 Đấu với ${nmP()}</button>`,()=>{
  $('#wcAi').onclick=()=>{const w=WC_DICT[Math.floor(Math.random()*WC_DICT.length)];WC={mode:'ai',ch:[[w,'ai']],turn:S.me,win:''};drawWC()};
  $('#wcPv').onclick=()=>{const m=S.state.wc;if(!m||m.win||!m.ch){const w=WC_DICT[Math.floor(Math.random()*WC_DICT.length)];setState({wc:{ch:[[w,'ai']],turn:S.me,win:'',t:Date.now()}},{silent:true});sendNote('🔤 Mình mở ván Nối chữ, vào 🎮 Trò chơi nối tiếp nhé!')}WC={mode:'pv'};drawWC()}})}
function wcState(){return WC.mode==='ai'?WC:S.state.wc}
function drawWC(){const st=wcState();if(!st)return;const last=st.ch[st.ch.length-1][0],tail=last.split(' ')[1],my=st.turn===S.me&&!st.win;
  const who=w=>w==='ai'?(WC.mode==='ai'?'🤖':'🎲'):w===S.me?'🫵':'💞';
  const body=`<div class="wcch">${st.ch.slice(-14).map(([w,b])=>`<span class="wc ${b===S.me?'me':''}">${who(b)} ${esc(w)}</span>`).join('')}</div>
  ${st.win?`<b>${st.win===S.me?'🏆 Bạn thắng!':st.win==='draw'?'🤝 Hoà':'😢 Bạn thua'}</b> <span class="mu sm">Chuỗi dài ${st.ch.length} từ</span><button class="btn" id="wcNew">🔁 Ván mới</button>`:
  my?`<b>Đến lượt bạn: <span class="wctail">${esc(tail)} …</span></b><div class="row"><input id="wcIn" placeholder="${esc(tail)} …" autocomplete="off"><button class="btn" id="wcGo" style="flex:0 0 auto">Nối</button></div><button class="btn ghost" id="wcGive">🏳️ Chịu thua</button>`:`<b>⏳ Chờ ${WC.mode==='ai'?'máy':nmP()}…</b>`}`;
  if($('#wcWrap'))$('#wcWrap').innerHTML=body;else{openSheet('🔤 Nối chữ',`<div id="wcWrap">${body}</div>`);if(WC.mode==='pv')syncPoll('#wcWrap','wc',drawWC)}
  const n=$('#wcNew');if(n)n.onclick=()=>{closeSheet();setTimeout(openWordChain,50)};const g=$('#wcGive');if(g)g.onclick=()=>wcPut(null);
  const i=$('#wcIn');if(i){i.focus();const go=()=>wcPut(i.value);$('#wcGo').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}}}
function wcPut(raw){const st=wcState(),last=st.ch[st.ch.length-1][0],tail=last.split(' ')[1];
  if(raw===null){const win=WC.mode==='ai'?'ai':partner();wcSave({...st,win});return}
  let w=wcNorm(raw);if(w.split(' ').length===1&&w)w=tail+' '+w;const p=w.split(' ');
  if(p.length!==2){toast('Cần từ ghép đúng 2 tiếng');return}if(p[0]!==tail){toast(`Phải bắt đầu bằng “${tail}”`);return}if(st.ch.some(c=>c[0]===w)){toast('Từ này dùng rồi');return}
  sfx('tap');const ch=[...st.ch,[w,S.me]];
  if(WC.mode==='ai'){WC.ch=ch;WC.turn='ai';drawWC();setTimeout(()=>{const c=(WC_NEXT[p[1]]||[]).filter(x=>!ch.some(y=>y[0]===x));if(!c.length){WC.win=S.me;sfx('fanfare');addCoins(10);toast(`🏆 Máy bí rồi! +10🪙`);questProg('game')}else{WC.ch.push([c[Math.floor(Math.random()*c.length)],'ai']);WC.turn=S.me}drawWC()},700);return}
  wcSave({...st,ch:ch.slice(-60),turn:partner()})}
function wcSave(n){if(WC.mode==='ai'){Object.assign(WC,n);drawWC();return}setState({wc:{...n,t:Date.now()}},{silent:true});if(n.win===S.me){addCoins(15);toast('🏆 +15🪙')}drawWC()}

/* ---------- 2. AI LÀ TRIỆU PHÚ ---------- */
const MQ=[
 [1,'Thủ đô của Việt Nam là?',['Hà Nội','Huế','Đà Nẵng','Hải Phòng']],[1,'Ở áp suất thường, nước sôi ở bao nhiêu độ C?',['100','90','80','120']],[1,'Một tuần có mấy ngày?',['7','5','6','8']],
 [1,'Con vật được gọi là “chúa sơn lâm”?',['Hổ','Voi','Gấu','Khỉ']],[1,'Pha màu xanh dương với vàng được màu gì?',['Xanh lá','Tím','Cam','Nâu']],[1,'Hành tinh gần Mặt Trời nhất?',['Sao Thủy','Sao Kim','Trái Đất','Sao Hỏa']],
 [1,'Đại dương lớn nhất thế giới?',['Thái Bình Dương','Đại Tây Dương','Ấn Độ Dương','Bắc Băng Dương']],[1,'Ngày Quốc khánh nước CHXHCN Việt Nam?',['2/9','30/4','1/5','19/8']],[1,'Một năm thường (không nhuận) có bao nhiêu ngày?',['365','366','360','364']],
 [1,'Cầu vồng có bao nhiêu màu theo cách gọi phổ biến?',['7','5','6','8']],[1,'Loài chim thường được dùng làm biểu tượng hoà bình?',['Bồ câu','Đại bàng','Quạ','Cú mèo']],[1,'Bánh chưng thường có hình gì?',['Hình vuông','Hình tròn','Tam giác','Ngôi sao']],
 [2,'Đỉnh núi cao nhất Việt Nam?',['Phan Xi Păng','Bà Đen','Ngọc Linh','Tây Côn Lĩnh']],[2,'Kim loại ở thể lỏng ở nhiệt độ phòng?',['Thủy ngân','Sắt','Nhôm','Đồng']],[2,'Tác giả “Truyện Kiều”?',['Nguyễn Du','Nguyễn Trãi','Hồ Xuân Hương','Tố Hữu']],
 [2,'Vịnh Hạ Long thuộc tỉnh nào?',['Quảng Ninh','Hải Phòng','Thanh Hóa','Nghệ An']],[2,'Hành tinh lớn nhất Hệ Mặt Trời?',['Sao Mộc','Sao Thổ','Sao Hải Vương','Trái Đất']],[2,'Tim người có mấy ngăn?',['4','2','3','5']],
 [2,'Chiến thắng Điện Biên Phủ diễn ra năm nào?',['1954','1945','1975','1968']],[2,'Đơn vị đo cường độ dòng điện?',['Ampe','Vôn','Oát','Ôm']],[2,'Công thức hóa học của nước?',['H₂O','CO₂','O₂','NaCl']],
 [2,'Góc vuông bằng bao nhiêu độ?',['90','45','180','60']],[2,'Loài vật lớn nhất từng sống trên Trái Đất?',['Cá voi xanh','Voi châu Phi','Khủng long bạo chúa','Cá mập trắng']],[2,'Hệ Mặt Trời có bao nhiêu hành tinh?',['8','9','7','10']],
 [3,'Nguyên tố có ký hiệu Fe là?',['Sắt','Flo','Phốt pho','Chì']],[3,'Tốc độ ánh sáng trong chân không xấp xỉ?',['300.000 km/s','30.000 km/s','3.000 km/s','3 triệu km/s']],[3,'Ai vẽ bức “Mona Lisa”?',['Leonardo da Vinci','Picasso','Van Gogh','Michelangelo']],
 [3,'Người trưởng thành có khoảng bao nhiêu xương?',['206','186','226','306']],[3,'Khu trung tâm Hoàng thành Thăng Long được UNESCO công nhận Di sản thế giới năm?',['2010','2000','2015','1999']],[3,'Số nguyên tố nhỏ nhất?',['2','1','3','0']],
 [3,'Khí chiếm tỉ lệ lớn nhất trong khí quyển Trái Đất?',['Nitơ','Ôxy','Cacbonic','Hiđrô']],[3,'Cơ quan lớn nhất của cơ thể người?',['Da','Gan','Phổi','Não']],[3,'Thế vận hội hiện đại đầu tiên (1896) tổ chức ở đâu?',['Athens','Paris','London','Rome']],
 [3,'2 mũ 10 bằng?',['1024','1000','2048','512']],[3,'Ai đề xuất thuyết tương đối?',['Albert Einstein','Isaac Newton','Galileo Galilei','Nikola Tesla']],[3,'Tiếng nói nào có nhiều người nói như tiếng mẹ đẻ nhất?',['Tiếng Trung (Quan thoại)','Tiếng Anh','Tiếng Tây Ban Nha','Tiếng Hindi']]];
const MLAD=[2,4,6,8,10,14,18,24,30,40,50,65,80,100,150];
function openMillion(){const pick=lv=>MQ.filter(q=>q[0]===lv).sort(()=>Math.random()-.5);const qs=[...pick(1).slice(0,5),...pick(2).slice(0,5),...pick(3).slice(0,5)],spare={1:pick(1)[6],2:pick(2)[7],3:pick(3)[7]};
  const G={i:0,qs,ll:{f:1,a:1,s:1},hide:[],aud:null,over:false};
  const shuf=q=>{const o=q[2].map((t,k)=>({t,ok:!k})).sort(()=>Math.random()-.5);return {lv:q[0],q:q[1],o}};G.cur=shuf(qs[0]);
  const safe=()=>G.i>=10?MLAD[9]:G.i>=5?MLAD[4]:0;
  const draw=()=>{const c=G.cur;$('#mlWrap').innerHTML=G.over?`<div class="card easy"><b>${G.over}</b></div><button class="btn" id="mlNew">🔁 Chơi lại</button>`:
    `<div class="mlad">${MLAD.map((v,k)=>`<span class="${k===G.i?'on':''} ${k===4||k===9?'safe':''}">${k+1}·${v}🪙</span>`).reverse().join('')}</div>
    <div class="mlq"><small>Câu ${G.i+1}/15</small><b>${esc(c.q)}</b></div><div class="mlo">${c.o.map((o,k)=>`<button class="btn ghost" data-mo="${k}" ${G.hide.includes(k)?'disabled style="visibility:hidden"':''}>${'ABCD'[k]}. ${esc(o.t)}${G.aud?` <small>${G.aud[k]}%</small>`:''}</button>`).join('')}</div>
    <div class="row"><button class="btn ghost" id="ml5" ${G.ll.f?'':'disabled'}>50:50</button><button class="btn ghost" id="mlA" ${G.ll.a?'':'disabled'}>👥 Khán giả</button><button class="btn ghost" id="mlS" ${G.ll.s?'':'disabled'}>🔄 Đổi câu</button></div>
    <div class="row"><button class="btn ghost" id="mlAsk">💬 Hỏi ${nmP()}</button><button class="btn ghost" id="mlStop">✋ Dừng (${G.i?MLAD[G.i-1]:0}🪙)</button></div>`;bind()};
  const end=(won,msg)=>{G.over=msg;if(won){const k='dc_milN_'+todayKey(),c=ls.get(k,0);if(c<3){ls.set(k,c+1);addCoins(won);toast(`+${won}🪙`)}else toast('Hôm nay đã nhận xu 3 lần rồi — chơi vui thôi nhé')}mgBest('mil',G.i);questProg('game');draw()};
  const bind=()=>{const n=$('#mlNew');if(n){n.onclick=openMillion;return}
    document.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>{const k=+b.dataset.mo,ok=G.cur.o[k].ok;document.querySelectorAll('[data-mo]').forEach(x=>x.disabled=true);b.classList.add(ok?'ok':'bad');
      const right=document.querySelector(`[data-mo="${G.cur.o.findIndex(o=>o.ok)}"]`);setTimeout(()=>right.classList.add('ok'),400);sfx(ok?'coin':'err');
      setTimeout(()=>{if(!ok)return end(safe(),`❌ Sai rồi! Bạn ra về với mốc an toàn ${safe()}🪙`);G.i++;G.hide=[];G.aud=null;if(G.i>=15){fireworks(4);sfx('fanfare');return end(MLAD[14],'🏆 TRIỆU PHÚ! Bạn trả lời đúng cả 15 câu!')}G.cur=shuf(G.qs[G.i]);draw()},1100)});
    $('#ml5').onclick=()=>{G.ll.f=0;const w=G.cur.o.map((o,k)=>o.ok?-1:k).filter(k=>k>=0).sort(()=>Math.random()-.5);G.hide=w.slice(0,2);draw()};
    $('#mlA').onclick=()=>{G.ll.a=0;const okI=G.cur.o.findIndex(o=>o.ok),pr=[0,0,0,0];let left=100;const base=G.cur.lv===3?35:G.cur.lv===2?50:65;pr[okI]=base+Math.floor(Math.random()*15);left-=pr[okI];
      [0,1,2,3].filter(k=>k!==okI).forEach((k,j,a)=>{pr[k]=j===a.length-1?left:Math.floor(Math.random()*left*.6);left-=pr[k]});G.aud=pr;draw()};
    $('#mlS').onclick=()=>{G.ll.s=0;G.cur=shuf(spare[G.cur.lv]);G.hide=[];G.aud=null;draw()};
    $('#mlAsk').onclick=()=>{sendNote(`💰 Cứu mình với! “${G.cur.q}” — ${G.cur.o.map((o,k)=>'ABCD'[k]+'. '+o.t).join(' · ')}`);toast('Đã gửi câu hỏi cho người ấy 💬')};
    $('#mlStop').onclick=()=>end(G.i?MLAD[G.i-1]:0,`✋ Bạn dừng cuộc chơi với ${G.i?MLAD[G.i-1]:0}🪙`)};
  openSheet('💰 Ai là triệu phú',`<div id="mlWrap" class="mlwrap"></div><p class="mu sm" style="margin:0">Phần thưởng là xu trong game, nhận tối đa 3 lần/ngày.</p>`,()=>draw())}

/* ---------- 3. BẦU CUA (xu trong game) ---------- */
const BC=[['nai','🦌','Nai'],['bau','🍐','Bầu'],['ga','🐓','Gà'],['ca','🐟','Cá'],['cua','🦀','Cua'],['tom','🦐','Tôm']];
function openBauCua(){const bet={};let chip=5,rolling=false;const used=()=>Object.values(bet).reduce((a,b)=>a+b,0);
  const draw=(dice)=>{$('#bcWrap').innerHTML=`<div class="bcd">${(dice||['❔','❔','❔']).map(d=>`<span>${d}</span>`).join('')}</div>
    <div class="bcg">${BC.map(([k,e,n])=>`<button class="bcc ${bet[k]?'on':''}" data-bc="${k}"><b>${e}</b><span>${n}</span>${bet[k]?`<i>${bet[k]}🪙</i>`:''}</button>`).join('')}</div>
    <div class="row">${[5,10,20,50].map(c=>`<button class="btn ${chip===c?'':'ghost'}" data-chip="${c}">${c}</button>`).join('')}</div>
    <div class="row"><button class="btn ghost" id="bcClr">Xoá cược</button><button class="btn" id="bcRoll" ${used()&&!rolling?'':'disabled'}>🎲 Lắc (${used()}🪙)</button></div><span class="mu sm">Ví: ${S.state.coins}🪙 · Xu trong game, không quy đổi tiền thật.</span>`;
    document.querySelectorAll('[data-bc]').forEach(b=>b.onclick=()=>{if(rolling)return;if(used()+chip>Math.min(200,S.state.coins)){toast('Cược tối đa 200🪙 mỗi lượt');return}bet[b.dataset.bc]=(bet[b.dataset.bc]||0)+chip;sfx('tap');draw(dice)});
    document.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{chip=+b.dataset.chip;draw(dice)});$('#bcClr').onclick=()=>{for(const k in bet)delete bet[k];draw(dice)};
    $('#bcRoll').onclick=()=>{const tot=used();if(!tot||!spend(tot))return;rolling=true;let n=0;const iv=setInterval(()=>{const d=[0,1,2].map(()=>BC[Math.floor(Math.random()*6)]);draw(d.map(x=>x[1]));tone(300+Math.random()*300,.04,'square',.03);
      if(++n>12){clearInterval(iv);rolling=false;let win=0;for(const k in bet){const c=d.filter(x=>x[0]===k).length;if(c)win+=bet[k]*(c+1)}if(win){addCoins(win);sfx('coin')}else sfx('err');
        toast(win>tot?`🎉 Thắng ${win-tot}🪙!`:win?`Hoà vốn (${win}🪙)`:`Mất ${tot}🪙 — lần sau may hơn`);for(const k in bet)delete bet[k];draw(d.map(x=>x[1]))}},90)}};
  openSheet('🦀 Bầu cua',`<div id="bcWrap" class="bcwrap"></div>`,()=>draw())}

/* ---------- 4. XẾP GẠCH ---------- */
const TT=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]],[[0,1,1],[1,1,0]]],TTC=['#4dd0e1','#ffd54f','#ba68c8','#5c6bc0','#ffa726','#ef5350','#66bb6a'];
function openTetris(){openSheet('🧱 Xếp gạch',`<div class="tetw"><canvas id="tet" width="200" height="400"></canvas><div class="tets"><b id="tetSc">0</b><small>điểm</small><b id="tetLn">0</b><small>hàng</small><canvas id="tetN" width="60" height="60"></canvas><small>Kỷ lục ${((S.state.best31||{}).tet||{})[S.me]||0}</small></div></div>
  <div class="row tetb"><button class="btn ghost" data-t="l">⬅️</button><button class="btn ghost" data-t="r">➡️</button><button class="btn ghost" data-t="u">🔄</button><button class="btn ghost" data-t="d">⬇️</button><button class="btn ghost" data-t="h">⏬</button></div>`,()=>{
  const cv=$('#tet'),x=cv.getContext('2d'),nx=$('#tetN').getContext('2d'),Wd=10,Hd=20,B=Array.from({length:Hd},()=>Array(Wd).fill(0));let sc=0,ln=0,t=0,over=false;
  const nw=()=>{const k=Math.floor(Math.random()*7);return {k,m:TT[k].map(r=>r.slice()),x:3,y:0}};let P=nw(),N=nw();
  const hit=(m,px,py)=>m.some((r,i)=>r.some((v,j)=>v&&(py+i>=Hd||px+j<0||px+j>=Wd||(py+i>=0&&B[py+i][px+j]))));
  const lock=()=>{P.m.forEach((r,i)=>r.forEach((v,j)=>{if(v&&P.y+i>=0)B[P.y+i][P.x+j]=P.k+1}));let c=0;for(let i=Hd-1;i>=0;i--)if(B[i].every(v=>v)){B.splice(i,1);B.unshift(Array(Wd).fill(0));c++;i++}
    if(c){ln+=c;sc+=[0,100,300,500,800][c];sfx('coin')}else tone(180,.05,'square',.03);P=N;N=nw();if(hit(P.m,P.x,P.y)){over=true;const best=mgBest('tet',sc);const n=Math.min(40,Math.floor(sc/100));if(n)addCoins(n);questProg('game');toast(`🧱 Kết thúc: ${sc} điểm${n?` · +${n}🪙`:''}${best?' · Kỷ lục mới!':''}`)}};
  const mv=d=>{if(over)return;if(d==='l'&&!hit(P.m,P.x-1,P.y))P.x--;if(d==='r'&&!hit(P.m,P.x+1,P.y))P.x++;if(d==='d'){if(!hit(P.m,P.x,P.y+1))P.y++;else lock();sc+=1}
    if(d==='u'){const r=P.m[0].map((_,j)=>P.m.map(row=>row[j]).reverse());for(const k of[0,-1,1,-2,2])if(!hit(r,P.x+k,P.y)){P.m=r;P.x+=k;break}}if(d==='h'){while(!hit(P.m,P.x,P.y+1)){P.y++;sc+=2}lock()}};
  document.querySelectorAll('[data-t]').forEach(b=>{b.onclick=()=>mv(b.dataset.t)});
  const kd=e=>{if(!cv.isConnected){document.removeEventListener('keydown',kd);return}const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',' ':'h'}[e.key];if(m){e.preventDefault();mv(m)}};document.addEventListener('keydown',kd);
  let sx=0,sy=0;cv.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};cv.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)<12&&Math.abs(dy)<12)mv('u');else if(Math.abs(dx)>Math.abs(dy))mv(dx>0?'r':'l');else mv(dy>0?'h':'u')};
  const cell=(c,i,j,col,s=20)=>{c.fillStyle=col;c.fillRect(j*s+1,i*s+1,s-2,s-2);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(j*s+1,i*s+1,s-2,4)};
  cvLoop(cv,dt=>{if(over){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,170,200,60);x.fillStyle='#fff';x.font='bold 20px sans-serif';x.textAlign='center';x.fillText('KẾT THÚC',100,207);return false}
    t+=dt;const sp=Math.max(.12,.6-ln*.02);if(t>sp){t=0;mv('d');sc--}x.fillStyle='#1f1428';x.fillRect(0,0,200,400);B.forEach((r,i)=>r.forEach((v,j)=>{if(v)cell(x,i,j,TTC[v-1])}));
    let gy=P.y;while(!hit(P.m,P.x,gy+1))gy++;P.m.forEach((r,i)=>r.forEach((v,j)=>{if(v){cell(x,gy+i,P.x+j,'rgba(255,255,255,.12)');cell(x,P.y+i,P.x+j,TTC[P.k])}}));
    nx.clearRect(0,0,60,60);N.m.forEach((r,i)=>r.forEach((v,j)=>{if(v)cell(nx,i+1,j+.5,TTC[N.k],14)}));$('#tetSc').textContent=sc;$('#tetLn').textContent=ln})})}

/* ---------- 5. CHẠY VÔ TẬN (3 làn, góc nhìn 3D giả lập) ---------- */
function openRunner(){openSheet('🏃 Chạy vô tận',`<canvas id="run" width="360" height="480" class="runcv"></canvas><div class="row"><button class="btn ghost" data-rn="l">⬅️</button><button class="btn ghost" data-rn="j">⤴️ Nhảy</button><button class="btn ghost" data-rn="r">➡️</button></div><span class="mu sm">Vuốt trái/phải để đổi làn, vuốt lên để nhảy. Né 🪨 🚧, nhặt ❤️ 🪙.</span>`,()=>{
  const cv=$('#run'),x=cv.getContext('2d'),Wd=360,H=480,hz=150;let lane=1,lx=1,jy=0,jv=0,sp=10,dist=0,hearts=0,over=false,obs=[],sp0=0;const me=S.state.emoji[S.me]||'🏃';
  const proj=(ln,z)=>{const s=1/(z*.11+1),y=hz+(H-hz)*s,cx=Wd/2+(ln-1)*(Wd*.36)*s;return {x:cx,y,s}};
  const ctl=d=>{if(over)return;if(d==='l')lane=Math.max(0,lane-1);if(d==='r')lane=Math.min(2,lane+1);if(d==='j'&&jy<=0){jv=7.5;sfx('jump')}};
  document.querySelectorAll('[data-rn]').forEach(b=>b.onclick=()=>ctl(b.dataset.rn));
  const kd=e=>{if(!cv.isConnected){document.removeEventListener('keydown',kd);return}const m={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'j',' ':'j'}[e.key];if(m){e.preventDefault();ctl(m)}};document.addEventListener('keydown',kd);
  let sx=0,sy=0;cv.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};cv.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>15)ctl(dx>0?'r':'l');else if(dy<-15)ctl('j')};
  cvLoop(cv,dt=>{if(!over){dist+=sp*dt;sp=Math.min(26,10+dist/60);lx+=(lane-lx)*Math.min(1,dt*12);jv-=22*dt;jy=Math.max(0,jy+jv*dt);if(jy===0&&jv<0)jv=0;sp0+=dt;
      if(sp0>Math.max(.35,1.1-dist/900)){sp0=0;const r=Math.random();obs.push({ln:Math.floor(Math.random()*3),z:40,k:r<.55?(Math.random()<.5?'🪨':'🚧'):r<.85?'🪙':'❤️'})}
      obs.forEach(o=>o.z-=sp*dt);for(const o of obs){if(o.z<1.2&&o.z>-.4&&!o.hit&&Math.abs(o.ln-lx)<.5){if(o.k==='🪨'||o.k==='🚧'){if(jy<.6){over=true;sfx('err');const best=mgBest('run',Math.floor(dist));const n=Math.min(40,Math.floor(dist/50)+hearts);if(n)addCoins(n);questProg('game');toast(`💥 Chạy được ${Math.floor(dist)}m${n?` · +${n}🪙`:''}${best?' · Kỷ lục mới!':''}`)}}else{o.hit=1;hearts++;sfx('coin')}}}obs=obs.filter(o=>o.z>-2&&!o.hit)}
    const sky=x.createLinearGradient(0,0,0,hz);sky.addColorStop(0,'#ffb3c8');sky.addColorStop(1,'#ffe5c4');x.fillStyle=sky;x.fillRect(0,0,Wd,hz);x.fillStyle='#8fd18f';x.fillRect(0,hz,Wd,H-hz);
    x.fillStyle='#d9b38c';x.beginPath();const a=proj(-.5,60),b=proj(2.5,60),c=proj(2.5,-.6),d=proj(-.5,-.6);x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.lineTo(c.x,c.y);x.lineTo(d.x,d.y);x.fill();
    x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;for(const l of[.5,1.5]){const p=proj(l,60),q=proj(l,-.6);x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}
    for(let z=(-dist%4+4)%4;z<60;z+=4){for(const s of[-.85,2.85]){const p=proj(s,z);x.font=`${Math.round(38*p.s)}px serif`;x.textAlign='center';x.fillText('🌳',p.x,p.y)}}
    obs.slice().sort((p,q)=>q.z-p.z).forEach(o=>{const p=proj(o.ln,o.z);x.font=`${Math.round(54*p.s)}px serif`;x.textAlign='center';x.fillText(o.k,p.x,p.y)});
    const pp=proj(lx,.3);x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(pp.x,pp.y,22,7,0,0,7);x.fill();x.font='52px serif';x.textAlign='center';x.fillText(me,pp.x,pp.y-jy*28);
    x.fillStyle='#fff';x.font='bold 18px sans-serif';x.textAlign='left';x.fillText(`${Math.floor(dist)}m  🪙${hearts}`,10,26);
    if(over){x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,200,Wd,70);x.fillStyle='#fff';x.textAlign='center';x.font='bold 22px sans-serif';x.fillText('Va chạm! Đóng & chơi lại nhé',Wd/2,243);return false}})})}

/* ---------- 6. VẼ CHUNG (đồng bộ nét vẽ) ---------- */
function openCoDraw(){const COLS=['#2b1a30','#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa','#ff80ab','#8d6e63','#ffffff'];let col=COLS[1],wd=4;
  openSheet('🎨 Vẽ chung',`<canvas id="cdw" width="320" height="320" class="cdw"></canvas><div class="row cdc">${COLS.map(c=>`<button data-cc="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="row">${[2,4,8,14].map(w=>`<button class="btn ghost" data-cw="${w}">${w}</button>`).join('')}<button class="btn ghost" id="cdUndo">↩️</button></div>
  <div class="row"><button class="btn ghost" id="cdClr">🧽 Xoá hết</button><button class="btn" id="cdSave">📷 Lưu album</button></div><span class="mu sm">Hai đứa cùng vẽ trên một bức tranh — nét của người ấy hiện lên sau vài giây.</span>`,()=>{
  const cv=$('#cdw'),x=cv.getContext('2d');let cur=null;
  const strokes=()=>((S.state.dw||{}).s||[]);
  const paint=()=>{x.fillStyle='#fffdf8';x.fillRect(0,0,320,320);[...strokes(),...(cur?[cur]:[])].forEach(s=>{const p=String(s.p).split(';').map(q=>q.split(',').map(Number));x.strokeStyle=s.c;x.lineWidth=s.w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));if(p.length===1)x.lineTo(p[0][0]+.1,p[0][1]);x.stroke()})};
  const pos=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e;return [Math.round((t.clientX-r.left)/r.width*320),Math.round((t.clientY-r.top)/r.height*320)]};
  const down=e=>{e.preventDefault();cur={c:col,w:wd,p:pos(e).join(','),by:S.me};paint()},move=e=>{if(!cur)return;e.preventDefault();const p=pos(e).join(',');if(cur.p.split(';').length<160&&!cur.p.endsWith(p))cur.p+=';'+p;paint()},
    up=()=>{if(!cur)return;const s=[...strokes(),cur].slice(-140);cur=null;setState({dw:{s,t:Date.now()}},{silent:true});paint()};
  cv.onmousedown=down;cv.onmousemove=move;window.addEventListener('mouseup',up,{once:false});cv.ontouchstart=down;cv.ontouchmove=move;cv.ontouchend=up;
  document.querySelectorAll('[data-cc]').forEach(b=>b.onclick=()=>{col=b.dataset.cc;document.querySelectorAll('[data-cc]').forEach(q=>q.classList.toggle('on',q===b))});
  document.querySelectorAll('[data-cw]').forEach(b=>b.onclick=()=>{wd=+b.dataset.cw});
  $('#cdUndo').onclick=()=>{const s=strokes().slice();for(let i=s.length-1;i>=0;i--)if(s[i].by===S.me){s.splice(i,1);break}setState({dw:{s,t:Date.now()}},{silent:true});paint()};
  $('#cdClr').onclick=()=>{if(confirm('Xoá toàn bộ bức tranh chung?')){setState({dw:{s:[],t:Date.now()}},{silent:true});paint()}};
  $('#cdSave').onclick=()=>{paint();savePhoto(cv,'🎨 Tranh vẽ chung');dailyCoins('cdraw',10,'Tranh đẹp quá! +10🪙')};
  paint();syncPoll('#cdw','dw',paint)})}

/* ---------- 7. LÀM NHẠC BEAT (16 nhịp × 6 nhạc cụ, đồng bộ) ---------- */
const BEAT_I=[['🥁','Trống',c=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(150,c.currentTime);o.frequency.exponentialRampToValueAtTime(40,c.currentTime+.18);g.gain.setValueAtTime(.5,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.2);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.22)}],
  ['🪘','Snare',c=>beatNoise(c,.12,1800,.25)],['🔔','Hi-hat',c=>beatNoise(c,.04,8000,.12)],['👏','Vỗ tay',c=>{beatNoise(c,.06,1200,.2);beatNoise(c,.06,1400,.14,.02)}],
  ['🎸','Bass',(c,i)=>tone([55,55,65.4,73.4,82.4,73.4,65.4,49][i%8],.18,'sawtooth',.09)],['🎹','Giai điệu',(c,i)=>tone([523,659,784,659,880,784,659,587,523,659,784,1047,988,784,659,587][i],.16,'triangle',.07)]];
function beatNoise(c,d,f,v,delay=0){const n=Math.floor(c.sampleRate*d),buf=c.createBuffer(1,n,c.sampleRate),a=buf.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain();s.buffer=buf;fl.type='highpass';fl.frequency.value=f;g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(c.destination);s.start(c.currentTime+delay)}
const BEAT_DEF='1000100010001000'+'0000100000001000'+'1010101010101010'+'0000000000000000'+'1000001010000010'+'0000000000000000';
function openBeat(){let play=false,step=0,iv=null;const g=()=>((S.state.beat||{}).g||BEAT_DEF),bpm=()=>((S.state.beat||{}).bpm||100);
  openSheet('🎛️ Làm nhạc beat',`<div class="beat" id="beatG"></div><div class="row"><button class="btn" id="btPlay">▶️ Phát</button><button class="btn ghost" id="btSlow">−</button><b id="btBpm" style="align-self:center">${bpm()} BPM</b><button class="btn ghost" id="btFast">+</button></div>
  <div class="row"><button class="btn ghost" id="btRnd">🎲 Ngẫu hứng</button><button class="btn ghost" id="btClr">🧽 Xoá</button><button class="btn ghost" id="btSend">💌 Gửi người ấy</button></div><span class="mu sm">Bấm ô để bật/tắt. Bản beat dùng chung — người ấy chỉnh là bạn nghe thấy.</span>`,()=>{
  const draw=()=>{const s=g();$('#beatG').innerHTML=BEAT_I.map(([e,n],r)=>`<div class="btr"><span title="${n}">${e}</span>${[...Array(16)].map((_,c)=>`<button data-bt="${r*16+c}" class="${s[r*16+c]==='1'?'on':''} ${c%4===0?'q':''} ${play&&c===step?'cur':''}"></button>`).join('')}</div>`).join('');
    document.querySelectorAll('[data-bt]').forEach(b=>b.onclick=()=>{const i=+b.dataset.bt,s=g().split('');s[i]=s[i]==='1'?'0':'1';setState({beat:{g:s.join(''),t:Date.now()}},{silent:true});if(s[i]==='1'){const c=actx();c&&BEAT_I[Math.floor(i/16)][2](c,i%16)}draw()})};
  const tick=()=>{if(!$('#beatG')){clearInterval(iv);return}const c=actx(),s=g();if(c)BEAT_I.forEach((ins,r)=>{if(s[r*16+step]==='1')ins[2](c,step)});document.querySelectorAll('#beatG .cur').forEach(b=>b.classList.remove('cur'));document.querySelectorAll(`[data-bt]`).forEach(b=>{if(+b.dataset.bt%16===step)b.classList.add('cur')});step=(step+1)%16};
  const restart=()=>{clearInterval(iv);if(play)iv=setInterval(tick,60000/bpm()/4)};
  $('#btPlay').onclick=()=>{play=!play;$('#btPlay').textContent=play?'⏸️ Dừng':'▶️ Phát';restart();if(play)dailyCoins('beat',8,'Bản nhạc chất quá! +8🪙')};
  const setB=d=>{const b=clamp(bpm()+d,60,180);setState({beat:{bpm:b}},{silent:true});$('#btBpm').textContent=b+' BPM';restart()};$('#btSlow').onclick=()=>setB(-10);$('#btFast').onclick=()=>setB(10);
  $('#btRnd').onclick=()=>{const s=BEAT_I.map((_,r)=>[...Array(16)].map((__,c)=>Math.random()<[.3,.2,.55,.12,.3,.25][r]?'1':'0').join('')).join('');setState({beat:{g:s,t:Date.now()}},{silent:true});draw()};
  $('#btClr').onclick=()=>{setState({beat:{g:'0'.repeat(96),t:Date.now()}},{silent:true});draw()};
  $('#btSend').onclick=()=>{sendNote('🎛️ Mình vừa làm một bản beat, vào 🎮 Trò chơi → Làm nhạc beat nghe thử nha!');toast('Đã gửi 💌')};
  draw();syncPoll('#beatG','beat',draw)})}

/* ---------- 8. XÂY LÂU ĐÀI CÁT ---------- */
const SC_P=[['b','🟫','Khối cát'],['t','🏰','Tháp'],['r','🔺','Mái nhọn'],['d','🚪','Cổng'],['f','🚩','Cờ'],['s','🐚','Vỏ sò'],['x','⭐','Sao biển'],['w','🌊','Hào nước'],['e','','Xoá']];
function openSandCastle(){let sel='b';const C=12,R=9;
  openSheet('🏖️ Xây lâu đài cát',`<canvas id="scv" width="360" height="300" class="scv"></canvas><div class="row scp">${SC_P.map(([k,e,n])=>`<button class="btn ghost ${k==='b'?'on':''}" data-sp="${k}" title="${n}">${e||'🧽'}<small>${n}</small></button>`).join('')}</div>
  <div class="row"><button class="btn ghost" id="scWave">🌊 Sóng cuốn</button><button class="btn" id="scSave">📷 Chụp ảnh</button></div><span class="mu sm" id="scInfo"></span>`,()=>{
  const cv=$('#scv'),x=cv.getContext('2d'),cw=30,top=30;const grid=()=>{const g=((S.state.castle||{}).g)||'.'.repeat(C*R);return g.length===C*R?g:'.'.repeat(C*R)};
  const paint=(wave=0)=>{const g=grid();const sky=x.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#bde7ff');sky.addColorStop(.35,'#e8f7ff');sky.addColorStop(.36,'#4fc3f7');sky.addColorStop(.42,'#81d4fa');sky.addColorStop(.43,'#f4d9a6');sky.addColorStop(1,'#e2bd7f');x.fillStyle=sky;x.fillRect(0,0,360,300);
    x.font='26px serif';x.fillText('☀️',320,34);for(let i=0;i<C*R;i++){const k=g[i];if(k==='.')continue;const c=i%C,r=Math.floor(i/C),px=c*cw,py=top+r*cw;
      if(k==='b'||k==='t'||k==='d'){x.fillStyle=k==='t'?'#d9a45f':'#e2b672';x.fillRect(px,py,cw,cw);x.fillStyle='rgba(120,80,30,.25)';x.fillRect(px,py+cw-4,cw,4);if(k==='t'){x.fillStyle='#c48b45';for(let j=0;j<3;j++)x.fillRect(px+2+j*10,py-5,6,6)}if(k==='d'){x.fillStyle='#6b4423';x.beginPath();x.arc(px+15,py+18,8,Math.PI,0);x.lineTo(px+23,py+30);x.lineTo(px+7,py+30);x.fill()}}
      else if(k==='r'){x.fillStyle='#c97b4a';x.beginPath();x.moveTo(px,py+cw);x.lineTo(px+15,py+2);x.lineTo(px+30,py+cw);x.fill()}else if(k==='w'){x.fillStyle='#4fc3f7';x.fillRect(px,py+8,cw,cw-8)}
      else{x.font='22px serif';x.textAlign='center';x.fillText({f:'🚩',s:'🐚',x:'⭐'}[k],px+15,py+24);x.textAlign='left'}}
    if(wave){x.fillStyle=`rgba(79,195,247,${.85})`;x.fillRect(0,300-wave*300,360,wave*300)}
    const n=g.replace(/\./g,'').length,kinds=new Set(g.replace(/\./g,'')).size;$('#scInfo').textContent=`${n} khối · ${kinds} kiểu · ${n>=25&&kinds>=5?'🏆 Lâu đài tuyệt đẹp!':'Xây thêm cho đẹp nhé (25 khối, 5 kiểu)'}`};
  const put=e=>{const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e,c=Math.floor((t.clientX-r.left)/r.width*360/cw),rr=Math.floor(((t.clientY-r.top)/r.height*300-top)/cw);if(c<0||c>=C||rr<0||rr>=R)return;
    const g=grid().split('');const v=sel==='e'?'.':sel;if(g[rr*C+c]===v)return;g[rr*C+c]=v;setState({castle:{g:g.join(''),t:Date.now()}},{silent:true});tone(200+rr*30,.05,'sine',.04);paint()};
  cv.onclick=put;let drag=false;cv.ontouchstart=e=>{drag=true;put(e);e.preventDefault()};cv.ontouchmove=e=>{if(drag){put(e);e.preventDefault()}};cv.ontouchend=()=>drag=false;
  document.querySelectorAll('[data-sp]').forEach(b=>b.onclick=()=>{sel=b.dataset.sp;document.querySelectorAll('[data-sp]').forEach(q=>q.classList.toggle('on',q===b))});
  $('#scWave').onclick=()=>{if(!confirm('Cho sóng cuốn lâu đài để xây lại từ đầu?'))return;let w=0;noise(1.2,500,'lowpass',.05);const iv=setInterval(()=>{w+=.06;paint(Math.min(1,w));if(w>=1.2){clearInterval(iv);setState({castle:{g:'.'.repeat(C*R),t:Date.now()}},{silent:true});paint()}},40)};
  $('#scSave').onclick=()=>{savePhoto(cv,'🏖️ Lâu đài cát của đôi ta');const g=grid().replace(/\./g,'');if(g.length>=25&&new Set(g).size>=5)dailyCoins('castle',20,'Lâu đài tuyệt đẹp! +20🪙')};
  paint();syncPoll('#scv','castle',()=>paint())})}

/* ---------- 9. TRANG TRÍ BÁNH ---------- */
function openCakeDeco(){const BASE=['#ffd1dc','#fff3c4','#c8e6c9','#d7ccc8','#b3e5fc','#e1bee7','#5d4037','#ffffff'],TOP=['🍓','🍒','🫐','🍑','🌸','❤️','✨','🍫','🕯️','🍬','🥝','🌟'];let base=BASE[0],tp='🍓';const tops=[];let txt='';
  openSheet('🎂 Trang trí bánh',`<canvas id="ckv" width="320" height="320" class="cdw"></canvas><div class="row cdc">${BASE.map(c=>`<button data-kb="${c}" style="background:${c}"></button>`).join('')}</div>
  <div class="row ckt">${TOP.map(t=>`<button class="btn ghost" data-kt="${t}">${t}</button>`).join('')}</div><input id="ckTx" maxlength="24" placeholder="Chữ trên bánh (vd: Yêu em ❤️)">
  <div class="row"><button class="btn ghost" id="ckUndo">↩️ Gỡ</button><button class="btn" id="ckDone">🎁 Tặng người ấy & lưu album</button></div>`,()=>{
  const cv=$('#ckv'),x=cv.getContext('2d');const paint=()=>{x.fillStyle='#fdf2e9';x.fillRect(0,0,320,320);x.fillStyle='#e0e0e0';x.beginPath();x.ellipse(160,170,150,140,0,0,7);x.fill();
    x.fillStyle=base;x.beginPath();x.arc(160,165,125,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=10;x.setLineDash([2,16]);x.lineCap='round';x.beginPath();x.arc(160,165,116,0,7);x.stroke();x.setLineDash([]);
    if(txt){x.fillStyle=base==='#5d4037'?'#fff':'#c2185b';x.font='bold 22px "Segoe Script",cursive,sans-serif';x.textAlign='center';x.fillText(txt,160,172)}tops.forEach(([t,a,b])=>{x.font='30px serif';x.textAlign='center';x.fillText(t,a,b+10)})};
  cv.onclick=e=>{const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)/r.width*320,b=(e.clientY-r.top)/r.height*320;if(Math.hypot(a-160,b-165)>125)return;tops.push([tp,a,b]);tone(700+Math.random()*300,.06,'sine',.04);paint()};
  document.querySelectorAll('[data-kb]').forEach(b=>b.onclick=()=>{base=b.dataset.kb;paint()});document.querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{tp=b.dataset.kt;document.querySelectorAll('[data-kt]').forEach(q=>q.classList.toggle('on',q===b))});
  $('#ckTx').oninput=e=>{txt=e.target.value;paint()};$('#ckUndo').onclick=()=>{tops.pop();paint()};
  $('#ckDone').onclick=()=>{if(tops.length<3){toast('Trang trí thêm ít nhất 3 món nhé');return}savePhoto(cv,'🎂 Bánh tự tay trang trí');sendNote(`🎂 Mình vừa làm tặng bạn một chiếc bánh${txt?` “${txt}”`:''} — xem trong album nhé!`);dailyCoins('cake',15,'Bánh xinh quá! +15🪙');emoFx&&W.ready&&emoFx('🎂')};paint()})}

/* ---------- 10. ĐOÁN CẢM XÚC ---------- */
const EMO=[['vui','😄','Vui vẻ'],['buon','😢','Buồn'],['gian','😠','Giận dỗi'],['ngai','😳','Ngại ngùng'],['nho','🥺','Nhớ nhung'],['batngo','😲','Bất ngờ'],['ghen','😒','Ghen tị'],['hp','🥰','Hạnh phúc'],['met','😩','Mệt mỏi'],['so','😨','Lo sợ']];
const EMO_PAL='☀️🌧️⛈️🌈🌙⭐💔❤️💐🎁🍰☕🍜📱💬⏰🏃🛌😴🎉🎈🐱🐶🌊🔥❄️🌸🍂🚗✈️🏠💼📚🎮🎵👀🙈😶🤐💤💪🤗👋🫶🙏💸🍦'.match(/\p{Extended_Pictographic}️?/gu);
const EMO_AI={vui:['☀️🎉🎵','🎈🍦😄'],buon:['🌧️💔🙈','🍂📱😶'],gian:['⛈️🔥💬','⏰🤐💢'],ngai:['🙈🌸👀','💐🫶😶'],nho:['🌙📱⭐','✈️🏠💤'],batngo:['🎁👀🎉','📦💥😲'],ghen:['📱👀💬','🐱🐶👀'],hp:['🏠❤️🍰','🌈🤗🎵'],met:['💼📚💤','⏰🏃😴'],so:['⛈️🌙👀','🐶🌊❄️']};
function openEmoGuess(){const st=S.state.emo||{},pend=st.by&&st.by!==S.me&&st.g==null,mine=st.by===S.me&&st.g==null;
  openSheet('🎭 Đoán cảm xúc',`${pend?`<div class="card easy"><b>${nmP()} ra đề cho bạn!</b><div class="emoh">${esc(st.h)}</div>${st.s?`<span class="sm">“${esc(st.s)}”</span>`:''}<div class="emog">${EMO.map(([k,e,n])=>`<button class="btn ghost" data-eg="${k}">${e} ${n}</button>`).join('')}</div></div>`:''}
  ${mine?`<div class="card flat"><span class="sm">Đề của bạn: <b>${esc(st.h)}</b> — đang chờ ${nmP()} đoán…</span></div>`:''}
  ${st.g!=null&&st.by?`<span class="sm mu">Lượt trước: ${st.by===S.me?nmP():'Bạn'} đoán “${(EMO.find(e=>e[0]===st.g)||[])[2]||''}” — ${st.g===st.e?'✅ đúng':'❌ đáp án là '+(EMO.find(e=>e[0]===st.e)||[])[2]}</span>`:''}
  <button class="btn" id="emNew" ${mine?'disabled':''}>✍️ Ra đề cho ${nmP()}</button><button class="btn ghost" id="emAi">🤖 Đoán đề của máy</button>`,()=>{
  document.querySelectorAll('[data-eg]').forEach(b=>b.onclick=()=>{const ok=b.dataset.eg===st.e;setState({emo:{g:b.dataset.eg}},{silent:true});if(ok){addCoins(10);sfx('coin');toast('✅ Đúng rồi! Bạn hiểu người ấy ghê +10🪙');questProg('together')}else{sfx('err');toast(`❌ Người ấy đang “${EMO.find(e=>e[0]===st.e)[2]}” cơ`)}sendNote(`🎭 Mình đoán bạn đang “${EMO.find(e=>e[0]===b.dataset.eg)[2]}” ${ok?'— đúng chưa nè 🥰':''}`);closeSheet()});
  $('#emNew').onclick=()=>{let e='',h=[];openSheet('✍️ Ra đề cảm xúc',`<b>1. Bạn đang/muốn diễn tả cảm xúc nào?</b><div class="emog">${EMO.map(([k,em,n])=>`<button class="btn ghost" data-ep="${k}">${em} ${n}</button>`).join('')}</div>
    <b>2. Chọn 3 biểu tượng gợi ý (không dùng mặt cười trùng đáp án!)</b><div class="emoh" id="emH">❔❔❔</div><div class="emop">${EMO_PAL.map(p=>`<button data-ei="${p}">${p}</button>`).join('')}</div>
    <input id="emS" maxlength="60" placeholder="Gợi ý thêm (tuỳ chọn)"><button class="btn" id="emGo">Gửi đề</button>`,()=>{
    document.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>{e=b.dataset.ep;document.querySelectorAll('[data-ep]').forEach(q=>q.classList.toggle('on',q===b))});
    document.querySelectorAll('[data-ei]').forEach(b=>b.onclick=()=>{h.push(b.dataset.ei);h=h.slice(-3);$('#emH').textContent=h.join('')+'❔'.repeat(3-h.length)});
    $('#emGo').onclick=()=>{if(!e||h.length<3){toast('Chọn cảm xúc và đủ 3 biểu tượng');return}setState({emo:{by:S.me,e,h:h.join(''),s:$('#emS').value.trim().slice(0,60),g:null,t:Date.now()}},{silent:true});sendNote(`🎭 Đoán xem mình đang cảm thấy gì: ${h.join('')} — vào 🎮 Trò chơi → Đoán cảm xúc`);toast('Đã gửi đề 💌');closeSheet()}})};
  $('#emAi').onclick=()=>{const k=EMO[Math.floor(Math.random()*EMO.length)],hs=EMO_AI[k[0]];const h=hs[Math.floor(Math.random()*hs.length)];
    openSheet('🤖 Máy ra đề',`<div class="emoh">${h}</div><div class="emog">${EMO.map(([kk,e,n])=>`<button class="btn ghost" data-ea="${kk}">${e} ${n}</button>`).join('')}</div>`,()=>document.querySelectorAll('[data-ea]').forEach(b=>b.onclick=()=>{const ok=b.dataset.ea===k[0];toast(ok?'✅ Chuẩn! +3🪙':`❌ Đáp án: ${k[1]} ${k[2]}`);if(ok){addCoins(3);sfx('coin')}else sfx('err');setTimeout(()=>$('#emAi')||openEmoGuess(),50)}))}})}

/* ---------- 11. AI HIỂU AI 1 PHÚT ---------- */
const WW=[['Trà sữa','Cà phê'],['Biển','Núi'],['Mèo','Chó'],['Sáng sớm','Đêm khuya'],['Phim hài','Phim kinh dị'],['Ăn cay','Ăn ngọt'],['Ở nhà','Đi chơi'],['Nhắn tin','Gọi điện'],['Mùa hè','Mùa đông'],['Phở','Bún chả'],['Đọc sách','Xem phim'],['Hoa hồng','Hướng dương'],
  ['Ngủ nướng','Dậy sớm'],['Mưa','Nắng'],['Kem','Bánh ngọt'],['Đi bộ','Đi xe'],['Nhạc ballad','Nhạc sôi động'],['Chụp ảnh','Được chụp'],['Nấu ăn','Rửa bát'],['Quà bất ngờ','Quà theo ý'],['Du lịch gần','Du lịch xa'],['Ôm','Nắm tay'],['Màu hồng','Màu xanh'],['Game','Thể thao'],
  ['Lẩu','Nướng'],['Thư tay','Tin nhắn dài'],['Cắm trại','Khách sạn'],['Trà','Nước ép'],['Ồn ào','Yên tĩnh'],['Kế hoạch','Ngẫu hứng'],['Trăng','Sao'],['Socola','Vani']];
function openWhoWho(){const d=todayKey(),st=S.state.ww&&S.state.ww.d===d?S.state.ww:{d},mine=st[S.me],their=st[partner()];const qs=[...WW].map((q,i)=>[i,seeded(strHash(d+'ww'+i))()]).sort((a,b)=>a[1]-b[1]).slice(0,12).map(a=>a[0]);
  const score=(A,B)=>A&&B?A.gu.filter((g,i)=>g===B.me[i]).length:null;
  openSheet('⏱️ Ai hiểu ai 1 phút',`<p class="mu sm" style="margin:0">60 giây · 12 câu “cái này hay cái kia”. Mỗi câu chọn cho <b>bạn</b> rồi đoán <b>${nmP()}</b>. Bộ câu đổi mỗi ngày.</p>
  ${mine?`<div class="card flat"><b>Bạn đã chơi hôm nay</b>${their?`<span>🫵 Bạn đoán đúng <b>${score(mine,their)}/12</b> · 💞 ${nmP()} đoán đúng <b>${score(their,mine)}/12</b></span>${score(mine,their)+score(their,mine)>=18?'<b>💯 Hai bạn hiểu nhau quá!</b>':''}
    <div class="wwr">${qs.map((q,i)=>`<span>${esc(WW[q][mine.me[i]]||'—')} / ${esc(WW[q][their.me[i]]||'—')}</span>`).join('')}</div>`:`<span class="mu sm">Chờ ${nmP()} chơi để so kết quả…</span>`}</div>`:'<button class="btn" id="wwGo">▶️ Bắt đầu 60 giây</button>'}`,()=>{
  const g=$('#wwGo');if(!g)return;g.onclick=()=>{const A={me:[],gu:[]};let i=0,ph=0;const t0=Date.now();
    const draw=()=>{const left=Math.max(0,60-Math.floor((Date.now()-t0)/1000));if(!left||i>=12)return fin();const q=WW[qs[i]];
      $('#sheetBody').innerHTML=`<div class="wwt"><b>${left}s</b><span>Câu ${i+1}/12</span></div><b class="wwq">${ph?`💞 ${nmP()} chọn gì?`:'🫵 Bạn chọn gì?'}</b><div class="wwo"><button class="btn" data-w="0">${esc(q[0])}</button><button class="btn" data-w="1">${esc(q[1])}</button></div>`;
      document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{(ph?A.gu:A.me).push(+b.dataset.w);tone(ph?660:520,.05);if(ph){i++;ph=0}else ph=1;draw()})};
    const tm=setInterval(()=>{if(!$('.wwt')){clearInterval(tm);return}const left=Math.max(0,60-Math.floor((Date.now()-t0)/1000));$('.wwt b').textContent=left+'s';if(!left){clearInterval(tm);fin()}},250);
    let done=false;const fin=()=>{if(done)return;done=true;clearInterval(tm);while(A.me.length<12)A.me.push(-1);while(A.gu.length<12)A.gu.push(-1);setState({ww:{d,[S.me]:A,[partner()]:their||null}},{silent:true});addCoins(8);questProg('together');
      sendNote('⏱️ Mình chơi xong “Ai hiểu ai 1 phút” hôm nay rồi, tới lượt bạn!');toast('Xong! +8🪙');setTimeout(openWhoWho,200)};draw()}})}

/* ---------- 12. VIẾT TIẾP THƯ ---------- */
const LT_START=['Gửi người mình thương, hôm nay mình nhớ nhất là…','Ngày xửa ngày xưa, có hai đứa nhóc…','Nếu được đi đâu đó cùng nhau ngay lúc này, mình muốn…','Lời hứa mình muốn giữ trong năm nay là…','Điều làm mình bất ngờ nhất về bạn là…'];
function openLetter(){const st=S.state.lt||{},lines=st.lines||[],turn=lines.length?lines[lines.length-1].w!==S.me:true,arc=(S.state.ltArc||[]);
  openSheet('💌 Viết tiếp thư',`${lines.length?`<div class="ltp"><b>${esc(st.title||'Lá thư chung')}</b>${lines.map(l=>`<p class="${l.w===S.me?'me':''}">${esc(l.x)}</p>`).join('')}</div>`:
    `<b>Chọn câu mở đầu:</b>${LT_START.map((s,i)=>`<button class="btn ghost" data-ls="${i}" style="text-align:left">${esc(s)}</button>`).join('')}`}
  ${lines.length?(turn?`<textarea id="ltIn" rows="3" maxlength="240" placeholder="Viết tiếp một câu…"></textarea><button class="btn" id="ltGo">✍️ Viết tiếp</button>`:`<span class="mu sm">⏳ Chờ ${nmP()} viết tiếp…</span>`):''}
  ${lines.length>=6?`<button class="btn ghost" id="ltEnd">📮 Hoàn thành & cất vào hộp thư (${lines.length} câu)</button>`:lines.length?`<span class="mu sm">Viết đủ 6 câu là có thể hoàn thành lá thư.</span>`:''}
  ${arc.length?`<details><summary>📚 Thư đã viết (${arc.length})</summary>${arc.slice().reverse().map(a=>`<div class="ltp sm"><b>${esc(a.title)}</b> <small class="mu">${new Date(a.t).toLocaleDateString('vi-VN')}</small><p>${esc(a.x)}</p></div>`).join('')}</details>`:''}`,()=>{
  document.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>{setState({lt:{title:'Thư '+new Date().toLocaleDateString('vi-VN'),lines:[{w:S.me,x:LT_START[+b.dataset.ls],t:Date.now()}]}},{silent:true});sendNote('💌 Mình vừa mở một lá thư chung, viết tiếp giúp mình nhé!');openLetter()});
  const g=$('#ltGo');if(g)g.onclick=()=>{const v=$('#ltIn').value.trim();if(v.length<3){toast('Viết dài hơn chút nha');return}setState({lt:{lines:[...lines,{w:S.me,x:v.slice(0,240),t:Date.now()}].slice(-30)}},{silent:true});sfx('msg');if(lines.length===1)addCoins(5);openLetter()};
  const e=$('#ltEnd');if(e)e.onclick=()=>{const x=lines.map(l=>l.x).join(' ');setState({ltArc:[...arc,{title:st.title||'Lá thư chung',x:x.slice(0,3000),t:Date.now()}].slice(-12),lt:{lines:[],title:''}},{silent:true});addCoins(20);fireworks(2);toast('📮 Lá thư đã được cất vào hộp thư kỷ niệm +20🪙');questProg('together');openLetter()};
  if(!turn&&lines.length)syncPoll('.ltp','lt',()=>{if($('.ltp'))openLetter()})})}

/* ---------- 13. HẸN HÒ THEO CỐT TRUYỆN ---------- */
const STORY={
 c1:{n:'Chương 1 · Buổi hẹn bên hồ',nodes:{
  s:{t:'Chiều thứ bảy, hai bạn hẹn nhau ở bờ hồ. Gió nhẹ, hàng liễu rủ xuống mặt nước. Ai đó đề nghị…',o:[['Đạp vịt trên hồ 🦢','a',1],['Ngồi ghế đá ăn kem 🍦','b',1],['Đi dạo quanh hồ 🚶','c',1]]},
  a:{t:'Con vịt đạp chạy chậm rì, còn bị lệch về một bên. Hai bạn cười không ngớt. Bất chợt trời đổ mưa bóng mây!',o:[['Lấy áo khoác che cho nhau 🧥','d',2],['Đạp thật nhanh vào bờ 💨','e',1]]},
  b:{t:'Que kem chảy xuống tay, ai đó lấy khăn giấy lau giúp. Một cụ già bán hoa đi ngang qua…',o:[['Mua một bó hoa nhỏ 💐','d',2],['Mời cụ ngồi nghỉ, mua giúp cụ 🌼','d',2],['Mỉm cười chào cụ 👋','e',1]]},
  c:{t:'Đi được nửa vòng hồ, hai bạn gặp một nhóm hát rong đang chơi bài hát quen thuộc.',o:[['Hát theo thật to 🎤','d',2],['Nắm tay nhau đung đưa 💃','d',2],['Quay video lưu lại 📱','e',1]]},
  d:{t:'Hoàng hôn buông xuống, mặt hồ ánh cam rực rỡ. Đây là khoảnh khắc đẹp nhất trong ngày.',o:[['Chụp ảnh chung 📸','end',1],['Nói lời cảm ơn vì đã ở bên 💬','end',2]]},
  e:{t:'Hai bạn tìm một quán nhỏ ven hồ, gọi hai cốc trà nóng và ngồi kể chuyện tuần qua.',o:[['Kể chuyện vui nhất tuần 😆','end',1],['Lên kế hoạch cho buổi hẹn sau 🗓️','end',2]]}}},
 c2:{n:'Chương 2 · Chuyến đi phố núi',nodes:{
  s:{t:'Một chuyến đi ngắn lên phố núi se lạnh. Xe vừa đến nơi, sương còn phủ khắp đồi thông.',o:[['Đi chợ đêm ăn bánh nướng 🔥','a',1],['Thuê xe đạp dạo đồi thông 🚲','b',1]]},
  a:{t:'Chợ đêm đông vui. Một gian hàng bán len thủ công có đôi khăn quàng giống hệt nhau.',o:[['Mua khăn đôi 🧣','c',2],['Ăn thêm sữa đậu nóng 🥛','c',1]]},
  b:{t:'Con dốc dài quá, một người đạp hụt hơi. Người kia…',o:[['Xuống đẩy xe cùng 💪','c',2],['Đạp lên trước, đợi ở đỉnh dốc 🏁','c',1]]},
  c:{t:'Buổi tối trong căn homestay gỗ, ngoài trời lạnh dần. Có một cây đàn ghi-ta treo trên tường.',o:[['Đàn hát một bài 🎸','d',2],['Ngồi bên lò sưởi kể chuyện ngày bé 🔥','d',2],['Ngắm sao trên ban công ⭐','d',2]]},
  d:{t:'Sáng hôm sau, trước khi về, hai bạn được chọn một món kỷ niệm.',o:[['Viết lời nhắn treo lên cây ước nguyện 🌳','end',2],['Mua một chậu sen đá nhỏ 🪴','end',1]]}}},
 c3:{n:'Chương 3 · Đêm mưa ở nhà',nodes:{
  s:{t:'Mưa lớn suốt buổi tối, điện chập chờn rồi tắt hẳn. Căn nhà chỉ còn ánh nến.',o:[['Bày trò kể chuyện ma 👻','a',1],['Nấu mì gói ăn chung 🍜','b',2]]},
  a:{t:'Câu chuyện ma “đáng sợ” khiến người kể tự giật mình trước. Cả hai cười lăn.',o:[['Ôm nhau cho đỡ sợ 🤗','c',2],['Đổi sang kể chuyện cười 😂','c',1]]},
  b:{t:'Mì hơi nhạt vì quên gói gia vị, nhưng ăn dưới ánh nến lại thấy ngon lạ.',o:[['Cùng rửa bát 🧽','c',2],['Người nấu được miễn rửa bát 😎','c',1]]},
  c:{t:'Điện có lại. Ngoài trời vẫn mưa rả rích, mùi đất ẩm thơm thơm.',o:[['Viết một lời hứa cho nhau ✍️','end',2],['Mở bộ phim hai đứa thích 🎬','end',1]]}}}};
function stP(s){try{return JSON.parse(typeof s.p==='string'?s.p:'{}')}catch(e){return {}}}
function storyEnd(h){return h>=7?['💞 Kết thúc ngọt ngào','Hai bạn luôn chọn nghĩ cho nhau — một buổi hẹn trọn vẹn!']:h>=5?['😊 Kết thúc ấm áp','Một kỷ niệm dễ thương nữa được cất vào ký ức.']:['🙂 Kết thúc vui vẻ','Lần sau hãy thử những lựa chọn ngọt ngào hơn nhé!']}
function openStory(ch){const st=S.state.sty||{};if(!ch){const done=st.done||{};openSheet('📖 Hẹn hò theo cốt truyện',`<p class="mu sm" style="margin:0">Mỗi người chọn riêng. Nếu hai bạn chọn giống nhau: +1 💗 thêm. Chọn khác nhau thì “số phận” quyết định.</p>
  ${Object.entries(STORY).map(([k,c])=>`<button class="btn ${st.ch===k&&!st.fin?'':'ghost'}" data-sc="${k}">${c.n}${done[k]?` · ${done[k]}💗`:''}${st.ch===k&&!st.fin?' · đang chơi':''}</button>`).join('')}<button class="btn ghost" id="stSolo">🙋 Chơi một mình (chọn thay cả hai)</button>`,()=>{
  document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>{const k=b.dataset.sc;if(st.ch!==k||st.fin)setState({sty:{ch:k,n:'s',p:'{}',h:0,fin:0,solo:0,log:[]}},{silent:true});openStory(k)});
  $('#stSolo').onclick=()=>{const k=Object.keys(STORY).find(k=>!(st.done||{})[k])||'c1';setState({sty:{ch:k,n:'s',p:'{}',h:0,fin:0,solo:1,log:[]}},{silent:true});openStory(k)}});return}
  const C=STORY[ch],s=S.state.sty;if(s.fin){const [a,b]=storyEnd(s.h);openSheet(C.n,`<div class="card easy"><b>${a}</b><span>${b}</span><b>${s.h} 💗</b></div><div class="ltp sm">${(s.log||[]).map(l=>`<p>${esc(l)}</p>`).join('')}</div><button class="btn" id="stBack">📖 Chọn chương khác</button>`,()=>$('#stBack').onclick=()=>openStory());return}
  const N=C.nodes[s.n],my=stP(s)[S.me];
  openSheet(C.n,`<div class="sty"><p>${esc(N.t)}</p></div>${N.o.map((o,i)=>`<button class="btn ${my===i?'':'ghost'}" data-so="${i}" ${my!=null&&!s.solo?'disabled':''}>${esc(o[0])}</button>`).join('')}
  ${my!=null&&!s.solo?`<span class="mu sm">⏳ Chờ ${nmP()} chọn…</span>`:''}<span class="mu sm">💗 ${s.h||0}</span>`,()=>{
  document.querySelectorAll('[data-so]').forEach(b=>b.onclick=()=>{const i=+b.dataset.so;const p={...stP(s),[S.me]:i};if(s.solo)p[partner()]=i;
    if(p[S.me]!=null&&p[partner()]!=null){const same=p[S.me]===p[partner()],pick=same?i:[p[S.me],p[partner()]][Math.random()<.5?0:1],o=N.o[pick],h=(s.h||0)+o[2]+(same&&!s.solo?1:0),log=[...(s.log||[]),`${N.t.slice(0,60)}… → ${o[0]}${same&&!s.solo?' (cùng chọn 💞)':''}`];
      if(o[1]==='end'){setState({sty:{p:'{}',h,fin:1,log}},{silent:true});setState({sty:{done:{...((S.state.sty||{}).done||{}),[ch]:h}}},{silent:true});addCoins(10+h*2);questProg('together');fireworks(1);sendNote(`📖 Hai đứa vừa đi hết “${C.n}” với ${h}💗`)}
      else{setState({sty:{n:o[1],p:'{}',h,log}},{silent:true});if(!same&&!s.solo)toast(`Hai bạn chọn khác nhau — số phận chọn: ${o[0]}`)}}
    else{setState({sty:{p:JSON.stringify(p)}},{silent:true});sendNote(`📖 Mình đã chọn trong “${C.n}”, tới lượt bạn chọn nhé!`)}openStory(ch)});
  if(my!=null&&!s.solo)syncPoll('.sty','sty',()=>{if($('.sty'))openStory(ch)})})}

/* ---------- đăng ký vào trung tâm trò chơi ---------- */
const bestTxt=k=>{const b=(S.state.best31||{})[k]||{};return `Kỷ lục: ${b[S.me]??'—'} / ${b[partner()]??'—'}`};
[['Chơi nhanh','🔤','Nối chữ',()=>{const w=S.state.wc;return w&&!w.win&&w.turn===S.me?'🟢 Đến lượt bạn':'Từ ghép 2 tiếng'},openWordChain],['Chơi nhanh','💰','Ai là triệu phú',()=>'15 câu · 3 quyền trợ giúp',openMillion],
 ['Chơi nhanh','🦀','Bầu cua',()=>'Xu trong game',openBauCua],['Chơi nhanh','🧱','Xếp gạch',()=>bestTxt('tet'),openTetris],['Hành động 3D','🏃','Chạy vô tận',()=>bestTxt('run'),openRunner],
 ['Sáng tạo','🎨','Vẽ chung',()=>'Cùng vẽ một bức tranh',openCoDraw],['Sáng tạo','🎛️','Làm nhạc beat',()=>'16 nhịp · 6 nhạc cụ',openBeat],['Sáng tạo','🏖️','Xây lâu đài cát',()=>'Xây chung',openSandCastle],['Sáng tạo','🎂','Trang trí bánh',()=>'Tặng người ấy',openCakeDeco],
 ['Trò chơi tình yêu','🎭','Đoán cảm xúc',()=>{const e=S.state.emo||{};return e.by&&e.by!==S.me&&e.g==null?'🟢 Có đề chờ bạn':'Ra đề bằng biểu tượng'},openEmoGuess],
 ['Trò chơi tình yêu','⏱️','Ai hiểu ai 1 phút',()=>{const w=S.state.ww||{};return w.d===todayKey()&&w[S.me]?'✅ Đã chơi hôm nay':'Bộ câu mới mỗi ngày'},openWhoWho],
 ['Trò chơi tình yêu','💌','Viết tiếp thư',()=>{const l=(S.state.lt||{}).lines||[];return l.length&&l[l.length-1].w!==S.me?'🟢 Đến lượt bạn viết':'Mỗi người một câu'},openLetter],
 ['Trò chơi tình yêu','📖','Hẹn hò theo cốt truyện',()=>'3 chương',()=>openStory()]].forEach(([grp,e,n,sub,open])=>addGame({grp,e,n,sub,open}));
