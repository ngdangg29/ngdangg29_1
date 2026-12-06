/* ================= 4.38 (F): 22 trò cờ bàn & chiến thuật MỚI =================
   Cờ chặn · Cờ sao tám cánh · Cờ bát giác · Hổ bắt dê · Alquerque · Kono · Đạo · Neutron · Seega · Cờ kẹp · Đua tốt · Quixo ·
   Thả & rút 4 liền · Thỏ chạy chó đuổi · Quạ & kền kền · Ếch & cua qua cầu · Caro chẵn lẻ 15 · Caro 6 · Caro chặn hai đầu ·
   Cờ vây bắt quân · Cắt bánh dọc ngang · Trừ số Euclid.
   bg38(d): bộ máy cờ chung — d.mv(s,w) liệt kê nước {f,t,c?,x?} (f=-1: đặt quân), go/end/stuck/cmp tuỳ trò, vẽ bằng lưới hoặc bàn điểm–đường. */
const K38B=[],DR8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],DR4=DR8.slice(0,4);
const adj38=(N,L)=>{const A=[...Array(N)].map(()=>[]);L.forEach(([a,b])=>{A[a].push(b);A[b].push(a)});return A};
const cnt38=(b,w)=>b.reduce((n,v)=>n+(v===w),0);
function step38(s,w,A,ok){const R=[];s.b.forEach((v,i)=>{if(v!==w)return;A[i].forEach(j=>{if(!s.b[j]&&(!ok||ok(i,j)))R.push({f:i,t:j})})});return R}
function ray38(b,W,H,i,dx,dy){const R=[];let x=i%W+dx,y=((i/W)|0)+dy;while(x>=0&&y>=0&&x<W&&y<H&&!b[y*W+x]){R.push(y*W+x);x+=dx;y+=dy}return R}
function slideMv38(s,W,H,who){const R=[];s.b.forEach((v,i)=>{if(v!==who)return;DR8.forEach(([dx,dy])=>{const r=ray38(s.b,W,H,i,dx,dy);if(r.length)R.push({f:i,t:r[r.length-1]})})});return R}
const ORT38={};function ort38(W,H){const k=W+'x'+H;return ORT38[k]||(ORT38[k]=[...Array(W*H)].map((_,i)=>{const x=i%W,y=(i/W)|0,R=[];DR4.forEach(([dx,dy])=>{const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<W&&b<H)R.push(b*W+a)});return R}))}
function go38(s,m,w){if(m.f>=0){s.b[m.t]=s.b[m.f];s.b[m.f]=''}else s.b[m.t]=m.v||w;(m.c||[]).forEach(i=>s.b[i]='');return false}
function ln38(b,W,H,q,k){for(let i=0;i<b.length;i++)if(b[i]===q&&arLine(b,W,H,i,k))return 1;return 0}
function bg38(d){const k='b38_'+d.k;K38.push(k);K38B.push(k);const fin=s=>(d.cmp||(q=>arWin(q,'draw')))(s);
  arReg({k,n:d.n,e:d.e,cat:d.cat||'board',desc:d.desc,dims:d.dims||[],
    init:(p,r,a,b)=>Object.assign({pl:[a,b],turn:a,win:'',last:-1,lf:-1,ply:0,note:'',ch:null},d.init(p,a,b,r)),
    act(s,a,w){if(!arMy(s,w))return null;const m=d.mv(s,w).find(q=>q.f===a.f&&q.t===a.t&&(q.x||'')===(a.x||''));if(!m)return null;
      s=arCl(s);s.note='';let again=(d.go||go38)(s,m,w);s.last=m.t;s.lf=m.f;s.ply++;const o=arOth(s,w);let win=d.end?d.end(s,w,m):'';
      if(!win&&again&&!d.mv(s,w).length)again=false;if(!again)s.ch=null;
      if(!win&&!again&&!d.mv(s,o).length){const st=d.stuck?d.stuck(s,o,w):w;if(st==='pass'){if(d.mv(s,w).length){again=true;s.note=`${arNm(o)} bị chặn — ${arNm(w)} đi tiếp`}else{fin(s);return s}}else win=st}
      if(win){arWin(s,win);return s}if(s.ply>=(d.lim||300)){fin(s);return s}if(!again)s.turn=o;return s},
    msg(s,me){const my=arMy(s,me);return (d.info?d.info(s,me)+' — ':'')+(AR.local?'Lượt '+arNm(s.turn):my?'👉 Lượt bạn':'⏳ Lượt '+arNm(s.turn))+(my&&d.hint?': '+d.hint(s,me):'')+(s.note?' · '+s.note:'')},
    view(el,s,me,p){const my=arMy(s,me),M=my?d.mv(s,me):[],sel=AR.sel!=null?AR.sel:(my&&s.ch!=null?s.ch:null),F=new Set(M.filter(m=>m.f>=0).map(m=>m.f)),
        T=new Set(sel!=null?M.filter(m=>m.f===sel).map(m=>m.t):M.filter(m=>m.f<0).map(m=>m.t)),
        cl=i=>(sel===i?' sel':'')+(T.has(i)&&!d.click?' tg':'')+(s.last===i||s.lf===i?' last':'')+(my&&sel==null&&F.has(i)?' mv':'');
      if(d.pb)arPB(el,d.pb.n,d.pb.pts,d.pb.lines,i=>({t:s.b[i]?(d.pc?d.pc(s,s.b[i],i):pcE(s,s.b[i])):'',c:(s.b[i]?'pc':'')+cl(i)}),'bg38');
      else{const W=d.W(s),H=d.H?d.H(s):W,N=W*H,rot=d.rot&&me===s.pl[1]&&!AR.local;arGrid(el,W,H,0,()=>[...Array(N)].map((_,q)=>{const i=rot?N-1-q:q,v=s.b[i];
        return `<button class="dm ${d.chk&&((i%W)+((i/W)|0))%2?'dk':'lt'}${cl(i)}${d.cc?' '+d.cc(s,i):''}" data-i="${i}">${v?(d.pc?d.pc(s,v,i):`<span class="pc${s.pl.indexOf(v)}"></span>`):''}</button>`}).join(''),'dmg bg38g '+(d.cls||''))}
      if(!my)return;
      el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i,go=m=>{AR.sel=null;arAct({f:m.f,t:m.t,x:m.x||''})};
        if(d.click){const m=d.click(s,i,M,me);if(m)go(m);else try{sfx('err')}catch(_){}return}
        if(sel!=null){const m=M.find(q=>q.f===sel&&q.t===i);if(m)return go(m)}
        if(F.has(i)&&s.ch==null){AR.sel=AR.sel===i?null:i;AR.dirty=true;arPaint();return}
        const m=M.find(q=>q.f<0&&q.t===i);if(m)go(m)})}})}

