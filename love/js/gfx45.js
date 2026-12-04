/* ================= 4.5: Đồ hoạ bầu trời, nước, thời tiết, bốn mùa, hiệu ứng hạt =================
   🌅 vòm trời gradient + tia nắng bình minh/hoàng hôn · ☁️ mây nhiều lớp trôi + bóng mây trên mặt đất · 🌙 trăng đổi pha theo lịch âm (rằm sáng hơn)
   ✨ quầng sáng đèn đường ban đêm · 🏮 dây đèn cổ tích lúc chạng vạng · 💡 trong nhà ánh vàng ấm ban đêm · 🔥 lò sưởi, nến lung linh · ☀️ bóng đổ mềm (đồ hoạ cao)
   🌌 dải Ngân Hà + sao băng · 🌤️ ánh sáng theo thời tiết · 🌊 mặt nước gợn sóng phản chiếu trời · 💦 gợn tròn khi bơi · 🌧️ vũng nước khi mưa · ⚡ tia sét
   🌈 cầu vồng sau mưa · 🌀 bão: mưa xiên, gió giật · 🌊 bọt sóng bờ biển · 🌫️ sương sớm · ❄️ đông: tuyết đọng, hồ đóng băng trượt được, khăn quàng
   🍂 thu: lá rụng thành đống · 🌸 xuân: cây hoa anh đào · 🌡️ thời tiết theo nơi ở thật (tuỳ chọn) · 🎇 lấp lánh khi nhận xu · 💨 bụi sau xe
   💗 tim bay khi đứng sát nhau · ⚔️ vệt chém · 🫧 bong bóng công viên · 🪲 đom đóm · 💥 boss đập nứt đất · 🎉 pháo giấy khi xong nhiệm vụ · 🌀 vòng sáng dịch chuyển
   🎆 pháo hoa soi sáng · 🌃 cao ốc tắt đèn dần về khuya · 🪩 đèn sân khấu khi mở tiệc · ✏️ viền nét hoạt hình cho nhân vật */
const GX={on:k=>ls.get('gx_'+k,true),t:0,clouds:[],shadows:[],pud:[],rings:[],dust:[],hearts:[],fx:[],lastW:null,rbUntil:0,fogBase:null,warm:false,iceV:{x:0,z:0}};
const gq=()=>typeof quality==='function'?quality():'med';
function gxGlow(inner,outer){const k=inner+outer;GX.tx=GX.tx||{};if(GX.tx[k])return GX.tx[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,inner);g.addColorStop(.35,outer);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return GX.tx[k]=new THREE.CanvasTexture(c)}
function ptsMat(tex,size,add,extra){return new THREE.PointsMaterial(Object.assign({map:tex,size,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,sizeAttenuation:true},extra||{}))}
function gxHour(){if(typeof DEVX!=='undefined'&&DEVX.h!=null)return DEVX.h;const d=new Date();return d.getHours()+d.getMinutes()/60}
function dayK(){const h=gxHour();return clamp(Math.sin((h-6)/12*Math.PI)*1.6,0,1)}
function seasonNow(){return typeof seasonKind==='function'?seasonKind():'firefly'}
(function(){if(typeof seasonKind!=='function')return;const _s=seasonKind;seasonKind=function(){const f=ls.get('seasonForce','');return f||_s()}})();
function seasonReset(){if(W.season){W.scene.remove(W.season);W.season=null}GX.seasonBuilt=null}

