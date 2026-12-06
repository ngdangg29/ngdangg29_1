/* ================= 4.37: 💡 500 ý tưởng — đợt 1 =================
   Đồ hoạ anime: 3 gợn nước khi lội · 15 vệt tốc độ khi chạy · 16 ký hiệu manga trên đầu (❗💢💦❓💕💧💤)
     17 má ửng hồng khi đứng sát người ấy · 18 mắt lấp lánh khi vui, mắt xoáy khi chóng mặt
     27 chuyển cảnh khép tròn khi vào nhà / dịch chuyển · 28 lấp lánh quanh đồ mới mua & đồ hiếm
     29 viền vàng quanh đồ vật tương tác được khi lại gần · 32 chỉnh độ rực màu & tương phản
   Camera & ảnh: 64 camera tự lùi để thấy cả hai · 74 hẹn giờ chụp 3/5/10 giây · 88 in giờ & nơi chụp · 92 selfie
   Nút & điều khiển: 95 nút tự mờ khi không chạm · 100 rung riêng từng loại nút · 101 chế độ tay trái · 102 độ trong của nút
   Động tác: 165 nét mặt theo chữ chat · 166 nghe gọi tên thì quay đầu · 170 chạy lâu thì thở dốc
     180 run khi lạnh, quạt tay khi nóng · 181 hắt hơi khi trời lạnh/mưa, xoa bụng khi đói
   Đôi: 205 nút 💗 Nhớ gửi rung tim · 207 đồng hồ hai nơi · 208 trạng thái trên đầu
   Trợ năng: 494 chế độ đêm sau 23h (giảm sáng, âm thanh nhẹ) */
const D37={tmr37:'3',stp37:'0',both37:'1',fade37:'5',hand37:'r',iris37:'1',fx37:'1',night37:'1'};
const c37v=k=>String(typeof c47==='function'?c47(k,D37[k]):ls.get('c47_'+k,D37[k]));
const fx37=()=>c37v('fx37')!=='0';
const rm37=()=>typeof rm31==='function'&&rm31();
const X37={t:0,a:0,b:0,c:0,touch:performance.now(),lastPos:null,inH:null,irisT:-9,seen:null,seenT:0,spark:[],env:{cold:0,hot:0,t:-9},sy:new Set(),gold:null,golds:[],night:false,nightTold:0,flt:'',lastTz:0};

/* ---------- cài đặt trong ⚡ Hiệu năng ---------- */
(function(){if(typeof SEL47==='undefined'||typeof sel47v!=='function')return;
  SEL47.push(['fx37','💢 Biểu cảm & ký hiệu manga',[['1','Bật'],['0','Tắt']]],['both37','👫 Camera lùi thấy cả hai',[['1','Bật'],['0','Tắt']]],
    ['tmr37','⏱️ Hẹn giờ chụp',[['3','3 giây'],['5','5 giây'],['10','10 giây']]],['stp37','🕒 In giờ & nơi lên ảnh',[['0','Tắt'],['1','Bật']]],
    ['fade37','🫥 Nút tự mờ khi không chạm',[['5','Sau 5 giây'],['10','Sau 10 giây'],['0','Không mờ']]],['hand37','🤚 Tay cầm điều khiển',[['r','Tay phải'],['l','Tay trái (đảo bên)']]],
    ['iris37','⭕ Chuyển cảnh khép tròn',[['1','Bật'],['0','Tắt']]],['night37','🌙 Dịu mắt sau 23 giờ',[['1','Bật'],['0','Tắt']]]);
  const _v=sel47v;sel47v=function(k){return k in D37?c37v(k):_v.apply(this,arguments)}})();
(function(){if(typeof perfHtml47!=='function')return;const _h=perfHtml47,_b=bindPerf47;
  perfHtml47=function(){const s=+ls.get('c47_sat37',1),c=+ls.get('c47_con37',1);return _h.apply(this,arguments)+`<div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">🎨 Màu cảnh 3D</h3>
    <div class="field"><label for="s37sat">🌈 Độ rực màu <b id="s37sv">${Math.round(s*100)}%</b></label><input type="range" id="s37sat" min=".6" max="1.6" step=".05" value="${s}"></div>
    <div class="field"><label for="s37con">◐ Độ tương phản <b id="s37cv">${Math.round(c*100)}%</b></label><input type="range" id="s37con" min=".8" max="1.3" step=".05" value="${c}"></div>
    <button class="btn ghost sm" id="s37rs" style="align-self:flex-start">↺ Về mặc định</button></div>`};
  bindPerf47=function(b){const r=_b.apply(this,arguments);try{const q=s=>(b||document).querySelector(s);const bind=(id,k,lb)=>{const x=q(id);if(x)x.oninput=e=>{ls.set('c47_'+k,+e.target.value);const v=q(lb);if(v)v.textContent=Math.round(e.target.value*100)+'%';flt37(true)}};
    bind('#s37sat','sat37','#s37sv');bind('#s37con','con37','#s37cv');const rs=q('#s37rs');if(rs)rs.onclick=()=>{ls.set('c47_sat37',1);ls.set('c47_con37',1);['#s37sat','#s37con'].forEach(s=>{const x=q(s);if(x)x.value=1});['#s37sv','#s37cv'].forEach(s=>{const x=q(s);if(x)x.textContent='100%'});flt37(true)}}catch(e){}return r}})();
/* 32. lọc màu cảnh (gộp với gói màu 4.30) */
function flt37(force){const c=W.renderer&&W.renderer.domElement;if(!c)return;const s=+ls.get('c47_sat37',1),k=+ls.get('c47_con37',1);
  const pal=typeof PALF30!=='undefined'?(PALF30[ls.get('g30_pal','')]||''):'';const add=(Math.abs(s-1)>.01?` saturate(${s})`:'')+(Math.abs(k-1)>.01?` contrast(${k})`:'');
  const f=(pal+add).trim();if(force||X37.flt!==f||c.style.filter!==f){X37.flt=f;if(c.style.filter!==f)c.style.filter=f}}

/* ---------- 16. ký hiệu manga trên đầu ---------- */
let v37a=null,v37b=null;
function sym37(ch,e,dur=2.2){if(!fx37()||!ch||!W.ready)return;const u=ch.userData;let s=u.sym37;
  if(s&&s.userData.e!==e){ch.remove(s);s.material.dispose();s=null}
  if(!s){s=emojiSprite(e,.34);s.userData.e=e;s.renderOrder=11;s.raycast=()=>{};ch.add(s);u.sym37=s}
  s.userData.t0=W.t;s.userData.u=W.t+dur;s.visible=true;X37.sy.add(ch)}
