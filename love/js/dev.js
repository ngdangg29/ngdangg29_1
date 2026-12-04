/* ================= 4.0: 🛠️ Góc nhà phát triển & khung tên VIP =================
   - Một người nhận vai Nhà phát triển (Cài đặt hoặc ⋯ → Nhà phát triển).
   - 📝 Nhắn yêu cầu cập nhật ngay trong app (loại, mức ưu tiên, trạng thái), sao chép gửi Claude 1 chạm; bản mới cài xong thì hỏi đánh dấu đã xong.
   - 📢 Phát thông báo cập nhật: bật lên máy người ấy kèm thông báo hệ thống. Mỗi bản mới tự hiện “Có gì mới”.
   - 👑 Đặc quyền: bất tử, sát thương x10, chạy nhanh, chỉnh giờ & thời tiết, thêm xu/💎/nguyên liệu, gọi quái/boss, dọn quái, sửa bản đồ, đo FPS.
   - 🏷️ Khung tên VIP trên đầu nhân vật: 10 kiểu khung, danh hiệu tự đặt; tặng VIP cho người ấy. */
const DEVX=Object.assign({god:false,dmg:false,speed:false,h:null,fps:false},ls.get('devx',{}));
function devSave(){ls.set('devx',DEVX)}
function devW(){return ((S.state||{}).dev||{}).w||''}
function isDev(){return !!S.me&&devW()===S.me}
const VIPF={dev:{n:'Nhà phát triển',e:'🛠️',bg:['#0b090a','#2b2d42'],bd:['#ffd166','#e63946'],fg:'#ffffff',sub:'#ffd166',devOnly:1},
 gold:{n:'Vàng hoàng gia',e:'👑',bg:['#3a2a00','#7a5a00'],bd:['#fff3b0','#f0a202'],fg:'#fff8dc',sub:'#ffe08a'},diamond:{n:'Kim cương',e:'💎',bg:['#03254c','#1167b1'],bd:['#e0fbfc','#4cc9f0'],fg:'#ffffff',sub:'#bde0fe'},
 sakura:{n:'Hoa anh đào',e:'🌸',bg:['#ffc2d1','#ff8fab'],bd:['#ffffff','#fb6f92'],fg:'#6a0f2f',sub:'#8a2846'},fire:{n:'Rực lửa',e:'🔥',bg:['#370617','#9d0208'],bd:['#ffba08','#f48c06'],fg:'#fff3b0',sub:'#ffba08'},
 galaxy:{n:'Dải ngân hà',e:'🌌',bg:['#10002b','#3c096c'],bd:['#e0aaff','#7b2cbf'],fg:'#ffffff',sub:'#e0aaff',stars:1},rainbow:{n:'Cầu vồng',e:'🌈',bg:['#1b1b1e','#2b2d42'],bd:['rb'],fg:'#ffffff',sub:'#ffd6a5'},
 ice:{n:'Băng giá',e:'❄️',bg:['#e0fbfc','#98c1d9'],bd:['#ffffff','#3d5a80'],fg:'#1d3557',sub:'#3d5a80'},love:{n:'Tình yêu',e:'💖',bg:['#ff4d6d','#c9184a'],bd:['#ffccd5','#ffffff'],fg:'#ffffff',sub:'#ffe5ec'},
 jade:{n:'Ngọc bích',e:'🍀',bg:['#081c15','#2d6a4f'],bd:['#b7e4c7','#52b788'],fg:'#ffffff',sub:'#b7e4c7'}};
function vipOf(w){const v=((S.state||{}).vip||{})[w]||{},dev=!!w&&devW()===w,ok=dev||!!v.ok,f=VIPF[v.f]&&(!VIPF[v.f].devOnly||dev)&&(!VIPF[v.f].vip||dev||v.ok)?v.f:(dev?'dev':'gold');
  return {ok,on:ok&&v.on!==false,f,title:v.title!=null?v.title:(dev?'Nhà phát triển':''),lv:dev?10:Math.max(1,Math.min(10,v.lv||1)),dev}}
