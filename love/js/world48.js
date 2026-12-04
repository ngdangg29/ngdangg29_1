/* ================= 4.8: 🗺️ Mở rộng bản đồ — vùng đất mới =================
   ⛰️ Miền Tây: núi tuyết 44 m có cáp treo & đường trượt tuyết, thác nước 16 m, suối, cầu treo, khu cắm trại lửa trại, đền cổ giải đố
   🌋 Đảo núi lửa nối bằng cầu dây văng, đầm san hô lặn ngắm, kho báu đổi chỗ mỗi ngày · ⛵ thuyền buồm đi giữa các bến
   Khu mới mở theo cấp đôi hoặc góp xu xây (công trường). Mọi khối tĩnh được gộp, khu ở xa tự ẩn (4.7). */
const W48={G:{},built:0,q:[],uw:null,boat:null,ski:null,r:null,fx:[],gem:null,lk:{},t:0,snd:{},pt:{}};
const GATE48={west:{n:'⛰️ Miền Tây — núi tuyết, thác nước, cắm trại, đền cổ',lv:2,p:800},isl:{n:'🌋 Đảo núi lửa & cầu dây văng',lv:3,p:1500},hw:{n:'🛣️ Cao tốc vành đai',lv:4,p:2000}};
function c48(k,d=true){return ls.get('c48_'+k,d)}
function lv48(){try{return houseLevel()}catch(e){return 1}}
function open48(k){const G=GATE48[k];return !G||lv48()>=G.lv||!!(((S.state||{}).build48||{})[k])}
function openBuild48(k){const G=GATE48[k];if(!G)return;if(open48(k)){toast('✅ Khu này đã mở');return}const lv=lv48(),fund=(((S.state||{}).fund48||{})[k])||0;
  openSheet('🏗️ Công trường',`<p style="margin:0"><b>${G.n}</b></p><p class="mu sm" style="margin:0">Mở khi <b>cấp đôi ${G.lv}</b> (hiện cấp ${lv} — trang trí nhà để tăng cấp) hoặc hai bạn cùng góp đủ <b>${G.p.toLocaleString('vi-VN')} 🪙</b>.</p>
    <div class="bar48"><i style="width:${Math.min(100,fund/G.p*100)}%"></i></div><p class="mu sm" style="margin:0">Đã góp ${fund.toLocaleString('vi-VN')} / ${G.p.toLocaleString('vi-VN')} 🪙</p>
    <div class="ixg"><button class="btn" data-f="100">Góp 100 🪙</button><button class="btn" data-f="500">Góp 500 🪙</button><button class="btn ghost" data-f="all">Góp phần còn lại</button></div>`,b=>{
    b.querySelectorAll('[data-f]').forEach(x=>x.onclick=()=>{const left=G.p-fund,n=x.dataset.f==='all'?left:Math.min(left,+x.dataset.f);if(n<=0||!spend(n))return;const tot=fund+n;
      setState({fund48:{[k]:tot}});if(tot>=G.p){setState({build48:{[k]:Date.now()}});closeSheet();gates48();sfx('fanfare');fireworks(4);toast('🎉 Công trình hoàn thành — khu mới đã mở!')}else{closeSheet();toast(`🧱 Đã góp ${n} 🪙 · còn ${G.p-tot} 🪙`);sfx('coin')}})})}

/* ---------- tiện ích dựng hình ---------- */
const PI48=Math.PI;let V48=null,UP48=null;
function grp48(k){const g=new THREE.Group();g.name='g48_'+k;W.scene.add(g);W48.G[k]=g;return g}
function bx48(w,h,d,c,x,y,z,p,ry){const m=mesh(rbox(w,h,d,Math.min(.06,w/4,h/4,d/4),1),c,x,y,z,p);if(ry)m.rotation.y=ry;return m}
function cy48(rt,rb,h,c,x,y,z,p,s=10){return mesh(cyl(rt,rb,h,s),c,x,y,z,p)}
function sign48(t,x,y,z,h,p){const s=textSprite(t,{h:h||.5});s.position.set(x,y,z);(p||W.scene).add(s);return s}
function col48(x,z,r,fl=0){const c={x,z,r,fl};W.circles.push(c);return c}
function box48(x0,x1,z0,z1,fl=0){const c={x:(x0+x1)/2,z:(z0+z1)/2,r:0,fl,box:{x0,x1,z0,z1}};W.circles.push(c);return c}
function sm48(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function hn48(x,z){const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)}
function vn48(x,z){const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),v=fz*fz*(3-2*fz);return hn48(i,j)*(1-u)*(1-v)+hn48(i+1,j)*u*(1-v)+hn48(i,j+1)*(1-u)*v+hn48(i+1,j+1)*u*v}
function inst48(geo,mat,n,p){const m=new THREE.InstancedMesh(geo,typeof mat==='string'?M(mat):mat,n);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;(p||W.scene).add(m);return m}
let MX48=null,Q48=null,SC48=null,E48=null;
function init48(){if(V48)return;V48=new THREE.Vector3();UP48=new THREE.Vector3(0,1,0);MX48=new THREE.Matrix4();Q48=new THREE.Quaternion();SC48=new THREE.Vector3();E48=new THREE.Euler()}
function setI48(m,i,x,y,z,ry=0,s=1,sy,rx=0,rz=0){E48.set(rx,ry,rz,'YXZ');Q48.setFromEuler(E48);V48.set(x,y,z);SC48.set(s,sy==null?s:sy,s);MX48.compose(V48,Q48,SC48);m.setMatrixAt(i,MX48)}
function toonV48(){return new THREE.MeshToonMaterial({vertexColors:true,gradientMap:gradMap()})}
/* lưới địa hình chữ nhật (tô màu theo đỉnh) */
function terrMesh48(x0,x1,z0,z1,step,hf,cf){const nx=Math.round((x1-x0)/step),nz=Math.round((z1-z0)/step),g=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nz);g.rotateX(-PI48/2);g.translate((x0+x1)/2,0,(z0+z1)/2);
  const p=g.attributes.position,C=new Float32Array(p.count*3),c=new THREE.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=hf(x,z);p.setY(i,h);cf(x,z,h,c);C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b}
  g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new THREE.Mesh(g,toonV48());m.receiveShadow=true;m.matrixAutoUpdate=false;return m}
/* lưới địa hình tròn (đảo, đầm) */
function polarMesh48(cx,cz,R,nr,ns,hf,cf){const P=[],C=[],I=[],c=new THREE.Color();P.push(cx,hf(cx,cz),cz);cf(cx,cz,P[1],c);C.push(c.r,c.g,c.b);
  for(let r=1;r<=nr;r++)for(let s=0;s<ns;s++){const a=s/ns*PI48*2,rr=R*r/nr,x=cx+Math.cos(a)*rr,z=cz+Math.sin(a)*rr,h=hf(x,z);P.push(x,h,z);cf(x,z,h,c);C.push(c.r,c.g,c.b)}
  for(let s=0;s<ns;s++)I.push(0,1+(s+1)%ns,1+s);for(let r=1;r<nr;r++)for(let s=0;s<ns;s++){const a=1+(r-1)*ns+s,b=1+(r-1)*ns+(s+1)%ns,d=1+r*ns+s,e=1+r*ns+(s+1)%ns;I.push(a,b,d,b,e,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
  const m=new THREE.Mesh(g,toonV48());m.receiveShadow=true;m.matrixAutoUpdate=false;return m}
/* dải băng (suối, đường) theo đường tâm */
function ribbon48(pts,w,y,mat,uvK=1){const P=[],U=[],I=[];let L=0;for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dz=b[1]-a[1],d=Math.hypot(dx,dz)||1,nx=-dz/d*w/2,nz=dx/d*w/2;
    if(i)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const yy=typeof y==='function'?y(pts[i][0],pts[i][1]):y;P.push(pts[i][0]+nx,yy,pts[i][1]+nz,pts[i][0]-nx,yy,pts[i][1]-nz);U.push(0,L/uvK,1,L/uvK);if(i){const k=i*2;I.push(k-2,k-1,k,k-1,k+1,k)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;return m}
function cols48(hex){return new THREE.Color(hex)}

/* ---------- ranh giới thế giới mới ---------- */
const RG48={main:[-62,62,-62,62],city:[-60,60,62,136],south:[-60,60,136,206],west:[-150,-60,-62,206],br:[57,101,77.3,82.7]};
const ISL48={x:128,z:80,r:30.5},LAG48={x:124,z:42,r:12},VOL48={x:136,z:88};
const inR48=(r,x,z)=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3];
function ok48(x,z){if(inR48(RG48.main,x,z)||inR48(RG48.city,x,z)||inR48(RG48.south,x,z))return true;if(x<-59)return open48('west')&&inR48(RG48.west,x,z);
  if(!open48('isl'))return false;return inR48(RG48.br,x,z)||Math.hypot(x-ISL48.x,z-ISL48.z)<=ISL48.r||Math.hypot(x-LAG48.x,z-LAG48.z)<=LAG48.r}
wBound=function(p){if(ok48(p.x,p.z))return;let bx=p.x,bz=p.z,bd=1e18;const t=(x,z)=>{const d=(x-p.x)**2+(z-p.z)**2;if(d<bd){bd=d;bx=x;bz=z}};
  const R=[RG48.main,RG48.city,RG48.south];if(open48('west'))R.push(RG48.west);if(open48('isl'))R.push(RG48.br);R.forEach(r=>t(clamp(p.x,r[0],r[1]),clamp(p.z,r[2],r[3])));
  if(open48('isl'))[ISL48,LAG48].forEach(c=>{const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz)||1;t(c.x+dx/d*c.r*.998,c.z+dz/d*c.r*.998)});p.x=bx;p.z=bz};

/* ---------- độ cao địa hình ---------- */
const WF48={px:-114.5,pz:76,pr:6.5,cx:-121},CB48={b:{x:-72,z:36},t:{x:-103,z:-1}},CAMP48={x:-92,z:118},TMP48={x:-120,z:160,x0:-133,x1:-107,z0:149,z1:171},SBR48={x:-85};
function sz48(x){return 76+2.2*Math.sin((x+108)/7)}
SBR48.z0=sz48(-85)-5;SBR48.z1=sz48(-85)+5;
function mtn48(x,z){const f=sm48((-62-x)/12);if(!f)return 0;const g=(cx,cz,sx,sz,h)=>h*Math.exp(-((x-cx)**2/(2*sx*sx)+(z-cz)**2/(2*sz*sz)));
  let h=g(-116,-6,17,21,44)+g(-137,25,11,13,24)+g(-102,-42,10,11,16)+g(-142,-44,10,10,20)+g(-140,120,14,22,9)+g(-146,182,10,14,12);
  h+=(vn48(x*.11,z*.11)-.45)*1.4;h*=f;
  /* san phẳng: ga cáp treo, khu trại, đền */
  const fl=(cx,cz,r,y)=>{const d=Math.hypot(x-cx,z-cz);if(d<r+6){const k=sm48((r+6-d)/6);h=h*(1-k)+y*k}};
  fl(CB48.b.x,CB48.b.z,5,.2);fl(CB48.t.x,CB48.t.z,5,32);fl(CAMP48.x,CAMP48.z,13,.15);fl(-120,160,16,.2);return h}
function wat48(x,z){const dp=Math.hypot(x-WF48.px,z-WF48.pz);if(dp<WF48.pr)return -.6-.55*(1-dp/WF48.pr);
  if(x>-110&&x<-65){const d=Math.abs(z-sz48(x));if(d<2.1)return -.12-.36*(1-(d/2.1)**4)}const de=Math.hypot(x+66.5,z-sz48(-66.5));if(de<3.2)return -.1-.45*(1-(de/3.2)**2);return null}
function westY48(x,z){if(Math.abs(x-SBR48.x)<1.05&&z>SBR48.z0&&z<SBR48.z1)return sbY48(z);if(x<-120.5&&z>55&&z<97)return 16;
  if(x>TMP48.x0&&x<TMP48.x1&&z>TMP48.z0&&z<TMP48.z1)return .92;
  let h=mtn48(x,z);const w=wat48(x,z);if(w!=null)return Math.min(w,h);const ds=x>-112&&x<-63?Math.abs(z-sz48(x)):9,dp=Math.hypot(x-WF48.px,z-WF48.pz)-WF48.pr;if(ds<4||dp<3)h=Math.max(h,.08);return h}
function sbY48(z){return .78-.32*Math.sin(PI48*clamp((z-SBR48.z0)/(SBR48.z1-SBR48.z0),0,1))}
function brY48(x){return .22+4.5*Math.sin(PI48*clamp((x-58)/42,0,1))}
function islY48(x,z){const di=Math.hypot(x-ISL48.x,z-ISL48.z);let h;if(di<24)h=.38+(vn48(x*.15,z*.15)-.5)*.5;else h=.38-(di-24)*.38;
  const dv=Math.hypot(x-VOL48.x,z-VOL48.z);if(dv<20){const v=dv<3.6?19.4+dv/3.6*2:21.4*Math.pow(clamp(1-(dv-3.6)/16.4,0,1),1.25);h=Math.max(h,v)}return h}
function lagY48(x,z){const d=Math.hypot(x-LAG48.x,z-LAG48.z);return d<8?-3.4+(vn48(x*.4,z*.4)-.5)*.5:-3.4+(d-8)/4*3.1}
function terr48(x,z){if(x>=57&&inR48(RG48.br,x,z))return brY48(x);if(x>62){const di=Math.hypot(x-ISL48.x,z-ISL48.z),dl=Math.hypot(x-LAG48.x,z-LAG48.z);
    if(dl<LAG48.r+.3)return Math.max(lagY48(x,z),di<34?islY48(x,z):-9);if(di<34)return islY48(x,z);return -2}
  if(x<-60)return westY48(x,z);if(z>136&&typeof southY48==='function')return southY48(x,z);return null}
(function(){const _g=groundY;groundY=function(x,z,fl){if(fl)return _g(x,z,fl);if(x>-60&&x<57&&z<136)return _g(x,z,fl);const t=terr48(x,z);return t==null?_g(x,z,fl):t}})();

/* ---------- biển lớn phía đông + bờ cát ---------- */
function seaTex48(){return canvasPat(128,128,(x,w,h)=>{x.fillStyle='#3a9fd0';x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.strokeStyle=`rgba(255,255,255,${.06+Math.random()*.12})`;x.lineWidth=1+Math.random()*1.5;const y=Math.random()*h,X=Math.random()*w;x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+8,y-3,X+16,y);x.stroke()}},[40,60])}
function buildSea48(){const g=grp48('sea');W48.seaMat=new THREE.MeshPhongMaterial({color:'#ffffff',map:seaTex48(),shininess:110,specular:new THREE.Color('#bfe8ff'),transparent:true,opacity:.86,side:THREE.DoubleSide,depthWrite:false});
  const s=new THREE.Mesh(new THREE.PlaneGeometry(180,300),W48.seaMat);s.rotation.x=-PI48/2;s.position.set(152.6,.025,80);s.renderOrder=2;g.add(s);
  dock48(g,50,26,50,36);dock48(g,58.5,168,66,168);
  const sand=new THREE.Mesh(new THREE.PlaneGeometry(4.6,268),M('#f2dca8'));sand.rotation.x=-PI48/2;sand.position.set(63.6,.008,72);g.add(sand);
  /* bọt sóng dọc bờ */
  const fo=new THREE.Mesh(new THREE.PlaneGeometry(.7,268),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5,depthWrite:false}));fo.rotation.x=-PI48/2;fo.position.set(62.9,.04,72);fo.userData.dyn=1;g.add(fo);W48.foam=fo}