/* ---------- vòm trời + tia nắng ---------- */
function skyBuild(){const m=new THREE.ShaderMaterial({uniforms:{top:{value:new THREE.Color('#5aa9ff')},hor:{value:new THREE.Color('#cfe9ff')},sunDir:{value:new THREE.Vector3(0,1,0)},sunCol:{value:new THREE.Color('#fff1c9')},glow:{value:.4},rays:{value:0},sunVis:{value:1}},
  vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 top,hor,sunCol,sunDir;uniform float glow,rays,sunVis;varying vec3 vP;
  void main(){float h=max(vP.y,0.);vec3 c=mix(hor,top,pow(h,.5));vec3 sd=normalize(sunDir);float s=max(dot(vP,sd),0.);
   vec3 u=normalize(cross(sd,vec3(0.,1.,0.)+vec3(.0001)));vec3 v=cross(u,sd);float a=atan(dot(vP,v),dot(vP,u));
   float r=pow(abs(sin(a*9.+.6)),6.)*pow(s,3.)*rays*smoothstep(-.05,.2,vP.y);
   c+=sunCol*(pow(s,600.)*2.2*sunVis+pow(s,10.)*glow*.45+r*.55);gl_FragColor=vec4(c,1.);}`,side:THREE.BackSide,depthWrite:false,fog:false});
  GX.sky=new THREE.Mesh(new THREE.SphereGeometry(180,28,16),m);GX.sky.renderOrder=-10;GX.sky.frustumCulled=false;GX.sky.userData.dyn=1;W.scene.add(GX.sky)}
function skyTick(){if(!GX.sky)skyBuild();const S0=GX.sky,on=GX.on('sky')&&!(typeof vaultLight==='function'&&vaultLight())&&!W.inHouse;S0.visible=on;if(!on)return;S0.position.copy(W.camera.position);
  const u=S0.material.uniforms,bg=W.scene.background&&W.scene.background.isColor?W.scene.background:new THREE.Color('#a8dcff'),k=dayK(),wx=W.weather;
  const C=GX.C||(GX.C={d:new THREE.Color('#2f7fe0'),n:new THREE.Color('#050818'),w:new THREE.Color('#ffffff'),nh:new THREE.Color('#1d2650'),du:new THREE.Color('#ffb27a')});
  u.top.value.copy(bg).multiplyScalar(k>.15?.72:.55).lerp(k>.15?C.d:C.n,k>.15?.35:.5);u.hor.value.copy(bg).lerp(k>.15?C.w:C.nh,k>.15?.3:.2);
  if(k>0&&k<.55&&wx!=='rain')u.hor.value.lerp(C.du,(.55-k)*.9);
  if(W.sun){u.sunDir.value.copy(W.sun.position).sub(W.sun.target.position).normalize()}u.sunVis.value=wx==='rain'?0:wx==='cloud'?.4:1;
  u.glow.value=k<=0?0:(k<.5?1.1:.45)*(wx==='rain'?.15:1);u.rays.value=GX.on('rays')&&k>0&&k<.55&&wx!=='rain'?(.55-k)*2:0;u.sunCol.value.set(k<.5?'#ffb067':'#fff1c9')}

/* ---------- mây + bóng mây ---------- */
function cloudTex(){if(GX.ctex)return GX.ctex;const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),R=seeded(5);
  for(let i=0;i<22;i++){const cx=40+R()*176,cy=55+R()*35,r=18+R()*30,g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.6,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
  return GX.ctex=new THREE.CanvasTexture(c)}
function cloudsBuild(){const R=seeded(11),tex=cloudTex(),N=gq()==='low'?6:12;for(let i=0;i<N;i++){const m=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,fog:false,opacity:.9});const s=new THREE.Sprite(m);const sc=30+R()*30;s.scale.set(sc,sc*.45,1);
  s.userData={ox:(R()-.5)*240,oz:(R()-.5)*240,y:48+R()*22,sp:.6+R()*.8};s.userData.dyn=1;W.scene.add(s);GX.clouds.push(s);
  if(gq()!=='low'){const sh=new THREE.Mesh(new THREE.CircleGeometry(1,20),new THREE.MeshBasicMaterial({color:'#1b2a3a',transparent:true,opacity:.12,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));sh.rotation.x=-Math.PI/2;sh.scale.set(sc*.32,sc*.16,1);sh.userData.dyn=1;W.scene.add(sh);GX.shadows[i]=sh}}}
function cloudsTick(dt){if(!GX.clouds.length)cloudsBuild();const on=GX.on('sky')&&!W.inHouse&&!(typeof vaultLight==='function'&&vaultLight()),k=dayK(),wx=W.weather,wind=GX.storm?6:1.4,px=W.px||0,pz=W.pz||0;
  const col=wx==='rain'?'#8a96a6':k<.15?'#3a4366':k<.5&&wx!=='rain'?'#ffd2b0':'#ffffff',op=wx==='rain'?.95:wx==='cloud'?.9:.75;
  GX.clouds.forEach((s,i)=>{s.visible=on&&(wx!=='sun'||i%2===0);const u=s.userData;u.ox+=wind*u.sp*dt;if(u.ox>140)u.ox-=280;s.position.set(px+u.ox,u.y,pz+u.oz);if(i%4===0){s.material.color.set(col);s.material.opacity=op}
    const sh=GX.shadows[i];if(sh){sh.visible=s.visible&&k>.3&&wx!=='rain';sh.position.set(px+u.ox*.35,.06,pz+u.oz*.35)}})}

/* ---------- trăng đổi pha theo lịch âm ---------- */
function moonPhase(t=Date.now()){const syn=29.530588853,ref=Date.UTC(2000,0,6,18,14);let a=((t-ref)/864e5)%syn;if(a<0)a+=syn;const ph=a/syn;return {ph,age:a,ill:(1-Math.cos(ph*Math.PI*2))/2}}
function moonTex(){const {ph,ill}=moonPhase(),key=Math.round(ph*60);if(GX.moonKey===key)return null;GX.moonKey=key;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),r=46,m=64;
  const g=x.createRadialGradient(m,m,r*.8,m,m,62);g.addColorStop(0,'rgba(255,248,215,'+(.25+ill*.4)+')');g.addColorStop(1,'rgba(255,248,215,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  x.fillStyle='#39405c';x.beginPath();x.arc(m,m,r,0,7);x.fill();const lit='#fff4cf',right=ph<.5;x.fillStyle=lit;x.beginPath();if(right)x.arc(m,m,r,-Math.PI/2,Math.PI/2);else x.arc(m,m,r,Math.PI/2,Math.PI*1.5);x.fill();
  x.fillStyle=ill>.5?lit:'#39405c';x.beginPath();x.ellipse(m,m,Math.max(.1,r*Math.abs(Math.cos(ph*Math.PI*2))),r,0,0,7);x.fill();
  x.globalAlpha=.12;x.fillStyle='#8a8070';[[52,50,8],[74,70,6],[60,80,5],[80,48,4]].forEach(([a,b,rr])=>{x.beginPath();x.arc(a,b,rr,0,7);x.fill()});return new THREE.CanvasTexture(c)}
function moonTick(){if(!W.moon)return;const t=moonTex();if(t){const old=W.moon.material.map;W.moon.material.map=t;W.moon.material.needsUpdate=true;if(old&&old!==t&&GX.moonOld)old.dispose();GX.moonOld=1}}

/* ---------- Ngân Hà + sao băng ---------- */
function milkyBuild(){const N=gq()==='low'?600:1400,p=new Float32Array(N*3),c=new Float32Array(N*3),R=seeded(21),tilt=.55;
  for(let i=0;i<N;i++){const a=R()*Math.PI*2,off=(R()+R()+R()-1.5)*.18,x=Math.cos(a),y=off,z=Math.sin(a);const yy=y*Math.cos(tilt)-z*Math.sin(tilt)*.6+.35,zz=y*Math.sin(tilt)+z*Math.cos(tilt);const L=Math.hypot(x,yy,zz)||1;
    p[i*3]=x/L*150;p[i*3+1]=Math.abs(yy/L)*150;p[i*3+2]=zz/L*150;const w=.75+R()*.25,tint=R();c[i*3]=w*(tint>.7?1:.85);c[i*3+1]=w*.88;c[i*3+2]=w*(tint<.3?1:.95)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));
  GX.milky=new THREE.Points(g,ptsMat(gxGlow('rgba(255,255,255,1)','rgba(200,210,255,.35)'),1.4,true,{vertexColors:true,fog:false,opacity:0}));GX.milky.frustumCulled=false;GX.milky.userData.dyn=1;W.scene.add(GX.milky)}
function milkyTick(dt){if(!GX.milky)milkyBuild();const night=1-dayK(),on=GX.on('sky')&&!W.inHouse&&W.weather!=='rain'&&!(typeof vaultLight==='function'&&vaultLight());GX.milky.visible=on&&night>.5;
  GX.milky.material.opacity=on?Math.max(0,night-.5)*1.6*(W.weather==='cloud'?.4:1):0;GX.milky.position.set(W.px||0,0,W.pz||0);
  if(GX.milky.visible&&Math.random()<dt/7)shootStar();}
function shootStar(){const a=Math.random()*Math.PI*2,y=60+Math.random()*30,x0=(W.px||0)+Math.cos(a)*90,z0=(W.pz||0)+Math.sin(a)*90,dx=(Math.random()-.5)*2,dz=(Math.random()-.5)*2,L=Math.hypot(dx,dz)||1;
  const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0),new THREE.Vector3(-dx/L*9,4,-dz/L*9)]),m=new THREE.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.9,fog:false});
  const l=new THREE.Line(g,m);l.position.set(x0,y,z0);l.userData.dyn=1;W.scene.add(l);GX.fx.push({o:l,t:0,life:.9,v:[dx/L*60,-18,dz/L*60],dispose:1})}

/* ---------- quầng sáng đèn + dây đèn cổ tích ---------- */
(function(){if(typeof cLamp!=='function')return;const _c=cLamp;cLamp=function(x,z,ry){_c(x,z,ry);const r=ry||0;(GX.cityLamps=GX.cityLamps||[]).push([x+Math.cos(r)*1.15,5.8,z-Math.sin(r)*1.15])}})();
function lampsBuild(){const P=[];(W.lampPts||[]).forEach(([x,z])=>P.push(x,2.85,z));(GX.cityLamps||[]).forEach(([x,y,z])=>P.push(x,y,z));if(!P.length)return false;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));GX.lampGlow=new THREE.Points(g,ptsMat(gxGlow('rgba(255,236,170,.9)','rgba(255,200,110,.28)'),3.2,true));GX.lampGlow.frustumCulled=false;GX.lampGlow.userData.dyn=1;W.scene.add(GX.lampGlow);
  /* dây đèn giữa các cột đèn thị trấn gần nhau */
  const T=(W.lampPts||[]).slice(),F=[],C=[],cols=[[1,.85,.5],[1,.55,.75],[.55,.8,1],[.7,1,.6]];
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<5||d>13)continue;if(F.length/3>500)break;
    for(let k=1;k<14;k++){const u=k/14;F.push(a[0]+(b[0]-a[0])*u,2.75-Math.sin(u*Math.PI)*.55,a[1]+(b[1]-a[1])*u);const c=cols[(k+i)%4];C.push(...c)}}
  if(F.length){const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(F,3));g2.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
    GX.fairy=new THREE.Points(g2,ptsMat(gxGlow('rgba(255,255,255,1)','rgba(255,255,255,.3)'),.55,true,{vertexColors:true}));GX.fairy.frustumCulled=false;GX.fairy.userData.dyn=1;W.scene.add(GX.fairy)}return true}
function lampsTick(){if(!GX.lampGlow&&!GX.lampTry){GX.lampTry=1;setTimeout(()=>{GX.lampTry=0},5000);if(!lampsBuild())return}if(!GX.lampGlow)return;const k=dayK(),on=GX.on('glow')&&!W.inHouse&&!(typeof vaultLight==='function'&&vaultLight());
  GX.lampGlow.visible=on&&k<.2;if(GX.lampGlow.visible){GX.lampGlow.material.opacity=GX.storm?.55+Math.random()*.45:1;GX.lampGlow.material.size=3.2}
  if(GX.fairy){GX.fairy.visible=on&&k<.45;GX.fairy.material.size=.5+Math.sin(W.t*3)*.08}}

/* ---------- ánh sáng theo thời tiết, trong nhà ấm, sương sớm, đêm rằm ---------- */
(function(){const _d=dayLight;dayLight=function(){_d();if(!W.sun||(typeof vaultLight==='function'&&vaultLight()))return;const h=gxHour(),wx=W.weather,k=dayK();
  W.sun.color.set(wx==='rain'?'#d6e2f0':wx==='cloud'?'#eef2f6':k<.5?'#ffd2a1':h>11&&h<15?'#fff1d6':'#ffffff');if(wx==='cloud')W.sun.intensity*=.82;
  if(W.isNight&&!W.inHouse){const {ill}=moonPhase();W.hemi.intensity*=1+ill*.35}
  const warm=W.isNight&&W.inHouse&&GX.on('glow');if(warm){W.hemi.color.set('#ffe2b8');W.hemi.intensity*=1.2;GX.warm=true}else if(GX.warm&&!W.party){W.hemi.color.set('#e6f1ff');GX.warm=false}
  const f=W.scene.fog;if(f&&f.isFog){if(!GX.fogBase)GX.fogBase=[f.near,f.far];const m=h>=5&&h<9&&!W.inHouse&&GX.on('fogAM')?1-(h-5)/4:0;f.near=GX.fogBase[0]*(1-.7*m);f.far=GX.fogBase[1]*(1-.55*m);if(m>0)f.color.lerp(new THREE.Color('#e9eef3'),m*.55)}
  const {ph}=moonPhase();if(W.isNight&&Math.abs(ph-.5)<.025&&onceDay('ram',()=>{}))toast('🌕 Đêm rằm — trăng tròn sáng nhất tháng, ra ngắm trăng cùng người ấy nhé')}})();
(function(){if(typeof applyQuality!=='function')return;const _a=applyQuality;applyQuality=function(){if(W.renderer)W.renderer.shadowMap.type=quality()==='high'?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;return _a()}})();

/* ---------- mặt nước ---------- */
function waveTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,128,128);x.strokeStyle='rgba(120,170,210,.55)';x.lineWidth=2;
  for(let i=0;i<14;i++){const y0=i*9+Math.random()*4;x.beginPath();for(let X=0;X<=128;X+=4){const Y=y0+Math.sin(X/12+i)*2.4;X?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=1.2;for(let i=0;i<20;i++){const a=Math.random()*128,b=Math.random()*128;x.beginPath();x.moveTo(a,b);x.lineTo(a+6+Math.random()*8,b+Math.random()*2-1);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function waterFind(){GX.water=[];const base=waveTex();W.scene.traverse(o=>{const m=o.material;if(!o.isMesh||!m||Array.isArray(m)||!m.isMeshPhongMaterial||m.map)return;const c=m.color;if(!(c.b>.6&&c.b>c.r+.2&&c.g>.45))return;if(o.userData.dyn)return;const bb=new THREE.Box3().setFromObject(o);if(bb.max.y-bb.min.y>.2||bb.max.x-bb.min.x<2||bb.max.y>1)return;
  const t=base.clone();t.needsUpdate=true;const sx=Math.max(1,(bb.max.x-bb.min.x)/6),sz=Math.max(1,(bb.max.z-bb.min.z)/6);t.repeat.set(sx,sz);m.map=t;m.userData.base=c.getHex();m.specular=new THREE.Color('#ffffff');m.needsUpdate=true;
  GX.water.push({o,m,t,cx:(bb.min.x+bb.max.x)/2,cz:(bb.min.z+bb.max.z)/2,rx:(bb.max.x-bb.min.x)/2,rz:(bb.max.z-bb.min.z)/2,y:bb.max.y})})}
function waterTick(dt){if(!GX.water)waterFind();const frozen=seasonNow()==='snow'&&GX.on('ice'),bg=W.scene.background&&W.scene.background.isColor?W.scene.background:null;
  GX.water.forEach(w=>{const fz=frozen&&w.rx<12&&((Math.abs(w.cx+34)<3&&Math.abs(w.cz-94)<3)||(Math.abs(w.cx+22)<3&&Math.abs(w.cz-4)<3));if(!fz){w.t.offset.x+=dt*.03;w.t.offset.y+=dt*.018}if(GX.wT>.5){const c=new THREE.Color(fz?'#d4ecf7':w.m.userData.base);if(bg&&!fz)c.lerp(bg,.22);w.m.color.copy(c);w.m.shininess=fz?140:90;w.m.emissive=w.m.emissive||new THREE.Color();w.m.emissive.set(W.isNight?'#0a1430':'#000000')}});if(GX.wT>.5)GX.wT=0;GX.wT=(GX.wT||0)+dt}
function inWater(x,z){return (GX.water||[]).find(w=>{const a=(x-w.cx)/w.rx,b=(z-w.cz)/w.rz;return a*a+b*b<1})}

/* ---------- vòng gợn (bơi, mưa rơi xuống vũng) ---------- */
function ringAt(x,y,z,s=1,col='#ffffff'){if(GX.rings.length>40)return;const m=new THREE.Mesh(new THREE.RingGeometry(.3,.36,24),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.7,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.userData.dyn=1;m.userData.s=s;W.scene.add(m);GX.rings.push({o:m,t:0})}
function ringsTick(dt){for(let i=GX.rings.length-1;i>=0;i--){const r=GX.rings[i];r.t+=dt;const k=r.t/.9,s=(1+k*3)*r.o.userData.s;r.o.scale.set(s,s,s);r.o.material.opacity=.7*(1-k);if(k>=1){W.scene.remove(r.o);r.o.geometry.dispose();r.o.material.dispose();GX.rings.splice(i,1)}}
  const me=LV.me;if(me&&me.anim==='swim'&&me.moving){GX.swT=(GX.swT||0)+dt;if(GX.swT>.3){GX.swT=0;ringAt(me.x,me.y+.95,me.z,1)}}}

/* ---------- vũng nước khi mưa ---------- */
function pudTick(dt){const rain=W.rain&&W.rain.visible&&GX.on('wet')&&gq()!=='low',me=LV.me;if(!me)return;
  if(rain&&!GX.pud.length){const g=new THREE.CircleGeometry(1,18);for(let i=0;i<16;i++){const m=new THREE.Mesh(g,new THREE.MeshPhongMaterial({color:'#4f5d70',transparent:true,opacity:0,shininess:120,specular:'#ffffff',depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));m.rotation.x=-Math.PI/2;m.userData.dyn=1;m.userData.a=0;W.scene.add(m);GX.pud.push(m)}GX.pudC=null}
  if(!GX.pud.length)return;const far=!GX.pudC||Math.hypot(me.x-GX.pudC[0],me.z-GX.pudC[1])>22;if(far&&rain){GX.pudC=[me.x,me.z];GX.pud.forEach(p=>{let ok=false;for(let k=0;k<8&&!ok;k++){const x=me.x+(Math.random()-.5)*36,z=me.z+(Math.random()-.5)*36;if(!inHouseXZ(x,z)&&!inWater(x,z)&&Math.abs(groundY(x,z,0))<.05){p.position.set(x,.035,z);ok=true}}p.visible=ok;const s=.6+Math.random()*1.4;p.scale.set(s,s*(.5+Math.random()*.5),1);p.rotation.z=Math.random()*3})}
  GX.pud.forEach(p=>{p.userData.a+=((rain?.6:0)-p.userData.a)*Math.min(1,dt*.4);p.material.opacity=p.userData.a;if(rain&&p.visible&&Math.random()<dt*1.6)ringAt(p.position.x+(Math.random()-.5)*p.scale.x,.04,p.position.z+(Math.random()-.5)*p.scale.y,.35,'#c9d6e3')});
  if(!rain&&GX.pud.every(p=>p.userData.a<.02)){GX.pud.forEach(p=>{W.scene.remove(p);p.material.dispose()});GX.pud[0]&&GX.pud[0].geometry.dispose();GX.pud=[]}}

/* ---------- bão: mưa xiên, gió giật; tia sét ---------- */
function stormDay(){const r=seeded(Number(todayKey().replace(/-/g,''))+77);return W.weather==='rain'&&r()<.4}
(function(){if(typeof stepRain!=='function')return;const _s=stepRain;stepRain=function(dt){_s(dt);if(!GX.storm||!W.rain.visible)return;const a=W.rain.geometry.attributes.position.array;for(let i=0;i<a.length;i+=6){a[i]+=dt*7;a[i+3]=a[i]+1.1}}})();
function boltAt(){if(!W.ready||!GX.on('wet'))return;const a=Math.random()*Math.PI*2,d=35+Math.random()*40,x=(W.px||0)+Math.cos(a)*d,z=(W.pz||0)+Math.sin(a)*d,P=[];let px=0,pz=0;
  for(let y=70;y>=0;y-=7){P.push(new THREE.Vector3(px,y,pz));px+=(Math.random()-.5)*5;pz+=(Math.random()-.5)*5}const g=new THREE.BufferGeometry().setFromPoints(P),l=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#e8f1ff',transparent:true,opacity:1,fog:false}));
  l.position.set(x,0,z);l.userData.dyn=1;W.scene.add(l);GX.fx.push({o:l,t:0,life:.28,dispose:1,blink:1});if(W.hemi){const i0=W.hemi.intensity;W.hemi.intensity=i0*2.2;setTimeout(()=>{W.hemi.intensity=i0},120)}}
(function(){if(typeof thunder!=='function')return;const _t=thunder;thunder=function(){_t();if(W.weather==='rain'&&S.tab==='house')boltAt()}})();
setInterval(()=>{if(GX.storm&&W.ready&&S.tab==='house'&&Math.random()<.5){try{thunder()}catch(e){}}if(GX.storm&&typeof noise==='function'&&sndOn()&&!W.inHouse&&S.tab==='house')noise(2.5,320,'lowpass',.03)},9000);

/* ---------- cầu vồng ---------- */
function rainbowBuild(){const m=new THREE.ShaderMaterial({uniforms:{op:{value:0}},transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide,
  vertexShader:'varying float vR;void main(){vR=(length(position.xy)-40.)/6.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float op;varying float vR;vec3 hsv(float h){vec3 k=clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);return k;}void main(){float r=clamp(vR,0.,1.);gl_FragColor=vec4(hsv(.8-r*.8),sin(r*3.14159)*op*.55);}'});
  GX.rb=new THREE.Mesh(new THREE.RingGeometry(40,46,96,1,0,Math.PI),m);GX.rb.userData.dyn=1;GX.rb.frustumCulled=false;W.scene.add(GX.rb)}
function rainbowTick(dt){const wx=W.weather;if(GX.lastW==='rain'&&wx!=='rain')GX.rbUntil=Date.now()+10*60e3;GX.lastW=wx;const k=dayK(),show=Date.now()<GX.rbUntil&&k>.2&&!W.inHouse&&GX.on('wet');
  if(!GX.rb&&!show)return;if(!GX.rb)rainbowBuild();const u=GX.rb.material.uniforms.op;u.value+=((show?1:0)-u.value)*Math.min(1,dt*.5);GX.rb.visible=u.value>.01;if(!GX.rb.visible)return;
  const sd=W.sun?W.sun.position.clone().sub(W.sun.target.position).setY(0).normalize():new THREE.Vector3(1,0,0);const px=W.px||0,pz=W.pz||0;GX.rb.position.set(px-sd.x*120,-14,pz-sd.z*120);GX.rb.lookAt(px,-14,pz)}
function showRainbow(min=10){GX.rbUntil=Date.now()+min*60e3}

/* ---------- bọt sóng bờ biển + tiếng sóng ---------- */
function foamBuild(){const c=document.createElement('canvas');c.width=128;c.height=32;const x=c.getContext('2d');for(let i=0;i<160;i++){x.fillStyle=`rgba(255,255,255,${.4+Math.random()*.6})`;x.beginPath();x.arc(Math.random()*128,8+Math.random()*16,1+Math.random()*3,0,7);x.fill()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(8,1);GX.foam=[];[0,1].forEach(i=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(20,1.4),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
  m.rotation.set(-Math.PI/2,0,Math.PI/2);m.position.set(33.6+i*.9,.05,38);m.userData.dyn=1;W.scene.add(m);GX.foam.push(m)});GX.foamT=t}
function foamTick(dt){if(!GX.foam)foamBuild();GX.foamT.offset.x+=dt*.05;GX.foam.forEach((m,i)=>{m.position.x=33.6+i*.9+Math.sin(W.t*.8+i*1.7)*.45;m.material.opacity=.45+Math.sin(W.t*.8+i*1.7)*.35;m.visible=!W.inHouse});
  GX.wvT=(GX.wvT||0)+dt;const me=LV.me;if(GX.wvT>3.6&&me&&Math.hypot(me.x-42,me.z-34)<20&&typeof noise==='function'&&sndOn()&&ls.get('amb',true)){GX.wvT=0;noise(2.6,700,'lowpass',.03)}}

/* ---------- bốn mùa ---------- */
function seasonDecor(){const k=seasonNow();if(GX.seasonBuilt===k)return;if(GX.sdec){W.scene.remove(GX.sdec);GX.sdec=null}GX.seasonBuilt=k;if(!GX.on('season'))return;const g=new THREE.Group();g.userData.dyn=1;const R=seeded(31);
  const spots=[];const add=(x0,x1,z0,z1,n)=>{for(let i=0;i<n;i++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0);if(inHouseXZ(x,z)||inWater(x,z)||Math.abs(groundY(x,z,0))>.05)continue;spots.push([x,z])}};
  add(-30,30,-30,-10,26);add(-30,-12,8,30,18);add(12,30,10,30,14);add(-56,-14,87,101,22);add(-28,28,58,62,10);
  if(k==='snow'){const geo=new THREE.SphereGeometry(1,10,6),im=new THREE.InstancedMesh(geo,M('#f4f8ff'),spots.length),d=new THREE.Object3D();spots.forEach(([x,z],i)=>{const s=.5+R()*.9;d.position.set(x,0,z);d.scale.set(s*1.4,s*.28,s);d.rotation.y=R()*3;d.updateMatrix();im.setMatrixAt(i,d.matrix)});g.add(im)}
  else if(k==='leaf'){const geo=new THREE.CircleGeometry(.5,7),cols=['#e07a2f','#d94f2b','#f0b33a','#b5651d'],d=new THREE.Object3D();cols.forEach((c,ci)=>{const L=spots.filter((_,i)=>i%4===ci),im=new THREE.InstancedMesh(geo,M(c),L.length);L.forEach(([x,z],i)=>{d.position.set(x,.04,z);d.rotation.set(-Math.PI/2,0,R()*3);const s=.6+R()*.9;d.scale.set(s,s,s);d.updateMatrix();im.setMatrixAt(i,d.matrix)});g.add(im)})}
  else if(k==='petal'){[[-50,92],[-44,98.5],[-24,98.5],[-18,90],[-12,24],[12,24],[-6,-14],[8,-14]].forEach(([x,z])=>{if(inHouseXZ(x,z))return;mesh(cyl(.12,.18,2.2,7),'#6b4a3a',x,1.1,z,g);[[0,2.6,0,1.2],[.6,2.3,.3,.8],[-.5,2.4,-.3,.85],[.1,2.9,-.4,.7]].forEach(([a,b,c,r])=>mesh(sph(r,10,8),'#ffb7c9',x+a,b,z+c,g))})}
  W.scene.add(g);GX.sdec=g}
/* hồ đóng băng: trượt băng ở hồ công viên */
function iceTick(dt){const me=LV.me;if(!me||seasonNow()!=='snow'||!GX.on('ice')||me.fl||me.act)return;const a=(me.x+34)/8.6,b=(me.z-94)/4.3;if(a*a+b*b>1){GX.iceV.x=GX.iceV.z=0;GX.onIce=false;return}
  if(!GX.onIce){GX.onIce=true;onceDay('ice',()=>toast('⛸️ Hồ đóng băng rồi — trượt băng thôi! (thả tay để lướt tiếp)'))}
  if(me.moving){GX.iceV.x=me.vx||0;GX.iceV.z=me.vz||0}else{const p={x:me.x+GX.iceV.x*dt,z:me.z+GX.iceV.z*dt};collide(p,0);me.x=p.x;me.z=p.z;GX.iceV.x*=Math.pow(.35,dt);GX.iceV.z*=Math.pow(.35,dt)}}
/* khăn quàng mùa đông */
function scarfTick(){const on=seasonNow()==='snow'&&GX.on('season');[[W.meObj,LV.me],[W.ptObj,LV.pt]].forEach(([o,c])=>{if(!o)return;const rig=rigOf(o);if(!rig||!rig.body)return;let s=rig.body.userData.scarf;const want=on&&c&&!inHouseXZ(c.x,c.z)&&!c.fl;
  if(want&&!s){s=new THREE.Group();const t=new THREE.Mesh(new THREE.TorusGeometry(.19,.065,8,18),M('#d62839'));t.rotation.x=Math.PI/2;s.add(t);const e=new THREE.Mesh(rbox(.1,.26,.05,.02,1),M('#d62839'));e.position.set(.1,-.12,.19);e.rotation.z=.15;s.add(e);s.position.y=.52;rig.body.add(s);rig.body.userData.scarf=s}
  if(s)s.visible=want})}

/* ---------- thời tiết theo nơi ở thật (tuỳ chọn) ---------- */
async function realWx(force){if(!ls.get('realWx',false))return;const c=ls.get('realWxC',null);if(!force&&c&&Date.now()-c.t<30*60e3){applyRealWx(c);return}
  if(!navigator.geolocation)return;navigator.geolocation.getCurrentPosition(async p=>{try{const u=`https://api.open-meteo.com/v1/forecast?latitude=${p.coords.latitude.toFixed(2)}&longitude=${p.coords.longitude.toFixed(2)}&current=weather_code,temperature_2m`;
    const j=await (await fetch(u)).json(),wc=j.current.weather_code,w=wc>=95?'storm':(wc>=51&&wc<=67)||(wc>=80&&wc<=82)?'rain':(wc>=71&&wc<=77)||wc===85||wc===86?'snow':wc>=2?'cloud':'sun';
    const r={w,temp:Math.round(j.current.temperature_2m),t:Date.now()};ls.set('realWxC',r);applyRealWx(r);if(force)toast(`🌡️ Thời tiết nơi bạn: ${({sun:'☀️ nắng',cloud:'☁️ nhiều mây',rain:'🌧️ mưa',storm:'⛈️ giông',snow:'❄️ tuyết'})[w]} · ${r.temp}°C`)}catch(e){if(force)toast('Chưa lấy được thời tiết — thử lại sau')}},()=>{if(force)toast('Cần cho phép vị trí để lấy thời tiết thật')},{timeout:10000,maximumAge:30*60e3})}
