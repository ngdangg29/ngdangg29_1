/* ================= 4.15: 👹 Cài đặt quái dùng chung cả nhà =================
   Lỗi cũ: tần suất quái & "quái được phá đồ" chỉ lưu trên từng máy, nhưng chỗ bị phá là dữ liệu chung →
   một người tắt quái mà máy người kia vẫn bật thì quái bên kia vẫn phá công trình của cả hai.
   Nay: mỗi người chọn mức của mình, cả hai máy áp dụng MỨC NHẸ HƠN (một người tắt quái là cả nhà tắt; một người cấm phá là không ai bị phá).
   Khi chuyển sang "không phá", mọi chỗ đang hư được sửa miễn phí. */
const MOB_ORD=['off','low','med','high','max'];
function mob415(){return (S.state&&S.state.mob415)||{}}
function mobPref415(w){const p=(mob415().p||{})[w];return p||null}
function mobMine415(){return mobPref415(S.me)||{den:ls.get('mobDen','med'),wreck:ls.get('mobWreck',true)}}
mobDen=function(){if(!S.state||!S.me)return ls.get('mobDen','med');const a=mobMine415(),b=mobPref415(partner());const da=MOB_ORD.indexOf(a.den),db=b?MOB_ORD.indexOf(b.den):99;return MOB_ORD[Math.max(0,Math.min(da<0?2:da,db<0?99:db))]||'med'};
mobWreck=function(){if(!S.state||!S.me)return ls.get('mobWreck',true);const a=mobMine415(),b=mobPref415(partner());return a.wreck!==false&&(!b||b.wreck!==false)};
function mobSave415(p){const cur=mobMine415(),v={den:p.den!=null?p.den:cur.den,wreck:p.wreck!=null?p.wreck:cur.wreck,t:Date.now()};ls.set('mobDen',v.den);ls.set('mobWreck',v.wreck);
  const before=mobWreck();setState({mob415:{p:{[S.me]:v}}},{silent:true});MOB.t=99;if(before&&!mobWreck())mobHeal415(true)}
/* sửa miễn phí mọi chỗ hư khi cả nhà chuyển sang "không phá" */
function mobHeal415(say){const D=dmgMap(),k=Object.keys(D);if(!k.length)return;const p={};k.forEach(x=>p[x]=0);setState({mapDmg:p},{silent:true});MOB.dmgKey='';if(say)toast(`🔧 Đã sửa miễn phí ${k.length} chỗ bị quái phá`)}
/* lần đầu mở bản mới: đưa lựa chọn đang lưu trên máy lên dữ liệu chung */
let mobMig415=0;setInterval(()=>{if(!S.state||!S.me||mobMig415)return;mobMig415=1;if(!mobPref415(S.me))setState({mob415:{p:{[S.me]:{den:ls.get('mobDen','med'),wreck:ls.get('mobWreck',true),t:Date.now()}}}},{silent:true})},1500);
/* quái đang phá mà cả nhà đã cấm → dọn ngay; báo khi người ấy đổi cài đặt */
let mobLast415='';setInterval(()=>{if(!S.state||!S.me)return;const k=mobDen()+'|'+mobWreck();if(!mobWreck()&&k===mobLast415&&Object.keys(dmgMap()).length)mobHeal415(false);if(k===mobLast415)return;const first=!mobLast415;mobLast415=k;
  if(!mobWreck()&&Object.keys(dmgMap()).length)mobHeal415(!first);if(first)return;const b=mobPref415(partner());if(b&&Date.now()-(b.t||0)<15000)toast(`👹 ${nm(partner())} đổi cài đặt quái → cả nhà: ${MDN[mobDen()]}${mobWreck()?'':' · không phá đồ'}`)},2000);
/* bảng Quái vật: thêm phần giải thích và chọn theo lựa chọn của mình */
(function(){const _o=openMobs;openMobs=function(){_o.apply(this,arguments);const b=document.getElementById('sheetBody');if(!b)return;const me=mobMine415(),pt=mobPref415(partner());
  b.querySelectorAll('[data-md]').forEach(x=>{x.classList.toggle('ghost',x.dataset.md!==me.den);x.onclick=()=>{mobSave415({den:x.dataset.md});toast(`👹 Bạn chọn: ${MDN[x.dataset.md]} → cả nhà: ${MDN[mobDen()]}`);closeSheet();setTimeout(openMobs,60)}});
  const w=$('#mbWreck');if(w){w.checked=me.wreck!==false;w.onchange=e=>{mobSave415({wreck:e.target.checked});closeSheet();setTimeout(openMobs,60)}}
  const lb=b.querySelector('.lbl');if(lb){const n=document.createElement('div');n.className='card flat sm';
    n.innerHTML=`🏠 <b>Áp dụng cho cả nhà:</b> quái <b>${MDN[mobDen()]}</b> · ${mobWreck()?'quái <b>được phá</b> đồ':'quái <b>không phá</b> đồ'}<br><span class="mu">Bạn chọn: ${MDN[me.den]||me.den}${me.wreck===false?', cấm phá':''} · ${esc(nm(partner()))} chọn: ${pt?(MDN[pt.den]||pt.den)+(pt.wreck===false?', cấm phá':''):'chưa cập nhật app'}. Hai máy dùng mức nhẹ hơn — một người tắt là cả nhà tắt.</span>`;lb.before(n)}}})();