function symTick37(){if(!X37.sy.size)return;if(!v37a){v37a=new THREE.Vector3();v37b=new THREE.Vector3()}const cam=W.camera;cam.updateMatrixWorld();v37b.setFromMatrixColumn(cam.matrixWorld,0).normalize();
  X37.sy.forEach(ch=>{const s=ch.userData.sym37;if(!s||!ch.parent){X37.sy.delete(ch);return}if(W.t>s.userData.u||!fx37()){ch.remove(s);s.material.dispose();ch.userData.sym37=null;X37.sy.delete(ch);return}
    const k=(W.t-s.userData.t0),pop=k<.18?k/.18*1.25:k<.3?1.25-(k-.18)/.12*.25:1,fade=Math.min(1,(s.userData.u-W.t)/.3);
    ch.updateMatrixWorld();ch.getWorldPosition(v37a);v37a.y+=1.78+Math.sin(k*5)*.03;v37a.addScaledVector(v37b,.34);ch.worldToLocal(v37a);s.position.copy(v37a);
    const sc=.34*pop/Math.max(.01,ch.scale.x);s.scale.set(sc,sc,sc);s.material.opacity=fade})}

/* ---------- 165/166. nét mặt theo chữ chat, nghe gọi thì quay đầu ---------- */
const EX37=[['laugh',/(ha ?ha|hi ?hi|he ?he|hì|kk+|lol|😂|🤣|😆|😁|😄|=\)\)|:\)\))/i],['love',/(yêu|thương|nhớ|cưng|❤|💕|💗|💖|😍|🥰|😘|<3)/i],['sad',/(buồn|huhu|hu hu|khóc|tủi|😢|😭|🥺|☹)/i],
  ['angry',/(giận|bực|tức|hứ|ghét|dỗi|😠|😤|😡|💢)/i],['sleepy',/(buồn ngủ|ngủ ngon|đi ngủ|😴|🥱)/i],['surprise',/(wow|woa|trời ơi|thật á|thật hả|hả\?|ơ kìa|😮|😱|😲|!{2,})/i],['question',/\?\s*$/]];
const EXS37={laugh:'',love:'💕',sad:'💧',angry:'💢',sleepy:'💤',surprise:'❗',question:'❓'};
function ex37Of(s){s=String(s||'');for(const [k,re] of EX37)if(re.test(s))return k;return ''}
(function(){if(typeof bubble3D!=='function')return;const _b=bubble3D;bubble3D=function(c,txt,ms){const r=_b.apply(this,arguments);try{if(!fx37()||!c||!W.ready)return r;const s=String(txt||''),k=ex37Of(s);
  if(k){c.ex37={k,u:W.t+3.4};const o=c===LV.me?W.meObj:W.ptObj;if(o&&EXS37[k])sym37(o,EXS37[k],2.4)}
  const other=c===LV.me?LV.pt:c===LV.pt?LV.me:null;if(other){const on=charLabel(other===LV.me?S.me:partner())||'',n=norm37(s);if(/(^|\s)(oi|ơi)(\s|$|[!.?,])/i.test(s)||(on.length>1&&n.includes(norm37(on)))){other.call37=W.t+2.6;const oo=other===LV.me?W.meObj:W.ptObj;if(oo)setTimeout(()=>sym37(oo,'❗',1.6),350)}}}catch(e){}return r}})();
function norm37(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase()}

/* ---------- 17/18/170/180/181. hoạt cảnh mới (chạy sau post46) ---------- */
function env37(ch){const u=ch.userData.c37;if(u.envT&&W.t-u.envT<3)return u.env;u.envT=W.t;const p=ch.position,out=!(ch===W.meObj?W.inHouse:(typeof inHouseXZ==='function'&&inHouseXZ(p.x,p.z)));
  const zn=typeof zoneName==='function'?norm37(zoneName(p.x,p.z)):'',sk=typeof seasonKind==='function'?seasonKind():'',h=hr46(),wx=W.weather||'';
  const cold=out&&(wx==='snow'||/tuyet/.test(zn)||(sk==='snow'&&(h>=19||h<7))),hot=out&&!cold&&(/sa mac|nui lua/.test(zn)||(sk==='firefly'&&h>=11&&h<15&&wx!=='rain'));
  const hm=new Date().getMonth()+1,dm=new Date().getDate(),chg=[3,6,9,12].includes(hm)&&dm<=5;
  u.env={cold,hot,sneezy:cold||(out&&wx==='rain')||chg,out};return u.env}
