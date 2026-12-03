/* ================= 🎸🥁 BAN NHẠC (4.2) =================
   Guitar: 10 hợp âm, vuốt dây để quạt, chạm từng dây, tự đệm theo vòng hợp âm (quạt / rải / valse)
   Bộ trống: 8 mặt trống, nhịp tự động Pop / Rock / Disco / Ballad, chỉnh tốc độ
   Mọi nhạc cụ (piano 8 tiếng, guitar, trống) đều truyền nốt cho người ấy: đứng gần (cùng tầng, < 20 m) là nghe,
   càng gần càng to, lệch trái/phải theo hướng nhìn. */
function pnNoiseBuf(c){if(PN.nb&&PN.nbC===c)return PN.nb;const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;PN.nb=b;PN.nbC=c;return b}
function pnDrum(c,m,v,T,o){
  const nz=(dur,type,fq,g,q)=>{const s=c.createBufferSource();s.buffer=pnNoiseBuf(c);const f=c.createBiquadFilter();f.type=type;f.frequency.value=fq;if(q)f.Q.value=q;const gg=c.createGain();gg.gain.setValueAtTime(g*v,T);gg.gain.exponentialRampToValueAtTime(.0001,T+dur);s.connect(f);f.connect(gg);gg.connect(o);s.start(T,Math.random()*.5);s.stop(T+dur+.03)};
  const sw=(f0,f1,dur,g,type)=>{const x=c.createOscillator();x.type=type||'sine';x.frequency.setValueAtTime(f0,T);x.frequency.exponentialRampToValueAtTime(f1,T+dur*.7);const gg=c.createGain();gg.gain.setValueAtTime(g*v,T);gg.gain.exponentialRampToValueAtTime(.0001,T+dur);x.connect(gg);gg.connect(o);x.start(T);x.stop(T+dur+.03)};
  switch(+m){case 0:sw(150,42,.42,.95);nz(.03,'lowpass',900,.15);break;case 1:nz(.2,'bandpass',1900,.55,.8);sw(220,150,.12,.32,'triangle');break;
    case 2:nz(.05,'highpass',7500,.22);break;case 3:nz(.3,'highpass',6800,.2);break;case 4:sw(300,170,.3,.55);break;case 5:sw(170,90,.38,.62);break;
    case 6:nz(1.3,'highpass',5000,.28);nz(.4,'bandpass',3000,.12);break;case 7:nz(.16,'bandpass',1250,.5,1.4);nz(.05,'bandpass',2400,.25);break}}
/* ---------- 🥁 bộ trống ---------- */
const DRM=[['Trống cái','🥁','KeyA'],['Trống lẫn','🪘','KeyS'],['Hi-hat','🔔','KeyD'],['Hat mở','🛎️','KeyF'],['Tom cao','🟠','KeyJ'],['Tom thấp','🟤','KeyK'],['Crash','💥','KeyL'],['Vỗ tay','👏','Semicolon']];
const DRP={pop:['Pop',96,{0:'x.......x.x.....',1:'....x.......x...',2:'x.x.x.x.x.x.x.x.'}],rock:['Rock',118,{0:'x.....x.x.......',1:'....x.......x...',2:'x.x.x.x.x.x.x.x.',6:'x...............'}],
  disco:['Disco',120,{0:'x...x...x...x...',1:'....x.......x...',3:'..x...x...x...x.',7:'....x.......x...'}],ballad:['Ballad',72,{0:'x.......x.x.....',1:'....x.......x...',2:'x.x.x.x.x.x.x.x.'}],
  cha:['Cha cha',112,{0:'x.......x.......',4:'..x...x.....x.x.',2:'x.x.x.x.x.x.x.x.',7:'....x.......x...'}]};
