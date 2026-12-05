/* ================= 4.33: 🕹️ +37 trò chơi online — tròn 200 trò trong sảnh =================
   A) 23 trò ĐUA ĐÁP (dùng chung bộ máy race32 của 4.32) · B) 5 trò bốc sỏi & toán chiến thuật
   C) 5 trò cờ bàn · D) 4 trò xúc xắc & bài. Đáp án các câu toán đều do máy tính ra (luôn đúng). */
const gcd33=(a,b)=>b?gcd33(b,a%b):a;
const txt33=t=>`<div class="rc32-txt">${t}</div>`;
/* ---------- A) Đua đáp: toán ---------- */
race32({k:'gcd',n:'ƯCLN & BCNN',e:'🧮',lv:1,desc:'Tìm ước chung lớn nhất (ƯCLN) hoặc bội chung nhỏ nhất (BCNN) của hai số',gen(r,lv){const t=lv===1?'g':pk32(r,['g','l']);let a,b;
  do{const k=ri32(r,2,lv===1?6:lv===2?9:15);a=k*ri32(r,1,lv===1?6:9);b=k*ri32(r,1,lv===1?6:9)}while(a===b||a<4||b<4);const g=gcd33(a,b),l=a*b/g;
  if(t==='g'){const C=[g*2,g+1,g-1,g*3,g/2,a-b,Math.abs(a-b)/2,Math.min(a,b)].filter(v=>v>0&&Number.isInteger(v)&&v!==g);for(let d=1;d<=Math.max(a,b);d++)if((a%d===0||b%d===0)&&d!==g)C.push(d);return {q:big32(`ƯCLN(${a}, ${b}) = ?`),...op32(r,g,C)}}
  const C=[a*b,l*2,l/2,l+a,l-b,l+g,l-g,a+b].filter(v=>v>0&&Number.isInteger(v)&&v!==l);return {q:big32(`BCNN(${a}, ${b}) = ?`),...op32(r,l,C)}}});
const DV33=[2,3,4,5,9,10];
race32({k:'divis',n:'Dấu hiệu chia hết',e:'➗',lv:1,desc:'Số đã cho chia hết cho số nào? (dùng dấu hiệu chia hết cho 2, 3, 4, 5, 9, 10)',gen(r,lv){let d,N,bad;
  do{d=pk32(r,DV33);N=d*ri32(r,lv===1?3:lv===2?30:300,lv===1?30:lv===2?999:99999);bad=DV33.filter(x=>N%x!==0)}while(bad.length<3);
  return {q:txt33(`Số <b class="rc32-w">${vn32(N)}</b> chia hết cho số nào?`),...op32(r,d,bad,v=>'cho '+v)}}});
const sg33=v=>v<0?'−'+(-v):String(v),pr33=v=>v<0?`(−${-v})`:String(v);
race32({k:'neg',n:'Số nguyên âm',e:'🌡️',lv:1,desc:'Cộng, trừ (và nhân ở mức Khó) với số nguyên âm',gen(r,lv){const M=lv===1?10:lv===2?30:12,t=pk32(r,lv===3?['+','−','×']:['+','−']);let a,b;
  do{a=ri32(r,-M,M);b=ri32(r,-M,M)}while(a>=0&&b>=0||a===0||b===0);const x=t==='+'?a+b:t==='−'?a-b:a*b;
  const C=nr32(x,1,false).concat([-x,t==='+'?a-b:a+b,Math.abs(a)+Math.abs(b),x+2*b]).filter(v=>v!==x);return {q:big32(`${pr33(a)} ${t} ${pr33(b)} = ?`),...op32(r,x,C,sg33)}}});
race32({k:'dec',n:'Số thập phân',e:'🔟',lv:1,desc:'Cộng, trừ số thập phân (viết dấu phẩy như sách Việt Nam)',gen(r,lv){const dp=lv===3?2:1,D=10**dp,t=lv===1?'+':pk32(r,['+','−']);let a=ri32(r,D+1,lv===1?20*D:50*D),b=ri32(r,1,lv===1?10*D:30*D);if(t==='−'&&b>a)[a,b]=[b,a];
  const f=v=>(v/D).toFixed(dp).replace('.',','),x=t==='+'?a+b:a-b,C=nr32(x,1).concat(nr32(x,D),[x+10,x-10,x*10,x+D/10|0].filter(v=>v>0));return {q:big32(`${f(a)} ${t} ${f(b)} = ?`),...op32(r,x,C.filter(v=>v>=0),f)}}});
const ex33=(r,lv)=>{const t=pk32(r,lv===1?['+','−']:lv===2?['+','×']:['×','+','−',':']);let a,b;if(t===':'){b=ri32(r,2,9);a=b*ri32(r,2,12)}else{a=ri32(r,lv===1?2:3,lv===1?20:lv===2?12:15);b=ri32(r,lv===1?1:2,lv===1?15:12)}if(t==='−'&&b>a)[a,b]=[b,a];return {s:`${a} ${t} ${b}`,v:t==='+'?a+b:t==='−'?a-b:t==='×'?a*b:a/b}};
race32({k:'cmp',n:'Điền dấu so sánh',e:'⚖️',lv:1,desc:'So sánh giá trị hai phép tính: điền dấu >, < hay =',gen(r,lv){const want=ri32(r,0,2);let A,B,rel;for(let i=0;i<400;i++){A=ex33(r,lv);B=ex33(r,lv);rel=A.v>B.v?0:A.v<B.v?1:2;if(rel===want&&A.s!==B.s)break}
  return {q:big32(`${A.s} &nbsp;?&nbsp; ${B.s}`),o:['>','<','='],a:rel}}});
race32({k:'avg',n:'Trung bình cộng',e:'📊',lv:1,desc:'Tìm trung bình cộng của dãy số',gen(r,lv){const n=lv===1?ri32(r,2,3):lv===2?ri32(r,3,4):ri32(r,4,5),m=ri32(r,lv===1?3:10,lv===1?20:lv===3?120:60),sp=Math.max(2,Math.floor(m*.6));let L;
  do{L=[...Array(n-1)].map(()=>ri32(r,Math.max(1,m-sp),m+sp));L.push(n*m-L.reduce((a,b)=>a+b,0))}while(L[n-1]<1);L=sh32(L,r);const S=n*m;
  return {q:txt33(`Trung bình cộng của<br><b class="rc32-w">${L.join(' ; ')}</b>`),...op32(r,m,nr32(m,1).concat([S,m+n,m-n,Math.round(S/(n+1)),Math.round(S/(n-1))]))}}});