/* ---------- miền Tây: địa hình, rừng, thác, suối, cầu treo, trại, đền ---------- */
function westCol48(x,z,h,c){const e=.8,sx=(mtn48(x+e,z)-mtn48(x-e,z))/(2*e),sz=(mtn48(x,z+e)-mtn48(x,z-e))/(2*e),sl=Math.hypot(sx,sz),n=vn48(x*.3,z*.3);
  c.set(h<-.05?'#b9a27a':'#86cf72');if(h>=-.05){c.lerp(cols48('#5fae4e'),n*.5);if(sl>.55)c.lerp(cols48('#8a8175'),sm48((sl-.55)/.5));if(h>19+n*6)c.lerp(cols48('#f8fbff'),sm48((h-19-n*6)/5))}
  if(x<-120.5&&z>55&&z<97)c.set('#7d756b');if(x>TMP48.x0&&x<TMP48.x1&&z>TMP48.z0&&z<TMP48.z1)c.set('#b5ad9c');
  const pd=path48(x,z);if(pd<1.4&&h<14)c.lerp(cols48('#c9a46b'),.75*(1-pd/1.4))}
const PATH48=[[-60,30],[-70,33],[-80,52],[-85,64],[-85,88],[-90,104],[-92,112],[-100,130],[-106,146],[-107,160]];
function path48(x,z){let b=99;for(let i=1;i<PATH48.length;i++){const [ax,az]=PATH48[i-1],[bx,bz]=PATH48[i],dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1),d=Math.hypot(x-ax-dx*t,z-az-dz*t);if(d<b)b=d}return b}
function waterMat48(op=.78){return new THREE.MeshPhongMaterial({color:'#5cc3ea',transparent:true,opacity:op,shininess:100,specular:new THREE.Color('#ffffff'),depthWrite:false})}
function fallTex48(){const t=canvasPat(64,128,(x,w,h)=>{x.fillStyle='rgba(220,245,255,.55)';x.fillRect(0,0,w,h);for(let i=0;i<46;i++){x.fillStyle=`rgba(255,255,255,${.35+Math.random()*.55})`;const X=Math.random()*w;x.fillRect(X,Math.random()*h,1+Math.random()*2.5,12+Math.random()*40)}});t.repeat.set(1,1.4);return t}
function buildWest48(){const g=grp48('west'),lo=quality()==='low';
  g.add(terrMesh48(-150,-59.5,-62,206,lo?2:1.5,westY48,westCol48));
  /* vách đá + thác nước */
  const rk=['#7d756b','#8d8478','#6f675e'];for(let z=56;z<97;z+=4){const r=hn48(z,3);bx48(30,15+r*3.5,4.6+r,rk[z%3],-135.5,(15+r*3.5)/2,z+2,g,(r-.5)*.15)}
  for(let i=0;i<9;i++){const z=58+i*4.5,r=hn48(i,9);mesh(new THREE.DodecahedronGeometry(1.2+r,0),rk[i%3],-120.3+r*.4,.6+r*.4,z,g).rotation.set(r,r*2,0)}
  box48(-150,-120.6,55,97);
  W48.fallTex=fallTex48();const fm=new THREE.MeshBasicMaterial({map:W48.fallTex,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  const fall=new THREE.Mesh(new THREE.PlaneGeometry(6,16.2),fm);fall.rotation.y=PI48/2;fall.position.set(-120.35,8.1,76);fall.userData.dyn=1;g.add(fall);
  const pool=new THREE.Mesh(new THREE.CircleGeometry(WF48.pr+.4,32),waterMat48());pool.rotation.x=-PI48/2;pool.position.set(WF48.px,-.1,WF48.pz);g.add(pool);
  /* suối uốn lượn + ao cuối suối */
  const sp=[];for(let x=-110;x<=-64.5;x+=1)sp.push([x,sz48(x)]);W48.strTex=canvasPat(64,64,(x,w,h)=>{x.fillStyle='#6cc6ea';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.fillStyle=`rgba(255,255,255,${.12+Math.random()*.2})`;x.fillRect(Math.random()*w,Math.random()*h,2,8+Math.random()*10)}});
  const sm=new THREE.MeshPhongMaterial({map:W48.strTex,transparent:true,opacity:.84,shininess:90,depthWrite:false});const st=ribbon48(sp,4.4,-.1,sm,4);g.add(st);
  const pe=new THREE.Mesh(new THREE.CircleGeometry(3.4,24),waterMat48());pe.rotation.x=-PI48/2;pe.position.set(-66.5,-.1,sz48(-66.5));g.add(pe);
  /* cầu treo */
  const n=12;for(let i=0;i<=n;i++){const z=SBR48.z0+(SBR48.z1-SBR48.z0)*i/n;bx48(2.1,.1,.72,'#a0703f',SBR48.x,sbY48(z)-.05,z,g)}
  [-1,1].forEach(s=>{const pts=[];for(let i=0;i<=16;i++){const z=SBR48.z0+(SBR48.z1-SBR48.z0)*i/16;pts.push(new THREE.Vector3(SBR48.x+s*1.05,sbY48(z)+1.05,z))}
    mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.045,5,false),'#d8c9a8',0,0,0,g);
    [SBR48.z0-.4,SBR48.z1+.4].forEach(z=>cy48(.12,.14,2.2,'#6d4c41',SBR48.x+s*1.15,1.1,z,g));for(let i=1;i<16;i+=2){const z=SBR48.z0+(SBR48.z1-SBR48.z0)*i/16;cy48(.02,.02,1.05,'#d8c9a8',SBR48.x+s*1.05,sbY48(z)+.52,z,g,4)}});
  sign48('🌉 Cầu treo qua suối',SBR48.x-2,2.6,SBR48.z0-1,.42,g);sign48('🏞️ Thác Đôi Ta · 16 m',-112,5.2,68,.55,g);
  /* khu cắm trại */
  const C=CAMP48;[[-5,-4,'#ff8fab'],[4.5,-5,'#4cc9f0']].forEach(([dx,dz,col])=>{const t=mesh(new THREE.ConeGeometry(2.4,2.6,4),col,C.x+dx,1.3,C.z+dz,g);t.rotation.y=PI48/4;t.scale.set(1,1,1.5);mesh(new THREE.PlaneGeometry(1,1.4),new THREE.MeshBasicMaterial({color:'#3d2b1f'}),C.x+dx,.7,C.z+dz+1.75,g);box48(C.x+dx-1.7,C.x+dx+1.7,C.z+dz-2.4,C.z+dz+2.2)});
  for(let i=0;i<8;i++){const a=i/8*PI48*2;mesh(new THREE.DodecahedronGeometry(.28,0),'#8d8478',C.x+Math.cos(a)*.95,.15,C.z+Math.sin(a)*.95,g)}
  [[0,.12,0,.5],[0,.12,0,-.5]].forEach(([a,b,c,r])=>{const l=cy48(.12,.12,1.4,'#6d4c41',C.x,.2,C.z,g,6);l.rotation.set(PI48/2,r,0)});col48(C.x,C.z,1.2);
  W48.logs=[[0,3.2,PI48],[-3,-.4,PI48/2],[3,-.4,-PI48/2]].map(([dx,dz,ry])=>{const x=C.x+dx,z=C.z+dz,l=cy48(.32,.32,2.4,'#7a5236',x,.32,z,g,8);l.rotation.set(0,ry+PI48/2,PI48/2);return {x,z,ry}});
  const gr=new THREE.Group();gr.position.set(C.x+6,0,C.z+3);g.add(gr);bx48(1.6,.12,.8,'#3a3f48',0,.9,0,gr);[-.6,.6].forEach(a=>cy48(.04,.04,.9,'#3a3f48',a,.45,0,gr,5));bx48(1.5,.04,.7,'#e63946',0,.97,0,gr);col48(C.x+6,C.z+3,.8);
  for(let i=0;i<10;i++){const a=i/10*PI48*2,x=C.x+Math.cos(a)*9.5,z=C.z+Math.sin(a)*9.5;if(i%3===0){cy48(.06,.06,2.6,'#6d4c41',x,1.3,z,g,5)}}
  sign48('🏕️ Khu cắm trại Đôi Ta',C.x,3.6,C.z-7.5,.5,g);
  /* đền cổ */
  const T=TMP48;bx48(T.x1-T.x0,.92,T.z1-T.z0,'#b5ad9c',(T.x0+T.x1)/2,.46,(T.z0+T.z1)/2,g);for(let i=0;i<3;i++)bx48(1,.3*(i+1),8,'#a39b89',T.x1+.5+i*.0-i*.33+1,.15*(i+1),160,g);
  for(let x=T.x0+1.5;x<T.x1;x+=5)[T.z0+1.2,T.z1-1.2].forEach(z=>{cy48(.42,.5,4.6,'#c9c1ae',x,3.2,z,g,8);bx48(1.2,.4,1.2,'#a39b89',x,5.6,z,g);col48(x,z,.55)});
  /* điện thờ: tường có cửa đá phía đông */
  const sx0=-131,sx1=-117,sz0=154,sz1=166,sh=5.2,wc='#a89f8b';bx48(sx1-sx0,sh,.6,wc,(sx0+sx1)/2,.9+sh/2,sz0,g);bx48(sx1-sx0,sh,.6,wc,(sx0+sx1)/2,.9+sh/2,sz1,g);bx48(.6,sh,sz1-sz0,wc,sx0,.9+sh/2,160,g);
  bx48(.6,sh,4.6,wc,sx1,.9+sh/2,sz0+2.3,g);bx48(.6,sh,4.6,wc,sx1,.9+sh/2,sz1-2.3,g);bx48(.6,1.6,2.4,wc,sx1,.9+sh-.8,160,g);
  W48.tRoof=new THREE.Group();g.add(W48.tRoof);bx48(15.4,.5,13.4,'#8d6e63',(sx0+sx1)/2,6.35,160,W48.tRoof);const pyr=mesh(new THREE.ConeGeometry(9.6,4.2,4),'#9b7a5d',(sx0+sx1)/2,8.7,160,W48.tRoof);pyr.rotation.y=PI48/4;pyr.scale.set(1,1,.88);
  W48.tRoof.userData.dyn=1;
  [[sx0,sz0,sx1,sz0],[sx0,sz1,sx1,sz1],[sx0,sz0,sx0,sz1],[sx1,sz0,sx1,158.8],[sx1,161.2,sx1,sz1]].forEach(([a,b,c,d])=>W.walls.push({x1:a,z1:b,x2:c,z2:d,fl:0,t48:1}));
  W48.tDoorW={x1:sx1,z1:158.8,x2:sx1,z2:161.2,fl:0,gate:99,t48:1};W.walls.push(W48.tDoorW);
  W48.tDoor=bx48(.5,2.9,2.4,'#6f675e',sx1+.05,.9+1.45,160,g);W48.tDoor.userData.dyn=1;
  const tab=sign48('🛕 Đền Cổ Tình Yêu',T.x1+3.4,4.2,160,.55,g);
  sign48('Vườn Thông Bốn Phương · đường lên Núi Tuyết ⛰️',-64,3.2,30,.42,g);
  /* rừng thông */
  buildForest48(g,lo);
  /* cáp treo */
  buildCable48(g);cabRide48();
  W48.q.push(()=>mergeStatic([g],g))}
