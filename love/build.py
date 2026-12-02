# Tạo index.html (bản web độc lập / GitHub Pages) từ app.html (bản Artifact). Chạy: python3 build.py
src=open('app.html',encoding='utf-8').read()
head=('<!doctype html><html lang="vi"><head><meta charset="utf-8">'
 '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
 '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
 '<meta name="apple-mobile-web-app-title" content="Đôi Ta"><meta name="theme-color" content="#e0446c">'
 '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png">'
 '<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>')
open('index.html','w',encoding='utf-8').write('<!-- TỰ SINH từ app.html bằng build.py — sửa app.html rồi chạy lại build.py -->\n'+head+src+'</body></html>')
print('index.html OK')