function post37(ch,anim,t,r,inn){
  const st=st46(ch);if(!st||!fx37())return;const F=r.f46||{};
  const u=ch.userData.c37||(ch.userData.c37={t,run:0,pant:-9,spin:0,ry:ch.rotation.y,dz:-9,bl:0,ov:null,ovCd:t+10+Math.random()*8,far:true,nearT:0,heartCd:0,env:{}});
  const dt=Math.min(.1,Math.max(0,t-u.t));u.t=t;
  const other=ch===W.meObj?(ptHere46()?W.ptObj:null):ch===W.ptObj?W.meObj:null;
  const d=other&&((st46(other)||{}).fl||0)===(st.fl||0)?Math.hypot(other.position.x-ch.position.x,other.position.z-ch.position.z):99;
  const idle=anim==='idle'||anim==='happy'||anim==='sad',w=w46(ch),c46u=ch.userData.c46||{};
  /* ❗ khi người ấy vừa tới gần; 💕 khi đứng cạnh nhau một lúc */
  if(d>12)u.far=true;else if(d<5&&u.far){u.far=false;if(ch===W.meObj&&W.t>8)sym37(ch,'❗',1.6)}
  if(d<1.6&&(idle||anim==='sit')){u.nearT+=dt;if(u.nearT>5&&t>u.heartCd){u.heartCd=t+80+Math.random()*40;sym37(ch,'💕',2.6)}}else u.nearT=0;
  /* 170. chạy lâu → thở dốc */
  if(anim==='run')u.run+=dt;else if(anim==='jump'){}else if(anim==='walk'||anim==='swim')u.run=Math.max(0,u.run-dt*.6);else{if(u.run>7&&idle){u.pant=t+3.4;sym37(ch,'💦',2.8)}u.run=0}
  /* 18. chóng mặt khi xoay vòng liên tục */
  const dr=Math.abs(nA46(ch.rotation.y-u.ry));u.ry=ch.rotation.y;u.spin=u.spin*Math.exp(-dt/1.5)+(dr<1.2?dr:0);if(u.spin>9.5&&!st.act&&t>u.dz+1){u.dz=t+3.2;u.spin=0;sym37(ch,'💫',2.6)}
  const dizzy=t<u.dz;
  /* 180/181. run, quạt, hắt hơi, xoa bụng — chỉ khi đứng yên */
  if(!idle||c46u.ov||st.emoAnim&&W.t<(st.emoUntil||0))u.ov=null;
  if(idle&&!u.ov&&!c46u.ov&&t>u.ovCd&&t>u.pant&&!dizzy){const E=env37(ch),hun=w&&typeof needOf==='function'&&typeof statsOn==='function'&&statsOn()?(needOf(w).f||100)<30:false;let k='';
    if(E.sneezy&&Math.random()<.3)k='sneeze';else if(E.cold)k='shiver';else if(E.hot)k='fan';else if(hun)k='belly';
    u.ovCd=t+(k?16+Math.random()*14:8);if(k){u.ov={k,t0:t,d:k==='sneeze'?1.6:3.2};if(k==='fan')sym37(ch,'💦',2.4);if(k==='belly')sym37(ch,'🍙',2.4);if(k==='shiver')sym37(ch,'❄️',2);}}
  let ovk='',ovE=0,ovP=0;if(u.ov){ovP=(t-u.ov.t0)/u.ov.d;if(ovP>=1)u.ov=null;else{ovk=u.ov.k;ovE=Math.sin(Math.PI*Math.min(1,ovP*1.15))}}
  if(ovk==='shiver'){const s=Math.sin(t*38)*.035*ovE;r.body.rotation.z+=s;r.head.rotation.z-=s*.6;r.arms[0].rotation.x=-1.05*ovE;r.arms[1].rotation.x=-1.05*ovE;r.arms[0].rotation.z=-.95*ovE;r.arms[1].rotation.z=.95*ovE;inn.position.y-=.025*ovE}
  if(ovk==='fan'){r.arms[1].rotation.x=-2.25*ovE;r.arms[1].rotation.z=(.35+Math.sin(t*16)*.28)*ovE;r.head.rotation.x-=.12*ovE;r.head.rotation.z+=.1*ovE}
  if(ovk==='belly'){const a=t*5;r.arms[0].rotation.x=(-.75+Math.sin(a)*.12)*ovE;r.arms[1].rotation.x=(-.75+Math.cos(a)*.12)*ovE;r.arms[0].rotation.z=(-.55)*ovE;r.arms[1].rotation.z=.55*ovE;r.body.rotation.x+=.12*ovE;r.head.rotation.x+=.18*ovE}
  if(ovk==='sneeze'){const p=ovP;if(p<.55){const e=p/.55;r.head.rotation.x-=.38*e;r.body.rotation.x-=.12*e}else if(p<.7){const e=(p-.55)/.15;r.head.rotation.x+=-.38+.9*e;r.body.rotation.x+=.3*e;if(!u.ov.sn){u.ov.sn=1;sym37(ch,'💨',1.3);try{if(ch===W.meObj||d<14){tone(320,.08,'sawtooth',.03);tone(220,.14,'triangle',.04,.06)}}catch(x){}}}else{const e=1-(p-.7)/.3;r.head.rotation.x+=.52*e;r.body.rotation.x+=.3*e}}
  /* thở dốc: chống gối */
  let pantE=0;if(t<u.pant&&idle){const k=1-(u.pant-t)/3.4;pantE=Math.sin(Math.PI*Math.min(1,k*1.1));const br=Math.sin(t*13)*.035*pantE;
    r.body.rotation.x+=.5*pantE;r.head.rotation.x-=.38*pantE;r.arms[0].rotation.x=-.62*pantE;r.arms[1].rotation.x=-.62*pantE;r.arms[0].rotation.z=-.12*pantE;r.arms[1].rotation.z=.12*pantE;
    r.legs[0].rotation.x-=.22*pantE;r.legs[1].rotation.x-=.22*pantE;inn.position.y-=.06*pantE;r.body.scale.y*=1+br}
  /* 166. được gọi tên → quay đầu về phía người kia */
  if(st.call37&&W.t<st.call37&&other){const tgt=clamp(nA46(Math.atan2(other.position.x-ch.position.x,other.position.z-ch.position.z)-ch.rotation.y),-1.2,1.2),e=Math.min(1,(st.call37-W.t)/.5);r.head.rotation.y=r.head.rotation.y*(1-e)+tgt*.8*e;r.body.rotation.y+=tgt*.2*e}
  if(dizzy){r.head.rotation.z+=Math.sin(t*6)*.16;inn.rotation.z+=Math.sin(t*3)*.05}
  /* mặt */
  if(!F.eyes||!F.eyes.length)return;
  const ex=st.ex37&&W.t<st.ex37.u?st.ex37.k:'';
  u.bl+=((d<1.4?1:d<2.3?(2.3-d)/.9:0)*(ex==='angry'?0:1)+(ex==='love'?1:0)-u.bl)*Math.min(1,dt*2.5);
  if(F.blush)F.blush.forEach(b=>{if(!b.visible||b.userData.op0==null)return;const k=Math.min(1,u.bl);b.material.opacity=Math.min(.95,Math.max(b.material.opacity,b.userData.op0*(1+k*.95)));const s=1+k*.18;b.scale.set(s,s,s)});
  const sparkle=ex==='love'||ex==='laugh'||(st.emoAnim&&/happy|heart|peace|selfie/.test(st.emoAnim)&&W.t<(st.emoUntil||0))||(c46u.mk==='happy'&&idle);
  F.hl&&F.hl.forEach((h,i)=>{if(h.userData.hs0==null)h.userData.hs0=h.scale.x;const k=sparkle?1.38+Math.sin(t*9+i)*.18:1;h.scale.setScalar(h.userData.hs0*k)});
  /* mắt xoáy */
  if(dizzy||u.sw){if(!u.sw){u.sw=F.eyes.map(e=>{const s=emojiSprite('🌀',.12);s.position.set(e.position.x,e.position.y,e.position.z+.045);s.raycast=()=>{};r.head.add(s);return s})}
    u.sw.forEach((s,i)=>{s.visible=dizzy;if(dizzy)s.material.rotation=t*(i?-9:9)});if(!dizzy){u.sw.forEach(s=>{r.head.remove(s);s.material.dispose()});u.sw=null}}
  const eyeK=dizzy?.05:ex==='laugh'?.16:ex==='sleepy'?.3:ex==='sad'?.72:ex==='surprise'?1.28:pantE>.3?.55:ovk==='sneeze'&&ovP<.7?.15:ovk==='shiver'?.8:0;
  if(eyeK)F.eyes.forEach((e,i)=>{if(e.userData.off)return;const s0=e.userData.s0;if(!s0)return;e.scale.set(s0.x*(ex==='surprise'?1.12:1),s0.y*eyeK,s0.z);if(F.hl[i])F.hl[i].visible=eyeK>.5})
  F.eyes.forEach(e=>{if(e.userData.rz37==null)e.userData.rz37=e.rotation.z;e.rotation.z=e.userData.rz37+(ex==='angry'&&!e.userData.off?Math.sign(e.position.x)*.42:0)});
  if(ex==='angry')F.eyes.forEach(e=>{if(e.userData.off)return;const s0=e.userData.s0;if(s0)e.scale.set(s0.x*1.05,s0.y*.62,s0.z)});
  if(F.brows&&F.brows.length&&(ex==='angry'||ex==='surprise'))F.brows.forEach(b=>{const s=Math.sign(b.position.x);b.rotation.z=b.userData.r0+(ex==='angry'?s*.42:-s*.18)});
  if(F.mg){let mo='';if(ex==='laugh'||ex==='love')mo='smile';else if(ex==='sad'||ex==='angry')mo='sad';else if(ex==='surprise'||pantE>.25||ovk==='sneeze'&&ovP>.5&&ovP<.75)mo='open';
    if(mo&&!u.mo){u.mo=mesh(sph(.03,10,8),'#5a1f2b',0,-.004,.002,F.mg);u.mo.scale.set(1,1.2,.35);u.mo.castShadow=false;u.mo.visible=false}
    if(mo){const all=[...(F.user||[]),F.mSmile,F.mSad].filter(Boolean);all.forEach(m=>m.visible=false);if(mo==='smile'&&F.mSmile)F.mSmile.visible=true;else if(mo==='sad'&&F.mSad)F.mSad.visible=true;else if(mo==='open'&&u.mo){u.mo.visible=true;u.mo.scale.y=1.2+(pantE>.25?Math.abs(Math.sin(t*13))*.5:0)}}
    if(u.mo&&mo!=='open')u.mo.visible=false}
  if(ex==='laugh'&&idle){inn.position.y+=Math.abs(Math.sin(t*11))*.022;r.head.rotation.z+=Math.sin(t*11)*.05}
  if(ex==='question')r.head.rotation.z+=.24*Math.min(1,(st.ex37.u-W.t));
  if(ex==='angry'&&idle){r.arms[0].rotation.x=-1.15;r.arms[1].rotation.x=-1.15;r.arms[0].rotation.z=-.85;r.arms[1].rotation.z=.85}
}
(function(){if(typeof post46!=='function')return;const _p=post46;post46=function(ch,anim,t,r,inn){const x=_p.apply(this,arguments);try{post37(ch,anim,t,r,inn)}catch(e){if(!X37.perr){X37.perr=1;console.warn('post37',e)}}return x}})();

