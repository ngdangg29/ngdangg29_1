/* ================= 4.38 (G): 12 trò XÚC XẮC mới — luật ngắn, may rủi + quyết định liều/dừng =================
   Xì dách xúc xắc · Mexico · Heo hai xúc xắc · Trên – dưới 7 · Chicago 11 vòng · Bunco · Vẽ con bọ · Leo thang 1→12 ·
   Poker xúc xắc · Leo núi liều · Caro xúc xắc · Kẹt bùn 2 & 5.  (Lưu ý: s.sc là tỉ số loạt ván của lõi — điểm trong ván dùng s.pt) */
const K38D=[],DF38='⚀⚁⚂⚃⚄⚅',rl38=n=>[...Array(n)].map(()=>1+Math.floor(Math.random()*6));
const dst38=(a,b,x)=>Object.assign({pl:[a,b],turn:a,win:'',last:'',pt:{[a]:0,[b]:0}},x),line38=s=>`${arNm(s.pl[0])} ${s.pt[s.pl[0]]} · ${arNm(s.pl[1])} ${s.pt[s.pl[1]]}`;
const dz38=(v,c,i)=>`<b class="dz38 ${c||''}"${i!=null?` data-h="${i}"`:''}>${v?DF38[v-1]:'🎲'}</b>`;
function dv38(el,s,me,o){const my=arMy(s,me);el.innerHTML=`<div class="dv38">${o.top||''}<div class="dv38-d">${(o.dice||[]).map((v,i)=>dz38(v,(o.held&&o.held[i]?'hd ':'')+(o.cls?o.cls(v,i):''),o.hold&&my?i:null)).join('')}</div>${o.mid||''}
  ${my&&o.btns?`<div class="dv38-b">${o.btns.map((b,i)=>`<button class="btn ${b[3]?'ghost':''}" data-b="${i}" ${b[2]===false?'disabled':''}>${b[0]}</button>`).join('')}</div>`:''}${o.foot||''}</div>`;
  if(!my)return;el.querySelectorAll('[data-b]').forEach(x=>x.onclick=()=>arAct(o.btns[+x.dataset.b][1]));if(o.hold)el.querySelectorAll('[data-h]').forEach(x=>x.onclick=()=>arAct({h:+x.dataset.h}))}
function dr38(d){const k='d38_'+d.k;K38.push(k);K38D.push(k);arReg({cat:'card',dims:[],msg:s=>line38(s)+(s.last?' — '+s.last:''),...d,k})}
const tn38=(s,me)=>AR.local?`Lượt ${arNm(s.turn)}`:arMy(s,me)?'👉 Lượt bạn':`⏳ Lượt ${arNm(s.turn)}`;

/* 1. Xì dách xúc xắc */
function x21e(s,w){const [A,B]=s.pl;if(w===A){if(s.bust[A]){arWin(s,B);return s}s.turn=B;s.d=0;return s}if(s.bust[B]){arWin(s,A);return s}arCmp(s,s.pt[A],s.pt[B]);return s}
dr38({k:'x21',n:'Xì dách xúc xắc',e:'🎯',desc:'Mỗi lần gieo 1 xúc xắc, cộng dồn vào điểm của mình. Đến lượt: gieo tiếp hay dừng tuỳ bạn — vượt quá mốc là “quắc”, thua ngay. Người đi trước chơi xong mới tới người sau (ván sau đổi người đi trước). Ai gần mốc nhất mà không quá thì thắng; bằng điểm thì hoà.',
  dims:[{k:'tg',l:'Mốc',o:[[21,'21 điểm'],[31,'31 điểm'],[50,'50 điểm']]}],init:(p,r,a,b)=>dst38(a,b,{tg:p.tg||21,d:0,bust:{}}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);
    if(a.r){const d=rl38(1)[0];s.d=d;s.pt[w]+=d;s.last=`${arNm(w)} gieo ${d}`;if(s.pt[w]>s.tg){s.bust[w]=1;s.last=`💥 ${arNm(w)} quắc (${s.pt[w]})`;return x21e(s,w)}
      if(w===s.pl[1]&&s.pt[w]>s.pt[s.pl[0]]){arWin(s,w);return s}if(s.pt[w]===s.tg)return x21e(s,w);return s}
    if(a.s&&s.pt[w]){s.last=`✋ ${arNm(w)} dừng ở ${s.pt[w]}`;return x21e(s,w)}return null},
  msg:s=>line38(s)+' / '+s.tg+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{top:`<div class="dv38-t">${esc(arNm(s.turn))} đang có <b>${s.pt[s.turn]}</b> / ${s.tg}</div>`,dice:[s.d],btns:[['🎲 Gieo',{r:1}],['✋ Dừng',{s:1},s.pt[s.turn]>0,1]]})}});
