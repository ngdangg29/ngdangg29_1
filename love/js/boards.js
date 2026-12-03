/* ================= NHÀ 3D 3.1 – ĐỢT C (2/2): Cờ & trí tuệ — cờ tướng, cờ vua, ô ăn quan, cờ caro biến thể =================
   Đủ luật: cờ vua (nhập thành, bắt tốt qua đường, phong hậu, chiếu hết/hoà pat), cờ tướng (cản mã, cản tượng, pháo nhảy, tướng đối mặt),
   ô ăn quan (rải, ăn liên tiếp, hết dân thì rải lại), caro 15×15 chặn hai đầu. Chơi với người ấy (đồng bộ) hoặc với máy. */
const CHS={
  init(){const r='RNBQKBNR',b=Array(64).fill('');for(let i=0;i<8;i++){b[i]='b'+r[i];b[8+i]='bP';b[48+i]='wP';b[56+i]='w'+r[i]}return {b,t:'w',c:'KQkq',ep:-1}},
  att(b,sq,by){const r=sq>>3,f=sq&7,at=(rr,ff)=>rr>=0&&rr<8&&ff>=0&&ff<8?b[rr*8+ff]:null,pd=by==='w'?1:-1;
    for(const df of[-1,1])if(at(r+pd,f+df)===by+'P')return true;
    for(const[dr,df]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])if(at(r+dr,f+df)===by+'N')return true;
    for(const[dr,df]of[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]])if(at(r+dr,f+df)===by+'K')return true;
    for(const[dr,df,ps]of[[1,0,'RQ'],[-1,0,'RQ'],[0,1,'RQ'],[0,-1,'RQ'],[1,1,'BQ'],[1,-1,'BQ'],[-1,1,'BQ'],[-1,-1,'BQ']]){let rr=r+dr,ff=f+df;while(rr>=0&&rr<8&&ff>=0&&ff<8){const p=b[rr*8+ff];if(p){if(p[0]===by&&ps.includes(p[1]))return true;break}rr+=dr;ff+=df}}return false},
  gen(s){const {b,t}=s,o=t==='w'?'b':'w',mv=[];for(let i=0;i<64;i++){const p=b[i];if(!p||p[0]!==t)continue;const r=i>>3,f=i&7,k=p[1],add=(to,pr)=>mv.push({f:i,t:to,pr:pr||''});
      const inb=(rr,ff)=>rr>=0&&rr<8&&ff>=0&&ff<8,emp=(rr,ff)=>inb(rr,ff)&&!b[rr*8+ff],opp=(rr,ff)=>inb(rr,ff)&&b[rr*8+ff]&&b[rr*8+ff][0]===o;
      if(k==='P'){const d=t==='w'?-1:1,st=t==='w'?6:1,last=t==='w'?0:7;if(emp(r+d,f)){add((r+d)*8+f,r+d===last?'Q':'');if(r===st&&emp(r+2*d,f))add((r+2*d)*8+f)}
        for(const df of[-1,1]){if(!inb(r+d,f+df))continue;if(opp(r+d,f+df))add((r+d)*8+f+df,r+d===last?'Q':'');else if((r+d)*8+f+df===s.ep)add(s.ep,'ep')}}
      else if(k==='N'||k==='K'){const D=k==='N'?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]:[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];for(const[dr,df]of D)if(emp(r+dr,f+df)||opp(r+dr,f+df))add((r+dr)*8+f+df);
        if(k==='K'){const row=t==='w'?7:0;if(i===row*8+4&&!CHS.att(b,i,o)){if(s.c.includes(t==='w'?'K':'k')&&b[row*8+7]===t+'R'&&!b[row*8+5]&&!b[row*8+6]&&!CHS.att(b,row*8+5,o))add(row*8+6,'OO');
          if(s.c.includes(t==='w'?'Q':'q')&&b[row*8]===t+'R'&&!b[row*8+3]&&!b[row*8+2]&&!b[row*8+1]&&!CHS.att(b,row*8+3,o))add(row*8+2,'OOO')}}}
      else{const D=k==='R'?[[1,0],[-1,0],[0,1],[0,-1]]:k==='B'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
        for(const[dr,df]of D){let rr=r+dr,ff=f+df;while(inb(rr,ff)){const q=b[rr*8+ff];if(q){if(q[0]===o)add(rr*8+ff);break}add(rr*8+ff);rr+=dr;ff+=df}}}}return mv},
  apply(s,m){const b=s.b.slice(),p=b[m.f],t=s.t;let c=s.c,ep=-1;b[m.t]=m.pr==='Q'?t+'Q':p;b[m.f]='';if(m.pr==='ep')b[m.t+(t==='w'?8:-8)]='';
    if(m.pr==='OO'){const r=m.t>>3;b[r*8+5]=b[r*8+7];b[r*8+7]=''}if(m.pr==='OOO'){const r=m.t>>3;b[r*8+3]=b[r*8];b[r*8]=''}
    if(p[1]==='P'&&Math.abs(m.t-m.f)===16)ep=(m.t+m.f)/2;if(p[1]==='K')c=c.replace(t==='w'?/[KQ]/g:/[kq]/g,'');[[56,'Q'],[63,'K'],[0,'q'],[7,'k']].forEach(([q,ch])=>{if(m.f===q||m.t===q)c=c.replace(ch,'')});return {b,t:t==='w'?'b':'w',c,ep}},
  legal(s){return CHS.gen(s).filter(m=>{const n=CHS.apply(s,m);return !CHS.att(n.b,n.b.indexOf(s.t+'K'),n.t)})},
  status(s){if(CHS.legal(s).length)return '';return CHS.att(s.b,s.b.indexOf(s.t+'K'),s.t==='w'?'b':'w')?'mate':'draw'},
  check(s){return CHS.att(s.b,s.b.indexOf(s.t+'K'),s.t==='w'?'b':'w')},val:{P:1,N:3,B:3.2,R:5,Q:9,K:0},sides:['w','b'],W:8,H:8,
  glyph:{K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'}};
const XQ={
  init(){const b=Array(90).fill(''),back='RHEAKAEHR';for(let c=0;c<9;c++){b[c]='b'+back[c];b[81+c]='r'+back[c]}b[19]=b[25]='bC';b[64]=b[70]='rC';for(let c=0;c<9;c+=2){b[27+c]='bP';b[54+c]='rP'}return {b,t:'r'}},
  pal(t,r,c){return c>=3&&c<=5&&(t==='r'?r>=7&&r<=9:r>=0&&r<=2)},
  gen(s,t=s.t){const b=s.b,o=t==='r'?'b':'r',mv=[],ok=(r,c)=>r>=0&&r<10&&c>=0&&c<9,can=(r,c)=>ok(r,c)&&(!b[r*9+c]||b[r*9+c][0]===o);
    for(let i=0;i<90;i++){const p=b[i];if(!p||p[0]!==t)continue;const r=Math.floor(i/9),c=i%9,k=p[1],add=(rr,cc)=>{if(can(rr,cc))mv.push({f:i,t:rr*9+cc})};
      if(k==='K')[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,d])=>{if(XQ.pal(t,r+a,c+d))add(r+a,c+d)});
      else if(k==='A')[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([a,d])=>{if(XQ.pal(t,r+a,c+d))add(r+a,c+d)});
      else if(k==='E')[[2,2],[2,-2],[-2,2],[-2,-2]].forEach(([a,d])=>{const rr=r+a,cc=c+d;if(ok(rr,cc)&&!b[(r+a/2)*9+c+d/2]&&(t==='r'?rr>=5:rr<=4))add(rr,cc)});
      else if(k==='H')[[2,1,1,0],[2,-1,1,0],[-2,1,-1,0],[-2,-1,-1,0],[1,2,0,1],[-1,2,0,1],[1,-2,0,-1],[-1,-2,0,-1]].forEach(([a,d,la,ld])=>{if(ok(r+la,c+ld)&&!b[(r+la)*9+c+ld])add(r+a,c+d)});
      else if(k==='R'||k==='C')[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,d])=>{let rr=r+a,cc=c+d,j=false;while(ok(rr,cc)){const q=b[rr*9+cc];if(k==='R'){if(q){if(q[0]===o)add(rr,cc);break}add(rr,cc)}else if(!j){if(q)j=true;else add(rr,cc)}else if(q){if(q[0]===o)add(rr,cc);break}rr+=a;cc+=d}});
      else if(k==='P'){const f=t==='r'?-1:1;add(r+f,c);if(t==='r'?r<=4:r>=5){add(r,c-1);add(r,c+1)}}}return mv},
  apply(s,m){const b=s.b.slice();b[m.t]=b[m.f];b[m.f]='';return {b,t:s.t==='r'?'b':'r'}},
  inCheck(b,t){const k=b.indexOf(t+'K');if(k<0)return true;const o=t==='r'?'b':'r',k2=b.indexOf(o+'K');if(k2>=0&&k2%9===k%9){let clear=true;for(let i=Math.min(k,k2)+9;i<Math.max(k,k2);i+=9)if(b[i]){clear=false;break}if(clear)return true}return XQ.gen({b},o).some(m=>m.t===k)},
  legal(s){return XQ.gen(s).filter(m=>!XQ.inCheck(XQ.apply(s,m).b,s.t))},status(s){return XQ.legal(s).length?'':'mate'},check(s){return XQ.inCheck(s.b,s.t)},
  val:{P:1,A:2,E:2,H:4,C:4.5,R:9,K:0},sides:['r','b'],W:9,H:10,glyph:{r:{K:'帥',A:'仕',E:'相',H:'傌',R:'俥',C:'炮',P:'兵'},b:{K:'將',A:'士',E:'象',H:'馬',R:'車',C:'砲',P:'卒'}}};