/* ---------- 29. viền vàng quanh đồ vật tương tác được ---------- */
const GD37={U:{w:{value:.0034},mx:{value:.05}},mat:null};
function goldMat37(){if(GD37.mat)return GD37.mat;const m=new THREE.MeshBasicMaterial({color:'#ffd23f',side:THREE.BackSide,fog:false,toneMapped:false,transparent:true,opacity:.95,depthWrite:false});
  m.onBeforeCompile=s=>{s.uniforms.uW37=GD37.U.w;s.uniforms.uMx37=GD37.U.mx;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 onorm;\nuniform float uW37;\nuniform float uMx37;').replace('#include <project_vertex>',
`#include <project_vertex>
  vec3 on37=onorm;
  vec3 vn37=normalize(normalMatrix*on37);
  mvPosition.xyz+=vn37*clamp(-mvPosition.z*uW37,uW37*2.5,uMx37);
  gl_Position=projectionMatrix*mvPosition;`)};m.customProgramCacheKey=()=>'g37';GD37.mat=m;return m}
function goldTick37(){const me=LV.me,n=W.near,o=fx37()&&n&&n.obj&&me&&!me.act&&!W.edit&&typeof onorm36==='function'?n.obj:null;if(o===X37.gold)return;
  X37.golds.forEach(h=>{if(h.parent)h.parent.remove(h)});X37.golds=[];X37.gold=o;if(!o)return;let c=0;
  o.traverse(m=>{if(c>=48||!m.isMesh||m.isInstancedMesh||m.userData.h36||m.userData.h37||!m.geometry||!m.geometry.attributes.position||m.geometry.attributes.position.count>24000||!m.visible)return;const mt=m.material;if(Array.isArray(mt)||mt&&mt.transparent&&mt.opacity<.6)return;
    try{onorm36(m.geometry)}catch(e){return}const h=new THREE.Mesh(m.geometry,goldMat37());h.raycast=()=>{};h.clone=()=>new THREE.Object3D();h.userData.h37=1;h.castShadow=h.receiveShadow=false;h.renderOrder=1;m.add(h);X37.golds.push(h);c++})}

/* ---------- 28. lấp lánh quanh đồ mới mua & đồ hiếm ---------- */
function rare37(it){const d=typeof C3!=='undefined'&&C3[it.k];return !!d&&(d.cat==='Kho báu'||(d.p||0)>=400)}
function sparkTick37(dt){const IO=W.itemObjs,list=()=>IO?(typeof IO.values==='function'?[...IO.values()]:[...IO]):[];if(!X37.seen){if(W.t<6)return;X37.seen=new Set(list().map(o=>o.userData.item&&o.userData.item.id))}
  X37.seenT+=dt;if(X37.seenT>1){X37.seenT=0;const me=LV.me,objs=list();
    objs.forEach(o=>{const it=o.userData.item;if(!it||X37.seen.has(it.id))return;X37.seen.add(it.id);if(fx37())spark37(o,40)});
    if(me&&fx37()){let n=X37.spark.filter(s=>s.rare).length;objs.forEach(o=>{const it=o.userData.item;if(n>=5||!it||o.userData.sp37||!rare37(it)||(it.fl||0)!==(me.fl||0))return;if(Math.hypot(o.position.x-me.x,o.position.z-me.z)<9){spark37(o,12,true);n++}})}}
  for(let i=X37.spark.length-1;i>=0;i--){const s=X37.spark[i];s.t+=dt;const end=s.t>s.d||!s.o.parent||!fx37();
    s.sp.forEach((p,j)=>{const ph=(s.t*1.6+j*.37)%1,k=Math.sin(Math.PI*ph);p.material.opacity=end?0:k*(s.rare?.75:1);const sc=(s.rare?.16:.22)*(.4+k*.8);p.scale.set(sc,sc,sc);if(ph<.03)p.position.set(s.c.x+(Math.random()-.5)*s.r,s.c.y+Math.random()*s.h,s.c.z+(Math.random()-.5)*s.r)});
    if(end){s.sp.forEach(p=>{W.scene.remove(p);p.material.dispose()});s.o.userData.sp37=0;X37.spark.splice(i,1)}}}