const AG33=['Góc nhọn','Góc vuông','Góc tù','Góc bẹt'];
race32({k:'angle',n:'Góc & tam giác',e:'📐',lv:1,desc:'Nhận biết góc nhọn, vuông, tù, bẹt; tính góc còn lại của tam giác (tổng 180°) và tứ giác (tổng 360°)',gen(r,lv){const t=pk32(r,lv===1?['k','tri']:lv===2?['k','tri','tri']:['tri','quad','k']);
  if(t==='k'){const c=ri32(r,0,3),d=c===0?ri32(r,10,89):c===1?90:c===2?ri32(r,91,170):180;return {q:txt33(`Góc <b class="rc32-w">${d}°</b> là góc gì?`),o:AG33,a:c}}
  if(t==='tri'){let A,B;do{A=ri32(r,2,lv===1?14:30)*(lv===1?5:lv===2?5:1)+ (lv===3?ri32(r,0,9):0);B=ri32(r,2,lv===1?14:30)*(lv===1?5:1)}while(A+B>=175||A+B<20);const C=180-A-B;
    return {q:txt33(`Tam giác ABC có góc A = <b>${A}°</b>, góc B = <b>${B}°</b>.<br>Góc C = ?`),...op32(r,C,nr32(C,5).concat(nr32(C,10),[360-A-B,A+B,90-C>0?90-C:null]).filter(v=>v>0&&v<180),v=>v+'°')}}
  let A,B,C;do{A=ri32(r,40,140);B=ri32(r,40,140);C=ri32(r,40,140)}while(A+B+C>=340||A+B+C<200);const D=360-A-B-C;
  return {q:txt33(`Tứ giác có ba góc ${A}°, ${B}°, ${C}°.<br>Góc thứ tư = ?`),...op32(r,D,nr32(D,10).concat(nr32(D,5),[180-D>0?180-D:null]).filter(v=>v>0&&v<360),v=>v+'°')}}});
race32({k:'pow',n:'Lũy thừa',e:'⚡',lv:1,desc:'Tính lũy thừa: 2ⁿ, 10ⁿ, bình phương, lập phương…',gen(r,lv){let a,n;const t=ri32(r,0,2);
  if(lv===1){if(t===0){a=2;n=ri32(r,1,10)}else if(t===1){a=10;n=ri32(r,1,6)}else{a=ri32(r,2,9);n=2}}
  else if(lv===2){if(t===0){a=2;n=ri32(r,5,12)}else if(t===1){a=ri32(r,2,9);n=3}else{a=3;n=ri32(r,2,6)}}
  else{if(t===0){a=2;n=ri32(r,10,16)}else if(t===1){a=5;n=ri32(r,2,6)}else{a=ri32(r,2,6);n=4}}
  const x=a**n,C=[x*a,x/a,x+a,x-a,a*n,x*2,x/2,x+1,a**(n+1)+a,(a+1)**n,(a-1)**n].filter(v=>v>0&&Number.isInteger(v));return {q:big32(`${a}<sup>${n}</sup> = ?`),...op32(r,x,C,vn32)}}});
const MD33=[31,28,31,30,31,30,31,31,30,31,30,31],leap33=y=>y%4===0&&(y%100!==0||y%400===0);
race32({k:'cal',n:'Ngày tháng & năm nhuận',e:'🗓️',lv:1,desc:'Tháng này có bao nhiêu ngày? Năm này có phải năm nhuận? (năm nhuận chia hết cho 4; năm tròn trăm phải chia hết cho 400)',gen(r,lv){const t=lv===1?'m':pk32(r,lv===2?['m','f','f','y']:['f','y','y']);
  if(t==='m'){let m;do{m=ri32(r,1,12)}while(m===2);return {q:txt33(`<b class="rc32-w">Tháng ${m}</b> có bao nhiêu ngày?`),o:['28','29','30','31'],a:MD33[m-1]-28}}
  const y=t==='f'?ri32(r,1990,2040):pk32(r,[ri32(r,1990,2040),pk32(r,[1600,1700,1800,1900,2000,2100,2200,2400]),ri32(r,500,520)*4]);
  if(t==='f')return {q:txt33(`Tháng 2 năm <b class="rc32-w">${y}</b> có bao nhiêu ngày?`),o:['28','29','30','31'],a:leap33(y)?1:0};
  return {q:txt33(`Năm <b class="rc32-w">${y}</b> có phải năm nhuận không?`),o:['Có (366 ngày)','Không (365 ngày)'],a:leap33(y)?0:1}}});
race32({k:'speed',n:'Quãng đường – vận tốc',e:'🚗',lv:1,desc:'Quãng đường = vận tốc × thời gian: tìm đại lượng còn thiếu',gen(r,lv){const v=ri32(r,lv===1?2:2,lv===1?12:lv===2?18:24)*5,t=ri32(r,1,lv===1?4:lv===2?6:8),s=v*t,k=pk32(r,lv===1?['s','s','v']:['s','v','t']);
  if(k==='s')return {q:txt33(`Xe đi với vận tốc <b>${v} km/giờ</b> trong <b>${t} giờ</b>.<br>Quãng đường = ?`),...op32(r,s,nr32(s,v).concat(nr32(s,10),[v+t]),x=>x+' km')};
  if(k==='v')return {q:txt33(`Xe đi <b>${s} km</b> hết <b>${t} giờ</b>.<br>Vận tốc = ?`),...op32(r,v,nr32(v,5).concat([s,s*t].filter(x=>x!==v)),x=>x+' km/giờ')};
  return {q:txt33(`Xe đi <b>${s} km</b> với vận tốc <b>${v} km/giờ</b>.<br>Thời gian = ?`),...op32(r,t,nr32(t,1).filter(x=>x>0),x=>x+' giờ')}}});
race32({k:'vol',n:'Thể tích hình khối',e:'📦',lv:1,desc:'Thể tích hình lập phương, hình hộp chữ nhật (và diện tích toàn phần hình lập phương ở mức Khó)',gen(r,lv){const t=pk32(r,lv===3?['c','b','s']:['c','b']);
  if(t==='c'){const a=ri32(r,1,lv===1?6:12),x=a**3;return {q:txt33(`Hình lập phương cạnh <b>${a} cm</b>.<br>Thể tích = ?`),...op32(r,x,[a*a,6*a*a,a*3,12*a,(a+1)**3,(a-1)**3,x+a].filter(v=>v>0&&v!==x),v=>v+' cm³')}}
  if(t==='s'){const a=ri32(r,2,12),x=6*a*a;return {q:txt33(`Hình lập phương cạnh <b>${a} cm</b>.<br>Diện tích toàn phần = ?`),...op32(r,x,[a*a,4*a*a,a**3,12*a,6*(a+1)**2,x+6].filter(v=>v>0&&v!==x),v=>v+' cm²')}}
  const a=ri32(r,2,lv===1?8:15),b=ri32(r,2,lv===1?6:12),c=ri32(r,2,lv===1?5:10),x=a*b*c;return {q:txt33(`Hình hộp chữ nhật dài <b>${a}</b>, rộng <b>${b}</b>, cao <b>${c}</b> (cm).<br>Thể tích = ?`),...op32(r,x,[a*b+c,a+b+c,2*(a*b+b*c+c*a),x+a*b,x-a*b,x+b*c,(a+b)*c].filter(v=>v>0&&v!==x),v=>v+' cm³')}}});