function buildForest48(g,lo){const N=lo?110:200,r=seeded(4848),pos=[];let tries=0;while(pos.length<N&&tries<4000){tries++;const x=-148+r()*86,z=-60+r()*264;const h=westY48(x,z);
    if(h>22||h<.05||(x<-120&&z>54&&z<98)||path48(x,z)<3||Math.hypot(x-CAMP48.x,z-CAMP48.z)<15||(x>TMP48.x0-5&&x<TMP48.x1+8&&z>TMP48.z0-5&&z<TMP48.z1+5)||Math.hypot(x-WF48.px,z-WF48.pz)<10||Math.abs(z-sz48(x))<5&&x>-112)continue;
    if(segD48(x,z,CB48.b,CB48.t)<6||Math.hypot(x+66.5,z-sz48(-66.5))<6)continue;if(x>-66&&z>-4&&z<70)continue;pos.push([x,z,h,.8+r()*.6,r()])}
  const tr=inst48(cyl(.18,.26,1.6,6),'#6d4c41',pos.length,g),c1=inst48(new THREE.ConeGeometry(1.5,2.6,7),'#2f7d4a',pos.length,g),c2=inst48(new THREE.ConeGeometry(1.1,2.1,7),'#3c9156',pos.length,g);
  const snowC=new THREE.Color('#f2f7ff'),cA=new THREE.Color('#2f7d4a'),cB=new THREE.Color('#3c9156');
  pos.forEach(([x,z,h,s,q],i)=>{setI48(tr,i,x,h+.8*s,z,q*6,s);setI48(c1,i,x,h+2.1*s,z,q*6,s);setI48(c2,i,x,h+3.4*s,z,q*6,s);const sn=h>13;c1.setColorAt(i,sn?cA.clone().lerp(snowC,.45):cA);c2.setColorAt(i,sn?snowC:cB);if(i%3===0)W.circles.push({x,z,r:.3*s,fl:0})});
  [c1,c2].forEach(m=>m.instanceColor.needsUpdate=true)}
function segD48(x,z,a,b){const dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(x-a.x-dx*t,z-a.z-dz*t)}

/* ---------- cáp treo & đường trượt tuyết ---------- */
function cablePts48(side){const b=CB48.b,t=CB48.t,dx=t.x-b.x,dz=t.z-b.z,L=Math.hypot(dx,dz),px=-dz/L*1.7*side,pz=dx/L*1.7*side;return [new THREE.Vector3(b.x+px,7.6,b.z+pz),new THREE.Vector3(t.x+px,32+7.6,t.z+pz)]}
function buildCable48(g){const b=CB48.b,t=CB48.t;[b,t].forEach((s,i)=>{const y=i?32:.2;bx48(7,.4,6,'#d5d9e0',s.x,y-.15,s.z,g);[[-3,-2.6],[3,-2.6],[-3,2.6],[3,2.6]].forEach(([a,c])=>cy48(.14,.14,7.6,'#9aa0a8',s.x+a,y+3.8,s.z+c,g,6));bx48(7.4,.5,6.4,'#e63946',s.x,y+7.8,s.z,g);
    cy48(.9,.9,.6,'#3a3f48',s.x,y+7.7,s.z,g,16);box48(s.x-3.5,s.x+3.5,s.z-3,s.z-2.6);sign48(i?'🚡 Ga Đỉnh Núi · 32 m':'🚡 Ga Cáp Treo',s.x,y+9.2,s.z,.5,g)});
  const mid={x:(b.x+t.x)/2,z:(b.z+t.z)/2},my=mtn48(mid.x,mid.z);cy48(.5,.7,23.8-my,'#9aa0a8',mid.x,my+(23.8-my)/2,mid.z,g,8);bx48(5,.4,.6,'#9aa0a8',mid.x,23.8,mid.z,g,Math.atan2(t.x-b.x,t.z-b.z)+PI48/2);col48(mid.x,mid.z,.8);
  const lm=new THREE.LineBasicMaterial({color:'#2b2d42'}),lp=[];[-1,1].forEach(s=>{const [a,c]=cablePts48(s);lp.push(a,c)});const lg=new THREE.BufferGeometry().setFromPoints(lp);g.add(new THREE.LineSegments(lg,lm));
  W48.cabins=[];for(let i=0;i<6;i++){const c=cabin48();g.add(c);W48.cabins.push(c)}
  /* cổng trượt tuyết */
  W48.gates=[];const T=CB48.t,B=CB48.b,dx=B.x-T.x,dz=B.z-T.z,L=Math.hypot(dx,dz),px=-dz/L,pz=dx/L;for(let i=0;i<7;i++){const f=.14+i*.11,s=i%2?1:-1,x=T.x+dx*f+px*s*4.5,z=T.z+dz*f+pz*s*4.5,h=mtn48(x,z),fg=new THREE.Group();fg.position.set(x,h,z);g.add(fg);
    [-1.6,1.6].forEach(o=>{cy48(.04,.04,1.6,'#ffffff',px*o,.8,pz*o,fg,5);const fl=mesh(new THREE.PlaneGeometry(.6,.4),new THREE.MeshBasicMaterial({color:s>0?'#e63946':'#1d4ed8',side:THREE.DoubleSide}),px*o,1.35,pz*o,fg);fl.rotation.y=Math.atan2(dx,dz)+PI48/2});fg.userData.dyn=1;W48.gates.push({x,z,g:fg})}
  sign48('🎿 Đường trượt tuyết',T.x+4,36.5,T.z+3,.45,g)}
function cabRide48(){const [a,b]=cablePts48(1),m=a.clone().lerp(b,.5);const S=[[-.36,-.5,.1],[.36,-.5,.1]];
  rideDef48('cab',{n:'Cáp treo lên đỉnh',e:'🚡',pts:[[a.x,a.y,a.z],[m.x,m.y,m.z],[b.x,b.y,b.z]],v:2.4,hang:2.6,upright:true,veh:cabin48,seats:S,cost:10,end:{x:CB48.t.x,z:CB48.t.z+3.6},reward:10});
  rideDef48('cabD',{n:'Cáp treo xuống núi',e:'🚡',pts:[[b.x,b.y,b.z],[m.x,m.y,m.z],[a.x,a.y,a.z]],v:2.4,hang:2.6,upright:true,veh:cabin48,seats:S,end:{x:CB48.b.x,z:CB48.b.z+3.6},reward:5})}
function cabin48(){const c=new THREE.Group();c.userData.dyn=1;bx48(1.9,1.7,1.5,'#ff5f86',0,-.15,0,c);bx48(1.7,.9,1.52,new THREE.MeshPhongMaterial({color:'#bfe3ff',transparent:true,opacity:.6,shininess:90}),0,.15,0,c);bx48(2,.14,1.6,'#f7f3ee',0,.74,0,c);cy48(.035,.035,1.9,'#2b2d42',0,1.7,0,c,5);return c}
function cablePos48(u,out){const up=u<.5,k=up?u*2:(1-u)*2,[a,b]=cablePts48(up?1:-1);out.lerpVectors(a,b,k);out.y-=2.6+Math.sin(k*PI48)*1.2;return up}

/* ---------- đảo núi lửa, đầm san hô, cầu dây văng ---------- */
function islCol48(x,z,h,c){const dv=Math.hypot(x-VOL48.x,z-VOL48.z),n=vn48(x*.25,z*.25);if(h<.1)c.set('#e9d3a0');else if(h<.5)c.set('#f2dca8').lerp(cols48('#7cc96b'),sm48((h-.3)*5)*.8);else c.set('#6fbf5e').lerp(cols48('#4f9a43'),n*.6);
  if(dv<20&&h>1){c.lerp(cols48('#5d4a44'),sm48((h-1)/5));if(h>15)c.lerp(cols48('#3b2f2f'),.6)}if(dv<3.8)c.set('#ff6b1a')}