const DB={on:'',bpm:96,step:0,t:0,tm:0};
function drumHit(i,el,vel){pnNote(i,.3,vel||1,0,'drum');bandOut(i,'drum','🥁');if(el){el.classList.add('on');setTimeout(()=>el.classList.remove('on'),110)}haptic(6)}
function drumStop(){clearInterval(DB.tm);DB.tm=0;DB.on='';document.querySelectorAll('[data-dp]').forEach(b=>b.classList.remove('on'));muBgmHold&&muBgmHold()}
function drumStart(k){const c=actx();if(!c)return;drumStop();const P=DRP[k];if(!P)return;DB.on=k;DB.step=0;DB.t=c.currentTime+.08;LV.me&&(LV.me.act='play');
  DB.tm=setInterval(()=>{const c2=actx();if(!c2||!DB.on)return;const st=60/DB.bpm/4;while(DB.t<c2.currentTime+.14){const s=DB.step%16;Object.entries(P[2]).forEach(([i,pat])=>{if(pat[s]==='x'){const acc=s%4===0?1:.78;pnNote(+i,.3,acc,DB.t,'drum');bandOut(+i,'drum',s===0?'🥁':'',Math.max(0,(DB.t-c2.currentTime)*1000))}});
      const T=DB.t;setTimeout(()=>{document.querySelectorAll('.dr-pad').forEach(b=>{const i=+b.dataset.di;b.classList.toggle('hit',(P[2][i]||'')[s]==='x')})},Math.max(0,(T-c2.currentTime)*1000));DB.step++;DB.t+=st}},25);
  document.querySelectorAll('[data-dp]').forEach(b=>b.classList.toggle('on',b.dataset.dp===k));muBgmHold()}