const IT33=[['viên kẹo','🍬'],['quả cam','🍊'],['quyển vở','📒'],['bông hoa','🌸'],['viên bi','🔵'],['cái bánh','🧁']];
race32({k:'ratio',n:'Chia theo tỉ lệ',e:'🍰',lv:1,desc:'Chia một số lượng cho hai bạn theo tỉ lệ cho trước',gen(r,lv){const [it,ic]=pk32(r,IT33);let a,b;do{a=ri32(r,1,lv===1?3:lv===2?5:9);b=ri32(r,1,lv===1?4:lv===2?6:9)}while(a===b||gcd33(a,b)>1);
  const u=ri32(r,2,lv===1?8:lv===2?12:15),T=(a+b)*u,who=r()<.5,x=(who?a:b)*u;
  return {q:txt33(`${ic} Chia <b>${T} ${it}</b> cho Hoa và Lan theo tỉ lệ <b>${a} : ${b}</b>.<br>${who?'Hoa':'Lan'} được bao nhiêu?`),...op32(r,x,[(who?b:a)*u,u,T-u,T/2,x+u,x-u,a*b*u,T,x+1,x-1,x+2,x*2].filter(v=>v>0&&Number.isInteger(v)&&v!==x))}}});
const BL33=[10000,20000,50000,100000,200000,500000];
race32({k:'change',n:'Tiền thối lại',e:'🧾',lv:1,desc:'Mua hàng, đưa tờ tiền lớn hơn — người bán phải thối lại bao nhiêu?',gen(r,lv){const step=lv===1?1000:500,P=ri32(r,lv===1?3:5,lv===1?45:lv===2?95:450)*step*(lv===3?2:1),opt=BL33.filter(v=>v>P),Y=lv===1?opt[0]:pk32(r,opt.slice(0,2)),x=Y-P;
  return {q:txt33(`Mua món hàng giá <b>${vn32(P)} đ</b>,<br>đưa tờ <b class="rc32-w">${vn32(Y)} đ</b>. Thối lại?`),...op32(r,x,nr32(x,1000).concat(nr32(x,500),[x+10000,x-10000]).filter(v=>v>0),v=>vn32(v)+' đ')}}});
/* ---------- A) Đua đáp: tiếng Anh & kiến thức ---------- */
const BD33=[['👁️','eye','mắt'],['👂','ear','tai'],['👃','nose','mũi'],['👄','mouth','miệng'],['✋','hand','bàn tay'],['🦶','foot','bàn chân'],['🦵','leg','chân'],['🦷','tooth','răng'],['👅','tongue','lưỡi'],['💪','arm','cánh tay'],['🧠','brain','não'],['❤️','heart','tim'],['💇','hair','tóc'],['🦴','bone','xương'],['👍','thumb','ngón cái'],['💅','nail','móng tay'],['🙂','face','khuôn mặt']];
const JB33=[['👨‍⚕️','doctor','bác sĩ'],['👩‍🏫','teacher','giáo viên'],['👨‍🍳','chef','đầu bếp'],['👮','police officer','cảnh sát'],['👨‍🚒','firefighter','lính cứu hỏa'],['👨‍🌾','farmer','nông dân'],['👷','builder','thợ xây'],['👩‍✈️','pilot','phi công'],['👨‍🎨','painter','họa sĩ'],['👩‍🔬','scientist','nhà khoa học'],['👨‍💻','programmer','lập trình viên'],['🧑‍🎤','singer','ca sĩ'],['👨‍🔧','mechanic','thợ máy'],['🧑‍🚀','astronaut','phi hành gia'],['👩‍⚖️','judge','thẩm phán'],['💇','hairdresser','thợ cắt tóc'],['🕵️','detective','thám tử']];
function voc33(r,L,emo){const i=ri32(r,0,L.length-1),[e,en,vi]=L[i],C=sh32(L.filter((_,j)=>j!==i),r).slice(0,8),m=ri32(r,0,emo?2:1);
  if(m===0)return {q:txt33(`“<b class="rc32-w">${vi}</b>” tiếng Anh là?`),...op32(r,en,C.map(c=>c[1]))};
  if(m===1)return {q:big32(en),...op32(r,vi,C.map(c=>c[2]))};
  return {q:`<div class="rc32-flag">${e}</div>`,...op32(r,en,C.map(c=>c[1]))}}
race32({k:'body',n:'Cơ thể (tiếng Anh)',e:'💪',desc:'Tên các bộ phận cơ thể bằng tiếng Anh',gen:r=>voc33(r,BD33,1)});
race32({k:'job',n:'Nghề nghiệp (tiếng Anh)',e:'👩‍🚒',desc:'Tên các nghề nghiệp bằng tiếng Anh',gen:r=>voc33(r,JB33,0)});
const VB33=[['run','chạy'],['eat','ăn'],['sleep','ngủ'],['swim','bơi'],['read','đọc'],['write','viết'],['sing','hát'],['cook','nấu ăn'],['drink','uống'],['walk','đi bộ'],['jump','nhảy'],['cry','khóc'],['laugh','cười'],['listen','nghe'],['speak','nói'],['buy','mua'],['sell','bán'],['open','mở'],['close','đóng'],['play','chơi'],['study','học'],['drive','lái xe'],['wash','rửa'],['draw','vẽ'],['fly','bay'],['sit','ngồi'],['stand','đứng'],['think','nghĩ'],['wait','chờ'],['help','giúp đỡ'],['climb','leo'],['throw','ném'],['push','đẩy'],['pull','kéo'],['forget','quên'],['remember','nhớ']];
race32({k:'verb',n:'Động từ tiếng Anh',e:'🏃',desc:'Nghĩa của các động từ tiếng Anh thông dụng (Anh → Việt và Việt → Anh)',gen(r){const i=ri32(r,0,VB33.length-1),[en,vi]=VB33[i],C=sh32(VB33.filter((_,j)=>j!==i),r).slice(0,8);
  return r()<.5?{q:big32('to '+en),...op32(r,vi,C.map(c=>c[1]))}:{q:txt33(`“<b class="rc32-w">${vi}</b>” tiếng Anh là?`),...op32(r,en,C.map(c=>c[0]))}}});
const PT33=[['go','went'],['eat','ate'],['see','saw'],['come','came'],['take','took'],['give','gave'],['write','wrote'],['drink','drank'],['swim','swam'],['run','ran'],['sing','sang'],['buy','bought'],['think','thought'],['teach','taught'],['catch','caught'],['bring','brought'],['sleep','slept'],['make','made'],['sit','sat'],['speak','spoke'],['break','broke'],['drive','drove'],['fly','flew'],['know','knew'],['begin','began'],['get','got'],['have','had'],['do','did'],['say','said'],['tell','told'],['find','found'],['stand','stood'],['win','won'],['lose','lost'],['meet','met'],['feel','felt'],['leave','left'],['pay','paid'],['send','sent'],['grow','grew'],['draw','drew'],['wear','wore'],['choose','chose'],['forget','forgot'],['hold','held']];
const ed33=w=>/e$/.test(w)?w+'d':/[^aeiou]y$/.test(w)?w.slice(0,-1)+'ied':w+'ed';
race32({k:'past',n:'Quá khứ bất quy tắc',e:'⏪',desc:'Chọn đúng dạng quá khứ (V2) của động từ bất quy tắc tiếng Anh',gen(r){const i=ri32(r,0,PT33.length-1),[b,p]=PT33[i],C=[ed33(b),b,ed33(p),p+'ed',...sh32(PT33.filter((_,j)=>j!==i),r).slice(0,3).map(c=>c[1])];
  return {q:txt33(`Quá khứ của <b class="rc32-w">${b}</b> là?`),...op32(r,p,C)}}});