/* 1. Cờ chặn (Pong Hau K'i) */
const PH38={n:3,pts:[[0,0],[2,0],[1,1],[0,2],[2,2]],lines:[[0,2],[1,2],[3,2],[4,2],[0,3],[1,4],[3,4]]};PH38.A=adj38(5,PH38.lines);
bg38({k:'ponghau',n:'Cờ chặn (5 điểm)',e:'🔶',desc:'Cờ dân gian Trung Hoa – Triều Tiên: bàn 5 điểm, mỗi người 2 quân. Lần lượt đi 1 quân theo đường kẻ sang điểm trống kề bên. Ai đến lượt mà không đi được thì THUA. 60 nước chưa phân thắng bại thì hoà.',
  pb:PH38,lim:60,init:(p,a,b)=>({b:[b,b,'',a,a]}),mv:(s,w)=>step38(s,w,PH38.A)});
/* 2. Cờ sao tám cánh (Mū tōrere) + 3. Cờ bát giác (Shisima) — chung bàn 8 điểm vòng tròn + tâm */
const MT38=(()=>{const pts=[],L=[];for(let k=0;k<8;k++){const a=k*Math.PI/4;pts.push([1+Math.sin(a),1-Math.cos(a)]);L.push([k,(k+1)%8],[k,8])}pts.push([1,1]);return {n:3,pts,lines:L,A:adj38(9,L)}})();
bg38({k:'mutorere',n:'Cờ sao tám cánh',e:'✴️',desc:'Cờ của người Maori (New Zealand): 8 điểm trên vòng tròn + 1 điểm giữa, mỗi người 4 quân liền nhau. Đi 1 quân sang điểm trống kề bên theo đường kẻ; chỉ được vào điểm GIỮA khi quân đó đang đứng cạnh quân đối phương. Ai đến lượt mà hết nước đi thì thua. 80 nước chưa xong thì hoà.',
  pb:MT38,lim:80,init:(p,a,b)=>({b:[b,b,b,b,a,a,a,a,'']}),mv:(s,w)=>step38(s,w,MT38.A,(i,j)=>j<8||[(i+1)%8,(i+7)%8].some(q=>s.b[q]&&s.b[q]!==w))});
bg38({k:'shisima',n:'Cờ bát giác (Shisima)',e:'🛑',desc:'Cờ dân gian Kenya: bàn bát giác 8 đỉnh + 1 điểm giữa, mỗi người 3 quân. Lần lượt đi 1 quân sang điểm trống kề bên (theo cạnh hoặc vào/ra điểm giữa). Ai xếp được 3 quân thẳng hàng XUYÊN QUA ĐIỂM GIỮA thì thắng. 100 nước chưa xong thì hoà.',
  pb:MT38,lim:100,init:(p,a,b)=>{const B=Array(9).fill('');[7,0,1].forEach(i=>B[i]=b);[3,4,5].forEach(i=>B[i]=a);return {b:B}},mv:(s,w)=>step38(s,w,MT38.A),
  end:(s,w)=>[0,1,2,3].some(i=>s.b[i]===w&&s.b[8]===w&&s.b[i+4]===w)?w:''});
/* 4. Hổ bắt dê (Bagh-Chal) */
const GNL38=[];GN.adj.forEach((A,i)=>A.forEach(j=>{if(j>i)GNL38.push([i,j])}));const GNB38={n:5,pts:GN.pts,lines:GNL38};
function jmpGN(f,m){const [fx,fy]=GN.pts[f],[mx,my]=GN.pts[m],tx=2*mx-fx,ty=2*my-fy;if(tx<0||ty<0||tx>4||ty>4)return -1;const t=ty*5+tx;return GN.adj[m].includes(t)?t:-1}
bg38({k:'bagh',n:'Hổ bắt dê',e:'🐯',desc:'Cờ dân gian Nepal trên bàn 5×5. Người đi trước cầm 20 🐐 dê, người kia cầm 4 🐯 hổ ở 4 góc. Dê: mỗi lượt thả 1 con lên điểm trống, thả hết 20 con mới được đi. Hổ: đi 1 bước theo đường kẻ, hoặc NHẢY qua 1 con dê sang điểm trống ngay sau để ăn nó. Hổ ăn đủ 5 dê thì hổ thắng; dê vây kín để không con hổ nào đi được thì dê thắng.',
  pb:GNB38,lim:300,init:(p,a,b)=>{const B=Array(25).fill('');[0,4,20,24].forEach(i=>B[i]=b);return {b:B,g:20,cap:0}},pc:(s,v)=>v===s.pl[0]?'🐐':'🐯',
  mv(s,w){if(w===s.pl[0])return s.g>0?s.b.map((v,i)=>v?null:{f:-1,t:i}).filter(Boolean):step38(s,w,GN.adj);const R=step38(s,w,GN.adj);
    s.b.forEach((v,f)=>{if(v!==w)return;GN.adj[f].forEach(m=>{if(s.b[m]!==s.pl[0])return;const t=jmpGN(f,m);if(t>=0&&!s.b[t])R.push({f,t,c:[m]})})});return R},
  go(s,m,w){if(m.f<0)s.g--;if(m.c){s.cap++;s.note=`🐯 vừa ăn 1 dê (${s.cap}/5)`}return go38(s,m,w)},end:s=>s.cap>=5?s.pl[1]:'',
  info:s=>`🐐 ${arNm(s.pl[0])} còn ${s.g} con chờ thả · 🐯 ${arNm(s.pl[1])} đã ăn ${s.cap}/5`,hint:(s,me)=>me===s.pl[0]?(s.g>0?'chạm điểm trống để thả dê':'chạm dê rồi chạm điểm đến'):'chạm hổ rồi chạm điểm đến'});
/* 5. Alquerque */
function alqMv(s,w){const fw=w===s.pl[0]?-1:1,C=[],R=[];s.b.forEach((v,f)=>{if(v!==w||(s.ch!=null&&s.ch!==f))return;GN.adj[f].forEach(m=>{const dy=GN.pts[m][1]-GN.pts[f][1];
  if(!s.b[m]){if(dy!==-fw)R.push({f,t:m})}else if(s.b[m]!==w){const t=jmpGN(f,m);if(t>=0&&!s.b[t])C.push({f,t,c:[m]})}})});return C.length?C:s.ch!=null?[]:R}