function rrect(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function vipCanvas(w,fk,ttl){const v=vipOf(w),F=VIPF[fk||v.f],s=2,name=charLabel(w),badge=`${F.e} ${v.dev?'DEV':'VIP '+v.lv}`,title=ttl!=null?ttl:v.title,c=document.createElement('canvas'),x=c.getContext('2d');
  const fN=`700 ${30*s}px "Be Vietnam Pro",sans-serif`,fB=`800 ${19*s}px "Be Vietnam Pro",sans-serif`,fT=`600 ${17*s}px "Be Vietnam Pro",sans-serif`;
  x.font=fN;const nw=x.measureText(name).width;x.font=fB;const bw=x.measureText(badge).width+22*s;x.font=fT;const tw=title?x.measureText(`« ${title} »`).width:0;
  const pad=7*s,W0=Math.min(1200,Math.ceil(Math.max(nw+bw+48*s,tw+48*s))),H=(title?92:64)*s;c.width=W0;c.height=H;
  const g=x.createLinearGradient(0,0,W0,H);g.addColorStop(0,F.bg[0]);g.addColorStop(1,F.bg[1]);const bd=x.createLinearGradient(0,0,W0,0);
  if(F.bd[0]==='rb')['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93','#ff595e'].forEach((q,i)=>bd.addColorStop(i/5,q));else{bd.addColorStop(0,F.bd[0]);bd.addColorStop(.5,F.bd[1]);bd.addColorStop(1,F.bd[0])}
  x.shadowColor=F.bd[0]==='rb'?'#ffca3a':F.bd[1];x.shadowBlur=10*s;rrect(x,pad,pad,W0-2*pad,H-2*pad,24*s);x.fillStyle=g;x.fill();x.shadowBlur=0;x.lineWidth=4*s;x.strokeStyle=bd;x.stroke();
  if(F.stars){const r=seeded(9);x.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<40;i++){x.beginPath();x.arc(pad+r()*(W0-2*pad),pad+r()*(H-2*pad),r()*2*s,0,7);x.fill()}}
  const y1=title?38*s:H/2;rrect(x,pad+9*s,y1-17*s,bw,34*s,17*s);x.fillStyle='rgba(0,0,0,.32)';x.fill();x.strokeStyle=bd;x.lineWidth=2*s;x.stroke();
  x.textBaseline='middle';x.font=fB;x.fillStyle=F.sub;x.textAlign='center';x.fillText(badge,pad+9*s+bw/2,y1+1*s);x.font=fN;x.fillStyle=F.fg;x.textAlign='left';x.fillText(name,pad+9*s+bw+12*s,y1+2*s);
  if(title){x.font=fT;x.fillStyle=F.sub;x.textAlign='center';x.fillText(`« ${title} »`,W0/2,70*s)}return c}
function vipSprite(w){const c=vipCanvas(w),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false})),h=vipOf(w).title?.36:.26;sp.scale.set(h*c.width/c.height,h,1);sp.renderOrder=10;return sp}
(function(){const _t=attachTag;attachTag=function(o,w){if(!vipOf(w).on)return _t(o,w);if(o.userData.tag){o.remove(o.userData.tag);disposeSprite(o.userData.tag)}const sp=vipSprite(w);sp.position.y=1.98;o.add(sp);o.userData.tag=sp}})();
let vipKey='';W.ticks.push(()=>{if(!W.ready||!S.state||!S.me)return;if(Math.floor(W.t*2)%2)return;const k=JSON.stringify([S.state.vip||{},devW(),charLabel(S.me),charLabel(partner())]);if(k===vipKey)return;vipKey=k;if(W.meObj)attachTag(W.meObj,S.me);if(W.ptObj)attachTag(W.ptObj,partner())});
(function(){const _l=liveStatus3D;liveStatus3D=function(){_l();const el=$('#hudPt'),pt=partner();if(!el||!S.state)return;const v=vipOf(pt);if(!v.on||el.querySelector('.vip-chip'))return;const b=el.querySelector('b');if(!b)return;const F=VIPF[v.f];
  const c=document.createElement('span');c.className='vip-chip';c.style.background=`linear-gradient(90deg,${F.bg[0]},${F.bg[1]})`;c.style.color=F.sub;c.textContent=`${F.e} ${v.dev?'DEV':'VIP'+v.lv}`;b.after(c)}})();