function lagCol48(x,z,h,c){const n=vn48(x*.5,z*.5);c.set('#e8d5a3').lerp(cols48('#c7b07c'),n*.6);if(n>.68)c.lerp(cols48('#ff8fab'),.35)}
function buildIsland48(){const g=grp48('isl'),lo=quality()==='low';
  g.add(polarMesh48(ISL48.x,ISL48.z,34,lo?26:36,lo?56:80,(x,z)=>islY48(x,z),islCol48));
  g.add(polarMesh48(LAG48.x,LAG48.z,LAG48.r+.5,14,48,lagY48,lagCol48));
  /* miệng núi lửa: dung nham + khói */
  W48.lava=new THREE.MeshBasicMaterial({color:'#ff5a1f'});const lv=new THREE.Mesh(new THREE.CircleGeometry(3.7,24),W48.lava);lv.rotation.x=-PI48/2;lv.position.set(VOL48.x,19.75,VOL48.z);g.add(lv);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex48('#ff7a2a'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));glow.scale.set(14,9,1);glow.position.set(VOL48.x,22,VOL48.z);g.add(glow);W48.vGlow=glow;
  W48.smoke=smoke48(g,VOL48.x,21,VOL48.z,lo?18:32,2.6,'#8d8d8d');
  /* dừa */
  const r=seeded(808),P=[];for(let i=0;i<(lo?22:36);i++){const a=r()*PI48*2,d=10+r()*15,x=ISL48.x+Math.cos(a)*d,z=ISL48.z+Math.sin(a)*d;if(Math.hypot(x-VOL48.x,z-VOL48.z)<17||Math.hypot(x-104,z-68)<6)continue;P.push([x,z,islY48(x,z),.85+r()*.4,r()*6,(r()-.5)*.5])}
  const tr=inst48(cyl(.14,.22,5,7),'#9c6b3f',P.length,g),lf=inst48(new THREE.ConeGeometry(.5,2.6,4),'#3f9a3a',P.length*6,g),co=inst48(sph(.2,8,6),'#6b4a2b',P.length*3,g);
  P.forEach(([x,z,h,s,ry,tl],i)=>{setI48(tr,i,x+Math.sin(ry)*tl,h+2.5*s,z+Math.cos(ry)*tl,ry,s,s,tl*.5);const tx=x+Math.sin(ry)*tl*2.4*s,tz=z+Math.cos(ry)*tl*2.4*s,ty=h+5*s;
    for(let k=0;k<6;k++){const a=k/6*PI48*2+ry;setI48(lf,i*6+k,tx+Math.sin(a)*1.1*s,ty-.25,tz+Math.cos(a)*1.1*s,a,s,s*1.1,PI48/2.6)}for(let k=0;k<3;k++){const a=k/3*PI48*2;setI48(co,i*3+k,tx+Math.sin(a)*.3,ty-.35,tz+Math.cos(a)*.3,0,s)}W.circles.push({x,z,r:.3,fl:0})});
  /* bến thuyền, quầy dừa, biển hiệu */
  dock48(g,102.5,67.5,94,63.2);const bar=new THREE.Group();bar.position.set(112,islY48(112,92),92);g.add(bar);bx48(3.2,1.1,1.4,'#a0703f',0,.55,0,bar);mesh(new THREE.ConeGeometry(2.4,1.3,8),'#e6c27a',0,3,0,bar);[-1.3,1.3].forEach(a=>cy48(.08,.08,2.4,'#7a5236',a,1.2,.5,bar,5));col48(112,92,1.4);
  TRE48.forEach(([x,z])=>{const m=mesh(sph(.7,10,6),'#e2c48a',x,islY48(x,z)-.2,z,g);m.scale.set(1,.45,1)});
  sign48('🍹 Quầy dừa',112,4.2,92,.42,g);sign48('🌋 Đảo Núi Lửa',106,4.6,74,.6,g);
  /* rạn san hô */
  const cr=[],rr=seeded(4242);for(let i=0;i<(lo?50:90);i++){const a=rr()*PI48*2,d=rr()*10,x=LAG48.x+Math.cos(a)*d,z=LAG48.z+Math.sin(a)*d;cr.push([x,z,lagY48(x,z),rr(),rr()])}
  const CC=['#ff6f91','#ff9671','#ffc75f','#c34a90','#845ec2','#00c9a7','#f9f871'];const br=inst48(new THREE.ConeGeometry(.16,1,5),M('#ffffff'),cr.length*3,g),bn=inst48(sph(.45,10,8),M('#ffffff'),cr.length,g);
  cr.forEach(([x,z,y,q,w],i)=>{const c=new THREE.Color(CC[Math.floor(q*CC.length)]);for(let k=0;k<3;k++){setI48(br,i*3+k,x+(k-1)*.22,y+.45,z+(k%2)*.2,w*6,.8+q*.6,1+w,(k-1)*.35,(w-.5)*.4);br.setColorAt(i*3+k,c)}setI48(bn,i,x+.5,y+.18,z-.4,0,.5+w*.7,.35+w*.3);bn.setColorAt(i,new THREE.Color(CC[(Math.floor(w*CC.length)+3)%CC.length]))});
  [br,bn].forEach(m=>m.instanceColor.needsUpdate=true);
  const kelp=inst48(new THREE.ConeGeometry(.08,2.2,4),'#2e8b57',lo?20:40,g);for(let i=0;i<kelp.count;i++){const a=rr()*PI48*2,d=2+rr()*9,x=LAG48.x+Math.cos(a)*d,z=LAG48.z+Math.sin(a)*d;setI48(kelp,i,x,lagY48(x,z)+1.1,z,0,1,1+rr()*.6,(rr()-.5)*.2)}
  const ch=new THREE.Group();ch.position.set(LAG48.x-3,lagY48(LAG48.x-3,LAG48.z+2)+.35,LAG48.z+2);ch.rotation.set(.2,.6,.15);g.add(ch);bx48(1.2,.7,.8,'#6d4c41',0,0,0,ch);bx48(1.22,.12,.82,'#ffd166',0,.2,0,ch);
  W48.fish=[];const fm=inst48(new THREE.SphereGeometry(.16,8,6).scale(.7,.6,1.6),M('#ffffff'),lo?14:24,g);fm.castShadow=false;for(let i=0;i<fm.count;i++){fm.setColorAt(i,new THREE.Color(['#ffb703','#4cc9f0','#ff5f86','#f8f9fa','#06d6a0'][i%5]));W48.fish.push({s:i%3,a:rr()*PI48*2,r:2+rr()*5,y:.8+rr()*1.6,sp:.4+rr()*.5})}fm.instanceColor.needsUpdate=true;W48.fishM=fm;
  /* cầu dây văng */
  buildBridge48(g);
  W48.q.push(()=>mergeStatic([g],g))}
function glowTex48(col){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function dotTex48(){if(W48.dot)return W48.dot;const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);return W48.dot=new THREE.CanvasTexture(c)}
/* hệ hạt khói/hơi nước nhẹ (Points) */
function smoke48(g,x,y,z,n,spread,col,rise=1.6,size=2.4){const geo=new THREE.BufferGeometry(),P=new Float32Array(n*3),D=[];for(let i=0;i<n;i++){D.push({t:Math.random()*4});P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z}geo.setAttribute('position',new THREE.BufferAttribute(P,3));
  const m=new THREE.PointsMaterial({color:col,size,map:dotTex48(),transparent:true,opacity:.5,depthWrite:false,sizeAttenuation:true});const pts=new THREE.Points(geo,m);pts.frustumCulled=false;pts.userData.dyn=1;g.add(pts);
  const S={pts,D,x,y,z,spread,rise,on:true};W48.fx.push(S);return S}
function stepSmoke48(S,dt){if(!S.on||!S.pts.visible)return;const a=S.pts.geometry.attributes.position.array,life=4;S.D.forEach((d,i)=>{d.t+=dt;if(d.t>life){d.t=0;a[i*3]=S.x+(Math.random()-.5)*S.spread*.4;a[i*3+1]=S.y;a[i*3+2]=S.z+(Math.random()-.5)*S.spread*.4}
  else{a[i*3]+=(Math.sin(i+W.t*.7)*.25+.35)*dt*S.spread*.3;a[i*3+1]+=S.rise*dt;a[i*3+2]+=Math.cos(i*1.7+W.t*.5)*.2*dt*S.spread*.3}});S.pts.geometry.attributes.position.needsUpdate=true}
function dock48(g,x0,z0,x1,z1){const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),ry=Math.atan2(dx,dz);const n=Math.ceil(L/.8);for(let i=0;i<=n;i++){const f=i/n;bx48(2.4,.12,.7,'#a0703f',x0+dx*f,.42,z0+dz*f,g,ry)}
  for(let i=0;i<=n;i+=3){const f=i/n;[-1,1].forEach(s=>cy48(.1,.12,1.6,'#6d4c41',x0+dx*f+Math.cos(ry)*1.15*s,-.2,z0+dz*f-Math.sin(ry)*1.15*s,g,6))}}
function buildBridge48(g){const n=28;for(let i=0;i<n;i++){const x0=58+i*42/n,x1=x0+42/n,xm=(x0+x1)/2,y0=brY48(x0),y1=brY48(x1),d=bx48(42/n+.06,.5,6.8,'#4b4f58',xm,(y0+y1)/2-.27,80,g);d.rotation.z=Math.atan2(y1-y0,x1-x0);
    [-1,1].forEach(s=>{const r=bx48(42/n+.06,.12,.12,'#e9ecef',xm,(y0+y1)/2+.85,80+s*3.25,g);r.rotation.z=d.rotation.z;const k=bx48(42/n+.04,.32,.25,'#c0c6cf',xm,(y0+y1)/2+.12,80+s*3.3,g);k.rotation.z=d.rotation.z;if(i%2===0)cy48(.04,.04,.8,'#c0c6cf',xm,(y0+y1)/2+.45,80+s*3.25,g,5)});
    const ln=bx48(42/n*.5,.02,.14,'#ffd166',xm,(y0+y1)/2+.005,80,g);ln.rotation.z=d.rotation.z}
  const PY=[72,86];PY.forEach(px=>{const y=brY48(px);[-1,1].forEach(s=>{const lg=bx48(1,28,1,'#eef0f3',px,12.5,80+s*2.6,g);lg.rotation.x=s*.085});bx48(1.2,1,6.2,'#eef0f3',px,y-.2,80,g);bx48(1.1,.8,4.6,'#eef0f3',px,18,80,g);
    mesh(cyl(1.4,1.8,3,10),'#c0c6cf',px,-1,77,g);mesh(cyl(1.4,1.8,3,10),'#c0c6cf',px,-1,83,g)});
  const lp=[];PY.forEach(px=>{for(let k=1;k<=5;k++)[-1,1].forEach(dir=>[-1,1].forEach(s=>{const x=px+dir*k*2.8;if(x<58.5||x>99.5)return;lp.push(new THREE.Vector3(px,26.2-k*1.4,80+s*.6),new THREE.Vector3(x,brY48(x)+.9,80+s*3.2))}))});
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lp),new THREE.LineBasicMaterial({color:'#f1faee'})));
  for(let x=61;x<100;x+=8)[-1,1].forEach(s=>{const y=brY48(x);cy48(.06,.08,4.2,'#3a3f48',x,y+2.1,80+s*3.45,g,6);bx48(.9,.1,.3,typeof CITY!=='undefined'&&CITY.lampMat?CITY.lampMat:'#ffffff',x,y+4.15,80+s*3.1,g)});
  sign48('🌉 Cầu Dây Văng Đôi Ta',60,6,80,.6,g);
  W48.brFence=new THREE.Group();W48.brFence.userData.dyn=1;g.add(W48.brFence);for(let i=0;i<4;i++)bx48(.5,1.1,1.5,i%2?'#ffb703':'#2b2d42',60.6,.55,77.9+i*1.5,W48.brFence);sign48('🏗️ Cầu đang xây',60.6,2.4,80,.5,W48.brFence)}