bg38({k:'alq',n:'Cờ Alquerque',e:'🏜️',desc:'Cờ cổ Tây Ban Nha – Ả Rập (tổ tiên của cờ đam) trên bàn 5×5, mỗi người 12 quân. Đi 1 bước theo đường kẻ sang điểm trống — tiến hoặc ngang, KHÔNG được lùi. Nhảy qua quân địch kề bên sang điểm trống ngay sau để ăn (được nhảy mọi hướng, ăn liên tiếp được). Có nước ăn thì BẮT BUỘC ăn. Ăn hết quân địch hoặc làm đối phương hết nước đi thì thắng.',
  pb:GNB38,lim:240,init:(p,a,b)=>{const B=Array(25).fill('');for(let i=0;i<10;i++){B[i]=b;B[15+i]=a}B[10]=B[11]=b;B[13]=B[14]=a;return {b:B}},mv:alqMv,
  go(s,m,w){go38(s,m,w);if(m.c){s.note='💥 ăn 1 quân';s.ch=m.t;if(alqMv(s,w).length){s.note+=' — ăn tiếp!';return true}s.ch=null}return false},
  end:(s,w)=>s.b.includes(arOth(s,w))?'':w,cmp:s=>arCmp(s,cnt38(s.b,s.pl[0]),cnt38(s.b,s.pl[1])),
  info:s=>`${pcE(s,s.pl[0])} ${cnt38(s.b,s.pl[0])} · ${pcE(s,s.pl[1])} ${cnt38(s.b,s.pl[1])}`,hint:(s,me)=>alqMv(s,me).some(m=>m.c)?'bắt buộc ăn!':'chạm quân rồi chạm điểm đến'});
/* 6. Kono */
const KN38A=[20,21,22,23,24,15,19],KN38B=[0,1,2,3,4,5,9],KND38=[...Array(25)].map((_,i)=>{const x=i%5,y=(i/5)|0,R=[];for(const [dx,dy] of DR8.slice(4)){const a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<5&&b<5)R.push(b*5+a)}return R});
bg38({k:'kono',n:'Cờ Kono',e:'🔷',desc:'Cờ dân gian Hàn Quốc trên bàn 5×5, mỗi người 7 quân. Quân chỉ đi CHÉO 1 ô sang ô trống, không ăn quân. Mục tiêu: chiếm các ô xuất phát của đối phương (ô tô màu) — khi mọi ô xuất phát bên kia đều đã có quân và quân của bạn ở đó nhiều hơn quân đối phương còn nằm lại thì bạn thắng. Hết nước đi thì thua.',
  W:()=>5,rot:1,lim:200,init:(p,a,b)=>{const B=Array(25).fill('');KN38A.forEach(i=>B[i]=a);KN38B.forEach(i=>B[i]=b);return {b:B}},mv:(s,w)=>step38(s,w,KND38),
  end(s,w){const H=w===s.pl[0]?KN38B:KN38A,o=arOth(s,w);return H.every(i=>s.b[i])&&H.filter(i=>s.b[i]===w).length>H.filter(i=>s.b[i]===o).length?w:''},
  cmp:s=>arCmp(s,KN38B.filter(i=>s.b[i]===s.pl[0]).length,KN38A.filter(i=>s.b[i]===s.pl[1]).length),cc:(s,i)=>KN38A.includes(i)?'h0':KN38B.includes(i)?'h1':''});
/* 7. Đạo (Dao) */
function dao38(b,q){const h=i=>b[i]===q;for(let r=0;r<4;r++){if([0,1,2,3].every(c=>h(r*4+c))||[0,1,2,3].every(c=>h(c*4+r)))return 1}for(let y=0;y<3;y++)for(let x=0;x<3;x++){const i=y*4+x;if(h(i)&&h(i+1)&&h(i+4)&&h(i+5))return 1}return [0,3,12,15].every(h)?1:0}
bg38({k:'dao',n:'Cờ trượt 4 quân',e:'☯️',desc:'Bàn 4×4, mỗi người 4 quân xếp chéo. Mỗi lượt trượt 1 quân theo 8 hướng — phải trượt tới khi chạm mép bàn hoặc chạm quân khác. Thắng khi 4 quân của bạn: nằm trên 1 hàng ngang/dọc, HOẶC tạo thành ô vuông 2×2, HOẶC chiếm cả 4 góc bàn. 150 nước chưa xong thì hoà.',
  W:()=>4,lim:150,init:(p,a,b)=>{const B=Array(16).fill('');[0,5,10,15].forEach(i=>B[i]=a);[3,6,9,12].forEach(i=>B[i]=b);return {b:B}},mv:(s,w)=>slideMv38(s,4,4,w),end:(s,w)=>dao38(s.b,w)?w:''});
/* 8. Neutron */
bg38({k:'neutron',n:'Hạt trung tính',e:'⚛️',desc:'Bàn 5×5, mỗi người 5 quân ở hàng cuối bên mình, hạt ⚛️ ở giữa. Mỗi lượt 2 bước: (1) trượt hạt ⚛️, (2) trượt 1 quân của bạn — trượt theo 8 hướng, phải đi tới khi chạm mép hoặc chạm quân. Nước đầu tiên của ván chỉ đi quân. Ai đưa được hạt ⚛️ về hàng cuối BÊN MÌNH thì thắng — lỡ đẩy nó về hàng bên kia là thua! Đến lượt mà hạt ⚛️ bị kẹt không đi được cũng thua.',
  W:()=>5,rot:1,lim:200,init:(p,a,b)=>{const B=Array(25).fill('');for(let x=0;x<5;x++){B[20+x]=a;B[x]=b}B[12]='N';return {b:B,ph:'p'}},
  mv:(s,w)=>slideMv38(s,5,5,s.ph==='n'?'N':w),
  go(s,m,w){go38(s,m,w);if(s.ph==='n'){s.ph='p';const y=(m.t/5)|0;if(y===0||y===4)return false;if(!slideMv38(s,5,5,w).length){s.ph='n';return false}return true}s.ph='n';return false},
  end(s){const y=(s.b.indexOf('N')/5)|0;return y===4?s.pl[0]:y===0?s.pl[1]:''},
  pc:(s,v)=>v==='N'?'<b class="nt38">⚛️</b>':`<span class="pc${s.pl.indexOf(v)}"></span>`,hint:s=>s.ph==='n'?'trượt hạt ⚛️ trước':'trượt 1 quân của bạn'});