/* 2. Mexico */
const mxV=d=>{const h=Math.max(...d),l=Math.min(...d);return h===2&&l===1?1000:h===l?100+h:h*10+l},mxN=d=>{if(!d)return '—';const v=mxV(d);return v===1000?'21 Mexico!':v>100?'đôi '+(v-100):String(v)};
function mxF38(s,w){const st=s.pl[s.st],o=arOth(s,w);if(w===st){s.lim=s.n;s.n=0;s.turn=o;s.d=[0,0];s.last=`${arNm(w)} chốt ${mxN(s.v[w])} sau ${s.lim} lần gieo`;return s}
  const va=mxV(s.v[st]),vb=mxV(s.v[w]),win=va>vb?st:vb>va?w:'';if(win)s.pt[win]++;s.last=`${arNm(st)} ${mxN(s.v[st])} · ${arNm(w)} ${mxN(s.v[w])} → ${win?arNm(win)+' thắng vòng':'hoà vòng'}`;
  if(win&&s.pt[win]>=3){arWin(s,win);return s}s.st=1-s.st;s.pv=s.v;s.v={};s.n=0;s.lim=3;s.turn=s.pl[s.st];s.d=[0,0];return s}
dr38({k:'mexico',n:'Mexico (xúc xắc đôi)',e:'🌵',desc:'Mỗi vòng, mỗi người gieo 2 xúc xắc tối đa 3 lần — lần gieo CUỐI mới tính; người gieo trước quyết định số lần, người sau chỉ được gieo tối đa bằng số lần đó. Đọc số: chữ số lớn đứng trước (5 và 3 = 53). Thứ tự: 21 “Mexico” lớn nhất > các đôi (66 > 55 > … > 11) > số thường (65 > 64 > … > 31). Lớn hơn thì thắng vòng; thắng 3 vòng trước thì thắng ván.',
  init:(p,r,a,b)=>dst38(a,b,{st:0,n:0,lim:3,v:{},d:[0,0]}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(a.r){if(s.n>=s.lim)return null;s.d=rl38(2);s.v[w]=s.d.slice();s.n++;s.last=`${arNm(w)} gieo được ${mxN(s.d)}`;if(s.n>=s.lim)return mxF38(s,w);return s}
    if(a.s&&s.n>0)return mxF38(s,w);return null},
  msg:s=>line38(s)+' (thắng 3 vòng)'+(s.last?' — '+s.last:''),
  view(el,s,me){const o=arOth(s,s.turn);dv38(el,s,me,{top:`<div class="dv38-t">${s.pl.map(q=>`${esc(arNm(q))}: <b>${mxN(s.v[q])}</b>`).join(' · ')}</div>`,dice:s.d,
    btns:[[`🎲 Gieo (còn ${s.lim-s.n})`,{r:1},s.n<s.lim],['✋ Chốt',{s:1},s.n>0,1]],foot:s.v[o]&&s.turn!==s.pl[s.st]?`<div class="dv38-t sm">Cần vượt ${mxN(s.v[o])} trong ${s.lim} lần</div>`:''})}});
/* 3. Heo hai xúc xắc */
dr38({k:'pig2',n:'Heo hai xúc xắc',e:'🐷',desc:'Đến lượt, gieo 2 xúc xắc bao nhiêu lần tuỳ thích để cộng điểm tạm, rồi bấm “Cất” để cộng vào tổng. Ra MỘT con 1: mất điểm tạm và mất lượt. Ra HAI con 1: mất sạch cả TỔNG điểm! Ai đạt mốc trước thì thắng.',
  dims:[{k:'tg',l:'Mốc thắng',o:[[100,'100 điểm'],[50,'50 điểm'],[150,'150 điểm']]}],init:(p,r,a,b)=>dst38(a,b,{tg:p.tg||100,tt:0,d:[0,0]}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w);
    if(a.r){const d=rl38(2);s.d=d;if(d[0]===1&&d[1]===1){s.last=`💀 ${arNm(w)} ra hai con 1 — mất sạch ${s.pt[w]+s.tt} điểm!`;s.pt[w]=0;s.tt=0;s.turn=o}else if(d.includes(1)){s.last=`💥 ${arNm(w)} ra con 1 — mất ${s.tt} điểm tạm`;s.tt=0;s.turn=o}else{s.tt+=d[0]+d[1];s.last=''}return s}
    if(a.s&&s.tt){s.pt[w]+=s.tt;s.last=`💰 ${arNm(w)} cất ${s.tt} điểm`;s.tt=0;if(s.pt[w]>=s.tg)arWin(s,w);else{s.turn=o;s.d=[0,0]}return s}return null},
  msg:s=>line38(s)+' / '+s.tg+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{top:`<div class="dv38-t">Điểm tạm của ${esc(arNm(s.turn))}: <b>${s.tt}</b></div>`,dice:s.d,cls:v=>v===1?'x':'',btns:[['🎲 Gieo',{r:1}],[`💰 Cất ${s.tt}`,{s:1},s.tt>0,1]]})}});