function openDrums(){if(LV.me&&W.ready){LV.me.act='play';try{livePublish3D(true)}catch(e){}}
  openSheet('🥁 Bộ trống',`<div class="dr-grid">${DRM.map(([n,e],i)=>`<button class="dr-pad" data-di="${i}"><b>${e}</b><span>${n}</span></button>`).join('')}</div>
    <div class="mu sm">🎼 Nhịp tự động</div><div class="g-chips">${Object.entries(DRP).map(([k,p])=>`<button class="chip ${DB.on===k?'on':''}" data-dp="${k}">${p[0]}</button>`).join('')}<button class="chip" id="drmX">⏹ Dừng</button></div>
    <div class="row" style="gap:8px"><span class="mu sm">Tốc độ</span><input type="range" id="drmB" min="60" max="170" value="${DB.bpm}" style="flex:1"><b id="drmBv" style="min-width:52px">${DB.bpm} bpm</b></div>
    <p class="mu sm" style="margin:0">Chạm mặt trống để gõ (bàn phím: A S D F J K L ;). Bật nhịp tự động rồi gõ thêm theo. ${esc(nm(partner()))} đứng gần sẽ nghe thấy.</p>`,b=>{
    b.querySelectorAll('[data-di]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();drumHit(+x.dataset.di,x)}));
    b.querySelectorAll('[data-dp]').forEach(x=>x.onclick=()=>{if(DB.on===x.dataset.dp){drumStop();return}DB.bpm=DRP[x.dataset.dp][1];$('#drmB').value=DB.bpm;$('#drmBv').textContent=DB.bpm+' bpm';drumStart(x.dataset.dp)});
    $('#drmX').onclick=drumStop;$('#drmB').oninput=e=>{DB.bpm=+e.target.value;$('#drmBv').textContent=DB.bpm+' bpm'}})}
/* ---------- 🎸 guitar ---------- */
const GTC={C:[null,48,52,55,60,64],D:[null,null,50,57,62,66],Dm:[null,null,50,57,62,65],E:[40,47,52,56,59,64],Em:[40,47,52,55,59,64],F:[41,48,53,57,60,65],G:[43,47,50,55,59,67],A:[null,45,52,57,61,64],Am:[null,45,52,57,60,64],Bm:[null,47,54,59,62,66]};
const GTO=[40,45,50,55,59,64],GTN=['E','A','D','G','B','e'];
const GTP={canon:['Vòng Canon',['C','G','Am','Em','F','C','F','G']],pop:['Pop 4 hợp âm',['C','G','Am','F']],sad:['Ballad buồn',['Am','F','C','G']],re:['Vòng Rê',['D','A','Bm','G']],valse:['Valse',['C','Am','Dm','G']]};
const GTR={quat:['Quạt chả',8,['D','','D','U','','U','D','U']],rai:['Rải dây',8,['B',3,4,5,4,3,4,5]],valse:['Valse 3/4',6,['B','','D','','D','']],slow:['Slow',8,['B','','D','','B','D','U','D']]};
const GT={ch:ls.get('gtCh','C'),prog:ls.get('gtP','pop'),rh:ls.get('gtR','quat'),bpm:ls.get('gtB',90),on:false,tm:0,t:0,step:0,bar:0};
function gtNotes(ch){return (GTC[ch]||GTC.C)}
function gtStrum(dir,vel,at,ch){const c=actx();if(!c)return;const N=gtNotes(ch||GT.ch).map((m,i)=>[m,i]).filter(x=>x[0]!=null),o=dir>0?N:N.slice().reverse(),T=at||c.currentTime+.005;
  o.forEach(([m],k)=>{const t=T+k*.013,v=(vel||.85)*(dir>0?1:.8)*(.9+Math.random()*.15);pnNote(m,1.5,v,t,'guitar');bandOut(m,'guitar',k===0?'🎸':'',Math.max(0,(t-c.currentTime)*1000))});gtFlash(dir>0?[0,1,2,3,4,5]:[5,4,3,2,1,0])}
function gtPluck(i,at,vel){const c=actx();if(!c)return;const m=gtNotes(GT.ch)[i];if(m==null)return;const T=at||c.currentTime+.003;pnNote(m,1.4,vel||.9,T,'guitar');bandOut(m,'guitar','🎸',Math.max(0,(T-c.currentTime)*1000));gtFlash([i],Math.max(0,(T-c.currentTime)*1000))}
function gtFlash(L,delay){setTimeout(()=>L.forEach((i,k)=>setTimeout(()=>{const s=document.querySelector(`.gt-s[data-s="${i}"]`);if(s){s.classList.remove('vib');void s.offsetWidth;s.classList.add('vib')}},k*13)),delay||0)}
function gtChord(ch){GT.ch=ch;ls.set('gtCh',ch);document.querySelectorAll('[data-gc]').forEach(b=>b.classList.toggle('on',b.dataset.gc===ch))}
function gtStop(){clearInterval(GT.tm);GT.tm=0;GT.on=false;const b=$('#gtPl');if(b)b.textContent='▶️ Tự đệm';muBgmHold&&muBgmHold()}
function gtStart(){const c=actx();if(!c)return;gtStop();GT.on=true;GT.step=0;GT.bar=0;GT.t=c.currentTime+.1;const b=$('#gtPl');if(b)b.textContent='⏹ Dừng đệm';LV.me&&(LV.me.act='play');
  GT.tm=setInterval(()=>{const c2=actx();if(!c2||!GT.on)return;const P=GTP[GT.prog]||GTP.pop,R=GTR[GT.rh]||GTR.quat,e8=60/GT.bpm/2;
    while(GT.t<c2.currentTime+.15){const s=GT.step%R[1],ch=P[1][GT.bar%P[1].length],a=R[2][s],N=gtNotes(ch);
      if(s===0){const T=GT.t;setTimeout(()=>gtChord(ch),Math.max(0,(T-c2.currentTime)*1000))}
      if(a==='D'||a==='U'){const sv=GT.ch;GT.ch=ch;gtStrum(a==='D'?1:-1,s===0?.95:.75,GT.t,ch);GT.ch=sv}
      else if(a==='B'){const i=N.findIndex(x=>x!=null);const sv=GT.ch;GT.ch=ch;gtPluck(i,GT.t,.95);GT.ch=sv}
      else if(typeof a==='number'){const sv=GT.ch;GT.ch=ch;gtPluck(a,GT.t,.72);GT.ch=sv}
      GT.step++;if(GT.step%R[1]===0)GT.bar++;GT.t+=e8}},25);muBgmHold&&muBgmHold()}
function openGuitar(){if(LV.me&&W.ready){LV.me.act='play';try{livePublish3D(true)}catch(e){}}
  const chip=(k,v,l,on)=>`<button class="chip ${on?'on':''}" data-${k}="${v}">${l}</button>`;
  openSheet('🎸 Đàn guitar',`<div class="gt-ch">${Object.keys(GTC).map(c=>`<button class="gt-c ${GT.ch===c?'on':''}" data-gc="${c}">${c}</button>`).join('')}</div>
    <div class="gt-str" id="gtS">${GTN.map((n,i)=>`<div class="gt-s" data-s="${i}" style="--w:${3.4-i*.45}px"><i>${n}</i></div>`).join('')}</div>
    <div class="row" style="gap:8px"><button class="btn ghost" id="gtD" style="flex:1">⬇️ Quạt xuống</button><button class="btn ghost" id="gtU" style="flex:1">⬆️ Quạt lên</button></div>
    <div class="mu sm">🎼 Tự đệm theo vòng hợp âm</div><div class="g-chips">${Object.entries(GTP).map(([k,p])=>chip('gp',k,p[0],GT.prog===k)).join('')}</div>
    <div class="g-chips">${Object.entries(GTR).map(([k,r])=>chip('gr',k,r[0],GT.rh===k)).join('')}</div>
    <div class="row" style="gap:8px"><span class="mu sm">Tốc độ</span><input type="range" id="gtB" min="56" max="150" value="${GT.bpm}" style="flex:1"><b id="gtBv" style="min-width:52px">${GT.bpm} bpm</b></div>
    <button class="btn" id="gtPl">${GT.on?'⏹ Dừng đệm':'▶️ Tự đệm'}</button>
    <p class="mu sm" style="margin:0">Vuốt dọc qua các dây để quạt, chạm một dây để gảy. Chọn hợp âm ở trên. ${esc(nm(partner()))} đứng gần sẽ nghe thấy tiếng đàn.</p>`,b=>{
    b.querySelectorAll('[data-gc]').forEach(x=>x.onclick=()=>{gtChord(x.dataset.gc);if(!GT.on)gtStrum(1,.8)});
    $('#gtD').onclick=()=>gtStrum(1,.9);$('#gtU').onclick=()=>gtStrum(-1,.8);$('#gtPl').onclick=()=>GT.on?gtStop():gtStart();
    $('#gtB').oninput=e=>{GT.bpm=+e.target.value;ls.set('gtB',GT.bpm);$('#gtBv').textContent=GT.bpm+' bpm'};
    b.querySelectorAll('[data-gp]').forEach(x=>x.onclick=()=>{GT.prog=x.dataset.gp;ls.set('gtP',GT.prog);if(GT.prog==='valse'){GT.rh='valse';ls.set('gtR','valse')}b.querySelectorAll('[data-gp]').forEach(y=>y.classList.toggle('on',y===x));b.querySelectorAll('[data-gr]').forEach(y=>y.classList.toggle('on',y.dataset.gr===GT.rh));GT.bar=0});
    b.querySelectorAll('[data-gr]').forEach(x=>x.onclick=()=>{GT.rh=x.dataset.gr;ls.set('gtR',GT.rh);GT.step=0;b.querySelectorAll('[data-gr]').forEach(y=>y.classList.toggle('on',y===x))});
    const S2=$('#gtS');let last=-1,y0=0,moved=false;const at=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.gt-s'):null};
    S2.addEventListener('pointerdown',e=>{e.preventDefault();try{S2.setPointerCapture(e.pointerId)}catch(x){}const s=at(e.clientX,e.clientY);last=s?+s.dataset.s:-1;y0=e.clientY;moved=false});
    S2.addEventListener('pointermove',e=>{if(last<0&&!y0)return;const s=at(e.clientX,e.clientY);if(!s)return;const i=+s.dataset.s;if(i!==last){if(!moved&&last>=0)gtPluck(last);moved=true;gtPluck(i,0,.8);last=i}});
    const up=e=>{if(y0&&!moved&&last>=0)gtPluck(last);last=-1;y0=0};S2.addEventListener('pointerup',up);S2.addEventListener('pointercancel',()=>{last=-1;y0=0})})}
/* dừng đệm khi rời 3D lâu; đàn guitar trong nhà mở bảng đàn thật */
(function(){if(typeof itemActs!=='function')return;const _ia=itemActs;itemActs=function(o){const A=_ia(o);A.forEach(a=>{if(a.n==='Chơi guitar'){a.n='Chơi đàn guitar';a.fn=()=>openGuitar()}});return A}})();
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['🎸','Đàn guitar',()=>openGuitar()],['🥁','Bộ trống',()=>openDrums()]].forEach(([ic,l,f])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${ic}</b>${l}`;bt.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(bt)})}})();
addEventListener('keydown',e=>{if(!document.querySelector('.dr-grid')||/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))return;const i=DRM.findIndex(d=>d[2]===e.code);if(i>=0&&!e.repeat){drumHit(i,document.querySelector(`.dr-pad[data-di="${i}"]`))}});