/* 9. Seega */
function cus38(s,t,w,W,H,safe){const o=arOth(s,w),x=t%W,y=(t/W)|0;let n=0;DR4.forEach(([dx,dy])=>{const a=x+dx,b=y+dy,c=x+2*dx,e=y+2*dy;if(c<0||e<0||c>=W||e>=H)return;const j=b*W+a;if(j!==safe&&s.b[j]===o&&s.b[e*W+c]===w){s.b[j]='';n++}});return n}
bg38({k:'seega',n:'Cờ Seega (Ai Cập)',e:'🐪',desc:'Bàn 5×5. Giai đoạn 1: lần lượt mỗi người đặt 2 quân vào ô trống (trừ ô giữa) cho tới khi hết 12 quân. Giai đoạn 2: đi 1 quân sang ô trống kề bên (ngang/dọc). KẸP được quân địch giữa quân vừa đi và một quân khác của mình (thẳng hàng ngang/dọc) thì ăn quân đó; quân đứng ở ô giữa không bị ăn. Bị chặn hết đường thì đối phương đi tiếp. Ăn hết quân địch thì thắng; quá lâu thì ai còn nhiều quân hơn thắng.',
  W:()=>5,lim:240,cc:(s,i)=>i===12?'c38':'',init:(p,a,b)=>({b:Array(25).fill(''),pp:{[a]:12,[b]:12},pk:0}),
  mv(s,w){if(s.pp[w]>0)return s.b.map((v,i)=>v||i===12?null:{f:-1,t:i}).filter(Boolean);return step38(s,w,ort38(5,5))},
  go(s,m,w){go38(s,m,w);if(m.f<0){s.pp[w]--;s.pk++;if(s.pk<2&&s.pp[w]>0)return true;s.pk=0;return false}const n=cus38(s,m.t,w,5,5,12);if(n)s.note=`✂️ ăn ${n} quân`;return false},
  end:(s,w)=>!s.pp[s.pl[0]]&&!s.pp[s.pl[1]]&&!s.b.includes(arOth(s,w))?w:'',stuck:()=>'pass',cmp:s=>arCmp(s,cnt38(s.b,s.pl[0]),cnt38(s.b,s.pl[1])),
  info:s=>`${pcE(s,s.pl[0])} ${cnt38(s.b,s.pl[0])} · ${pcE(s,s.pl[1])} ${cnt38(s.b,s.pl[1])}`,hint:(s,me)=>s.pp[me]>0?`đặt quân (còn ${s.pp[me]})`:'chạm quân rồi chạm ô kề bên'});
/* 10. Cờ kẹp (Hasami Shogi) */
function hsm38(s,t,w){const o=arOth(s,w),b=s.b,W=9,x0=t%W,y0=(t/W)|0;let n=0;
  for(const [dx,dy] of DR4){const run=[];let x=x0+dx,y=y0+dy;while(x>=0&&y>=0&&x<W&&y<W&&b[y*W+x]===o){run.push(y*W+x);x+=dx;y+=dy}if(run.length&&x>=0&&y>=0&&x<W&&y<W&&b[y*W+x]===w){run.forEach(i=>b[i]='');n+=run.length}}
  for(const [c,p,q] of [[0,1,9],[8,7,17],[72,63,73],[80,71,79]])if(b[c]===o&&b[p]===w&&b[q]===w&&(t===p||t===q)){b[c]='';n++}return n}
bg38({k:'hasami',n:'Cờ kẹp (Hasami Shogi)',e:'🥢',desc:'Cờ Nhật trên bàn 9×9, mỗi người 9 quân ở hàng cuối. Quân đi thẳng ngang/dọc bao nhiêu ô tuỳ ý (như quân xe), không nhảy qua quân. KẸP một hay nhiều quân địch liền nhau giữa 2 quân mình (ngang hoặc dọc) thì ăn hết; quân địch nằm ở góc bị chặn 2 phía cũng bị ăn. Ăn đủ số quân quy định trước thì thắng.',
  dims:[{k:'cap',l:'Thắng khi ăn',o:[[5,'5 quân'],[3,'3 quân'],[7,'7 quân']]}],
  W:()=>9,rot:1,lim:300,init:(p,a,b)=>{const B=Array(81).fill('');for(let x=0;x<9;x++){B[72+x]=a;B[x]=b}return {b:B,cp:{[a]:0,[b]:0},need:p.cap||5}},
  mv(s,w){const R=[];s.b.forEach((v,i)=>{if(v===w)DR4.forEach(([dx,dy])=>ray38(s.b,9,9,i,dx,dy).forEach(t=>R.push({f:i,t})))});return R},
  go(s,m,w){go38(s,m,w);const n=hsm38(s,m.t,w);if(n){s.cp[w]+=n;s.note=`✂️ kẹp ${n} quân`}return false},end:(s,w)=>s.cp[w]>=s.need?w:'',cmp:s=>arCmp(s,s.cp[s.pl[0]],s.cp[s.pl[1]]),
  info:s=>`Đã ăn ${pcE(s,s.pl[0])} ${s.cp[s.pl[0]]} · ${pcE(s,s.pl[1])} ${s.cp[s.pl[1]]} (cần ${s.need})`});
/* 11. Đua tốt */
bg38({k:'pawn',n:'Đua tốt (cờ vua)',e:'♟️',desc:'Bàn cờ vua chỉ có 8 quân tốt mỗi bên. Tốt đi thẳng 1 ô vào ô trống (nước đầu được đi 2 ô), ăn CHÉO 1 ô về phía trước. Tốt nào chạy tới hàng cuối bên kia trước thì thắng; ăn hết tốt địch cũng thắng; đến lượt mà không còn nước đi thì thua.',
  W:()=>8,chk:1,rot:1,lim:300,init:(p,a,b)=>{const B=Array(64).fill('');for(let x=0;x<8;x++){B[48+x]=a;B[8+x]=b}return {b:B}},pc:(s,v)=>`<b class="pw38 p${s.pl.indexOf(v)}">♟</b>`,
  mv(s,w){const R=[],dy=w===s.pl[0]?-1:1,st=w===s.pl[0]?6:1;s.b.forEach((v,i)=>{if(v!==w)return;const x=i%8,y=i>>3,ny=y+dy;if(ny<0||ny>7)return;const f=ny*8+x;
    if(!s.b[f]){R.push({f:i,t:f});const f2=(y+2*dy)*8+x;if(y===st&&!s.b[f2])R.push({f:i,t:f2})}for(const dx of [-1,1]){const a=x+dx;if(a<0||a>7)continue;const j=ny*8+a;if(s.b[j]&&s.b[j]!==w)R.push({f:i,t:j})}});return R},
  end(s,w,m){const y=m.t>>3;return (w===s.pl[0]?y===0:y===7)||!s.b.includes(arOth(s,w))?w:''}});