/* ---------- cổng công trường khi khu chưa mở ---------- */
function fence48(g,x,z0,z1){for(let z=z0;z<z1;z+=6){bx48(.18,1.4,.18,'#2b2d42',x,.7,z,g);const b=bx48(.12,.32,6,(Math.round(z/6)%2)?'#ffb703':'#2b2d42',x,1.05,z+3,g);b.castShadow=false}}
function buildGates48(){const g=grp48('gates');g.userData.dyn=1;const w=new THREE.Group();g.add(w);fence48(w,-62.6,-60,62);fence48(w,-60.6,62,204);
  const cr=new THREE.Group();cr.position.set(-70,0,26);w.add(cr);bx48(.8,16,.8,'#ffb703',0,8,0,cr);bx48(14,.6,.6,'#ffb703',4,15.8,0,cr);bx48(1.6,1.2,1.6,'#3a3f48',-2.6,15.8,0,cr);cy48(.03,.03,6,'#2b2d42',9,12.8,0,cr,4);
  sign48('🏗️ Miền Tây đang xây',-62.6,3,30,.55,w);W48.wFence=w;gates48()}
function gates48(){const ow=open48('west'),oi=open48('isl');if(W48.wFence)W48.wFence.visible=!ow;if(W48.brFence)W48.brFence.visible=!oi;W48.lk={west:ow,isl:oi,hw:open48('hw')}}

/* ---------- khung chuyến đi: cáp treo, tàu lượn (theo thời gian, hai người ngồi chung) ---------- */
const RIDE48={};
function rideDef48(k,d){d.k=k;d.curve=new THREE.CatmullRomCurve3(d.pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])),!!d.closed,'centripetal');d.len=d.curve.getLength();
  if(d.phys){const T=[0],dt=1/30;let s=0,v=d.liftV||3,t=0,E=0;while(s<d.len&&t<300){const u=s/d.len,y=d.curve.getPointAt(Math.min(1,u)).y;
      if(u<(d.lift||0)){v=d.liftV||3;E=v*v/2+9.8*y}else{E-=.0022*v*v*dt*9.8;v=Math.sqrt(Math.max((d.vmin||3)**2,2*(E-9.8*y)));if(u>.93)v=Math.min(v,2.5+(1-u)*60)}
      s+=v*dt;t+=dt;T.push(s)}d.tab=T;d.dur=t}else d.dur=d.len/d.v;RIDE48[k]=d;return d}
function rideS48(d,t){if(!d.tab)return Math.min(d.len,t*d.v);const i=t*30,a=Math.floor(i);if(a>=d.tab.length-1)return d.len;return d.tab[a]+(d.tab[a+1]-d.tab[a])*(i-a)}
function ridePose48(d,t,veh){const s=rideS48(d,t),u=clamp(s/d.len,0,1),p=d.curve.getPointAt(u),tg=d.curve.getTangentAt(u);if(veh){veh.position.copy(p);if(d.hang)veh.position.y-=d.hang;
    if(d.upright){veh.rotation.set(0,Math.atan2(tg.x,tg.z),0)}else{MX48.lookAt(tg,V48.set(0,0,0),UP48);veh.quaternion.setFromRotationMatrix(MX48)}veh.updateMatrixWorld(true)}return {u,p,tg,s}}
function rideStart48(k,seat=0,t0){const d=RIDE48[k],me=LV.me;if(!d||!me)return;if(me.act)standUp();if(d.cost&&!t0&&!spend(d.cost))return;const veh=d.veh();W.scene.add(veh);
  W48.r={k,t0:t0||Date.now(),seat,veh};me.act='ride48';me.fl=0;W.target=null;if(W.meObj)W.meObj.rotation.order='YXZ';sfx('open');haptic(15);d.onStart&&d.onStart();livePublish3D(true);if(typeof tutHit47==='function')try{tutHit47('ride')}catch(e){}}
function rideEnd48(done){const R=W48.r,me=LV.me;if(!R)return;const d=RIDE48[R.k];W.scene.remove(R.veh);W48.r=null;if(me){me.act='';me.seatY=null;const e=d.end||{x:me.x,z:me.z};me.x=e.x+(R.seat?.8:0);me.z=e.z;me.fl=0;me.y=groundY(me.x,me.z,0);if(W.meObj){W.meObj.rotation.x=0;W.meObj.rotation.z=0}livePublish3D(true)}
  if(done){d.onEnd&&d.onEnd();onceDay('ride_'+R.k,()=>{addCoins(d.reward||10);toast(`${d.e||'🎢'} ${d.n} — lần đầu hôm nay +${d.reward||10}🪙`)})}}
function rideStep48(dt){const R=W48.r,me=LV.me,o=W.meObj;if(!R){me.act='';return}const d=RIDE48[R.k],t=(Date.now()-R.t0)/1000;const P=ridePose48(d,t,R.veh);
  const st=(d.seats||[[-.32,.5,0],[.32,.5,0]])[R.seat]||[0,.5,0];V48.set(st[0],st[1],st[2]);R.veh.localToWorld(V48);me.x=V48.x;me.z=V48.z;me.y=V48.y-.45;me.seatY=me.y;me.ry=Math.atan2(P.tg.x,P.tg.z);me.vx=me.vz=0;me.moving=false;
  o.position.set(me.x,me.y,me.z);o.rotation.set(d.upright?0:-Math.asin(clamp(P.tg.y,-1,1))*.9,me.ry,0);animChar(o,'ride48',W.t);W.px=me.x;W.pz=me.z;
  if(d.tick)d.tick(P,t);if(t>=d.dur+.3)rideEnd48(true);livePublish3D(false);p2pPos()}
function rideJoinLabel48(k){const pt=LV.pt;if(!pt||!LV.ptPrev||pt.act!=='ride48'||!pt.r48||pt.r48.k!==k)return null;return Date.now()-pt.r48.t0<7000?pt.r48:null}
/* xe của người ấy khi họ đang đi (nếu mình không ngồi chung) */
function ridePtVis48(){const pt=LV.pt,R=pt&&LV.ptPrev&&pt.act==='ride48'&&pt.r48,mine=W48.r;let v=W48.pt.rv;
  if(!R||!RIDE48[R.k]||(mine&&mine.k===R.k&&Math.abs(mine.t0-R.t0)<1500)){if(v){W.scene.remove(v.o);W48.pt.rv=null}return}
  if(!v||v.k!==R.k){if(v)W.scene.remove(v.o);v=W48.pt.rv={k:R.k,o:RIDE48[R.k].veh()};W.scene.add(v.o)}ridePose48(RIDE48[R.k],(Date.now()-R.t0)/1000,v.o)}

/* ---------- ⛵ thuyền buồm ---------- */
const DOCK48={beach:{n:'🏖️ Bến Bãi Biển',e:[50,37.2],l:[50,24.6],a:[50,26],b:[50,36]},isl:{n:'🌋 Bến Đảo',e:[93.6,62.8],l:[104.5,68.6],a:[102.5,67.5],b:[94,63.2]},south:{n:'🎡 Bến Phía Nam',e:[67,168],l:[57.5,168],a:[58.5,168],b:[66,168]}};
function sea48(x,z){if(z<-66||z>226||x>236)return false;if(!(x>62.4||(x>33.5&&x<63&&z>28.6&&z<47.4)))return false;if(Math.hypot(x-ISL48.x,z-ISL48.z)<ISL48.r-1.2)return false;
  if(z>76.2&&z<83.8&&x>57&&x<101&&brY48(x)<4.6)return false;if(W48.hwPil&&x>63&&x<69){for(const p of W48.hwPil)if(Math.abs(p[0]-x)<1.3&&Math.abs(p[1]-z)<1.3)return false}return true}
function boatObj48(){const b=new THREE.Group();b.userData.dyn=1;const h=mesh(sph(1,14,10),'#f7f3ee',0,.1,0,b);h.scale.set(.95,.42,2.3);bx48(1.6,.1,3.2,'#c08552',0,.45,0,b);mesh(sph(1,14,10),'#1d4ed8',0,.02,0,b).scale.set(.97,.2,2.32);
  cy48(.07,.08,5.2,'#8d6e63',0,3,.25,b,6);const bm=cy48(.05,.05,2.3,'#8d6e63',0,1.25,-.85,b,5);bm.rotation.x=PI48/2;
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute([0,5.4,.27,0,1.3,.27,0,1.3,-1.95],3));sg.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,0,0,1,0],2));sg.computeVertexNormals();
  const sail=new THREE.Mesh(sg,new THREE.MeshToonMaterial({color:'#fff6ec',side:THREE.DoubleSide,gradientMap:gradMap()}));b.add(sail);b.userData.sail=sail;const fl=mesh(new THREE.PlaneGeometry(.6,.35),new THREE.MeshBasicMaterial({color:'#ff5f86',side:THREE.DoubleSide}),0,5.5,-.05,b);fl.rotation.y=PI48/2;b.userData.flag=fl;return b}
function boatStart48(dk){const D=DOCK48[dk],me=LV.me;if(!D||!me)return;if(me.act)standUp();const o=boatObj48();W.scene.add(o);const ry=Math.atan2(D.b[0]-D.a[0],D.b[1]-D.a[1]);W48.boat={x:D.e[0],z:D.e[1],ry,v:0,o,y:0};me.act='boat48';me.fl=0;W.target=null;sfx('splash');toast('⛵ Ra khơi! Kéo cần điều khiển để lái · bấm ⬆️ khi gần bến để cập bờ');livePublish3D(true)}
function nearDock48(x,z,r=7){let b=null,bd=r;Object.entries(DOCK48).forEach(([k,D])=>{if(k==='isl'&&!open48('isl'))return;const d=Math.hypot(x-D.e[0],z-D.e[1]);if(d<bd){bd=d;b=k}});return b}
function boatEnd48(){const B=W48.boat,me=LV.me;if(!B)return;const dk=nearDock48(B.x,B.z);if(!dk){toast('⚓ Lái tới bến (🏖️ Bãi biển · 🌋 Đảo · 🎡 Phía Nam) để cập bờ');return false}
  const D=DOCK48[dk];W.scene.remove(B.o);W48.boat=null;me.act='';me.seatY=null;me.x=D.l[0];me.z=D.l[1];me.y=groundY(me.x,me.z,0);me.fl=0;livePublish3D(true);toast(`⚓ Đã cập ${D.n}`);sfx('splash');onceDay('sail48',()=>{addCoins(15);toast('⛵ Chuyến hải trình đầu tiên hôm nay +15🪙')});return true}