/* 4. Trên – dưới 7 */
dr38({k:'ou7',n:'Trên – dưới 7',e:'7️⃣',desc:'Đến lượt, đoán trước tổng 2 xúc xắc sẽ DƯỚI 7, ĐÚNG 7 hay TRÊN 7 rồi gieo. Đoán đúng Dưới/Trên được +1 điểm, đoán trúng ĐÚNG 7 được +4 điểm (khó hơn nhiều!). Ai đạt mốc trước thì thắng.',
  dims:[{k:'tg',l:'Mốc',o:[[10,'10 điểm'],[6,'6 điểm'],[15,'15 điểm']]}],init:(p,r,a,b)=>dst38(a,b,{tg:p.tg||10,d:[0,0]}),
  act(s,a,w){if(!arMy(s,w)||!['u','e','o'].includes(a.g))return null;s=arCl(s);const d=rl38(2),t=d[0]+d[1],k=t<7?'u':t===7?'e':'o',pt=a.g===k?(k==='e'?4:1):0;s.d=d;s.pt[w]+=pt;
    s.last=`${arNm(w)} đoán ${{u:'dưới 7',e:'đúng 7',o:'trên 7'}[a.g]} — ra ${t}: ${pt?'+'+pt+' 🎉':'trượt'}`;if(s.pt[w]>=s.tg)arWin(s,w);else s.turn=arOth(s,w);return s},
  msg:s=>line38(s)+' / '+s.tg+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{dice:s.d,top:`<div class="dv38-t">${tn38(s,me)}: đoán rồi gieo</div>`,btns:[['⬇️ Dưới 7',{g:'u'}],['🎯 Đúng 7 (+4)',{g:'e'}],['⬆️ Trên 7',{g:'o'}]]})}});
/* 5. Chicago 11 vòng */
function chE38(s,w){s.ph='';if(w===s.pl[1]){s.rd++;if(s.rd>=11){arCmp(s,s.pt[s.pl[0]],s.pt[s.pl[1]]);return s}}s.turn=arOth(s,w);return s}
dr38({k:'chicago',n:'Chicago 11 vòng',e:'🏙️',desc:'11 vòng: vòng 1 có số mục tiêu là 2, vòng 2 là 3… vòng 11 là 12. Mỗi vòng, mỗi người gieo 2 xúc xắc MỘT lần — tổng bằng đúng số mục tiêu thì được cộng chính số đó. Cả ván mỗi người có thêm ĐÚNG 1 lần “gieo lại” — để dành cho vòng điểm cao nhé! Sau 11 vòng ai nhiều điểm hơn thắng.',
  init:(p,r,a,b)=>dst38(a,b,{rd:0,d:[0,0],re:{[a]:1,[b]:1},ph:''}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const tg=s.rd+2;
    if((a.r&&s.ph!=='dec')||(a.re&&s.ph==='dec'&&s.re[w])){if(a.re)s.re[w]=0;const d=rl38(2);s.d=d;if(d[0]+d[1]===tg){s.pt[w]+=tg;s.last=`🎯 ${arNm(w)} trúng ${tg}! +${tg}`;return chE38(s,w)}
      s.last=`${arNm(w)} ra ${d[0]+d[1]} — trượt`;if(s.re[w]&&!a.re){s.ph='dec';return s}return chE38(s,w)}
    if(a.s&&s.ph==='dec')return chE38(s,w);return null},
  view(el,s,me){const tg=s.rd+2;dv38(el,s,me,{top:`<div class="dv38-t">Vòng ${Math.min(11,s.rd+1)}/11 — mục tiêu <b>${Math.min(12,tg)}</b> · 🔁 ${s.pl.map(q=>`${esc(arNm(q))} ${s.re[q]?'còn':'hết'}`).join(', ')} lượt gieo lại</div>`,dice:s.d,
    btns:s.ph==='dec'?[['🔁 Gieo lại (1 lần/ván)',{re:1}],['➡️ Bỏ qua',{s:1},true,1]]:[['🎲 Gieo',{r:1}]]})}});
