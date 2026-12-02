/* ================= CỬA HÀNG ================= */
function openSheet(title,html,bind){
  closeSheet();
  const sc=document.createElement('div');sc.className='scrim';sc.id='scrim';
  sc.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="hd"><h2>${title}</h2><button class="iconbtn" id="sheetX" aria-label="Đóng">✕</button></div><div id="sheetBody" style="display:flex;flex-direction:column;gap:12px">${html}</div></div>`;
  sc.onclick=e=>{if(e.target===sc)closeSheet()};document.body.appendChild(sc);$('#sheetX').onclick=closeSheet;
  document.addEventListener('keydown',escClose);
  bind&&bind($('#sheetBody'));
}
function escClose(e){if(e.key==='Escape')closeSheet()}
function closeSheet(){if(typeof CHAT!=='undefined'){CHAT.open=false;S.chatRefresh=null;closeOverlay()}const s=$('#scrim');if(s)s.remove();document.removeEventListener('keydown',escClose)}