function applyRealWx(r){if(!r)return;W.weather=r.w==='storm'?'rain':r.w==='snow'?'cloud':r.w;GX.realStorm=r.w==='storm';if(r.w==='snow'&&!ls.get('seasonForce','')){ls.set('seasonForce','snow');ls.set('seasonAuto',true);seasonReset()}W.dlT=0}
setInterval(()=>realWx(),10*60e3);setTimeout(()=>realWx(),6000);

/* ---------- hiệu ứng hạt ---------- */
function burst(x,y,z,cols,n=26,sp=3,life=1,size=.22,grav=-4){if(!W.ready||!GX.on('fx'))return;const p=new Float32Array(n*3),c=new Float32Array(n*3),v=[];
  for(let i=0;i<n;i++){p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;const a=Math.random()*Math.PI*2,b=Math.random()*Math.PI,s=sp*(.4+Math.random()*.6);v.push([Math.cos(a)*Math.sin(b)*s,Math.abs(Math.cos(b))*s*1.2,Math.sin(a)*Math.sin(b)*s]);const col=new THREE.Color(cols[i%cols.length]);c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));const o=new THREE.Points(g,ptsMat(gxGlow('rgba(255,255,255,1)','rgba(255,255,255,.4)'),size,true,{vertexColors:true}));o.frustumCulled=false;o.userData.dyn=1;W.scene.add(o);GX.fx.push({o,t:0,life,v,grav,pts:1,dispose:1})}
