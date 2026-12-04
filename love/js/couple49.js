/* ================= 4.9: 💞 Chơi cùng nhau =================
   - Dịch chuyển tới người ấy: nút 📍 Đến không còn bị che, thêm phím T, menu ⋯, ô tìm kiếm; vào được cả trong toà nhà/tầng thượng.
   - Khung "rủ chơi" thời gian thực trong thế giới 3D: lời mời bật lên máy người ấy, nhận lời là tự dịch chuyển tới cạnh nhau, đếm ngược, bảng kết quả, chơi lại.
   - 5 trò 3D đôi mới: 💗 Săn tim đôi (hợp sức), 🏁 Đua cột sáng (đối kháng), 🗺️ Kho báu đôi (mỗi người giữ nửa manh mối), 💃 Nhảy theo nhịp (độ ăn ý), 📍 Hẹn hò khắp phố (cùng nhau check-in).
   - ⚽ Sút luân lưu đôi (người sút – người bắt luân phiên), 🛟 thuyền đụng đối kháng với người ấy. */
const CG={id:'',k:'',ph:'',t:0,dur:0,objs:[],seenInv:'',solo:0,s:null,done:0,res:0};
function cgS(){return (S.state&&S.state.cg49)||null}
function cgOn(){return LV.ptPrev&&ptOn(LV.ptPrev)}
function cgPt(){const p=LV.pt;return p&&LV.ptPrev?p:null}

/* ---------- ✨ dịch chuyển tới người ấy ---------- */
function cgFree49Me(){const me=LV.me;if(!me)return;try{if(me.act==='car'&&typeof exitCar==='function')exitCar()}catch(e){}
  try{if(W48.bb)bbEnd48(false)}catch(e){}try{if(me.act==='bus48'&&typeof busOff48==='function')busOff48(true)}catch(e){}try{if(W.hw48&&typeof hwHud48==='function'){W.hw48=null;hwHud48(false)}}catch(e){}
  try{if(me.act&&me.act!=='car')standUp()}catch(e){}if(me.act&&me.act!=='car'){me.act='';me.seatY=null}}
function tpPt49(){const me=LV.me,pt=LV.pt;if(!me||!LV.ptPrev){toast('Chưa thấy vị trí người ấy — chờ người ấy vào nhà nhé');return}
  cgFree49Me();if(me.act==='car'){toast('🚗 Xuống xe trước rồi bấm 📍 Đến nhé');return}
  const fl=pt.fl||0,a=(pt.ry||0)+Math.PI/2;me.fl=fl;me.x=pt.x+Math.sin(a)*1.2;me.z=pt.z+Math.cos(a)*1.2;me.ry=Math.atan2(pt.x-me.x,pt.z-me.z);
  if(fl!==7&&fl!==8&&W48.inK)try{inLeft48()}catch(e){}
  if(fl===8){me.y=pt.y48!=null?pt.y48:(typeof ROOF48!=='undefined'?ROOF48.y:0);W48.inCam=W48.inCam||{d:W.dist,p:W.pitch}}else if(fl===7&&typeof in48At==='function'){const d=in48At(me.x);if(d){if(!d.built)inBuild48(d);W48.inK=d.k;W48.inCam=W48.inCam||{d:W.dist,p:W.pitch}}me.y=pt.y48!=null?pt.y48:0}else me.y=groundY(me.x,me.z,fl);
  W.target=null;W.yaw=me.ry+Math.PI;livePublish3D(true);sfx('open');haptic(12);try{puff(me.x,1.4,me.z,'✨',6,.4)}catch(e){}toast(`✨ Đã tới chỗ ${charLabel(partner())}`);try{dayLight()}catch(e){}}