const OAQ={
  init(){const b=Array(12).fill(5);b[0]=b[6]=10;return {b,sc:{x:0,o:0},t:'x'}},own(t){return t==='x'?[1,2,3,4,5]:[7,8,9,10,11]},
  move(s0,i,d){const s=JSON.parse(JSON.stringify(s0)),b=s.b,own=OAQ.own(s.t);if(own.every(k=>!b[k])){own.forEach(k=>b[k]=1);s.sc[s.t]-=5}if(!b[i])return null;let p=i,n=b[i],got=0;b[i]=0;
    for(;;){while(n>0){p=(p+d+12)%12;b[p]++;n--}let q=(p+d+12)%12;if(q===0||q===6)break;if(b[q]>0){n=b[q];b[q]=0;p=q;continue}
      for(;;){const e=(q+d+12)%12;if(b[q]===0&&b[e]>0){got+=b[e];b[e]=0;q=(e+d+12)%12}else break}break}
    s.sc[s.t]+=got;s.t=s.t==='x'?'o':'x';if(!b[0]&&!b[6]){OAQ.own('x').forEach(k=>{s.sc.x+=b[k];b[k]=0});OAQ.own('o').forEach(k=>{s.sc.o+=b[k];b[k]=0});s.end=1}s.got=got;return s},
  moves(s){const own=OAQ.own(s.t),empty=own.every(k=>!s.b[k]);const L=[];own.forEach(i=>{if(empty||s.b[i])[1,-1].forEach(d=>L.push({i,d}))});return L},sides:['x','o']};