function boatPose48(o,x,z,ry,v){const y=.06+Math.sin(W.t*1.6+x*.1)*.07;o.position.set(x,y,z);o.rotation.set(Math.sin(W.t*1.3)*.035,ry,Math.sin(W.t*1.1)*.05-clamp(v,0,11)*.006,'YXZ');const s=o.userData.sail;if(s)s.scale.x=1+Math.sin(W.t*2.3)*.12+Math.min(.5,v*.05);if(o.userData.flag)o.userData.flag.rotation.x=Math.sin(W.t*9)*.25;return y}
function boatStep48(dt){const me=LV.me,o=W.meObj,B=W48.boat;if(!B){me.act='';return}let mx=W.joy.x,mz=W.joy.y;const K=W.keys;if(K.KeyW||K.ArrowUp)mz=-1;if(K.KeyS||K.ArrowDown)mz=1;if(K.KeyA||K.ArrowLeft)mx=-1;if(K.KeyD||K.ArrowRight)mx=1;
  const mag=Math.min(1,Math.hypot(mx,mz));let tv=0;if(mag>.1){const a=Math.atan2(mx,mz)+W.yaw;let d=a-B.ry;while(d>PI48)d-=PI48*2;while(d<-PI48)d+=PI48*2;B.ry+=clamp(d,-1,1)*dt*(1.1+Math.min(1,Math.abs(B.v)/5));tv=(W.run||K.ShiftLeft?11:7.5)*mag*Math.max(.15,Math.cos(d))}
  B.v+=(tv-B.v)*Math.min(1,dt*(tv>B.v?.7:1.1));const nx=B.x+Math.sin(B.ry)*B.v*dt,nz=B.z+Math.cos(B.ry)*B.v*dt;if(sea48(nx,nz)){B.x=nx;B.z=nz}else{if(Math.abs(B.v)>2){haptic(25);sfx('splash')}B.v*=-.25}
  const y=boatPose48(B.o,B.x,B.z,B.ry,B.v);me.x=B.x-Math.sin(B.ry)*.7;me.z=B.z-Math.cos(B.ry)*.7;me.y=y+.42;me.seatY=me.y;me.ry=B.ry;me.fl=0;me.vx=Math.sin(B.ry)*B.v;me.vz=Math.cos(B.ry)*B.v;me.moving=Math.abs(B.v)>.4;
  o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'boat48',W.t);W.px=me.x;W.pz=me.z;if(Math.abs(B.v)>3&&Math.random()<dt*4)try{puff(B.x-Math.sin(B.ry)*2.4,.2,B.z-Math.cos(B.ry)*2.4,'💦',1,.35)}catch(e){}
  livePublish3D(false);p2pPos()}
function boatPStep48(dt){const me=LV.me,o=W.meObj,pt=LV.pt;if(!pt||pt.act!=='boat48'){me.act='';me.seatY=null;const dk=nearDock48(me.x,me.z,14);if(dk){const D=DOCK48[dk];me.x=D.l[0]+.9;me.z=D.l[1]}else if(pt){me.x=pt.x+.8;me.z=pt.z}me.y=groundY(me.x,me.z,0);toast('⚓ Đã xuống thuyền');livePublish3D(true);return}
  me.x=pt.x+Math.sin(pt.ry)*.8;me.z=pt.z+Math.cos(pt.ry)*.8;me.y=(pt.sy!=null?pt.sy:.5);me.seatY=me.y;me.ry=pt.ry;me.fl=0;me.moving=false;o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'boat48',W.t);W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos()}
function boatPtVis48(){const pt=LV.pt,on=pt&&LV.ptPrev&&pt.act==='boat48';if(!on){if(W48.pt.boat){W.scene.remove(W48.pt.boat);W48.pt.boat=null}return}if(!W48.pt.boat){W48.pt.boat=boatObj48();W.scene.add(W48.pt.boat)}
  const x=pt.x+Math.sin(pt.ry)*.7,z=pt.z+Math.cos(pt.ry)*.7;boatPose48(W48.pt.boat,x,z,pt.ry,Math.hypot(pt.vx||0,pt.vz||0))}

/* ---------- 🎿 trượt tuyết ---------- */
function skiStart48(){const me=LV.me;if(!me)return;if(me.act)standUp();const T=CB48.t;me.x=T.x+3;me.z=T.z+4;me.y=groundY(me.x,me.z,0);W48.ski={vx:0,vz:0,t:0,g:new Set(),sk:skis48()};W.meObj.add(W48.ski.sk);me.act='ski48';W.target=null;
  const dx=CB48.b.x-T.x,dz=CB48.b.z-T.z;me.ry=Math.atan2(dx,dz);W.yaw=me.ry+PI48;sfx('jump');toast('🎿 Xuất phát! Nghiêng trái/phải để lượn qua cờ, kéo lùi để phanh');livePublish3D(true)}
function skis48(){const g=new THREE.Group();[-.13,.13].forEach(x=>{const s=bx48(.09,.04,1.5,'#ff5f86',x,.03,.15,g);s.castShadow=false});return g}
function skiEnd48(fin){const SK=W48.ski,me=LV.me;if(!SK)return;W.meObj.remove(SK.sk);W48.ski=null;me.act='';me.seatY=null;if(W.meObj)W.meObj.rotation.x=0;livePublish3D(true);
  if(fin){const n=SK.g.size,t=SK.t.toFixed(1),best=(((S.state||{}).ski48||{})[S.me])||null;let msg=`🎿 Về đích ${t}s · qua ${n}/${W48.gates.length} cờ`;
    const sc=Math.round(n*100-SK.t*4);if(best==null||sc>best){setState({ski48:{[S.me]:sc}});msg+=' · 🏆 kỷ lục mới'}const c=10+n*4;addCoins(c);toast(msg+` · +${c}🪙`);sfx('fanfare')}}
function skiStep48(dt){const me=LV.me,o=W.meObj,SK=W48.ski;if(!SK){me.act='';return}SK.t+=dt;let mx=W.joy.x,mz=W.joy.y;const K=W.keys;if(K.KeyW||K.ArrowUp)mz=-1;if(K.KeyS||K.ArrowDown)mz=1;if(K.KeyA||K.ArrowLeft)mx=-1;if(K.KeyD||K.ArrowRight)mx=1;
  const e=.7,gx=(westY48(me.x+e,me.z)-westY48(me.x-e,me.z))/(2*e),gz=(westY48(me.x,me.z+e)-westY48(me.x,me.z-e))/(2*e);SK.vx+=-gx*9.8*.62*dt;SK.vz+=-gz*9.8*.62*dt;
  let sp=Math.hypot(SK.vx,SK.vz);if(sp>.2){const nh=Math.atan2(SK.vx,SK.vz)-mx*1.7*dt;SK.vx=Math.sin(nh)*sp;SK.vz=Math.cos(nh)*sp}
  const drag=.12+(mz>.3?1.6*mz:0)+(Math.abs(mx)>.3?.18:0);SK.vx-=SK.vx*drag*dt;SK.vz-=SK.vz*drag*dt;sp=Math.hypot(SK.vx,SK.vz);if(sp>17){SK.vx*=17/sp;SK.vz*=17/sp;sp=17}
  const p={x:me.x+SK.vx*dt,z:me.z+SK.vz*dt};if(!ok48(p.x,p.z)||westY48(p.x,p.z)<-.05){SK.vx*=-.3;SK.vz*=-.3}else{me.x=p.x;me.z=p.z}
  me.y=groundY(me.x,me.z,0);me.seatY=me.y;if(sp>.3){const tr=Math.atan2(SK.vx,SK.vz);let d=tr-me.ry;while(d>PI48)d-=PI48*2;while(d<-PI48)d+=PI48*2;me.ry+=d*Math.min(1,dt*8)}me.vx=SK.vx;me.vz=SK.vz;me.moving=sp>.4;
  W48.gates.forEach((G,i)=>{if(!SK.g.has(i)&&Math.hypot(me.x-G.x,me.z-G.z)<2.4){SK.g.add(i);tone(880+i*60,.08,'sine',.04);haptic(8)}});
  if(sp>4&&Math.random()<dt*8)try{puff(me.x,.3+me.y,me.z,'❄️',1,.3)}catch(e){}
  W.yaw+=(((me.ry+PI48)-W.yaw+PI48*3)%(PI48*2)-PI48)*Math.min(1,dt*1.2);
  o.position.set(me.x,me.y,me.z);o.rotation.y=me.ry;animChar(o,'ski48',W.t);W.px=me.x;W.pz=me.z;livePublish3D(false);p2pPos();
  if(Math.hypot(me.x-CB48.b.x,me.z-CB48.b.z)<9||me.y<.6&&SK.t>4)skiEnd48(true);else if(SK.t>120)skiEnd48(false)}

/* ---------- 🌊 dưới nước (đầm san hô) ---------- */
function uwTick48(){const me=LV.me;if(!me||!W.scene.fog)return;const inL=(me.fl||0)===0&&me.x>100&&Math.hypot(me.x-LAG48.x,me.z-LAG48.z)<LAG48.r&&me.y<-1.15&&c48('uw');
  if(inL&&!W48.uw){W48.uw={fc:W.scene.fog.color.clone(),fn:W.scene.fog.near,ff:W.scene.fog.far,d:W.dist,p:W.pitch};const o=document.createElement('div');o.className='uw48';(W.wrap||document.body).appendChild(o);sfx('splash');
    onceDay('dive48',()=>{addCoins(10);toast('🤿 Lặn ngắm san hô lần đầu hôm nay +10🪙')})}
  else if(!inL&&W48.uw){const U=W48.uw;W48.uw=null;W.scene.fog.color.copy(U.fc);W.scene.background=U.fc.clone();W.scene.fog.near=U.fn;W.scene.fog.far=U.ff;W.dist=U.d;W.pitch=U.p;document.querySelectorAll('.uw48').forEach(x=>x.remove());try{dayLight()}catch(e){}}
  if(W48.uw){const c=new THREE.Color('#1c78a8');W.scene.fog.color.copy(c);W.scene.background=c;W.scene.fog.near=1.5;W.scene.fog.far=28;if(W.dist>5.2)W.dist+=(5.2-W.dist)*.2;if(W.pitch>.2)W.pitch+=(.2-W.pitch)*.2}}
(function(){const _d=dayLight;dayLight=function(){_d.apply(this,arguments);if(W48.uw){const c=new THREE.Color('#1c78a8');W.scene.fog.color.copy(c);W.scene.background=c}}})();

/* ---------- kho báu trên đảo ---------- */
const TRE48=[[115,92],[141,64],[118,68],[148,96],[112,82],[130,106]];
function treIdx48(){const k=todayKey();let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))%9973;return h%TRE48.length}
function treDig48(i){const me=LV.me,k='tre48_'+todayKey()+'_'+i;if(ls.get(k,false)){toast('🕳️ Chỗ này đào rồi');return}ls.set(k,true);me.emoAnim='carry';me.emoUntil=W.t+1.4;sfx('step');try{puff(TRE48[i][0],.4,TRE48[i][1],'🟫',5,.4)}catch(e){}
  setTimeout(()=>{if(i===treIdx48()&&onceDay('tre48',()=>{})){addCoins(150);setState({gems:(S.state.gems||0)+2},{silent:true});renderTop();sfx('fanfare');fireworks(2);toast('🏴‍☠️ Kho báu! +150🪙 +2💎');bubble3D(me,'💰 Tìm thấy rồi!',3000)}
    else{addCoins(2);toast(i===treIdx48()?'🪙 Kho báu hôm nay đã được nhận':'🐚 Chỉ có vỏ sò… +2🪙');bubble3D(me,'🐚',1800)}},1300)}
function openTreMap48(){const i=treIdx48(),[tx,tz]=TRE48[i],r=seeded(i*97+7),jx=tx+(r()-.5)*10,jz=tz+(r()-.5)*10;
  openSheet('🗺️ Bản đồ kho báu',`<canvas id="tm48" width="300" height="300" style="width:100%;max-width:300px;align-self:center;border-radius:14px;background:#f3e2b3"></canvas><p class="mu sm" style="margin:0">Kho báu đổi chỗ mỗi ngày. Dấu ✖ chỉ là ước chừng — tìm gò cát có ⛏️ gần đó mà đào. Mỗi chỗ đào một lần/ngày.</p>`,b=>{
    const c=b.querySelector('#tm48'),x=c.getContext('2d'),P=(X,Z)=>[150+(X-ISL48.x)*4.2,150+(Z-ISL48.z)*4.2];x.fillStyle='#d9c48f';x.beginPath();x.arc(150,150,ISL48.r*4.2,0,7);x.fill();x.strokeStyle='#8d6e63';x.lineWidth=2;x.setLineDash([6,4]);x.stroke();x.setLineDash([]);
    const [vx,vz]=P(VOL48.x,VOL48.z);x.font='34px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🌋',vx,vz);const [dx,dz]=P(104,68);x.font='20px sans-serif';x.fillText('⚓',dx,dz);const [bx,bz]=P(112,92);x.fillText('🍹',bx,bz);
    const [ax,az]=P(jx,jz);x.strokeStyle='#c1121f';x.lineWidth=4;x.beginPath();x.moveTo(ax-9,az-9);x.lineTo(ax+9,az+9);x.moveTo(ax+9,az-9);x.lineTo(ax-9,az+9);x.stroke();x.font='bold 13px sans-serif';x.fillStyle='#5d4037';x.fillText('Bắc ↑',260,20)})}