/* 12. Quixo */
function five38(b,q){for(let i=0;i<5;i++){if([0,1,2,3,4].every(j=>b[i*5+j]===q)||[0,1,2,3,4].every(j=>b[j*5+i]===q))return 1}return [0,6,12,18,24].every(j=>b[j]===q)||[4,8,12,16,20].every(j=>b[j]===q)?1:0}
bg38({k:'quixo',n:'Đẩy khối 5 liền',e:'🧊',desc:'Bàn 5×5 khối trống. Mỗi lượt: chạm 1 khối ở VIỀN bàn (khối trống hoặc khối của bạn — không lấy khối đối phương), rồi chạm một đầu khác của cùng hàng/cột: khối được lật thành ký hiệu của bạn và đẩy vào từ đầu đó, cả hàng trượt theo. Xếp được 5 khối của mình thẳng hàng thì thắng — nhưng lỡ tạo 5 khối thẳng hàng cho đối phương thì đối phương thắng!',
  W:()=>5,lim:200,init:()=>({b:Array(25).fill('')}),pc:(s,v)=>`<b class="qx38 p${s.pl.indexOf(v)}">${s.pl.indexOf(v)?'◯':'✕'}</b>`,
  mv(s,w){const R=[];for(let i=0;i<25;i++){const x=i%5,y=(i/5)|0;if(!(x===0||y===0||x===4||y===4)||(s.b[i]&&s.b[i]!==w))continue;const T=new Set([y*5,y*5+4,x,20+x]);T.delete(i);T.forEach(t=>R.push({f:i,t}))}return R},
  go(s,m,w){const b=s.b,fx=m.f%5,fy=(m.f/5)|0,tx=m.t%5,ty=(m.t/5)|0;if(fy===ty){const d=tx>fx?1:-1;for(let x=fx;x!==tx;x+=d)b[fy*5+x]=b[fy*5+x+d]}else{const d=ty>fy?1:-1;for(let y=fy;y!==ty;y+=d)b[y*5+fx]=b[(y+d)*5+fx]}b[m.t]=w;return false},
  end(s,w){const o=arOth(s,w);return five38(s.b,o)?o:five38(s.b,w)?w:''},hint:()=>'chạm khối viền rồi chạm đầu hàng/cột để đẩy vào'});
/* 13. Thả & rút 4 liền (Pop Out) */
bg38({k:'popout',n:'Thả & rút 4 liền',e:'🔻',desc:'Giống “thả quân 4 liền” nhưng mỗi lượt được chọn: THẢ 1 quân vào cột (chạm ô bất kỳ trong cột), hoặc RÚT 1 quân CỦA MÌNH ở hàng đáy ra (chạm vào quân đó) — cả cột tụt xuống 1 ô. Ai có 4 quân liền hàng (ngang, dọc, chéo) thì thắng; nước rút tạo 4 liền cho cả hai thì người rút thắng.',
  W:()=>7,H:()=>6,lim:120,cls:'po38',init:()=>({b:Array(42).fill('')}),
  mv(s,w){const R=[];for(let c=0;c<7;c++){let y=5;while(y>=0&&s.b[y*7+c])y--;if(y>=0)R.push({f:-1,t:y*7+c,x:'d'});if(s.b[35+c]===w)R.push({f:35+c,t:35+c,x:'p'})}return R},
  click(s,i,M,me){if(i>=35&&s.b[i]===me){const m=M.find(q=>q.x==='p'&&q.f===i);if(m)return m}return M.find(q=>q.x==='d'&&q.t%7===i%7)},
  go(s,m,w){if(m.x==='p'){const c=m.f%7;for(let y=5;y>0;y--)s.b[y*7+c]=s.b[(y-1)*7+c];s.b[c]=''}else s.b[m.t]=w;return false},
  end(s,w){const o=arOth(s,w);return ln38(s.b,7,6,w,4)?w:ln38(s.b,7,6,o,4)?o:''},hint:()=>'chạm cột để thả, chạm quân mình ở đáy để rút'});
/* 14. Thỏ chạy, chó đuổi (Hare & Hounds) */
const HH38=(()=>{const P=[[0,1],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[4,1]],id=(x,y)=>P.findIndex(p=>p[0]===x&&p[1]===y),L=[],add=(a,b)=>L.push([id(...a),id(...b)]),ch=q=>q.reduce((a,b)=>(add(a,b),b));
  ch([[0,1],[1,1],[2,1],[3,1],[4,1]]);ch([[1,0],[2,0],[3,0]]);ch([[1,2],[2,2],[3,2]]);for(const x of [1,2,3]){add([x,0],[x,1]);add([x,1],[x,2])}
  [[[0,1],[1,0]],[[0,1],[1,2]],[[4,1],[3,0]],[[4,1],[3,2]],[[1,1],[2,0]],[[1,1],[2,2]],[[3,1],[2,0]],[[3,1],[2,2]]].forEach(([a,b])=>add(a,b));
  return {n:5,pts:P.map(([x,y])=>[x,y+1]),lines:L,A:adj38(11,L),X:P.map(p=>p[0])}})();
bg38({k:'hare',n:'Thỏ chạy, chó đuổi',e:'🐇',desc:'Trò cổ châu Âu: người đi trước cầm 3 🐕 chó săn (đứng bên trái), người kia cầm 1 🐇 thỏ (bên phải). Mỗi lượt đi 1 con sang điểm trống kề bên theo đường kẻ. Chó KHÔNG được đi lùi (sang trái); thỏ đi mọi hướng. Chó thắng khi vây thỏ hết đường. Thỏ thắng khi lọt ra phía sau (bên trái) cả 3 con chó, hoặc cầm cự đủ 60 nước.',
  pb:HH38,lim:60,cmp:s=>arWin(s,s.pl[1]),init:(p,a,b)=>{const B=Array(11).fill('');[0,1,3].forEach(i=>B[i]=a);B[10]=b;return {b:B}},pc:(s,v)=>v===s.pl[0]?'🐕':'🐇',
  mv:(s,w)=>w===s.pl[0]?step38(s,w,HH38.A,(i,j)=>HH38.X[j]>=HH38.X[i]):step38(s,w,HH38.A),
  end(s){const h=s.b.indexOf(s.pl[1]),mn=Math.min(...s.b.map((v,i)=>v===s.pl[0]?HH38.X[i]:9));return HH38.X[h]<mn?s.pl[1]:''},
  info:s=>`🐕 ${arNm(s.pl[0])} · 🐇 ${arNm(s.pl[1])} · còn ${Math.max(0,60-s.ply)} nước`});
