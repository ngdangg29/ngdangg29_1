/* ================= 4.1: 🎹 Piano điện tự chơi & 🎵 Nhạc YouTube =================
   - Đàn piano 2 quãng tám có phím đen, 4 tiếng (piano điện, piano cơ, hộp nhạc, synth), lướt ngón để vuốt phím.
   - 12 bản tự chơi trọn bài hai tay (nhạc cổ điển/dân gian đã hết bản quyền) + “Ngẫu hứng” chơi mãi không lặp; tốc độ, lặp bài/cả danh sách.
   - Người ấy đứng gần sẽ nghe được tiếng đàn của mình (cả phím bấm lẫn bản tự chơi).
   - 🎵 Nhạc YouTube: trình phát nổi kéo được; lưu playlist/bài của hai người; trộn bài, lặp; dùng playlist làm nhạc nền game;
     tìm bài: mở YouTube rồi dán link, hoặc tìm ngay trong app nếu gắn khoá API YouTube (miễn phí, lưu trên máy này);
     🎧 Nghe cùng: người ấy bấm “Nghe cùng” là phát đúng bài, đúng giây, tạm dừng/chuyển bài theo mình. */
const PN={inst:ls.get('pnInst','ep'),lo:ls.get('pnLo',60),sp:1,song:null,ev:[],ei:0,li:0,loop:ls.get('pnLoop','off'),remote:false,held:0,seq:0,out:[],outT:0,pub:null,ptS:null,ptKey:'',ptPa:null,last:{}};
const PNI={ep:'🎹 Piano điện',grand:'🎼 Piano cơ',box:'🔔 Hộp nhạc',synth:'🎛️ Synth',guitar:'🎸 Guitar',violin:'🎻 Violin',flute:'🪈 Sáo trúc',xylo:'🎶 Mộc cầm'};
/* ---------- bộ tổng hợp âm ---------- */
function pnBus(){const c=actx();if(!c)return null;if(PN.bus&&PN.busC===c)return PN.bus;const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.attack.value=.004;comp.release.value=.2;
  const g=c.createGain();g.gain.value=1;const tr=c.createGain();tr.gain.value=1;const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=4.4;lg.gain.value=0;lfo.connect(lg);lg.connect(tr.gain);lfo.start();
  tr.connect(comp);comp.connect(g);g.connect(c.destination);Object.assign(PN,{bus:tr,busC:c,lfoG:lg});return tr}
function pnNote(m,d=.6,v=.8,at=0,inst,pan){const c=actx();if(!c||!sndOn())return;const bus=pnBus(),I=inst||PN.inst2||PN.inst,T=Math.max(c.currentTime+.004,at||0),o=c.createGain();
  if(pan&&c.createStereoPanner){const pp=c.createStereoPanner();pp.pan.value=Math.max(-1,Math.min(1,pan));o.connect(pp);pp.connect(bus)}else o.connect(bus);
  if(I==='drum')return pnDrum(c,m,v,T,o);const f=mtof(m);
  PN.lfoG.gain.value=I==='ep'?.13:0;const rl=I==='box'?1.3:I==='synth'?.7:I==='xylo'?.5:I==='guitar'?.35:.42,end=T+Math.max(.3,d)+rl+.05;let sl=.42;
  const osc=(type,fr,gv,dest)=>{const x=c.createOscillator();x.type=type;x.frequency.value=fr;const gg=c.createGain();gg.gain.value=gv;x.connect(gg);gg.connect(dest||o);x.start(T);x.stop(end);return x};
  let pk=.3*v,dec=2.2,att=.005;
  if(I==='ep'){const car=osc('sine',f,1),md=c.createOscillator(),mg=c.createGain();md.frequency.value=f;mg.gain.setValueAtTime(f*(1+1.9*v),T);mg.gain.exponentialRampToValueAtTime(f*.12,T+1.3);md.connect(mg);mg.connect(car.frequency);md.start(T);md.stop(end);
    const tn=c.createOscillator(),tg=c.createGain();tn.frequency.value=f*7;tg.gain.setValueAtTime(.1*v,T);tg.gain.exponentialRampToValueAtTime(.0001,T+.16);tn.connect(tg);tg.connect(o);tn.start(T);tn.stop(T+.18);osc('sine',f*2,.1);pk=.27*v;dec=2.8}
  else if(I==='grand'){const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*14),T);lp.frequency.exponentialRampToValueAtTime(Math.min(4000,f*4),T+.9);lp.connect(o);
    osc('triangle',f,.85,lp);osc('triangle',f*1.0025,.35,lp);osc('sine',f*2,.3,lp);osc('sine',f*3,.1,lp);pk=.3*v;dec=1.5;att=.003}
  else if(I==='box'){osc('sine',f*2,.9);osc('sine',f*5.98,.2);osc('sine',f*4,.12);pk=.19*v;dec=1.1;att=.002}
  else if(I==='guitar'){const lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.2;lp.frequency.setValueAtTime(Math.min(9000,f*16),T);lp.frequency.exponentialRampToValueAtTime(Math.max(300,f*2.2),T+.45);lp.connect(o);
    osc('sawtooth',f,.38,lp);osc('triangle',f,.7,lp);osc('triangle',f*2.005,.16,lp);pk=.3*v;dec=.95;att=.002}
  else if(I==='violin'||I==='flute'){const vib=c.createOscillator(),vg=c.createGain();vib.frequency.value=I==='violin'?5.6:4.8;vg.gain.setValueAtTime(0,T);vg.gain.linearRampToValueAtTime(f*(I==='violin'?.007:.004),T+.35);vib.connect(vg);vib.start(T);vib.stop(end);
    const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=I==='violin'?3200:2400;lp.connect(o);
    if(I==='violin'){[osc('sawtooth',f,.5,lp),osc('sawtooth',f*1.004,.3,lp)].forEach(x=>vg.connect(x.frequency));pk=.15*v;dec=8;att=.09;sl=.85}
    else{[osc('sine',f,.9,lp),osc('sine',f*2,.1,lp),osc('triangle',f*3,.03,lp)].forEach(x=>vg.connect(x.frequency));pk=.24*v;dec=8;att=.06;sl=.8}}
  else if(I==='xylo'){osc('sine',f,1);osc('sine',f*4,.22);osc('sine',f*9.8,.05);pk=.3*v;dec=.32;att=.002}
  else{const lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=2;lp.frequency.setValueAtTime(2600,T);lp.frequency.exponentialRampToValueAtTime(800,T+1);lp.connect(o);osc('sawtooth',f,.5,lp);osc('sawtooth',f*1.007,.5,lp);osc('square',f/2,.18,lp);pk=.15*v;dec=3.5;att=.02}
  const g=o.gain,rel=T+Math.max(.37,d),sus=Math.max(.0003,pk*sl*Math.exp(-Math.max(0,rel-T-.35)/dec));g.setValueAtTime(0,T);g.linearRampToValueAtTime(pk,T+att);g.exponentialRampToValueAtTime(pk*sl,T+.35);g.exponentialRampToValueAtTime(sus,rel);g.exponentialRampToValueAtTime(.0001,rel+rl)}
