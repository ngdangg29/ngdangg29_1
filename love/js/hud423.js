/* ================= 4.23: Gọn giao diện phía trên thế giới 3D =================
   - Nhãn "đang chiếu" to giữa màn hình → nút 🎬 nhỏ trong cột nút bên phải, chỉ hiện khi phim ĐANG PHÁT (tạm dừng thì ẩn).
   - La bàn nền đặc, các ô thông tin cùng cỡ; ô người ấy bỏ huy hiệu VIP trùng (đã có trên bảng tên ở đầu nhân vật), nút “Đến” gọn thành 📍. */
hud5=function(){const w=typeof W!=='undefined'&&W.wrap;if(!w)return;const tr=w.querySelector('.hud-tr');let c=document.getElementById('cin5h');
  const d=cinDt(),plan=cin5().plan,live=cinLive(),playing=live&&d&&d.ps==null,soon=!live&&plan&&plan.at>Date.now()&&plan.at-Date.now()<3600e3,
    show=tr&&S.tab==='house'&&!W.edit&&!PIP5.on&&!CIN.open&&!w.classList.contains('noui46')&&ls.get('cin5Btn',true)&&(playing||soon);
  if(!show){if(c)c.remove();const m=document.getElementById('cin5m');if(m)m.remove();return}
  if(!c||c.parentNode!==tr){if(c)c.remove();c=document.createElement('button');c.id='cin5h';c.className='hb cin5b';c.setAttribute('aria-label','Phim đang chiếu');c.innerHTML='<b>🎬</b><small></small>';
    c.onclick=e=>{e.stopPropagation();let m=document.getElementById('cin5m');if(m){m.remove();return}if(!cinLive()){openCinema();return}
      m=document.createElement('div');m.id='cin5m';m.className='cin5m cin5m2';const s=c4Src(cinDt())||{};
      m.innerHTML=`<div class="t">🎬 ${esc((s.n||'Phim').slice(0,40))}</div><button data-c5m="pip">🗗 Xem nổi trong game</button><button data-c5m="open">🍿 Vào rạp</button><button data-c5m="hide">🙈 Ẩn nút này</button>`;
      ['pointerdown','click'].forEach(t=>m.addEventListener(t,ev=>ev.stopPropagation()));
      m.onclick=ev=>{const b=ev.target.closest('[data-c5m]');if(!b)return;m.remove();const k=b.dataset.c5m;if(k==='pip')pip5Open();else if(k==='open')openCinema();else{ls.set('cin5Btn',false);c.remove();toast('Đã ẩn nút 🎬 — bật lại: bấm 🔍 tìm “nút phim”')}};
      const r=c.getBoundingClientRect();m.style.top=r.top+'px';m.style.right=(innerWidth-r.left+8)+'px';document.body.appendChild(m)};
    const mo=tr.querySelector('[data-h=more]');mo?tr.insertBefore(c,mo):tr.appendChild(c)}
  const t=playing?cinFmt(cinPos()):hm5(plan.at);const sm=c.querySelector('small');if(sm.textContent!==t)sm.textContent=t;c.classList.toggle('soon',!playing)};
/* ô người ấy: bỏ huy hiệu VIP trùng, chữ trạng thái gọn */
(function(){const _l=liveStatus3D;liveStatus3D=function(){_l.apply(this,arguments);const el=document.getElementById('hudPt');if(!el)return;
  const g=el.querySelector('#goPt3');if(g&&g.textContent!=='📍'){g.textContent='📍';g.setAttribute('aria-label','Đến chỗ người ấy')}}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🎬',n:'Bật/tắt nút phim đang chiếu trong thế giới 3D',k:norm44('nut phim dang chieu an hien nhan rap phim hud'),f:()=>{const v=!ls.get('cin5Btn',true);ls.set('cin5Btn',v);toast(v?'Đã bật nút 🎬 khi đang chiếu phim':'Đã ẩn nút 🎬')}});return L}})();
/* 4.24: mật độ xe & người đi đường */
function openTraf424(){const v=ls.get('traf',1);openSheet('🚗 Xe cộ & người đi đường',`<p class="mu sm" style="margin:0 0 8px">Ít xe và ít người giúp đường thoáng, máy chạy mượt hơn. Áp dụng sau khi tải lại app.</p>
  <div class="g-chips">${[[1,'🌿 Ít (mặc định)'],[2,'🏙️ Đông như cũ']].map(([k,l])=>`<button class="chip ${v===k?'on':''}" data-tf="${k}">${l}</button>`).join('')}</div>`,()=>{document.querySelectorAll('[data-tf]').forEach(b=>b.onclick=()=>{const k=+b.dataset.tf;if(k===ls.get('traf',1)){closeSheet();return}ls.set('traf',k);toast('Đang tải lại để áp dụng…');setTimeout(()=>location.reload(),700)})})}
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();L.push({e:'🚗',n:'Mật độ xe cộ & người đi đường',k:norm44('xe co nguoi di duong npc giao thong mat do it dong xe may xe buyt'),f:openTraf424});return L}})();