const CARO={N:15,init(){return {b:Array(225).fill(''),t:'x',last:-1}},
  win(b,i){const N=15,p=b[i],o=p==='x'?'o':'x',r=Math.floor(i/N),c=i%N;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let n=1,ends=[];for(const s of[1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===p){n++;rr+=dr*s;cc+=dc*s}ends.push(rr>=0&&rr<N&&cc>=0&&cc<N?b[rr*N+cc]:'#')}
    if(n>=5&&!(ends[0]===o&&ends[1]===o))return true}return false},
  score(b,i,p){const N=15,r=Math.floor(i/N),c=i%N;let sc=0;for(const[dr,dc]of[[0,1],[1,0],[1,1],[1,-1]]){let n=1,open=0;for(const s of[1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===p){n++;rr+=dr*s;cc+=dc*s}if(rr>=0&&rr<N&&cc>=0&&cc<N&&!b[rr*N+cc])open++}
    sc+=n>=5?1e6:n===4?(open===2?5e4:open?6e3:0):n===3?(open===2?3e3:open?300:0):n===2?(open===2?120:open?20:0):open}return sc},
  ai(s){const b=s.b,me=s.t,op=me==='x'?'o':'x';let best=112,bs=-1;for(let i=0;i<225;i++){if(b[i])continue;const r=Math.floor(i/15),c=i%15;let near=false;for(let a=-2;a<=2&&!near;a++)for(let d=-2;d<=2;d++){const rr=r+a,cc=c+d;if(rr>=0&&rr<15&&cc>=0&&cc<15&&b[rr*15+cc]){near=true;break}}
    if(!near&&b.some(x=>x))continue;const v=CARO.score(b,i,me)*1.1+CARO.score(b,i,op)+Math.random();if(v>bs){bs=v;best=i}}return best},sides:['x','o']};