const CT33=[['🇻🇳','Việt Nam','Á'],['🇯🇵','Nhật Bản','Á'],['🇰🇷','Hàn Quốc','Á'],['🇨🇳','Trung Quốc','Á'],['🇮🇳','Ấn Độ','Á'],['🇹🇭','Thái Lan','Á'],['🇱🇦','Lào','Á'],['🇰🇭','Campuchia','Á'],['🇸🇬','Singapore','Á'],['🇲🇾','Malaysia','Á'],['🇵🇭','Philippines','Á'],['🇲🇳','Mông Cổ','Á'],
  ['🇫🇷','Pháp','Âu'],['🇩🇪','Đức','Âu'],['🇮🇹','Ý','Âu'],['🇪🇸','Tây Ban Nha','Âu'],['🇬🇧','Anh','Âu'],['🇸🇪','Thụy Điển','Âu'],['🇵🇹','Bồ Đào Nha','Âu'],['🇬🇷','Hy Lạp','Âu'],['🇳🇴','Na Uy','Âu'],['🇫🇮','Phần Lan','Âu'],['🇵🇱','Ba Lan','Âu'],['🇦🇹','Áo','Âu'],
  ['🇺🇸','Mỹ','Mỹ'],['🇨🇦','Canada','Mỹ'],['🇧🇷','Brazil','Mỹ'],['🇦🇷','Argentina','Mỹ'],['🇲🇽','Mexico','Mỹ'],['🇨🇺','Cuba','Mỹ'],['🇨🇱','Chile','Mỹ'],['🇵🇪','Peru','Mỹ'],
  ['🇦🇺','Úc','Đại Dương'],['🇳🇿','New Zealand','Đại Dương'],['🇫🇯','Fiji','Đại Dương'],
  ['🇳🇬','Nigeria','Phi'],['🇰🇪','Kenya','Phi'],['🇲🇦','Ma-rốc','Phi'],['🇪🇹','Ethiopia','Phi'],['🇬🇭','Ghana','Phi'],['🇸🇳','Senegal','Phi'],['🇦🇴','Angola','Phi'],['🇩🇿','An-giê-ri','Phi'],['🇲🇿','Mozambique','Phi']];
const CN33=['Á','Âu','Phi','Mỹ','Đại Dương','Nam Cực'];
race32({k:'cont',n:'Nước nào châu nào?',e:'🌍',desc:'Mỗi nước nằm ở châu lục nào (theo cách chia 6 châu lục trong sách Địa lí Việt Nam: Á, Âu, Phi, Mỹ, Đại Dương, Nam Cực)',gen(r){
  if(r()<.6){const [f,n,c]=pk32(r,CT33);return {q:txt33(`<span style="font-size:40px">${f}</span><br><b>${n}</b> thuộc châu lục nào?`),...op32(r,c,CN33,v=>'Châu '+v)}}
  const c=pk32(r,['Á','Âu','Phi','Mỹ']),L=CT33.filter(x=>x[2]===c),x=pk32(r,L),O=sh32(CT33.filter(y=>y[2]!==c),r);return {q:txt33(`Nước nào thuộc <b class="rc32-w">châu ${c}</b>?`),...op32(r,x[1],O.map(y=>y[1]))}}});
const SD33=[['hình lập phương',6,8,12],['hình hộp chữ nhật',6,8,12],['hình tứ diện (chóp tam giác)',4,4,6],['hình chóp tứ giác',5,5,8],['hình chóp ngũ giác',6,6,10],['hình lăng trụ tam giác',5,6,9],['hình lăng trụ ngũ giác',7,10,15],['hình lăng trụ lục giác',8,12,18]];
race32({k:'solid',n:'Mặt, đỉnh, cạnh',e:'🧊',desc:'Đếm số mặt, số đỉnh, số cạnh của các hình khối',gen(r){const [n,F,V,E]=pk32(r,SD33),k=ri32(r,0,2),x=[F,V,E][k];
  return {q:txt33(`<b class="rc32-w">${n[0].toUpperCase()+n.slice(1)}</b><br>có bao nhiêu ${['mặt','đỉnh','cạnh'][k]}?`),...op32(r,x,[F,V,E,x+1,x-1,x+2,x*2].filter(v=>v>0))}}});
const OP33=['+','−','×',':'],ev33=(a,o,b)=>o===0?a+b:o===1?a-b:o===2?a*b:(b&&a%b===0?a/b:null);
race32({k:'sign',n:'Điền dấu phép tính',e:'➕',lv:1,desc:'Điền dấu +, −, ×, : vào chỗ trống để phép tính đúng',gen(r,lv){for(let i=0;i<500;i++){const o=ri32(r,0,3);let a,b;
    if(o===3){b=ri32(r,2,lv===1?5:lv===2?9:12);a=b*ri32(r,2,lv===1?5:lv===2?10:15)}else if(o===2){a=ri32(r,2,lv===1?6:lv===2?10:15);b=ri32(r,2,lv===1?5:lv===2?10:12)}else{a=ri32(r,3,lv===1?20:lv===2?60:200);b=ri32(r,2,lv===1?15:lv===2?40:150)}
    if(o===1&&b>a)[a,b]=[b,a];const c=ev33(a,o,b);if(OP33.filter((_,j)=>ev33(a,j,b)===c).length!==1)continue;return {q:big32(`${a} ▢ ${b} = ${c}`),o:OP33,a:o}}
  return {q:big32('8 ▢ 2 = 16'),o:OP33,a:2}}});
const SP33=EN32.map(x=>x[1]).filter(w=>w.length>=4&&!/\s/.test(w));
function miss33(r,w){const i=ri32(r,1,w.length-2),t=ri32(r,0,3),V='aeiou';if(t===0)return w.slice(0,i)+w[i]+w.slice(i);if(t===1)return w.slice(0,i)+w.slice(i+1);if(t===2)return w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2);
  const v=[...w].map((c,j)=>V.includes(c)?j:-1).filter(j=>j>=0),j=v.length?pk32(r,v):i,c=pk32(r,[...V].filter(x=>x!==w[j]));return w.slice(0,j)+c+w.slice(j+1)}