/* 15. Quạ & kền kền (Kaooa) */
const KA38=(()=>{const P=[];for(let k=0;k<5;k++){const a=-Math.PI/2+k*2*Math.PI/5;P.push([2+2*Math.cos(a),2.1+2*Math.sin(a)])}const seg=[0,1,2,3,4].map(k=>[k,(k+2)%5]);
  const X=(p1,p2,p3,p4)=>{const d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]),t=((p1[0]-p3[0])*(p3[1]-p4[1])-(p1[1]-p3[1])*(p3[0]-p4[0]))/d;return [p1[0]+t*(p2[0]-p1[0]),p1[1]+t*(p2[1]-p1[1])]};
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const [a,b]=seg[i],[c,e]=seg[j];if(a===c||a===e||b===c||b===e)continue;P.push(X(P[a],P[b],P[c],P[e]))}
  const lines=[],J=[];seg.forEach(([a,b])=>{const A=P[a],B=P[b],dx=B[0]-A[0],dy=B[1]-A[1],q=P.map((p,i)=>[i,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/(dx*dx+dy*dy),Math.abs((p[0]-A[0])*dy-(p[1]-A[1])*dx)]).filter(z=>z[2]<1e-6).sort((u,v)=>u[1]-v[1]).map(z=>z[0]);
    for(let i=0;i<q.length-1;i++)lines.push([q[i],q[i+1]]);for(let i=0;i+2<q.length;i++)J.push([q[i],q[i+1],q[i+2]],[q[i+2],q[i+1],q[i]])});
  return {n:5,pts:P,lines,A:adj38(10,lines),J}})();
bg38({k:'kaooa',n:'Quạ & kền kền',e:'🦅',desc:'Trò dân gian Ấn Độ trên ngôi sao 5 cánh (10 điểm). Người đi trước cầm 7 🐦 quạ, người kia cầm 1 🦅 kền kền. Quạ: mỗi lượt thả 1 con lên điểm trống, thả hết 7 con mới được đi 1 bước theo đường kẻ. Kền kền: lượt đầu thả xuống điểm trống bất kỳ, sau đó đi 1 bước hoặc NHẢY thẳng qua 1 con quạ sang điểm trống ngay sau để ăn nó. Kền kền ăn đủ 4 quạ thì thắng; quạ vây kín kền kền thì quạ thắng.',
  pb:KA38,lim:200,init:(p,a,b)=>({b:Array(10).fill(''),cr:7,vp:0,cap:0}),pc:(s,v)=>v===s.pl[0]?'🐦':'🦅',
  mv(s,w){const E=s.b.map((v,i)=>v?null:{f:-1,t:i}).filter(Boolean);if(w===s.pl[0])return s.cr>0?E:step38(s,w,KA38.A);if(!s.vp)return E;
    const R=step38(s,w,KA38.A);KA38.J.forEach(([f,m,t])=>{if(s.b[f]===w&&s.b[m]===s.pl[0]&&!s.b[t])R.push({f,t,c:[m]})});return R},
  go(s,m,w){if(m.f<0){if(w===s.pl[0])s.cr--;else s.vp=1}if(m.c){s.cap++;s.note=`🦅 ăn 1 quạ (${s.cap}/4)`}return go38(s,m,w)},end:s=>s.cap>=4?s.pl[1]:'',
  info:s=>`🐦 ${arNm(s.pl[0])} còn ${s.cr} con chờ thả · 🦅 ${arNm(s.pl[1])} đã ăn ${s.cap}/4`});
/* 16. Ếch & cua qua cầu (Toads & Frogs) */
bg38({k:'toad',n:'Ếch & cua qua cầu',e:'🐸',cat:'mind',desc:'Cây cầu 1 hàng ô. Người đi trước có các chú 🐸 ếch chỉ đi sang PHẢI, người kia có các chú 🦀 cua chỉ đi sang TRÁI. Mỗi lượt đi 1 con: bước 1 ô vào ô trống, hoặc NHẢY qua đúng 1 con của đối phương vào ô trống ngay sau. Đến lượt mà không con nào đi được thì thua.',
  dims:[{k:'n',l:'Cầu',o:[[10,'10 ô'],[13,'13 ô'],[16,'16 ô']]}],W:s=>s.b.length,H:()=>1,cls:'td38',
  init:(p,a,b)=>{const n=p.n||10,k={10:3,13:4,16:5}[n]||3,B=Array(n).fill('');for(let i=0;i<k;i++){B[i]=a;B[n-1-i]=b}return {b:B}},pc:(s,v)=>v===s.pl[0]?'🐸':'🦀',
  mv(s,w){const R=[],d=w===s.pl[0]?1:-1,n=s.b.length;s.b.forEach((v,i)=>{if(v!==w)return;const a=i+d,c=i+2*d;if(a<0||a>=n)return;if(!s.b[a])R.push({f:i,t:a});else if(s.b[a]!==w&&c>=0&&c<n&&!s.b[c])R.push({f:i,t:c})});return R}});

/* ---- cờ đặt quân trên bàn giao điểm: Caro 6, Caro chặn 2 đầu, Cờ vây bắt quân ---- */
function place38(d){const k='b38_'+d.k;K38.push(k);K38B.push(k);
  arReg({k,n:d.n,e:d.e,cat:'board',desc:d.desc,dims:d.dims||[],
    init:(p,r,a,b)=>{const n=p.n||d.def;return {n,b:Array(n*n).fill(''),pl:[a,b],turn:a,win:'',left:d.first||1,line:[],lt:[],nt:0}},
    act(s,a,w){if(!arMy(s,w)||s.b[a.i]!=='')return null;s=arCl(s);s.b[a.i]=w;const r=d.chk(s,a.i,w);if(r==='bad')return null;if(s.nt){s.lt=[];s.nt=0}s.lt.push(a.i);
      if(r&&r.length){s.line=r;arWin(s,w);return s}if(!s.b.includes('')){arWin(s,'draw');return s}if(--s.left<=0){s.turn=arOth(s,w);s.left=d.per||1;s.nt=1}return s},
    msg(s,me){const my=arMy(s,me);return `${arNm(s.pl[0])} ⚫ · ${arNm(s.pl[1])} ⚪ — `+(AR.local?'Lượt '+arNm(s.turn):my?'👉 Lượt bạn':'⏳ Lượt '+arNm(s.turn))+((d.per||1)>1?` (còn đặt ${s.left} quân)`:'')},
    view(el,s,me){const n=s.n,my=arMy(s,me);arGrid(el,n,n,0,()=>s.b.map((v,i)=>{const x=i%n,y=(i/n)|0;return `<button class="gv ${x===0?'l':''} ${x===n-1?'r':''} ${y===0?'t':''} ${y===n-1?'b':''} ${s.lt.includes(i)?'last':''} ${s.line.includes(i)?'hl':''}" data-i="${i}">${v?(s.pl.indexOf(v)?'⚪':'⚫'):''}</button>`}).join(''),'gvg');
      if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(s.b[+x.dataset.i])return;arAct({i:+x.dataset.i})})}})}