function fxTick(dt){for(let i=GX.fx.length-1;i>=0;i--){const f=GX.fx[i];f.t+=dt;const k=f.t/f.life;
  if(f.pts){const a=f.o.geometry.attributes.position.array;f.v.forEach((v,j)=>{v[1]+=f.grav*dt;a[j*3]+=v[0]*dt;a[j*3+1]+=v[1]*dt;a[j*3+2]+=v[2]*dt});f.o.geometry.attributes.position.needsUpdate=true;f.o.material.opacity=1-k*k}
  else if(f.v){f.o.position.x+=f.v[0]*dt;f.o.position.y+=f.v[1]*dt;f.o.position.z+=f.v[2]*dt;if(f.o.material)f.o.material.opacity=Math.max(0,1-k)}
  else if(f.blink){f.o.visible=Math.random()>.3}else if(f.grow){const s=1+k*f.grow;f.o.scale.set(s,f.o.scale.y,s);f.o.material.opacity=(1-k)*.8}else if(f.o.material)f.o.material.opacity=Math.max(0,(1-k)*(f.op||1));
  if(f.rise)f.o.position.y+=f.rise*dt;
  if(k>=1){W.scene.remove(f.o);if(f.dispose){f.o.geometry&&f.o.geometry.dispose();f.o.material&&f.o.material.dispose()}else if(f.mat&&f.o.material)f.o.material.dispose();GX.fx.splice(i,1)}}}