/* ---------- đặc quyền chạy ngầm ---------- */
(function(){const _d=dayLight;dayLight=function(){if(DEVX.h==null)return _d();const gh=Date.prototype.getHours,gm=Date.prototype.getMinutes;Date.prototype.getHours=function(){return DEVX.h};Date.prototype.getMinutes=function(){return 0};try{_d()}finally{Date.prototype.getHours=gh;Date.prototype.getMinutes=gm}}})();
let devFps={n:0,t:0,v:0};W.ticks.push(dt=>{if(!W.ready)return;const on=isDev();W.spMul=on&&DEVX.speed?2:1;if(!on)return;devFps.n++;devFps.t+=dt;if(devFps.t<.5)return;devFps.v=devFps.n/devFps.t;devFps.n=0;devFps.t=0;
  let el=W.wrap&&W.wrap.querySelector('#devFps');if(!DEVX.fps){if(el)el.hidden=true;return}if(!el){el=document.createElement('div');el.id='devFps';el.className='dev-fps';W.wrap.appendChild(el)}el.hidden=false;const i=W.renderer.info.render;
  el.textContent=`${Math.round(devFps.v)} FPS · ${i.calls} lần vẽ · ${Math.round(i.triangles/1000)}k tam giác · 👹${MOB.list.length} · 🐾${FA.list.length} · ×${W.renderer.getPixelRatio().toFixed(2)}`});
/* ---------- giao diện ---------- */
const DV={tab:'req',f:'open',sw:false};
const RQT=[['feat','✨ Tính năng mới'],['bug','🐞 Sửa lỗi'],['ui','🎨 Giao diện'],['perf','⚡ Hiệu năng'],['other','💬 Khác']],RQP=[['hi','🔥 Gấp'],['mid','⭐ Quan trọng'],['lo','💤 Khi rảnh']],RQS=[['wait','⏳ Chờ làm'],['doing','🔨 Đang làm'],['done','✅ Xong'],['drop','✕ Bỏ']];
const lbl=(L,k)=>(L.find(q=>q[0]===k)||L[0])[1];
function reqs(){return ((S.state||{}).devReq||[]).slice()}
function setReqs(L){setState({devReq:L.slice(0,150)},{silent:true})}
function openDev(tab){if(tab)DV.tab=tab;openSheet('🛠️ Góc nhà phát triển','<div id="dvBody" class="dv"></div>',()=>dvRender())}
function reqPrompt(){const L=reqs().filter(r=>r.st==='wait'||r.st==='doing'),o={hi:0,mid:1,lo:2};L.sort((a,b)=>o[a.pri]-o[b.pri]||a.t-b.t);
  return [`YÊU CẦU CẬP NHẬT — Nhà Của Đôi Ta (đang ở bản ${APP_VERSION})`,'Gửi Claude: hãy làm các mục sau, kiểm thử xong thì đẩy lên như thường lệ.','',...L.map((r,i)=>`${i+1}. [${lbl(RQP,r.pri)} · ${lbl(RQT,r.type)}] ${r.txt} (${nm(r.by)}, ${fmtD(new Date(r.t))})`)].join('\n')}