place38({k:'c6',n:'Caro 6 quân',e:'6️⃣',def:13,first:1,per:2,dims:[{k:'n',l:'Bàn',o:[[13,'13×13'],[15,'15×15']]}],
  desc:'Caro kiểu mới cực cân bằng: người đi trước đặt 1 quân ở nước đầu; từ đó MỖI LƯỢT mỗi người đặt 2 quân. Ai có 6 quân liền hàng (ngang, dọc, chéo) trước thì thắng.',chk:(s,i)=>arLine(s.b,s.n,s.n,i,6)});
function caroC38(s,i,w){const n=s.n,b=s.b,x=i%n,y=(i/n)|0;for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){const L=[i],e=[];for(const sg of [1,-1]){let cx=x+dx*sg,cy=y+dy*sg;while(cx>=0&&cy>=0&&cx<n&&cy<n&&b[cy*n+cx]===w){L.push(cy*n+cx);cx+=dx*sg;cy+=dy*sg}
  e.push(cx>=0&&cy>=0&&cx<n&&cy<n&&b[cy*n+cx]&&b[cy*n+cx]!==w)}if(L.length>=5&&!(e[0]&&e[1]))return L}return null}
place38({k:'caroc',n:'Caro chặn hai đầu',e:'🚫',def:15,dims:[{k:'n',l:'Bàn',o:[[15,'15×15'],[13,'13×13'],[11,'11×11']]}],
  desc:'Caro theo luật quen thuộc ở Việt Nam: lần lượt đặt quân, ai có 5 quân liền hàng (ngang, dọc, chéo) thì thắng — NHƯNG hàng 5 đã bị quân đối phương chặn cả HAI ĐẦU thì không tính. Phải tạo hàng thoáng ít nhất một đầu!',chk:caroC38});
place38({k:'atari',n:'Cờ vây bắt quân',e:'⚫',def:7,dims:[{k:'n',l:'Bàn',o:[[7,'7×7'],[9,'9×9']]}],
  desc:'Phiên bản nhập môn của cờ vây (Atari Go): đặt quân lên giao điểm, nhóm quân bị bao kín hết “khí” (điểm trống kề bên) thì bị bắt. Ai BẮT ĐƯỢC quân trước thì thắng ngay! Không được đặt vào chỗ tự hết khí (trừ khi nước đó bắt được quân).',
  chk(s,i,w){const n=s.n,o=arOth(s,w),x=i%n,y=(i/n)|0;let C=[];for(const [dx,dy] of DR4){const a=x+dx,q=y+dy;if(a<0||q<0||a>=n||q>=n)continue;const j=q*n+a;if(s.b[j]===o){const g=goGrp(s.b,n,j);if(!g.lib)C=C.concat(g.G)}}
    if(C.length)return C;return goGrp(s.b,n,i).lib?null:'bad'}});

/* 17. Caro chẵn lẻ 15 (Numerical Tic-Tac-Toe) */
const N15L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],N15={pk:0};
K38.push('b38_n15');K38B.push('b38_n15');
arReg({k:'b38_n15',n:'Caro chẵn lẻ 15',e:'🔢',cat:'board',desc:'Bàn 3×3. Người đi trước cầm các số LẺ 1·3·5·7·9, người kia cầm số CHẴN 2·4·6·8 — mỗi số dùng 1 lần. Mỗi lượt chọn một số của mình rồi đặt vào ô trống. Ai đặt xong mà tạo được một hàng (ngang, dọc, chéo) đủ 3 số có TỔNG = 15 thì thắng — bất kể các số trong hàng là của ai!',
  dims:[],init:(p,r,a,b)=>({b:Array(9).fill(0),pl:[a,b],turn:a,win:'',last:-1,line:[]}),
  act(s,a,w){if(!arMy(s,w)||s.b[a.i]||!(a.v>=1&&a.v<=9))return null;if((a.v%2===1)!==(w===s.pl[0])||s.b.includes(a.v))return null;s=arCl(s);s.b[a.i]=a.v;s.last=a.i;
    const L=N15L.find(l=>l.every(j=>s.b[j])&&l.reduce((t,j)=>t+s.b[j],0)===15);if(L){s.line=L;arWin(s,w)}else if(s.b.every(Boolean))arWin(s,'draw');else s.turn=arOth(s,w);return s},
  msg(s,me){const my=arMy(s,me);return `${arNm(s.pl[0])} số lẻ · ${arNm(s.pl[1])} số chẵn — `+(AR.local?'Lượt '+arNm(s.turn):my?'👉 Lượt bạn':'⏳ Lượt '+arNm(s.turn))+(my?': chọn số rồi chạm ô':'')},
  view(el,s,me){const my=arMy(s,me),odd=s.turn===s.pl[0],av=[1,2,3,4,5,6,7,8,9].filter(v=>(v%2===1)===odd&&!s.b.includes(v));if(!av.includes(N15.pk))N15.pk=av.length===1?av[0]:0;
    arGrid(el,3,3,0,()=>s.b.map((v,i)=>`<button class="n15 ${v?(v%2?'o':'e'):''} ${s.line.includes(i)?'hl':''} ${s.last===i?'last':''}" data-i="${i}">${v||''}</button>`).join(''),'n15g');
    const d=document.createElement('div');d.className='n15p';d.innerHTML=my?av.map(v=>`<button data-v="${v}" class="${v%2?'o':'e'} ${N15.pk===v?'sel':''}">${v}</button>`).join(''):'';el.appendChild(d);if(!my)return;
    d.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{N15.pk=+x.dataset.v;AR.dirty=true;arPaint()});
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{if(!N15.pk){try{sfx('err')}catch(_){}d.classList.remove('sh38');void d.offsetWidth;d.classList.add('sh38');return}const v=N15.pk;N15.pk=0;arAct({i:+x.dataset.i,v})})}});

