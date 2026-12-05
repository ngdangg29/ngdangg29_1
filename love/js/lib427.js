/* ================= 4.27: 📚 Thư viện & máy đọc sách =================
   - Toà 📚 Thư viện ở Làng đèn lồng (Miền Tây-Bắc) + mở nhanh từ ⋯ / 🔍.
   - Kho sách: Wikisource tiếng Việt & tiếng Anh (thư viện văn bản tự do của Wikimedia), Standard Ebooks (EPUB miễn phí, biên tập chuẩn),
     hoặc tệp của bạn (EPUB, TXT, HTML). Mọi nội dung được làm sạch: bỏ script/khung nhúng/thuộc tính lạ, chỉ giữ chữ & ảnh.
   - Máy đọc: lật trang (1 hoặc 2 trang khi màn rộng) hoặc cuộn dọc; 7 nền màu, 7 phông chữ, cỡ chữ, giãn dòng, lề, cách đoạn, thụt đầu dòng,
     giãn chữ, độ đậm, căn đều, ngắt từ, độ sáng, ánh sáng ấm; đánh dấu 4 màu + ghi chú, dấu trang, mục lục, tìm trong sách, đọc to,
     tra từ điển (Wiktionary), dịch, tự lật trang, giữ màn hình sáng, toàn màn hình, thống kê thời gian đọc, chia sẻ "đang đọc" với người ấy. */
