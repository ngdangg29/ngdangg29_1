/* ================= 4.38: 🕹️ phần B — 31 trò ĐUA TÌM NHANH (bảng chạm, chơi song song trên hai máy) =================
   Dùng race38 (arena438a.js) ở chế độ bảng chạm: mỗi bảng có đúng MỘT đáp án; chạm đúng +1, sai −1 rồi sang bảng mới. */
const g38=d=>race38({...d,pre:'g38_',cat:d.cat||'speed',tap:1});
const cells38=(n,f)=>Array.from({length:n},(_,i)=>f(i));
/* bộ emoji có tên tiếng Việt / tiếng Anh, không trùng emoji */
const NE38=(()=>{const L=[],seen=new Set();[`🐶 con chó|dog
🐱 con mèo|cat
🐭 con chuột|mouse
🐰 con thỏ|rabbit
🐻 con gấu|bear
🐯 con hổ|tiger
🦁 sư tử|lion
🐮 con bò|cow
🐷 con lợn|pig
🐸 con ếch|frog
🐵 con khỉ|monkey
🐔 con gà|chicken
🦆 con vịt|duck
🐴 con ngựa|horse
🐘 con voi|elephant
🐢 con rùa|turtle
🐍 con rắn|snake
🐟 con cá|fish
🍎 quả táo|apple
🍌 quả chuối|banana
🍇 chùm nho|grapes
🍊 quả cam|orange
🍓 quả dâu|strawberry
🍉 dưa hấu|watermelon
🍍 quả dứa|pineapple
🥕 cà rốt|carrot
🏠 ngôi nhà|house
🚗 ô tô|car
🚲 xe đạp|bicycle
✈️ máy bay|airplane
🌞 mặt trời|sun
🌙 mặt trăng|moon
⭐ ngôi sao|star
📚 sách vở|books
✏️ bút chì|pencil
⌚ đồng hồ đeo tay|watch
📱 điện thoại|phone
🔑 chìa khoá|key
🌳 cái cây|tree
🌸 bông hoa|flower
🎂 bánh sinh nhật|cake
☕ cà phê|coffee
🥛 sữa|milk
🍞 bánh mì|bread
🥚 quả trứng|egg
🎁 hộp quà|gift
👓 kính mắt|glasses
🚌 xe buýt|bus
🚢 tàu thuỷ|ship
⚽ quả bóng|ball
🪑 cái ghế|chair
🛏️ cái giường|bed
☂️ cái ô|umbrella`].join('\n').split('\n').filter(Boolean).forEach(l=>{const [a,en]=l.split('|'),e=a.split(' ')[0];if(!seen.has(e)){seen.add(e);L.push([e,a.split(' ').slice(1).join(' '),en])}});return L})();
const ng38=(lv,k)=>Math.min(lv===1?4:5,(lv===1?2:3)+Math.floor(k/5));/* cạnh bảng tăng dần */

g38({k:'shade',n:'Tìm ô lệch màu',e:'🟥',lv:1,dims:[{k:'md',l:'Kiểu',o:[['c','Màu sắc'],['g','Độ sáng (xám)']]}],desc:'Bảng toàn ô cùng màu, chỉ MỘT ô hơi khác — chạm vào ô đó. Càng về sau bảng càng lớn, màu càng khó phân biệt',
  gen(r,lv,p,k){const n=Math.min(7,1+lv+Math.floor(k/4)),N=n*n,x=ri32(r,0,N-1),h=ri32(r,0,359),s=p.md==='g'?0:ri32(r,45,80),l=ri32(r,38,62),dl=Math.max(4,(lv===1?20:lv===2?14:9)-Math.floor(k/3));
    const c=`hsl(${h},${s}%,${l}%)`,c2=`hsl(${h},${s}%,${l+(l>50?-dl:dl)}%)`;return {o:cells38(N,()=>''),h:1,g:n,hint:'Chạm ô KHÁC màu',st:cells38(N,i=>`background:${i===x?c2:c}`),a:x}}});