(function(){const _l=liveStatus3D;liveStatus3D=function(){_l.apply(this,arguments);const g=document.getElementById('goPt3');if(g&&!g._49){g._49=1;g.textContent='📍 Đến';g.title='Dịch chuyển tới chỗ người ấy (phím T)';g.onclick=e=>{e.stopPropagation();tpPt49()}}}})();
document.addEventListener('keydown',e=>{if(e.code!=='KeyT'||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;if(S.tab!=='house'||!W.ready||document.getElementById('scrim'))return;tpPt49()});

/* ---------- khung phiên chơi đôi ---------- */
const CGG={
  tim:{e:'💗',n:'Săn tim đôi',d:'Hợp sức nhặt tim quanh hai bạn trong 60 giây · tim vàng ×3',dur:60,mode:'co'},
  dua:{e:'🏁',n:'Đua cột sáng',d:'Ai chạm đủ 6 cột sáng trước thì thắng (đi bộ, không lái xe)',dur:150,mode:'vs'},
  kb:{e:'🗺️',n:'Kho báu đôi',d:'Một người thấy hướng, người kia thấy khoảng cách — cùng đứng cạnh rương mới mở được · 3 rương',dur:240,mode:'co'},
  nhip:{e:'💃',n:'Nhảy theo nhịp',d:'Cùng bấm theo mũi tên rơi — tổng điểm & độ ăn ý của hai bạn',dur:34,mode:'co'},
  hen:{e:'📍',n:'Hẹn hò khắp phố',d:'Cùng nhau ghé 3 địa điểm bất ngờ — phải đứng cạnh nhau mới tính',dur:600,mode:'co'}};
function cgNewSess(k,extra){const me=S.me,pt=partner(),seed=1+Math.floor(Math.random()*2e9);return {id:uid(),k,by:me,to:pt,st:'inv',at:Date.now(),seed,pk:{A:[],B:[]},pr:{A:0,B:0},sc:{A:0,B:0},dn:{A:0,B:0},...extra}}
function openCG49(k){const G=CGG[k],on=cgOn(),me=LV.me;
  openSheet(`${G.e} ${G.n}`,`<p style="margin:0">${esc(G.d)}</p><p class="mu sm" style="margin:0">${on?`🟢 ${esc(charLabel(partner()))} đang online — gửi lời mời, nhận lời là hai bạn tự đứng cạnh nhau.`:`⚪ ${esc(charLabel(partner()))} chưa online — có thể chơi thử một mình.`}</p>
    <div class="ixg">${on?`<button class="btn" id="cg49i">📣 Rủ ${esc(charLabel(partner()))} chơi</button>`:''}<button class="btn ghost" id="cg49s">🎮 Chơi thử một mình</button></div>${cgBest49(k)}`,()=>{
    const i=$('#cg49i');if(i)i.onclick=()=>{closeSheet();cgInvite49(k)};$('#cg49s').onclick=()=>{closeSheet();cgSolo49(k)}})}
function cgBest49(k){const b=((S.state||{}).cgb49||{})[k];if(!b)return '';return `<p class="mu sm" style="margin:0">🏆 Kỷ lục đôi: <b>${b.v}</b>${b.d?` · ${new Date(b.d).toLocaleDateString('vi-VN')}`:''}</p>`}
function cgArena49(){const me=LV.me,pt=cgPt();if(!me||(me.fl||0)!==0)return null;let x=me.x,z=me.z;if(pt&&(pt.fl||0)===0&&Math.hypot(pt.x-me.x,pt.z-me.z)<50){x=(me.x+pt.x)/2;z=(me.z+pt.z)/2}return {x:+x.toFixed(1),z:+z.toFixed(1)}}
function cgFree49(x,z){if(typeof ok48==='function'&&!ok48(x,z))return false;if(typeof inHouseXZ==='function'&&inHouseXZ(x,z))return false;const gy=groundY(x,z,0);if(gy<-.25||gy>4)return false;const p={x,z};collide(p,0,.45);if(Math.hypot(p.x-x,p.z-z)>.05)return false;
  if(typeof CITY!=='undefined'&&CITY.built&&Math.abs(x)<8.2&&z>56&&z<137)return false;return true}
function cgPts49(c,n,r0,r1,minD=2.2){const P=[];let k=0;while(P.length<n&&k<n*60){k++;const a=Math.random()*Math.PI*2,r=r0+Math.random()*(r1-r0),x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r;if(!cgFree49(x,z))continue;if(P.some(q=>Math.hypot(q[0]-x,q[1]-z)<minD))continue;P.push([+x.toFixed(1),+z.toFixed(1)])}return P}
function cgPrep49(k,c){if(k==='tim'){let P=cgPts49(c,26,3,20);if(P.length<12)P=cgPts49(c,26,2,30,1.6);return {pts:P.map((p,i)=>[...p,i%5===0?3:1])}}
  if(k==='dua'){const P=[];let last=c;for(let i=0;i<6;i++){const q=cgPts49(last,1,10,22,1)[0]||cgPts49(c,1,6,30,1)[0];if(!q)break;P.push(q);last={x:q[0],z:q[1]}}return {pts:P}}
  if(k==='kb'){const P=[];for(let i=0;i<3;i++){const q=cgPts49(c,1,14,36,1)[0]||cgPts49(c,1,6,20,1)[0];if(q)P.push(q)}return {pts:P}}
  if(k==='hen'){const L=HEN49.filter(h=>!h.lk||(typeof open48==='function'&&open48(h.lk)));const P=[];const pool=[...L];while(P.length<3&&pool.length){const i=Math.floor(Math.random()*pool.length);P.push(HEN49.indexOf(pool.splice(i,1)[0]))}return {pts:P}}
  return {}}
function cgInvite49(k){const me=LV.me;if(!me){need3D(()=>cgInvite49(k))();return}if(CG.ph==='run'){toast('Đang chơi dở — kết thúc ván này trước nhé');return}const c=cgArena49();if(!c){toast('🚪 Ra ngoài trời để chơi nhé');return}if(me.act==='car'){toast('🚗 Xuống xe trước đã');return}
  const s=cgNewSess(k,{c,...cgPrep49(k,c)});if(k!=='hen'&&k!=='nhip'&&(!s.pts||s.pts.length<(k==='tim'?10:k==='dua'?4:2))){toast('😅 Chỗ này chật quá — ra chỗ rộng hơn rồi rủ lại nhé');return}
  setState({cg49:s});CG.waitId=s.id;CG.waitT=Date.now();sfx('tap');toast(`📣 Đã rủ ${charLabel(partner())} chơi ${CGG[k].e} ${CGG[k].n} — chờ nhận lời…`);try{notifyPt49(`${charLabel(S.me)} rủ bạn chơi ${CGG[k].n} ${CGG[k].e}`)}catch(e){}cgWaitChip49()}
function notifyPt49(msg){if(typeof sendIx==='function')sendIx('cg49',{m:msg})}
function cgSolo49(k){const me=LV.me;if(!me){need3D(()=>cgSolo49(k))();return}const c=cgArena49();if(!c){toast('🚪 Ra ngoài trời để chơi nhé');return}const s=cgNewSess(k,{c,...cgPrep49(k,c),st:'run',solo:1});cgStart49(s)}
function cgWaitChip49(){const w=W.wrap;if(!w)return;let el=w.querySelector('#cg49w');if(!CG.waitId||CG.ph==='run'){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='cg49w';el.className='hw48 cg49h';w.appendChild(el);el.addEventListener('click',e=>{if(e.target.closest('[data-cw]')){const s=cgS();if(s&&s.id===CG.waitId&&s.st==='inv')setState({cg49:{st:'no'}});CG.waitId='';cgWaitChip49()}})}
  const s=cgS(),G=s&&CGG[s.k];el.innerHTML=`<span class="nx">⏳ Chờ ${esc(charLabel(partner()))} nhận lời ${G?G.e:''}</span><button data-cw="x" aria-label="Huỷ lời mời">✕</button>`}
function cgBanner49(s){document.querySelectorAll('.cg49i').forEach(x=>x.remove());const G=CGG[s.k];if(!G)return;const b=document.createElement('div');b.className='cg49i';b.setAttribute('role','dialog');
  b.innerHTML=`<div class="e">${G.e}</div><div class="t"><b>${esc(charLabel(s.by))} rủ bạn chơi ${esc(G.n)}</b><small>${esc(G.d)}</small></div><div class="r"><button class="btn" data-ci="y">▶️ Chơi</button><button class="btn ghost" data-ci="n">Để sau</button></div>`;document.body.appendChild(b);
  b.querySelector('[data-ci="y"]').onclick=()=>{b.remove();cgAccept49(s.id)};b.querySelector('[data-ci="n"]').onclick=()=>{b.remove();const c=cgS();if(c&&c.id===s.id)setState({cg49:{st:'no'}})};sfx('msg');haptic([20,40,20]);setTimeout(()=>b.remove(),90000)}
function cgAccept49(id){const s=cgS();if(!s||s.id!==id||s.st!=='inv'){toast('Lời mời đã hết hạn');return}need3D(()=>{const me=LV.me;cgFree49Me();
    if(W48&&W48.inK)try{inLeft48()}catch(e){}me.fl=0;const a=Math.random()*Math.PI*2;me.x=s.c.x+Math.cos(a)*1.6;me.z=s.c.z+Math.sin(a)*1.6;if(!cgFree49(me.x,me.z)){me.x=s.c.x;me.z=s.c.z}me.y=groundY(me.x,me.z,0);W.target=null;livePublish3D(true);
    setState({cg49:{st:'run'}});cgStart49({...cgS(),st:'run'})})()}

/* ---------- vòng đời ván chơi ---------- */
function cgStart49(s){cgClear49();CG.id=s.id;CG.k=s.k;CG.s=s;CG.solo=!!s.solo;CG.ph='cd';CG.t=-3;CG.dur=CGG[s.k].dur;CG.done=0;CG.res=0;CG.my={pk:[],pr:0,sc:0};CG.waitId='';cgWaitChip49();
  const me=LV.me;if(me&&me.act==='car'){try{exitCar()}catch(e){}}cgBuild49(s);sfx('open');toast(`${CGG[s.k].e} ${CGG[s.k].n} — chuẩn bị!`)}
function cgClear49(){CG.objs.forEach(o=>{o.parent&&o.parent.remove(o)});CG.objs=[];const w=W.wrap;if(w)w.querySelectorAll('#cg49h,#cg49a').forEach(x=>x.remove());document.querySelectorAll('.nh49').forEach(x=>x.remove());if(CG.k==='hen'&&typeof guideEnd47==='function'&&typeof C47!=='undefined'&&C47.guide&&C47.guide.cg49)guideEnd47()}
function cgAdd49(o){o.userData.dyn=1;W.scene.add(o);CG.objs.push(o);return o}
function cgMine49(){return S.me}
function cgPkAll49(){const s=CG.solo?null:cgS();const L=new Set(CG.my.pk);if(s&&s.id===CG.id&&s.pk)['A','B'].forEach(w=>(s.pk[w]||[]).forEach(i=>L.add(i)));return L}
function cgPrPt49(){const s=cgS();return !CG.solo&&s&&s.id===CG.id&&s.pr?(s.pr[partner()]||0):0}
function cgSave49(p){if(CG.solo)return;const s=cgS();if(!s||s.id!==CG.id)return;setState({cg49:p})}
function cgBuild49(s){const k=s.k;
  if(k==='tim'){CG.h=(s.pts||[]).map(([x,z,v],i)=>{const sp=emojiSprite(v>1?'💛':'💗',v>1?1.1:.85);sp.position.set(x,groundY(x,z,0)+1,z);cgAdd49(sp);return {sp,x,z,v,i}})}
  if(k==='dua'||k==='kb'){CG.b=(s.pts||[]).map(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,groundY(x,z,0),z);const col=k==='dua'?['#ff5f86','#ffd166','#4cc9f0','#06d6a0','#c77dff','#fb8500'][i%6]:'#ffd166';
    const bm=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,k==='dua'?26:3,16,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));bm.position.y=k==='dua'?13:1.5;g.add(bm);
    if(k==='dua'){const t=textSprite(String(i+1),{h:.9,bg:col});t.position.y=3;g.add(t)}else{const ch=new THREE.Group();mesh(rbox(1,.6,.7,.08,1),'#8d5a2b',0,.3,0,ch);mesh(rbox(1.04,.12,.74,.04,1),'#ffd166',0,.62,0,ch);g.add(ch);g.userData.ch=ch}
    g.visible=false;cgAdd49(g);return {g,bm,x,z,i}})}
  if(k==='hen'){CG.spots=(s.pts||[]).map(i=>HEN49[i]).filter(Boolean)}
  if(k==='nhip')CG.notes=nhNotes49(s.seed)}