/* ---------- máy chơi: 1 nước + phòng thủ đơn giản ---------- */
function aiPick(E,s){const L=E.legal(s);if(!L.length)return null;let best=null,bs=-1e9;const W0=E.W;
  for(const m of L){const cap=s.b[m.t]?E.val[s.b[m.t][1]]:0,n=E.apply(s,m);let v=cap*10+(m.pr==='Q'?80:0)+Math.random();
    if(!E.legal(n).length){v+=E.check(n)?1e5:-50}else{let worst=0;for(const r of E.gen(n))if(n.b[r.t]&&n.b[r.t][0]===s.t){const lost=E.val[n.b[r.t][1]];if(lost>worst)worst=lost}v-=worst*9;if(E.check(n))v+=3}
    const pc=s.b[m.f][1],row=Math.floor(m.t/W0);if(pc==='P')v+=(E===CHS?(s.t==='w'?7-row:row):(s.t==='r'?9-row:row))*.3;if(v>bs){bs=v;best=m}}return best}
function oaqAI(s){let best=null,bs=-1;OAQ.moves(s).forEach(m=>{const n=OAQ.move(s,m.i,m.d);const v=(n?n.got:0)*10+Math.random()*3;if(v>bs){bs=v;best=m}});return best}

/* ---------- trận đấu: với người ấy (đồng bộ qua dữ liệu chung) hoặc với máy ---------- */
const BGN={chess:{n:'Cờ vua',e:'♟️',E:CHS},xq:{n:'Cờ tướng',e:'🀄',E:XQ},oaq:{n:'Ô ăn quan',e:'🪨',E:OAQ},caro:{n:'Cờ caro chặn 2 đầu',e:'⭕',E:CARO}};
const BG={g:'',mode:'',s:null,side:'',sel:-1,pick:-1,mv:-1};
function bgShared(g){const m=(S.state.bg||{})[g];return m&&m.s?m:null}
function openBoardMenu(g){const I=BGN[g],m=bgShared(g),live=m&&!m.win;openSheet(`${I.e} ${I.n}`,`${live?`<div class="card easy"><b>Ván đang đấu với ${esc(charLabel(partner()))}</b><span class="sm">${m.turnW===S.me?'Đến lượt bạn!':'Chờ người ấy đi…'}</span><button class="btn" id="bgCont">▶️ Tiếp tục ván</button></div>`:''}
  <button class="btn" id="bgPvp">💞 Đấu với ${esc(charLabel(partner()))}${live?' (ván mới)':''}</button><button class="btn ghost" id="bgAi">🤖 Đấu với máy</button>${g==='chess'||g==='xq'?`<button class="btn ghost" id="bgTeam">🤝 Hai đứa hợp sức đấu máy</button>`:''}
  <p class="mu sm" style="margin:0">${{chess:'Đủ luật: nhập thành, bắt tốt qua đường, phong hậu, chiếu hết.',xq:'Đủ luật: cản mã, cản tượng, pháo nhảy ăn, tướng không đối mặt.',oaq:'Chọn ô dân của mình rồi chọn hướng rải. Ô kế trống thì ăn ô tiếp theo, ăn được liên tiếp.',caro:'Bàn 15×15. Đủ 5 quân liền là thắng, trừ khi bị chặn cả hai đầu.'}[g]}</p>`,()=>{
  const c=$('#bgCont');if(c)c.onclick=()=>{BG.g=g;BG.mode='pvp';drawBoard()};
  $('#bgPvp').onclick=()=>{const E=I.E,first=Math.random()<.5?S.me:partner();setState({bg:{[g]:{s:JSON.stringify(E.init()),sides:{[first]:E.sides[0],[first===S.me?partner():S.me]:E.sides[1]},turnW:first,mv:0,win:'',t:Date.now()}}},{silent:true});
    S.B.col('notes').add({from:S.me,t:Date.now(),text:`${I.e} Mình mời bạn một ván ${I.n}! Vào 🎮 Trò chơi để đấu nhé`}).catch(()=>{});BG.g=g;BG.mode='pvp';drawBoard()};
  $('#bgAi').onclick=()=>{BG.g=g;BG.mode='ai';BG.s=I.E.init();BG.side=I.E.sides[0];BG.team=false;drawBoard()};
  const t=$('#bgTeam');if(t)t.onclick=()=>{setState({bg:{[g+'_team']:{s:JSON.stringify(I.E.init()),mv:0,win:'',t:Date.now()}}},{silent:true});BG.g=g;BG.mode='team';drawBoard();S.B.col('notes').add({from:S.me,t:Date.now(),text:`🤝 Cùng mình hợp sức đánh ${I.n} với máy nhé! (🎮 Trò chơi → ${I.n} → Hai đứa hợp sức)`}).catch(()=>{})}})}
