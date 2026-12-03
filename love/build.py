# Tạo index.html (bản web độc lập / GitHub Pages) từ app.html, cùng version.json và danh sách tệp cho sw.js.
# Chạy: python3 build.py
import re,os,json
src=open('app.html',encoding='utf-8').read()
ver=re.search(r"APP_VERSION='([^']+)'",open('js/sys.js',encoding='utf-8').read()).group(1)
head=('<!doctype html><html lang="vi"><head><meta charset="utf-8">'
 '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">'
 '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">'
 '<meta name="apple-mobile-web-app-title" content="Đôi Ta"><meta name="theme-color" content="#e0446c">'
 '<link rel="preconnect" href="https://firestore.googleapis.com" crossorigin><link rel="preconnect" href="https://www.gstatic.com" crossorigin><link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>'
 '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png">'
 '<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>')
body=re.sub(r'src="(js/[^"]+)"',lambda m:f'src="{m.group(1)}?v={ver}"',src).replace('href="css/app.css"',f'href="css/app.css?v={ver}"')
open('index.html','w',encoding='utf-8').write('<!-- TỰ SINH từ app.html bằng build.py — sửa app.html rồi chạy lại build.py -->\n'+head+body+'</body></html>')
json.dump({'v':ver},open('version.json','w'))
files=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',f'./css/app.css?v={ver}']+[f'./js/{f}?v={ver}' for f in sorted(os.listdir('js'))]
sw=open('sw.js',encoding='utf-8').read()
sw=re.sub(r"const C='[^']*';",f"const C='ndt-{ver}';",sw)
sw=re.sub(r"const SHELL=\[[^\]]*\];","const SHELL="+json.dumps(files)+";",sw)
open('sw.js','w',encoding='utf-8').write(sw)
print('index.html, version.json, sw.js OK —',ver)