function cgEnd49(){if(CG.done)return;CG.done=1;CG.ph='wait';CG.endT=Date.now();const k=CG.k,me=S.me;
  const p={sc:{[me]:CG.my.sc},dn:{[me]:CG.k==='dua'?(CG.my.fin||0):1},pr:{[me]:CG.my.pr}};cgSave49(p);cgHud49()}
function cgResult49(){if(CG.res)return;CG.res=1;CG.ph='res';const s=CG.solo?null:cgS(),k=CG.k,G=CGG[k],me=S.me,pt=partner();const sc=s&&s.sc?{...s.sc}:{};sc[me]=CG.my.sc;const dn=s&&s.dn?s.dn:{};
  let title='',body='',coins=10,team=0;
  if(k==='tim'){team=[...cgPkAll49()].reduce((a,i)=>a+((CG.h[i]||{}).v||0),0);const st=team>=30?3:team>=20?2:team>=10?1:0;title=`💗 Hai bạn nhặt được ${team} điểm tim`;body=`${'⭐'.repeat(st)}${'☆'.repeat(3-st)}<br>${esc(charLabel(me))}: ${CG.my.sc} · ${esc(charLabel(pt))}: ${CG.solo?'—':(sc[pt]||0)}`;coins=10+st*10}
  if(k==='dua'){const a=CG.my.fin||0,b=CG.solo?0:(dn[pt]||0),pa=CG.my.pr,pb=CG.solo?0:((s&&s.pr&&s.pr[pt])||0);let w=0;if(CG.solo)w=a?1:0;else if(a&&b)w=a<b?1:-1;else if(a)w=1;else if(b)w=-1;else w=pa>pb?1:pa<pb?-1:0;
    title=w>0?'🏆 Bạn về nhất!':w<0?`🏁 ${esc(charLabel(pt))} về nhất!`:'🤝 Hoà nhau!';body=`${esc(charLabel(me))}: ${a?(a/1000).toFixed(1)+' s':pa+'/6 cột'}${CG.solo?'':` · ${esc(charLabel(pt))}: ${b?(b/1000).toFixed(1)+' s':pb+'/6 cột'}`}`;coins=w>0?30:15;team=a?Math.round(a/100)/10:0}
  if(k==='kb'){const n=Math.max(CG.my.pr,cgPrPt49());team=n;title=n>=3?'🏴‍☠️ Tìm đủ 3 rương báu!':`🗺️ Tìm được ${n}/3 rương`;body=n?'Hai bạn phối hợp ăn ý quá 💞':'Lần sau nói chuyện với nhau nhiều hơn nhé 😆';coins=10+n*12}
  if(k==='nhip'){const a=CG.my.sc,b=CG.solo?a:(sc[pt]||0),hm=CG.solo?100:Math.round(100-Math.abs(a-b)/Math.max(1,a,b)*100);team=a+(CG.solo?0:b);title=`💃 Tổng điểm đôi: ${team}`;body=`${esc(charLabel(me))}: ${a}${CG.solo?'':` · ${esc(charLabel(pt))}: ${b} · 💞 Độ ăn ý ${hm}%`}`;coins=10+Math.min(30,Math.round(team/60))}
  if(k==='hen'){const n=Math.max(CG.my.pr,cgPrPt49());team=n;title=n>=3?'💑 Buổi hẹn hoàn hảo!':`📍 Ghé được ${n}/3 nơi`;body=(CG.spots||[]).slice(0,n).map(h=>`${h.e} ${esc(h.n)}`).join(' → ')||'—';coins=10+n*15;if(n)try{const L=[...(((S.state||{}).date49)||[]),{t:Date.now(),s:(CG.spots||[]).slice(0,n).map(h=>h.e+' '+h.n)}].slice(-30);setState({date49:L})}catch(e){}}
  addCoins(coins);onceDay('cg49_'+k,()=>{addCoins(20);toast('💞 Chơi đôi hôm nay +20🪙')});if(!CG.solo)try{questProg('together')}catch(e){}
  const best=(((S.state||{}).cgb49)||{})[k];const better=k==='dua'?(team&&(!best||team<best.v)):(team>(best?best.v:0));if(better&&!CG.solo)setState({cgb49:{[k]:{v:team,d:Date.now()}}});
  if(team&&!CG.solo)fireworks(2);sfx('fanfare');cgClear49();const id=CG.id;CG.ph='';
  openSheet(`${G.e} ${G.n}`,`<p style="margin:0;font-size:18px;text-align:center"><b>${title}</b></p><p style="margin:0;text-align:center">${body}</p><p class="mu sm" style="margin:0;text-align:center">+${coins} 🪙${better&&!CG.solo?' · 🏆 kỷ lục đôi mới':''}</p>
    <div class="ixg"><button class="btn" id="cg49r">🔁 Chơi lại</button><button class="btn ghost" id="cg49m">🎮 Trò khác</button></div>`,()=>{$('#cg49r').onclick=()=>{closeSheet();CG.solo?cgSolo49(k):cgInvite49(k)};$('#cg49m').onclick=()=>{closeSheet();openCGMenu49()}})}