function dvRender(){const b=$('#dvBody');if(!b)return;const dw=devW(),me=S.me,pt=partner();
  if(!dw){b.innerHTML=`<div class="cin-empty">🛠️<b>Chưa có nhà phát triển</b><span class="mu sm">Người làm game nhận vai này để: nhắn yêu cầu cập nhật gửi Claude, phát thông báo cập nhật tới người ấy, dùng đặc quyền thử nghiệm và khung tên VIP. Chỉ một người giữ vai, có thể chuyển cho người kia.</span></div><button class="btn" id="dvClaim">🛠️ Tôi là người làm game — nhận vai</button>`;
    $('#dvClaim').onclick=()=>{setState({dev:{w:me,t:Date.now()},vip:{[me]:{on:true,f:'dev'}}},{silent:true});sfx('fanfare');toast('🛠️ Bạn đã là Nhà phát triển — khung tên DEV đã bật');setTimeout(dvRender,80)};return}
  const dev=isDev(),tabs=dev?[['req','📝 Yêu cầu'],['news','📢 Thông báo'],['perk','👑 Đặc quyền'],['vip','🏷️ Khung VIP']]:[['req','📝 Góp ý'],['news','📢 Thông báo'],['vip','🏷️ Khung VIP']];if(!tabs.some(t=>t[0]===DV.tab))DV.tab='req';
  let h=`<div class="mu sm">${dev?'👑 Bạn là Nhà phát triển':`🛠️ ${esc(nm(dw))} là Nhà phát triển`} · bản ${APP_VERSION}</div><div class="g-chips">${tabs.map(([k,l])=>`<button class="chip ${DV.tab===k?'on':''}" data-dv="${k}">${l}</button>`).join('')}</div>`;
  if(DV.tab==='req'){const L=reqs(),F=DV.f==='open'?L.filter(r=>r.st==='wait'||r.st==='doing'):DV.f==='done'?L.filter(r=>r.st==='done'||r.st==='drop'):L;
    h+=`<form id="dvF" class="dv-form"><textarea id="dvTxt" rows="3" maxlength="600" placeholder="${dev?'Muốn app thêm/sửa gì? Ví dụ: thêm hồ bơi trong nhà, sửa nút chat bị che…':`Góp ý gửi ${esc(nm(dw))} — muốn app có gì thêm?`}"></textarea>
      <div class="row" style="gap:4px;flex-wrap:wrap">${RQT.map(([k,l],i)=>`<label class="chip-r"><input type="radio" name="dvT" value="${k}" ${i?'':'checked'}><span>${l}</span></label>`).join('')}</div>
      <div class="row" style="gap:4px;flex-wrap:wrap">${RQP.map(([k,l],i)=>`<label class="chip-r"><input type="radio" name="dvP" value="${k}" ${i===1?'checked':''}><span>${l}</span></label>`).join('')}</div><button class="btn" type="submit">➕ Thêm yêu cầu</button></form>
      <div class="g-chips">${[['open',`Đang mở (${L.filter(r=>r.st==='wait'||r.st==='doing').length})`],['done','Đã xong'],['all','Tất cả']].map(([k,l])=>`<button class="chip ${DV.f===k?'on':''}" data-df="${k}">${l}</button>`).join('')}</div>
      ${F.length?`<div class="pr-list">${F.map(r=>`<div class="pr-row dv-req ${r.st}"><div class="sp"><b class="sm">${esc(r.txt)}</b><div class="mu sm">${lbl(RQP,r.pri)} · ${lbl(RQT,r.type)} · ${esc(nm(r.by))} · ${fmtD(new Date(r.t))}</div>
        ${dev?`<div class="row" style="gap:4px;flex-wrap:wrap">${RQS.map(([k,l])=>`<button class="chip ${r.st===k?'on':''}" data-rs="${r.id}:${k}">${l}</button>`).join('')}<button class="chip" data-rd="${r.id}">🗑️</button></div>`:`<span class="pill sm">${lbl(RQS,r.st)}</span>`}</div></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Chưa có yêu cầu nào ở mục này.</p>'}
      ${dev?`<button class="btn" id="dvCopy">📋 Sao chép yêu cầu đang mở để gửi Claude</button><a class="btn ghost" href="https://claude.ai/code" target="_blank" rel="noopener">🔗 Mở Claude để dán yêu cầu</a><textarea id="dvOut" rows="6" readonly hidden aria-label="Yêu cầu"></textarea>`:''}`}
  else if(DV.tab==='news'){const H=(S.state.devNewsH||[]);h+=(dev?`<form id="dvN" class="dv-form"><input id="dvNt" maxlength="60" placeholder="Tiêu đề, ví dụ: Bản 4.0 có vũ khí & quái vật!"><textarea id="dvNb" rows="4" maxlength="800" placeholder="Nội dung gửi người ấy…"></textarea>
      <div class="row" style="gap:6px"><button class="btn" type="submit" style="flex:1">📢 Phát tới ${esc(nm(pt))}</button><button class="btn ghost" type="button" id="dvRel">✨ Điền sẵn “Có gì mới”</button></div></form>`:'')+
      (H.length?`<div class="pr-list">${H.map(n=>`<div class="pr-row"><span class="e">📢</span><div class="sp"><b class="sm">${esc(n.title)}</b><div class="sm" style="white-space:pre-wrap">${esc(n.body)}</div><div class="mu sm">${fmtD(new Date(n.t))} · bản ${esc(n.v||'')}</div></div></div>`).join('')}</div>`:'<p class="mu sm" style="margin:0">Chưa có thông báo nào.</p>')}
  else if(DV.tab==='perk'){const tg=(k,l)=>`<label class="row sm dv-tg"><input type="checkbox" data-tg="${k}" ${DEVX[k]?'checked':''} style="width:auto"> ${l}</label>`,v=vipOf(pt);
    h+=`<div class="fg-card col"><b>🎮 Chế độ thử nghiệm (chỉ trên máy bạn)</b>${tg('god','🛡️ Bất tử — quái không gây sát thương')}${tg('dmg','💥 Sát thương x10')}${tg('speed','👟 Chạy nhanh x2')}${tg('fps','📊 Hiện FPS & thông số vẽ')}</div>
    <div class="fg-card col"><b>🕐 Giờ trong game</b><div class="row" style="gap:4px;flex-wrap:wrap">${[[null,'Theo giờ thật'],[8,'🌅 Sáng'],[13,'☀️ Trưa'],[17.5,'🌇 Hoàng hôn'],[22,'🌙 Đêm']].map(([k,l])=>`<button class="chip ${DEVX.h===k?'on':''}" data-hh="${k}">${l}</button>`).join('')}</div>
      <b>🌤️ Thời tiết</b><div class="row" style="gap:4px">${[['sun','☀️ Nắng'],['cloud','☁️ Mây'],['rain','🌧️ Mưa']].map(([k,l])=>`<button class="chip ${W.weather===k?'on':''}" data-ww="${k}">${l}</button>`).join('')}</div></div>
    <div class="fg-card col"><b>🎁 Tài nguyên & thế giới</b><div class="ixg">${[['coin','🪙','+10.000 xu'],['gem','💎','+100 kim cương'],['mat','🔩','+50 quặng, +10 tinh thể'],['devh','🛠️','Nhận Búa Nhà Sáng Lập'],['maxw','⬆️','Tối đa vũ khí đang cầm'],['mob5','👹','Gọi 5 quái'],['boss','👑','Gọi Quỷ Đầu Đàn'],['clear','🧹','Dọn sạch quái'],['fix','🔧','Sửa toàn bộ bản đồ'],['fw','🎆','Bắn pháo hoa'],['tp','🗺️','Dịch chuyển nhanh']].map(([k,e,n])=>`<button class="btn ghost" data-pk="${k}"><b style="font-size:24px">${e}</b>${n}</button>`).join('')}</div></div>
    <div class="fg-card col"><b>🏷️ VIP cho ${esc(nm(pt))}</b><label class="row sm"><input type="checkbox" id="dvVipPt" ${v.ok?'checked':''} style="width:auto"> Tặng khung tên VIP</label>
      <div class="row sm">Cấp VIP <input type="range" id="dvVipLv" min="1" max="10" value="${v.lv}" style="flex:1"> <b id="dvVipLvT">${v.lv}</b></div></div>
    <button class="btn ghost" id="dvGive">${DV.sw?'Bấm lần nữa để chuyển quyền':`🔁 Chuyển vai Nhà phát triển cho ${esc(nm(pt))}`}</button>`}
  else{const v=vipOf(me);if(!v.ok)h+=`<div class="cin-empty">🏷️<b>Khung tên VIP</b><span class="mu sm">Nhà phát triển ${esc(nm(dw))} có thể tặng bạn khung VIP trong Góc nhà phát triển.</span></div>`;
    else{h+=`<label class="row sm"><input type="checkbox" id="vpOn" ${v.on?'checked':''} style="width:auto"> Hiện khung VIP trên đầu nhân vật</label>
      <div class="field"><label for="vpT">Danh hiệu (để trống nếu không cần)</label><input id="vpT" maxlength="22" value="${esc(v.title)}" placeholder="Ví dụ: Chủ biệt thự, Người yêu số 1"></div>
      <div class="vp-grid">${Object.entries(VIPF).filter(([k,F])=>!k.startsWith('my_')&&(!F.devOnly||v.dev)).map(([k,F])=>`<button class="vp-it ${v.f===k?'on':''}" data-vf="${k}"><img alt="" data-vp="${k}"><span>${F.e} ${F.n}</span></button>`).join('')}</div>`}}
  b.innerHTML=h;
  b.querySelectorAll('[data-dv]').forEach(x=>x.onclick=()=>{DV.tab=x.dataset.dv;DV.sw=false;dvRender()});b.querySelectorAll('[data-df]').forEach(x=>x.onclick=()=>{DV.f=x.dataset.df;dvRender()});
  const f=$('#dvF');if(f)f.onsubmit=e=>{e.preventDefault();const t=$('#dvTxt').value.trim();if(!t)return;const r={id:uid(),t:Date.now(),by:me,txt:t,type:(b.querySelector('[name=dvT]:checked')||{}).value||'feat',pri:(b.querySelector('[name=dvP]:checked')||{}).value||'mid',st:'wait',v:APP_VERSION};
    setReqs([r,...reqs()]);if(!dev)sendNote(`📝 Góp ý cho app: ${t.slice(0,80)}`);sfx('tap');toast('📝 Đã thêm yêu cầu');DV.f='open';setTimeout(dvRender,60)};
  b.querySelectorAll('[data-rs]').forEach(x=>x.onclick=()=>{const [id,st]=x.dataset.rs.split(':');setReqs(reqs().map(r=>r.id===id?{...r,st,ts:Date.now()}:r));setTimeout(dvRender,60)});
  b.querySelectorAll('[data-rd]').forEach(x=>x.onclick=()=>{setReqs(reqs().filter(r=>r.id!==x.dataset.rd));setTimeout(dvRender,60)});
  const cp=$('#dvCopy');if(cp)cp.onclick=()=>{const o=$('#dvOut');o.hidden=false;o.value=reqPrompt();copyText(o)};
  const n=$('#dvN');if(n){n.onsubmit=e=>{e.preventDefault();const title=$('#dvNt').value.trim(),body=$('#dvNb').value.trim();if(!title&&!body)return;const it={id:uid(),t:Date.now(),by:me,title:title||'Cập nhật mới',body,v:APP_VERSION};
      setState({devNews:it,devNewsH:[it,...(S.state.devNewsH||[])].slice(0,20)},{silent:true});sfx('fanfare');toast(`📢 Đã phát thông báo tới ${nm(pt)}`);setTimeout(dvRender,60)};
    $('#dvRel').onclick=()=>{$('#dvNt').value=`✨ Bản ${APP_VERSION} đã có!`;$('#dvNb').value=(typeof RELEASE!=='undefined'?RELEASE.items.slice(0,8).map(x=>'• '+x).join('\n'):'')}}
  b.querySelectorAll('[data-tg]').forEach(x=>x.onchange=()=>{DEVX[x.dataset.tg]=x.checked;devSave();toast(x.parentElement.textContent.trim()+(x.checked?': bật':': tắt'))});
  b.querySelectorAll('[data-hh]').forEach(x=>x.onclick=()=>{const v=x.dataset.hh;DEVX.h=v==='null'?null:+v;devSave();try{dayLight()}catch(e){}setTimeout(dvRender,30)});
  b.querySelectorAll('[data-ww]').forEach(x=>x.onclick=()=>{W.weather=x.dataset.ww;try{dayLight()}catch(e){}setTimeout(dvRender,30)});
  b.querySelectorAll('[data-pk]').forEach(x=>x.onclick=()=>devPerk(x.dataset.pk));
  const vp=$('#dvVipPt');if(vp){const save=()=>setState({vip:{[pt]:{ok:vp.checked,lv:+$('#dvVipLv').value,on:true}}},{silent:true});vp.onchange=()=>{save();if(vp.checked)sendNote(`👑 ${nm(me)} vừa tặng bạn khung tên VIP! Vào ⋯ → Nhà phát triển → Khung VIP để chọn kiểu.`);toast(vp.checked?`👑 Đã tặng VIP cho ${nm(pt)}`:'Đã thu hồi VIP')};
    $('#dvVipLv').oninput=e=>{$('#dvVipLvT').textContent=e.target.value};$('#dvVipLv').onchange=save}
  const gv=$('#dvGive');if(gv)gv.onclick=()=>{if(!DV.sw){DV.sw=true;dvRender();return}DV.sw=false;setState({dev:{w:pt,t:Date.now()}},{silent:true});toast(`🔁 ${nm(pt)} giờ là Nhà phát triển`);setTimeout(dvRender,60)};
  b.querySelectorAll('img[data-vp]').forEach(im=>{try{im.src=vipCanvas(me,im.dataset.vp).toDataURL()}catch(e){}});
  b.querySelectorAll('[data-vf]').forEach(x=>x.onclick=()=>{setState({vip:{[me]:{f:x.dataset.vf,on:true}}},{silent:true});sfx('tap');setTimeout(dvRender,60)});
  const vo=$('#vpOn');if(vo)vo.onchange=()=>setState({vip:{[me]:{on:vo.checked}}},{silent:true});const vt=$('#vpT');if(vt)vt.onchange=()=>{setState({vip:{[me]:{title:vt.value.trim()}}},{silent:true});toast('🏷️ Đã đổi danh hiệu')}}
function devPerk(k){if(!isDev())return;const a=armsOf(S.me);
  ({coin:()=>{addCoins(10000);toast('🪙 +10.000')},gem:()=>{setState({gems:(S.state.gems||0)+100},{silent:true});renderTop();toast('💎 +100')},mat:()=>{setArms({ore:a.ore+50,cry:a.cry+10});toast('🔩 +50 · ✨ +10')},
    devh:()=>{setArms({own:{devh:{d:10,s:10,g:10,c:10,sp:0}},eq:'devh'});toast('🛠️ Đã cầm Búa Nhà Sáng Lập')},maxw:()=>{setArms({own:{[a.eq]:{d:10,s:10,g:10,c:10}}});toast(`⬆️ ${armDef(a.eq).n} đã tối đa mọi chỉ số`)},
    mob5:()=>{closeSheet();for(let i=0;i<5;i++)spawnMob(mobKind(),null,8);toast('👹 Đã gọi 5 quái')},boss:()=>{closeSheet();spawnBoss()},clear:()=>{const n=MOB.list.length;MOB.list.slice().forEach(m=>killMob(m,1));toast(`🧹 Đã dọn ${n} quái`)},
    fix:()=>repairAll(false),fw:()=>{closeSheet();fireworks(6)},tp:()=>{closeSheet();setTimeout(()=>hud('map'),60)}})[k]();sfx('tap')}
/* thông báo cập nhật & “Có gì mới” */
setInterval(()=>{if(!S.state||!S.me)return;const n=S.state.devNews;if(n&&n.by!==S.me&&ls.get('devNewsSeen','')!==n.id&&Date.now()-n.t<7*864e5){ls.set('devNewsSeen',n.id);try{notify('📢 '+n.title,n.body.slice(0,120))}catch(e){}try{sfx('love')}catch(e){}
    if(document.getElementById('scrim'))toast(`📢 ${n.title} — xem ở ⋯ → Nhà phát triển`);else openSheet('📢 Thông báo từ nhà phát triển',`<div class="cin-empty">📢<b>${esc(n.title)}</b><span class="mu sm">${esc(nm(n.by))} · ${fmtD(new Date(n.t))} · bản ${esc(n.v||'')}</span></div><div class="card flat sm" style="white-space:pre-wrap">${esc(n.body)}</div><button class="btn" onclick="closeSheet()">💖 Đã xem</button>`)}
  const seen=ls.get('whatsNewV','');if(seen!==APP_VERSION&&typeof RELEASE!=='undefined'&&!document.getElementById('scrim')&&S.tab){ls.set('whatsNewV',APP_VERSION);if(seen||ls.get('tut3d'))openSheet(`✨ Có gì mới — bản ${APP_VERSION}`,`<ul class="sm" style="margin:0;padding-left:18px">${RELEASE.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><button class="btn" onclick="closeSheet()">Tuyệt vời! 🎉</button>`)}
  if(isDev()&&ls.get('devSeenV','')!==APP_VERSION&&!document.getElementById('scrim')){const prev=ls.get('devSeenV','');ls.set('devSeenV',APP_VERSION);const open=reqs().filter(r=>r.st==='wait'||r.st==='doing');if(prev&&open.length){DV.tab='req';DV.f='open';openDev();setTimeout(()=>toast(`🎉 App đã lên bản ${APP_VERSION} — đánh dấu ✅ Xong cho yêu cầu đã làm nhé`),300)}}},2000);
/* lối vào: ⋯ và Cài đặt */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML='<b style="font-size:26px">🛠️</b>Nhà phát triển & VIP';bt.onclick=()=>{closeSheet();setTimeout(()=>openDev(),60)};g.appendChild(bt)}})();
addEventListener('DOMContentLoaded',()=>{if(typeof prefsHtml!=='function')return;const _p=prefsHtml,_b=bindPrefs;
  prefsHtml=function(){return _p().replace('<button class="btn ghost sm" id="pErr">',`<button class="btn ghost sm" id="pDev">🛠️ Góc nhà phát triển${isDev()?' 👑':''}</button><button class="btn ghost sm" id="pErr">`)};
  bindPrefs=function(){_b();const e=$('#pDev');if(e)e.onclick=()=>{closeSheet&&closeSheet();setTimeout(()=>openDev(),60)}}});