function spark37(o,dur,rare){if(o.userData.sp37)return;o.userData.sp37=1;const bb=new THREE.Box3().setFromObject(o),c=new THREE.Vector3();bb.getCenter(c);const r=Math.max(.5,Math.min(2.4,Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z))),h=Math.max(.4,Math.min(2.2,bb.max.y-bb.min.y));c.y=bb.min.y+.1;
  const sp=[];for(let i=0;i<(rare?2:5);i++){const p=emojiSprite(i%2?'✨':'⭐',.2);p.material.opacity=0;p.raycast=()=>{};p.userData.dyn=1;p.position.set(c.x+(Math.random()-.5)*r,c.y+Math.random()*h,c.z+(Math.random()-.5)*r);W.scene.add(p);sp.push(p)}
  X37.spark.push({o,sp,c,r,h,t:0,d:dur,rare:!!rare})}

/* ---------- 3. gợn nước khi lội chỗ nông ---------- */
function wadeTick37(dt){if(typeof inWater!=='function'||typeof ringAt!=='function'||typeof GX==='undefined')return;X37.wd=(X37.wd||0)+dt;if(X37.wd<.32)return;X37.wd=0;
  [[LV.me,W.meObj],[LV.pt,W.ptObj]].forEach(([c,o])=>{if(!c||!o||!o.visible||c.act||c.anim==='swim'||(c.fl||0)>0)return;const sp=Math.hypot(c.vx||0,c.vz||0);if(sp<.6)return;const x=c.x,z=c.z,w=inWater(x,z);if(!w)return;
    ringAt(x,w.y+.03,z,.55+Math.min(.5,sp*.06));if(o===W.meObj&&Math.random()<.18)try{sfx('splash')}catch(e){}})}

/* ---------- 15. vệt tốc độ khi chạy nhanh (đi bộ) ---------- */
function speedTick37(){const w=W.wrap;if(!w)return;let el=w.querySelector('.spd37');const me=LV.me,sp=me?Math.hypot(me.vx||0,me.vz||0):0;
  const on=fx37()&&!rm37()&&me&&!me.act&&!W.edit&&W.cam!=='fp'&&me.anim==='run'&&sp>4.8;const op=on?Math.min(.45,(sp-4.8)/4+.16):0;
  if(!el){if(!on)return;el=document.createElement('div');el.className='spd37';w.appendChild(el)}const v=op.toFixed(2);if(el.style.opacity!==v)el.style.opacity=v}

/* ---------- 27. chuyển cảnh khép tròn ---------- */
function iris37(){if(c37v('iris37')==='0'||rm37()||!W.wrap||!W.meObj)return;if(W.t-X37.irisT<4)return;X37.irisT=W.t;
  const w=W.wrap,R=w.getBoundingClientRect(),v=new THREE.Vector3();W.meObj.getWorldPosition(v);v.y+=1;v.project(W.camera);let cx=(v.x+1)/2*R.width,cy=(1-v.y)/2*R.height;if(!isFinite(cx)||Math.abs(v.x)>1.2||Math.abs(v.y)>1.2){cx=R.width/2;cy=R.height/2}
  let el=w.querySelector('.iris37');if(el)el.remove();el=document.createElement('div');el.className='iris37';el.innerHTML='<i></i>';w.appendChild(el);const ci=el.firstChild,D=Math.hypot(Math.max(cx,R.width-cx),Math.max(cy,R.height-cy))*1.05,t0=performance.now(),T=620;
  const f=now=>{const k=Math.min(1,(now-t0)/T),e=k<.25?.06+.04*(k/.25):.1+.9*(1-Math.pow(1-(k-.25)/.75,3)),r=D*e;ci.style.cssText=`left:${cx-r}px;top:${cy-r}px;width:${2*r}px;height:${2*r}px`;if(k<1)requestAnimationFrame(f);else el.remove()};requestAnimationFrame(f)}
function irisTick37(){const me=LV.me;if(!me||!W.meObj)return;const p={x:me.x,z:me.z},l=X37.lastPos;X37.lastPos=p;
  if(l&&Math.hypot(p.x-l.x,p.z-l.z)>18&&!/^(car|ride|dragon|dragonP|ride48|boat48|boat48P|bus48|bb48|fly35|plane)$/.test(me.act||''))iris37();
  const ih=!!W.inHouse;if(X37.inH!=null&&ih!==X37.inH&&W.t>5)iris37();X37.inH=ih}

/* ---------- 64. camera lùi để thấy cả hai · 92. selfie ---------- */
const CB37={f:0,px:0,pz:0,d:9};const SF37={on:false,t0:0};
(function(){const _s=stepCamera;stepCamera=function(dt){const me=LV.me;if(!me||!W.camera)return _s.apply(this,arguments);
  if(SF37.on){if(!std36ok37(me)||(W.joy&&W.joy.active&&Math.hypot(W.joy.x,W.joy.y)>.35)||me.act&&!/^(sit|bench)/.test(me.act)){selfie37(false)}
    else{const oy=W.yaw,op=W.pitch,od=W.dist,ox=me.x,oz=me.z;const ry=(W.meObj?W.meObj.rotation.y:me.ry||0)+.38;W.yaw=ry;W.pitch=.14;W.dist=2.3;
      if(ptHere46()&&W.ptObj){const q=W.ptObj.position,dd=Math.hypot(q.x-me.x,q.z-me.z);if(dd<3){me.x+=(q.x-me.x)*.5;me.z+=(q.z-me.z)*.5;W.dist=2.6+dd*.55}}
      try{return _s.apply(this,arguments)}finally{W.yaw=oy;W.pitch=op;W.dist=od;me.x=ox;me.z=oz}}}
  let f=0;if(c37v('both37')!=='0'&&std36ok37(me)&&ptHere46()&&W.ptObj&&W.ptObj.visible&&LV.pt&&(LV.pt.fl||0)===(me.fl||0)){const q=W.ptObj.position,d=Math.hypot(q.x-me.x,q.z-me.z);if(d<4.2){CB37.px=q.x;CB37.pz=q.z;CB37.d=d;f=d<2.6?1:(4.2-d)/1.6}}
  CB37.f+=(f-CB37.f)*Math.min(1,dt*2.2);if(CB37.f<.01){CB37.f=0;return _s.apply(this,arguments)}
  const ox=me.x,oz=me.z,od=W.dist,k=CB37.f*.5,add=CB37.f*Math.min(1.5,CB37.d*.42+.3);me.x+=(CB37.px-me.x)*k;me.z+=(CB37.pz-me.z)*k;W.dist=od+add;
  try{return _s.apply(this,arguments)}finally{const nd=W.dist;W.dist=Math.abs(nd-(od+add))<1e-6?od:nd-add;me.x=ox;me.z=oz}}})();