function bgState(){if(BG.mode==='ai')return {s:BG.s,side:BG.side,turn:BG.s.t===BG.side,win:BG.win||''};const key=BG.mode==='team'?BG.g+'_team':BG.g,m=(S.state.bg||{})[key];if(!m)return null;const s=JSON.parse(m.s);
  if(BG.mode==='team'){const side=BGN[BG.g].E.sides[0];return {s,side,turn:s.t===side,win:m.win,mv:m.mv,team:1}}return {s,side:m.sides[S.me],turn:m.turnW===S.me,win:m.win,mv:m.mv}}
function bgCommit(n,win){const E=BGN[BG.g].E;if(BG.mode==='ai'){BG.s=n;BG.win=win;drawBoard();if(!win)setTimeout(bgAiMove,450);else bgEnd(win);return}
  const key=BG.mode==='team'?BG.g+'_team':BG.g,m=S.state.bg[key];setState({bg:{[key]:{s:JSON.stringify(n),turnW:BG.mode==='team'?'':partner(),mv:(m.mv||0)+1,win:win||'',t:Date.now()}}},{silent:true});sfx('tap');drawBoard();
  if(win)bgEnd(win);else if(BG.mode==='team')setTimeout(bgAiMove,500)}
function bgEnd(win){const st=bgState();if(!st)return;const me=win===st.side||(BG.mode==='team'&&win===st.side),draw=win==='draw';
  if(me){sfx('fanfare');fireworks(2);addCoins(BG.mode==='ai'?15:30);toast(`🏆 Bạn thắng ván ${BGN[BG.g].n}! +${BG.mode==='ai'?15:30}🪙`);questProg('game');
    if(BG.mode!=='ai'){const cups=((S.state.cups||{})[S.me]||{});setState({cups:{[S.me]:{[BG.g+'_'+Date.now()]:1}}},{silent:true});typeof winPhoto==='function'&&winPhoto(BGN[BG.g].n)}}
  else toast(draw?'🤝 Hoà cờ!':'Thua rồi — làm ván nữa nhé 💪')}
function bgAiMove(){const E=BGN[BG.g].E,st=bgState();if(!st||st.win)return;const s=st.s;if(BG.mode==='team'?s.t===st.side:s.t===BG.side)return;
  if(BG.g==='oaq'){const m=oaqAI(s);if(!m)return;const n=OAQ.move(s,m.i,m.d);bgCommit(n,n.end?(n.sc.x===n.sc.o?'draw':n.sc.x>n.sc.o?'x':'o'):'');return}
  if(BG.g==='caro'){const i=CARO.ai(s),n={...s,b:s.b.slice(),t:s.t==='x'?'o':'x',last:i};n.b[i]=s.t;bgCommit(n,CARO.win(n.b,i)?s.t:n.b.every(x=>x)?'draw':'');return}
  const m=aiPick(E,s);if(!m)return;const n=E.apply(s,m),stt=E.status(n);bgCommit(n,stt==='mate'?s.t:stt==='draw'?'draw':'')}