/* 6. Bunco */
function bnR38(s,bw){const [A,B]=s.pl,w=bw||(s.rp[A]>s.rp[B]?A:s.rp[B]>s.rp[A]?B:'');if(w)s.pt[w]++;s.last+=` · Vòng ${s.rd}: ${w?arNm(w)+' thắng':'hoà'}`;
  if(s.rd>=6){if(s.pt[A]!==s.pt[B])arWin(s,s.pt[A]>s.pt[B]?A:B);else arCmp(s,s.tot[A],s.tot[B]);return s}s.rd++;s.rp={[A]:0,[B]:0};s.turn=A;return s}
dr38({k:'bunco',n:'Bunco',e:'🎰',desc:'6 vòng: vòng 1 săn số 1, vòng 2 săn số 2… Đến lượt, gieo 3 xúc xắc: mỗi con ra đúng số của vòng được +1; ba con giống nhau (khác số vòng) được +5; ba con ĐÚNG số vòng là BUNCO +21 và thắng vòng luôn! Còn ghi được điểm thì gieo tiếp; lần gieo không được điểm nào thì hết lượt. Mỗi vòng mỗi người 1 lượt — nhiều điểm vòng hơn thắng vòng; thắng nhiều vòng nhất thì thắng ván.',
  init:(p,r,a,b)=>dst38(a,b,{rd:1,rp:{[a]:0,[b]:0},tot:{[a]:0,[b]:0},d:[0,0,0]}),
  act(s,a,w){if(!arMy(s,w)||!a.r)return null;s=arCl(s);const d=rl38(3),R=s.rd;s.d=d;let pt=0,bun=0;if(d.every(x=>x===R)){pt=21;bun=1}else if(d[0]===d[1]&&d[1]===d[2])pt=5;else pt=d.filter(x=>x===R).length;
    s.rp[w]+=pt;s.tot[w]+=pt;if(bun){s.last=`🎉 BUNCO! ${arNm(w)}`;return bnR38(s,w)}if(pt){s.last=`${arNm(w)} +${pt} (vòng này ${s.rp[w]}) — gieo tiếp!`;return s}
    s.last=`${arNm(w)} không được điểm — hết lượt`;if(w===s.pl[0]){s.turn=s.pl[1];return s}return bnR38(s,null)},
  msg:s=>`Thắng vòng: ${line38(s)}`+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{top:`<div class="dv38-t">Vòng ${s.rd}/6 — săn số <b>${s.rd}</b> · điểm vòng: ${s.pl.map(q=>`${esc(arNm(q))} ${s.rp[q]}`).join(' · ')}</div>`,dice:s.d,cls:v=>v===s.rd?'ok':'',btns:[['🎲 Gieo',{r:1}]]})}});
/* 7. Vẽ con bọ */
const BT38=[[6,'thân',1],[5,'đầu',1],[4,'chân',6],[3,'mắt',2],[2,'râu',2],[1,'đuôi',1]];
function btNeed38(P,v){const c=P[v]||0,mx=BT38.find(q=>q[0]===v)[2];if(c>=mx)return false;if(v!==6&&!P[6])return false;if((v===3||v===2)&&!P[5])return false;return true}
function btSvg38(P,i){const c=i?'#1d4ed8':'#e63946',n=f=>P[f]||0;let h='';const L=[[30,50,10,40],[30,65,8,65],[30,80,10,92],[70,50,90,40],[70,65,92,65],[70,80,90,92]];
  for(let k=0;k<n(4);k++){const l=L[k];h+=`<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="#333" stroke-width="4" stroke-linecap="round"/>`}
  if(n(1))h+='<line x1="50" y1="98" x2="50" y2="116" stroke="#333" stroke-width="4" stroke-linecap="round"/>';
  h+=n(6)?`<ellipse cx="50" cy="68" rx="24" ry="32" fill="${c}"/><line x1="50" y1="40" x2="50" y2="99" stroke="#0005" stroke-width="2"/><circle cx="40" cy="60" r="4" fill="#0004"/><circle cx="60" cy="78" r="4" fill="#0004"/>`:'<ellipse cx="50" cy="68" rx="24" ry="32" fill="none" stroke="#bbb" stroke-dasharray="4 4"/>';
  [[44,18,32,4],[56,18,68,4]].slice(0,n(2)).forEach(a=>h+=`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" stroke="#333" stroke-width="3" stroke-linecap="round"/><circle cx="${a[2]}" cy="${a[3]}" r="3" fill="#333"/>`);
  if(n(5))h+='<circle cx="50" cy="28" r="14" fill="#333"/>';[[44,26],[56,26]].slice(0,n(3)).forEach(e=>h+=`<circle cx="${e[0]}" cy="${e[1]}" r="4" fill="#fff"/><circle cx="${e[0]}" cy="${e[1]+1}" r="2" fill="#000"/>`);return h}