function std36ok37(me){return typeof std36==='function'?std36(me):!(W.edit||W.cam==='fp'||W.cam==='free')}
function selfie37(on){const me=LV.me,w=W.wrap;if(!w||!me)return;if(on===SF37.on)return;SF37.on=on;w.classList.toggle('sf37on',on);let bar=w.querySelector('.sf37');
  if(!on){if(bar)bar.remove();if(me.emoAnim==='selfie46')me.emoUntil=W.t;try{livePublish3D(true)}catch(e){}return}
  if(!std36ok37(me)){SF37.on=false;w.classList.remove('sf37on');toast('Xuống xe / thoát chế độ đặc biệt rồi selfie nhé');return}
  SF37.t0=W.t;me.emoAnim='selfie46';me.emoUntil=W.t+600;try{livePublish3D(true)}catch(e){}
  if(!bar){bar=document.createElement('div');bar.className='sf37';w.appendChild(bar)}
  const tm=()=>`⏱️ ${c37v('tmr37')}s`;bar.innerHTML=`<small class="sfh37">${ptHere46()?'Đứng sát người ấy để chụp đôi':'Rủ người ấy lại gần để chụp đôi'} · kéo cần điều khiển để thoát</small><button class="hb" data-s="t" aria-label="Hẹn giờ">${tm()}</button><button class="hb sh37" data-s="go" aria-label="Chụp selfie">📸</button><button class="hb" data-s="x" aria-label="Thoát selfie">✕</button>`;
  bar.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;e.stopPropagation();const k=b.dataset.s;haptic(10);
    if(k==='t'){const o=['3','5','10'],n=o[(o.indexOf(c37v('tmr37'))+1)%3];ls.set('c47_tmr37',n);b.textContent=tm()}
    if(k==='x')selfie37(false);if(k==='go'){P37.after=()=>selfie37(false);photoMode()}};}

/* ---------- 74. hẹn giờ chụp · 88. in giờ & nơi chụp ---------- */
const P37={busy:0,after:null};
photoMode=function(){if(!W.ready||!W.renderer){toast('Vào Biệt thự 3D để chụp nhé');return}if(P37.busy)return;P37.busy=1;W.wrap.classList.add('photo-mode');
  let n=+c37v('tmr37')||3;const slow=n>3,cd=document.createElement('div');cd.className='hs-cover';cd.style.background='transparent';W.wrap.appendChild(cd);
  if(slow&&ptHere46())try{sendIx('pose37',{n})}catch(e){}
  const tick=()=>{if(n>0){cd.innerHTML=`<div style="text-align:center"><b style="text-shadow:0 2px 8px #000">${n}</b>${slow&&n>2?'<div class="pose37">Tạo dáng nào! 💕</div>':''}</div>`;try{tone(n<=3?660:520,.06)}catch(e){}n--;setTimeout(tick,slow?1000:650);return}
    cd.remove();let src='';try{W.renderer.render(W.scene,W.camera);src=W.renderer.domElement.toDataURL('image/png')}catch(e){}W.wrap.classList.remove('photo-mode');P37.busy=0;try{sfx('pop')}catch(e){}
    const flash=document.createElement('div');flash.className='flash';W.wrap.appendChild(flash);setTimeout(()=>flash.remove(),400);const af=P37.after;P37.after=null;if(af)try{af()}catch(e){}
    if(!src)return;const img=new Image();img.onload=()=>photoEdit(img);img.src=src};setTimeout(tick,200)};
(function(){const _pe=photoEdit;photoEdit=function(img){if(c37v('stp37')!=='1'||!img||img._s37)return _pe.apply(this,arguments);
  try{if(typeof focus46==='function'&&!img._f46)img._f46=focus46();const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');x.drawImage(img,0,0);
    const d=new Date(),p2=v=>String(v).padStart(2,'0'),me=LV.me,zn=me&&typeof zoneName==='function'?zoneName(me.x,me.z):'';const zl=(document.querySelector('#hudZone')||{}).textContent||zn;
    const s=Math.max(14,Math.round(c.width/42)),t1=`🕒 ${p2(d.getHours())}:${p2(d.getMinutes())} · ${p2(d.getDate())}/${p2(d.getMonth()+1)}/${d.getFullYear()}`,t2=zl?`📍 ${zl}`:'';
    x.font=`600 ${s}px "Be Vietnam Pro",sans-serif`;x.textBaseline='bottom';x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=s*.35;x.fillStyle='#fff';x.fillText(t1,s*.8,c.height-s*.7-(t2?s*1.35:0));if(t2)x.fillText(t2,s*.8,c.height-s*.7);
    const im=new Image();im._s37=1;im._f46=img._f46;im.onload=()=>_pe.call(this,im);im.src=c.toDataURL('image/png');return}catch(e){}return _pe.apply(this,arguments)}})();

/* ---------- 95/100/101/102. nút: tự mờ, rung riêng, tay trái, độ trong ---------- */
const HP37={act:18,jump:[10,28,14],run:12,emo:[8,18,8],say:6,cam:5,map:5,more:5,edit:5,shop:5,actmore:8,atk:[22,12,22]};
(function(){const _hp=haptic;let pend=null;haptic=function(p){if(pend!=null){p=pend;pend=null}return _hp.call(this,p)};
  const _h=hud;hud=function(k,e){pend=HP37[k]!=null?HP37[k]:null;try{return _h.apply(this,arguments)}finally{pend=null}}})();
function hudPrefs37(){const w=W.wrap;if(!w)return;const o=+ls.get('c47_hbo37',1),v=String(o);if(w.style.getPropertyValue('--hbo37')!==v)w.style.setProperty('--hbo37',v);
  const lh=c37v('hand37')==='l';if(document.documentElement.classList.contains('lh37')!==lh)document.documentElement.classList.toggle('lh37',lh);
  const fs=+c37v('fade37'),idle=fs>0&&performance.now()-X37.touch>fs*1000&&!W.edit&&!w.classList.contains('lay47e')&&!w.classList.contains('photo-mode')&&!document.querySelector('#scrim');
  if(w.classList.contains('fade37')!==idle)w.classList.toggle('fade37',idle)}