function spriteFx(tex,x,y,z,s,life,o={}){if(!W.ready)return null;const m=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,opacity:o.op||1});const sp=new THREE.Sprite(m);sp.scale.set(s,s,s);sp.position.set(x,y,z);sp.userData.dyn=1;W.scene.add(sp);
  GX.fx.push({o:sp,t:0,life,rise:o.rise||0,op:o.op||1,mat:1,v:o.v});return sp}
/* xu → lấp lánh */
(function(){const _a=addCoins;addCoins=function(n){_a(n);if(n>=5&&W.ready&&S.tab==='house'&&LV.me){const me=LV.me;burst(me.x,(me.y||0)+1.4,me.z,['#ffd166','#fff3b0','#ffe08a','#ffffff'],n>=100?44:22,2.6,1,.2,-3)}}})();
/* pháo giấy khi hoàn thành nhiệm vụ, lên cấp */
(function(){const _t=toast;toast=function(m){_t(m);if(/^🎯 Hoàn thành|Lên cấp|lên cấp|🏆/.test(String(m))&&W.ready&&LV.me){const me=LV.me;burst(me.x,(me.y||0)+2.2,me.z,['#ff6b9a','#ffd166','#6bb6ff','#7bd389','#c77dff'],60,3.2,1.8,.26,-2.2)}}})();
/* vòng sáng dịch chuyển */
function tpRing(x,y,z){if(!W.ready||!GX.on('fx'))return;const m=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,3.2,28,1,true),new THREE.MeshBasicMaterial({color:'#9be7ff',transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  m.position.set(x,y+1.6,z);m.userData.dyn=1;W.scene.add(m);GX.fx.push({o:m,t:0,life:.8,grow:1.2,dispose:1});burst(x,y+.4,z,['#9be7ff','#ffffff','#c77dff'],30,2,.9,.2,1.5)}
(function(){if(typeof cityGo!=='function')return;const _g=cityGo;cityGo=function(x,z,label){const me=LV.me;if(me)tpRing(me.x,me.y||0,me.z);_g(x,z,label);setTimeout(()=>tpRing(x,0,z),480)}})();
/* pháo hoa soi sáng cả cảnh */
(function(){const _f=fireworks;fireworks=function(n=5){_f(n);if(!W.ready||!W.hemi)return;for(let k=0;k<n;k++)setTimeout(()=>{const h=W.hemi,c0=h.color.clone(),i0=h.intensity;h.color.setHSL(Math.random(),.8,.7);h.intensity=i0*1.5;setTimeout(()=>{if(!W.party)h.color.copy(c0);h.intensity=i0},220)},k*450+80)}})();
/* vệt chém */
(function(){const _a=attack;attack=function(...a){const sw=CB.swing;const r=_a(...a);try{if(CB.swing>0&&CB.swing!==sw&&GX.on('fx')&&LV.me){const me=LV.me,A=armDef(armsOf(S.me).eq);if(A&&A.t==='m'){
  const m=new THREE.Mesh(new THREE.TorusGeometry(1.1,.06,6,24,Math.PI*.9),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));
  m.position.set(me.x,(me.y||0)+1,me.z);m.rotation.set(Math.PI/2,0,-me.ry-Math.PI*.95);m.userData.dyn=1;W.scene.add(m);GX.fx.push({o:m,t:0,life:.22,dispose:1})}}}catch(e){}return r}})();
