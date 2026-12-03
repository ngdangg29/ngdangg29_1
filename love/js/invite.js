/* ================= 3.6: Rủ người ấy chơi game =================
   - Thiệp mời bật lên máy người ấy (kèm thông báo hệ thống): 🎮 Vào chơi / ⏰ Để sau; người mời biết đã nhận lời hay hẹn sau.
   - Tạo ván cờ đấu người ấy là tự gửi lời mời; đang chờ thì có nút 🔔 Nhắc người ấy.
   - Báo "Đến lượt bạn" cho các ván cờ khi người ấy vừa đi (cả khi đang ở tab khác).
   - Tab Trò chơi có nút 📣 Rủ người ấy chơi → chọn trò bất kỳ. */
function gInvite(n,e,bg){const pt=partner(),iv={id:uid(),n,e,bg:bg||'',from:S.me,to:pt,t:Date.now()};
  setState({gInv:iv,gInvR:null},{silent:true});sendNote(`${e} ${nm(S.me)} rủ bạn chơi ${n}! Bấm “Vào chơi” trên thiệp mời hoặc vào 🎮 Trò chơi.`);
  try{sfx('love')}catch(x){}toast(`📣 Đã rủ ${nm(pt)} chơi ${n}`)}
function gOpen(iv){if(iv.bg&&typeof BGN!=='undefined'&&BGN[iv.bg]){const m=bgShared(iv.bg);if(m&&!m.win){BG.g=iv.bg;BG.mode='pvp';drawBoard()}else openBoardMenu(iv.bg);return}
  const g=GAMES31.find(x=>x.n===iv.n);if(g)g.open();else{S.tab='games';ls.set('tab','games');render()}}
function openInvitePick(){const pt=partner();
  openSheet(`📣 Rủ ${esc(nm(pt))} chơi`,`<p class="mu sm" style="margin:0">Chọn trò — ${esc(nm(pt))} sẽ nhận thiệp mời bật lên màn hình.</p><div class="ixg">${GAMES31.map((g,i)=>`<button class="btn ghost" data-ip="${i}"><b style="font-size:26px">${g.e}</b>${esc(g.n)}</button>`).join('')}</div>`,
    b=>b.querySelectorAll('[data-ip]').forEach(x=>x.onclick=()=>{const g=GAMES31[+x.dataset.ip];const bg=typeof BGN!=='undefined'?Object.keys(BGN).find(k=>BGN[k].n===g.n):'';
      closeSheet();if(bg){setTimeout(()=>openBoardMenu(bg),60);toast('Chọn “Đấu với người ấy” để tạo ván — lời mời sẽ tự gửi');return}gInvite(g.n,g.e);setTimeout(()=>g.open(),60)}))}
/* cờ: tạo ván đấu người ấy → tự gửi lời mời; đang chờ → nút nhắc */
(function(){const _o=openBoardMenu;openBoardMenu=function(g){_o(g);const I=BGN[g],pv=$('#bgPvp');if(pv)pv.addEventListener('click',()=>gInvite(I.n,I.e,g));
  const m=bgShared(g),c=$('#bgCont');if(c&&m&&!m.win&&m.turnW!==S.me){const b=document.createElement('button');b.className='btn ghost';b.id='bgPoke';b.textContent=`🔔 Nhắc ${nm(partner())} đi tiếp`;
    b.onclick=()=>{const last=+ls.get('poke_'+g,0);if(Date.now()-last<60e3){toast('Vừa nhắc rồi — đợi một chút nhé');return}ls.set('poke_'+g,Date.now());gInvite(I.n,I.e,g)};c.after(b)}}})();
/* tab Trò chơi: nút rủ chơi */
(function(){const _v=viewGames;viewGames=function(m){_v(m);if(!GAMES31.length||m.querySelector('#btnInvG'))return;const h=m.querySelector('h2');if(!h)return;
  const b=document.createElement('button');b.className='btn';b.id='btnInvG';b.style.width='100%';b.textContent=`📣 Rủ ${nm(partner())} chơi cùng`;b.onclick=openInvitePick;
  const row=h.closest('.row')||h;row.after(b)}})();
/* nhịp chung: thiệp mời, phản hồi, đến lượt */
let gTurnInit=false;
setInterval(()=>{if(!S.state||!S.me)return;const pt=partner(),iv=S.state.gInv,r=S.state.gInvR;
  if(iv&&iv.to===S.me&&Date.now()-iv.t<30*60e3&&+ls.get('gInvSeen',0)<iv.t){ls.set('gInvSeen',iv.t);
    try{notify('Rủ chơi game 🎮',`${nm(iv.from)} rủ bạn chơi ${iv.n}`)}catch(x){}try{sfx('love')}catch(x){}
    if(document.getElementById('scrim')&&!document.querySelector('.sheet #ivGo')){toast(`🎮 ${nm(iv.from)} rủ bạn chơi ${iv.n} — vào 🎮 Trò chơi nhé`)}
    else openSheet('🎮 Lời mời chơi game',`<div class="cin-empty">${iv.e}<b>${esc(nm(iv.from))} rủ bạn chơi ${esc(iv.n)}!</b><span class="mu sm">Gửi lúc ${new Date(iv.t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})}</span></div>
      <div class="row" style="gap:8px"><button class="btn" id="ivGo" style="flex:1">🎮 Vào chơi</button><button class="btn ghost" id="ivLater" style="flex:1">⏰ Để sau</button></div>`,()=>{
      $('#ivGo').onclick=()=>{setState({gInvR:{by:S.me,a:'ok',t:Date.now(),id:iv.id}},{silent:true});closeSheet();setTimeout(()=>gOpen(iv),60)};
      $('#ivLater').onclick=()=>{setState({gInvR:{by:S.me,a:'later',t:Date.now(),id:iv.id}},{silent:true});sendNote(`⏰ Mình chơi ${iv.n} sau nhé!`);closeSheet()}})}
  if(iv&&iv.from===S.me&&r&&r.id===iv.id&&r.by===pt&&+ls.get('gInvRSeen',0)<r.t){ls.set('gInvRSeen',r.t);toast(r.a==='ok'?`✅ ${nm(pt)} đã nhận lời chơi ${iv.n}!`:`⏰ ${nm(pt)} hẹn chơi ${iv.n} sau`);try{sfx(r.a==='ok'?'fanfare':'tap')}catch(x){}}
  /* đến lượt bạn */
  if(typeof BGN!=='undefined'){const bg=S.state.bg||{};Object.keys(BGN).forEach(g=>{const m=bg[g];if(!m)return;const key='turn_'+g,seen=+ls.get(key,-1);
    if(!gTurnInit||seen<0){ls.set(key,m.mv||0);return}if((m.mv||0)<seen){ls.set(key,m.mv||0);return}
    if(!m.win&&m.turnW===S.me&&(m.mv||0)>seen){ls.set(key,m.mv||0);const viewing=document.getElementById('scrim')&&BG.g===g&&BG.mode==='pvp';
      if(!viewing){toast(`🟢 Đến lượt bạn — ${BGN[g].e} ${BGN[g].n}`);try{notify('Đến lượt bạn 🎮',`${nm(pt)} vừa đi — ${BGN[g].n}`)}catch(x){}}}
    else if((m.mv||0)>seen)ls.set(key,m.mv||0)});gTurnInit=true}
},1200);