g38({k:'findnum',n:'Tìm số thật nhanh',e:'🔢',lv:1,desc:'Một bảng đầy số xáo trộn — chạm đúng con số được gọi tên',gen(r,lv,p,k){const n=lv+2+(k>8?1:0),N=n*n,b=lv===3?ri32(r,10,60):1,L=sh32(cells38(N,i=>b+i),r),x=ri32(r,0,N-1);return {o:L.map(String),g:n,hint:`Chạm số <b class="rc32-hl">${L[x]}</b>`,a:x}}});
const LP38=[['O','Q'],['b','d'],['p','q'],['6','9'],['M','N'],['E','F'],['C','G'],['u','v'],['m','n'],['P','R'],['8','B'],['5','S'],['1','7'],['W','V'],['3','8'],['I','l'],['0','O']];
g38({k:'letter',n:'Tìm chữ lạc',e:'🔤',lv:1,desc:'Bảng toàn một chữ/số, lẫn một chữ trông rất giống (b/d, 6/9, O/Q…) — tìm nó!',gen(r,lv,p,k){const [a,b]=sh32(pk32(r,LP38),r),n=ng38(lv,k)+1,N=n*n,x=ri32(r,0,N-1);return {o:cells38(N,i=>i===x?b:a),g:n,hint:`Tìm chữ <b>${esc(b)}</b> lẫn giữa các chữ ${esc(a)}`,oc:'mono38',a:x}}});
g38({k:'name',n:'Chạm theo tên',e:'🏷️',lv:1,desc:'Nghe gọi tên một đồ vật/con vật bằng tiếng Việt — chạm đúng hình',gen(r,lv,p,k){const n=lv===1?3:4,L=sh32(NE38,r).slice(0,n*n),x=ri32(r,0,L.length-1);return {o:L.map(t=>t[0]),g:n,hint:`Chạm: <b class="rc32-hl">${L[x][1].toUpperCase()}</b>`,a:x}}});
g38({k:'ename',n:'Tap the picture (tiếng Anh)',e:'🇬🇧',lv:1,desc:'Đọc từ tiếng Anh — chạm đúng hình tương ứng',gen(r,lv,p,k){const n=lv===1?3:4,L=sh32(NE38,r).slice(0,n*n),x=ri32(r,0,L.length-1);return {o:L.map(t=>t[0]),g:n,hint:`Tap: <b class="rc32-hl">${L[x][2].toUpperCase()}</b>`,a:x}}});
g38({k:'arrows',n:'Mũi tên lạc hướng',e:'↗️',lv:1,desc:'Tất cả mũi tên cùng một hướng, chỉ MỘT mũi tên chỉ hướng khác — chạm vào nó',gen(r,lv,p,k){const A=lv===3?['↖️','⬆️','↗️','➡️','↘️','⬇️','↙️','⬅️']:['⬆️','➡️','⬇️','⬅️'],i=ri32(r,0,A.length-1),j=lv===3?(i+pk32(r,[1,-1,4]))&7:(i+ri32(r,1,3))%4,n=ng38(lv,k)+1,N=n*n,x=ri32(r,0,N-1);
  return {o:cells38(N,q=>q===x?A[j]:A[i]),g:n,hint:'Chạm mũi tên chỉ hướng KHÁC',a:x}}});
const SN38={ev:['số CHẴN duy nhất',v=>v%2===0],od:['số LẺ duy nhất',v=>v%2===1],m3:['số CHIA HẾT cho 3 duy nhất',v=>v%3===0],m5:['số CHIA HẾT cho 5 duy nhất',v=>v%5===0]};
g38({k:'hunt',n:'Săn số',e:'🎯',lv:1,dims:[{k:'md',l:'Săn',o:[['ev','Số chẵn'],['od','Số lẻ'],['m3','Chia hết cho 3'],['m5','Chia hết cho 5']]}],desc:'Trong bảng chỉ có MỘT số thoả điều kiện (chẵn, lẻ, chia hết cho 3 hoặc 5) — chạm thật nhanh!',
  gen(r,lv,p,k){const [t,f]=SN38[p.md||'ev'],n=lv+1,N=n*n,hi=lv===1?50:lv===2?99:999,lo=lv===3?100:10,x=ri32(r,0,N-1),O=[];let g=0;while(O.length<N&&g++<5000){const v=ri32(r,lo,hi);if(O.length===x?f(v):!f(v))O.push(v)}return {o:O.map(String),g:n,hint:`Chạm <b class="rc32-hl">${t}</b>`,a:x}}});