dr38({k:'beetle',n:'Vẽ con bọ',e:'🐞',desc:'Thi vẽ con bọ bằng xúc xắc: 6 = thân, 5 = đầu, 4 = chân (cần 6 cái), 3 = mắt (2), 2 = râu (2), 1 = đuôi. Phải có THÂN trước mới gắn được bộ phận khác; có ĐẦU mới gắn được mắt và râu. Gieo ra bộ phận dùng được thì vẽ thêm và gieo tiếp; ra số chưa dùng được thì hết lượt. Ai vẽ xong con bọ (13 nét) trước thì thắng!',
  init:(p,r,a,b)=>dst38(a,b,{p:{[a]:{},[b]:{}},d:0}),
  act(s,a,w){if(!arMy(s,w)||!a.r)return null;s=arCl(s);const v=rl38(1)[0],P=s.p[w],nm=BT38.find(q=>q[0]===v)[1];s.d=v;
    if(btNeed38(P,v)){P[v]=(P[v]||0)+1;s.pt[w]=Object.values(P).reduce((x,y)=>x+y,0);s.last=`✏️ ${arNm(w)} vẽ thêm ${nm} — gieo tiếp!`;if(s.pt[w]>=13)arWin(s,w)}else{s.last=`${arNm(w)} ra ${v} (${nm}) — chưa dùng được, hết lượt`;s.turn=arOth(s,w)}return s},
  msg:s=>`${arNm(s.pl[0])} ${s.pt[s.pl[0]]}/13 · ${arNm(s.pl[1])} ${s.pt[s.pl[1]]}/13`+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{top:`<div class="bt38">${s.pl.map((q,i)=>`<div class="${s.turn===q?'on':''}"><svg viewBox="0 0 100 120">${btSvg38(s.p[q],i)}</svg><small>${esc(arNm(q))}</small></div>`).join('')}</div><div class="dv38-t sm">6 thân · 5 đầu · 4 chân · 3 mắt · 2 râu · 1 đuôi</div>`,dice:[s.d],btns:[['🎲 Gieo',{r:1}]]})}});
/* 8. Leo thang 1 → 12 */
dr38({k:'clock',n:'Leo thang 1 → 12',e:'🪜',desc:'Mỗi người leo từ bậc 1 lên bậc 12. Đến lượt, gieo 2 xúc xắc: được dùng giá trị của 1 con, hoặc TỔNG 2 con, nếu bằng số bậc tiếp theo. Dùng được cả 2 con liên tiếp (đang cần 3, ra 3 và 4 → lên luôn 2 bậc). Leo được thì gieo tiếp; không leo được bậc nào thì hết lượt. Ai lên tới 12 trước thì thắng.',
  init:(p,r,a,b)=>dst38(a,b,{nd:{[a]:1,[b]:1},d:[0,0]}),
  act(s,a,w){if(!arMy(s,w)||!a.r)return null;s=arCl(s);const d=rl38(2);s.d=d;let n=s.nd[w];const n0=n;
    if(d[0]===n||d[1]===n){const f=d[0]===n?0:1;n++;if(d[1-f]===n)n++}else if(d[0]+d[1]===n)n++;s.nd[w]=n;s.pt[w]=n-1;
    if(n>12){s.last=`🏁 ${arNm(w)} lên tới 12!`;arWin(s,w);return s}if(n>n0)s.last=`🪜 ${arNm(w)} lên bậc ${n-1} — gieo tiếp!`;else{s.last=`${arNm(w)} cần ${n} nhưng ra ${d[0]} & ${d[1]} — hết lượt`;s.turn=arOth(s,w)}return s},
  view(el,s,me){dv38(el,s,me,{top:`<div class="cl38">${s.pl.map((q,i)=>`<div><small>${esc(arNm(q))} — cần ${Math.min(12,s.nd[q])}</small><div>${[...Array(12)].map((_,k)=>`<i class="${k<s.nd[q]-1?'p'+i:''}">${k+1}</i>`).join('')}</div></div>`).join('')}</div>`,dice:s.d,btns:[['🎲 Gieo',{r:1}]]})}});
/* 9. Poker xúc xắc */
function pkR38(d){const c={};d.forEach(v=>c[v]=(c[v]||0)+1);const g=Object.entries(c).map(([v,n])=>[n,+v]).sort((x,y)=>y[0]-x[0]||y[1]-x[1]),cs=g.map(x=>x[0]).join(''),st=new Set(d).size===5&&Math.max(...d)-Math.min(...d)===4;
  const r=cs==='5'?7:cs==='41'?6:cs==='32'?5:st?4:cs==='311'?3:cs==='221'?2:cs==='2111'?1:0;return r*1e5+g.reduce((t,x)=>t*7+x[1],0)}