/* ---------- dựng tất cả theo từng bước nhỏ (đỡ giật) ---------- */
function build48(){if(W48.built||!W.ready||!W.scene)return;W48.built=1;init48();const Q=[buildSea48,buildWest48,buildIsland48,buildGates48];if(typeof buildRoad48==='function')Q.push(buildRoad48);if(typeof buildPlace48==='function')Q.push(buildPlace48);if(typeof buildLife48==='function')Q.push(buildLife48);if(typeof buildSub48==='function')Q.push(buildSub48,buildGems48);
  W48.q.push(...Q,inter48);W48.built=1}
function inter48(){
  W.inter.push({id:'w48_cab',x:CB48.b.x+1,z:CB48.b.z-3.6,fl:0,r:3,label:()=>rideJoinLabel48('cab')?`🚡 Lên cáp treo cùng ${charLabel(partner())}`:'🚡 Đi cáp treo lên đỉnh (10 🪙)',icon:'🚡',act:()=>{const j=rideJoinLabel48('cab');rideStart48('cab',j?1:0,j?j.t0:0)}},
    {id:'w48_cabD',x:CB48.t.x+1,z:CB48.t.z-3.6,fl:0,r:3,label:()=>'🚡 Đi cáp treo xuống chân núi',icon:'🚡',act:()=>{const j=rideJoinLabel48('cabD');rideStart48('cabD',j?1:0,j?j.t0:0)}},
    {id:'w48_ski',x:CB48.t.x+3,z:CB48.t.z+4,fl:0,r:3,label:()=>'🎿 Trượt tuyết xuống núi',icon:'🎿',act:skiStart48},
    {id:'w48_fire',x:CAMP48.x,z:CAMP48.z-1.9,fl:0,r:2.2,label:()=>'🔥 Kể chuyện ma bên lửa trại',icon:'👻',act:ghost48},
    {id:'w48_bbq',x:CAMP48.x+6,z:CAMP48.z+1.6,fl:0,r:2,label:()=>'🍖 Nướng đồ ăn',icon:'🍖',act:bbq48},
    {id:'w48_tent',x:CAMP48.x-5,z:CAMP48.z-1.6,fl:0,r:2,label:()=>'⛺ Chui vào lều nghỉ',icon:'⛺',act:tent48},
    ...W48.logs.map((l,i)=>({id:'w48_log'+i,x:l.x,z:l.z,fl:0,r:1.6,label:()=>'🪵 Ngồi sưởi',icon:'🪵',act:()=>sit48(l.x,l.z,.42,Math.atan2(CAMP48.x-l.x,CAMP48.z-l.z))})),
    {id:'w48_tre',x:106,z:73,fl:0,r:3,label:()=>'🗺️ Xem bản đồ kho báu',icon:'🗺️',act:openTreMap48},
    ...TRE48.map(([x,z],i)=>({id:'w48_dig'+i,x,z,fl:0,r:1.7,label:()=>'⛏️ Đào thử ở đây',icon:'⛏️',act:()=>treDig48(i)})),
    {id:'w48_coco',x:112,z:93.6,fl:0,r:2.2,label:()=>'🍹 Nước dừa mát lạnh (12 🪙)',icon:'🥥',act:()=>{if(!spend(12))return;addNeed({f:6,j:12});bubble3D(LV.me,'🥥 Mát quá!',2200);sfx('coin')}},
    ...Object.entries(DOCK48).map(([k,D])=>({id:'w48_dock_'+k,x:(D.a[0]+D.b[0])/2,z:(D.a[1]+D.b[1])/2,fl:0,r:4.2,show:()=>k!=='isl'||open48('isl'),label:()=>{const pt=LV.pt;return pt&&LV.ptPrev&&pt.act==='boat48'&&Math.hypot(pt.x-LV.me.x,pt.z-LV.me.z)<9?`⛵ Lên thuyền cùng ${charLabel(partner())}`:'⛵ Thuê thuyền buồm (miễn phí)'},icon:'⛵',act:()=>{const pt=LV.pt;if(pt&&LV.ptPrev&&pt.act==='boat48'&&Math.hypot(pt.x-LV.me.x,pt.z-LV.me.z)<9){if(LV.me.act)standUp();LV.me.act='boat48P';livePublish3D(true);toast('⛵ Đã lên thuyền');return}boatStart48(k)}})),
    {id:'w48_tmp',x:TMP48.x1+2.2,z:160,fl:0,r:3,label:()=>W48.tOpen?'🛕 Cửa đền đã mở':'🧩 Đọc bia đá (gợi ý câu đố)',icon:'🪨',act:tmpHint48},
    {id:'w48_wgate',x:-62,z:30,fl:0,r:4,show:()=>!open48('west'),label:()=>'🏗️ Công trường miền Tây',icon:'🏗️',act:()=>openBuild48('west')},
    {id:'w48_igate',x:59,z:80,fl:0,r:3.5,show:()=>!open48('isl'),label:()=>'🏗️ Công trường cầu dây văng',icon:'🏗️',act:()=>openBuild48('isl')});
  tmpBuild48()}
function sit48(x,z,y,ry){const me=LV.me;if(!me)return;if(me.act)standUp();me.x=x;me.z=z;me.ry=ry;me.act='sit';me.seatY=y;W.target=null;livePublish3D(true)}

/* ---------- khu cắm trại: chuyện ma, nướng, lều ---------- */
const GHOST48=['Ngày xưa có cô gái hay đứng bên suối chải tóc lúc nửa đêm. Ai hỏi gì cô cũng chỉ cười… rồi tan vào sương. Người ta bảo cô vẫn chờ người yêu đi rừng chưa về 🌫️',
  'Trong đền cổ có bốn pho tượng. Đêm trăng tròn, chúng tự quay mặt về một hướng — ai nhìn thấy sẽ được ước một điều. Nhưng nếu ước điều ích kỷ, sáng mai bạn sẽ thấy… chính mình đang đứng trong hàng tượng 🗿',
  'Có lần một cặp đôi cắm trại ở đây, nửa đêm nghe tiếng gõ cửa lều “cốc… cốc…”. Mở ra không thấy ai, chỉ có một bó hoa dại ướt sương và dòng chữ: “Cảm ơn vì đã nắm tay nhau thật chặt” 💐',
  'Cáp treo chuyến cuối luôn có một ca-bin trống chạy lên đỉnh núi. Người ta bảo đó là chỗ dành cho những ai từng hẹn nhau lên ngắm tuyết mà lỡ hẹn… ❄️',
  'Dưới đáy thác có một chiếc hộp nhạc. Mỗi đêm mưa, nó lại vang lên bài hát mà ai đó từng hát tặng người mình thương 🎵'];
function ghost48(){const i=Math.floor(Math.random()*GHOST48.length),n=W.isNight;tone(220,.6,'sine',.03);tone(207,.8,'sine',.03,.5);
  openSheet('👻 Chuyện ma bên lửa trại',`<p style="margin:0;line-height:1.6">${GHOST48[i]}</p><p class="mu sm" style="margin:0">${n?'🌙 Kể vào ban đêm — rợn gấp đôi!':'☀️ Ban ngày nghe đỡ sợ hơn… thử lại lúc tối nhé'}</p><div class="ixg"><button class="btn" id="g48n">😱 Kể chuyện khác</button><button class="btn ghost" id="g48h">🤗 Ôm người ấy cho đỡ sợ</button></div>`,b=>{
    $('#g48n').onclick=()=>{closeSheet();setTimeout(ghost48,80)};$('#g48h').onclick=()=>{closeSheet();try{sendEmo3D&&sendEmo3D('🤗')}catch(e){}bubble3D(LV.me,'🤗 Ôm cái cho đỡ sợ',2600)}});
  addNeed({j:n?10:5});onceDay('ghost48',()=>{addCoins(n?20:8);toast(`👻 Nghe chuyện ma +${n?20:8}🪙`)})}
function bbq48(){const F=[['🌭','Xúc xích nướng',10,{f:16,j:4}],['🌽','Ngô nướng',8,{f:12,j:4}],['🍡','Kẹo dẻo nướng',6,{f:5,j:12}],['🍢','Xiên thịt',12,{f:20,j:5}]];
  openSheet('🍖 Bếp nướng ngoài trời',`<div class="ixg">${F.map(([e,n,p],i)=>`<button class="btn ghost" data-bq="${i}"><b style="font-size:26px">${e}</b>${n} · ${p}🪙</button>`).join('')}</div>`,b=>b.querySelectorAll('[data-bq]').forEach(x=>x.onclick=()=>{const [e,n,p,ef]=F[+x.dataset.bq];if(!spend(p))return;closeSheet();const me=LV.me;
    try{puff(CAMP48.x+6,1.4,CAMP48.z+3,'💨',4,.5)}catch(er){}setTimeout(()=>{addNeed(ef);me.emoAnim='eat';me.emoUntil=W.t+3;bubble3D(me,`${e} Thơm quá!`,2500);sfx('coin');if(typeof questProg==='function')questProg('eat',1)},900)}))}
function tent48(){const me=LV.me;if(!me)return;const f=document.createElement('div');f.className='cty-fade';document.body.appendChild(f);requestAnimationFrame(()=>f.classList.add('on'));
  setTimeout(()=>{addNeed({e:35,j:8});me.emoAnim='sleep';me.emoUntil=W.t+2;toast(W.isNight?'⛺ Một giấc ngủ dưới trời sao… ✨ +35 năng lượng':'⛺ Chợp mắt trong lều mát rượi · +35 năng lượng');f.classList.remove('on');setTimeout(()=>f.remove(),450)},1300)}

/* ---------- 🛕 đền cổ: bốn tượng xoay ---------- */
const SYM48=['☀️','🌙','⭐','💧'];
function tmpTarget48(){const r=seeded([...todayKey()].reduce((a,c)=>a*7+c.charCodeAt(0),3)%99991+11);return [0,1,2,3].map(()=>Math.floor(r()*4))}
function tmpBuild48(){const g=W48.G.west;if(!g)return;const T=TMP48,pos=[[-111,151.5],[-111,155.5],[-111,164.5],[-111,168.5]];W48.statues=pos.map(([x,z],i)=>{const o=new THREE.Group();o.position.set(x,.9,z);o.userData.dyn=1;g.add(o);
    bx48(1.1,2.2,1.1,'#9e9686',0,1.1,0,o);mesh(sph(.55,10,8),'#9e9686',0,2.6,0,o);col48(x,z,.75);const nb=textSprite(String(i+1),{h:.42});nb.position.set(0,3.5,0);o.add(nb);
    const faces=SYM48.map((s,k)=>{const sp=emojiSprite(s,.62);const a=k*PI48/2;sp.position.set(Math.sin(a)*.62,1.3,Math.cos(a)*.62);o.add(sp);return sp});return {o,x,z,i,faces}});
  const st=ls.get('tmp48',{});W48.tRot=st.d===todayKey()?st.r:[0,0,0,0];W48.tOpen=st.d===todayKey()&&!!st.o;W48.statues.forEach((s,i)=>s.o.rotation.y=-W48.tRot[i]*PI48/2);tmpDoor48(true);
  W48.statues.forEach((s,i)=>W.inter.push({id:'w48_st'+i,x:s.x+1.3,z:s.z,fl:0,r:1.6,label:()=>`🗿 Xoay tượng ${i+1} (mặt trước: ${SYM48[(W48.tRot[i]+1)%4]})`,icon:'🗿',act:()=>tmpTurn48(i)}));
  W.inter.push({id:'w48_chest',x:-126,z:160,fl:0,r:2,show:()=>W48.tOpen,label:()=>'🏺 Mở rương báu trong đền',icon:'🏺',act:tmpChest48})}