const LB={open:false,view:'lib',tab:'my',books:[],book:null,ch:0,pg:0,pgs:1,W:0,chrome:true,act:0,wake:null,busy:false,tts:null,auto:null,sel:null,pt:0};
const LB_DEF={theme:'paper',font:'lit',size:19,lh:1.65,ps:.5,ind:1.4,ls:0,wt:400,mg:7,mw:720,just:1,hyph:1,flow:'page',two:1,anim:'slide',stat:1,wake:1,dim:0,warm:0,rate:1,voice:'',autoS:20};
function lbS(){return {...LB_DEF,...(ls.get('lb7set',{})||{})}}
function lbSet(o){ls.set('lb7set',{...lbS(),...o})}
const LB_TH={white:['Trắng','#ffffff','#1d1d1f','#77777c'],paper:['Giấy','#f8f4ea','#2b2620','#8a7f6e'],sepia:['Sepia','#f0e1c2','#47331f','#8b6f4e'],green:['Dịu mắt','#e2eedb','#22301f','#5f735c'],gray:['Xám','#d8d8db','#1f1f22','#5e5e62'],night:['Đêm','#1e1f23','#d4d1ca','#8d8a85'],oled:['Đen','#000000','#b6b3ad','#6f6c68']};
const LB_F={sys:['Mặc định','Georgia,"Times New Roman",serif',''],lit:['Literata','"Literata",Georgia,serif','Literata:ital,wght@0,400;0,500;0,600;1,400'],noto:['Noto Serif','"Noto Serif",Georgia,serif','Noto+Serif:ital,wght@0,400;0,500;0,700;1,400'],lora:['Lora','"Lora",Georgia,serif','Lora:ital,wght@0,400;0,500;0,600;1,400'],merri:['Merriweather','"Merriweather",Georgia,serif','Merriweather:ital,wght@0,300;0,400;0,700;1,400'],bvp:['Be Vietnam Pro','"Be Vietnam Pro",system-ui,sans-serif','Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;1,400'],inter:['Inter','"Inter",system-ui,sans-serif','Inter:wght@300;400;500;600']};
function lbFont(k){const f=LB_F[k];if(!f||!f[2]||document.getElementById('lbf_'+k))return;const l=document.createElement('link');l.id='lbf_'+k;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[2]+'&display=swap';document.head.appendChild(l)}
const $lb=s=>document.querySelector('#lb7 '+s);
/* ---------- lưu trữ: IndexedDB (sách) + localStorage (tiến độ, ghi chú) ---------- */
function lbDB(){return LB.dbp||(LB.dbp=new Promise((res,rej)=>{const r=indexedDB.open('lib427',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('books',{keyPath:'id'});d.createObjectStore('ch')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function lbTx(st,mode,fn){const d=await lbDB();return new Promise((res,rej)=>{const t=d.transaction(st,mode),s=t.objectStore(st);const q=fn(s);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
async function lbLoadBooks(){try{LB.books=(await lbTx('books','readonly',s=>s.getAll()))||[]}catch(e){LB.books=[]}return LB.books}
const lbPutBook=b=>lbTx('books','readwrite',s=>s.put(b));
const lbPutCh=(id,i,h)=>lbTx('ch','readwrite',s=>s.put(h,id+'|'+i));
const lbGetCh=(id,i)=>lbTx('ch','readonly',s=>s.get(id+'|'+i));
async function lbDelBook(id){await lbTx('books','readwrite',s=>s.delete(id));await lbTx('ch','readwrite',s=>s.delete(IDBKeyRange.bound(id+'|',id+'|￿')));['lb7p','lb7h','lb7b'].forEach(k=>{const o=ls.get(k,{})||{};delete o[id];ls.set(k,o)});await lbLoadBooks()}
const lbP=()=>ls.get('lb7p',{})||{},lbH=()=>ls.get('lb7h',{})||{},lbB=()=>ls.get('lb7b',{})||{};
const lbId=()=>'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const lbWords=h=>{const t=String(h).replace(/<[^>]+>/g,' ');const m=t.match(/[\p{L}\p{N}]+/gu);return m?m.length:0};
/* ---------- làm sạch HTML ---------- */
const LB_KEEP=new Set(['p','div','section','article','h1','h2','h3','h4','h5','h6','blockquote','em','i','b','strong','u','s','sub','sup','small','br','hr','ol','ul','li','dl','dt','dd','table','thead','tbody','tr','td','th','img','figure','figcaption','pre','code','abbr','cite','q','span','header','footer','aside','poem','center','big','ruby','rt','rp']);
function lbSan(root,img){root.querySelectorAll('script,style,link,meta,iframe,object,embed,form,input,button,textarea,select,noscript,audio,video,canvas,svg,math,template').forEach(e=>e.remove());
  [...root.querySelectorAll('*')].reverse().forEach(e=>{const tg=e.tagName.toLowerCase(),cl=(e.getAttribute('class')||'')+' '+(e.getAttribute('epub:type')||''),st=e.getAttribute('style')||'';
    if(!LB_KEEP.has(tg)){e.replaceWith(...e.childNodes);return}
    if(tg==='img'){let s=e.getAttribute('src')||'';if(s.startsWith('//'))s='https:'+s;if(img)s=img(s);const w=+e.getAttribute('width')||0;if(!s||!/^(https:|data:image\/)/.test(s)||(w&&w<40)){e.remove();return}
      [...e.attributes].forEach(a=>e.removeAttribute(a.name));e.setAttribute('src',s);e.setAttribute('loading','lazy');e.setAttribute('alt','');return}
    [...e.attributes].forEach(a=>{if(!['colspan','rowspan'].includes(a.name))e.removeAttribute(a.name)});
    const c=[];if(/poem|verse|poetry|lyric|stanza/i.test(cl)||tg==='poem')c.push('lb-poem');if(/text-align:\s*center/i.test(st)||tg==='center')c.push('lb-c');if(/text-align:\s*right/i.test(st))c.push('lb-r');if(/(^|\s)(dedication|epigraph)/i.test(cl))c.push('lb-c');
    if(tg==='span'&&!c.length){e.replaceWith(...e.childNodes);return}if(c.length)e.className=c.join(' ')});
  root.querySelectorAll('p,div,span,li').forEach(e=>{if(!e.textContent.trim()&&!e.querySelector('img,br'))e.remove()});return root}
function lbFrag(html){const d=document.implementation.createHTMLDocument('');const r=d.createElement('div');r.innerHTML=html;return r}
/* ---------- nguồn 1: Wikisource ---------- */
async function wsApi(lang,p){const u=`https://${lang}.wikisource.org/w/api.php?`+new URLSearchParams({...p,format:'json',origin:'*',formatversion:2});let r,er;for(let i=0;i<4;i++){try{r=await fetch(u);er=null;if(r.status!==429&&r.status<500)break}catch(e){er=e}await new Promise(z=>setTimeout(z,900*(i+1)))}if(!r)throw er||new Error('Mất kết nối');if(!r.ok)throw new Error('Wikisource HTTP '+r.status);const d=await r.json();if(d.error)throw new Error(d.error.info||'Wikisource lỗi');return d}
async function wsSearch(lang,q){const d=await wsApi(lang,{action:'query',list:'search',srsearch:q,srlimit:20,srnamespace:0});return (d.query.search||[]).map(x=>({k:'ws',lang,t:x.title,a:'',sn:String(x.snippet||'').replace(/<[^>]+>/g,''),sz:x.size}))}
const wsT=h=>{try{return decodeURIComponent(h.replace(/^\/wiki\//,'').split('#')[0]).replace(/_/g,' ')}catch(e){return ''}};
async function wsPage(lang,title){const d=await wsApi(lang,{action:'parse',page:title,prop:'text',redirects:1,disableeditsection:1,disabletoc:1});const t=d.parse.title,r=lbFrag(d.parse.text);
  r.querySelectorAll('#headerContainer,.ws-noexport,.noprint,.mw-editsection,sup.reference,.reference,.references,ol.references,.navbox,.metadata,.mw-empty-elt,.ambox,.licenseContainer,.licenseBanner,#nofooter,.ws-header,.header_notes,.mw-references-wrap,.catlinks,#toc,.toc,.OptionText,.pagenum,.ws-pagenum').forEach(e=>e.remove());
  const subs=[],works=[];let lt=0;r.querySelectorAll('a[href^="/wiki/"]').forEach(a=>{const x=wsT(a.getAttribute('href'));if(!x||x.includes(':'))return;const n=a.textContent.trim();lt+=n.length;
    if(x.startsWith(t+'/')){if(!subs.some(s=>s.ref===x))subs.push({t:n||x.slice(t.length+1),ref:x})}else if(x!==t&&!works.some(w=>w.ref===x))works.push({t:n||x,ref:x})});
  const tl=r.textContent.replace(/\s+/g,' ').trim().length;return {title:t,root:r,subs,works,tl,free:tl-lt}}
async function wsAuthor(lang,title){try{const d=await wsApi(lang,{action:'parse',page:title,prop:'wikitext',section:0,redirects:1});const w=d.parse.wikitext||'';const m=w.match(/\|\s*(?:ghi đè tác giả|override_author|tác giả|author)\s*=\s*([^|\n}]*)/i);if(!m)return '';return m[1].replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,'$1').replace(/^của\s+/i,'').replace(/'''?/g,'').trim()}catch(e){return ''}}
function wsChapters(root,title){/* sách một trang dài: tách theo tiêu đề, không có tiêu đề thì tách theo độ dài */
  root.querySelectorAll('.poem').forEach(pm=>{pm.querySelectorAll('p').forEach(p=>{const L=p.innerHTML.split(/<br\s*\/?>/i).map(x=>x.trim()).filter(x=>x.replace(/<[^>]+>/g,'').trim());if(L.length<40)return;const F=[];for(let i=0;i<L.length;i+=4){const q=document.createElement('p');q.className='poem';q.innerHTML=L.slice(i,i+4).join('<br>');F.push(q)}p.replaceWith(...F)});if(pm.querySelectorAll(':scope>p.poem').length)pm.replaceWith(...pm.childNodes)});
  let r=root;for(let k=0;k<4;k++){const el=[...r.children];if(el.length===1&&el[0].tagName==='DIV'&&!/poem/.test(el[0].className)&&[...r.childNodes].every(n=>n===el[0]||!n.textContent.trim()))r=el[0];else break}
  const N=[...r.childNodes].filter(n=>n.nodeType===1||n.textContent.trim());const isH=n=>n.nodeType===1&&(/^H[23]$/.test(n.tagName)||(n.querySelector&&n.querySelector(':scope>h2,:scope>h3')&&n.textContent.length<200));
  const big=r.textContent.length>30000,hs=N.filter(isH).length,out=[];let cur={t:title,n:[]},len=0;
  N.forEach(n=>{const L=n.textContent.length;if(big&&((hs>=3&&isH(n))||(hs<3&&len>24000&&n.nodeType===1&&!/^H/.test(n.tagName)))&&cur.n.length){out.push(cur);cur={t:hs>=3?n.textContent.trim().slice(0,80):title+' ('+(out.length+1)+')',n:[]};len=0}cur.n.push(n);len+=L});out.push(cur);
  if(out.length>1&&hs<3)out[0].t=title+' (1)';
  const R=out.map(c=>{const d=lbFrag('');c.n.forEach(n=>d.appendChild(n));return {t:c.t,h:lbSan(d).innerHTML}}).filter(c=>c.h.replace(/<[^>]+>/g,'').trim().length>20);return R.length?R:[{t:title,h:lbSan(root).innerHTML}]}
/* tải một tác phẩm Wikisource → {meta, chương} hoặc {versions} nếu là trang chọn bản */
async function wsBook(lang,title){const P=await wsPage(lang,title);
  if(P.subs.length>=2&&P.free<2500)return {title:P.title,toc:P.subs,lazy:true};
  if(!P.subs.length&&P.works.length&&P.free<1600)return {title:P.title,versions:P.works.slice(0,12)};
  return {title:P.title,chs:wsChapters(P.root,P.title)}}
/* ---------- nguồn 2: Standard Ebooks ---------- */
const SE='https://standardebooks.org';
async function seSearch(q){const r=await fetch(SE+'/ebooks?'+new URLSearchParams({query:q,'per-page':24}));if(!r.ok)throw new Error('Standard Ebooks HTTP '+r.status);const d=new DOMParser().parseFromString(await r.text(),'text/html');
  return [...d.querySelectorAll('li[typeof="schema:Book"]')].map(li=>{const im=li.querySelector('img');return {k:'se',path:li.getAttribute('about'),t:(li.querySelector('[property="schema:name"]')||{}).textContent?.trim()||'',a:[...li.querySelectorAll('.author a')].map(a=>a.textContent.trim()).join(', '),cover:im?SE+im.getAttribute('src'):'',lang:'en'}}).filter(x=>x.path&&x.t)}
async function seEpub(path,prog){const f=path.replace(/^\/ebooks\//,'').replace(/\//g,'_');let r=await fetch(`${SE}${path}/downloads/${f}.epub`);if(!r.ok)throw new Error('Standard Ebooks HTTP '+r.status);
  if(!/epub|zip|octet/.test(r.headers.get('content-type')||'')){const h=await r.text(),m=h.match(/url=([^"']*download-token=[^"']*)/i)||h.match(/href="([^"]*download-token=[^"]*)"/i);if(!m)throw new Error('Không lấy được đường tải');r=await fetch(SE+m[1].replace(/&amp;/g,'&'));if(!r.ok)throw new Error('Tải EPUB lỗi '+r.status)}
  return lbRead(r,prog)}
async function lbRead(r,prog){const n=+r.headers.get('content-length')||0;if(!r.body||!n||!prog)return r.arrayBuffer();const rd=r.body.getReader(),parts=[];let got=0;for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;prog(got/n)}const out=new Uint8Array(got);let o=0;parts.forEach(p=>{out.set(p,o);o+=p.length});return out.buffer}
/* ---------- EPUB: giải nén (DecompressionStream) + OPF/NAV/NCX ---------- */
async function lbUnzip(buf){const u8=new Uint8Array(buf),dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength);let e=u8.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('Tệp không phải EPUB/ZIP');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const F={},td=new TextDecoder();
  for(let i=0;i<n;i++){if(dv.getUint32(p,true)!==0x02014b50)break;const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);F[td.decode(u8.subarray(p+46,p+46+nl))]={m,cs,lo};p+=46+nl+xl+cl}
  const raw=async name=>{const f=F[name]||F[Object.keys(F).find(k=>k.toLowerCase()===String(name).toLowerCase())];if(!f)return null;const s=f.lo+30+dv.getUint16(f.lo+26,true)+dv.getUint16(f.lo+28,true),c=u8.subarray(s,s+f.cs);if(f.m===0)return c;if(f.m!==8)throw new Error('Kiểu nén không hỗ trợ');
    const ds=new Blob([c]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return new Uint8Array(await new Response(ds).arrayBuffer())};
  return {F,raw,txt:async n=>{const b=await raw(n);return b?td.decode(b):null}}}
function lbJoin(base,rel){if(!rel)return '';try{rel=decodeURIComponent(rel)}catch(e){}if(/^[a-z]+:/i.test(rel))return rel;const a=(rel.startsWith('/')?'':base).split('/').filter(Boolean),b=rel.split('/');a.length&&!base.endsWith('/')&&a.pop();b.forEach(s=>{if(s==='..')a.pop();else if(s&&s!=='.')a.push(s)});return a.join('/')}
const lbXml=s=>new DOMParser().parseFromString(s,'application/xml');
function lbX(s){let d=new DOMParser().parseFromString(s,'application/xhtml+xml');if(d.getElementsByTagName('parsererror').length)d=new DOMParser().parseFromString(s,'text/html');return d}
async function lbBlobUrl(bin,path){const ext=(path.split('.').pop()||'').toLowerCase(),mt={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',avif:'image/avif'}[ext]||'image/jpeg';if(mt==='image/svg+xml')return '';
  return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>r('');f.readAsDataURL(new Blob([bin],{type:mt}))})}
async function lbThumb(src){try{const im=new Image();im.src=src;await im.decode();const w=240,h=Math.round(w*im.naturalHeight/Math.max(1,im.naturalWidth));const c=document.createElement('canvas');c.width=w;c.height=Math.min(400,h);c.getContext('2d').drawImage(im,0,0,w,h);return c.toDataURL('image/jpeg',.82)}catch(e){return ''}}
async function lbEpub(buf,prog){const z=await lbUnzip(buf);const cx=await z.txt('META-INF/container.xml');if(!cx)throw new Error('EPUB thiếu container.xml');const opfP=(cx.match(/full-path="([^"]+)"/)||[])[1];const opf=lbXml(await z.txt(opfP)),dir=opfP.includes('/')?opfP.replace(/[^/]+$/,''):'';
  const md=n=>{const e=opf.getElementsByTagNameNS('*',n)[0];return e?e.textContent.trim():''};const man={};
  [...opf.getElementsByTagNameNS('*','item')].forEach(i=>man[i.getAttribute('id')]={h:lbJoin(dir,i.getAttribute('href')),t:i.getAttribute('media-type')||'',p:i.getAttribute('properties')||''});
  const spine=[...opf.getElementsByTagNameNS('*','itemref')].filter(r=>r.getAttribute('linear')!=='no').map(r=>man[r.getAttribute('idref')]).filter(x=>x&&/html|xml/.test(x.t));
  const lab={};const nav=Object.values(man).find(x=>/\bnav\b/.test(x.p));
  if(nav){const d=lbX(await z.txt(nav.h)),nd=nav.h.replace(/[^/]+$/,''),ns=[...d.getElementsByTagName('nav')],tn=ns.find(n=>/toc/.test(n.getAttribute('epub:type')||''))||ns[0];if(tn)[...tn.getElementsByTagName('a')].forEach(a=>{const h=lbJoin(nd,(a.getAttribute('href')||'').split('#')[0]);if(h&&!lab[h])lab[h]=a.textContent.replace(/\s+/g,' ').trim()})}
  else{const nx=Object.values(man).find(x=>/ncx/.test(x.t));if(nx){const d=lbXml(await z.txt(nx.h)),nd=nx.h.replace(/[^/]+$/,'');[...d.getElementsByTagNameNS('*','navPoint')].forEach(p=>{const t=p.getElementsByTagNameNS('*','text')[0],c=p.getElementsByTagNameNS('*','content')[0];if(t&&c){const h=lbJoin(nd,(c.getAttribute('src')||'').split('#')[0]);if(!lab[h])lab[h]=t.textContent.trim()}})}}
  let cover='';const cvi=Object.values(man).find(x=>/cover-image/.test(x.p))||man[([...opf.getElementsByTagNameNS('*','meta')].find(m=>m.getAttribute('name')==='cover')||{getAttribute:()=>''}).getAttribute('content')];
  if(cvi&&/image/.test(cvi.t)){const b=await z.raw(cvi.h);if(b){const u=await lbBlobUrl(b,cvi.h);if(u)cover=await lbThumb(u)}}
  const IM={},chs=[];
  for(let i=0;i<spine.length;i++){const it=spine[i],s=await z.txt(it.h);if(!s)continue;const d=lbX(s),body=d.body||d.getElementsByTagName('body')[0];if(!body)continue;const cd=it.h.replace(/[^/]+$/,'');
    const r=lbFrag(body.innerHTML);for(const im of r.querySelectorAll('img')){const p=lbJoin(cd,im.getAttribute('src')||'');if(!(p in IM)){const b=await z.raw(p);IM[p]=b&&b.length<1.5e6?await lbBlobUrl(b,p):''}im.setAttribute('src',IM[p]||'')}
    lbSan(r,x=>x);const h=r.innerHTML;if(!h.replace(/<[^>]+>/g,'').trim()&&!/<img/.test(h))continue;
    const hd=r.querySelector('h1,h2,h3');chs.push({t:lab[it.h]||(hd&&hd.textContent.trim().slice(0,80))||('Phần '+(chs.length+1)),h});prog&&prog(i/spine.length)}
  if(!chs.length)throw new Error('EPUB không có nội dung đọc được');
  return {title:md('title')||'Sách không tên',author:md('creator'),lang:(md('language')||'').slice(0,2),cover,chs}}
/* ---------- TXT / HTML ---------- */
function lbTxt(txt,name){const L=txt.replace(/\r\n?/g,'\n').split('\n');const blank=L.filter(l=>!l.trim()).length/Math.max(1,L.length);const per=blank<.05;
  const re=/^\s*(chương|chuong|chapter|phần|phan|hồi|hoi|quyển|quyen|tập|book|part|mục)\s+([0-9]+|[ivxlcdm]+|[a-zà-ỹ]+)\b[^\n]{0,80}$/i;const chs=[];let cur={t:'Mở đầu',p:[]},buf=[];
  const flush=()=>{if(buf.length){cur.p.push(buf.join(' '));buf=[]}};
  L.forEach(l=>{const s=l.trim();if(!s){flush();return}if(s.length<90&&re.test(s)){flush();if(cur.p.length)chs.push(cur);cur={t:s,p:[]};return}buf.push(s);if(per)flush()});flush();if(cur.p.length)chs.push(cur);
  let out=chs;if(out.length===1){const P=out[0].p,o2=[];let c=[],n=0;P.forEach(p=>{c.push(p);n+=p.length;if(n>22000){o2.push({t:'Phần '+(o2.length+1),p:c});c=[];n=0}});if(c.length)o2.push({t:'Phần '+(o2.length+1),p:c});out=o2}
  return {title:name.replace(/\.[^.]+$/,''),author:'',lang:/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(txt.slice(0,5000))?'vi':'',cover:'',chs:out.map(c=>({t:c.t,h:(c.t!=='Mở đầu'||out.length>1?`<h2>${esc(c.t)}</h2>`:'')+c.p.map(p=>`<p>${esc(p)}</p>`).join('')}))}}
function lbDecode(buf){const u=new Uint8Array(buf);try{return new TextDecoder('utf-8',{fatal:true}).decode(u)}catch(e){try{return new TextDecoder('windows-1258').decode(u)}catch(_){return new TextDecoder('latin1').decode(u)}}}
async function lbImportFile(f){const n=f.name.toLowerCase(),buf=await f.arrayBuffer();let b;
  if(n.endsWith('.epub'))b=await lbEpub(buf);else if(/\.html?$|\.xhtml$/.test(n)){const d=new DOMParser().parseFromString(lbDecode(buf),'text/html');const r=lbSan(lbFrag(d.body.innerHTML));b={title:(d.title||f.name).replace(/\.[^.]+$/,''),author:'',lang:d.documentElement.lang||'',cover:'',chs:wsChapters(r,d.title||f.name)}}
  else if(/\.(txt|md|text)$/.test(n)||f.type.startsWith('text/'))b=lbTxt(lbDecode(buf),f.name);else throw new Error('Chỉ hỗ trợ EPUB, TXT, HTML');
  return lbStore(b,{k:'file',name:f.name})}
/* lưu sách vào kho */
async function lbStore(b,src){const id=lbId(),wc=[];for(let i=0;i<b.chs.length;i++){await lbPutCh(id,i,b.chs[i].h);wc.push(lbWords(b.chs[i].h))}
  const m={id,title:b.title,author:b.author||'',lang:b.lang||'',cover:b.cover||'',src,toc:b.chs.map(c=>({t:c.t})),wc,added:Date.now(),last:0};await lbPutBook(m);await lbLoadBooks();return m}
async function lbSaveLazy(lang,title,author,toc){const m={id:lbId(),title,author,lang,cover:'',src:{k:'ws',lang,title},toc:toc.map(x=>({t:x.t,ref:x.ref})),wc:[],added:Date.now(),last:0};await lbPutBook(m);await lbLoadBooks();return m}
/* tải về từ nguồn mạng */
async function lbFetchBook(it,prog){const have=LB.books.find(b=>b.src&&((it.k==='se'&&b.src.path===it.path)||(it.k==='ws'&&b.src.lang===it.lang&&b.src.title===it.t)));if(have)return have;
  if(it.k==='se'){const b=await lbEpub(await seEpub(it.path,prog));if(!b.cover&&it.cover)b.cover=it.cover;b.lang=b.lang||'en';return lbStore(b,{k:'se',path:it.path})}
  const W=await wsBook(it.lang,it.t);if(W.versions)return {versions:W.versions,lang:it.lang,t:W.title};const au=await wsAuthor(it.lang,W.title);
  if(W.lazy)return lbSaveLazy(it.lang,W.title,au,W.toc);return lbStore({title:W.title,author:au,lang:it.lang,cover:'',chs:W.chs},{k:'ws',lang:it.lang,title:W.title})}
/* chương Wikisource tải dần khi mở; chương là trang mục lục con thì bung ra */
async function lbChapter(b,i){let h=await lbGetCh(b.id,i);if(h!=null)return h;const e=b.toc[i];if(!e||!e.ref)return '<p>(Chương trống)</p>';
  const P=await wsPage(b.src.lang,e.ref);if(P.subs.length>=2&&P.free<2500){b.toc.splice(i,1,...P.subs.map(s=>({t:s.t,ref:s.ref})));b.wc=[];await lbPutBook(b);return lbChapter(b,i)}
  h=(P.root.querySelector('h1,h2')?'':`<h2>${esc(e.t)}</h2>`)+lbSan(P.root).innerHTML;await lbPutCh(b.id,i,h);b.wc[i]=lbWords(h);await lbPutBook(b);return h}
/* ================= giao diện ================= */
const LB_VI=[['Truyện Kiều','Nguyễn Du'],['Lục Vân Tiên (bản Quốc ngữ 2082 câu)','Nguyễn Đình Chiểu'],['Chinh phụ ngâm','Đặng Trần Côn · Đoàn Thị Điểm'],['Cung oán ngâm khúc (bản phổ biến)','Nguyễn Gia Thiều'],['Tắt đèn','Ngô Tất Tố'],['Lão Hạc','Nam Cao'],['Nửa chừng xuân','Khái Hưng'],['Hoàng Lê nhất thống chí','Ngô gia văn phái'],['Truyền kỳ mạn lục','Nguyễn Dữ']];
const LB_HIS=[['Nam quốc sơn hà','Lý Thường Kiệt (tương truyền)'],['Hịch tướng sĩ','Trần Hưng Đạo'],['Bình Ngô đại cáo','Nguyễn Trãi'],['Tuyên ngôn Độc lập Việt Nam','Hồ Chí Minh'],['Đường Kách mệnh','Hồ Chí Minh'],['Di chúc của Chủ tịch Hồ Chí Minh','Hồ Chí Minh']];
const LB_EN=[['/ebooks/jane-austen/pride-and-prejudice','Pride and Prejudice','Jane Austen'],['/ebooks/arthur-conan-doyle/the-adventures-of-sherlock-holmes','The Adventures of Sherlock Holmes','Arthur Conan Doyle'],['/ebooks/lewis-carroll/alices-adventures-in-wonderland/john-tenniel',"Alice's Adventures in Wonderland",'Lewis Carroll'],['/ebooks/f-scott-fitzgerald/the-great-gatsby','The Great Gatsby','F. Scott Fitzgerald'],['/ebooks/sun-tzu/the-art-of-war/lionel-giles','The Art of War','Sun Tzu'],['/ebooks/marcus-aurelius/meditations/george-long','Meditations','Marcus Aurelius'],['/ebooks/jules-verne/around-the-world-in-eighty-days/george-makepeace-towle','Around the World in Eighty Days','Jules Verne'],['/ebooks/mary-shelley/frankenstein','Frankenstein','Mary Shelley'],['/ebooks/charlotte-bronte/jane-eyre','Jane Eyre','Charlotte Brontë'],['/ebooks/louisa-may-alcott/little-women','Little Women','Louisa May Alcott'],['/ebooks/alexandre-dumas/the-count-of-monte-cristo/chapman-and-hall','The Count of Monte Cristo','Alexandre Dumas'],['/ebooks/oscar-wilde/the-picture-of-dorian-gray','The Picture of Dorian Gray','Oscar Wilde']];
function lbCoverHtml(b,cls){if(b.cover)return `<div class="lb7-cv ${cls||''}"><img src="${esc(b.cover)}" alt=""></div>`;let h=0;for(const c of b.title||'')h=(h*31+c.charCodeAt(0))>>>0;const H=[[208,56],[350,60],[150,40],[28,70],[262,45],[190,55],[0,55]][h%7];
  return `<div class="lb7-cv gen ${cls||''}" style="--h1:${H[0]};--l1:${H[1]}%"><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small></div>`}
function lbPct(b){const p=lbP()[b.id];return p?Math.round(p.pct||0):0}
function openLib7(tab){if(LB.open)return;LB.open=true;LB.view='lib';if(tab)LB.tab=tab;let el=document.getElementById('lb7');if(!el){el=document.createElement('div');el.id='lb7';document.body.appendChild(el)}
  el.hidden=false;document.body.classList.add('lb7on');try{history.pushState({lb7:1},'')}catch(e){}lbStyle();lbLoadBooks().then(()=>lbRenderLib());lbPartner()}
function closeLib7(){if(!LB.open)return;lbSaveNow();lbAutoStop();LB.open=false;LB.book=null;const el=document.getElementById('lb7');if(el){el.hidden=true;el.innerHTML=''}document.body.classList.remove('lb7on');lbWake(false);try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
function lbRenderLib(){const el=document.getElementById('lb7');if(!el||!LB.open)return;LB.view='lib';lbWake(false);const T=[['my','📖','Của tôi'],['find','🔎','Khám phá'],['notes','📝','Ghi chú'],['stat','📊','Thống kê']];
  el.innerHTML=`<div class="lb7-lib"><div class="lb7-hd"><button class="lb7-x" data-lb="close" aria-label="Đóng thư viện">✕</button><h2>📚 Thư viện</h2><button class="lb7-ib" data-lb="import" aria-label="Mở tệp sách">📂</button><input type="file" id="lb7File" accept=".epub,.pdf,.txt,.html,.htm,.xhtml,.md,application/epub+zip,application/pdf,text/plain,text/html" hidden multiple></div>
    <div class="lb7-tabs">${T.map(([k,e,n])=>`<button class="${LB.tab===k?'on':''}" data-lbt="${k}">${e} ${n}</button>`).join('')}</div><div class="lb7-body"></div></div>`;
  el.querySelector('#lb7File').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs){toast('📥 Đang nhập '+f.name+'…');try{const b=await lbImportFile(f);toast('✅ Đã thêm “'+b.title+'”')}catch(x){toast('⚠️ '+x.message)}}LB.tab='my';lbRenderLib()};
  lbBody()}
function lbBody(){const B=$lb('.lb7-body');if(!B)return;const t=LB.tab;
  if(t==='my'){const L=[...LB.books].sort((a,b)=>(b.last||b.added)-(a.last||a.added)),cur=L.filter(b=>b.last&&lbPct(b)<100).slice(0,3),pt=LB.ptr;
    B.innerHTML=`${pt?`<div class="lb7-pt">💞 <b>${esc(nm(partner()))}</b> đang đọc <i>${esc(pt.t)}</i>${pt.a?' — '+esc(pt.a):''} · ${pt.p||0}% ${pt.src&&!LB.books.some(b=>lbSame(b.src,pt.src))?'<button class="chip" data-lb="ptget">📥 Đọc cùng</button>':''}</div>`:''}
      ${cur.length?`<div class="lb7-lbl">Đang đọc</div><div class="lb7-cur">${cur.map(b=>`<button class="lb7-ci" data-bk="${b.id}">${lbCoverHtml(b,'sm')}<div><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small><div class="lb7-bar"><i style="width:${lbPct(b)}%"></i></div><small>${lbPct(b)}% · ${esc(lbLeft(b))}</small></div></button>`).join('')}</div>`:''}
      <div class="lb7-lbl">Kho sách (${L.length})</div>${L.length?`<div class="lb7-grid">${L.map(b=>`<div class="lb7-bk"><button data-bk="${b.id}">${lbCoverHtml(b)}<div class="lb7-bar"><i style="width:${lbPct(b)}%"></i></div></button><div class="lb7-bt"><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small></div><button class="lb7-del" data-del="${b.id}" aria-label="Xoá sách">⋯</button></div>`).join('')}</div>`
      :`<div class="lb7-empty">Kho sách đang trống.<br>Vào <b>🔎 Khám phá</b> để tải sách miễn phí, hoặc bấm <b>📂</b> để mở tệp EPUB/TXT của bạn.</div>`}`;return}
  if(t==='find'){const q=LB.q||'',src=LB.qs||'all';const card=(it,i)=>`<button class="lb7-fi" data-fi="${i}">${it.cover?`<div class="lb7-cv sm"><img src="${esc(it.cover)}" alt="" loading="lazy"></div>`:lbCoverHtml({title:it.t,author:it.a},'sm')}<div><b>${esc(it.t)}</b><small>${esc(it.a||'')}</small>${it.sn?`<small class="sn">${esc(it.sn.slice(0,90))}…</small>`:''}<span class="lb7-src">${it.k==='se'?'Standard Ebooks':'Wikisource '+(it.lang==='vi'?'Việt':'Anh')}</span></div></button>`;
    const cur=[...LB_VI.map(([t,a])=>({k:'ws',lang:'vi',t,a,g:'vi'})),...LB_HIS.map(([t,a])=>({k:'ws',lang:'vi',t,a,g:'his'})),...LB_EN.map(([p,t,a])=>({k:'se',path:p,t,a,lang:'en',g:'en'}))];
    LB.fl=LB.res||cur;const G=LB.res?[['res','Kết quả tìm “'+q+'”',LB.res]]:[['vi','🇻🇳 Văn học Việt Nam kinh điển',cur.filter(x=>x.g==='vi')],['his','📜 Văn kiện lịch sử',cur.filter(x=>x.g==='his')],['en','🌍 Kinh điển thế giới (tiếng Anh)',cur.filter(x=>x.g==='en')]];
    B.innerHTML=`<form class="lb7-sf"><input id="lb7Q" placeholder="Tên sách, tác giả…" value="${esc(q)}" enterkeyhint="search"><button class="btn sm">Tìm</button></form>
      <div class="g-chips lb7-chips">${[['all','Tất cả'],['vi','Wikisource Việt'],['en','Wikisource Anh'],['se','Standard Ebooks']].map(([k,n])=>`<button class="chip ${src===k?'on':''}" data-qs="${k}">${n}</button>`).join('')}${LB.res?'<button class="chip" data-lb="clr">✕ Gợi ý</button>':''}</div>
      <div class="lb7-safe">🛡️ Chỉ tải văn bản từ nguồn uy tín, miễn phí & hợp pháp: Wikisource (Wikimedia) và Standard Ebooks. Sách được làm sạch — bỏ mọi mã chạy, chỉ giữ chữ và ảnh — nên không có virus.</div>
      ${G.map(([k,n,L])=>`<div class="lb7-lbl">${n}</div>${L.length?`<div class="lb7-fl">${L.map(it=>card(it,LB.fl.indexOf(it))).join('')}</div>`:'<div class="lb7-empty">Không tìm thấy — thử từ khoá khác hoặc nguồn khác.</div>'}`).join('')}`;
    B.querySelector('.lb7-sf').onsubmit=e=>{e.preventDefault();lbSearch(B.querySelector('#lb7Q').value.trim())};return}
  if(t==='notes'){const H=lbH(),rows=[];Object.entries(H).forEach(([id,L])=>{const b=LB.books.find(x=>x.id===id);if(b)(L||[]).forEach(h=>rows.push({b,h}))});rows.sort((a,b)=>b.h.at-a.h.at);
    B.innerHTML=rows.length?`<button class="btn ghost sm" data-lb="exportAll">📋 Chép tất cả ghi chú</button><div class="lb7-nl">${rows.slice(0,300).map(({b,h})=>`<button class="lb7-nt c${h.c}" data-go="${b.id}|${h.ch}|${h.id}"><q>${esc(h.q)}</q>${h.n?`<p>📝 ${esc(h.n)}</p>`:''}<small>${esc(b.title)} · ${esc((b.toc[h.ch]||{}).t||'')}</small></button>`).join('')}</div>`:'<div class="lb7-empty">Chưa có đánh dấu nào. Khi đọc, bôi chọn một đoạn để tô màu hoặc ghi chú.</div>';return}
  if(t==='stat'){const st=lbSt(),d=lbDay(),days=[];for(let i=13;i>=0;i--){const k=lbDay(-i);days.push([k,(st.d[k]||0)/60])}const mx=Math.max(10,...days.map(x=>x[1]));let streak=0,i=(st.d[d]||0)>=60?0:1;while((st.d[lbDay(-i)]||0)>=60&&i<3650){streak++;i++}
    const done=LB.books.filter(b=>lbPct(b)>=99).length;
    B.innerHTML=`<div class="lb7-sts"><div><b>${Math.round((st.d[d]||0)/60)}</b><small>phút hôm nay</small></div><div><b>${streak}</b><small>ngày liên tiếp</small></div><div><b>${Math.round(st.tot/3600*10)/10}</b><small>giờ tổng</small></div><div><b>${done}</b><small>sách đọc xong</small></div></div>
      <div class="lb7-lbl">14 ngày qua (phút)</div><div class="lb7-ch">${days.map(([k,v])=>`<div title="${k}: ${Math.round(v)} phút"><i style="height:${Math.round(v/mx*100)}%"></i><small>${k.slice(8)}</small></div>`).join('')}</div>
      <div class="lb7-lbl">Mục tiêu mỗi ngày</div><div class="g-chips">${[10,20,30,60].map(m=>`<button class="chip ${lbGoal()===m?'on':''}" data-goal="${m}">${m} phút</button>`).join('')}</div>
      <p class="mu sm">Tốc độ đọc ước tính: ~${Math.round(st.wpm||220)} từ/phút. Chỉ tính thời gian khi bạn đang đọc thật (có lật trang/cuộn trong 2 phút gần nhất).</p>`}}
async function lbSearch(q){LB.q=q;if(!q){LB.res=null;lbBody();return}const s=LB.qs||'all',B=$lb('.lb7-body');if(B)B.querySelector('.lb7-sf button').textContent='…';
  const jobs=[];if(s==='all'||s==='vi')jobs.push(wsSearch('vi',q));if(s==='all'||s==='en')jobs.push(wsSearch('en',q));if(s==='all'||s==='se')jobs.push(seSearch(q));
  const R=await Promise.allSettled(jobs);LB.res=R.flatMap(r=>r.status==='fulfilled'?r.value:[]).filter(x=>!/^(Tác gia|Author|Chủ đề|Portal):/.test(x.t));if(!LB.res.length&&R.some(r=>r.status==='rejected'))toast('⚠️ Không kết nối được nguồn sách — kiểm tra mạng');lbBody()}
const lbSame=(a,b)=>a&&b&&a.k===b.k&&(a.k==='se'?a.path===b.path:a.lang===b.lang&&a.title===b.title);
async function lbGet(it){if(LB.busy)return;LB.busy=true;const tt=toast('📥 Đang tải “'+it.t+'”…');try{const r=await lbFetchBook(it,p=>{const e=document.querySelector('.toast');if(e)e.textContent='📥 Đang tải “'+it.t+'” '+Math.round(p*100)+'%'});LB.busy=false;
    if(r.versions){lbVersions(r);return}toast('✅ Đã thêm vào kho: '+r.title);lbOpenBook(r.id)}catch(e){LB.busy=false;console.warn(e);toast('⚠️ Tải lỗi: '+e.message)}}
function lbVersions(r){const B=$lb('.lb7-body');if(!B)return;LB.fl=r.versions.map(v=>({k:'ws',lang:r.lang,t:v.ref,a:v.t!==v.ref?v.t:''}));
  B.innerHTML=`<div class="lb7-lbl">“${esc(r.t)}” có nhiều bản — chọn một bản để đọc</div><div class="lb7-fl">${LB.fl.map((it,i)=>`<button class="lb7-fi" data-fi="${i}">${lbCoverHtml({title:it.t},'sm')}<div><b>${esc(it.t)}</b><small>${esc(it.a)}</small><span class="lb7-src">Wikisource</span></div></button>`).join('')}</div><button class="btn ghost sm" data-lb="clr">← Quay lại</button>`}
function lbLeft(b){const p=lbP()[b.id];if(!p||!b.wc||!b.wc.length)return '';const tot=b.wc.reduce((a,x)=>a+(x||0),0);let done=0;for(let i=0;i<p.ch;i++)done+=b.wc[i]||0;done+=(b.wc[p.ch]||0)*(p.f||0);const m=Math.round((tot-done)/(lbSt().wpm||220));return m>0?(m>=60?'còn ~'+Math.floor(m/60)+' giờ '+(m%60)+' phút':'còn ~'+m+' phút'):''}
/* ---------- thống kê ---------- */
const lbDay=(o=0)=>{const d=new Date(Date.now()+o*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function lbSt(){return {d:{},tot:0,wpm:220,...(ls.get('lb7st',{})||{})}}
const lbGoal=()=>ls.get('lb7goal',20);
setInterval(()=>{if(!LB.open||LB.view!=='read'||document.hidden||Date.now()-LB.act>120000)return;const s=lbSt(),k=lbDay();const before=s.d[k]||0;s.d[k]=before+5;s.tot+=5;const ks=Object.keys(s.d).sort();while(ks.length>400)delete s.d[ks.shift()];ls.set('lb7st',s);
  const g=lbGoal()*60;if(before<g&&s.d[k]>=g){toast('🎉 Đạt mục tiêu đọc '+lbGoal()+' phút hôm nay!');try{sfx('fanfare')}catch(e){}}},5000);
function lbWpm(words,sec){if(sec<20||sec>1800||words<30)return;const w=words/(sec/60);if(w<60||w>900)return;const s=lbSt();s.wpm=Math.round((s.wpm||220)*.85+w*.15);ls.set('lb7st',s)}
/* ---------- chia sẻ đang đọc với người ấy ---------- */
function lbPartner(){try{const o=(S.state&&S.state.lib7)||{};LB.ptr=o[partner()]||null;if(LB.ptr&&Date.now()-(LB.ptr.at||0)>7*864e5)LB.ptr=null}catch(e){LB.ptr=null}}
function lbShare(force){const b=LB.book;if(!b||!S.state||!S.me)return;const n=Date.now();if(!force&&n-LB.pt<60000)return;LB.pt=n;const p=lbP()[b.id]||{};
  try{setState({lib7:{[S.me]:{t:b.title,a:b.author||'',p:Math.round(p.pct||0),ch:LB.ch,f:+lbFrac().toFixed(4),src:b.src&&b.src.k!=='file'?b.src:null,at:n}}},{silent:true})}catch(e){}}
/* ================= máy đọc ================= */
function lbStyle(){const s=lbS(),th=LB_TH[s.theme]||LB_TH.paper,el=document.getElementById('lb7');if(!el)return;lbFont(s.font);const st=el.style;
  st.setProperty('--lbg',th[1]);st.setProperty('--lfg',th[2]);st.setProperty('--lmu',th[3]);st.setProperty('--lff',(LB_F[s.font]||LB_F.sys)[1]);st.setProperty('--lfs',s.size+'px');st.setProperty('--llh',s.lh);
  st.setProperty('--lps',s.ps+'em');st.setProperty('--lin',s.ind+'em');st.setProperty('--lls',s.ls+'em');st.setProperty('--lwt',s.wt);st.setProperty('--lmw',s.mw+'px');st.setProperty('--ldim',s.dim);st.setProperty('--lwarm',s.warm);
  el.classList.toggle('lb-just',!!s.just);el.classList.toggle('lb-hyph',!!s.hyph);el.classList.toggle('lb-dark',['night','oled'].includes(s.theme));el.dataset.flow=s.flow;el.classList.toggle('lb-nost',!s.stat)}
async function lbOpenBook(id,ch,f){const b=LB.books.find(x=>x.id===id)||(await lbLoadBooks()).find(x=>x.id===id);if(!b)return;LB.book=b;b.last=Date.now();lbPutBook(b);const p=lbP()[id]||{};
  const el=document.getElementById('lb7');LB.view='read';LB.chrome=true;el.innerHTML=`<div class="lb7-rd show">
    <div class="lb7-vp"><article class="lb7-tx"></article></div>
    <div class="lb7-st"><span class="l"></span><span class="r"></span></div>
    <div class="lb7-top"><button data-lr="back" aria-label="Về thư viện">←</button><div class="t"><b>${esc(b.title)}</b><small class="cht"></small></div><button data-lr="find" aria-label="Tìm trong sách">🔍</button><button data-lr="bm" aria-label="Dấu trang">🔖</button><button data-lr="toc" aria-label="Mục lục">☰</button><button data-lr="aa" aria-label="Chỉnh trang">Aa</button><button data-lr="more" aria-label="Thêm">⋯</button></div>
    <div class="lb7-bot"><button data-lr="pch" aria-label="Chương trước">⏮</button><input type="range" min="0" max="1000" step="1" class="lb7-sl" aria-label="Vị trí trong sách"><button data-lr="nch" aria-label="Chương sau">⏭</button><div class="lb7-pi"></div></div>
    <div class="lb7-dim"></div><div class="lb7-warm"></div><div class="lb7-pn" hidden></div><div class="lb7-sb" hidden></div></div>`;
  lbStyle();lbWake(true);lbBind();await lbOpenCh(ch!=null?ch:(p.ch||0),f!=null?f:(p.f||0));lbShare(true);setTimeout(()=>{if(LB.view==='read')lbChrome(false)},2200)}
async function lbOpenCh(i,f){const b=LB.book;if(!b)return;i=Math.max(0,Math.min(b.toc.length-1,i));const art=$lb('.lb7-tx');if(!art)return;
  if(LB.chT0&&LB.ch!=null){const w=(b.wc&&b.wc[LB.ch])||0;lbWpm(w*Math.max(0,lbFrac()-(LB.chF0||0)),(Date.now()-LB.chT0)/1000)}
  art.innerHTML='<p class="lb7-ld">Đang mở…</p>';let h;try{h=await lbChapter(b,i)}catch(e){h=`<p class="lb7-ld">⚠️ Không tải được chương này (${esc(e.message)}). Kiểm tra mạng rồi thử lại.</p>`}
  if(LB.book!==b)return;LB.ch=i;art.lang=b.lang||'vi';art.innerHTML=h+'<div class="lb7-end"><span class="lb7-snt"></span>'+(i<b.toc.length-1?`<button class="btn sm" data-lr="nch">Chương tiếp: ${esc(b.toc[i+1].t)} ▶</button>`:'<p class="lb7-fin">— Hết —</p>')+'</div>';
  const cht=$lb('.cht');if(cht)cht.textContent=b.toc[i].t||'';lbMarks();
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));lbLayout(f===1?1:(f||0),f===1);LB.chT0=Date.now();LB.chF0=lbFrac();lbSaveNow()}
function lbFrac(){const s=lbS(),vp=$lb('.lb7-vp');if(!vp)return 0;if(s.flow==='page')return LB.pgs>1?LB.pg/LB.pgs:0;const m=vp.scrollHeight-vp.clientHeight;return m>0?vp.scrollTop/m:0}
function lbLayout(f,toEnd){const s=lbS(),vp=$lb('.lb7-vp'),art=$lb('.lb7-tx');if(!vp||!art)return;if(f==null)f=lbFrac();
  if(s.flow==='page'){const W=vp.clientWidth,H=vp.clientHeight,P=Math.round(Math.max(14,W*s.mg/100)),two=s.two&&W>=820,cw=two?(W-4*P)/2:W-2*P;
    art.style.cssText=`height:${H}px;width:${W}px;padding:0 ${P}px;column-width:${Math.floor(cw)}px;column-gap:${2*P}px;column-fill:auto;transition:none`;LB.W=W;vp.scrollTop=0;
    const e=art.querySelector('.lb7-snt');art.style.transform='none';const a=art.getBoundingClientRect(),r=e?e.getBoundingClientRect():a;LB.pgs=Math.max(1,Math.floor((r.left-a.left+2)/W)+1);
    LB.pg=toEnd?LB.pgs-1:Math.min(LB.pgs-1,Math.floor(f*LB.pgs+1e-6));lbGo(LB.pg,false)}
  else{art.style.cssText='';art.style.transform='';requestAnimationFrame(()=>{const m=vp.scrollHeight-vp.clientHeight;vp.scrollTop=toEnd?m:f*m;lbStat()})}}
function lbGo(p,anim){const s=lbS(),art=$lb('.lb7-tx');if(!art)return;LB.pg=Math.max(0,Math.min(LB.pgs-1,p));
  art.style.transition=anim&&s.anim==='slide'?'transform .3s cubic-bezier(.2,.75,.25,1)':'none';art.style.transform=`translateX(${-LB.pg*LB.W}px)`;
  if(anim&&s.anim==='fade'){art.animate([{opacity:.15},{opacity:1}],{duration:260,easing:'ease-out'})}lbStat();lbSave()}
function lbNext(){const s=lbS(),b=LB.book;if(!b)return;LB.act=Date.now();if(s.flow==='page'){if(LB.pg<LB.pgs-1)return lbGo(LB.pg+1,true);if(LB.ch<b.toc.length-1)return lbOpenCh(LB.ch+1,0);return toast('📕 Đã hết sách')}
  const vp=$lb('.lb7-vp');if(vp.scrollTop+vp.clientHeight>=vp.scrollHeight-4){if(LB.ch<b.toc.length-1)lbOpenCh(LB.ch+1,0)}else vp.scrollBy({top:vp.clientHeight*.88,behavior:s.anim==='none'?'auto':'smooth'})}
function lbPrev(){const s=lbS(),b=LB.book;if(!b)return;LB.act=Date.now();if(s.flow==='page'){if(LB.pg>0)return lbGo(LB.pg-1,true);if(LB.ch>0)return lbOpenCh(LB.ch-1,1);return}
  const vp=$lb('.lb7-vp');if(vp.scrollTop<=2){if(LB.ch>0)lbOpenCh(LB.ch-1,1)}else vp.scrollBy({top:-vp.clientHeight*.88,behavior:s.anim==='none'?'auto':'smooth'})}
function lbPos(){const b=LB.book;if(!b)return 0;const wc=b.wc||[],n=b.toc.length;if(wc.filter(x=>x).length>=n*.8){const tot=wc.reduce((a,x)=>a+(x||0),0)||1;let d=0;for(let i=0;i<LB.ch;i++)d+=wc[i]||0;return (d+(wc[LB.ch]||0)*lbFrac())/tot}return (LB.ch+lbFrac())/n}
function lbStat(){const b=LB.book;if(!b)return;const s=lbS(),f=lbFrac(),pct=Math.round(lbPos()*1000)/10;const l=$lb('.lb7-st .l'),r=$lb('.lb7-st .r'),sl=$lb('.lb7-sl'),pi=$lb('.lb7-pi');
  const wl=((b.wc&&b.wc[LB.ch])||0)*(1-f),ml=Math.ceil(wl/(lbSt().wpm||220));
  if(l)l.textContent=s.flow==='page'?`Trang ${LB.pg+1}/${LB.pgs} · ${ml>0?'còn '+ml+' phút chương':'cuối chương'}`:(ml>0?'còn ~'+ml+' phút chương':'');
  if(r){const d=new Date();r.textContent=`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}${LB.bat!=null?' · 🔋'+LB.bat+'%':''} · ${pct}%`}
  if(sl&&!sl._drag)sl.value=Math.round(pct*10);if(pi)pi.textContent=`Chương ${LB.ch+1}/${b.toc.length} · ${pct}%`;const bm=$lb('[data-lr=bm]');if(bm)bm.classList.toggle('on',!!lbBmHere())}
function lbSave(){clearTimeout(LB.svT);LB.svT=setTimeout(lbSaveNow,400)}
function lbSaveNow(){const b=LB.book;if(!b||LB.view!=='read')return;const o=lbP();o[b.id]={ch:LB.ch,f:lbFrac(),pct:lbPos()*100,t:Date.now()};ls.set('lb7p',o);lbShare()}
function lbChrome(v){const rd=$lb('.lb7-rd');if(!rd)return;LB.chrome=v==null?!LB.chrome:v;rd.classList.toggle('show',LB.chrome);if(!LB.chrome){lbPanel(null)}}
/* ---------- thao tác: chạm, vuốt, phím, thanh trượt ---------- */
function lbBind(){const rd=$lb('.lb7-rd'),vp=$lb('.lb7-vp'),art=$lb('.lb7-tx');let d=null;
  rd.addEventListener('click',e=>{const x=e.target.closest('[data-lr]');if(x){e.stopPropagation();lbAct(x.dataset.lr,x)}});
  vp.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId,mv:false}},{passive:true});
  vp.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id||lbS().flow!=='page')return;const dx=e.clientX-d.x;if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(e.clientY-d.y)*1.4&&!String(getSelection())){d.mv=true;art.style.transition='none';art.style.transform=`translateX(${-LB.pg*LB.W+dx*.9}px)`}},{passive:true});
  const up=e=>{if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x,dy=e.clientY-d.y,dt=Date.now()-d.t,mv=d.mv;d=null;LB.act=Date.now();
    if(String(getSelection()).trim())return;if(e.target.closest('mark.lb7-hl')&&!mv)return lbHlTap(e.target.closest('mark.lb7-hl'));if(e.target.closest('button,a,input'))return;
    if(lbS().flow==='page'&&(mv||Math.abs(dx)>40)&&Math.abs(dx)>Math.abs(dy)){if(dx<0&&(LB.pg<LB.pgs-1||LB.ch<LB.book.toc.length-1))lbNext();else if(dx>0&&(LB.pg>0||LB.ch>0))lbPrev();else lbGo(LB.pg,true);return}
    if(mv){lbGo(LB.pg,true);return}if(Math.abs(dx)>10||Math.abs(dy)>10||dt>600)return;const w=vp.clientWidth,x=e.clientX-vp.getBoundingClientRect().left;
    if(LB.chrome&&x>w*.25&&x<w*.75)return lbChrome(false);if(x<w*.28)lbPrev();else if(x>w*.72)lbNext();else lbChrome()};
  vp.addEventListener('pointerup',up);vp.addEventListener('pointercancel',()=>{if(d&&d.mv)lbGo(LB.pg,true);d=null});
  vp.addEventListener('scroll',()=>{if(lbS().flow!=='page'){LB.act=Date.now();lbStat();lbSave()}},{passive:true});
  vp.addEventListener('wheel',e=>{if(lbS().flow==='page'&&Math.abs(e.deltaY)>20){e.preventDefault();clearTimeout(LB.whT);if(LB.wh)return;LB.wh=1;(e.deltaY>0?lbNext:lbPrev)();LB.whT=setTimeout(()=>LB.wh=0,350)}},{passive:false});
  const sl=$lb('.lb7-sl');sl.addEventListener('input',()=>{sl._drag=1;const b=LB.book,v=sl.value/1000,i=Math.min(b.toc.length-1,Math.floor(v*b.toc.length));$lb('.lb7-pi').textContent=`→ ${b.toc[i].t} · ${(v*100).toFixed(1)}%`});
  sl.addEventListener('change',()=>{sl._drag=0;const b=LB.book,v=sl.value/1000*b.toc.length,i=Math.min(b.toc.length-1,Math.floor(v));lbOpenCh(i,v-i)});
  if(navigator.getBattery)navigator.getBattery().then(bt=>{const u=()=>{LB.bat=Math.round(bt.level*100);lbStat()};u();bt.addEventListener('levelchange',u)}).catch(()=>{})}
addEventListener('keydown',e=>{if(!LB.open)return;const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA')return;e.stopPropagation();
  if(LB.view==='read'){const k=e.key;if(['ArrowRight','PageDown',' ','ArrowDown'].includes(k)&&!(k==='ArrowDown'&&lbS().flow!=='page')){e.preventDefault();lbNext()}else if(['ArrowLeft','PageUp','ArrowUp'].includes(k)&&!(k==='ArrowUp'&&lbS().flow!=='page')){e.preventDefault();lbPrev()}else if(k==='Escape'){lbPanel(null);lbChrome()}}
  else if(e.key==='Escape')closeLib7()},true);
addEventListener('keyup',e=>{if(LB.open)e.stopPropagation()},true);
addEventListener('resize',()=>{if(LB.open&&LB.view==='read'){clearTimeout(LB.rzT);LB.rzT=setTimeout(()=>lbLayout(),200)}});
addEventListener('popstate',()=>{if(!LB.open)return;if(LB.view==='read'){lbSaveNow();lbAutoStop();LB.book=null;lbRenderLib();try{history.pushState({lb7:1},'')}catch(e){}}else closeLib7()});
document.addEventListener('visibilitychange',()=>{if(!LB.open)return;if(document.hidden)lbSaveNow();else if(LB.view==='read')lbWake(true)});
async function lbWake(on){try{if(on&&lbS().wake&&'wakeLock' in navigator&&!document.hidden){if(!LB.wake)LB.wake=await navigator.wakeLock.request('screen')}else if(!on&&LB.wake){await LB.wake.release();LB.wake=null}}catch(e){LB.wake=null}}
/* ---------- nút trên thanh ---------- */
function lbAct(k,x){const b=LB.book;
  if(k==='back'){lbSaveNow();lbAutoStop();LB.book=null;lbRenderLib();return}
  if(k==='nch'&&b)return lbOpenCh(LB.ch+1,0);if(k==='pch'&&b)return lbOpenCh(LB.ch-1,0);
  if(k==='bm')return lbBmToggle();if(k==='toc')return lbPanel('toc');if(k==='aa')return lbPanel('aa');if(k==='find')return lbPanel('find');if(k==='more')return lbPanel('more')}
/* ---------- bảng trượt ---------- */
function lbPanel(k){const pn=$lb('.lb7-pn');if(!pn)return;if(!k||LB.pn===k){pn.hidden=true;LB.pn=null;return}LB.pn=k;pn.hidden=false;pn.dataset.k=k;lbChrome(true);
  if(k==='toc')return lbTocP(LB.tocT||'toc');if(k==='aa')return lbAaP();if(k==='find')return lbFindP();if(k==='more')return lbMoreP()}
function lbTocP(t){LB.tocT=t;const pn=$lb('.lb7-pn'),b=LB.book,id=b.id;const tabs=`<div class="lb7-pt2">${[['toc','☰ Mục lục'],['bm','🔖 Dấu trang'],['hl','🖍️ Ghi chú']].map(([k,n])=>`<button class="${t===k?'on':''}" data-tt="${k}">${n}</button>`).join('')}<button class="x" data-tt="x">✕</button></div>`;
  let body='';if(t==='toc')body=b.toc.map((c,i)=>`<button class="lb7-ti ${i===LB.ch?'on':''}" data-ch="${i}"><span>${esc(c.t)}</span>${b.wc&&b.wc[i]?`<small>${Math.max(1,Math.round(b.wc[i]/(lbSt().wpm||220)))}′</small>`:''}</button>`).join('');
  if(t==='bm'){const L=(lbB()[id]||[]).slice().sort((a,c)=>a.ch-c.ch||a.f-c.f);body=L.length?L.map(m=>`<button class="lb7-ti" data-bmg="${m.ch}|${m.f}"><span>🔖 ${esc(m.s||'')}</span><small>${esc((b.toc[m.ch]||{}).t||'')}</small></button>`).join(''):'<div class="lb7-empty">Chưa có dấu trang — bấm 🔖 trên thanh để đánh dấu trang đang đọc.</div>'}
  if(t==='hl'){const L=(lbH()[id]||[]).slice().sort((a,c)=>a.ch-c.ch||a.at-c.at);body=L.length?`<button class="btn ghost sm" data-lb2="exp">📋 Chép ghi chú sách này</button>`+L.map(h=>`<button class="lb7-nt c${h.c}" data-hlg="${h.ch}|${h.id}"><q>${esc(h.q)}</q>${h.n?`<p>📝 ${esc(h.n)}</p>`:''}<small>${esc((b.toc[h.ch]||{}).t||'')}</small></button>`).join(''):'<div class="lb7-empty">Bôi chọn chữ khi đọc để tô màu, ghi chú.</div>'}
  pn.innerHTML=tabs+`<div class="lb7-pb">${body}</div>`;const on=pn.querySelector('.lb7-ti.on');if(on)on.scrollIntoView({block:'center'});
  pn.onclick=e=>{const x=e.target.closest('[data-tt],[data-ch],[data-bmg],[data-hlg],[data-lb2]');if(!x)return;e.stopPropagation();const d=x.dataset;
    if(d.tt)return d.tt==='x'?lbPanel(null):lbTocP(d.tt);if(d.ch!=null){lbPanel(null);lbOpenCh(+d.ch,0);return}if(d.bmg){const [c,f]=d.bmg.split('|');lbPanel(null);lbOpenCh(+c,+f);return}
    if(d.hlg){const [c,h]=d.hlg.split('|');lbPanel(null);lbGoHl(+c,h);return}if(d.lb2==='exp')lbExport(b.id)}}
function lbAaP(){const s=lbS(),pn=$lb('.lb7-pn');const rg=(k,n,a,z,st,fmt)=>`<label class="lb7-rg"><span>${n}</span><input type="range" min="${a}" max="${z}" step="${st}" value="${s[k]}" data-s="${k}"><b>${fmt?fmt(s[k]):s[k]}</b></label>`;
  const tg=(k,n)=>`<button class="chip ${s[k]?'on':''}" data-tg="${k}">${n}</button>`;
  pn.innerHTML=`<div class="lb7-pt2"><b>Aa · Trình bày trang</b><button class="x" data-tt="x">✕</button></div><div class="lb7-pb lb7-aa">
    <div class="lb7-ths">${Object.entries(LB_TH).map(([k,t])=>`<button class="${s.theme===k?'on':''}" data-th="${k}" style="background:${t[1]};color:${t[2]}">Aa<small>${t[0]}</small></button>`).join('')}</div>
    <div class="lb7-fts">${Object.entries(LB_F).map(([k,f])=>`<button class="${s.font===k?'on':''}" data-ft="${k}" style="font-family:${f[1].replace(/"/g,"'")}">${f[0]}</button>`).join('')}</div>
    <div class="lb7-sz"><button data-sz="-1">A−</button><b>${s.size}px</b><button data-sz="1">A+</button></div>
    ${rg('lh','Giãn dòng',1.2,2.4,.05,v=>(+v).toFixed(2))}${rg('mg','Lề trang',2,18,1,v=>v+'%')}${rg('ps','Cách đoạn',0,1.6,.1,v=>(+v).toFixed(1))}${rg('ind','Thụt đầu dòng',0,3,.1,v=>(+v).toFixed(1))}
    ${rg('ls','Giãn chữ',-.02,.12,.01,v=>(+v).toFixed(2))}${rg('wt','Độ đậm chữ',300,600,50)}${rg('mw','Độ rộng dòng (chế độ cuộn)',420,1100,20,v=>v+'px')}
    <div class="lb7-lbl">Bố cục</div><div class="g-chips"><button class="chip ${s.flow==='page'?'on':''}" data-fl="page">📖 Lật trang</button><button class="chip ${s.flow==='scroll'?'on':''}" data-fl="scroll">📜 Cuộn dọc</button>${tg('two','Hai trang khi màn rộng')}${tg('just','Căn đều hai bên')}${tg('hyph','Ngắt từ')}</div>
    <div class="lb7-lbl">Hiệu ứng lật</div><div class="g-chips">${[['slide','Trượt'],['curl','Lật cong như giấy'],['fade','Mờ dần'],['none','Không']].map(([k,n])=>`<button class="chip ${s.anim===k?'on':''}" data-an="${k}">${n}</button>`).join('')}</div>
    <div class="lb7-lbl">Ánh sáng</div>${rg('dim','Giảm sáng',0,.7,.05,v=>Math.round(v*100)+'%')}${rg('warm','Ánh sáng ấm (đọc đêm)',0,.5,.05,v=>Math.round(v*200)+'%')}
    <div class="g-chips">${tg('stat','Thanh trạng thái')}${tg('wake','Giữ màn hình sáng')}</div>
    <div class="lb7-lbl">Bộ có sẵn</div><div class="g-chips">${[['Mặc định',{}],['Dễ đọc',{font:'bvp',size:21,lh:1.8,ps:.8,ind:0,ls:.02,just:0,mg:7}],['Cổ điển',{font:'lit',size:19,lh:1.6,ps:0,ind:1.6,just:1,theme:'sepia'}],['Gọn & nhiều chữ',{font:'noto',size:16,lh:1.45,ps:.3,ind:1.2,mg:4}],['Đọc đêm',{theme:'oled',dim:.15,warm:.2}]].map(([n,o],i)=>`<button class="chip" data-pre="${i}">${n}</button>`).join('')}</div></div>`;
  LB.pre=[{...LB_DEF},{font:'bvp',size:21,lh:1.8,ps:.8,ind:0,ls:.02,just:0,mg:7},{font:'lit',size:19,lh:1.6,ps:0,ind:1.6,just:1,theme:'sepia'},{font:'noto',size:16,lh:1.45,ps:.3,ind:1.2,mg:4},{theme:'oled',dim:.15,warm:.2}];
  const ap=(o,re)=>{lbSet(o);lbStyle();if(re!==false)lbLayout();lbAaP()};
  pn.oninput=e=>{const r=e.target.closest('[data-s]');if(!r)return;const k=r.dataset.s,v=+r.value;lbSet({[k]:v});lbStyle();r.nextElementSibling.textContent=k==='lh'?v.toFixed(2):k==='mg'?v+'%':k==='mw'?v+'px':['dim'].includes(k)?Math.round(v*100)+'%':k==='warm'?Math.round(v*200)+'%':['ps','ind'].includes(k)?v.toFixed(1):k==='ls'?v.toFixed(2):v;clearTimeout(LB.lyT);if(!['dim','warm'].includes(k))LB.lyT=setTimeout(()=>lbLayout(),120)};
  pn.onclick=e=>{const x=e.target.closest('[data-tt],[data-th],[data-ft],[data-sz],[data-fl],[data-tg],[data-an],[data-pre]');if(!x)return;e.stopPropagation();const d=x.dataset;
    if(d.tt)return lbPanel(null);if(d.th)return ap({theme:d.th},false);if(d.ft){lbFont(d.ft);ap({font:d.ft});setTimeout(()=>lbLayout(),900);return}if(d.sz)return ap({size:Math.max(12,Math.min(40,s.size+ +d.sz))});
    if(d.fl)return ap({flow:d.fl});if(d.an)return ap({anim:d.an},false);if(d.tg){const v=!s[d.tg];if(d.tg==='wake')lbWake(v);return ap({[d.tg]:v?1:0},['two','just','hyph','stat'].includes(d.tg))}if(d.pre){const o=LB.pre[+d.pre];if(o.font)lbFont(o.font);ap(o);setTimeout(()=>lbLayout(),900)}}}
function lbFindP(){const pn=$lb('.lb7-pn');pn.innerHTML=`<div class="lb7-pt2"><b>🔍 Tìm trong sách</b><button class="x" data-tt="x">✕</button></div><form class="lb7-sf"><input id="lb7F" placeholder="Từ hoặc cụm từ…" value="${esc(LB.fq||'')}" enterkeyhint="search"><button class="btn sm">Tìm</button></form><div class="lb7-pb lb7-fr"></div>`;
  pn.onclick=e=>{const x=e.target.closest('[data-tt],[data-fr]');if(!x)return;e.stopPropagation();if(x.dataset.tt)return lbPanel(null);const [c,n]=x.dataset.fr.split('|');lbPanel(null);lbGoFind(+c,+n)};
  pn.querySelector('form').onsubmit=async e=>{e.preventDefault();const q=pn.querySelector('#lb7F').value.trim();LB.fq=q;if(q.length<2)return;const R=pn.querySelector('.lb7-fr'),b=LB.book;R.innerHTML='<div class="lb7-empty">Đang tìm…</div>';const out=[],ql=q.toLowerCase();let miss=0;
    for(let i=0;i<b.toc.length&&out.length<200;i++){let h=await lbGetCh(b.id,i);if(h==null){miss++;continue}const t=h.replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),tl=t.toLowerCase();let p=0,n=0;while((p=tl.indexOf(ql,p))>=0&&out.length<200){out.push({i,n,s:t.slice(Math.max(0,p-40),p),m:t.slice(p,p+q.length),e:t.slice(p+q.length,p+q.length+50)});p+=q.length;n++}}
    R.innerHTML=(out.length?`<div class="mu sm">${out.length>=200?'200+':out.length} kết quả</div>`+out.map(o=>`<button class="lb7-ti" data-fr="${o.i}|${o.n}"><span>…${esc(o.s)}<mark>${esc(o.m)}</mark>${esc(o.e)}…</span><small>${esc(b.toc[o.i].t)}</small></button>`).join(''):'<div class="lb7-empty">Không thấy “'+esc(q)+'”.</div>')+(miss?`<div class="mu sm">${miss} chương chưa tải (sách Wikisource tải dần khi đọc) nên chưa tìm được.</div>`:'')}}
function lbMoreP(){const pn=$lb('.lb7-pn'),s=lbS(),b=LB.book,tts=!!LB.tts,au=!!LB.auto;const vs=(typeof speechSynthesis!=='undefined'?speechSynthesis.getVoices():[]).filter(v=>v.lang&&v.lang.toLowerCase().startsWith((b.lang||'vi').slice(0,2)));
  pn.innerHTML=`<div class="lb7-pt2"><b>⋯ Tiện ích</b><button class="x" data-tt="x">✕</button></div><div class="lb7-pb lb7-aa">
    <div class="lb7-lbl">🔊 Đọc to</div><div class="g-chips"><button class="chip ${tts?'on':''}" data-m="tts">${tts?'⏹ Dừng đọc':'▶️ Đọc từ trang này'}</button>${[.8,1,1.2,1.5,1.8].map(r=>`<button class="chip ${s.rate===r?'on':''}" data-rate="${r}">${r}×</button>`).join('')}</div>
    ${vs.length?`<select class="lb7-vs" data-m="voice"><option value="">Giọng mặc định</option>${vs.map(v=>`<option ${s.voice===v.name?'selected':''}>${esc(v.name)}</option>`).join('')}</select>`:'<div class="mu sm">Máy chưa có giọng đọc cho ngôn ngữ này — app dùng giọng mặc định.</div>'}
    <div class="g-chips">${[0,15,30,60].map(m=>`<button class="chip ${(LB.slp||0)===m?'on':''}" data-slp="${m}">${m?'⏲️ Tắt sau '+m+'′':'Không hẹn giờ'}</button>`).join('')}</div>
    <div class="lb7-lbl">⏩ Tự lật trang / tự cuộn</div><div class="g-chips"><button class="chip ${au?'on':''}" data-m="auto">${au?'⏸ Dừng':'▶️ Bắt đầu'}</button>${[10,20,30,45,60].map(v=>`<button class="chip ${s.autoS===v?'on':''}" data-aus="${v}">${v}s/trang</button>`).join('')}</div>
    <div class="lb7-lbl">Khác</div><div class="g-chips"><button class="chip" data-m="fs">⛶ Toàn màn hình</button><button class="chip" data-m="share">💞 Gửi người ấy đang đọc</button><button class="chip" data-m="exp">📋 Chép ghi chú</button><button class="chip" data-m="info">ℹ️ Thông tin sách</button></div>
    <div class="lb7-info" hidden><b>${esc(b.title)}</b><br>${esc(b.author||'Không rõ tác giả')}<br>Nguồn: ${b.src.k==='se'?'Standard Ebooks':b.src.k==='ws'?'Wikisource '+(b.src.lang==='vi'?'tiếng Việt':'tiếng Anh'):'Tệp '+esc(b.src.name||'')}<br>${b.toc.length} chương · ${(b.wc||[]).reduce((a,x)=>a+(x||0),0).toLocaleString('vi-VN')} từ</div></div>`;
  pn.onchange=e=>{if(e.target.dataset.m==='voice'){lbSet({voice:e.target.value});if(LB.tts){lbTTSStop();lbTTS()}}};
  pn.onclick=e=>{const x=e.target.closest('[data-tt],[data-m],[data-rate],[data-slp],[data-aus]');if(!x||x.tagName==='SELECT')return;e.stopPropagation();const d=x.dataset;if(d.tt)return lbPanel(null);
    if(d.rate){lbSet({rate:+d.rate});if(LB.tts){lbTTSStop();lbTTS()}return lbMoreP()}if(d.slp!=null){LB.slp=+d.slp;clearTimeout(LB.slpT);if(LB.slp)LB.slpT=setTimeout(()=>{lbTTSStop();lbAutoStop();toast('⏲️ Đã tắt đọc theo hẹn giờ')},LB.slp*60000);return lbMoreP()}
    if(d.aus){lbSet({autoS:+d.aus});if(LB.auto){lbAutoStop();lbAuto()}return lbMoreP()}
    if(d.m==='tts'){LB.tts?lbTTSStop():lbTTS();return lbMoreP()}if(d.m==='auto'){LB.auto?lbAutoStop():lbAuto();lbPanel(null);return}
    if(d.m==='fs'){try{document.fullscreenElement?document.exitFullscreen():document.getElementById('lb7').requestFullscreen()}catch(_){}setTimeout(()=>lbLayout(),400);return}
    if(d.m==='share'){lbShare(true);toast('💞 Đã cho người ấy biết bạn đang đọc “'+b.title+'”');return}if(d.m==='exp')return lbExport(b.id);if(d.m==='info'){const i=pn.querySelector('.lb7-info');i.hidden=!i.hidden}}}
/* ---------- dấu trang ---------- */
function lbBmHere(){const b=LB.book;if(!b)return null;const f=lbFrac(),s=lbS(),tol=s.flow==='page'?.5/Math.max(1,LB.pgs):.03;return (lbB()[b.id]||[]).find(m=>m.ch===LB.ch&&Math.abs(m.f-f)<=tol)}
function lbBmToggle(){const b=LB.book,o=lbB(),L=o[b.id]=o[b.id]||[],h=lbBmHere();if(h){L.splice(L.indexOf(h),1);toast('Đã bỏ dấu trang')}else{L.push({ch:LB.ch,f:lbFrac(),s:lbPageText().slice(0,70),at:Date.now()});toast('🔖 Đã đánh dấu trang');try{haptic(10)}catch(e){}}ls.set('lb7b',o);lbStat()}
function lbPageText(){const vp=$lb('.lb7-vp'),art=$lb('.lb7-tx');if(!vp||!art)return '';const r=vp.getBoundingClientRect();const els=[...art.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,div')];for(const e of els){const q=e.getBoundingClientRect();if(q.width&&q.right>r.left+4&&q.left<r.right-4&&q.bottom>r.top+4&&q.top<r.bottom&&e.textContent.trim()&&!e.querySelector('p'))return e.textContent.trim().replace(/\s+/g,' ')}return ''}
/* ---------- đánh dấu & ghi chú ---------- */
function lbIx(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const N=[];let s='',n;while(n=w.nextNode()){if(n.parentNode.closest('.lb7-end'))continue;N.push([n,s.length]);s+=n.nodeValue}return {s,N}}
function lbRangeAt(ix,a,b){const loc=p=>{let lo=0,hi=ix.N.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(ix.N[m][1]<=p)lo=m;else hi=m-1}const [n,o]=ix.N[lo];return [n,Math.min(n.nodeValue.length,p-o)]};const [n1,o1]=loc(a),[n2,o2]=loc(b);const r=document.createRange();r.setStart(n1,o1);r.setEnd(n2,o2);return r}
function lbWrap(r,cls,id){const ca=r.commonAncestorContainer,root=ca.nodeType===3?ca.parentNode:ca;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];let n;while(n=w.nextNode())if(r.intersectsNode(n))ns.push(n);
  const sc=r.startContainer,so=r.startOffset,ec=r.endContainer,eo=r.endOffset;let first=null;
  ns.forEach(t=>{let s=t===sc?so:0,e=t===ec?eo:t.nodeValue.length;if(e<=s||!t.nodeValue.slice(s,e).trim()&&ns.length>1)return;let x=t;if(s>0)x=x.splitText(s);if(e-s<x.nodeValue.length)x.splitText(e-s);const m=document.createElement('mark');m.className=cls;m.dataset.h=id;x.parentNode.insertBefore(m,x);m.appendChild(x);first=first||m});return first}
function lbLocate(ix,q,pre){let i=pre?ix.s.indexOf(pre+q):-1;if(i>=0)return i+pre.length;return ix.s.indexOf(q)}
function lbMarks(){const art=$lb('.lb7-tx'),b=LB.book;if(!art||!b)return;const ix=lbIx(art);(lbH()[b.id]||[]).filter(h=>h.ch===LB.ch).forEach(h=>{const a=lbLocate(ix,h.q,h.pre);if(a<0)return;try{lbWrap(lbRangeAt(ix,a,a+h.q.length),'lb7-hl c'+h.c+(h.n?' nt':''),h.id)}catch(e){}})}
function lbSelInfo(){const sel=getSelection(),art=$lb('.lb7-tx');if(!sel||sel.isCollapsed||!art||!sel.rangeCount)return null;const r=sel.getRangeAt(0);if(!art.contains(r.commonAncestorContainer))return null;const q=sel.toString().replace(/\s+/g,' ').trim();if(!q)return null;
  const ix=lbIx(art);const pos=(node,off)=>{if(node.nodeType!==3){const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);const t=w.nextNode();if(!t)return null;node=t;off=0}const e=ix.N.find(x=>x[0]===node);return e?e[1]+off:null};
  const a=pos(r.startContainer,r.startOffset),z=pos(r.endContainer,r.endOffset);if(a==null||z==null||z<=a)return null;return {a,z,q:ix.s.slice(a,z),pre:ix.s.slice(Math.max(0,a-24),a),r,ix}}
document.addEventListener('selectionchange',()=>{if(!LB.open||LB.view!=='read')return;clearTimeout(LB.selT);LB.selT=setTimeout(lbSelBar,260)});
function lbSelBar(){const sb=$lb('.lb7-sb');if(!sb)return;const I=lbSelInfo();LB.sel=I;if(!I){sb.hidden=true;return}const rc=I.r.getBoundingClientRect(),one=I.q.trim().split(/\s+/).length<=3;
  sb.innerHTML=`${[1,2,3,4].map(c=>`<button class="hc c${c}" data-hc="${c}" aria-label="Tô màu ${c}"></button>`).join('')}<button data-sa="note">📝</button><button data-sa="copy">📋</button>${one?'<button data-sa="dict">📖</button>':''}<button data-sa="tr">🌐</button><button data-sa="say">🔊</button>`;
  sb.hidden=false;const W=innerWidth,w=sb.offsetWidth||300;sb.style.left=Math.max(6,Math.min(W-w-6,rc.left+rc.width/2-w/2))+'px';sb.style.top=(rc.top>70?rc.top-52:rc.bottom+10)+'px';
  sb.onpointerdown=e=>e.preventDefault();sb.onclick=e=>{const x=e.target.closest('[data-hc],[data-sa]');if(!x)return;e.stopPropagation();const I=LB.sel;if(!I)return;
    if(x.dataset.hc)lbAddHl(I,+x.dataset.hc,'');else{const a=x.dataset.sa;if(a==='note'){const n=prompt('Ghi chú cho đoạn này:','');if(n!=null)lbAddHl(I,1,n.trim())}if(a==='copy'){try{navigator.clipboard.writeText(I.q)}catch(_){}toast('📋 Đã chép')}if(a==='dict')lbDict(I.q.trim());if(a==='tr')window.open('https://translate.google.com/?sl=auto&tl=vi&text='+encodeURIComponent(I.q.slice(0,1500)),'_blank','noopener');if(a==='say')lbSay(I.q)}
    getSelection().removeAllRanges();sb.hidden=true}}
function lbAddHl(I,c,n){const b=LB.book,o=lbH(),L=o[b.id]=o[b.id]||[],id='h'+Date.now().toString(36);L.push({id,ch:LB.ch,q:I.q,pre:I.pre,c,n,at:Date.now()});ls.set('lb7h',o);try{lbWrap(lbRangeAt(I.ix,I.a,I.z),'lb7-hl c'+c+(n?' nt':''),id)}catch(e){}toast(n?'📝 Đã lưu ghi chú':'🖍️ Đã tô màu')}
function lbHlTap(m){const b=LB.book,o=lbH(),L=o[b.id]||[],h=L.find(x=>x.id===m.dataset.h);if(!h)return;const sb=$lb('.lb7-sb'),rc=m.getBoundingClientRect();
  sb.innerHTML=`${[1,2,3,4].map(c=>`<button class="hc c${c} ${h.c===c?'on':''}" data-hc="${c}"></button>`).join('')}<button data-sa="note">📝${h.n?'':'+'}</button><button data-sa="copy">📋</button><button data-sa="del">🗑️</button>${h.n?`<div class="lb7-sbn">📝 ${esc(h.n)}</div>`:''}`;
  sb.hidden=false;const w=sb.offsetWidth||300;sb.style.left=Math.max(6,Math.min(innerWidth-w-6,rc.left+rc.width/2-w/2))+'px';sb.style.top=(rc.top>90?rc.top-(h.n?96:52):rc.bottom+10)+'px';
  sb.onclick=e=>{const x=e.target.closest('[data-hc],[data-sa]');if(!x)return;e.stopPropagation();if(x.dataset.hc)h.c=+x.dataset.hc;else{const a=x.dataset.sa;if(a==='note'){const n=prompt('Ghi chú:',h.n||'');if(n!=null)h.n=n.trim()}if(a==='copy'){try{navigator.clipboard.writeText(h.q)}catch(_){}toast('📋 Đã chép')}if(a==='del')L.splice(L.indexOf(h),1)}
    ls.set('lb7h',o);sb.hidden=true;const art=$lb('.lb7-tx');art.querySelectorAll('mark.lb7-hl[data-h="'+h.id+'"]').forEach(mk=>mk.replaceWith(...mk.childNodes));art.normalize();if(L.includes(h)){const ix=lbIx(art),a=lbLocate(ix,h.q,h.pre);if(a>=0)lbWrap(lbRangeAt(ix,a,a+h.q.length),'lb7-hl c'+h.c+(h.n?' nt':''),h.id)}}}
document.addEventListener('pointerdown',e=>{const sb=document.querySelector('#lb7 .lb7-sb');if(sb&&!sb.hidden&&!sb.contains(e.target)&&!e.target.closest('mark.lb7-hl'))setTimeout(()=>{if(!LB.sel)sb.hidden=true},300)},true);
async function lbGoHl(ch,id){await lbOpenCh(ch,0);const m=$lb('mark.lb7-hl[data-h="'+id+'"]');if(m)lbGoEl(m)}
async function lbGoFind(ch,n){await lbOpenCh(ch,0);const art=$lb('.lb7-tx'),ix=lbIx(art),q=(LB.fq||'').toLowerCase(),tl=ix.s.toLowerCase();let p=-1;for(let i=0;i<=n;i++){p=tl.indexOf(q,p+1);if(p<0)return}const m=lbWrap(lbRangeAt(ix,p,p+q.length),'lb7-find','f');if(m){lbGoEl(m);setTimeout(()=>{art.querySelectorAll('mark.lb7-find').forEach(x=>x.replaceWith(...x.childNodes));art.normalize()},4000)}}
function lbGoEl(el){const s=lbS(),vp=$lb('.lb7-vp'),art=$lb('.lb7-tx');if(s.flow==='page'){const a=art.getBoundingClientRect(),r=el.getBoundingClientRect();lbGo(Math.floor((r.left-a.left)/LB.W),false)}else{vp.scrollTop+=el.getBoundingClientRect().top-vp.getBoundingClientRect().top-80;lbStat()}}
function lbExport(id){const b=LB.books.find(x=>x.id===id),L=(lbH()[id]||[]).slice().sort((a,c)=>a.ch-c.ch||a.at-c.at);if(!L.length)return toast('Chưa có ghi chú');const t=`📚 ${b.title}${b.author?' — '+b.author:''}\n\n`+L.map(h=>`“${h.q}”${h.n?'\n   📝 '+h.n:''}\n   (${(b.toc[h.ch]||{}).t||''})`).join('\n\n');try{navigator.clipboard.writeText(t);toast('📋 Đã chép '+L.length+' ghi chú')}catch(e){toast('Không chép được')}}
/* ---------- từ điển (Wiktionary) ---------- */
async function lbDict(w){const lang=(LB.book&&LB.book.lang==='en')||/^[a-z' -]+$/i.test(w)&&!/[à-ỹđ]/i.test(w)?'en':'vi';const sb=$lb('.lb7-sb');let html='';
  try{if(lang==='en'){const r=await fetch('https://en.wiktionary.org/api/rest_v1/page/definition/'+encodeURIComponent(w.toLowerCase()));if(r.ok){const d=await r.json();const E=(d.en||[]).slice(0,3);html=E.map(e=>`<b>${esc(e.partOfSpeech)}</b><ol>${e.definitions.slice(0,3).map(x=>`<li>${esc(String(x.definition).replace(/<[^>]+>/g,''))}</li>`).join('')}</ol>`).join('')}}
    else{const u='https://vi.wiktionary.org/w/api.php?'+new URLSearchParams({action:'parse',page:w.toLowerCase(),prop:'text',format:'json',origin:'*',formatversion:2,redirects:1});const r=await fetch(u);const j=await r.json();if(j.parse){const R=lbFrag(j.parse.text);const ol=[...R.querySelectorAll('ol')].slice(0,2);html=ol.map(o=>'<ol>'+[...o.children].slice(0,4).map(li=>`<li>${esc(li.textContent.trim().split('\n')[0].slice(0,220))}</li>`).join('')+'</ol>').join('')}}}catch(e){}
  const pn=$lb('.lb7-pn');pn.hidden=false;LB.pn='dict';lbChrome(true);pn.innerHTML=`<div class="lb7-pt2"><b>📖 ${esc(w)}</b><button class="x" data-tt="x">✕</button></div><div class="lb7-pb lb7-dict">${html||'<div class="lb7-empty">Không tìm thấy nghĩa trong Wiktionary.</div>'}<a class="btn ghost sm" target="_blank" rel="noopener" href="https://${lang}.wiktionary.org/wiki/${encodeURIComponent(w.toLowerCase())}">Mở Wiktionary ↗</a></div>`;
  pn.onclick=e=>{if(e.target.closest('[data-tt]'))lbPanel(null)}}
/* ---------- đọc to (Web Speech) ---------- */
function lbVoice(){const s=lbS(),L=speechSynthesis.getVoices(),lg=((LB.book&&LB.book.lang)||'vi').slice(0,2);return L.find(v=>v.name===s.voice)||L.find(v=>v.lang&&v.lang.toLowerCase().startsWith(lg))||null}
function lbSay(t){if(typeof speechSynthesis==='undefined')return toast('Máy không hỗ trợ đọc to');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);const v=lbVoice();if(v)u.voice=v;u.lang=v?v.lang:((LB.book&&LB.book.lang)==='en'?'en-US':'vi-VN');u.rate=lbS().rate;speechSynthesis.speak(u)}
function lbTTS(){if(typeof speechSynthesis==='undefined')return toast('Máy không hỗ trợ đọc to');const art=$lb('.lb7-tx');const B=[...art.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,dd')].filter(e=>!e.querySelector('p,li')&&e.textContent.trim()&&!e.closest('.lb7-end'));
  const vp=$lb('.lb7-vp').getBoundingClientRect();let i=B.findIndex(e=>{const r=e.getBoundingClientRect();return r.right>vp.left+4&&r.bottom>vp.top+4&&r.left<vp.right&&r.top<vp.bottom});if(i<0)i=0;LB.tts={B,i};speechSynthesis.cancel();lbTTSNext()}
function lbTTSNext(){const T=LB.tts;if(!T)return;$lb('.lb7-tts')?.classList.remove('lb7-tts');if(T.i>=T.B.length){const b=LB.book;if(b&&LB.ch<b.toc.length-1){lbOpenCh(LB.ch+1,0).then(()=>{if(LB.tts)lbTTS()})}else lbTTSStop();return}
  const e=T.B[T.i];e.classList.add('lb7-tts');const s=lbS(),vp=$lb('.lb7-vp');if(s.flow==='page'){const a=$lb('.lb7-tx').getBoundingClientRect(),r=e.getBoundingClientRect();const p=Math.floor((r.left-a.left)/LB.W);if(p!==LB.pg)lbGo(p,true)}else{const r=e.getBoundingClientRect(),v=vp.getBoundingClientRect();if(r.bottom>v.bottom-20||r.top<v.top)vp.scrollTop+=r.top-v.top-60}
  const u=new SpeechSynthesisUtterance(e.textContent.replace(/\s+/g,' ').trim());const v=lbVoice();if(v)u.voice=v;u.lang=v?v.lang:((LB.book&&LB.book.lang)==='en'?'en-US':'vi-VN');u.rate=s.rate;u.onend=()=>{if(LB.tts===T){T.i++;LB.act=Date.now();lbTTSNext()}};u.onerror=()=>{if(LB.tts===T){T.i++;setTimeout(lbTTSNext,200)}};speechSynthesis.speak(u)}
function lbTTSStop(){if(!LB.tts)return;LB.tts=null;try{speechSynthesis.cancel()}catch(e){}document.querySelector('#lb7 .lb7-tts')?.classList.remove('lb7-tts')}
/* ---------- tự lật trang ---------- */
function lbAuto(){lbAutoStop();const s=lbS();if(s.flow==='page'){LB.auto=setInterval(()=>{if(LB.view==='read'&&!LB.pn)lbNext()},s.autoS*1000)}else{let last=performance.now();const sp=()=>{const vp=$lb('.lb7-vp');if(!LB.auto||!vp)return;const n=performance.now(),dt=(n-last)/1000;last=n;if(!LB.pn)vp.scrollTop+=dt*vp.clientHeight/s.autoS;LB.act=Date.now();if(vp.scrollTop+vp.clientHeight>=vp.scrollHeight-2){lbNext()}LB.auto=requestAnimationFrame(sp)};LB.auto=requestAnimationFrame(sp)}toast('⏩ Tự lật — chạm ⋯ để dừng')}
function lbAutoStop(){if(!LB.auto)return;clearInterval(LB.auto);cancelAnimationFrame(LB.auto);LB.auto=null}
/* ---------- thao tác ở màn thư viện ---------- */
document.addEventListener('click',e=>{if(!LB.open||LB.view!=='lib')return;const el=document.getElementById('lb7');if(!el||!el.contains(e.target))return;
  const x=e.target.closest('[data-lb],[data-lbt],[data-bk],[data-del],[data-fi],[data-qs],[data-go],[data-goal]');if(!x)return;e.stopPropagation();const d=x.dataset;
  if(d.lb==='close')return closeLib7();if(d.lb==='import')return el.querySelector('#lb7File').click();if(d.lbt){LB.tab=d.lbt;lbRenderLib();return}
  if(d.bk)return lbOpenBook(d.bk);if(d.fi!=null){const it=(LB.fl||[])[+d.fi];if(it)lbGet(it);return}if(d.qs){LB.qs=d.qs;if(LB.q)lbSearch(LB.q);else lbBody();return}
  if(d.lb==='clr'){LB.res=null;LB.q='';lbBody();return}if(d.goal){ls.set('lb7goal',+d.goal);lbBody();return}
  if(d.lb==='ptget'){const s=LB.ptr&&LB.ptr.src;if(s)lbGet(s.k==='se'?{k:'se',path:s.path,t:LB.ptr.t}:{k:'ws',lang:s.lang,t:s.title});return}
  if(d.lb==='exportAll'){const H=lbH();const t=LB.books.filter(b=>(H[b.id]||[]).length).map(b=>`📚 ${b.title}\n`+H[b.id].map(h=>`“${h.q}”${h.n?' — 📝 '+h.n:''}`).join('\n')).join('\n\n');try{navigator.clipboard.writeText(t);toast('📋 Đã chép')}catch(_){}return}
  if(d.go){const [id,ch,h]=d.go.split('|');lbOpenBook(id,+ch,0).then(()=>lbGoHl(+ch,h));return}
  if(d.del){const b=LB.books.find(z=>z.id===d.del);if(b&&confirm('Xoá “'+b.title+'” khỏi kho sách (kèm tiến độ, ghi chú)?'))lbDelBook(b.id).then(()=>{toast('Đã xoá');lbBody()})}},true);
/* ---------- tiết kiệm pin: không vẽ 3D khi đang ở thư viện ---------- */
(function(){if(typeof loop3!=='function')return;const _l=loop3;loop3=function(){if(LB.open&&W.ready){requestAnimationFrame(loop3);try{W.clock.getDelta()}catch(e){}return}return _l.apply(this,arguments)}})();
/* ---------- lối vào: ⋯, 🔍, toà thư viện 3D ---------- */
(function(){if(typeof searchIndex!=='function')return;const _s=searchIndex;searchIndex=function(){const L=_s();
  L.push({e:'📚',n:'Thư viện — đọc sách (EPUB, TXT, Wikisource, Standard Ebooks)',k:norm44('thu vien doc sach ebook epub truyen tieu thuyet van hoc truyen kieu may doc sach'),f:()=>openLib7()});
  L.push({e:'🏛️',n:'Đi tới toà Thư viện (Làng đèn lồng)',k:norm44('di toi thu vien toa nha sach lang den long'),f:()=>{if(S.tab!=='house'){S.tab='house';render()}setTimeout(()=>gotoZone('library'),400)}});return L}})();
(function(){const _o=openSheet;openSheet=function(t){const r=_o.apply(this,arguments);try{if(t==='Thêm'){const g=document.querySelector('#sheetBody .ixg');if(g&&!g.querySelector('[data-lb7]')){const bt=document.createElement('button');bt.className='btn ghost';bt.dataset.lb7=1;bt.innerHTML='<b style="font-size:26px">📚</b>Thư viện';bt.onclick=()=>{closeSheet();setTimeout(()=>openLib7(),60)};g.appendChild(bt)}}}catch(e){}return r}})();
if(typeof ZONES!=='undefined'&&typeof DX6!=='undefined')ZONES.push({k:'library',n:'Thư viện',e:'📚',x:DX6,z:-137,r:8});
function buildLib427(){const g0=W48.G.north,g=g0&&g0.children.find(c=>c.isGroup&&c.position.x===DX6);if(!g||g.userData.lib)return;g.userData.lib=1;const cx=0,cz=-138,lo=quality()==='low';
  bx48(14.4,.16,9.6,'#b9a27f',cx,.08,cz,g);bx48(13.6,.05,8.6,'#8d5a3b',cx,.18,cz,g);
  bx48(14,4.4,.4,'#f3e9d2',cx,2.3,cz-4.3,g);[-1,1].forEach(s=>bx48(.4,4.4,8.6,'#f3e9d2',cx+s*6.8,2.3,cz,g));
  [-6.6,-3.3,3.3,6.6].forEach(x=>cy48(.2,.24,4.4,'#a4161a',cx+x,2.3,cz+4.1,g,10));bx48(14.4,.5,.5,'#7a1f16',cx,4.55,cz+4.1,g);
  const r1=mesh(cone(10.6,2.4,4),'#6b2418',cx,5.95,cz,g);r1.rotation.y=Math.PI/4;r1.scale.set(1.04,1,.72);r1.castShadow=true;const r2=mesh(cone(5.2,1.7,4),'#7f2a1d',cx,7.6,cz,g);r2.rotation.y=Math.PI/4;r2.scale.set(1.04,1,.72);
  bx48(.5,.5,.5,'#f2c14e',cx,8.6,cz,g);
  /* giá sách */
  const SH=[];[-5.2,-1.75,1.75,5.2].forEach(x=>{bx48(3.2,3.6,.7,'#6d4426',cx+x,1.95,cz-3.7,g);for(let k=0;k<4;k++){bx48(3.1,.08,.66,'#5a3820',cx+x,.5+k*.85,cz-3.62,g);for(let j=0;j<(lo?7:12);j++)SH.push([cx+x-1.4+j*(lo?.42:.245),.5+k*.85+.22,cz-3.55])}});
  [-1,1].forEach(s=>{bx48(.7,3.6,3.4,'#6d4426',cx+s*6.2,1.95,cz-1.2,g);for(let k=0;k<4;k++)for(let j=0;j<(lo?5:9);j++)SH.push([cx+s*6.05,.5+k*.85+.22,cz-2.6+j*(lo?.6:.34),1])});
  const BC=['#c1121f','#003049','#669bbc','#e9c46a','#2a9d8f','#6a4c93','#f4a261','#264653','#8ecae6','#d62828'],bk=inst48(new THREE.BoxGeometry(.18,.42,.5),'#ffffff',SH.length,g),rr=seeded(427);
  SH.forEach(([x,y,z,sd],i)=>{const h=.8+rr()*.35;setI48(bk,i,x,y+(h-1)*.21,z,sd?Math.PI/2:0,1,h);bk.setColorAt(i,new THREE.Color(BC[Math.floor(rr()*BC.length)]))});bk.instanceColor.needsUpdate=true;bk.castShadow=false;
  /* bàn đọc + đèn */
  [[-3,-.6],[3,-.6]].forEach(([x,z])=>{bx48(2.6,.1,1.2,'#8b5a2b',cx+x,.95,cz+z,g);[-1.1,1.1].forEach(a=>[-.45,.45].forEach(b=>bx48(.08,.9,.08,'#5a3820',cx+x+a,.48,cz+z+b,g)));
    [-.7,.7].forEach(a=>{bx48(.5,.06,.5,'#a0522d',cx+x+a,.55,cz+z+.95,g);bx48(.5,.55,.06,'#a0522d',cx+x+a,.85,cz+z+1.2,g)});const lp=mesh(sph(.2,10,8),new THREE.MeshBasicMaterial({color:'#ffe8a3'}),cx+x+.9,1.45,cz+z-.3,g);lp.castShadow=false;lp.userData.dyn=1;
    mesh(cyl(.03,.03,.45,6),'#3a2a1a',cx+x+.9,1.2,cz+z-.3,g);[-.4,.3].forEach(a=>{const bb=mesh(new THREE.BoxGeometry(.5,.06,.36),a<0?'#fff8e7':'#c1121f',cx+x+a,1.03,cz+z,g);bb.rotation.y=a})});
  [-5.5,5.5].forEach(x=>{const L=mesh(sph(.3,10,8),new THREE.MeshBasicMaterial({color:'#ff4d4d'}),cx+x,3.9,cz+4.5,g);L.scale.set(1,1.3,1);L.castShadow=false});
  sign48('📚 Thư viện Đôi Ta',cx,5.2,cz+4.6,.6,g);
  B6x(cx-7,cx+7,cz-4.6,cz-3.2);B6x(cx-7.1,cx-6.4,cz-4.6,cz+4.2);B6x(cx+6.4,cx+7.1,cz-4.6,cz+4.2);B6x(cx-6.6,cx-5.8,cz-2.9,cz+.5);B6x(cx+5.8,cx+6.6,cz-2.9,cz+.5);
  [[-3,-.6],[3,-.6]].forEach(([x,z])=>B6x(cx+x-1.35,cx+x+1.35,cz+z-.65,cz+z+.65));
  W.inter.push({id:'lb7',x:cx+DX6,z:cz+3.2,fl:0,r:3.4,label:()=>'📚 Vào thư viện đọc sách',icon:'📚',act:()=>openLib7()},{id:'lb7d',x:cx+DX6,z:cz+.4,fl:0,r:2.2,label:()=>'📖 Ngồi bàn đọc sách',icon:'📖',act:()=>openLib7()})}
function B6x(a,b,c,d){box48(a+DX6,b+DX6,c,d)}
(function(){if(typeof buildNorth426!=='function')return;const _b=buildNorth426;buildNorth426=function(){const r=_b.apply(this,arguments);try{buildLib427()}catch(e){console.warn('lib427',e)}return r}})();