race32({k:'spell',n:'Chính tả tiếng Anh',e:'✍️',desc:'Nhìn hình, chọn từ tiếng Anh viết ĐÚNG chính tả',gen(r){const w=pk32(r,SP33),e=EN32.find(x=>x[1]===w)[0],C=[];for(let i=0;i<30&&C.length<8;i++){const m=miss33(r,w);if(m!==w&&!SP33.includes(m)&&!C.includes(m))C.push(m)}
  return {q:`<div class="rc32-flag">${e}</div>`,...op32(r,w,C)}}});
const PV33=['đơn vị','chục','trăm','nghìn','chục nghìn','trăm nghìn','triệu'];
race32({k:'place',n:'Hàng của chữ số',e:'🔢',lv:1,desc:'Chữ số được tô màu thuộc hàng nào: đơn vị, chục, trăm, nghìn…',gen(r,lv){const L=lv===1?3:lv===2?5:7,D=sh32([1,2,3,4,5,6,7,8,9],r).slice(0,L),p=ri32(r,0,L-1),s=D.join(''),i=L-1-p;
  const fmt=vn32(+s).replace(/\d/g,'#');let k=0,out='';for(const ch of fmt){if(ch==='#'){out+=k===i?`<u class="rc32-hl">${s[k]}</u>`:s[k];k++}else out+=ch}
  return {q:txt33(`Chữ số <b class="rc32-w">${s[i]}</b> trong số<br><span class="rc32-big">${out}</span><br>thuộc hàng nào?`),...op32(r,PV33[p],PV33.slice(0,Math.max(L,4)),v=>'Hàng '+v)}}});
race32({k:'mod',n:'Phép chia có dư',e:'🍪',lv:1,desc:'Tìm số dư của phép chia',gen(r,lv){const b=ri32(r,3,lv===1?6:lv===2?9:15),q=ri32(r,2,lv===1?9:lv===2?20:60),m=ri32(r,1,b-1),a=b*q+m;
  return {q:big32(lv===1?`${a} : ${b} = ${q} dư ?`:`${a} : ${b} dư bao nhiêu?`),...op32(r,m,[...Array(b)].map((_,i)=>i).concat([q,b,m+b]).filter(v=>v!==m))}}});

/* ================= B) 🪨 Bốc sỏi & toán chiến thuật ================= */
const SQ33=[1,4,9,16,25,36];
pile32({k:'sq',n:'Bốc số chính phương',e:'💎',ic:'💎',desc:'Mỗi lượt chỉ được bốc một SỐ CHÍNH PHƯƠNG viên ngọc: 1, 4, 9, 16 hoặc 25. Ai bốc viên cuối cùng thắng.',
  dims:[{k:'n',l:'Số viên',o:[[20,'20 viên'],[30,'30 viên'],[47,'47 viên']]}],moves:s=>SQ33.filter(k=>k<=s.n),all:p=>SQ33.filter(k=>k<=Math.min(25,p.n)),end:(s,w)=>arWin(s,w)});
pile32({k:'p2',n:'Bốc lũy thừa 2',e:'🔋',ic:'🔋',desc:'Mỗi lượt bốc 1, 2, 4, 8 hoặc 16 viên pin (lũy thừa của 2). Ai bốc viên cuối cùng thắng. Có một quy luật rất gọn để luôn thắng — đồng chí tìm ra không?',
  dims:[{k:'n',l:'Số viên',o:[[19,'19 viên'],[25,'25 viên'],[40,'40 viên']]}],moves:s=>[1,2,4,8,16].filter(k=>k<=s.n),all:()=>[1,2,4,8,16],end:(s,w)=>arWin(s,w)});
pile32({k:'100',n:'Leo tới đích',e:'🏔️',up:1,desc:'Tổng chung bắt đầu từ 0. Mỗi lượt cộng thêm một số nhỏ (1 tới 6, hoặc 1 tới 10). Ai đưa tổng lên ĐÚNG đích thì thắng.',
  dims:[{k:'n',l:'Đích',o:[[50,'50'],[100,'100']]},{k:'m',l:'Mỗi lượt cộng',o:[[6,'+1 tới +6'],[10,'+1 tới +10']]}],moves:(s,p)=>rng1(p.m,s.n),all:p=>rng1(p.m,10),end:(s,w)=>arWin(s,w)});
arReg({k:'n32_slv',n:'Đẩy xu về bến',e:'🪙',cat:'mind',desc:'Một dải ô có vài đồng xu. Mỗi lượt đẩy MỘT đồng xu sang TRÁI bao nhiêu ô tuỳ ý nhưng không được nhảy qua đồng xu khác hay chồng lên nó. Chạm vào ô trống: đồng xu gần nhất bên phải sẽ trượt tới đó. Khi mọi xu đã dồn sát về bến bên trái, ai đi nước cuối thắng.',
  dims:[{k:'L',l:'Dải ô',o:[[10,'10 ô'],[14,'14 ô'],[18,'18 ô']]},{k:'k',l:'Số xu',o:[[3,'3 xu'],[4,'4 xu'],[5,'5 xu']]}],
  init:(p,r,a,b)=>{let c;do{c=sh32([...Array(p.L)].map((_,i)=>i),r).slice(0,p.k).sort((x,y)=>x-y)}while(c.every((v,i)=>v===i));return {c,L:p.L,pl:[a,b],turn:a,win:'',lm:null}},
  act(s,a,w){if(!arMy(s,w))return null;const p=a.p|0;if(p<0||p>=s.L||s.c.includes(p))return null;const i=s.c.findIndex(v=>v>p);if(i<0)return null;s=arCl(s);const d=s.c[i]-p;s.c[i]=p;s.lm={w,t:`đẩy xu ${d} ô`};if(s.c.every((v,j)=>v===j)){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;arGrid(el,s.L,1,0,()=>[...Array(s.L)].map((_,i)=>{const coin=s.c.includes(i),ok=!coin&&s.c.some(v=>v>i);return `<div class="sl33 ${i?'':'b0'} ${ok&&my?'ok':''}" data-p="${i}">${coin?'🪙':i===0?'⚓':''}</div>`}).join(''),'sl33g');
    el.insertAdjacentHTML('beforeend',`<div class="mu sm">⚓ bến bên trái · chạm ô trống sáng màu để đẩy xu</div>${lm32(s)}`);if(my)el.querySelectorAll('.sl33.ok').forEach(x=>x.onclick=()=>arAct({p:+x.dataset.p}))}});
arReg({k:'n32_mul',n:'Nhân tới đích',e:'✖️',cat:'mind',desc:'Bắt đầu từ số 1. Mỗi lượt nhân số hiện tại với một số từ 2 đến 9. Ai làm số vượt hoặc bằng đích trước thì thắng.',
  dims:[{k:'g',l:'Đích',o:[[100,'100'],[1000,'1.000'],[5000,'5.000']]}],init:(p,r,a,b)=>({v:1,g:p.g,pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;const m=a.m|0;if(m<2||m>9)return null;s=arCl(s);s.v*=m;s.lm={w,t:`nhân ${m} → ${vn32(s.v)}`};if(s.v>=s.g){arWin(s,w);return s}s.turn=arOth(s,w);return s},msg:(s,me)=>tn32(s,me)+` · đích ${vn32(s.g)}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32"><div class="pl32-up"><b>${vn32(s.v)}</b><small>/ ${vn32(s.g)}</small></div>${lm32(s)}<div class="pl32-b">${[2,3,4,5,6,7,8,9].map(m=>`<button class="btn ${my?'':'ghost'}" data-m="${m}" ${my?'':'disabled'}>×${m}</button>`).join('')}</div></div>`;
    el.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>arAct({m:+x.dataset.m}))}});

