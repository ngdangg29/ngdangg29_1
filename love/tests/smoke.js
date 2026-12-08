// Kiểm thử khói: mở app.html và index.html qua file://, CHẶN Firebase để không ghi vào dữ liệu thật.
// Chạy: cd love && node tests/smoke.js   (cần: npm i -D playwright && npx playwright install chromium)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:820}});const errs=[];
p.on('pageerror',e=>errs.push(e.message));
await p.route(/googleapis|gstatic|firebase|jsdelivr/,r=>r.abort());
for(const f of ['app.html','index.html']){await p.goto('file://'+path.resolve(__dirname,'..',f));await p.waitForTimeout(3000);
 console.log(f,await p.evaluate(()=>({v:typeof APP_VERSION!=='undefined'&&APP_VERSION,games:typeof ARG!=='undefined'&&ARG.length})));}
await p.evaluate(()=>{try{arHub()}catch(e){console.log(e)}});await p.waitForTimeout(800);
console.log('Lỗi trang:',[...new Set(errs)]);await b.close();process.exit(errs.length?1:0)})();