/* ---------- ký hiệu bài: "E5:.5 C4+E4+G4:2 r:1" (phách đen = 1) ---------- */
const PNM={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function pnPm(s){const m=/^([A-G])([#b]?)(-?\d)$/.exec(s);return m?12*(+m[3]+1)+PNM[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0):null}
function pnTrk(str,h,out){let t=0;str.trim().split(/\s+/).forEach(tok=>{if(!tok||tok==='|')return;const [n,d0]=tok.split(':'),d=d0?+d0:1;if(n!=='r')n.split('+').forEach(x=>{const m=pnPm(x);if(m!=null)out.push([t,m,d,h])});t+=d});return t}
const pnSh=(s,k)=>s.replace(/([A-G][#b]?)(-?\d)/g,(a,n,o)=>n+(+o+k));
const PCH={C:['C3','E3','G3'],F:['F2','A2','C3'],G:['G2','B2','D3'],G7:['G2','B2','F3'],Am:['A2','C3','E3'],Em:['E2','G2','B2'],E:['E2','G#2','B2'],D7:['D3','F#3','C4'],C7:['C3','E3','A#3']};
const pWz=L=>L.split(' ').map(c=>{const [r,a,b]=PCH[c];return `${r}:1 ${a}+${b}:1 ${a}+${b}:1`}).join(' ');
const pAb=L=>L.split(' ').map(c=>{const [r,a,b]=PCH[c];return `${r}:.5 ${b}:.5 ${a}:.5 ${b}:.5`}).join(' ');
const pPk=L=>L.split(' ').map(c=>({C:'C3 E3+G3 G2 E3+G3',F:'F2 A2+C3 C3 A2+C3',G:'G2 B2+D3 D3 B2+D3',G7:'G2 B2+F3 D3 B2+F3'})[c]).join(' ');
const PNS=(()=>{
  const HB='G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2 F5:.75 F5:.25 E5 C5 D5 C5:3',
    HBL='r:1 '+pWz('C G G7 C C7')+' F2:1 A2+C3:2 r:1 C3+G3:1 C3+G3:1 G2+F3+B3:1 C3+G3+C4:3';
  const TW='C5 C5 G5 G5 A5 A5 G5:2 F5 F5 E5 E5 D5 D5 C5:2 G5 G5 F5 F5 E5 E5 D5:2 G5 G5 F5 F5 E5 E5 D5:2 C5 C5 G5 G5 A5 A5 G5:2 F5 F5 E5 E5 D5 D5 C5:2',
    TWL=pAb('C C F C F C G C C G7 C G C G7 C G C C F C F C G C');
  const OD='E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5:1.5 D5:.5 D5:2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5:1.5 C5:.5 C5:2 D5 D5 E5 C5 D5 E5:.5 F5:.5 E5 C5 D5 E5:.5 F5:.5 E5 D5 C5 D5 G4:2 E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 D5:1.5 C5:.5 C5:2',
    ODL=pAb('C C G G C C C G C C G G C C G C G C G7 C G7 G D7 G C C G G C C G C');
  const JB='E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 E5 D5 D5 E5 D5:2 G5:2 E5 E5 E5:2 E5 E5 E5:2 E5 G5 C5:1.5 D5:.5 E5:4 F5 F5 F5:1.5 F5:.5 F5 E5 E5 E5:.5 E5:.5 G5 G5 F5 D5 C5:4',
    JBL=pPk('C C C C F C G G7 C C C C F C G7 C');
  const f1='E5:.25 D#5:.25 E5:.25 B4:.25 D5:.25 C5:.25',f2='A4:.5 r:.25 C4:.25 E4:.25 A4:.25',f3='B4:.5 r:.25 E4:.25 G#4:.25 B4:.25',f4='C5:.5 r:.25 E4:.25 E5:.25 D#5:.25',f7='B4:.5 r:.25 E4:.25 C5:.25 B4:.25',
    la='A2:.25 E3:.25 A3:.25 r:.75',le='E2:.25 E3:.25 G#3:.25 r:.75',l0='r:1.5',
    FA=[f1,f2,f3,f4,f1,f2,f7].join(' '),FAL=[l0,la,le,la,l0,la,le].join(' ');
  const FE='E5:.25 D#5:.25 '+FA+' A4:.5 r:.5 E5:.25 D#5:.25 '+FA+' A4:.5 r:.25 B4:.25 C5:.25 D5:.25 E5:.75 G4:.25 F5:.25 E5:.25 D5:.75 F4:.25 E5:.25 D5:.25 C5:.75 E4:.25 D5:.25 C5:.25 B4:.5 r:.25 E4:.25 E5:.25 E4:.25 E5:.25 E5:.25 E6:.25 r:.5 D#5:.25 E5:.25 r:.5 D#5:.25 E5:.25 D#5:.25 '+FA+' A4:1.5',
    FEL='r:.5 '+FAL+' '+la+' '+FAL+' '+la+' C3:.25 G3:.25 C4:.25 r:.75 G2:.25 G3:.25 B3:.25 r:.75 A2:.25 E3:.25 A3:.25 r:.75 E2:.25 E3:.25 r:1 r:1.5 r:1.5 '+FAL+' A2+E3+A3:1.5';
  const CL='D3 F#3+A3 A2 C#3+E3 B2 D3+F#3 F#2 A2+C#3 G2 B2+D3 D2 F#2+A2 G2 B2+D3 A2 C#3+E3',
    CN='F#5:2 E5:2 D5:2 C#5:2 B4:2 A4:2 B4:2 C#5:2 D5:2 C#5:2 B4:2 A4:2 G4:2 F#4:2 G4:2 E4:2 D4 F#4 A4 G4 F#4 D4 F#4 E4 D4 B3 D4 A4 G4 B4 A4 G4 F#4 D4 E4 C#5 D5 F#5 A5 A4 B4 G4 A4 F#4 D4 D5 D5:1.5 C#5:.5 '
      +'D5:.5 F#5:.5 A5:.5 F#5:.5 C#5:.5 E5:.5 A5:.5 E5:.5 D5:.5 F#5:.5 B5:.5 F#5:.5 C#5:.5 F#5:.5 A5:.5 F#5:.5 B4:.5 D5:.5 G5:.5 D5:.5 A4:.5 D5:.5 F#5:.5 D5:.5 B4:.5 D5:.5 G5:.5 D5:.5 C#5:.5 E5:.5 A5:.5 E5:.5 '
      +'F#5+A5:2 E5+G5:2 D5+F#5:2 C#5+E5:2 B4+D5:2 A4+C#5:2 B4+D5:2 C#5+E5:2 D5+F#5+A5:4',
    CNL=(CL+' ').repeat(6)+'D2+A2+D3:4';
  const M1='D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4 E5 C5:.5 D5:.5 E5:.5 F#5:.5 G5 G4 G4 C5 D5:.5 C5:.5 B4:.5 A4:.5 B4 C5:.5 B4:.5 A4:.5 G4:.5 F#4 G4:.5 A4:.5 B4:.5 G4:.5 A4:3',
    M2='D5 G4:.5 A4:.5 B4:.5 C5:.5 D5 G4 G4 E5 C5:.5 D5:.5 E5:.5 F#5:.5 G5 G4 G4 C5 D5:.5 C5:.5 B4:.5 A4:.5 B4 C5:.5 B4:.5 A4:.5 G4:.5 A4 B4:.5 A4:.5 G4:.5 F#4:.5 G4:3',
    ML1='G3+B3:2 A3 B3:3 C4:3 B3:3 A3:3 G3:3 D4 B3 G3 D4 D3 C4',ML2='G3+B3:2 A3 B3:3 C4:3 B3:3 A3:3 G3:3 D3 F#3 A3 G2+G3:3';
  const BR=pnSh('E4:.5 E4:.5 G4:2 E4:.5 E4:.5 G4:2 E4:.5 G4:.5 C5 B4:1.5 A4:.5 A4 G4 D4:.5 E4:.5 F4 D4 D4:.5 E4:.5 F4:2 D4:.5 F4:.5 B4:.5 A4:.5 G4 B4 C5:2 C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 E4:.5 C4:.5 F4 G4 A4 G4:2 C4:.5 C4:.5 C5:2 A4:.5 F4:.5 G4:2 E4:.5 C4:.5 F4 E4 D4 C4:3',1),
    BRL='r:1 '+pWz('C C G G G7 G7 G7 C F C F C F C G7')+' C3+E3+G3:3';
  const gG='G2:1 B3+D4+F#4:2',gD='D2:1 A3+C#4+F#4:2',GP1='r:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 F#4:9 r:3',GP2='r:1 F#5 A5 G5 F#5 C#5 B4 C#5 D5 A4:3 C#5:3 F#5:3 E5:6',
    GY='r:12 '+GP1+' '+GP2+' '+GP1+' r:3 F#4+A4+D5:3',GYL=(gG+' '+gD+' ').repeat(14)+gG+' D2+A3+D4+F#4:3';
  const GS='A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:2 A4 C5:2 D5 E5:1.5 F5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:1.5 B4:.5 A4 G#4:1.5 F#4:.5 G#4 A4:3 '
      +'G5:3 G5:1.5 F#5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:2 A4 A4:1.5 G#4:.5 A4 B4:2 G#4 E4:3 G5:3 G5:1.5 F#5:.5 E5 D5:2 B4 G4:1.5 A4:.5 B4 C5:1.5 B4:.5 A4 G#4:1.5 F#4:.5 G#4 A4:3',
    GSL='r:1 '+pWz('Am C G Em Am E E E Am C G Em Am E Am C G G Em Am E E E C G G Em Am E')+' A2+C3+E3:3';
  const AG='G4 C5:2 E5:.5 C5:.5 E5:2 D5 C5:2 A4 G4:2 G4 C5:2 E5:.5 C5:.5 E5:2 D5 G5:5 E5 G5:2 E5:.5 G5:.5 E5:2 D5 C5:2 A4 G4:2 G4 C5:2 E5:.5 C5:.5 E5:2 D5 C5:3',
    AGL='r:1 '+pWz('C C F C C G7 C C C C F C C G7')+' C3+E3+G3:3';
  return [
    {id:'hb',e:'🎂',n:'Chúc mừng sinh nhật',by:'Happy Birthday',bpm:100,rh:HB+' '+pnSh(HB,1),lh:HBL+' '+HBL},
    {id:'fe',e:'💌',n:'Für Elise',by:'Beethoven',bpm:68,rh:FE,lh:FEL},
    {id:'cn',e:'💒',n:'Canon cung Rê',by:'Pachelbel',bpm:64,rh:CN,lh:CNL},
    {id:'gy',e:'🌙',n:'Gymnopédie số 1',by:'Satie',bpm:76,rh:GY,lh:GYL},
    {id:'br',e:'🍼',n:'Khúc hát ru',by:'Brahms',bpm:84,rh:BR+' '+BR,lh:BRL+' '+BRL},
    {id:'gs',e:'🍃',n:'Greensleeves',by:'Dân ca Anh',bpm:104,rh:GS,lh:GSL},
    {id:'mn',e:'👑',n:'Minuet cung Son',by:'Petzold (Bach)',bpm:116,rh:[M1,M2,M1,M2].join(' '),lh:[ML1,ML2,ML1,ML2].join(' ')},
    {id:'od',e:'🎆',n:'Khúc hoan ca',by:'Beethoven',bpm:116,rh:OD+' '+OD,lh:ODL+' '+ODL},
    {id:'ag',e:'🕊️',n:'Amazing Grace',by:'Thánh ca',bpm:80,rh:AG+' '+AG,lh:AGL+' '+AGL},
    {id:'tw',e:'⭐',n:'Ngôi sao lấp lánh',by:'Dân ca / Mozart',bpm:104,rh:TW+' '+pnSh(TW,1),lh:TWL+' '+TWL},
    {id:'jb',e:'🔔',n:'Jingle Bells',by:'Pierpont',bpm:132,rh:JB+' '+JB,lh:JBL+' '+JBL},
    {id:'im',e:'💞',n:'Ngẫu hứng tình yêu',by:'Mỗi lần một khác',bpm:84,gen:pnImprov}]})();
function pnImprov(){const P=[['C3','E3','G3'],['G2','B2','D3'],['A2','C3','E3'],['F2','A2','C3'],['D3','F3','A3'],['E2','G#2','B2']],FORM=[0,1,2,3,0,1,3,1,2,3,0,1,4,1,0,0],SC=['G4','A4','B4','C5','D5','E5','F5','G5','A5','B5','C6'];
  const up=n=>n.replace(/\d$/,d=>+d+1),RY=[[1,1,1,1],[1.5,.5,2],[2,2],[.5,.5,1,2],[1,.5,.5,2],[3,1],[1,1,2],[.5,.5,.5,.5,2]];let rh=[],lh=[],ix=5;
  for(let b=0;b<32;b++){const ch=P[FORM[b%16]],[r,t,f]=ch;lh.push(`${r}:.5 ${f}:.5 ${up(r)}:.5 ${up(t)}:.5 ${up(f)}:.5 ${up(t)}:.5 ${up(r)}:.5 ${f}:.5`);
    const ct=ch.map(n=>n.replace(/\d$/,'')),end=b%4===3,ry=end?[3,1]:RY[Math.floor(Math.random()*RY.length)];let pos=0;
    ry.forEach((d,i)=>{if(end&&i===1){rh.push('r:1');return}ix=Math.max(0,Math.min(SC.length-1,ix+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));
      if(pos%2===0||d>=1.5){let best=ix,bd=9;SC.forEach((n,k)=>{if(ct.includes(n.replace(/\d$/,''))&&Math.abs(k-ix)<bd){bd=Math.abs(k-ix);best=k}});ix=best}
      rh.push(`${SC[ix]}${d>=2&&Math.random()<.4?'+'+SC[Math.max(0,ix-2)]:''}:${d}`);pos+=d})}
  return {rh:rh.join(' '),lh:lh.join(' ')+' C2+C3+G3+E4:4',tail:'C5+E5+G5:4'}}
function pnSong(s){const g=s.gen?s.gen():s,ev=[];const a=pnTrk(g.rh+(g.tail?' '+g.tail:''),0,ev),b=pnTrk(g.lh,1,ev);ev.sort((x,y)=>x[0]-y[0]);return {ev,len:Math.max(a,b)}}
function pnDur(s){if(s.gen)return '∞';if(!s._d)s._d=pnSong(s).len*60/s.bpm;const t=Math.round(s._d);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
/* ---------- tự chơi ---------- */
function pnPlay(id,o={}){const s=PNS.find(x=>x.id===id),c=actx();if(!s||!c)return;if(!sndOn()){toast('🔇 Âm thanh đang tắt — bật lại trong ⚙️ Cài đặt');return}
  pnStop(true);const sp=o.sp||PN.sp,spb=60/s.bpm/sp,sg=pnSong(s);let at=o.at||0;if(o.ep0)at=(Date.now()-o.ep0)/1000/spb;if(at<0)at=0;if(at>=sg.len-.5)return;
  Object.assign(PN,{song:s,ev:sg.ev,len:sg.len,spb,sp,t0:c.currentTime+.12-at*spb,ei:0,li:0,remote:!!o.remote,inst2:o.inst||null,ep0:o.ep0||Date.now()+120-at*spb*1000,by:o.by||S.me});
  while(PN.ei<PN.ev.length&&PN.ev[PN.ei][0]<at-.01)PN.ei++;PN.li=PN.ei;
  PN.tm=setInterval(pnSched,40);pnSched();muBgmHold();cancelAnimationFrame(PN.raf);PN.raf=requestAnimationFrame(pnFrame);pnChip();pnListUI();
  if(!o.remote){try{if(LV.me&&W.ready){bubble3D(LV.me,`🎹 ${s.n}`,2500);livePublish3D(true,true)}}catch(e){}}}
function pnSched(){const c=actx();if(!c||!PN.song)return;const now=c.currentTime,sp=PN.remote?pnSpace():{v:1,p:0};
  while(PN.ei<PN.ev.length){const e=PN.ev[PN.ei],T=PN.t0+e[0]*PN.spb;if(T>now+.3)break;if(T>=now-.06)pnNote(e[1],e[2]*PN.spb*.96,((e[3]?.6:.86)+(Math.random()-.5)*.08)*sp.v,T,undefined,sp.p);PN.ei++}
  if(PN.ei>=PN.ev.length&&now>PN.t0+PN.len*PN.spb+.8)pnEnd()}
function pnEnd(){const s=PN.song,rem=PN.remote;pnStop();if(rem||!s)return;if(PN.loop==='one')pnPlay(s.id);else if(PN.loop==='all'){const i=PNS.indexOf(s);pnPlay(PNS[(i+1)%PNS.length].id)}}
function pnStop(quiet){clearInterval(PN.tm);PN.tm=0;const was=!!PN.song&&!PN.remote;PN.song=null;PN.remote=false;PN.inst2=null;cancelAnimationFrame(PN.raf);PN.raf=0;
  document.querySelectorAll('.pk .on,.pk .lh').forEach(k=>k.classList.remove('on','lh'));const p=$('#pnProg');if(p)p.style.width='0';
  if(!quiet){pnChip();pnListUI();muBgmHold();if(was)try{livePublish3D(true,true)}catch(e){}}}
function pnFold(m){const lo=PN.lo,hi=lo+24;while(m<lo)m+=12;while(m>hi)m-=12;return m}
function pnFrame(){if(!PN.song){PN.raf=0;return}PN.raf=requestAnimationFrame(pnFrame);const c=actx(),cur=(c.currentTime-PN.t0)/PN.spb,kb=$('#pnKb');
  const p=$('#pnProg');if(p)p.style.width=Math.min(100,Math.max(0,cur/PN.len*100))+'%';const tt=$('#pnTime');if(tt){const a=Math.max(0,cur*PN.spb),b=PN.len*PN.spb,f=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');tt.textContent=`${f(a)} / ${PN.song.gen?'∞':f(b)}`}
  if(!kb)return;while(PN.li<PN.ev.length&&PN.ev[PN.li][0]+PN.ev[PN.li][2]<cur-8)PN.li++;const on={};
  for(let i=PN.li;i<PN.ev.length;i++){const e=PN.ev[i];if(e[0]>cur)break;if(cur<e[0]+Math.min(e[2],1.2)*.92){const k=pnFold(e[1]);on[k]=on[k]==='on'?'on':e[3]?'lh':'on'}}
  const key=JSON.stringify(on);if(key===PN.kbKey)return;PN.kbKey=key;kb.querySelectorAll('[data-m]').forEach(k=>{const v=on[k.dataset.m];k.classList.toggle('on',v==='on');k.classList.toggle('lh',v==='lh')})}
function pnChip(){let el=$('#pnChip');const s=PN.song,show=s&&!$('#pnKb');if(!show){if(el)el.hidden=true;return}
  if(!el){el=document.createElement('div');el.id='pnChip';el.className='pn-chip';el.innerHTML='<span></span><button aria-label="Dừng">⏹</button>';document.body.appendChild(el);
    el.querySelector('span').onclick=()=>openPiano(true);el.querySelector('button').onclick=e=>{e.stopPropagation();pnStop()}}
  el.hidden=false;el.querySelector('span').textContent=`🎹 ${PN.remote?nm(PN.by)+' đang chơi: ':''}${s.n}`}
/* ---------- bảng đàn ---------- */
function pnKbHtml(){const lo=PN.lo,WH=[0,2,4,5,7,9,11],SOL=['Đô','Rê','Mi','Fa','Son','La','Si'];let w='',b='',wi=0;
  for(let m=lo;m<=lo+24;m++){const pc=m%12,ix=WH.indexOf(pc);if(ix>=0){w+=`<button class="pk-w" data-m="${m}" aria-label="${SOL[ix]}"><span>${SOL[ix]}${pc===0?`<small>${m/12-1}</small>`:''}</span></button>`;wi++}
    else b+=`<button class="pk-b" data-m="${m}" aria-label="phím đen" style="left:${(wi*100/15-100/15*.31).toFixed(3)}%"></button>`}
  return `<div class="pk" id="pnKb">${w}${b}</div>`}
function pnHit(el,m){const v=.85;pnNote(m,.9,v);el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),160);
  bandOut(m,PN.inst,'🎵')}
/* gửi nốt cho người ấy: gom nhóm ≤300ms, kèm nhạc cụ từng nốt */
function bandOut(m,I,bub,delay){const now=performance.now();if(!PN.outT)PN.outT=now;PN.out.push([m,Math.round(now-PN.outT+(delay||0)),I]);clearTimeout(PN.outTm);
  if(PN.out.length>=16||now-PN.outT>300)pnFlush();else PN.outTm=setTimeout(pnFlush,140);
  if(bub&&now-(PN.bubT||0)>900&&LV.me&&W.ready){PN.bubT=now;try{bubble3D(LV.me,bub,700)}catch(e){}}}
function pnFlush(){if(!PN.out.length)return;PN.seq++;PN.pub={s:PN.seq,n:PN.out.slice(0,24),i:PN.inst,t:Date.now()};PN.out=[];PN.outT=0;
  try{if(typeof P2P!=='undefined'&&P2P.state==='open'&&p2pSend({k:'band',p:PN.pub})){if(Date.now()-(PN.fbT||0)>1500){PN.fbT=Date.now();livePublish3D(true,true)}}else livePublish3D(true,true)}catch(e){}}
/* phát nốt người ấy gửi (P2P hoặc Firebase) — bỏ bản trùng/cũ theo thời điểm gửi */
function pnRecvPub(pub){if(!pub||!pub.n||pub.t<=(PN.ptT||0))return;const first=PN.ptT==null;PN.ptT=pub.t;const hear=ls.get('pnHear',true)&&S.tab==='house';
  if(first&&Date.now()-pub.t>3000)return;if(!hear||!pnNear()||Date.now()-pub.t>6000)return;const sp=pnSpace();pub.n.forEach(([m,o,i])=>setTimeout(()=>pnNote(m,i==='drum'?.3:.8,.75*sp.v,0,i||pub.i,sp.p),o));pnHeard(pub.n[0]&&pub.n[0][2]||pub.i)}
(function(){if(typeof p2pRecv!=='function')return;const _r=p2pRecv;p2pRecv=function(m){if(m&&m.k==='band'){P2P.lastRecv=Date.now();pnRecvPub(m.p);return}_r(m)}})();
function pnBindKb(){const kb=$('#pnKb');if(!kb)return;const act={};const at=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('#pnKb [data-m]'):null};
  kb.addEventListener('pointerdown',e=>{e.preventDefault();try{kb.setPointerCapture(e.pointerId)}catch(x){}const k=at(e.clientX,e.clientY);act[e.pointerId]=k;if(k)pnHit(k,+k.dataset.m)});
  kb.addEventListener('pointermove',e=>{if(!(e.pointerId in act))return;const k=at(e.clientX,e.clientY);if(k&&k!==act[e.pointerId]){act[e.pointerId]=k;pnHit(k,+k.dataset.m)}});
  ['pointerup','pointercancel'].forEach(t=>kb.addEventListener(t,e=>{delete act[e.pointerId]}))}
function pnListUI(){document.querySelectorAll('#pnSongs [data-song]').forEach(b=>{const on=PN.song&&PN.song.id===b.dataset.song;b.classList.toggle('on',!!on);b.querySelector('i').textContent=on?'⏹':'▶️'});
  const t=$('#pnNow');if(t)t.innerHTML=PN.song?`<b>${PN.song.e} ${esc(PN.song.n)}</b> <span class="mu sm">${esc(PN.song.by)}${PN.remote?` · ${esc(nm(PN.by))} đang chơi`:''}</span>`:'<span class="mu sm">Chọn một bản bên dưới để đàn tự chơi trọn bài · phím hồng tay phải, xanh tay trái</span>'}
function openPiano(fromChip){if(LV.me&&W.ready&&!fromChip){LV.me.act='play';try{livePublish3D(true)}catch(e){}}const chip=(k,v,l,on)=>`<button class="chip ${on?'on':''}" data-${k}="${v}">${l}</button>`;
  openSheet('🎹 Đàn piano điện',`<div class="pn">
    <div class="g-chips">${Object.entries(PNI).map(([k,l])=>chip('pi',k,l,PN.inst===k)).join('')}</div>
    <div class="row pn-oct"><button class="btn ghost sm" data-oc="-12" aria-label="Hạ quãng tám">◀</button><span class="mu sm">Quãng ${PN.lo/12-1}–${PN.lo/12+1} · lướt ngón để vuốt phím</span><button class="btn ghost sm" data-oc="12" aria-label="Lên quãng tám">▶</button></div>
    ${pnKbHtml()}
    <div class="pn-now" id="pnNow"></div><div class="row pn-bar"><i class="pn-pg"><u id="pnProg"></u></i><span class="mu sm" id="pnTime"></span></div>
    <div class="g-chips">${[[.75,'🐢 0.75×'],[1,'1×'],[1.25,'🐇 1.25×']].map(([v,l])=>chip('sp',v,l,PN.sp===v)).join('')}${[['off','Không lặp'],['one','🔂 Lặp bài'],['all','🔁 Cả danh sách']].map(([v,l])=>chip('lp',v,l,PN.loop===v)).join('')}</div>
    <div class="pn-songs" id="pnSongs">${PNS.map(s=>`<button data-song="${s.id}"><b>${s.e}</b><span><b>${esc(s.n)}</b><small>${esc(s.by)} · ${pnDur(s)}</small></span><i>▶️</i></button>`).join('')}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="pnYt">🔎 Tìm bản piano trên YouTube</button><button class="btn ghost sm" id="pnMu">🎵 Nhạc YouTube</button>
      <label class="row sm" style="gap:6px"><input type="checkbox" id="pnHear" ${ls.get('pnHear',true)?'checked':''} style="width:auto"> Nghe tiếng đàn của người ấy khi đứng gần</label></div></div>`,b=>{
    pnBindKb();pnListUI();pnChip();if(PN.song&&!PN.raf)PN.raf=requestAnimationFrame(pnFrame);PN.kbKey='';
    b.querySelectorAll('[data-pi]').forEach(x=>x.onclick=()=>{PN.inst=x.dataset.pi;ls.set('pnInst',PN.inst);b.querySelectorAll('[data-pi]').forEach(y=>y.classList.toggle('on',y===x));pnNote(PN.lo+12,.8,.85)});
    b.querySelectorAll('[data-oc]').forEach(x=>x.onclick=()=>{PN.lo=Math.max(36,Math.min(72,PN.lo+ +x.dataset.oc));ls.set('pnLo',PN.lo);closeSheet();setTimeout(()=>openPiano(true),40)});
    b.querySelectorAll('[data-sp]').forEach(x=>x.onclick=()=>{PN.sp=+x.dataset.sp;b.querySelectorAll('[data-sp]').forEach(y=>y.classList.toggle('on',y===x));if(PN.song&&!PN.remote){const c=actx(),cur=(c.currentTime-PN.t0)/PN.spb;pnPlay(PN.song.id,{at:cur})}});
    b.querySelectorAll('[data-lp]').forEach(x=>x.onclick=()=>{PN.loop=x.dataset.lp;ls.set('pnLoop',PN.loop);b.querySelectorAll('[data-lp]').forEach(y=>y.classList.toggle('on',y===x))});
    b.querySelectorAll('[data-song]').forEach(x=>x.onclick=()=>{if(PN.song&&PN.song.id===x.dataset.song)pnStop();else pnPlay(x.dataset.song)});
    $('#pnYt').onclick=()=>{const q=(PN.song?PN.song.n+' '+PN.song.by:'piano thư giãn')+' piano';closeSheet();setTimeout(()=>openYT('search',q),60)};
    $('#pnMu').onclick=()=>{closeSheet();setTimeout(()=>openYT(),60)};$('#pnHear').onchange=e=>ls.set('pnHear',e.target.checked)})}
(function(){const _c=closeSheet;closeSheet=function(){const r=_c.apply(this,arguments);setTimeout(pnChip,30);return r}})();
/* ---------- người ấy nghe tiếng đàn ---------- */
(function(){const _ld=liveData;liveData=function(){const d=_ld();try{if(PN.pub&&Date.now()-PN.pub.t<2500)d.pn=PN.pub;if(PN.song&&!PN.remote)d.pa={id:PN.song.id,t0:Math.round(PN.ep0),sp:PN.sp,i:PN.inst};if(YT0.share&&YT0.vid)d.mu=1}catch(e){}return d}})();
function pnNear(){const me=LV.me,pt=LV.pt;return !!(me&&pt&&LV.ptPrev&&(pt.fl||0)===(me.fl||0)&&Math.hypot(pt.x-me.x,pt.z-me.z)<20)}
/* âm thanh không gian: càng gần càng to, lệch trái/phải theo hướng camera */
function pnSpace(){const me=LV.me,pt=LV.pt;if(!me||!pt)return {v:1,p:0};const dx=pt.x-me.x,dz=pt.z-me.z,d=Math.hypot(dx,dz);const v=Math.max(.12,Math.min(1,1.15-d/17));
  if(d<.8)return {v,p:0};const y=W.yaw||0,p=(dx*Math.cos(y)-dz*Math.sin(y))/d;return {v,p:Math.max(-.8,Math.min(.8,p*.8))}}
function pnHeard(i){const now=Date.now();if(now-(PN.hrdT||0)<60000&&PN.hrdI===i)return;PN.hrdT=now;PN.hrdI=i;const n={drum:'🥁 trống',guitar:'🎸 guitar',violin:'🎻 violin',flute:'🪈 sáo trúc',xylo:'🎶 mộc cầm'}[i]||'🎹 piano';
  toast(`🎶 ${nm(partner())} đang chơi ${n} gần bạn`);try{if(LV.pt&&W.ready)bubble3D(LV.pt,'🎶',1200)}catch(e){}}
(function(){const _ar=applyRemote3D;applyRemote3D=function(d,f){_ar(d,f);try{if(!d||d.w!==partner()||LV.ptPrev!==d)return;const hear=ls.get('pnHear',true)&&S.tab==='house';
  if(d.pn)pnRecvPub(d.pn);void hear;
  PN.ptPa=d.pa||null;const k=d.pa?d.pa.id+'|'+d.pa.t0:'';if(k!==PN.ptKey){PN.ptKey=k;if(!d.pa&&PN.remote)pnStop();else if(d.pa&&PN.remote)pnPlay(d.pa.id,{remote:1,ep0:d.pa.t0,sp:d.pa.sp,inst:d.pa.i,by:partner()})}}catch(e){}}})();
setInterval(()=>{const pa=PN.ptPa;if(!pa||PN.song||!ls.get('pnHear',true)||S.tab!=='house'||!pnNear())return;if(PN.ptDone===pa.id+'|'+pa.t0)return;PN.ptDone=pa.id+'|'+pa.t0;pnPlay(pa.id,{remote:1,ep0:pa.t0,sp:pa.sp,inst:pa.i,by:partner()})},1500);
setInterval(()=>{if(PN.remote&&(!pnNear()||S.tab!=='house'))pnStop()},2000);

/* ================= 🎵 NHẠC YOUTUBE ================= */
const YT0={p:null,ready:false,want:null,mode:'',list:'',q:[],qi:0,st:-1,vid:'',title:'',shuf:ls.get('muShuf',true),rep:ls.get('muRep','all'),share:false,follow:'',shufPend:false,tab:'now',res:[],lastPub:0};
function muList(){return ((S.state||{}).music||{}).lists||[]}
function muSaved(){return ((S.state||{}).music||{}).saved||[]}
function ytListId(u){const m=/[?&]list=([\w-]{10,})/.exec(String(u||''));return m?m[1]:(/^(PL|OL|UU|FL|RD)[\w-]{10,}$/.test(String(u||'').trim())?String(u).trim():'')}
function ytT(id){return (ls.get('ytT',{})||{})[id]||''}
function ytTSave(id,t){if(!id||!t)return;const o=ls.get('ytT',{})||{};if(o[id]===t)return;o[id]=t;const k=Object.keys(o);if(k.length>400)delete o[k[0]];ls.set('ytT',o)}
function ytOE(id,list){const u=list?`https://www.youtube.com/playlist?list=${list}`:`https://www.youtube.com/watch?v=${id}`;return fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(u)).then(r=>r.ok?r.json():null).catch(()=>null)}
function ytFetchT(id,list){if(ytT(id||list))return Promise.resolve(ytT(id||list));return ytOE(id,list).then(j=>{const t=j&&j.title||'';if(t)ytTSave(id||list,t);return t})}
function muFill(){const sp=[...document.querySelectorAll('#muBody [data-yid]')].filter(x=>!x.dataset.ok).slice(0,14);sp.forEach(x=>{x.dataset.ok=1;const id=x.dataset.yid;if(ytT(id)){x.textContent=ytT(id);return}ytFetchT(id).then(t=>{if(t)x.textContent=t})})}
function ytThumb(id){return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
function ytArt(){return S.mode==='artifact'}
function ytApi(cb){if(window.YT&&YT.Player)return cb();(YT0.cbs=YT0.cbs||[]).push(cb);if(YT0.loading)return;YT0.loading=true;const prev=window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady=()=>{try{prev&&prev()}catch(e){}(YT0.cbs||[]).splice(0).forEach(f=>{try{f()}catch(e){console.error(e)}})};
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{YT0.loading=false;toast('Không tải được YouTube — kiểm tra mạng rồi thử lại')};document.head.appendChild(s)}
function muMini(){let el=$('#muMini');if(el){el.hidden=false;return el}el=document.createElement('div');el.id='muMini';el.className='mu-mini'+(ls.get('muSm',false)?' sm':'');
  el.innerHTML=`<div class="mu-vw"><div id="muYT"></div></div><div class="mu-tt" id="muTitle">Đang tải YouTube…</div><i class="mu-pg"><u id="muProg"></u></i>
    <div class="mu-bar"><span class="mu-drag" title="Kéo để di chuyển">⠿</span><button data-mc="prev" aria-label="Bài trước">⏮</button><button data-mc="play" aria-label="Phát/Tạm dừng" id="muPlayB">⏸</button><button data-mc="next" aria-label="Bài sau">⏭</button><button data-mc="sm" aria-label="Thu nhỏ/Phóng to">⤡</button><button data-mc="open" aria-label="Mở danh sách">☰</button><button data-mc="x" aria-label="Tắt nhạc">✕</button></div>`;
  document.body.appendChild(el);const pos=ls.get('muPos',null);if(pos){el.style.left=pos[0]+'px';el.style.top=pos[1]+'px';el.style.right='auto'}
  el.querySelectorAll('[data-mc]').forEach(b=>b.onclick=e=>{e.stopPropagation();const k=b.dataset.mc;if(k==='prev')muPrev();else if(k==='next')muNext();else if(k==='play')muToggle();else if(k==='open')openYT();else if(k==='x')muClose();
    else{el.classList.toggle('sm');ls.set('muSm',el.classList.contains('sm'));muClamp()}});
  const dg=el.querySelector('.mu-drag');let st=null;dg.addEventListener('pointerdown',e=>{e.preventDefault();const r=el.getBoundingClientRect();st={dx:e.clientX-r.left,dy:e.clientY-r.top};try{dg.setPointerCapture(e.pointerId)}catch(x){}});
  dg.addEventListener('pointermove',e=>{if(!st)return;el.style.left=(e.clientX-st.dx)+'px';el.style.top=(e.clientY-st.dy)+'px';el.style.right='auto';muClamp()});
  ['pointerup','pointercancel'].forEach(t=>dg.addEventListener(t,()=>{if(!st)return;st=null;const r=el.getBoundingClientRect();ls.set('muPos',[Math.round(r.left),Math.round(r.top)])}));return el}
function muClamp(){const el=$('#muMini');if(!el||el.style.right!=='auto')return;const r=el.getBoundingClientRect(),x=Math.max(4,Math.min(innerWidth-r.width-4,r.left)),y=Math.max(4,Math.min(innerHeight-r.height-60,r.top));el.style.left=x+'px';el.style.top=y+'px'}
addEventListener('resize',muClamp);
function ytPlayer(cb){if(ytArt()){toast('Bản chạy trong Claude không phát YouTube trong trang — mở app trên điện thoại (GitHub Pages) để nghe');return}muMini();if(YT0.p&&YT0.ready)return cb(YT0.p);YT0.want=cb;if(YT0.p)return;
  ytApi(()=>{if(YT0.p)return;const pv={playsinline:1,rel:0,modestbranding:1,iv_load_policy:3};if(/^https?:/.test(location.origin))pv.origin=location.origin;
    YT0.p=new YT.Player('muYT',{width:'100%',height:'100%',playerVars:pv,events:{onReady:()=>{YT0.ready=true;try{YT0.p.setVolume(ls.get('muVol',85))}catch(e){}const w=YT0.want;YT0.want=null;w&&w(YT0.p)},onStateChange:ytState,onError:ytErr}})})}
function muPlayList(list,o={}){ytPlayer(p=>{YT0.mode='list';YT0.list=list;YT0.shufPend=o.shuf!=null?o.shuf:YT0.shuf;YT0.title='';p.loadPlaylist({list,listType:'playlist',index:o.idx||0,startSeconds:o.pos||0});muTitle('Đang mở playlist…');
  ytFetchT('',list).then(t=>{if(t)YT0.listN=t});if(!o.quiet)toast('🎵 Đang mở playlist')})}
function muPlayVid(id,q,o={}){ytPlayer(p=>{YT0.mode='q';YT0.list='';YT0.q=q&&q.length?q:[id];YT0.qi=Math.max(0,YT0.q.indexOf(id));YT0.title=ytT(id);YT0.vid=id;p.loadVideoById({videoId:id,startSeconds:o.pos||0});muTitle(ytT(id)||'Đang tải…')})}
function muToggle(){const p=YT0.p;if(!p||!YT0.ready)return;if(YT0.st===1)p.pauseVideo();else p.playVideo()}
function muNext(auto){const p=YT0.p;if(!p||!YT0.ready)return;if(!auto&&YT0.follow){YT0.follow='';toast('Đã thôi nghe theo người ấy')}
  if(YT0.mode==='list'){YT0.title='';p.nextVideo();return}if(!YT0.q.length)return;let i=YT0.qi+1;if(YT0.shuf&&YT0.q.length>2){do{i=Math.floor(Math.random()*YT0.q.length)}while(i===YT0.qi)}
  if(i>=YT0.q.length){if(auto&&YT0.rep==='off')return;i=0}YT0.qi=i;YT0.title=ytT(YT0.q[i]);p.loadVideoById(YT0.q[i]);muTitle(YT0.title||'Đang tải…')}
function muPrev(){const p=YT0.p;if(!p||!YT0.ready)return;if(YT0.follow){YT0.follow='';toast('Đã thôi nghe theo người ấy')}if(YT0.mode==='list'){YT0.title='';p.previousVideo();return}if(!YT0.q.length)return;YT0.qi=(YT0.qi-1+YT0.q.length)%YT0.q.length;YT0.title=ytT(YT0.q[YT0.qi]);p.loadVideoById(YT0.q[YT0.qi])}
function muClose(){try{YT0.p&&YT0.p.destroy()}catch(e){}Object.assign(YT0,{p:null,ready:false,st:-1,vid:'',title:'',mode:'',follow:''});if(YT0.share)muShare(false);const el=$('#muMini');if(el)el.remove();muBgmHold();muRender()}
function muTitle(t){const el=$('#muTitle');if(el)el.textContent=t||'…'}
function ytState(e){const p=YT0.p;YT0.st=e.data;if(e.data===1)YT0.errN=0;if(e.data===1||e.data===2){try{const d=p.getVideoData();if(d&&d.video_id){YT0.vid=d.video_id;if(d.title){YT0.title=d.title;ytTSave(d.video_id,d.title)}}}catch(x){}}
  if(e.data===1&&YT0.mode==='list'){try{p.setLoop(YT0.rep!=='off')}catch(x){}if(YT0.shufPend){YT0.shufPend=false;try{const n=(p.getPlaylist()||[]).length;p.setShuffle(true);if(n>1)p.playVideoAt(Math.floor(Math.random()*n))}catch(x){}}}
  if(e.data===0){if(YT0.rep==='one'){p.seekTo(0,true);p.playVideo()}else if(YT0.mode==='q')muNext(true)}
  const b=$('#muPlayB');if(b)b.textContent=e.data===1||e.data===3?'⏸':'▶️';muTitle(YT0.title||(e.data===3?'Đang tải…':''));muBgmHold();if(YT0.share)muPub();muRender(true)}
function ytErr(e){YT0.errN=(YT0.errN||0)+1;const c=e.data,m=c===101||c===150?'Chủ kênh không cho phát bài này trong ứng dụng khác':c===100?'Video/playlist không tồn tại hoặc đang để riêng tư':c===2?'Link YouTube không hợp lệ':'YouTube báo lỗi phát';
  const more=YT0.mode==='list'||YT0.q.length>1;if(more&&YT0.errN>10){toast('⚠️ Nhiều bài liên tiếp không phát được trong app — thử playlist khác hoặc mở bằng YouTube');YT0.errN=0;return}
  if(Date.now()-(YT0.errT||0)>8000){YT0.errT=Date.now();toast('⚠️ '+m+(more?' — tự chuyển bài':''))}if(more)setTimeout(()=>muNext(true),700)}
setInterval(()=>{const p=YT0.p;if(!p||!YT0.ready)return;try{const t=p.getCurrentTime()||0,d=p.getDuration()||0,u=$('#muProg');if(u)u.style.width=(d?t/d*100:0)+'%';const n=$('#muNowT');if(n)n.textContent=`${cinFmt(t)} / ${cinFmt(d)}`;
  if(YT0.share&&YT0.st===1&&Date.now()-YT0.lastPub>20000)muPub()}catch(e){}},1000);
/* nhạc nền tạm nghỉ khi đang phát YouTube hoặc đàn tự chơi */
function muBgmHold(){const busy=YT0.st===1||YT0.st===3||!!PN.song||(typeof GT!=='undefined'&&GT.on)||(typeof DB!=='undefined'&&!!DB.on);if(busy){if(SND.bgm){clearTimeout(SND.bgm);SND.bgm=null;PN.held=1}}else if(PN.held){PN.held=0;if(ls.get('bgm',false)&&!SND.bgm)bgmToggle(true)}}
/* ---------- 🎧 nghe cùng ---------- */
function muShare(on){YT0.share=on;if(on){muPub(true);sendNote(`🎧 ${nm(S.me)} mời bạn nghe nhạc cùng: ${YT0.title||'một bài hát'} — mở app để bấm “Nghe cùng”`);toast(`🎧 Đã mời ${nm(partner())} nghe cùng`)}
  else setState({music:{now:{on:0,by:S.me,t:Date.now()}}},{silent:true});muRender(true)}
function muPub(first){const p=YT0.p;if(!p||!YT0.ready||!YT0.vid)return;YT0.lastPub=Date.now();let pos=0,idx=0;try{pos=p.getCurrentTime()||0;idx=p.getPlaylistIndex()||0}catch(e){}
  setState({music:{now:{on:1,by:S.me,vid:YT0.vid,list:YT0.mode==='list'?YT0.list:'',idx,pos:Math.round(pos*10)/10,t:Date.now(),play:YT0.st===1||YT0.st===3?1:0,n:YT0.title||'',k:first?uid():(((S.state.music||{}).now||{}).k||uid())}}},{silent:true})}
function muNow(){return ((S.state||{}).music||{}).now||{}}
function muJoin(){const n=muNow();if(!n.on||!n.vid)return;YT0.follow=n.by;YT0.share=false;const pos=n.pos+(n.play?(Date.now()-n.t)/1000:0);
  if(n.list)muPlayList(n.list,{idx:n.idx,pos,shuf:false,quiet:true});else muPlayVid(n.vid,[n.vid],{pos});YT0.fk=n.t;toast(`🎧 Đang nghe cùng ${nm(n.by)}`)}
setInterval(()=>{if(!S.state||!S.me)return;const n=muNow(),pt=partner();if(!n.by||n.by!==pt)return;
  if(YT0.follow===pt){if(!n.on){YT0.follow='';toast(`🎧 ${nm(pt)} đã thôi chia sẻ nhạc`);return}const p=YT0.p;if(!p||!YT0.ready||n.t===YT0.fk)return;YT0.fk=n.t;
    const pos=n.pos+(n.play?(Date.now()-n.t)/1000:0);try{if(n.vid!==YT0.vid){if(n.list&&n.list===YT0.list)p.playVideoAt(n.idx);else if(n.list)muPlayList(n.list,{idx:n.idx,pos,shuf:false,quiet:true});else{YT0.vid=n.vid;YT0.title=n.n||ytT(n.vid);YT0.q=[n.vid];YT0.qi=0;p.loadVideoById({videoId:n.vid,startSeconds:pos})}}
      else{if(Math.abs((p.getCurrentTime()||0)-pos)>4)p.seekTo(pos,true);if(n.play&&YT0.st!==1)p.playVideo();if(!n.play&&YT0.st===1)p.pauseVideo()}}catch(e){}return}
  if(n.on&&n.vid&&Date.now()-n.t<15*60e3&&n.k&&ls.get('muInvSeen','')!==n.k&&!document.getElementById('scrim')&&!ytArt()){ls.set('muInvSeen',n.k);
    openSheet('🎧 Mời nghe nhạc cùng',`<div class="mu-inv"><img src="${ytThumb(n.vid)}" alt=""><div><b>${esc(nm(pt))} đang nghe</b><div>${esc(n.n||'một bài trên YouTube')}</div></div></div>
      <div class="row" style="gap:8px"><button class="btn" id="muJ" style="flex:1">🎧 Nghe cùng</button><button class="btn ghost" id="muJx" style="flex:1">Để sau</button></div>`,()=>{$('#muJ').onclick=()=>{closeSheet();muJoin()};$('#muJx').onclick=closeSheet});try{sfx('msg')}catch(e){}}},2500);
/* ---------- bảng 🎵 nhạc ---------- */
function muAdd(u,name){const id=ytId(u),list=ytListId(u);if(!id&&!list){toast('Chưa nhận ra link — dán link playlist (có “list=”) hoặc link video YouTube');return false}
  if(list){const L=muList();if(L.some(x=>x.ref===list))return toast('Playlist này đã có trong danh sách'),false;const it={id:uid(),k:'list',ref:list,v:id||'',n:(name||'').trim().slice(0,60),by:S.me,t:Date.now()};
    setState({music:{lists:[it,...L].slice(0,30)}},{silent:true});ytOE('',list).then(j=>{if(!j)return;const vm=/vi\/([\w-]{11})\//.exec(j.thumbnail_url||'');setState({music:{lists:muList().map(x=>x.id===it.id?{...x,n:x.n||(j.title||'').slice(0,60),v:x.v||(vm?vm[1]:'')}:x)}},{silent:true});muRender()});
    if(!ls.get('muDef',''))ls.set('muDef',list);toast('📜 Đã lưu playlist');return true}
  const sv=muSaved();if(!sv.includes(id))setState({music:{saved:[id,...sv].slice(0,200)}},{silent:true});ytFetchT(id).then(()=>muRender());toast('💾 Đã lưu bài');return true}
function openYT(tab,q){if(tab)YT0.tab=tab;if(q!=null)YT0.q0=q;openSheet('🎵 Nhạc YouTube','<div id="muBody" class="mu"></div>',()=>muRender())}
function muRender(soft){const b=$('#muBody');if(!b)return;if(soft&&YT0.tab!=='now')return;const pt=partner(),T=YT0.tab;
  let h=ytArt()?`<div class="card flat sm">ℹ️ Bản chạy trong Claude không phát YouTube trong trang. Mở app trên điện thoại (GitHub Pages / app đã cài) để nghe; ở đây vẫn lưu playlist và mở bài trên YouTube được.</div>`:'';
  h+=`<div class="g-chips">${[['now','▶️ Đang phát'],['lists','📜 Playlist'],['search','🔎 Tìm bài']].map(([k,l])=>`<button class="chip ${T===k?'on':''}" data-mt="${k}">${l}</button>`).join('')}</div>`;
  const n=muNow(),inv=n.on&&n.by===pt&&n.vid&&Date.now()-n.t<15*60e3&&YT0.follow!==pt?`<div class="mu-inv"><img src="${ytThumb(n.vid)}" alt=""><div class="sp"><b>🎧 ${esc(nm(pt))} đang nghe</b><div class="sm">${esc(n.n||'')}</div></div><button class="btn sm" data-mj="1">Nghe cùng</button></div>`:'';
  if(T==='now'){const p=YT0.p&&YT0.ready;h+=inv;
    if(!p)h+=`<div class="cin-empty">🎵<b>Chưa phát bài nào</b><span class="mu sm">Dán link playlist YouTube hay nghe của bạn ở tab 📜 Playlist, hoặc tìm bài ở 🔎 Tìm bài.</span></div>
      <div class="row" style="gap:6px">${muDefRef()?`<button class="btn" data-mdef="1" style="flex:1">▶️ Phát playlist mặc định</button>`:''}<button class="btn ghost" data-mt="lists" style="flex:1">📜 Thêm playlist</button></div>`;
    else{const vid=YT0.vid;let ids=[];try{ids=YT0.mode==='list'?(YT0.p.getPlaylist()||[]):YT0.q}catch(e){}const ci=YT0.mode==='list'?(()=>{try{return YT0.p.getPlaylistIndex()}catch(e){return -1}})():YT0.qi;
      h+=`<div class="mu-now">${vid?`<img src="${ytThumb(vid)}" alt="">`:''}<div class="sp"><b>${esc(YT0.title||'Đang tải…')}</b><div class="mu sm">${YT0.mode==='list'?'📜 '+esc(YT0.listN||'Playlist'):'🎵 Bài lẻ'} · <span id="muNowT"></span>${YT0.follow?` · 🎧 nghe theo ${esc(nm(YT0.follow))}`:''}</div></div></div>
      <div class="row mu-ctl"><button class="btn ghost" data-mc2="prev">⏮</button><button class="btn" data-mc2="play">${YT0.st===1?'⏸ Tạm dừng':'▶️ Phát'}</button><button class="btn ghost" data-mc2="next">⏭</button></div>
      <div class="g-chips"><button class="chip ${YT0.shuf?'on':''}" data-msh="1">🔀 Trộn bài</button>${[['off','Không lặp'],['all','🔁 Lặp danh sách'],['one','🔂 Lặp 1 bài']].map(([k,l])=>`<button class="chip ${YT0.rep===k?'on':''}" data-mrp="${k}">${l}</button>`).join('')}</div>
      <label class="row sm" style="gap:8px">🔊<input type="range" id="muVol" min="0" max="100" value="${ls.get('muVol',85)}" style="flex:1"></label>
      <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ${YT0.share?'':'mint'} sm" data-msr="1">${YT0.share?'🎧 Đang chia sẻ — tắt':`🎧 Mời ${esc(nm(pt))} nghe cùng`}</button>${vid?`<button class="btn ghost sm" data-msv="${vid}">💾 Lưu bài này</button><a class="btn ghost sm" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${vid}">↗️ Mở YouTube</a>`:''}</div>
      ${ids.length>1?`<div class="lbl">Danh sách phát (${ids.length})</div><div class="mu-q">${ids.slice(0,80).map((id,i)=>`<button data-mqi="${i}" class="${i===ci?'on':''}"><img src="${ytThumb(id)}" alt="" loading="lazy"><span data-yid="${id}">${esc(ytT(id)||'Bài '+(i+1))}</span></button>`).join('')}</div>`:''}<div class="mu sm">Một số bài bị hãng đĩa chặn phát trong ứng dụng khác — trình phát tự bỏ qua.</div>`}}
  else if(T==='lists'){const L=muList(),sv=muSaved(),def=muDefRef();h+=inv+`<form id="muF" class="dv-form"><input id="muU" placeholder="Dán link playlist hoặc video YouTube…" enterkeyhint="done"><input id="muN" placeholder="Đặt tên (không bắt buộc)" maxlength="60"><button class="btn" type="submit">➕ Lưu vào nhạc của hai đứa</button></form>
    <details class="sm mu-help"><summary>Cách lấy link playlist hay nghe</summary><ol><li>Mở app YouTube → <b>Bạn/Thư viện</b> → chọn playlist.</li><li>Bấm <b>⋮</b> hoặc <b>Chia sẻ</b> → <b>Sao chép đường liên kết</b>.</li><li>Dán vào ô trên. Playlist cần để <b>Công khai</b> hoặc <b>Không công khai</b> (playlist Riêng tư và “Video đã thích” YouTube không cho phát trong app khác).</li></ol></details>
    <div class="pr-list">${L.map(x=>`<div class="pr-row mu-row"><img src="${x.v?ytThumb(x.v):''}" alt="" onerror="this.style.visibility='hidden'"><div class="sp"><b>${esc(x.n||'Playlist')}</b><div class="mu sm">${esc(nm(x.by))}${def===x.ref?' · ⭐ mặc định':''}</div></div>
      <button class="btn sm" data-mpl="${x.ref}" aria-label="Phát">▶️</button><button class="btn ghost sm" data-mdf="${x.ref}" aria-label="Đặt mặc định">${def===x.ref?'⭐':'☆'}</button><button class="btn ghost sm" data-mdl="${x.id}" aria-label="Xoá">🗑️</button></div>`).join('')||'<div class="mu sm">Chưa có playlist nào.</div>'}</div>
    ${(()=>{const m=(S.songs||[]).filter(x=>ytId(x.url));return m.length?`<div class="lbl">💞 Bài hát kỷ niệm của hai đứa (${m.length})</div><div class="mu-q">${m.slice(0,40).map(x=>`<button data-mmem="${ytId(x.url)}"><img src="${ytThumb(ytId(x.url))}" alt="" loading="lazy"><span>${esc(x.title||'Bài hát')}</span></button>`).join('')}</div>`:''})()}
    ${sv.length?`<div class="lbl">💾 Bài đã lưu (${sv.length})</div><div class="row" style="gap:6px"><button class="btn ghost sm" data-msq="0">▶️ Phát tất cả</button><button class="btn ghost sm" data-msq="1">🔀 Trộn</button></div><div class="mu-q">${sv.slice(0,60).map(id=>`<button data-mvs="${id}"><img src="${ytThumb(id)}" alt="" loading="lazy"><span data-yid="${id}">${esc(ytT(id)||'Bài đã lưu')}</span><i data-mvx="${id}" aria-label="Bỏ lưu">✕</i></button>`).join('')}</div>`:''}
    <label class="row sm" style="gap:8px;flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="muAuto" ${ls.get('muAuto',false)?'checked':''} style="width:auto"> 🎮 Dùng playlist ⭐ mặc định làm nhạc nền game (tự phát, trộn bài khi vào nhà 3D)</label>`}
  else{const key=ls.get('ytKey',''),q=YT0.q0||'';h+=`<form id="muS" class="row" style="flex-wrap:nowrap;gap:6px"><input id="muQ" placeholder="Tên bài hát, ca sĩ…" value="${esc(q)}" enterkeyhint="search"><button class="btn" type="submit">🔎</button></form>
    <div class="g-chips">${['Piano thư giãn','Lofi chill','Nhạc tình yêu','Acoustic cover','Nhạc Trịnh','Nhạc không lời'].map(x=>`<button class="chip" data-mq="${esc(x)}">${x}</button>`).join('')}</div>
    ${key?`<div class="g-chips"><button class="chip ${YT0.st0!=='playlist'?'on':''}" data-mst="video">🎵 Bài hát</button><button class="chip ${YT0.st0==='playlist'?'on':''}" data-mst="playlist">📜 Playlist</button></div><div class="pr-list" id="muRes">${YT0.res.map(muResHtml).join('')}</div>`
      :`<div class="card flat sm">Tìm thẳng trên YouTube: bấm 🔎 → YouTube mở ra → chọn bài → <b>Chia sẻ → Sao chép đường liên kết</b> → quay lại đây bấm <b>📋 Dán link & phát</b>.</div>`}
    <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn ghost sm" id="muPaste">📋 Dán link & phát</button><input id="muPU" placeholder="…hoặc dán link vào đây" style="flex:1;min-width:150px"></div>
    <details class="sm mu-help" ${key?'':''}><summary>${key?'🔑 Đã gắn khoá API YouTube (tìm ngay trong app)':'🔑 Tìm ngay trong app (tuỳ chọn): gắn khoá API YouTube'}</summary>
      <ol><li>Vào <b>console.cloud.google.com</b> → tạo dự án (miễn phí).</li><li>“API và dịch vụ” → “Thư viện” → bật <b>YouTube Data API v3</b>.</li><li>“Thông tin xác thực” → “Tạo thông tin xác thực” → <b>Khoá API</b> → sao chép.</li><li>Dán vào ô dưới. Khoá chỉ lưu trên máy này, không gửi lên máy chủ của app; mỗi ngày tìm được khoảng 100 lần miễn phí.</li></ol>
      <div class="row" style="gap:6px"><input id="muKey" placeholder="AIza…" value="${esc(key)}" autocomplete="off" style="flex:1"><button class="btn sm" id="muKeyS">Lưu</button></div></details>`}
  b.innerHTML=h;muBind(b);setTimeout(muFill,50);try{const p=YT0.p,d=p&&YT0.ready&&p.getDuration&&p.getDuration(),n2=$('#muNowT');if(n2&&d)n2.textContent=`${cinFmt(p.getCurrentTime()||0)} / ${cinFmt(d)}`}catch(e){}}
function muResHtml(r){return `<div class="pr-row mu-row"><img src="${esc(r.th)}" alt="" loading="lazy"><div class="sp"><b>${esc(r.n)}</b><div class="mu sm">${esc(r.ch)}${r.t==='playlist'?' · 📜 playlist':''}</div></div><button class="btn sm" data-mrp2="${r.id}" data-mrt="${r.t}">▶️</button><button class="btn ghost sm" data-mrs="${r.id}" data-mrt="${r.t}" aria-label="Lưu">💾</button></div>`}
function muDefRef(){const d=ls.get('muDef','');if(d&&muList().some(x=>x.ref===d))return d;const L=muList();return L.length?L[0].ref:''}
function muBind(b){const on=(sel,f)=>b.querySelectorAll(sel).forEach(x=>x.onclick=e=>{e.preventDefault();f(x,e)});
  on('[data-mt]',x=>{YT0.tab=x.dataset.mt;muRender()});on('[data-mj]',()=>muJoin());on('[data-mdef]',()=>muPlayList(muDefRef(),{}));
  on('[data-mc2]',x=>{const k=x.dataset.mc2;k==='prev'?muPrev():k==='next'?muNext():muToggle();setTimeout(()=>muRender(),400)});
  on('[data-msh]',()=>{YT0.shuf=!YT0.shuf;ls.set('muShuf',YT0.shuf);try{if(YT0.mode==='list')YT0.p.setShuffle(YT0.shuf)}catch(e){}muRender()});
  on('[data-mrp]',x=>{YT0.rep=x.dataset.mrp;ls.set('muRep',YT0.rep);try{if(YT0.mode==='list')YT0.p.setLoop(YT0.rep!=='off')}catch(e){}muRender()});
  on('[data-msr]',()=>muShare(!YT0.share));on('[data-msv]',x=>{muAdd('https://youtu.be/'+x.dataset.msv)});
  on('[data-mqi]',x=>{const i=+x.dataset.mqi;try{if(YT0.mode==='list')YT0.p.playVideoAt(i);else{YT0.qi=i;YT0.p.loadVideoById(YT0.q[i])}}catch(e){}setTimeout(()=>muRender(),500)});
  on('[data-mpl]',x=>{muPlayList(x.dataset.mpl,{});setTimeout(()=>{YT0.tab='now';muRender()},300)});on('[data-mdf]',x=>{ls.set('muDef',x.dataset.mdf);toast('⭐ Đã đặt làm playlist mặc định');muRender()});
  on('[data-mdl]',x=>{if(x.dataset.c!=='1'){x.dataset.c='1';x.textContent='Xoá?';return}setState({music:{lists:muList().filter(y=>y.id!==x.dataset.mdl)}},{silent:true});muRender()});
  on('[data-msq]',x=>{const sv=muSaved();if(!sv.length)return;const q=x.dataset.msq==='1'?[...sv].sort(()=>Math.random()-.5):sv;muPlayVid(q[0],q);YT0.tab='now';setTimeout(()=>muRender(),300)});
  on('[data-mvs]',(x,e)=>{if(e.target.dataset.mvx){setState({music:{saved:muSaved().filter(y=>y!==e.target.dataset.mvx)}},{silent:true});muRender();return}const sv=muSaved();muPlayVid(x.dataset.mvs,sv);YT0.tab='now';setTimeout(()=>muRender(),300)});
  on('[data-mmem]',x=>{const ids=(S.songs||[]).map(y=>ytId(y.url)).filter(Boolean);muPlayVid(x.dataset.mmem,ids);YT0.tab='now';setTimeout(()=>muRender(),300)});
  on('[data-mq]',x=>{$('#muQ').value=x.dataset.mq;muSearch(x.dataset.mq)});on('[data-mst]',x=>{YT0.st0=x.dataset.mst;const q=$('#muQ').value.trim();if(q)muSearch(q);else muRender()});
  on('[data-mrp2]',x=>{x.dataset.mrt==='playlist'?muPlayList(x.dataset.mrp2,{}):muPlayVid(x.dataset.mrp2,YT0.res.filter(r=>r.t==='video').map(r=>r.id))});
  on('[data-mrs]',x=>muAdd(x.dataset.mrt==='playlist'?'https://www.youtube.com/playlist?list='+x.dataset.mrs:'https://youtu.be/'+x.dataset.mrs));
  const f=$('#muF');if(f)f.onsubmit=e=>{e.preventDefault();if(muAdd($('#muU').value,$('#muN').value))setTimeout(()=>muRender(),80)};
  const vol=$('#muVol');if(vol)vol.oninput=e=>{ls.set('muVol',+e.target.value);try{YT0.p.setVolume(+e.target.value)}catch(x){}};
  const au=$('#muAuto');if(au)au.onchange=e=>{ls.set('muAuto',e.target.checked);if(e.target.checked&&!muDefRef())toast('Thêm một playlist trước nhé')};
  const s=$('#muS');if(s)s.onsubmit=e=>{e.preventDefault();muSearch($('#muQ').value.trim())};
  const ps=$('#muPaste');if(ps)ps.onclick=async()=>{let t=($('#muPU').value||'').trim();if(!t){try{t=await navigator.clipboard.readText()}catch(e){}}if(!t){toast('Dán link vào ô bên cạnh rồi bấm lại');$('#muPU').focus();return}muPlayLink(t)};
  const pu=$('#muPU');if(pu)pu.onchange=()=>{if(pu.value.trim())muPlayLink(pu.value.trim())};
  const ks=$('#muKeyS');if(ks)ks.onclick=()=>{ls.set('ytKey',$('#muKey').value.trim());toast($('#muKey').value.trim()?'🔑 Đã lưu khoá trên máy này':'Đã gỡ khoá');muRender()}}
function muPlayLink(t){const id=ytId(t),list=ytListId(t);if(!id&&!list){toast('Chưa nhận ra link YouTube');return}if(ytArt()){window.open(t,'_blank','noopener');return}
  if(list)muPlayList(list,{idx:0});else muPlayVid(id,[id]);YT0.tab='now';setTimeout(()=>muRender(),400)}
async function muSearch(q){if(!q)return;YT0.q0=q;const key=ls.get('ytKey','');if(!key){window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q),'_blank','noopener');toast('Chọn bài trên YouTube → Chia sẻ → Sao chép link → quay lại bấm 📋 Dán link');return}
  const tp=YT0.st0==='playlist'?'playlist':'video',r=$('#muRes');if(r)r.innerHTML='<div class="mu sm">Đang tìm…</div>';
  try{const j=await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&type=${tp}${tp==='video'?'&videoEmbeddable=true':''}&q=${encodeURIComponent(q)}&key=${encodeURIComponent(key)}`).then(x=>x.json());
    if(j.error)throw new Error(j.error.message||'lỗi');const dec=s=>{const t=document.createElement('textarea');t.innerHTML=s;return t.value};
    YT0.res=(j.items||[]).map(it=>({id:it.id.videoId||it.id.playlistId,t:tp,n:dec(it.snippet.title),ch:dec(it.snippet.channelTitle||''),th:((it.snippet.thumbnails||{}).medium||{}).url||''})).filter(x=>x.id);
    YT0.res.forEach(x=>{if(x.t==='video')ytTSave(x.id,x.n)});if(YT0.tab==='search')muRender()}catch(e){if(r)r.innerHTML=`<div class="mu sm">⚠️ Không tìm được: ${esc(e.message||'')}. Kiểm tra khoá API.</div>`}}
/* nhạc nền game = playlist mặc định: tự bật ở lần chạm đầu tiên khi vào nhà 3D (trình duyệt chỉ cho phát nhạc sau khi chạm) */
document.addEventListener('pointerdown',()=>{if(YT0.autoDone||!ls.get('muAuto',false)||ytArt()||S.tab!=='house'||!W.ready||YT0.p)return;const d=muDefRef();if(!d)return;YT0.autoDone=true;muPlayList(d,{shuf:true,quiet:true})},true);
/* ---------- lối vào ---------- */
(function(){const _h=hud;hud=function(k,e){_h(k,e);if(k!=='more')return;const g=document.querySelector('.sheet .ixg');if(!g)return;
  [['🎵','Nhạc YouTube',()=>openYT()],['🎹','Đàn piano tự chơi',()=>openPiano()]].forEach(([ic,l,f])=>{const bt=document.createElement('button');bt.className='btn ghost';bt.innerHTML=`<b style="font-size:26px">${ic}</b>${l}`;bt.onclick=()=>{closeSheet();setTimeout(f,60)};g.appendChild(bt)})}})();
document.addEventListener('DOMContentLoaded',()=>{const _p=prefsHtml,_b=bindPrefs;
  prefsHtml=function(){return _p().replace(/(<label class="row sm"><input type="checkbox" id="pBgm"[^]*?<\/label>)/,'$1<button class="btn ghost sm" id="pMusic">🎵 Nhạc YouTube & 🎹 piano tự chơi</button>')};
  bindPrefs=function(){_b();const e=$('#pMusic');if(e)e.onclick=()=>{closeSheet&&closeSheet();setTimeout(()=>openYT(),60)}}});
W.extraInter=W.extraInter||[];W.extraInter.push(()=>LV.me&&LV.me.fl===0&&LV.me.z<-14&&LV.me.z>-23&&LV.me.x<-5.5?[{id:'mu_kara',x:-12.4,z:-16.2,fl:0,r:1.3,label:()=>'Hát karaoke theo YouTube',icon:'🎙️',act:()=>openYT('search','karaoke ')}]:[]);
/* “Nhạc của hai đứa” cũ: thêm nút mở trình phát; bài có link YouTube phát thẳng trong app */
(function(){const _o=openMusic;openMusic=function(){_o.apply(this,arguments);setTimeout(()=>{const f=$('#fSo');if(!f||$('#soYT'))return;const ids=(S.songs||[]).map(x=>ytId(x.url)).filter(Boolean);const d=document.createElement('div');d.className='row';d.style.gap='6px';
  d.innerHTML=`<button class="btn mint sm" id="soYT">🎵 Mở trình phát YouTube</button>${ids.length?`<button class="btn ghost sm" id="soAll">▶️ Phát ${ids.length} bài kỷ niệm</button>`:''}`;f.before(d);
  $('#soYT').onclick=()=>{closeSheet();setTimeout(()=>openYT(),60)};const a=$('#soAll');if(a)a.onclick=()=>{closeSheet();muPlayVid(ids[0],ids)}},30)}})();