function openCGMenu49(){openSheet('💞 Chơi cùng nhau (3D)',`<p class="mu sm" style="margin:0">${cgOn()?`🟢 ${esc(charLabel(partner()))} đang online`:`⚪ ${esc(charLabel(partner()))} chưa online — chơi thử một mình được`}</p><div class="ixg">${Object.entries(CGG).map(([k,G])=>`<button class="btn ghost" data-cg="${k}"><b style="font-size:26px">${G.e}</b>${G.n}</button>`).join('')}
  <button class="btn ghost" data-cg="pen"><b style="font-size:26px">⚽</b>Sút luân lưu đôi</button><button class="btn ghost" data-cg="bb"><b style="font-size:26px">🛟</b>Thuyền đụng đối kháng</button></div><button class="btn ghost" id="cg49tp">✨ Dịch chuyển tới ${esc(charLabel(partner()))} (phím T)</button>`,b=>{
  b.querySelectorAll('[data-cg]').forEach(x=>x.onclick=()=>{const k=x.dataset.cg;closeSheet();setTimeout(()=>{if(k==='pen')openDuo('pen');else if(k==='bb'){need3D(()=>{if(typeof cityGo==='function')cityGo(POND48.x,POND48.z-POND48.rz-2,'🛟 Thuyền đụng');setTimeout(()=>toast(`🛟 Rủ ${charLabel(partner())} cùng lên thuyền — đụng trúng người ấy được +2 điểm`),1200)})()}else openCG49(k)},60)});$('#cg49tp').onclick=()=>{closeSheet();need3D(tpPt49)()}})}