const PKN38=['Mậu thầu','Một đôi','Thú (2 đôi)','Bộ ba','Sảnh','Cù lũ','Tứ quý','Ngũ quý'],pkN38=d=>d&&d[0]?PKN38[Math.floor(pkR38(d)/1e5)]:'—';
function pkF38(s,w){const st=s.pl[s.st],o=arOth(s,w),z=[0,0,0,0,0];if(w===st){s.turn=o;s.n=0;s.hd=z.slice();s.d=z.slice();s.last=`${arNm(w)} chốt: ${pkN38(s.v[w])}`;return s}
  const va=pkR38(s.v[st]),vb=pkR38(s.v[w]),win=va>vb?st:vb>va?w:'';if(win)s.pt[win]++;s.last=`${arNm(st)}: ${pkN38(s.v[st])} · ${arNm(w)}: ${pkN38(s.v[w])} → ${win?arNm(win)+' thắng vòng':'hoà vòng'}`;
  if(win&&s.pt[win]>=3){arWin(s,win);return s}s.st=1-s.st;s.turn=s.pl[s.st];s.n=0;s.hd=z.slice();s.d=z.slice();s.pv=s.v;s.v={};return s}
dr38({k:'pokerd',n:'Poker xúc xắc',e:'🂡',desc:'Mỗi vòng, mỗi người gieo 5 xúc xắc tối đa 3 lần; giữa các lần, chạm vào xúc xắc để GIỮ lại, chỉ gieo lại những con chưa giữ. Bộ cuối cùng xếp hạng như bài poker: Ngũ quý > Tứ quý > Cù lũ (3+2) > Sảnh (5 số liên tiếp) > Bộ ba > Thú (2 đôi) > Một đôi > Mậu thầu. Bộ mạnh hơn thắng vòng; thắng 3 vòng trước thì thắng ván.',
  init:(p,r,a,b)=>dst38(a,b,{d:[0,0,0,0,0],hd:[0,0,0,0,0],n:0,st:0,v:{}}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);if(a.h!=null){if(s.n<1||s.n>=3||!(a.h>=0&&a.h<5))return null;s.hd[a.h]^=1;return s}
    if(a.r){if(s.n>=3)return null;s.d=s.d.map((v,i)=>s.n&&s.hd[i]?v:rl38(1)[0]);s.n++;s.v[w]=s.d.slice();s.last='';if(s.n>=3)return pkF38(s,w);return s}
    if(a.s&&s.n>0)return pkF38(s,w);return null},
  msg:s=>line38(s)+' (thắng 3 vòng)'+(s.last?' — '+s.last:''),
  view(el,s,me){const o=arOth(s,s.turn);dv38(el,s,me,{top:`<div class="dv38-t">${esc(arNm(s.turn))}: <b>${s.n?pkN38(s.d):'chưa gieo'}</b>${s.v[o]?` · cần vượt ${esc(arNm(o))}: ${pkN38(s.v[o])}`:''}</div>`,dice:s.d,held:s.hd,hold:s.n>=1&&s.n<3,
    btns:[[`🎲 Gieo${s.n?' lại':''} (còn ${3-s.n})`,{r:1},s.n<3],['✋ Chốt',{s:1},s.n>0,1]],foot:s.n>=1&&s.n<3?'<div class="dv38-t sm">Chạm xúc xắc để giữ / bỏ giữ</div>':''})}});
/* 10. Leo núi liều (11 cột) */
const CS38=[3,5,7,9,11,13,11,9,7,5,3];
function csOpt38(s,w){const d=s.d,P=[[d[0]+d[1],d[2]+d[3]],[d[0]+d[2],d[1]+d[3]],[d[0]+d[3],d[1]+d[2]]],tk=Object.keys(s.tm).map(Number),O=[],seen=new Set(),h=c=>s.pos[w][c-2]+(s.tm[c]||0),ok=c=>!s.cl[c]&&h(c)<CS38[c-2],
    add=o=>{const k=o.slice().sort((x,y)=>x-y).join('+');if(!seen.has(k)){seen.add(k);O.push(o)}};
  P.forEach(([a,b])=>{const nw=[...new Set([a,b])].filter(c=>!tk.includes(c)).length;if(ok(a)&&ok(b)&&tk.length+nw<=3)add([a,b]);else[a,b].forEach(c=>{if(ok(c)&&(tk.includes(c)||tk.length<3))add([c])})});return O}