/* boss đập nứt đất */
function gxCrack(){if(GX.crack)return GX.crack;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.strokeStyle='rgba(40,20,10,.9)';x.lineWidth=3;
  for(let i=0;i<9;i++){let a=i/9*Math.PI*2+Math.random()*.3,r=6,px=64,py=64;x.beginPath();x.moveTo(px,py);while(r<60){r+=8+Math.random()*6;a+=(Math.random()-.5)*.5;px=64+Math.cos(a)*r;py=64+Math.sin(a)*r;x.lineTo(px,py)}x.stroke()}return GX.crack=new THREE.CanvasTexture(c)}
(function(){const _h=plHurt;plHurt=function(d,src){const r=_h(d,src);try{if(src&&src.K&&src.K.boss&&W.ready&&LV.me&&GX.on('fx')){const me=LV.me,m=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({map:gxCrack(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}));
  m.rotation.x=-Math.PI/2;m.position.set(me.x,(me.y||0)+.04,me.z);m.userData.dyn=1;W.scene.add(m);GX.fx.push({o:m,t:0,life:1.6,dispose:1});if(typeof FUN!=='undefined')FUN.shake=Math.max(FUN.shake,.35);burst(me.x,.3,me.z,['#8d6e63','#5d4037','#ffcc80'],24,3,.8,.25,-9)}}catch(e){}return r}})();