/* ================= C) ♟️ Cờ bàn ================= */
const nb33=(i,n)=>{const x=i%n,y=(i/n)|0,L=[];if(x>0)L.push(i-1);if(x<n-1)L.push(i+1);if(y>0)L.push(i-n);if(y<n-1)L.push(i+n);return L};
/* Snort & Col: đặt quân với ràng buộc kề cạnh; hết chỗ đặt là thua */
function place33(d){arReg({k:'b32_'+d.k,n:d.n,e:d.e,cat:'board',desc:d.desc,dims:[{k:'n',l:'Cỡ bàn',o:[[4,'4×4'],[5,'5×5'],[6,'6×6']]}],
  init:(p,r,a,b)=>({n:p.n,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(!d.ok(s,i,w))return null;s=arCl(s);s.b[i]=w;s.last=i;const o=arOth(s,w);if(!s.b.some((_,j)=>d.ok(s,j,o))){arWin(s,w);return s}s.turn=o;return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,t=s.turn;arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<div class="nk32 ${s.last===i?'ls':''} ${!v&&my&&d.ok(s,i,t)?'ok33':''}" data-i="${i}">${v?d.ic[s.pl.indexOf(v)]:''}</div>`).join(''),'nk32g');
    el.insertAdjacentHTML('beforeend',`<div class="mu sm">${d.ic[0]} ${esc(arNm(s.pl[0]))} · ${d.ic[1]} ${esc(arNm(s.pl[1]))} · ô viền xanh là ô được đặt</div>`);if(my)el.querySelectorAll('.ok33').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}})}
place33({k:'snort',n:'Bò & cừu',e:'🐄',ic:['🐄','🐑'],desc:'Lần lượt thả bò 🐄 hoặc cừu 🐑 của mình vào một ô trống. Bò và cừu ghét nhau: KHÔNG được thả cạnh (trên, dưới, trái, phải) con vật của người kia. Đến lượt mà không còn ô nào thả được là thua.',
  ok:(s,i,w)=>i>=0&&i<s.b.length&&!s.b[i]&&!nb33(i,s.n).some(j=>s.b[j]&&s.b[j]!==w)});
place33({k:'col',n:'Trồng cây thưa',e:'🌲',ic:['🌲','🌸'],desc:'Lần lượt trồng cây 🌲 hoặc hoa 🌸 của mình vào một ô trống. Cây cùng loại cần chỗ thở: KHÔNG được trồng cạnh (trên, dưới, trái, phải) cây của CHÍNH MÌNH. Đến lượt mà không còn ô nào trồng được là thua.',
  ok:(s,i,w)=>i>=0&&i<s.b.length&&!s.b[i]&&!nb33(i,s.n).some(j=>s.b[j]===w)});
arReg({k:'b32_wild',n:'Caro tự chọn',e:'🎭',cat:'board',desc:'Mỗi lượt được CHỌN đánh ✖️ hoặc ⭕ (dấu nào cũng được). Ai tạo ra hàng 3 dấu GIỐNG NHAU liền nhau (ngang, dọc, chéo) — bất kể dấu gì — thì thắng. Đầy bàn mà không ai tạo được thì hoà.',
  dims:[{k:'n',l:'Cỡ bàn',o:[[3,'3×3 · 3 liền'],[4,'4×4 · 3 liền'],[5,'5×5 · 4 liền']]}],init:(p,r,a,b)=>({n:p.n,k:p.n===5?4:3,b:Array(p.n*p.n).fill(''),pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0,m=a.m==='o'?'o':'x';if(i<0||i>=s.n*s.n||s.b[i])return null;s=arCl(s);s.b[i]=m;s.last=i;if(lineWin(s.b,s.n,s.n,s.k)){arWin(s,w);return s}if(!s.b.includes(''))arWin(s,'draw');else s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,M=AR.wd33||'x';arGrid(el,s.n,s.n,0,()=>s.b.map((v,i)=>`<div class="nk32 ${s.last===i?'ls':''}" data-i="${i}">${v==='x'?'✖️':v==='o'?'⭕':''}</div>`).join(''),'nk32g');
    el.insertAdjacentHTML('beforeend',`<div class="row" style="gap:8px;justify-content:center;margin-top:6px"><span class="mu sm">Dấu sẽ đánh:</span><button class="btn ${M==='x'?'':'ghost'} sm" data-m="x">✖️</button><button class="btn ${M==='o'?'':'ghost'} sm" data-m="o">⭕</button></div>`);
    el.querySelectorAll('[data-m]').forEach(x=>x.onclick=()=>{AR.wd33=x.dataset.m;AR.dirty=true;arPaint()});if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i,m:AR.wd33||'x'}))}});
/* Nguyên tử bùng nổ (chain reaction) */
function boom33(s,i,w){const n=s.n,cap=j=>nb33(j,n).length,Q=[i];s.o[i]=w;s.c[i]++;let it=0;const o=arOth(s,w);
  while(Q.length&&it++<5000){const j=Q.shift();if(s.c[j]<cap(j))continue;s.c[j]-=cap(j);if(!s.c[j])s.o[j]='';for(const k of nb33(j,n)){s.o[k]=w;s.c[k]++;if(s.c[k]>=cap(k))Q.push(k)}if(s.mv>=2&&!s.o.includes(o))break}}
arReg({k:'b32_boom',n:'Nguyên tử bùng nổ',e:'💥',cat:'board',desc:'Lần lượt thả 1 hạt vào ô trống hoặc ô của mình. Ô ở góc chứa tối đa 1 hạt, ô ở cạnh 2 hạt, ô giữa 3 hạt — thêm nữa là ô NỔ: hạt bắn sang các ô kề bên và biến chúng thành của bạn, có thể nổ dây chuyền! Ai xoá sạch hạt của người kia thì thắng.',
  dims:[{k:'n',l:'Cỡ bàn',o:[[5,'5×5'],[6,'6×6'],[7,'7×7']]}],init:(p,r,a,b)=>({n:p.n,o:Array(p.n*p.n).fill(''),c:Array(p.n*p.n).fill(0),mv:0,pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(i<0||i>=s.n*s.n||(s.o[i]&&s.o[i]!==w))return null;s=arCl(s);s.mv++;s.last=i;boom33(s,i,w);const o=arOth(s,w);if(s.mv>=2&&!s.o.includes(o)){arWin(s,w);return s}s.turn=o;return s},
  msg:(s,me)=>tn32(s,me)+` · ${arNm(s.pl[0])} ${s.o.filter(v=>v===s.pl[0]).length} ô · ${arNm(s.pl[1])} ${s.o.filter(v=>v===s.pl[1]).length} ô`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,t=s.turn;arGrid(el,s.n,s.n,0,()=>s.o.map((v,i)=>`<div class="bm33 ${v?(v===s.pl[0]?'a':'b'):''} ${s.last===i?'ls':''}" data-i="${i}">${s.c[i]?'●'.repeat(s.c[i]):''}</div>`).join(''),'bm33g');
    el.insertAdjacentHTML('beforeend',`<div class="mu sm"><b style="color:var(--rose,#e0446c)">●</b> ${esc(arNm(s.pl[0]))} · <b style="color:#1f78d1">●</b> ${esc(arNm(s.pl[1]))}</div>`);if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(!s.o[i]||s.o[i]===t)arAct({i})})}});
arReg({k:'b32_treb',n:'Ba dấu liền',e:'➖',cat:'board',desc:'Một hàng ô trống. Cả hai người đều đánh dấu ✖️ (cùng một loại). Ai tạo ra 3 dấu ✖️ LIỀN NHAU trước thì THẮNG — đừng đặt cách 1 ô để người ấy ăn sẵn!',
  dims:[{k:'L',l:'Số ô',o:[[9,'9 ô'],[12,'12 ô'],[15,'15 ô']]}],init:(p,r,a,b)=>({L:p.L,b:Array(p.L).fill(''),pl:[a,b],turn:a,win:'',last:-1}),
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(i<0||i>=s.L||s.b[i])return null;s=arCl(s);s.b[i]='x';s.last=i;if(s.b.join(',').includes('x,x,x')){arWin(s,w);return s}if(!s.b.includes(''))arWin(s,'draw');else s.turn=arOth(s,w);return s},msg:tn32,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;arGrid(el,s.L,1,0,()=>s.b.map((v,i)=>`<div class="nk32 ${s.last===i?'ls':''}" data-i="${i}">${v?'✖️':''}</div>`).join(''),'nk32g');if(my)el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});

/* ================= D) 🎲 Xúc xắc & bài ================= */
const pvN33=(R)=>+R.map(v=>v<0?0:v).join('');
arReg({k:'c32_pv',n:'Ghép số',e:'🎰',cat:'card',desc:'Mỗi người có một hàng ô chữ số. Đến lượt, vòng quay cho ra một chữ số 0–9: đặt nó vào một ô trống (đặt rồi không đổi được). Đầy hàng thì so: ai ghép được số LỚN hơn (hoặc NHỎ hơn — tuỳ chế độ) thắng.',
  dims:[{k:'d',l:'Số chữ số',o:[[3,'3 chữ số'],[4,'4 chữ số'],[5,'5 chữ số']]},{k:'g',l:'Mục tiêu',o:[[1,'Số lớn nhất'],[0,'Số nhỏ nhất']]}],
  init:(p,r,a,b)=>{const s={rn:seed32(r),R:{[a]:Array(p.d).fill(-1),[b]:Array(p.d).fill(-1)},v:0,pl:[a,b],turn:a,win:'',lm:null};s.v=Math.floor(rn32(s)*10);return s},
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0;if(i<0||i>=s.R[w].length||s.R[w][i]>=0)return null;s=arCl(s);s.R[w][i]=s.v;s.lm={w,t:`đặt ${s.v} vào ô ${i+1}`};const o=arOth(s,w);
    if(s.pl.every(x=>s.R[x].every(v=>v>=0))){const A=pvN33(s.R[s.pl[0]]),B=pvN33(s.R[s.pl[1]]);AR.p.g?arCmp(s,A,B):arCmp(s,B,A);return s}s.turn=o;s.v=Math.floor(rn32(s)*10);return s},
  msg:(s,me)=>tn32(s,me)+(s.win?'':` · chữ số vừa quay: ${s.v}`)+` · mục tiêu: số ${AR.p.g?'LỚN':'NHỎ'} nhất`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,cur=s.turn;el.innerHTML=`<div class="pl32">${s.win?'':`<div class="pl32-up"><b>${s.v}</b><small>${esc(arNm(cur))} đặt chữ số này</small></div>`}${s.pl.map(w=>`<div class="as32"><small>${esc(arNm(w))}</small><div>${s.R[w].map((u,i)=>`<button class="as32c ${u>=0?'f':''}" ${w===cur&&my&&u<0&&(AR.local||w===me)?`data-i="${i}"`:'disabled'}>${u>=0?u:''}</button>`).join('')}</div></div>`).join('')}${lm32(s)}</div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* Bài 99 */
const c99v=(v,t)=>v===10?Math.max(0,t-10):v===9?99:v===4?t:t+v,c99ok=(v,t)=>c99v(v,t)<=99,c99l=v=>v===10?'−10':v===9?'→99':v===4?'+0':'+'+v;
arReg({k:'c32_99',n:'Bài 99',e:'💯',cat:'card',desc:'Mỗi người cầm 3 lá (1–10). Lần lượt đánh một lá cộng vào tổng chung rồi bốc lá mới. Lá đặc biệt: 4 = +0 (giữ nguyên), 9 = đưa tổng về ĐÚNG 99, 10 = trừ 10. Không được làm tổng vượt 99 — đến lượt mà lá nào cũng làm tổng vượt 99 là THUA.',
  dims:[],init:(p,r,a,b)=>{const s={rn:seed32(r),t:0,H:{},pl:[a,b],turn:a,win:'',lm:null};const dr=()=>1+Math.floor(rn32(s)*10);s.H[a]=[dr(),dr(),dr()];s.H[b]=[dr(),dr(),dr()];return s},
  act(s,a,w){if(!arMy(s,w))return null;const i=a.i|0,v=s.H[w][i];if(!v||!c99ok(v,s.t))return null;s=arCl(s);s.t=c99v(v,s.t);s.H[w][i]=1+Math.floor(rn32(s)*10);s.lm={w,t:`đánh lá ${v} (${c99l(v)}) → tổng ${s.t}`};const o=arOth(s,w);
    if(!s.H[o].some(x=>c99ok(x,s.t))){arWin(s,w);return s}s.turn=o;return s},msg:(s,me)=>tn32(s,me)+` · tổng ${s.t}/99`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,v=AR.local?s.turn:me,o=arOth(s,v);el.innerHTML=`<div class="pl32"><div class="mu sm">${esc(arNm(o))} đang cầm ${s.H[o].length} lá 🂠</div><div class="pl32-up"><b>${s.t}</b><small>/ 99</small></div>${lm32(s)}
    <div class="c99">${s.H[v].map((c,i)=>`<button class="c99c" data-i="${i}" ${my&&s.turn===v&&c99ok(c,s.t)?'':'disabled'}><b>${c}</b><small>${c99l(c)}</small></button>`).join('')}</div><div class="mu sm">Bài của ${esc(arNm(v))}</div></div>`;
    el.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>arAct({i:+x.dataset.i}))}});
/* Đóng hộp số (Shut the box) */
const ss33=(L,t)=>{const f=(i,r)=>r===0||(i<L.length&&r>0&&(f(i+1,r-L[i])||f(i+1,r)));return f(0,t)};
function stbRoll33(s){const w=s.turn,op=s.T[w],one=op.reduce((a,b)=>a+b,0)<=6;s.D=one?[d32(s)]:[d32(s),d32(s)];const t=s.D.reduce((a,b)=>a+b,0);
  if(!ss33(op,t)){const sc=op.reduce((a,b)=>a+b,0);s.sc33[w]+=sc;s.done[w]=(s.done[w]||0)+1;s.lm={w,t:`gieo ${t}, hết cách đóng → +${sc} điểm`};const o=arOth(s,w);
    if(s.pl.every(x=>s.done[x]>=AR.p.n)){arCmp(s,s.sc33[s.pl[1]],s.sc33[s.pl[0]]);return}s.turn=o;s.T[o]=[1,2,3,4,5,6,7,8,9];stbRoll33(s)}}
arReg({k:'c32_stb',n:'Đóng hộp số',e:'📦',cat:'card',desc:'Mỗi người có hộp 9 thẻ số 1–9. Đến lượt, máy gieo 2 xúc xắc: chọn các thẻ còn mở có TỔNG bằng số vừa gieo rồi đóng lại, gieo tiếp… Khi không còn cách đóng, tổng các thẻ còn mở là điểm phạt của bạn (khi tổng thẻ mở ≤ 6 thì chỉ gieo 1 viên). Sau các vòng, ai ÍT điểm phạt hơn thắng.',
  dims:[{k:'n',l:'Số vòng',o:[[1,'1 vòng'],[3,'3 vòng']]}],init:(p,r,a,b)=>{const s={rn:seed32(r),T:{[a]:[1,2,3,4,5,6,7,8,9],[b]:[]},D:[],sc33:{[a]:0,[b]:0},done:{},pl:[a,b],turn:a,win:'',lm:null};stbRoll33(s);return s},
  act(s,a,w){if(!arMy(s,w)||!Array.isArray(a.ts))return null;const ts=[...new Set(a.ts.map(x=>x|0))],t=s.D.reduce((x,y)=>x+y,0);if(!ts.length||ts.some(x=>!s.T[w].includes(x))||ts.reduce((x,y)=>x+y,0)!==t)return null;
    s=arCl(s);s.T[w]=s.T[w].filter(x=>!ts.includes(x));s.lm={w,t:`đóng ${ts.join(' + ')}`};AR.st33=[];if(!s.T[w].length){s.done[w]=(s.done[w]||0)+1;s.lm={w,t:'ĐÓNG KÍN HỘP! 🎉 0 điểm phạt'};const o=arOth(s,w);
      if(s.pl.every(x=>s.done[x]>=AR.p.n)){arCmp(s,s.sc33[s.pl[1]],s.sc33[s.pl[0]]);return s}s.turn=o;s.T[o]=[1,2,3,4,5,6,7,8,9];stbRoll33(s);return s}stbRoll33(s);return s},
  msg:(s,me)=>tn32(s,me)+` · phạt: ${arNm(s.pl[0])} ${s.sc33[s.pl[0]]} · ${arNm(s.pl[1])} ${s.sc33[s.pl[1]]}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win,w=s.turn,t=s.D.reduce((a,b)=>a+b,0),sel=(AR.st33||[]).filter(x=>s.T[w].includes(x)),sum=sel.reduce((a,b)=>a+b,0);
    el.innerHTML=`<div class="pl32"><div class="mu sm">Hộp của ${esc(arNm(w))}</div><div class="rc32-dice">${s.D.map(v=>DIC32[v-1]).join('')}</div><div class="mu sm">Cần đóng tổng <b>${t}</b> · đang chọn ${sum}</div>
      <div class="stb33">${[1,2,3,4,5,6,7,8,9].map(v=>`<button class="stb33c ${s.T[w].includes(v)?'':'x'} ${sel.includes(v)?'sel':''}" data-v="${v}" ${my&&s.T[w].includes(v)?'':'disabled'}>${v}</button>`).join('')}</div>
      ${lm32(s)}<button class="btn" data-go="1" ${my&&sum===t?'':'disabled'}>🔒 Đóng các thẻ đã chọn</button></div>`;
    el.querySelectorAll('[data-v]').forEach(x=>x.onclick=()=>{const v=+x.dataset.v;AR.st33=sel.includes(v)?sel.filter(y=>y!==v):sel.concat(v);AR.dirty=true;arPaint()});el.querySelector('[data-go]').onclick=()=>arAct({ts:sel})}});
/* Đôi xúc xắc 50 */
arReg({k:'c32_50',n:'Đôi xúc xắc 50',e:'🎲',cat:'card',desc:'Lần lượt gieo 2 xúc xắc. Chỉ ĐÔI (hai mặt giống nhau) mới có điểm: đôi 1, 2, 4, 5 được +5; đôi 6 được +25; còn đôi 3 thì… điểm về 0! Gieo được đôi (trừ đôi 3) thì gieo tiếp, không ra đôi thì mất lượt. Ai đạt 50 điểm trước thắng.',
  dims:[{k:'g',l:'Đích',o:[[50,'50 điểm'],[100,'100 điểm']]}],init:(p,r,a,b)=>({rn:seed32(r),D:[],pt:{[a]:0,[b]:0},pl:[a,b],turn:a,win:'',lm:null}),
  act(s,a,w){if(!arMy(s,w))return null;s=arCl(s);const x=d32(s),y=d32(s);s.D=[x,y];let t;if(x!==y){t=`gieo ${x}–${y}, không phải đôi → mất lượt`;s.turn=arOth(s,w)}
    else if(x===3){s.pt[w]=0;t='gieo đôi 3 😱 → điểm về 0!';s.turn=arOth(s,w)}else{const g=x===6?25:5;s.pt[w]+=g;t=`gieo đôi ${x} → +${g} (gieo tiếp)`}s.lm={w,t};if(s.pt[w]>=AR.p.g)arWin(s,w);return s},
  msg:(s,me)=>tn32(s,me)+` · ${arNm(s.pl[0])} ${s.pt[s.pl[0]]} · ${arNm(s.pl[1])} ${s.pt[s.pl[1]]} / ${AR.p.g}`,
  view(el,s,me){const my=(arMy(s,me)||AR.local)&&!s.win;el.innerHTML=`<div class="pl32"><div class="rc32-dice">${s.D.map(v=>DIC32[v-1]).join('')||'🎲🎲'}</div>${lm32(s)}
    ${s.pl.map(w=>`<div class="rc32-b ${w===s.turn?'me':''}"><span>${esc(arNm(w))}</span><i><u style="width:${Math.min(100,100*s.pt[w]/AR.p.g)}%"></u></i><b>${s.pt[w]}</b></div>`).join('')}
    <button class="btn" data-r="1" ${my?'':'disabled'}>🎲 Gieo</button></div>`;el.querySelector('[data-r]').onclick=()=>arAct({r:1})}});