dr38({k:'climb',n:'Leo núi liều',e:'⛰️',desc:'11 đường leo đánh số 2→12 (đường giữa dài nhất). Đến lượt, gieo 4 xúc xắc rồi CHIA thành 2 cặp — tổng mỗi cặp là số đường được leo thêm 1 bậc (cờ trắng tạm thời; mỗi lượt chỉ được leo tối đa 3 đường). Leo xong thì chọn: gieo tiếp hay DỪNG để cắm cờ giữ thành quả. Nếu lần gieo không chia được cặp nào leo được → “ngã”, mất hết bậc tạm của lượt. Lên tới đỉnh 3 đường trước thì thắng!',
  init:(p,r,a,b)=>dst38(a,b,{pos:{[a]:Array(11).fill(0),[b]:Array(11).fill(0)},tm:{},cl:{},d:[0,0,0,0],ph:'roll',op:[]}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w);
    if(a.r&&s.ph==='roll'){s.d=rl38(4);s.op=csOpt38(s,w);if(!s.op.length){s.last=`💥 ${arNm(w)} ngã — mất ${Object.values(s.tm).reduce((x,y)=>x+y,0)} bậc tạm`;s.tm={};s.turn=o;return s}s.ph='pick';s.last='';return s}
    if(a.o!=null&&s.ph==='pick'){const op=s.op[a.o];if(!op)return null;op.forEach(c=>{if(s.pos[w][c-2]+(s.tm[c]||0)<CS38[c-2])s.tm[c]=(s.tm[c]||0)+1});s.ph='roll';s.op=[];return s}
    if(a.s&&s.ph==='roll'&&Object.keys(s.tm).length){let got=[];Object.entries(s.tm).forEach(([c,n])=>{c=+c;s.pos[w][c-2]=Math.min(CS38[c-2],s.pos[w][c-2]+n);if(s.pos[w][c-2]>=CS38[c-2]&&!s.cl[c]){s.cl[c]=w;got.push(c)}});s.tm={};
      s.pt[w]=Object.values(s.cl).filter(q=>q===w).length;s.last=`🚩 ${arNm(w)} dừng`+(got.length?` — chiếm đỉnh ${got.join(', ')}!`:'');if(s.pt[w]>=3)arWin(s,w);else{s.turn=o;s.d=[0,0,0,0]}return s}return null},
  msg:s=>`Đỉnh đã chiếm: ${line38(s)} / 3`+(s.last?' — '+s.last:''),
  view(el,s,me){const my=arMy(s,me),w=s.turn;el.innerHTML=`<div class="dv38"><div class="cs38">${CS38.map((H,j)=>{const c=j+2,own=s.cl[c];return `<div class="${own?'own p'+s.pl.indexOf(own):''}"><b>${c}</b><div style="height:${H*13}px">${[...Array(H)].map((_,y)=>{const lv=y+1,
      m=s.pl.map((q,i)=>s.pos[q][j]===lv?`<i class="m${i}"></i>`:'').join('')+(s.tm[c]&&s.pos[w][j]+s.tm[c]===lv?'<i class="mt"></i>':'');return `<span>${m}</span>`}).reverse().join('')}</div></div>`}).join('')}</div>
    <div class="dv38-d">${s.d.map(v=>dz38(v)).join('')}</div>${my?`<div class="dv38-b">${s.ph==='pick'?s.op.map((o,i)=>`<button class="btn" data-o="${i}">⛰️ Leo ${o.join(' và ')}</button>`).join(''):`<button class="btn" data-r="1">🎲 Gieo</button><button class="btn ghost" data-s="1" ${Object.keys(s.tm).length?'':'disabled'}>🚩 Dừng & giữ</button>`}</div>`:''}</div>`;
    if(!my)return;el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>arAct({o:+x.dataset.o}));const r=el.querySelector('[data-r]'),st=el.querySelector('[data-s]');if(r)r.onclick=()=>arAct({r:1});if(st)st.onclick=()=>arAct({s:1})}});