/* ---------- cập nhật mỗi khung hình ---------- */
function cgTick49(dt){if(!CG.ph||CG.ph==='res')return;const me=LV.me;if(!me)return;const s=CG.solo?null:cgS();
  if(!CG.solo&&(!s||s.id!==CG.id)){toast('Ván chơi đã bị huỷ');cgClear49();CG.ph='';return}
  CG.t+=dt;if(CG.ph==='cd'){if(CG.t>=0){CG.ph='run';CG.t0=performance.now();tone(880,.18,'square',.04);if(CG.k==='nhip')nhOpen49();if(CG.k==='hen')henGuide49()}else if(Math.ceil(-CG.t)!==CG.cdN){CG.cdN=Math.ceil(-CG.t);tone(440,.1,'square',.03)}}
  if(CG.ph==='run'){const k=CG.k,pt=cgPt(),T=W.t;
    if(k==='tim'){const got=cgPkAll49();CG.h.forEach(h=>{const vis=!got.has(h.i);h.sp.visible=vis;if(!vis)return;h.sp.position.y=groundY(h.x,h.z,0)+1+Math.sin(T*3+h.i)*.15;if((me.fl||0)===0&&Math.hypot(me.x-h.x,me.z-h.z)<1.5){CG.my.pk.push(h.i);CG.my.sc+=h.v;cgSave49({pk:{[S.me]:CG.my.pk},sc:{[S.me]:CG.my.sc}});sfx('coin');haptic(10);try{puff(h.x,1.2,h.z,h.v>1?'💛':'💗',4,.35)}catch(e){}}});if(got.size>=CG.h.length)CG.t=CG.dur}
    if(k==='dua'){const i=CG.my.pr,pi=cgPrPt49();CG.b.forEach(b=>{b.g.visible=b.i===i||(!CG.solo&&b.i===pi);b.bm.material.opacity=b.i===i?.42:.14});const b=CG.b[i];if(b&&(me.fl||0)===0&&Math.hypot(me.x-b.x,me.z-b.z)<2.2){if(me.act==='car'){if(!CG.carT||T-CG.carT>3){CG.carT=T;toast('🚶 Đua đi bộ thôi — xuống xe nhé')}}else{CG.my.pr++;tone(660+CG.my.pr*80,.14,'triangle',.05);haptic(12);
      if(CG.my.pr>=CG.b.length){CG.my.fin=Math.round(performance.now()-CG.t0);CG.my.sc=CG.my.pr;cgSave49({pr:{[S.me]:CG.my.pr},dn:{[S.me]:CG.my.fin}});toast(`🏁 Về đích ${(CG.my.fin/1000).toFixed(1)} s!`);cgEnd49()}else cgSave49({pr:{[S.me]:CG.my.pr}})}}
      if(!CG.solo&&s&&s.dn&&s.dn[partner()]&&!CG.my.fin&&!CG.ptFinT){CG.ptFinT=T;toast(`🏁 ${charLabel(partner())} đã về đích — cố lên!`)}}
    if(k==='kb'){const r=Math.max(CG.my.pr,cgPrPt49()),b=CG.b[r];CG.b.forEach(q=>q.g.visible=false);if(!b){CG.t=CG.dur}else{const dMe=Math.hypot(me.x-b.x,me.z-b.z),dPt=pt&&(pt.fl||0)===0?Math.hypot(pt.x-b.x,pt.z-b.z):99;b.g.visible=dMe<4||dPt<4||CG.solo&&dMe<4;if(b.g.visible)b.g.userData.ch.rotation.y+=dt;
      const need=CG.solo?dMe<2.5:(dMe<4.5&&dPt<4.5);if(need&&CG.lastR!==r){CG.lastR=r;CG.my.pr=r+1;CG.my.sc=CG.my.pr;cgSave49({pr:{[S.me]:CG.my.pr}});sfx('fanfare');try{puff(b.x,1.4,b.z,'💰',8,.5)}catch(e){}toast(`🏴‍☠️ Mở được rương ${r+1}/3!`);if(CG.my.pr>=CG.b.length)CG.t=CG.dur}
      else if(dMe<4.5&&!CG.solo&&dPt>=4.5&&(!CG.kbT||T-CG.kbT>5)){CG.kbT=T;toast(`🗝️ Gọi ${charLabel(partner())} tới cùng mở rương!`)}}}
    if(k==='nhip')nhTick49(dt);
    if(k==='hen'){const r=Math.max(CG.my.pr,cgPrPt49()),h=CG.spots[r];if(!h){CG.t=CG.dur}else{if(CG.guideI!==r)henGuide49();const dMe=Math.hypot(me.x-h.x,me.z-h.z),dPt=pt&&(pt.fl||0)===0?Math.hypot(pt.x-h.x,pt.z-h.z):99,tg=CG.solo||(pt&&Math.hypot(pt.x-me.x,pt.z-me.z)<5);
      if(dMe<6&&(CG.solo||dPt<6)&&tg){CG.my.pr=r+1;CG.my.sc=CG.my.pr;cgSave49({pr:{[S.me]:CG.my.pr}});sfx('fanfare');fireworks(1);try{puff(me.x,1.8,me.z,'💞',8,.5)}catch(e){}toast(`📸 Check-in ${h.e} ${h.n} cùng nhau! (${r+1}/3)`);addNeed({j:10});if(CG.my.pr>=CG.spots.length)CG.t=CG.dur}
      else if(dMe<6&&!tg&&(!CG.henT||T-CG.henT>5)){CG.henT=T;toast(`💞 Chờ ${charLabel(partner())} tới cùng check-in nhé`)}}}
    if(CG.t>=CG.dur&&!CG.done)cgEnd49()}
  if(CG.ph==='wait'){const pdn=CG.solo||(s&&s.dn&&s.dn[partner()]);if(pdn||Date.now()-CG.endT>9000||(CG.k==='kb'||CG.k==='hen'||CG.k==='tim'))cgResult49()}
  cgHud49()}
