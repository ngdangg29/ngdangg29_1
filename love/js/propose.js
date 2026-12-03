/* ================= 3.9: 💡 Đề xuất dạng câu hỏi =================
   Mỗi lần hiện 1 câu hỏi "Bạn có muốn…?" — trả lời 💖 Rất muốn / 👍 Có / ⏳ Để sau / ✕ Không. Cả hai cùng trả lời, xem chỗ hai đứa cùng muốn.
   Kết quả sao chép gửi Claude để làm bản sau. */
const PROPOSE=[
 ['Tương tác đôi','🫂','Ôm từ xa bằng rung máy: giữ nút thì máy người ấy rung theo nhịp tim','p_hug'],
 ['Tương tác đôi','💃','Nhảy đôi theo nhạc: hai nhân vật nhảy đồng bộ, bấm đúng nhịp được điểm','p_dance'],
 ['Tương tác đôi','🛶','Chèo thuyền đôi trên hồ: hai người cùng chèo, lệch nhịp thì thuyền xoay','p_boat'],
 ['Tương tác đôi','🎠','Công viên giải trí: vòng đu quay, tàu lượn, nhà ma đi cùng nhau','p_park'],
 ['Tương tác đôi','📸','Chụp ảnh đôi trong 3D có khung & tạo dáng chung, lưu vào album','p_photo2'],
 ['Tương tác đôi','🍳','Nấu ăn đôi: mỗi người làm một bước, xong món mới được ăn','p_cook2'],
 ['Tương tác đôi','🌙','Ngắm sao trên mái nhà, chỉ chòm sao và đặt tên sao cho nhau','p_stars'],
 ['Tương tác đôi','🎤','Karaoke đôi chấm điểm, song ca một bài','p_karaoke'],
 ['Trò chơi','🧩','Xếp hình ghép ảnh kỷ niệm của hai bạn (ảnh trong album)','p_jigsaw'],
 ['Trò chơi','🃏','Bài Uno/Tiến lên 2 người','p_cards'],
 ['Trò chơi','🏓','Bóng bàn / cầu lông 3D hai người','p_pong'],
 ['Trò chơi','🎯','Ném phi tiêu, bắn cung ở hội chợ thị trấn','p_darts'],
 ['Trò chơi','🏎️','Đua xe hai người trên đường đua có vòng, tính giờ','p_race2'],
 ['Trò chơi','🕵️','Truy tìm kho báu theo manh mối người ấy giấu trong nhà','p_treasure'],
 ['Trò chơi','🧠','Đố vui kiến thức hằng ngày, bảng xếp hạng hai người','p_trivia'],
 ['Trò chơi','🐟','Nuôi cá cảnh, hồ cá chung trong nhà','p_aqua'],
 ['Câu hỏi','💬','Câu hỏi mỗi ngày: hai người cùng trả lời, mở đáp án khi cả hai xong','p_dailyq'],
 ['Câu hỏi','❓','36 câu hỏi để yêu nhau sâu hơn (theo 3 cấp độ)','p_36q'],
 ['Câu hỏi','📝','Tự đặt câu hỏi đố người ấy về mình','p_myq'],
 ['Câu hỏi','🔮','Bói vui tình yêu theo cung hoàng đạo / ngày sinh','p_horo'],
 ['Thế giới','🏙️','Thành phố lớn hơn: nhà hàng, tiệm bánh, tiệm hoa, khu vui chơi','p_city'],
 ['Thế giới','⛰️','Khu cắm trại trên núi có lửa trại và lều','p_camp'],
 ['Thế giới','🚂','Tàu hoả chạy vòng quanh bản đồ, lên tàu đi tham quan','p_train'],
 ['Thế giới','🌦️','Thời tiết theo vị trí thật của mỗi người','p_weather'],
 ['Thế giới','🏖️','Đảo nghỉ dưỡng riêng, đi thuyền ra đảo','p_island'],
 ['Thế giới','🐾','Thêm động vật hoang dã: hươu, sóc, chim, bướm','p_wild'],
 ['Nhà & đồ','🏡','Thiết kế nhà tự do: kéo tường, đổi mái, sơn ngoại thất','p_build'],
 ['Nhà & đồ','🪴','Vườn trồng hoa theo mùa, hoa nở thật theo ngày','p_garden'],
 ['Nhà & đồ','🛋️','Thêm 100 món nội thất mới theo phong cách Hàn, Nhật, Bắc Âu','p_furn'],
 ['Nhà & đồ','👗','Tủ quần áo: thay đồ đôi, phụ kiện, kiểu tóc mới','p_outfit'],
 ['Tiện ích','📅','Lịch chung: hẹn hò, sinh nhật, kỷ niệm, nhắc trước','p_cal'],
 ['Tiện ích','💰','Sổ chi tiêu chung khi đi chơi, chia tiền','p_budget'],
 ['Tiện ích','📍','Chia sẻ vị trí tạm thời khi đi gặp nhau','p_loc'],
 ['Tiện ích','🎵','Nghe nhạc cùng lúc (đồng bộ bài hát)','p_music'],
 ['Tiện ích','📞','Gọi video ngay trong app','p_call'],
 ['Tiện ích','🌐','App trên máy tính (Windows/Mac) đồng bộ với điện thoại','p_desktop'],
 ['Kỷ niệm','📔','Nhật ký chung mỗi ngày 1 dòng, xem lại “ngày này năm trước”','p_diary'],
 ['Kỷ niệm','🎞️','Tự làm video kỷ niệm từ ảnh trong album','p_video'],
 ['Kỷ niệm','🗺️','Bản đồ những nơi đã đi cùng nhau','p_map'],
 ['Kỷ niệm','🏆','Bảng vàng thành tích tình yêu theo năm','p_award'],
 ['Phần thưởng','🎁','Hộp quà bí ẩn mỗi tuần, mở cùng nhau','p_box'],
 ['Phần thưởng','🛒','Cửa hàng đổi xu lấy “phiếu yêu thương” thật (ví dụ: phiếu được ôm 10 phút)','p_coupon'],
 ['Phần thưởng','📈','Cấp độ tình yêu tăng theo hoạt động, mở khoá vật phẩm','p_level'],
];
const PVOTE=[['love','💖 Rất muốn'],['yes','👍 Có'],['later','⏳ Để sau'],['no','✕ Không']];
const PR={tab:'ask',cat:''};
function prVote(id,w){return ((S.state.roadmap||{})[id]||{})[w]||''}
function openRoadmap(){openSheet('💡 Đề xuất cho app','<div id="rmBody" class="pr"></div>',()=>prRender())}
function prRender(){const b=$('#rmBody');if(!b)return;const me=S.me,pt=partner(),E=S.state.emoji||{};
  const todo=PROPOSE.filter(p=>!prVote(p[3],me)),done=PROPOSE.length-todo.length,pct=Math.round(done/PROPOSE.length*100);
  const tabs=`<div class="g-chips">${[['ask',`❓ Trả lời (${todo.length})`],['both','💞 Hai đứa cùng muốn'],['all','📋 Tất cả'],['new','✨ Mới cập nhật'],['mine','✍️ Ý tưởng riêng']].map(([k,l])=>`<button class="chip ${PR.tab===k?'on':''}" data-pt="${k}">${l}</button>`).join('')}</div>
    <div class="pr-prog"><i style="width:${pct}%"></i></div><div class="mu sm">Đã trả lời ${done}/${PROPOSE.length} câu</div>`;
  let main='';
  if(PR.tab==='ask'){const q=todo[0];main=q?`<div class="pr-card"><span class="pill sm">${esc(q[0])}</span><div class="pr-e">${q[1]}</div><h3>Bạn có muốn app có…</h3><p>${esc(q[2])}?</p>
      ${prVote(q[3],pt)?`<div class="mu sm">${E[pt]||''} ${esc(nm(pt))} đã trả lời — trả lời xong sẽ thấy</div>`:''}
      <div class="pr-ans">${PVOTE.map(([k,l])=>`<button data-pv="${q[3]}:${k}">${l}</button>`).join('')}</div></div><button class="btn ghost sm" id="prSkip">Bỏ qua câu này</button>`
    :`<div class="pr-card"><div class="pr-e">🎉</div><h3>Đã trả lời hết!</h3><p>Xem mục “Hai đứa cùng muốn” rồi bấm sao chép gửi Claude.</p></div>`}
  else if(PR.tab==='both'||PR.tab==='all'){const score=p=>{const v=[prVote(p[3],me),prVote(p[3],pt)],w={love:3,yes:2,later:.5,no:-2,'':0};return w[v[0]]+w[v[1]]};
    const L=(PR.tab==='both'?PROPOSE.filter(p=>['love','yes'].includes(prVote(p[3],me))&&['love','yes'].includes(prVote(p[3],pt))):PROPOSE).slice().sort((a,c)=>score(c)-score(a));
    main=L.length?`<div class="pr-list">${L.map(p=>{const a=prVote(p[3],me),c=prVote(p[3],pt),lb=v=>v?PVOTE.find(x=>x[0]===v)[1]:'—';return `<div class="pr-row"><span class="e">${p[1]}</span><div class="sp"><b class="sm">${esc(p[2])}</b><div class="mu sm">${esc(nm(me))}: ${lb(a)} · ${esc(nm(pt))}: ${lb(c)}</div></div><button class="btn ghost sm" data-pe="${p[3]}">Sửa</button></div>`}).join('')}</div>`:'<p class="mu sm">Chưa có ý tưởng nào cả hai cùng muốn — trả lời thêm nhé.</p>'}
  else if(PR.tab==='new')main=`<div class="card flat"><div class="lbl">Mới trong bản ${RELEASE.v}</div><ul class="sm" style="margin:0;padding-left:18px">${RELEASE.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  else main=`<form id="fIdea" class="pr-idea"><textarea id="ideaTxt" rows="3" maxlength="400" placeholder="Muốn app có thêm gì? Sửa gì cho tiện hơn?"></textarea><button class="btn" type="submit">Gửi ý tưởng</button></form>
    ${(S.ideas||[]).length?S.ideas.map(i=>`<div class="note ${i.from===me?'me':''}" style="max-width:100%">${esc(i.text)}<small>${esc(nm(i.from))} · ${fmtD(new Date(i.t))}</small></div>`).join(''):'<p class="mu sm" style="margin:0">Chưa có ý tưởng riêng nào.</p>'}`;
  b.innerHTML=tabs+main+`<button class="btn ghost" id="rmCopy">📋 Sao chép kết quả để gửi Claude</button><textarea id="rmOut" rows="6" readonly hidden aria-label="Kết quả"></textarea>`;
  b.querySelectorAll('[data-pt]').forEach(x=>x.onclick=()=>{PR.tab=x.dataset.pt;prRender()});
  b.querySelectorAll('[data-pv]').forEach(x=>x.onclick=()=>{const [id,v]=x.dataset.pv.split(':');setState({roadmap:{[id]:{[me]:v}}},{silent:true});sfx('tap');const c=b.querySelector('.pr-card');if(c){c.classList.add('out');setTimeout(prRender,180)}else prRender()});
  b.querySelectorAll('[data-pe]').forEach(x=>x.onclick=()=>{const p=PROPOSE.find(q=>q[3]===x.dataset.pe);openSheet('Sửa câu trả lời',`<p><b>${p[1]} ${esc(p[2])}?</b></p><div class="pr-ans">${PVOTE.map(([k,l])=>`<button data-pv2="${k}" class="${prVote(p[3],me)===k?'on':''}">${l}</button>`).join('')}</div>`,()=>document.querySelectorAll('.sheet [data-pv2]').forEach(y=>y.onclick=()=>{setState({roadmap:{[p[3]]:{[me]:y.dataset.pv2}}},{silent:true});closeSheet();setTimeout(openRoadmap,60)}))});
  const sk=$('#prSkip');if(sk)sk.onclick=()=>{const q=todo[0];setState({roadmap:{[q[3]]:{[me]:'later'}}},{silent:true});prRender()};
  const f=$('#fIdea');if(f)f.onsubmit=async ev=>{ev.preventDefault();const t=$('#ideaTxt').value.trim();if(!t)return;$('#ideaTxt').value='';try{await S.B.col('ideas').add({from:me,text:t,t:Date.now()});toast('Đã ghi ý tưởng 💡')}catch(e){toast('Chưa gửi được');$('#ideaTxt').value=t}};
  $('#rmCopy').onclick=()=>{const lines=['KẾT QUẢ ĐỀ XUẤT — Nhà Của Đôi Ta '+RELEASE.v];PVOTE.forEach(([k,l])=>{const fs=PROPOSE.filter(p=>['A','B'].some(w=>prVote(p[3],w)===k));if(fs.length)lines.push('\n'+l+':',...fs.map(p=>`- ${p[2]} (${['A','B'].map(w=>nm(w)+': '+(prVote(p[3],w)||'–')).join(', ')})`))});
    if((S.ideas||[]).length)lines.push('\nÝ tưởng riêng:',...S.ideas.map(i=>`- ${nm(i.from)}: ${i.text}`));const o=$('#rmOut');o.hidden=false;o.value=lines.join('\n');copyText(o)}}
S.rmRefresh=()=>{const b=$('#rmBody');if(!b||document.activeElement&&document.activeElement.id==='ideaTxt')return;prRender()};