/* bụi sau xe & khi chạy nhanh · tim khi đứng sát · bong bóng · đom đóm */
function dustTick(dt){const me=LV.me;if(!me||!GX.on('fx')||W.inHouse||me.fl)return;const sp=Math.hypot(me.vx||0,me.vz||0),car=me.act==='car';if(!(car&&sp>4)&&!(me.anim==='run'&&sp>4.5))return;GX.dT=(GX.dT||0)+dt;if(GX.dT<(car?.06:.14))return;GX.dT=0;
  const bx=me.x-Math.sin(me.ry||0)*(car?1.6:.3),bz=me.z-Math.cos(me.ry||0)*(car?1.6:.3);const s=spriteFx(gxGlow('rgba(210,190,160,.7)','rgba(200,180,150,.3)'),bx+(Math.random()-.5)*.5,.35,bz+(Math.random()-.5)*.5,car?1.2:.7,.7,{rise:.6,op:.7});if(s)s.material.color.set(seasonNow()==='snow'?'#ffffff':'#d8c6a8')}
function heartTick(dt){const me=LV.me,pt=LV.pt;if(!me||!pt||!GX.on('fx')||!(typeof ptOn==='function'&&ptOn(LV.ptPrev))||(me.fl||0)!==(pt.fl||0))return;if(Math.hypot(me.x-pt.x,me.z-pt.z)>1.3)return;GX.hT=(GX.hT||0)+dt;if(GX.hT<1.1)return;GX.hT=0;
  spriteFx(emojiTex('💗',64),(me.x+pt.x)/2+(Math.random()-.5)*.3,Math.max(me.y||0,pt.y||0)+1.9,(me.z+pt.z)/2,.32,1.6,{rise:.7})}