['pointerdown','keydown','wheel'].forEach(ev=>addEventListener(ev,()=>{X37.touch=performance.now();const w=W.wrap;if(w&&w.classList.contains('fade37'))w.classList.remove('fade37')},{capture:true,passive:true}));
(function(){if(typeof layEdit47!=='function')return;const _l=layEdit47;layEdit47=function(on){const r=_l.apply(this,arguments);try{const bar=W.wrap&&W.wrap.querySelector('.lay47b');if(on&&bar&&!bar.querySelector('.o37')){const row=bar.querySelector('.row');const lb=document.createElement('label');lb.className='row sm o37';lb.style.gap='6px';
  lb.innerHTML=`Độ rõ <input type="range" min=".35" max="1" step=".05" value="${ls.get('c47_hbo37',1)}" style="width:100px">`;row.insertBefore(lb,row.querySelector('.sp'));lb.querySelector('input').oninput=e=>{ls.set('c47_hbo37',+e.target.value);hudPrefs37()};
  const rs=bar.querySelector('[data-l=reset]');if(rs)rs.addEventListener('click',()=>{ls.set('c47_hbo37',1);lb.querySelector('input').value=1;hudPrefs37()})}}catch(e){}return r}})();

/* ---------- 205. 💗 Nhớ · 207. giờ hai nơi · 208. trạng thái ---------- */
function missSend37(){if(!S.state)return;const pn=charLabel(partner());haptic([40,60,40]);
  if(typeof ptHere46==='function'&&ptHere46()){sendIx('miss37');if(W.meObj)sym37(W.meObj,'💗',2.2);toast(`💗 Đã gửi nhịp tim nhớ ${pn}`)}
  else if(typeof sendText==='function'){sendText(`💗 Nhớ ${pn} quá…`).then(()=>toast(`💗 ${pn} đang offline — đã gửi vào chat`)).catch(()=>{})}}
function missGot37(){const pn=charLabel(partner());try{notify('Nhà Của Đôi Ta',`💗 ${pn} đang nhớ bạn`)}catch(e){}try{if(ls.get('haptic',true)&&navigator.vibrate)navigator.vibrate([70,90,70,90,240])}catch(e){}try{sfx('love')}catch(e){}
  if(W.ptObj)sym37(W.ptObj,'💗',3);if(W.meObj)sym37(W.meObj,'💕',3);if(LV.me)LV.me.ex37={k:'love',u:(W.t||0)+3.5};
  const o=document.createElement('div');o.className='miss37';o.innerHTML=`<div class="mh37">💗</div><b>${esc(pn)} đang nhớ bạn</b>`;for(let i=0;i<10;i++){const h=document.createElement('i');h.textContent=['💗','💕','💖'][i%3];h.style.left=(8+Math.random()*84)+'%';h.style.animationDelay=(Math.random()*.6).toFixed(2)+'s';o.appendChild(h)}
  document.body.appendChild(o);setTimeout(()=>o.remove(),2600)}
(function(){const _g=gotIx3D;gotIx3D=function(ix){if(ix&&ix.k==='miss37'){missGot37();return}if(ix&&ix.k==='pose37'){toast(`📸 ${charLabel(partner())} sắp chụp ảnh — tạo dáng nào!`);try{haptic([20,40,20])}catch(e){}if(W.meObj)sym37(W.meObj,'❗',1.6);return}return _g.apply(this,arguments)}})();
const ST37=[['💭','Đang nhớ',120],['😴','Đi ngủ rồi','8h'],['🍜','Đang ăn',45],['📚','Đang học',120],['💼','Đang bận',90],['🎮','Rảnh, chơi nè',120],['🚗','Đang trên đường',60],['🛁','Đi tắm',30]];
function myStatus37(){const s=ls.get('st37',null);if(!s||Date.now()>s.u){if(s)ls.set('st37',null);return ''}return s.t}
function setStatus37(t,mins){let u;if(mins==='8h'){const d=new Date();if(d.getHours()>=8)d.setDate(d.getDate()+1);d.setHours(8,0,0,0);u=d.getTime()}else u=Date.now()+(+mins||120)*60e3;
  if(t)ls.set('st37',{t,u});else ls.set('st37',null);if(LV.me)try{livePublish3D(true)}catch(e){}stTick37(true)}
function openStatus37(){const cur=myStatus37();openSheet('💬 Trạng thái & nhớ',`<p class="mu sm" style="margin:0">Trạng thái hiện trên đầu nhân vật và thẻ người ấy, tự tắt khi hết giờ.</p>
  <div class="grid2">${ST37.map(([e,n,m],i)=>`<button class="btn ${cur===e+' '+n?'':'ghost'}" data-st="${i}">${e} ${n}</button>`).join('')}</div>
  <div class="row" style="gap:6px"><input id="st37c" maxlength="24" placeholder="Tự viết (tối đa 24 chữ)" style="flex:1"><button class="btn" id="st37s">Đặt</button></div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost" id="st37x">🚫 Bỏ trạng thái</button><button class="btn" id="st37m">💗 Gửi “Nhớ”</button><button class="btn ghost" id="st37z">🕰️ Giờ hai nơi</button></div>`,b=>{
  b.querySelectorAll('[data-st]').forEach(x=>x.onclick=()=>{const [e,n,m]=ST37[+x.dataset.st];setStatus37(e+' '+n,m);closeSheet();toast('Đã đặt trạng thái '+e)});
  b.querySelector('#st37s').onclick=()=>{const v=b.querySelector('#st37c').value.trim();if(!v)return;setStatus37('💬 '+v.slice(0,24),180);closeSheet();toast('Đã đặt trạng thái')};
  b.querySelector('#st37x').onclick=()=>{setStatus37('');closeSheet();toast('Đã bỏ trạng thái')};b.querySelector('#st37m').onclick=()=>{closeSheet();missSend37()};b.querySelector('#st37z').onclick=()=>{closeSheet();setTimeout(openTz37,60)}})}
(function(){const _ld=liveData;liveData=function(){const d=_ld.apply(this,arguments);try{const s=myStatus37();if(s)d.st37=s;d.tz37=-new Date().getTimezoneOffset()}catch(e){}return d}})();
function stSprite37(o,txt){const u=o.userData;if(u.st37t===txt&&u.st37s&&u.st37s.parent===o)return u.st37s;if(u.st37s){o.remove(u.st37s);disposeSprite(u.st37s);u.st37s=null}u.st37t=txt;if(!txt)return null;
  const s=textSprite(txt,{bg:'rgba(255,240,246,.92)',fg:'#7a2944',size:26,h:.17});s.position.y=2.2;s.raycast=()=>{};o.add(s);u.st37s=s;return s}