function drawBoard(){const st=bgState();if(!st){toast('Không tìm thấy ván đấu');return}const g=BG.g,I=BGN[g],E=I.E,s=st.s;BG.mv=st.mv;const flip=st.side===E.sides[1]&&g!=='oaq'&&g!=='caro';
  let legal=[];if(BG.sel>=0&&(g==='chess'||g==='xq'))legal=E.legal(s).filter(m=>m.f===BG.sel);
  const who=st.win?(st.win==='draw'?'🤝 Hoà':st.win===st.side?'🏆 Bạn thắng!':'😢 Bạn thua'):st.turn?'🟢 Đến lượt bạn':(BG.mode==='pvp'?`⏳ Chờ ${esc(charLabel(partner()))}…`:'🤖 Máy đang nghĩ…');
  const chk=(g==='chess'||g==='xq')&&!st.win&&E.check(s)?' · ⚠️ Chiếu tướng!':'';let html='';
  if(g==='chess'||g==='xq'){const Wd=E.W,H=E.H;html=`<div class="bgb ${g}" style="--w:${Wd};--h:${H}">`;for(let rr=0;rr<H;rr++)for(let cc=0;cc<Wd;cc++){const r=flip?H-1-rr:rr,c=flip?Wd-1-cc:cc,i=r*Wd+c,p=s.b[i],tg=legal.find(m=>m.t===i);
      const gl=p?(g==='chess'?CHS.glyph[p[1]]:XQ.glyph[p[0]][p[1]]):'';html+=`<button data-sq="${i}" class="${g==='chess'&&(r+c)%2?'dk':''} ${BG.sel===i?'sel':''} ${tg?'tg':''} ${g==='xq'&&r===4?'riv':''} ${g==='xq'&&XQ.pal('r',r,c)||g==='xq'&&XQ.pal('b',r,c)?'pal':''}">${p?`<i class="pc ${p[0]}">${gl}</i>`:''}</button>`}html+='</div>'}
  else if(g==='oaq'){const cell=i=>`<button data-oq="${i}" class="oq ${BG.pick===i?'sel':''} ${OAQ.own(st.side).includes(i)?'mine':''}"><b>${s.b[i]}</b><span>${'•'.repeat(Math.min(s.b[i],12))}</span></button>`;
    html=`<div class="oaq"><button class="oq quan" disabled><b>${s.b[0]}</b><small>Quan</small></button><div class="oqrows"><div>${[11,10,9,8,7].map(cell).join('')}</div><div>${[1,2,3,4,5].map(cell).join('')}</div></div><button class="oq quan" disabled><b>${s.b[6]}</b><small>Quan</small></button></div>
      <div class="row">${BG.pick>=0?'<button class="btn" data-od="l">⬅️ Rải sang trái</button><button class="btn" data-od="r">Rải sang phải ➡️</button>':`<span class="mu sm">Hàng của bạn: ${st.side==='x'?'hàng dưới':'hàng trên'}</span>`}</div><b>Điểm: Bạn ${s.sc[st.side]} – ${s.sc[st.side==='x'?'o':'x']} ${BG.mode==='ai'?'Máy':esc(charLabel(partner()))}</b>`}
  else{html=`<div class="bgb caro" style="--w:15;--h:15">${s.b.map((p,i)=>`<button data-cr="${i}" class="${s.last===i?'last':''}">${p==='x'?'<i class="pc x">✕</i>':p==='o'?'<i class="pc o">◯</i>':''}</button>`).join('')}</div><span class="mu sm">Bạn cầm ${st.side==='x'?'✕':'◯'}</span>`}
  const body=`<p style="margin:0"><b>${who}</b>${chk}</p>${html}${st.win?`<button class="btn" id="bgAgain">🔁 Ván mới</button>`:''}`;
  if($('#bgWrap'))$('#bgWrap').innerHTML=body;else openSheet(`${I.e} ${I.n}${BG.mode==='ai'?' · với máy':BG.mode==='team'?' · hợp sức':''}`,`<div id="bgWrap" class="bgwrap">${body}</div>`);bindBoard()}