function eq38(r,lv,ok){const op=pk32(r,lv===1?['+','−']:['+','−','×']),a=ri32(r,2,lv===3?40:15),b=ri32(r,2,lv===3?20:12),A=Math.max(a,b),B=Math.min(a,b),v=op==='+'?A+B:op==='−'?A-B:A*B;const w=v+pk32(r,[1,-1,2,-2,10]);return `${A} ${op} ${B} = ${ok?v:w<0?v+1:w}`}
g38({k:'eqok',n:'Phép tính đúng/sai',e:'✅',lv:1,dims:[{k:'md',l:'Tìm',o:[['ok','Phép tính ĐÚNG duy nhất'],['bad','Phép tính SAI duy nhất']]}],desc:'Sáu phép tính, chỉ một cái khác loại (đúng giữa toàn sai, hoặc sai giữa toàn đúng) — chạm nó',
  gen(r,lv,p,k){const ok=(p.md||'ok')==='ok',x=ri32(r,0,5);return {o:cells38(6,i=>eq38(r,lv,i===x?ok:!ok)),g:2,oc:'tx',hint:`Chạm phép tính <b class="rc32-hl">${ok?'ĐÚNG':'SAI'}</b>`,a:x}}});
const CO38=[['ĐỎ','#e63946'],['CAM','#f77f00'],['VÀNG','#ffd60a'],['XANH LÁ','#2a9d4f'],['XANH DƯƠNG','#1d4ed8'],['TÍM','#7b2cbf'],['HỒNG','#ff70a6'],['NÂU','#8d5524'],['ĐEN','#111111'],['TRẮNG','#ffffff'],['XÁM','#8d99ae'],['XANH NGỌC','#06b6d4']];
g38({k:'color',n:'Chạm đúng màu',e:'🎨',lv:1,desc:'Đọc tên màu rồi chạm ô màu đó. Mức Khó: chữ được tô bằng MÀU KHÁC để đánh lừa mắt!',gen(r,lv){const L=sh32(CO38,r).slice(0,9),x=ri32(r,0,8),fake=lv===3||(lv===2&&r()<.5)?pk32(r,CO38.filter(c=>c!==L[x]))[1]:'#2b1a30';
  return {o:cells38(9,()=>''),h:1,g:3,st:L.map(c=>`background:${c[1]};border:1px solid #ccc`),hint:`Chạm màu <b style="color:${fake};font-size:20px;-webkit-text-stroke:${fake==='#ffffff'?'1px #999':'0'}">${L[x][0]}</b>`,a:x}}});
g38({k:'size',n:'Cái nào to nhất?',e:'🔍',lv:1,dims:[{k:'md',l:'Tìm',o:[['big','To nhất'],['sm','Nhỏ nhất']]}],desc:'Chín hình giống nhau nhưng kích thước hơi khác — chạm hình TO nhất (hoặc NHỎ nhất)',
  gen(r,lv,p){const e=pk32(r,['🍎','⭐','🐱','🌸','🍩','⚽','💎','🐟']),big=(p.md||'big')==='big',d=lv===1?.4:lv===2?.24:.14,x=ri32(r,0,8),S=cells38(9,i=>i===x?(big?1+d:1-d):1+(r()-.5)*d*.9);
  return {o:cells38(9,()=>e),g:3,st:S.map(v=>`font-size:${(26*v).toFixed(1)}px`),hint:`Chạm hình <b class="rc32-hl">${big?'TO':'NHỎ'} NHẤT</b>`,a:x}}});