function stTick37(){if(!W.ready)return;const mine=myStatus37(),pt=LV.ptPrev&&typeof ptOn==='function'&&ptOn(LV.ptPrev)?(LV.ptPrev.st37||''):'';
  [[W.meObj,mine],[W.ptObj,pt]].forEach(([o,t])=>{if(!o)return;const s=stSprite37(o,t);if(s)s.visible=!o.userData.bub});
  const hp=document.getElementById('hudPt');if(hp){let e=hp.querySelector('.st37');const want=pt;if(want){if(!e){e=document.createElement('span');e.className='st37';hp.appendChild(e)}if(e.textContent!==want)e.textContent=want}else if(e)e.remove()}}
function tz37(){const p=LV.ptPrev;if(p&&p.tz37!=null&&ls.get('ptTz37',null)!==p.tz37)ls.set('ptTz37',p.tz37);return ls.get('ptTz37',null)}
function clock37(off){const d=new Date(Date.now()+(off+new Date().getTimezoneOffset())*60e3);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function tzTick37(){const hp=document.getElementById('hudPt');if(!hp)return;const pz=tz37(),mz=-new Date().getTimezoneOffset();let e=hp.querySelector('.tz37');
  if(pz==null||pz===mz){if(e)e.remove();return}if(!e){e=document.createElement('span');e.className='tz37';hp.appendChild(e)}const t='🕐 '+clock37(pz);if(e.textContent!==t)e.textContent=t}
function openTz37(){const pz=tz37(),mz=-new Date().getTimezoneOffset(),pn=charLabel(partner()),me=charLabel(S.me),df=pz==null?null:(pz-mz)/60;
  openSheet('🕰️ Giờ hai nơi',`<div class="grid2"><div class="card flat" style="text-align:center"><div class="mu sm">${esc(me)}</div><b style="font-size:30px">${clock37(mz)}</b><div class="mu sm">UTC${mz>=0?'+':''}${mz/60}</div></div>
    <div class="card flat" style="text-align:center"><div class="mu sm">${esc(pn)}</div><b style="font-size:30px">${pz==null?'--:--':clock37(pz)}</b><div class="mu sm">${pz==null?'chưa biết múi giờ':'UTC'+(pz>=0?'+':'')+pz/60}</div></div></div>
    <p class="mu sm">${pz==null?'Khi người ấy mở game, giờ bên đó sẽ tự hiện ở đây.':df===0?'Hai bạn cùng múi giờ 💞':`Lệch nhau ${Math.abs(df)} giờ — bên ${esc(pn)} đang ${df>0?'sớm':'muộn'} hơn. Đồng hồ hiện trên thẻ người ấy khi khác giờ.`}</p>`)}

/* ---------- 494. dịu mắt sau 23 giờ ---------- */
(function(){const _t=tone;tone=function(f,d,type,v,delay){if(X37.night)v=(v==null?.08:v)*.5;return _t.call(this,f,d,type,v,delay)}})();
function nightTick37(){const h=new Date().getHours(),on=c37v('night37')!=='0'&&(h>=23||h<5);X37.night=on;let o=document.getElementById('night37');
  if(on&&!o){o=document.createElement('div');o.id='night37';document.body.appendChild(o);if(!X37.nightTold&&!ls.get('night37told_'+todayKey(),false)){X37.nightTold=1;ls.set('night37told_'+todayKey(),true);setTimeout(()=>toast('🌙 Đã khuya — màn hình dịu & âm thanh nhỏ lại (tắt trong ⚡ Hiệu năng)'),1200)}}
  else if(!on&&o)o.remove()}

/* ---------- menu ⋯, ô tìm kiếm, bảng cảm xúc ---------- */
(function(){const _h=hud;hud=function(k,e){const r=_h.apply(this,arguments);try{if(k==='more'){const g=document.querySelector('.sheet .ixg');if(g&&!g._w37){g._w37=1;
  [['🤳','Selfie — chụp ảnh',()=>selfie37(true)],['💗','Nhớ người ấy',missSend37],['💬','Trạng thái cho người ấy',openStatus37],['🕰️','Giờ hai nơi (người ấy)',openTz37]].forEach(([em,n,f])=>{const b=document.createElement('button');b.className='btn ghost';b.innerHTML=`<b style="font-size:26px">${em}</b>${n}`;b.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(b)})}}
  if(k==='emo'){const sb=document.getElementById('sheetBody');if(sb&&!sb.querySelector('.emo37')){const row=document.createElement('div');row.className='row emo37';row.style.cssText='gap:6px;flex-wrap:wrap;margin-bottom:8px';
    row.innerHTML='<button class="btn sm" data-e="m">💗 Nhớ</button><button class="btn ghost sm" data-e="s">💬 Trạng thái</button><button class="btn ghost sm" data-e="f">🤳 Selfie</button>';sb.insertBefore(row,sb.firstChild);
    row.onclick=ev=>{const b=ev.target.closest('[data-e]');if(!b)return;closeSheet();const f={m:missSend37,s:openStatus37,f:()=>selfie37(true)}[b.dataset.e];setTimeout(f,60)}}}}catch(x){}return r}})();
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();const nz=typeof norm44==='function'?norm44:norm37;
  [['🤳','Selfie — chụp ảnh tự sướng','selfie tu suong chup anh camera truoc',need3D(()=>selfie37(true))],['💗','Gửi “Nhớ” cho người ấy','nho rung tim nguoi ay',need3D(missSend37)],['💬','Trạng thái trên đầu','trang thai dang nho di ngu ban ranh',need3D(openStatus37)],
   ['🕰️','Giờ hai nơi','mui gio dong ho yeu xa',()=>openTz37()],['🎨','Độ rực màu & tương phản','mau sac ruc ro tuong phan bao hoa',()=>openPerf47()],['🤚','Chế độ tay trái','tay trai dao ben nut can dieu khien',()=>openPerf47()]].forEach(([e,n,k,f])=>L.push({e,n,k:nz(n+' '+k),f}));return L}})();

/* ---------- vòng cập nhật ---------- */
W.ticks.push(dt=>{if(!W.ready||!LV.me)return;try{
  symTick37();
  X37.a+=dt;if(X37.a>.15){X37.a=0;goldTick37();speedTick37();irisTick37()}
  if(X37.gold)GD37.U.w.value=.0032+.0012*Math.sin(W.t*5);
  sparkTick37(dt);wadeTick37(dt);
  X37.b+=dt;if(X37.b>.5){X37.b=0;hudPrefs37();flt37();stTick37()}
  X37.c+=dt;if(X37.c>10){X37.c=0;tzTick37();nightTick37()}
}catch(e){if(!X37.err){X37.err=1;console.warn('w437',e)}}});
setTimeout(()=>{try{nightTick37()}catch(e){}},1500);