function bindBoard(){const st=bgState(),g=BG.g,E=BGN[g].E,s=st.s,w=$('#bgWrap');if(!w)return;const a=$('#bgAgain');if(a)a.onclick=()=>{BG.sel=-1;BG.pick=-1;closeSheet();setTimeout(()=>openBoardMenu(g),60)};
  w.querySelectorAll('[data-sq]').forEach(x=>x.onclick=()=>{if(!st.turn||st.win)return;const i=+x.dataset.sq,p=s.b[i];if(BG.sel>=0){const m=E.legal(s).find(q=>q.f===BG.sel&&q.t===i);if(m){BG.sel=-1;const n=E.apply(s,m),stt=E.status(n);if(s.b[m.t])sfx('pop');bgCommit(n,stt==='mate'?s.t:stt==='draw'?'draw':'');return}}
    BG.sel=p&&p[0]===st.side?i:-1;drawBoard()});
  w.querySelectorAll('[data-oq]').forEach(x=>x.onclick=()=>{if(!st.turn||st.win)return;const i=+x.dataset.oq;if(!OAQ.own(st.side).includes(i))return;const own=OAQ.own(st.side);if(!s.b[i]&&!own.every(k=>!s.b[k]))return;BG.pick=i;drawBoard()});
  w.querySelectorAll('[data-od]').forEach(x=>x.onclick=()=>{const i=BG.pick,vis=x.dataset.od,d=st.side==='x'?(vis==='l'?-1:1):(vis==='l'?1:-1);BG.pick=-1;const n=OAQ.move(s,i,d);if(!n)return;if(n.got){sfx('coin');toast(`Ăn được ${n.got} quân!`)}bgCommit(n,n.end?(n.sc.x===n.sc.o?'draw':n.sc.x>n.sc.o?'x':'o'):'')});
  w.querySelectorAll('[data-cr]').forEach(x=>x.onclick=()=>{if(!st.turn||st.win)return;const i=+x.dataset.cr;if(s.b[i])return;const n={...s,b:s.b.slice(),t:s.t==='x'?'o':'x',last:i};n.b[i]=s.t;bgCommit(n,CARO.win(n.b,i)?s.t:n.b.every(q=>q)?'draw':'')})}
/* cập nhật bàn cờ khi người ấy đi */
setInterval(()=>{if(!$('#bgWrap')||BG.mode==='ai'||!S.state)return;const st=bgState();if(st&&st.mv!==BG.mv){const was=BG.mv;drawBoard();if(was>=0&&st.turn&&!st.win){sfx('msg');haptic(15)}if(st.win&&was>=0&&st.win!==st.side)bgEnd(st.win)}},800);
Object.entries(BGN).forEach(([g,I])=>addGame({grp:'Cờ & trí tuệ',e:I.e,n:I.n,sub:()=>{const m=bgShared(g);return m&&!m.win?(m.turnW===S.me?'🟢 Đến lượt bạn':'⏳ Chờ người ấy'):'Với người ấy / với máy'},open:()=>openBoardMenu(g)}));
/* bàn cờ trong nhà */
BUILD.gtable=(c)=>{const g=BUILD.table(c,'#5c3d26');const top=new THREE.Mesh(new THREE.PlaneGeometry(.7,.7),new THREE.MeshLambertMaterial({map:(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');for(let i=0;i<64;i++){x.fillStyle=(i%8+Math.floor(i/8))%2?'#5c3d26':'#f3e3c8';x.fillRect(i%8*8,Math.floor(i/8)*8,8,8)}const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;return t})()}));top.rotation.x=-Math.PI/2;top.position.y=.785;g.add(top);return g};
{const x={k:'gtable',n:'Bàn cờ',b:'gtable',c:'#b98552',c2:'',p:220,cat:'Phòng mới',th:'',e:'♟️',em:'',act:'look',cr:.55,beauty:7};CAT3.push(x);C3.gtable=x}
SEAT.gtable={h:.45,z:.7};
(function(){const _a=itemActs;itemActs=function(o){const A=_a(o);if(o.userData.cat&&o.userData.cat.b==='gtable')return [{n:'Chơi cờ',e:'♟️',fn:()=>openGameHub('Cờ & trí tuệ')},...A.filter(a=>!/^Ngắm /.test(a.n))];return A}})();
LAYOUT.push(['gtable',-6,.6,2,0]);
(function(){const _s=syncItems;syncItems=function(){_s();const h=S.state.h3;if(W.ready&&h&&h.items&&h.v6&&!h.v7){setState({h3:{items:[...h.items,...(h.items.some(i=>i.k==='gtable')?[]:[{id:uid(),k:'gtable',x:-5.2,z:.2,fl:2,r:0}])],v7:1}},{silent:true});_s()}}})();