/* 18. Cắt bánh dọc – ngang (Cutcake) */
K38.push('b38_cake');K38B.push('b38_cake');
arReg({k:'b38_cake',n:'Cắt bánh dọc – ngang',e:'🍰',cat:'mind',desc:'Một tấm bánh kẻ ô. Người đi trước chỉ được cắt DỌC, người kia chỉ được cắt NGANG — mỗi lượt cắt 1 miếng bánh (theo đường kẻ) thành 2 miếng. Chạm vào một cột (hoặc hàng) ô: bánh được cắt ngay sau cột (hàng) đó. Đến lượt mà không còn miếng nào cắt được theo hướng của mình thì thua.',
  dims:[{k:'sz',l:'Bánh',o:[['5x3','5×3'],['4x4','4×4'],['6x4','6×4'],['8x5','8×5']]}],
  init:(p,r,a,b)=>{const [w,h]=(p.sz||'5x3').split('x').map(Number);return {P:[{w,h}],pl:[a,b],turn:a,win:'',lp:-1}},
  act(s,a,w){if(!arMy(s,w))return null;const P=s.P[a.p],v=w===s.pl[0];if(!P)return null;const L=v?P.w:P.h;if(!(a.c>=1&&a.c<L))return null;s=arCl(s);s.P.forEach(q=>delete q.n);
    s.P.splice(a.p,1,...(v?[{w:a.c,h:P.h,n:1},{w:P.w-a.c,h:P.h,n:1}]:[{w:P.w,h:a.c,n:1},{w:P.w,h:P.h-a.c,n:1}]));
    const o=arOth(s,w),ov=o===s.pl[0];if(!s.P.some(q=>(ov?q.w:q.h)>1))arWin(s,w);else s.turn=o;return s},
  msg(s,me){const my=arMy(s,me),v=s.turn===s.pl[0];return `${arNm(s.pl[0])} cắt ↕ dọc · ${arNm(s.pl[1])} cắt ↔ ngang — `+(AR.local?'Lượt '+arNm(s.turn):my?'👉 Lượt bạn':'⏳ Lượt '+arNm(s.turn))+(my?(v?': chạm 1 cột ô':': chạm 1 hàng ô'):'')},
  view(el,s,me){const my=arMy(s,me),v=s.turn===s.pl[0],cs=Math.max(14,Math.min(34,Math.floor(300/Math.max(...s.P.map(q=>q.w),4))));
    el.innerHTML=`<div class="ck38">${s.P.map((q,p)=>`<div class="ck38-p ${q.n?'nw':''}" style="grid-template-columns:repeat(${q.w},${cs}px);grid-auto-rows:${cs}px">${[...Array(q.w*q.h)].map((_,j)=>`<i data-p="${p}" data-x="${j%q.w}" data-y="${(j/q.w)|0}"></i>`).join('')}</div>`).join('')}</div>`;
    if(!my)return;el.querySelectorAll('[data-p]').forEach(x=>{const p=+x.dataset.p,q=s.P[p],cx=+x.dataset.x,cy=+x.dataset.y,L=v?q.w:q.h,i=v?cx:cy,c=i+1<L?i+1:i;
      x.onpointerenter=()=>{el.querySelectorAll('.cut,.cuth').forEach(z=>z.classList.remove('cut','cuth'));if(L<2)return;el.querySelectorAll(`[data-p="${p}"]`).forEach(z=>{if(+(v?z.dataset.x:z.dataset.y)===c-1)z.classList.add(v?'cut':'cuth')})};
      x.onclick=()=>{if(L<2){try{sfx('err')}catch(_){}return}arAct({p,c})}})}});

/* 19. Trừ số Euclid */
K38.push('b38_euclid');K38B.push('b38_euclid');
arReg({k:'b38_euclid',n:'Trừ số Euclid',e:'➗',cat:'mind',desc:'Có 2 số. Mỗi lượt lấy số LỚN trừ đi một BỘI của số nhỏ (1 lần, 2 lần, 3 lần… số nhỏ) sao cho kết quả không âm. Ai đưa được một số về 0 thì thắng. Mẹo: khi số lớn gấp 2 lần số nhỏ trở lên, người đi được quyền chọn — hãy tính trước!',
  dims:[{k:'mx',l:'Độ lớn',o:[[100,'đến 100'],[50,'đến 50'],[300,'đến 300']]}],
  init:(p,r,a,b)=>{const mx=p.mx||100;let x,y;do{x=Math.floor(mx*.45+r()*mx*.55);y=Math.floor(3+r()*(x-3))}while(x%y===0||y<3);return {n:[x,y],pl:[a,b],turn:a,win:'',h:[]}},
  act(s,a,w){if(!arMy(s,w))return null;const [B,S]=[Math.max(...s.n),Math.min(...s.n)],K=Math.floor(B/S);if(!(a.k>=1&&a.k<=K))return null;s=arCl(s);const nb=B-a.k*S;s.n=[nb,S];s.h.push(`${arNm(w)}: ${B} − ${a.k}×${S} = ${nb}`);if(s.h.length>4)s.h.shift();if(nb===0)arWin(s,w);else s.turn=arOth(s,w);return s},
  msg(s,me){const my=arMy(s,me);return (AR.local?'Lượt '+arNm(s.turn):my?'👉 Lượt bạn: chọn cách trừ':'⏳ Lượt '+arNm(s.turn))},
  view(el,s,me){const my=arMy(s,me),[B,S]=[Math.max(...s.n),Math.min(...s.n)],K=Math.floor(B/S),ks=[...new Set([...Array(Math.min(K,6))].map((_,i)=>i+1).concat(K>1?[K-1,K]:[K]))].filter(k=>k>=1&&k<=K).sort((x,y)=>x-y);
    el.innerHTML=`<div class="eu38"><div class="eu38-n"><b>${B}</b><b>${S}</b></div>${my?`<div class="eu38-o">${ks.map(k=>`<button class="btn ${B-k*S===0?'':'ghost'}" data-k="${k}">${B} − ${k}×${S} = ${B-k*S}</button>`).join('')}</div>`:''}<div class="eu38-h">${s.h.map(esc).join('<br>')}</div></div>`;
    if(my)el.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>arAct({k:+x.dataset.k}))}});