const TW38=['THƯƠNG NHỚ','HẠNH PHÚC','GIA ĐÌNH','TÌNH YÊU','BẠN BÈ','QUÊ HƯƠNG','ĐẤT NƯỚC','MÙA XUÂN','HOA HỒNG','BIỂN XANH','ÁNH TRĂNG','CHIỀU TÀ','LÀNG QUÊ','DÒNG SÔNG','CON ĐƯỜNG','BẦU TRỜI','MƯA PHÙN','NỤ CƯỜI','LỜI HỨA','KỶ NIỆM'];
function ty38(w,r){const D=w.normalize('NFD'),T=[...D].map((c,i)=>/[̣̀́̃̉]/.test(c)?i:-1).filter(i=>i>=0);
  if(T.length&&r()<.6){const i=pk32(r,T),a=[...D];a[i]=pk32(r,['̀','́','̃','̉','̣'].filter(m=>m!==a[i]));return a.join('').normalize('NFC')}
  const a=[...w],I=a.map((c,i)=>i).filter(i=>i<a.length-1&&a[i]!==' '&&a[i+1]!==' '&&a[i]!==a[i+1]),i=pk32(r,I);[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('')}
g38({k:'typo',n:'Tìm từ viết khác',e:'🔎',lv:1,desc:'Một bảng toàn cùng một cụm từ, chỉ MỘT ô bị đảo chữ hoặc sai dấu — chạm vào ô đó',gen(r,lv){const w=pk32(r,TW38),b=ty38(w,r),N=lv===1?6:lv===2?9:12,x=ri32(r,0,N-1);return {o:cells38(N,i=>i===x?b:w),g:lv===1?2:3,oc:'tx',hint:'Chạm ô viết KHÁC',a:x}}});
g38({k:'readnum',n:'Nghe đọc, chạm số',e:'🗣️',lv:1,desc:'Đọc con số viết bằng chữ, chạm đúng con số trong bảng (các số rất giống nhau!)',gen(r,lv){const x0=rn38(r,lv),C=sh32(nn38(r,x0),r).slice(0,8),L=sh32([x0,...C],r);return {o:L.map(vn32),g:3,oc:'tx',hint:`<b>${vnr38(x0)}</b>`,a:L.indexOf(x0)}}});
function hm38(h,m){return `${h}:${String(m).padStart(2,'0')}`}
function vt38(h,m){if(m===0)return `${h} giờ đúng`;if(m===30)return `${h} giờ rưỡi`;if(m>=35)return `${h%12+1} giờ kém ${60-m}`;return `${h} giờ ${m} phút`}
g38({k:'kem',n:'Giờ kém, giờ rưỡi',e:'🕤',lv:1,desc:'“8 giờ kém 15”, “3 giờ rưỡi” là mấy giờ? Chạm đúng giờ trên đồng hồ số',gen(r,lv){const h=ri32(r,1,12),m=lv===1?pk32(r,[0,30,45]):ri32(r,lv===2?6:1,11)*5,x=hm38(h,m),n=h%12+1,p=(h+10)%12+1;
  const C=[hm38(n,m),hm38(h,(60-m)%60),hm38(n,(60-m)%60),hm38(p,m),hm38(h,(m+15)%60),hm38(h,(m+45)%60),hm38(n,(m+30)%60)].filter(c=>c!==x),L=sh32([x,...sh32([...new Set(C)],r).slice(0,5)],r);
  return {o:L,g:3,oc:'tx',hint:`<b>${vt38(h,m)}</b>`,a:L.indexOf(x)}}});
const FC38=[['VUI','😄',1],['BUỒN','😢',2],['TỨC GIẬN','😠',3],['NGẠC NHIÊN','😲',4],['SỢ HÃI','😱',4],['BUỒN NGỦ','😴',5],['YÊU THƯƠNG','😍',1],['BỊ ỐM','🤒',6],['LẠNH CÓNG','🥶',7],['NÓNG BỨC','🥵',8],['CƯỜI RA NƯỚC MẮT','😂',1],['SUY NGHĨ','🤔',9],['NGẦU','😎',10],['KHÓC TO','😭',2],['BUỒN NÔN','🤢',6],['HẮT HƠI','🤧',6],['TIỆC TÙNG','🥳',1],['IM LẶNG','🤐',11],['NÓI DỐI','🤥',12]];
g38({k:'face',n:'Đoán cảm xúc',e:'😲',desc:'Đọc tên cảm xúc, chạm đúng khuôn mặt (không có hai mặt dễ nhầm trong cùng bảng)',gen(r){const t=pk32(r,FC38),L=sh32([t,...sh32(FC38.filter(f=>f[2]!==t[2]),r).slice(0,8)],r);return {o:L.map(f=>f[1]),g:3,hint:`Chạm mặt <b class="rc32-hl">${t[0]}</b>`,a:L.indexOf(t)}}});
const FAM38=['🕐🕑🕒🕓🕔🕕🕖🕗🕘🕙🕚🕛','🌑🌒🌓🌔🌕🌖🌗🌘🌙🌛🌜🌝','😺😸😹😻😼😽🙀😿😾','💖💗💓💞💕💘💝❤️🧡💛💚💙','✌️🤞🤟🤘👌🤙👍👎👊✊🤛🤜','😀😃😄😁😆😅🤣😂🙂🙃😉😊','🌤️⛅🌥️🌦️🌧️⛈️🌩️🌨️☁️','🐶🐕🐩🐺🦊🐱🐈🦁🐯','🌲🌳🌴🌵🌿☘️🍀🎋🌱','🚗🚕🚙🚓🚑🚒🚐🚌🚎'];
g38({k:'twin',n:'Tìm hình y hệt',e:'👯',lv:1,desc:'Nhìn hình mẫu, tìm đúng hình y hệt giữa một bảng toàn hình na ná nhau (mặt trăng, đồng hồ, mèo, trái tim…)',gen(r,lv){const F=arEmo(pk32(r,FAM38)),L=sh32(F,r).slice(0,lv===1?6:9),x=ri32(r,0,L.length-1);return {q:`<div class="rc38-e">${L[x]}</div>`,o:L,g:3,a:x}}});
function clk38(h,m){const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180,P=(a,l)=>`${(50+Math.sin(a)*l).toFixed(1)},${(50-Math.cos(a)*l).toFixed(1)}`;
  return `<svg viewBox="0 0 100 100" class="clk38"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#2b1a30" stroke-width="4"/>${cells38(12,i=>`<line x1="${P(i*Math.PI/6,38).split(',')[0]}" y1="${P(i*Math.PI/6,38).split(',')[1]}" x2="${P(i*Math.PI/6,43).split(',')[0]}" y2="${P(i*Math.PI/6,43).split(',')[1]}" stroke="#2b1a30" stroke-width="${i%3?2:4}"/>`).join('')}<line x1="50" y1="50" x2="${P(ha,24).split(',')[0]}" y2="${P(ha,24).split(',')[1]}" stroke="#2b1a30" stroke-width="6" stroke-linecap="round"/><line x1="50" y1="50" x2="${P(ma,36).split(',')[0]}" y2="${P(ma,36).split(',')[1]}" stroke="#e0446c" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="3.5" fill="#2b1a30"/></svg>`}
g38({k:'clock',n:'Đồng hồ nào đúng giờ?',e:'🕰️',lv:1,desc:'Đọc giờ số, chạm đúng chiếc đồng hồ kim chỉ giờ đó (cẩn thận kim giờ và kim phút!)',gen(r,lv){const h=ri32(r,1,12),m=lv===1?pk32(r,[0,30]):ri32(r,0,11)*5,mh=(m/5)%12||12,C=[[h,m],[mh,h*5%60],[h%12+1,m],[h,(m+15)%60],[(h+10)%12+1,m],[h,(m+30)%60]];
  const U=[];C.forEach(c=>{if(!U.some(u=>u[0]===c[0]&&u[1]===c[1]))U.push(c)});const L=sh32(U.slice(0,4),r);return {q:big32(hm38(h,m)),o:L.map(c=>clk38(c[0],c[1])),h:1,g:2,a:L.indexOf(L.find(c=>c[0]===h&&c[1]===m))}}});
g38({k:'rows',n:'Hàng nào tổng lớn nhất?',e:'➕',lv:1,desc:'Ba hàng số — cộng nhẩm thật nhanh và chạm hàng có TỔNG LỚN NHẤT',gen(r,lv){const m=lv+1,R=cells38(3,()=>cells38(m,()=>ri32(r,1,lv===1?9:lv===2?20:50)));let S=R.map(x=>x.reduce((a,b)=>a+b,0));const x=S.indexOf(Math.max(...S));if(S.filter(v=>v===S[x]).length>1){R[x][0]++;S[x]++}
  return {o:R.map(x=>x.join(' + ')),wide:1,hint:'Chạm hàng có <b class="rc32-hl">TỔNG LỚN NHẤT</b>',a:x}}});
const DB38=arEmo('🍎🍌🍇🍓🍒🥕🌽🍄🐶🐱🐭🐰🦊🐻🐼🐸🐵🐔🐧🦋🐝🐞🐢🐙⚽🏀🎸🎈🎁🔑⏰💡📷✏️📚🚗🚲✈️🚀⛵🌞🌙⭐🌈❄️🔥💧🌸🌵🍀🎃👑💎🔔');
g38({k:'dobble',n:'Tìm hình chung',e:'🔵',lv:1,desc:'Hai tấm thẻ luôn có ĐÚNG MỘT hình giống nhau — tìm hình chung đó trên thẻ dưới và chạm vào. Thẻ càng nhiều hình càng khó!',gen(r,lv){const m=lv===1?5:lv===2?6:8,P=sh32(DB38,r),c=P[0],A=sh32([c,...P.slice(1,m)],r),B=sh32([c,...P.slice(m,2*m-1)],r);
  return {q:`<div class="db38">${A.map(e=>`<i style="font-size:${ri32(r,22,34)}px;transform:rotate(${ri32(r,-40,40)}deg)">${e}</i>`).join('')}</div>`,o:B,g:m===8?4:3,a:B.indexOf(c)}}});
const GH38=[['★','#f4c20d','Sao vàng'],['●','#e63946','Tròn đỏ'],['■','#1d4ed8','Vuông xanh'],['▲','#2a9d4f','Tam giác lục'],['♥','#7b2cbf','Tim tím']];
g38({k:'ghost',n:'Bắt hình đúng màu',e:'👻',desc:'Thẻ vẽ 2 hình có màu. Nếu có hình ĐÚNG màu thật của nó → chạm hình đó. Nếu cả hai đều sai màu → chạm hình KHÔNG xuất hiện cả về hình lẫn về màu trên thẻ (luật kiểu “Bắt ma”)',gen(r){const I=sh32([0,1,2,3,4],r);let card,ans;
  if(r()<.4){const [x,y,z]=I;card=[[x,x],[y,z]];ans=x}else{const [x,y,z,w,v]=I;card=[[x,z],[y,w]];ans=v}
  return {q:`<div class="gh38">${sh32(card,r).map(([s,c])=>`<b style="color:${GH38[c][1]}">${GH38[s][0]}</b>`).join('')}</div><small class="mu">Đúng màu thật: ${GH38.map(g=>`<b style="color:${g[1]}">${g[0]}</b>`).join(' ')}</small>`,o:GH38.map(g=>`<b style="color:${g[1]};font-size:30px">${g[0]}</b>`),h:1,g:5,a:ans}}});
g38({k:'spot',n:'Tìm điểm khác',e:'🧐',lv:1,desc:'So sánh bảng mẫu với bảng dưới — chỉ có MỘT ô khác nhau, chạm vào ô đó ở bảng dưới',gen(r,lv){const n=lv+2,N=n*n,P=sh32(DB38,r),A=cells38(N,()=>pk32(r,P.slice(0,Math.max(5,n+2)))),x=ri32(r,0,N-1),B=A.slice();B[x]=pk32(r,P.slice(12,30).filter(e=>e!==A[x]));
  return {q:`<div class="sp38" style="grid-template-columns:repeat(${n},1fr)">${A.map(e=>`<i>${e}</i>`).join('')}</div>`,o:B,g:n,oc:'sm',a:x}}});
g38({k:'dup',n:'Hình nào lặp lại?',e:'♊',lv:1,desc:'Trong bảng mọi hình đều khác nhau, chỉ có MỘT hình xuất hiện hai lần — đó là hình nào?',gen(r,lv){const n=lv===1?9:lv===2?14:19,P=sh32(DB38,r),d=P[0],G=sh32([d,...P.slice(0,n)],r),O=sh32([d,...sh32(P.slice(1,n),r).slice(0,3)],r);
  return {q:`<div class="sp38" style="grid-template-columns:repeat(5,1fr)">${G.map(e=>`<i>${e}</i>`).join('')}</div>`,o:O,g:4,a:O.indexOf(d)}}});
g38({k:'most',n:'Màu nào nhiều nhất?',e:'🟦',lv:1,desc:'Một bảng ô màu lộn xộn — màu nào chiếm NHIỀU ô nhất?',gen(r,lv){const C=sh32(CO38.slice(0,8),r).slice(0,4),N=lv===1?16:lv===2?25:36,base=Math.floor(N/4),x=ri32(r,0,3),cnt=[base,base,base,base];cnt[x]+=lv===1?3:lv===2?2:1;let G=[];cnt.forEach((c,i)=>{for(let j=0;j<c;j++)G.push(i)});G=sh32(G,r).slice(0,N+(lv===1?3:lv===2?2:1));
  const n=Math.ceil(Math.sqrt(G.length));return {q:`<div class="sp38 cl" style="grid-template-columns:repeat(${n},1fr)">${G.map(i=>`<i style="background:${C[i][1]}"></i>`).join('')}</div>`,o:C.map(c=>c[0]),g:2,oc:'tx',a:x}}});
g38({k:'lonely',n:'Hình lẻ loi',e:'🦄',lv:1,desc:'Mỗi hình trong bảng đều có một bạn sinh đôi, chỉ MỘT hình đứng lẻ loi — chạm vào nó',gen(r,lv){const m=lv===1?4:lv===2?7:10,P=sh32(DB38,r),L=sh32([...P.slice(0,m),...P.slice(0,m),P[m]],r);return {o:L,g:lv===1?3:lv===2?5:7,a:L.indexOf(P[m])}}});
const DI38='⚀⚁⚂⚃⚄⚅';
g38({k:'dice',n:'Cặp xúc xắc',e:'🎲',lv:1,desc:'Tìm cặp xúc xắc có tổng bằng con số được gọi',gen(r,lv){const t=ri32(r,4,10),N=lv===1?4:lv===2?6:9,x=ri32(r,0,N-1),O=[];for(let i=0;i<N;i++){let a,b,g=0;do{a=ri32(r,1,6);b=ri32(r,1,6)}while((i===x?a+b!==t:a+b===t)&&g++<200);O.push(DI38[a-1]+DI38[b-1])}
  return {o:O,g:lv===1?2:3,oc:'dice38',hint:`Tổng bằng <b class="rc32-hl">${t}</b>`,a:x}}});
const CT38G={bay:['BIẾT BAY','🐦🦅🦉🦋🐝🦇🕊️🦜✈️🚁'],nuoc:['SỐNG DƯỚI NƯỚC','🐟🐠🐳🐬🦈🐙🦀🐡🦑'],qua:['TRÁI CÂY','🍎🍌🍇🍓🍉🍍🥝🍑🍒🍋🥭🍐'],xe:['XE CHẠY TRÊN ĐƯỜNG','🚗🚕🚌🚲🛵🚂🚑🚒🚜'],ngot:['ĐỒ NGỌT','🍰🍩🍪🍫🍬🍭🍦🧁'],nhac:['NHẠC CỤ','🎸🎹🎻🎺🎷🥁'],bong:['QUẢ BÓNG','⚽🏀🏐🎾🏈⚾🏉🎱'],hoc:['ĐỒ DÙNG HỌC TẬP','✏️📏📐✂️📓🖍️📚'],khac:['','🐶🐱🐘🐍🐮🐷🐴🦒🏠🪑🛏️🔑⌚💡📱🧸👟🎩']};
g38({k:'group',n:'Chạm đúng nhóm',e:'🗂️',desc:'Trong bảng chỉ có MỘT hình thuộc nhóm được gọi (biết bay, sống dưới nước, nhạc cụ…) — chạm nó',gen(r){const K=Object.keys(CT38G).filter(k=>k!=='khac'),t=pk32(r,K),x0=pk32(r,arEmo(CT38G[t][1])),O=Object.keys(CT38G).filter(k=>k!==t).flatMap(k=>arEmo(CT38G[k][1])),L=sh32([x0,...sh32(O,r).slice(0,8)],r);
  return {o:L,g:3,hint:`Chạm thứ <b class="rc32-hl">${CT38G[t][0]}</b>`,a:L.indexOf(x0)}}});
const SU38=[['♥','#e63946'],['♦','#e63946'],['♠','#111'],['♣','#111']],RK38=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
g38({k:'card',n:'Tìm lá bài',e:'🃏',lv:1,desc:'Chạm đúng lá bài được gọi giữa các lá rất giống nhau (cùng số khác chất, cùng chất khác số)',gen(r,lv){const ri=ri32(r,0,12),si=ri32(r,0,3),N=lv===1?6:9,S=new Set([ri+'_'+si]),O=[[ri,si]];let g=0;while(O.length<N&&g++<500){const c=r()<.5?[ri,ri32(r,0,3)]:[Math.max(0,Math.min(12,ri+ri32(r,-2,2))),r()<.6?si:ri32(r,0,3)];if(!S.has(c[0]+'_'+c[1])){S.add(c[0]+'_'+c[1]);O.push(c)}}
  const L=sh32(O,r),cd=([a,b])=>`<span class="cd38" style="color:${SU38[b][1]}">${RK38[a]}<small>${SU38[b][0]}</small></span>`;return {o:L.map(cd),h:1,g:3,hint:`Chạm lá ${cd([ri,si])}`,a:L.findIndex(c=>c[0]===ri&&c[1]===si)}}});
const SH38=arEmo('🐶🐱🐭🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🦆🦉🐴🦄🐝🐛🦋🐌🐞🐢🐍🦎🐙🦀🐟🐬🐳🦈🐊🐘🦒🦘🐪🐿️🦔');
g38({k:'shadow',n:'Đoán bóng đen',e:'🌑',lv:1,desc:'Nhìn cái bóng đen — chạm đúng con vật có hình bóng đó',gen(r,lv){const L=sh32(SH38,r).slice(0,lv===1?6:9),x=ri32(r,0,L.length-1);return {q:`<div class="rc38-e" style="filter:brightness(0);font-size:72px">${L[x]}</div>`,o:L,g:3,a:x}}});
const FL38=arEmo('🐕🐈🦒🐌🐎🚗🚲🛵🦖🐊🐘🦜🐓🐿️🦔🐇🐢🦕🚜🚚🐫');
g38({k:'mirror',n:'Hình bị lật',e:'🪞',lv:1,desc:'Cả bảng cùng một hình quay một hướng, chỉ MỘT hình bị lật ngược như soi gương — chạm vào nó',gen(r,lv,p,k){const e=pk32(r,FL38),n=ng38(lv,k)+1,N=n*n,x=ri32(r,0,N-1);return {o:cells38(N,()=>e),g:n,st:cells38(N,i=>i===x?'transform:scaleX(-1)':''),hint:'Chạm hình bị <b class="rc32-hl">LẬT</b>',a:x}}});
g38({k:'roman',n:'Săn số La Mã',e:'🏛️',lv:1,desc:'Chạm đúng số La Mã có giá trị bằng con số được gọi',gen(r,lv){const v=ri32(r,lv===1?1:lv===2?10:40,lv===1?20:lv===2?60:400),C=sh32([...new Set([v+1,v-1,v+10,v-10,v+5,v-5,v+9,v-9,v+11,v+4,v-4].filter(x=>x>0&&x!==v))],r).slice(0,5),L=sh32([v,...C],r);
  return {o:L.map(rom32),g:3,oc:'tx',hint:`Chạm số <b class="rc32-hl">${v}</b>`,a:L.indexOf(v)}}});
g38({k:'frac',n:'Phân số bằng nhau',e:'➗',lv:1,desc:'Chạm phân số BẰNG với phân số được cho (chỉ có một)',gen(r,lv){const b=ri32(r,2,lv===1?5:9),a=ri32(r,1,b-1),g=gcd38(a,b),A=a/g,B=b/g,m=ri32(r,2,lv===1?3:6),x=`${A*m}/${B*m}`,C=new Set();
  for(let i=0;i<40&&C.size<5;i++){const mm=ri32(r,2,6),p=A*mm+pk32(r,[1,-1,2]),q=B*mm+pk32(r,[0,1,-1]);if(p>0&&q>1&&p*B!==q*A)C.add(p+'/'+q)}const L=sh32([x,...C],r);return {o:L,g:3,oc:'tx',hint:`Bằng <b class="rc32-hl">${A}/${B}</b>`,a:L.indexOf(x)}}});
g38({k:'maxn',n:'Số lớn nhất',e:'🔝',lv:1,desc:'Một bảng số na ná nhau — chạm thật nhanh vào số LỚN NHẤT',gen(r,lv){const n=lv+1,N=n*n,b=lv===1?ri32(r,10,90):lv===2?ri32(r,100,900):ri32(r,1000,9000),S=new Set();while(S.size<N)S.add(b+ri32(r,-Math.max(9,b*.1|0),Math.max(9,b*.1|0)));const L=sh32([...S],r);
  return {o:L.map(vn32),g:n,oc:'tx',hint:'Chạm số <b class="rc32-hl">LỚN NHẤT</b>',a:L.indexOf(Math.max(...L))}}});