function ambientBuild(){const mk=(N,cx,cz,rx,rz,y0,y1,tex,size,add)=>{const p=new Float32Array(N*3),seed=[];for(let i=0;i<N;i++){p[i*3]=cx+(Math.random()-.5)*rx*2;p[i*3+1]=y0+Math.random()*(y1-y0);p[i*3+2]=cz+(Math.random()-.5)*rz*2;seed.push(Math.random()*6.28)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.Points(g,ptsMat(tex,size,add));o.frustumCulled=false;o.userData={dyn:1,seed,cx,cz,rx,rz,y0,y1};W.scene.add(o);return o};
  GX.bub=mk(gq()==='low'?12:30,-48,93,3,3,.6,3.2,(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(26,24,4,32,32,30);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(190,230,255,.15)');g.addColorStop(.85,'rgba(255,160,220,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(32,32,30,0,7);x.fill();return new THREE.CanvasTexture(c)})(),.45,false);
  GX.ffly=[[0,13,9,7],[-34,94,14,6],[-22,4,7,6]].map(([x,z,rx,rz])=>mk(gq()==='low'?10:22,x,z,rx,rz,.4,2.4,gxGlow('rgba(255,250,170,1)','rgba(190,255,120,.35)'),.32,true))}
function ambientTick(dt){if(!GX.bub)ambientBuild();const k=dayK(),out=!W.inHouse&&GX.on('fx');
  const B=GX.bub;B.visible=out&&k>.3&&W.weather!=='rain';if(B.visible){const a=B.geometry.attributes.position.array,u=B.userData;for(let i=0;i<u.seed.length;i++){a[i*3+1]+=dt*(.35+(i%5)*.05);a[i*3]+=Math.sin(W.t+u.seed[i])*dt*.4;if(a[i*3+1]>u.y1){a[i*3+1]=u.y0;a[i*3]=u.cx+(Math.random()-.5)*u.rx*2;a[i*3+2]=u.cz+(Math.random()-.5)*u.rz*2}}B.geometry.attributes.position.needsUpdate=true}
  GX.ffly.forEach(F=>{F.visible=out&&k<.15&&seasonNow()!=='snow'&&W.weather!=='rain';if(!F.visible)return;const a=F.geometry.attributes.position.array,u=F.userData;for(let i=0;i<u.seed.length;i++){const s=u.seed[i];a[i*3]+=Math.sin(W.t*.6+s)*dt*.5;a[i*3+1]=u.y0+(Math.sin(W.t*.4+s*2)+1)*.5*(u.y1-u.y0);a[i*3+2]+=Math.cos(W.t*.5+s)*dt*.5}F.geometry.attributes.position.needsUpdate=true;F.material.opacity=.6+Math.sin(W.t*4)*.4})}

/* ---------- cao ốc tắt đèn dần về khuya · đèn sân khấu khi mở tiệc ---------- */
function lateK(){const h=new Date().getHours();return h===23?.75:h===0?.55:h>=1&&h<5?.32:1}
function cityLateTick(){if(typeof FAC==='undefined'||typeof CITY==='undefined'||!CITY.root)return;const L=lateK();if(L>=1)return;Object.values(FAC).forEach(m=>m.emissiveIntensity=CITY.nk*.95*L)}
function discoTick(dt){const on=!!W.party&&GX.on('fx')&&LV.me;if(!on){if(GX.disco){GX.disco.visible=false}return}if(!GX.disco){const g=new THREE.Group();g.userData.dyn=1;['#ff4d8d','#4dd2ff','#ffe14d','#9b5de5'].forEach((c,i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(1.1,4.2,18,1,true),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.geometry.translate(0,-2.1,0);m.userData.i=i;g.add(m)});W.scene.add(g);GX.disco=g}
  const me=LV.me;GX.disco.visible=true;GX.disco.position.set(me.x,(me.y||0)+4.2,me.z);GX.disco.children.forEach(m=>{const i=m.userData.i;m.rotation.set(Math.sin(W.t*1.3+i)*.6,0,Math.cos(W.t*1.1+i*1.7)*.6)})}

/* ---------- viền nét hoạt hình cho nhân vật ---------- */
function outlineTick(){const on=ls.get('gx_outline',false)&&gq()!=='low';if(on&&!GX.olMat)GX.olMat=new THREE.MeshBasicMaterial({color:'#2b1a30',side:THREE.BackSide});[W.meObj,W.ptObj].forEach(o=>{if(!o)return;if(on&&o.userData.olFor!==o.uuid+o.children.length){o.traverse(x=>{if(x.isMesh&&!x.userData.ol&&!x.userData.isOl&&x.geometry&&!x.material.transparent){const h=new THREE.Mesh(x.geometry,GX.olMat);h.scale.setScalar(1.07);h.userData.isOl=1;h.castShadow=false;x.add(h);x.userData.ol=h}});o.userData.olFor=o.uuid+o.children.length}
  o.traverse(x=>{if(x.userData&&x.userData.isOl)x.visible=on})})}

/* ---------- vòng lặp ---------- */
let gxSlow=0;W.ticks.push(dt=>{if(!W.ready||!W.camera)return;try{skyTick();cloudsTick(dt);milkyTick(dt);moonTick();lampsTick();waterTick(dt);ringsTick(dt);pudTick(dt);rainbowTick(dt);foamTick(dt);fxTick(dt);dustTick(dt);heartTick(dt);ambientTick(dt);iceTick(dt);discoTick(dt);cityLateTick();
  gxSlow+=dt;if(gxSlow>1){gxSlow=0;GX.storm=stormDay()||!!GX.realStorm;seasonDecor();scarfTick();outlineTick()}}catch(e){if(!GX.err){GX.err=1;console.warn('gfx45',e)}}});

/* ---------- cài đặt đồ hoạ nâng cao ---------- */
(function(){const _h=prefsHtml,_b=bindPrefs;const T=[['sky','🌅 Vòm trời, mây, Ngân Hà'],['rays','☀️ Tia nắng bình minh, hoàng hôn'],['glow','✨ Quầng đèn đêm, dây đèn, nhà ấm'],['wet','🌧️ Vũng nước, cầu vồng, tia sét'],['season','🍂 Trang trí theo mùa, khăn quàng'],['ice','⛸️ Hồ đóng băng mùa đông'],['fogAM','🌫️ Sương sớm buổi sáng'],['fx','🎇 Hiệu ứng hạt (lấp lánh, bụi, tim, pháo giấy)']];
  prefsHtml=function(){const sf=ls.get('seasonForce','');return `<div class="card flat" style="display:flex;flex-direction:column;gap:8px"><h3 style="font-size:17px">🌤️ Đồ hoạ nâng cao</h3>
    ${T.map(([k,n])=>`<label class="row sm"><input type="checkbox" data-gx="${k}" ${GX.on(k)?'checked':''} style="width:auto"> ${n}</label>`).join('')}
    <label class="row sm"><input type="checkbox" id="gxOl" ${ls.get('gx_outline',false)?'checked':''} style="width:auto"> ✏️ Viền nét hoạt hình cho nhân vật</label>
    <div class="field"><label for="gxSe">Mùa trong game</label><select id="gxSe">${[['','Theo lịch thật'],['petal','🌸 Xuân'],['firefly','🌿 Hạ'],['leaf','🍂 Thu'],['snow','❄️ Đông']].map(([v,n])=>`<option value="${v}" ${sf===v?'selected':''}>${n}</option>`).join('')}</select></div>
    <label class="row sm"><input type="checkbox" id="gxWx" ${ls.get('realWx',false)?'checked':''} style="width:auto"> 🌡️ Thời tiết theo nơi tôi đang ở (cần cho phép vị trí)</label>
    <p class="mu sm" style="margin:0">Trăng hôm nay: ${(()=>{const {age,ill}=moonPhase();return `ngày ${Math.floor(age)+1} âm lịch · sáng ${Math.round(ill*100)}%`})()}</p></div>`+_h()};
  bindPrefs=function(){_b();const b=$('#sheetBody');if(!b)return;b.querySelectorAll('[data-gx]').forEach(x=>x.onchange=e=>{ls.set('gx_'+x.dataset.gx,e.target.checked);if(x.dataset.gx==='season')GX.seasonBuilt=null;W.dlT=0});
    const ol=$('#gxOl');if(ol)ol.onchange=e=>ls.set('gx_outline',e.target.checked);const se=$('#gxSe');if(se)se.onchange=e=>{ls.set('seasonForce',e.target.value);ls.set('seasonAuto',false);seasonReset();toast('Đã đổi mùa trong game')};
    const wx=$('#gxWx');if(wx)wx.onchange=e=>{ls.set('realWx',e.target.checked);if(e.target.checked)realWx(true);else{ls.set('realWxC',null);if(ls.get('seasonAuto',false)){ls.set('seasonForce','');seasonReset()}toast('Đã tắt thời tiết theo nơi ở — về thời tiết trong game')}}}})();

/* 💡 bỏ khỏi bộ câu hỏi các ý tưởng đã làm ở 4.5 */
(function(){if(typeof PROPOSE==='undefined')return;const B=new Set([68,69,201,202,203,204,205,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,224,225,226,227,236,246,247,249,250,251,252,253,254,255,256,257,262,276,277,282,302,313,317,368,372,382,384,385].map(n=>'i'+String(n).padStart(3,'0')));for(let i=PROPOSE.length-1;i>=0;i--)if(B.has(PROPOSE[i][3]))PROPOSE.splice(i,1)})();