function tmpHint48(){const t=tmpTarget48();openSheet('🪨 Bia đá cổ',`<p style="margin:0;line-height:1.6">“Khi <b>${t.map(k=>SYM48[k]).join(' · ')}</b> cùng nhìn về phía mặt trời mọc, cánh cửa sẽ mở cho những trái tim kiên nhẫn.”</p><p class="mu sm" style="margin:0">Xoay 4 pho tượng số 1 → 4 để mặt trước (hướng ra cầu thang, phía bạn đứng) đúng thứ tự ký hiệu trên bia. Câu đố đổi mỗi ngày.</p>`)}
function tmpTurn48(i){if(W48.tOpen){toast('🛕 Cửa đền đã mở rồi');return}W48.tRot[i]=(W48.tRot[i]+1)%4;sfx('tap');tone(120,.25,'triangle',.05);const s=W48.statues[i],to=-W48.tRot[i]*PI48/2;let from=s.o.rotation.y;if(to>from)from+=PI48*2;const t0=performance.now();
  const an=()=>{const k=Math.min(1,(performance.now()-t0)/450);s.o.rotation.y=from+(to-from)*k;if(k<1)requestAnimationFrame(an)};an();
  const T=tmpTarget48(),ok=W48.tRot.every((r,k)=>(r+1)%4===T[k]);ls.set('tmp48',{d:todayKey(),r:W48.tRot,o:false});if(ok){W48.tOpen=true;ls.set('tmp48',{d:todayKey(),r:W48.tRot,o:true});setTimeout(()=>{tmpDoor48(false);sfx('fanfare');haptic([30,40,30]);toast('🛕 Cửa đá ầm ầm mở ra!')},500)}}
function tmpDoor48(inst){const d=W48.tDoor;if(!d)return;W48.tDoorW.gate=W48.tOpen?-1:99;const ty=W48.tOpen?-1.6:.9+1.45;if(inst){d.position.y=ty;return}const y0=d.position.y,t0=performance.now();const an=()=>{const k=Math.min(1,(performance.now()-t0)/1600);d.position.y=y0+(ty-y0)*k;d.position.x=-116.95+Math.sin(k*60)*.03*(1-k);if(k<1)requestAnimationFrame(an)};an()}
function tmpChest48(){if(!onceDay('tmpchest48',()=>{})){toast('🏺 Rương đã mở hôm nay — mai quay lại giải đố mới nhé');return}const R=['🏺','📿','👑','💍','🪔','🗡️','🪷'],r=R[Math.floor(Math.random()*R.length)],cur=(((S.state.relic48||{})[S.me])||[]);
  setState({relic48:{[S.me]:[...new Set([...cur,r])]}});addCoins(200);setState({gems:(S.state.gems||0)+1},{silent:true});renderTop();fireworks(3);sfx('fanfare');toast(`🏺 Rương báu: +200🪙 +1💎 · cổ vật ${r} (${new Set([...cur,r]).size}/7)`)}

/* ---------- gắn vào vòng lặp, nhân vật, nút đứng dậy ---------- */
(function(){const _sp=stepPlayer;stepPlayer=function(dt){const me=LV.me;if(me){const a=me.act;if(a==='ride48')return rideStep48(dt);if(a==='boat48')return boatStep48(dt);if(a==='boat48P')return boatPStep48(dt);if(a==='ski48')return skiStep48(dt);
    if(a==='car'&&W.hw48&&typeof hwStep48==='function')return hwStep48(dt)}return _sp(dt)}})();
(function(){const _a=animChar;animChar=function(ch,anim,t,sp){if(anim==='ride48'||anim==='boat48'||anim==='boat48P'||anim==='bb48')return _a(ch,'sit',t,sp);if(anim==='ski48'){_a(ch,'idle',t,sp);const r=ch.userData.rig;if(r){if(r.body)r.body.rotation.x=.28;if(r.arms)r.arms.forEach((a,i)=>{a.rotation.x=-.7;a.rotation.z=(i?1:-1)*.35});if(r.legs)r.legs.forEach(l=>l.rotation.x=-.25)}return}return _a(ch,anim,t,sp)}})();
(function(){const _su=standUp;standUp=function(){const me=LV.me;if(me){if(me.act==='ride48'){const R=W48.r,d=R&&RIDE48[R.k];if(d&&d.stopOK){rideEnd48(false);return}toast(`${d&&d.e||'🎢'} Đang chạy — chờ tới ga nhé`);return}
    if(me.act==='boat48'){boatEnd48();return}if(me.act==='boat48P'){const dk=nearDock48(me.x,me.z,12);if(!dk){toast('⚓ Chờ thuyền cập bến đã nhé');return}me.act='';const D=DOCK48[dk];me.x=D.l[0]+.9;me.z=D.l[1];me.y=groundY(me.x,me.z,0);livePublish3D(true);return}
    if(me.act==='ski48'){skiEnd48(false);return}}return _su.apply(this,arguments)}})();
(function(){const _j=jump;jump=function(){const me=LV.me;if(me&&(me.act==='ride48'||me.act==='boat48'||me.act==='boat48P'))return;if(me&&me.act==='ski48'){if(W.onGround!==false){W48.ski.vx*=1.02;W48.ski.vz*=1.02}return}return _j.apply(this,arguments)}})();
(function(){const _c=camAssist;camAssist=function(dt){_c(dt);const me=LV.me,B=W48.boat;if(me&&me.act==='boat48'&&B&&W.cam!=='fp'&&performance.now()-(W.lastDrag||0)>2200){W.dist+=(13-W.dist)*Math.min(1,dt*1.2);W.pitch+=(.42-W.pitch)*Math.min(1,dt*1.2);
    if(Math.abs(B.v)>1.2){let d=B.ry+PI48-W.yaw;while(d>PI48)d-=2*PI48;while(d<-PI48)d+=2*PI48;W.yaw+=d*Math.min(1,dt*1.1)}}
  if(me&&me.act==='ride48'&&W.cam!=='fp'&&performance.now()-(W.lastDrag||0)>2200){W.dist+=(9-W.dist)*Math.min(1,dt*1.5);W.pitch+=(.36-W.pitch)*Math.min(1,dt*1.5);let d=me.ry+PI48-W.yaw;while(d>PI48)d-=2*PI48;while(d<-PI48)d+=2*PI48;W.yaw+=d*Math.min(1,dt*1.6)}}})();
/* gửi kèm trạng thái chuyến đi để người ấy thấy xe/ca-bin của mình */
(function(){const _l=liveData;liveData=function(){const d=_l.apply(this,arguments);const R=W48.r;if(R&&LV.me&&LV.me.act==='ride48')d.r48={k:R.k,t0:R.t0,s:R.seat};if(LV.me&&LV.me.fl>=7)d.y48=+LV.me.y.toFixed(2);return d}})();
(function(){const _a=applyRemote3D;applyRemote3D=function(d,f){const r=_a.apply(this,arguments);try{if(d&&d.w===partner()&&LV.pt){LV.pt.r48=d.r48||null;LV.pt.y48=d.y48!=null?d.y48:null}}catch(e){}return r}})();
/* teleport tới khu bị khoá */
function zoneLock48(k){return ((k==='snow'||k==='falls'||k==='camp'||k==='temple')&&!open48('west'))||(k==='island'&&!open48('isl'))}
(function(){if(typeof locked47!=='function')return;const _l=locked47;locked47=function(x,z){const r=_l(x,z);if(r)return r;if(x<-60&&!open48('west'))return '🏗️ Miền Tây đang xây';if(x>62&&!open48('isl'))return '🏗️ Đảo đang xây';if(x>62&&!ok48(x,z))return '🌊 Ngoài biển — hãy đi thuyền';return ''}})();
ZONES.push({k:'snow',n:'Núi tuyết',e:'🏔️',x:-76,z:30,r:34},{k:'falls',n:'Thác nước',e:'🏞️',x:-100,z:82,r:18},{k:'camp',n:'Khu cắm trại',e:'🏕️',x:-92,z:110,r:14},{k:'temple',n:'Đền cổ',e:'🛕',x:-102,z:158,r:18},{k:'island',n:'Đảo núi lửa',e:'🌋',x:110,z:74,r:30});

/* ---------- vòng cập nhật ---------- */
const T48={a:0,b:0};
W.ticks=W.ticks||[];W.ticks.push(dt=>{if(!W48.built){if(W.ready&&typeof CITY!=='undefined'&&CITY.built)build48();return}
  if(W48.q.length){const t0=performance.now();while(W48.q.length&&performance.now()-t0<14){const f=W48.q.shift();try{f()}catch(e){console.error('48',e)}}if(!W48.q.length)W48.ready=1;return}
  W48.t+=dt;const me=LV.me;if(!me)return;
  if(W48.fallTex){W48.fallTex.offset.y+=dt*1.6;W48.strTex.offset.y-=dt*.35}if(W48.seaMat&&W48.seaMat.map){W48.seaMat.map.offset.x+=dt*.004;W48.seaMat.map.offset.y+=dt*.006}if(W48.foam)W48.foam.material.opacity=.35+Math.sin(W.t*1.3)*.15;
  if(W48.lava)W48.lava.color.setHSL(.04+Math.sin(W.t*2)*.015,1,.5+Math.sin(W.t*3.3)*.06);if(W48.vGlow)W48.vGlow.material.opacity=.7+Math.sin(W.t*2.6)*.2;
  W48.fx.forEach(S=>{const d=Math.hypot(S.x-me.x,S.z-me.z);S.pts.visible=d<90;stepSmoke48(S,dt)});
  if(W48.cabins&&Math.hypot(me.x-CB48.b.x,me.z-CB48.b.z)<120){const u0=(Date.now()/1000*2.2/(2*57.6))%1;W48.cabins.forEach((c,i)=>{const u=(u0+i/6)%1;cablePos48(u,c.position);c.position.y+=0;c.rotation.y=Math.atan2(CB48.t.x-CB48.b.x,CB48.t.z-CB48.b.z)})}
  if(W48.fishM&&me.x>80){const m=W48.fishM;W48.fish.forEach((f,i)=>{f.a+=dt*f.sp;const cx=LAG48.x+[-3,3,0][f.s],cz=LAG48.z+[0,-2,4][f.s],x=cx+Math.cos(f.a)*f.r,z=cz+Math.sin(f.a)*f.r;setI48(m,i,x,lagY48(x,z)+f.y+Math.sin(W.t*2+i)*.1,z,-f.a,1,1,0,0);});m.instanceMatrix.needsUpdate=true}
  ridePtVis48();boatPtVis48();uwTick48();
  T48.a+=dt;if(T48.a>.5){T48.a=0;const L=W48.lk;if(L.west!==open48('west')||L.isl!==open48('isl')||L.hw!==open48('hw'))gates48();
    if(W48.tRoof){const inT=me.x>-131&&me.x<-117&&me.z>154&&me.z<166;W48.tRoof.visible=!inT}}
});