function cgHud49(){const w=W.wrap;if(!w)return;let el=w.querySelector('#cg49h');if(!CG.ph||CG.ph==='res'){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='cg49h';el.className='hw48 cg49h';w.appendChild(el);el.addEventListener('click',e=>{if(e.target.closest('[data-cq]')){if(!CG.solo){const s=cgS();if(s&&s.id===CG.id)setState({cg49:{st:'end'}})}cgClear49();CG.ph='';toast('Đã dừng ván chơi')}})}
  const G=CGG[CG.k],left=Math.max(0,Math.ceil(CG.dur-CG.t)),pt=partner(),me=LV.me;let info='';
  if(CG.ph==='cd')info=`<b class="cd">${Math.max(1,Math.ceil(-CG.t))}</b>`;
  else if(CG.ph==='wait')info=`⏳ Chờ ${esc(charLabel(pt))} xong…`;
  else if(CG.k==='tim'){const got=cgPkAll49(),team=[...got].reduce((a,i)=>a+((CG.h[i]||{}).v||0),0);info=`💗 Đôi: <b>${team}</b>/30 · bạn ${CG.my.sc}`}
  else if(CG.k==='dua'){info=`🏁 Bạn <b>${CG.my.pr}</b>/6${CG.solo?'':` · ${esc(charLabel(pt))} ${cgPrPt49()}/6`}`}
  else if(CG.k==='kb'){const r=Math.max(CG.my.pr,cgPrPt49()),b=CG.b[r];if(b){const role=CG.solo?'both':((r+((cgS()||{}).by===S.me?0:1))%2===0?'dir':'dist');let h='';const d=Math.hypot(me.x-b.x,me.z-b.z);
      if(role!=='dist'){const a=Math.atan2(b.x-me.x,b.z-me.z)-(W.yaw+Math.PI);h+=`<span class="ar" style="transform:rotate(${(-a*180/Math.PI).toFixed(0)}deg)">⬆️</span>`}if(role!=='dir')h+=` ${d<5?'🔥🔥🔥 Rất nóng':d<12?'🔥🔥 Nóng':d<22?'🔥 Ấm':d<35?'❄️ Lạnh':'🧊 Rất lạnh'}`;info=`🗺️ Rương ${r+1}/3 ${h}${role==='dir'?' · bạn giữ la bàn':role==='dist'?' · bạn giữ nhiệt kế':''}`}}
  else if(CG.k==='nhip')info=`💃 Điểm <b>${CG.my.sc}</b> · combo ${CG.nh?CG.nh.cb:0}`;
  else if(CG.k==='hen'){const r=Math.max(CG.my.pr,cgPrPt49()),h=CG.spots[r];info=h?`📍 ${r+1}/3: ${h.e} ${esc(h.n)} · ${Math.round(Math.hypot(me.x-h.x,me.z-h.z))} m`:'💑 Xong!'}
  el.classList.toggle('top',!!CG.nh);const t=`<span class="sp">${G.e} <b>${CG.ph==='cd'?'':left+'s'}</b></span><span class="nx">${info}</span><button data-cq="x" aria-label="Dừng chơi">✕</button>`;if(el.innerHTML!==t)el.innerHTML=t}

/* ---------- 📍 hẹn hò khắp phố ---------- */
const HEN49=[{e:'🗿',n:'Tượng đài Đôi Ta',x:0,z:141.5},{e:'🔒',n:'Cầu khoá tình yêu',x:-34,z:87.6},{e:'🗼',n:'Tháp Đôi Ta',x:24.6,z:94},{e:'🏮',n:'Phố đêm',x:-30,z:124},{e:'🎡',n:'Cổng Đôi Ta Land',x:-4.5,z:178},
  {e:'🏟️',n:'Sân vận động',x:8,z:179},{e:'🎭',n:'Nhà hát',x:-22.6,z:146},{e:'🛍️',n:'Phố mua sắm',x:35,z:147},{e:'☕',n:'Sky Café (chân toà)',x:25.2,z:64},{e:'🏦',n:'Ngân hàng Tình Yêu',x:11.8,z:66},
  {e:'🏞️',n:'Thác nước',x:-100,z:84,lk:'west'},{e:'🏕️',n:'Lửa trại',x:-92,z:112,lk:'west'},{e:'🛕',n:'Đền cổ',x:-102,z:160,lk:'west'},{e:'🌋',n:'Đảo núi lửa',x:108,z:69,lk:'isl'}];
function henGuide49(){const r=Math.max(CG.my.pr,cgPrPt49()),h=CG.spots[r];CG.guideI=r;if(!h||typeof guide47!=='function')return;try{guide47({x:h.x,z:h.z,fl:0,n:h.n,e:h.e});if(C47.guide)C47.guide.cg49=1}catch(e){}}