/* 11. Caro xúc xắc */
function cxT38(s,w,t){const E=[],O=[];s.L.forEach((v,i)=>{if(v!==t)return;if(!s.b[i])E.push(i);else if(s.b[i]!==w)O.push(i)});return E.length?E:O}
dr38({k:'caro',n:'Caro xúc xắc',e:'🎲',desc:'Bàn 5×5, mỗi ô ghi một số từ 2 đến 12. Đến lượt, gieo 2 xúc xắc rồi đặt quân vào một ô TRỐNG có số bằng tổng vừa gieo. Nếu ô trống mang số đó đã hết, bạn được “cướp” một ô của đối phương mang số đó. Không có ô hợp lệ thì mất lượt. Ai có 4 quân liền hàng (ngang, dọc, chéo) trước thì thắng.',
  init:(p,r,a,b)=>dst38(a,b,{L:shufR([2,12,3,3,11,11,4,4,10,10,5,5,5,9,9,9,6,6,6,7,7,7,8,8,8],r),b:Array(25).fill(''),d:[0,0],ph:'roll',ply:0,line:[],lt:-1}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const o=arOth(s,w);
    if(a.r&&s.ph==='roll'){const d=rl38(2),t=d[0]+d[1];s.d=d;if(!cxT38(s,w,t).length){s.last=`${arNm(w)} ra ${t} — không còn ô hợp lệ, mất lượt`;s.turn=o;return s}s.ph='pick';s.last='';return s}
    if(a.i!=null&&s.ph==='pick'){if(!cxT38(s,w,s.d[0]+s.d[1]).includes(a.i))return null;const st=!!s.b[a.i];s.b[a.i]=w;s.ph='roll';s.ply++;s.lt=a.i;s.last=st?`🏴‍☠️ ${arNm(w)} cướp ô số ${s.L[a.i]}!`:'';
      const L=arLine(s.b,5,5,a.i,4);if(L){s.line=L;arWin(s,w)}else if(s.ply>=120)arWin(s,'draw');else s.turn=o;return s}return null},
  msg:(s,me)=>`${arNm(s.pl[0])} 🔴 · ${arNm(s.pl[1])} 🔵 — ${tn38(s,me)}`+(s.last?' — '+s.last:''),
  view(el,s,me){const my=arMy(s,me),T=my&&s.ph==='pick'?cxT38(s,me,s.d[0]+s.d[1]):[];
    el.innerHTML=`<div class="dv38"><div class="cx38">${s.L.map((v,i)=>`<button data-i="${i}" class="${s.b[i]?'p'+s.pl.indexOf(s.b[i]):''} ${T.includes(i)?'tg':''} ${s.line.includes(i)?'hl':''} ${s.lt===i?'last':''}"><small>${v}</small>${s.b[i]?(s.pl.indexOf(s.b[i])?'🔵':'🔴'):''}</button>`).join('')}</div>
      <div class="dv38-d">${s.d.map(v=>dz38(v)).join('')}</div>${my&&s.ph==='roll'?'<div class="dv38-b"><button class="btn" data-r="1">🎲 Gieo</button></div>':''}${my&&s.ph==='pick'?`<div class="dv38-t">Tổng <b>${s.d[0]+s.d[1]}</b> — chạm ô sáng để đặt quân</div>`:''}</div>`;
    if(!my)return;const r=el.querySelector('[data-r]');if(r)r.onclick=()=>arAct({r:1});el.querySelectorAll('.cx38 .tg').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* 12. Kẹt bùn 2 & 5 */
dr38({k:'mud',n:'Kẹt bùn 2 & 5',e:'🟫',desc:'Mỗi lượt bắt đầu với 5 xúc xắc. Gieo: con nào ra 2 hoặc 5 bị “kẹt bùn” (loại ra). Lần gieo KHÔNG có con 2 hay 5 nào thì được cộng tổng các mặt vừa gieo. Cứ gieo tiếp với số xúc xắc còn lại cho tới khi tất cả bị kẹt thì hết lượt. Mỗi người chơi đủ số lượt, ai tổng điểm cao hơn thắng.',
  dims:[{k:'tr',l:'Số lượt',o:[[3,'3 lượt'],[5,'5 lượt']]}],init:(p,r,a,b)=>dst38(a,b,{tr:p.tr||3,t:0,n:5,d:[],tt:0}),
  act(s,a,w){if(!arMy(s,w)||!a.r)return null;s=arCl(s);const d=rl38(s.n),st=d.filter(v=>v===2||v===5).length;s.d=d;
    if(!st){const g=d.reduce((x,y)=>x+y,0);s.tt+=g;s.pt[w]+=g;s.last=`${arNm(w)} +${g}`}else{s.n-=st;s.last=`${arNm(w)} kẹt ${st} con`}
    if(s.n<=0){s.last+=` — hết lượt (lượt này ${s.tt} điểm)`;s.n=5;s.tt=0;if(w===s.pl[1]){s.t++;if(s.t>=s.tr){arCmp(s,s.pt[s.pl[0]],s.pt[s.pl[1]]);return s}}s.turn=arOth(s,w)}return s},
  msg:s=>line38(s)+` — lượt ${Math.min(s.t+1,s.tr)}/${s.tr}`+(s.last?' — '+s.last:''),
  view(el,s,me){dv38(el,s,me,{top:`<div class="dv38-t">${esc(arNm(s.turn))}: lượt này <b>${s.tt}</b> điểm · còn ${s.n} xúc xắc</div>`,dice:s.d,cls:v=>v===2||v===5?'x':'',btns:[[`🎲 Gieo ${s.n} con`,{r:1}]]})}});