/* ---------- 💃 nhảy theo nhịp ---------- */
const NHL49=['⬅️','⬆️','⬇️','➡️'];
function nhNotes49(seed){const r=seeded(seed||7),N=[];let t=1.6;while(t<30){const l=Math.floor(r()*4);N.push({t,l,h:0});if(r()<.18&&t>4)N.push({t,l:(l+1+Math.floor(r()*3))%4,h:0});t+=[.5,.5,.75,1][Math.floor(r()*4)]}return N}
function nhOpen49(){document.querySelectorAll('.nh49').forEach(x=>x.remove());const o=document.createElement('div');o.className='nh49';o.innerHTML=`<div class="ln">${NHL49.map((e,i)=>`<div class="c" data-l="${i}"><i class="tg">${e}</i></div>`).join('')}</div><div class="bt">${NHL49.map((e,i)=>`<button data-nh="${i}" aria-label="${e}">${e}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
  document.body.appendChild(o);CG.nh={o,t0:performance.now(),cb:0,els:new Map(),fb:o.querySelector('.fb')};o.querySelectorAll('[data-nh]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();nhHit49(+b.dataset.nh)}));
  CG.nhKey=e=>{const m={ArrowLeft:0,ArrowUp:1,ArrowDown:2,ArrowRight:3,KeyA:0,KeyW:1,KeyS:2,KeyD:3}[e.code];if(m!=null&&CG.nh){e.preventDefault();e.stopPropagation();nhHit49(m)}};window.addEventListener('keydown',CG.nhKey,true);const me=LV.me;if(me){me.emoAnim='dance';me.emoUntil=W.t+40;livePublish3D(true)}}
function nhTime49(){return CG.nh?(performance.now()-CG.nh.t0)/1000:0}
function nhHit49(l){const N=CG.nh;if(!N)return;const t=nhTime49();let best=null,bd=.3;CG.notes.forEach(n=>{if(n.h||n.l!==l)return;const d=Math.abs(n.t-t);if(d<bd){bd=d;best=n}});const btn=N.o.querySelector(`[data-nh="${l}"]`);btn.classList.add('on');setTimeout(()=>btn.classList.remove('on'),90);
  if(best){best.h=1;const p=bd<.09?['Hoàn hảo!',100,'p']:bd<.18?['Tốt',60,'g']:['Được',30,'o'];N.cb++;CG.my.sc+=p[1]+Math.min(50,N.cb*2);tone([523,587,659,784][l],.12,'triangle',.04);nhFb49(p[0]+(N.cb>4?` ×${N.cb}`:''),p[2]);const el=N.els.get(best);if(el){el.classList.add('hit');setTimeout(()=>el.remove(),200);N.els.delete(best)}}else{N.cb=0;nhFb49('Trượt','m');tone(160,.08,'square',.02)}}
function nhFb49(t,c){const f=CG.nh&&CG.nh.fb;if(!f)return;f.textContent=t;f.className='fb '+c;void f.offsetWidth;f.classList.add('pop')}
function nhTick49(){const N=CG.nh;if(!N||!N.o.isConnected)return;const t=nhTime49(),H=N.o.querySelector('.ln').clientHeight||300,sp=H/2.2;
  CG.notes.forEach(n=>{const y=H-(n.t-t)*sp;let el=N.els.get(n);if(n.h)return;if(t-n.t>.3){n.h=-1;N.cb=0;if(el){el.remove();N.els.delete(n)}return}if(y<-40)return;if(!el){el=document.createElement('i');el.className='nt';el.textContent=NHL49[n.l];N.o.querySelector(`.c[data-l="${n.l}"]`).appendChild(el);N.els.set(n,el)}el.style.transform=`translateY(${(y-44).toFixed(0)}px)`});
  const me=LV.me;if(me&&W.t>(me.emoUntil||0)-30){me.emoAnim='dance';me.emoUntil=W.t+40}
  if(t>CG.notes[CG.notes.length-1].t+1.2&&!CG.done){CG.t=CG.dur;nhClose49()}}
function nhClose49(){if(CG.nhKey)window.removeEventListener('keydown',CG.nhKey,true);CG.nhKey=null;if(CG.nh&&CG.nh.o)CG.nh.o.remove();CG.nh=null;const me=LV.me;if(me){me.emoUntil=0;livePublish3D(true)}}

/* ---------- ⚽ sút luân lưu đôi (khung chơi đôi 3.9) ---------- */
if(typeof DUOG!=='undefined'){DUOG.pen={n:'Sút luân lưu đôi',e:'⚽',d:'Lượt chẵn A sút, lượt lẻ B sút — người bắt đoán đúng góc là cản phá',q:()=>({}),opts:()=>[['l','⬅️ Góc trái'],['c','⬆️ Giữa'],['r','➡️ Góc phải']],
    title:s=>{const sh=((s.n||0)%2===0)?'A':'B';return sh===S.me?`⚽ Bạn SÚT — chọn góc (lượt ${(s.n||0)+1})`:`🧤 Bạn BẮT — đoán góc ${nm(partner())} sút (lượt ${(s.n||0)+1})`},
    res:(a,b,s)=>{const sh=((s&&s.n||0)%2===0)?'A':'B';return sh===S.me?(a!==b?1:-1):(a===b?1:-1)}};
  if(typeof addGame==='function')addGame({grp:'Tương tác đôi',e:'⚽',n:'Sút luân lưu đôi',sub:()=>duoHere('pen')?'🟢 Người ấy đang chơi':'Người sút – người bắt luân phiên',open:()=>openDuo('pen')});
  (function(){const _d=duoDone;duoDone=function(g){if(g!=='pen')return _d.apply(this,arguments);setTimeout(()=>{const s=duoS('pen'),pk=s.picks||{},me=S.me,pt=partner();if(pk[me]==null||pk[pt]==null||s.scored===s.id)return;const sc={...(s.sc||{A:0,B:0})};const r=DUOG.pen.res(pk[me],pk[pt],s);if(r>0)sc[me]=(sc[me]||0)+1;else sc[pt]=(sc[pt]||0)+1;duoSet('pen',{sc,scored:s.id,lastN:s.n||0})},350)}})();
  (function(){const _t=duoTick;duoTick=function(){_t.apply(this,arguments);if(DUO.k!=='pen'||!document.getElementById('duoStage'))return;const s=duoS('pen'),sc=s.sc||{A:0,B:0},me=S.me,pt=partner(),pk=s.picks||{};const el=$('#duoSc');if(el)el.textContent=`⚽ ${nm(me)} ${sc[me]||0} – ${sc[pt]||0} ${nm(pt)}`;
    const m=document.querySelector('#duoStage .duo-msg');if(m&&pk[me]!=null&&pk[pt]!=null){const sh=((s.n||0)%2===0)?'A':'B',goal=pk[me]!==pk[pt];const t=goal?(sh===me?'⚽ VÀOOO! Bạn sút thành công 🎉':`⚽ ${nm(pt)} ghi bàn — thủ môn bó tay 😝`):(sh===me?`🧤 ${nm(pt)} cản phá xuất sắc!`:'🧤 Bạn bắt được bóng! Siêu thủ môn 🎉');if(m.textContent!==t)m.textContent=t}}})();
  (function(){const _n=duoNew;duoNew=function(g,extra){if(g==='pen'){const s=duoS('pen');const n=extra&&extra.sc?0:s.scored===s.id?(s.n||0)+1:(s.n||0);return _n.call(this,g,{...(extra||{}),n})}return _n.apply(this,arguments)}})();}

/* ---------- 🛟 thuyền đụng đối kháng với người ấy ---------- */
(function(){if(typeof bbStep48!=='function')return;const _b=bbStep48;bbStep48=function(dt){_b(dt);const B=W48.bb,pt=cgPt();if(!B||!pt||pt.act!=='bb48')return;const ex=B.x-pt.x,ez=B.z-pt.z,d=Math.hypot(ex,ez);if(d<1.75&&d>1e-3){const nx=ex/d,nz=ez/d,rv=(B.vx-(pt.vx||0))*nx+(B.vz-(pt.vz||0))*nz;if(rv<0){B.vx-=rv*1.6*nx;B.vz-=rv*1.6*nz}B.x=pt.x+nx*1.75;B.z=pt.z+nz*1.75;
  if(performance.now()-(B.pHit||0)>700&&Math.hypot(B.vx,B.vz)>1){B.pHit=performance.now();B.sc+=2;tone(220,.18,'square',.05);haptic([20,20,20]);bubble3D(LV.me,`💥 Trúng ${charLabel(partner())}!`,1200)}}}})();
function ptBoat49(){const pt=cgPt();const on=!!(pt&&pt.act==='bb48'&&W.ready);if(!CG.pb&&on&&typeof bb48o==='function'){CG.pb=bb48o('#4cc9f0');W.scene.add(CG.pb)}if(CG.pb){CG.pb.visible=on;if(on){CG.pb.position.set(pt.x,Math.sin(W.t*3)*.03,pt.z);CG.pb.rotation.y=pt.ry||0}}}

/* ---------- nhận tín hiệu & vòng lặp ---------- */
(function(){const _g=gotIx3D;gotIx3D=function(ix){if(ix&&ix.k==='cg49'){const s=cgS();if(s&&s.st==='inv'&&s.to===S.me&&CG.seenInv!==s.id){CG.seenInv=s.id;cgBanner49(s)}try{notify('Nhà Của Đôi Ta',ix.m||'Người ấy rủ bạn chơi')}catch(e){}return}return _g.apply(this,arguments)}})();
setInterval(()=>{const s=cgS();if(!s||!S.me)return;
  if(s.st==='inv'&&s.to===S.me&&CG.seenInv!==s.id&&Date.now()-(s.at||0)<120000){CG.seenInv=s.id;cgBanner49(s)}
  if(s.st==='run'&&!s.solo&&s.id!==CG.id&&(s.by===S.me||s.to===S.me)&&CG.waitId===s.id){const me=LV.me;if(me)cgStart49(s)}
  if(s.st==='no'&&CG.waitId===s.id){CG.waitId='';cgWaitChip49();toast(`💤 ${charLabel(partner())} hẹn để sau nhé`)}
  if(CG.waitId&&Date.now()-CG.waitT>120000){CG.waitId='';cgWaitChip49();toast('⏳ Lời mời đã hết hạn')}
  if(s.st==='end'&&CG.id===s.id&&CG.ph&&CG.ph!=='res'){cgClear49();CG.ph='';toast(`${charLabel(partner())} đã dừng ván chơi`)}
  if(s.st!=='inv')document.querySelectorAll('.cg49i').forEach(x=>{if(s.st!=='run'||CG.id===s.id)x.remove()})},600);
W.ticks.push(dt=>{try{cgTick49(Math.min(dt,.1));ptBoat49()}catch(e){if(!CG.err){CG.err=1;console.error('cg49',e)}}});

/* ---------- lối vào: tab Trò chơi, menu ⋯, tìm kiếm, tương tác ---------- */
Object.entries(CGG).forEach(([k,G])=>addGame({grp:'💞 Chơi cùng nhau 3D',e:G.e,n:G.n,sub:()=>{const b=(((S.state||{}).cgb49)||{})[k];return b?`🏆 Kỷ lục đôi ${b.v}`:G.d.split('—')[0].split('·')[0].trim()},open:()=>openCG49(k)}));
(function(){const _h=hud;hud=function(k,e){const r=_h(k,e);if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._c49){g._c49=1;[['💞','Chơi cùng nhau',openCGMenu49],['✨','Tới chỗ người ấy (T)',tpPt49]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.prepend(b)})}}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();[['✨','Dịch chuyển tới người ấy','den cho nguoi ay teleport tim nguoi yeu',need3D(()=>tpPt49())],['💞','Chơi cùng nhau 3D','tro choi doi hai nguoi ru choi',()=>openCGMenu49()],
    ...Object.entries(CGG).map(([k,G])=>[G.e,G.n,'tro choi doi '+G.d,()=>openCG49(k)]),['⚽','Sút luân lưu đôi','penalty da phat den thu mon',()=>openDuo('pen')]].forEach(([e,n,k,f])=>L.push({e,n,k:norm44(n+' '+k),f}));return L}})();
(function(){if(typeof openIx3D!=='function')return;const _o=openIx3D;openIx3D=function(){_o.apply(this,arguments);const g=document.querySelector('.sheet .ixg');if(g&&!g._c49){g._c49=1;const b=document.createElement('button');b.className='btn';b.innerHTML='<b style="font-size:28px">💞</b>Rủ chơi trò đôi';b.onclick=()=>{closeSheet();setTimeout(openCGMenu49,60)};g.prepend(b)}}})();
