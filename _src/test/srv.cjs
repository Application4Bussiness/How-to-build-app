const http=require('http'),fs=require('fs'),path=require('path');const root=process.argv[2],port=+process.argv[3];
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(root,u);
fs.stat(f,(e,s)=>{if(e){r.writeHead(404);return r.end()}const h={'Content-Type':T[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes'};
const m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');if(m){const a=+m[1]||0,b=m[2]?+m[2]:s.size-1;r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${s.size}`,'Content-Length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(r)}else{r.writeHead(200,{...h,'Content-Length':s.size});fs.createReadStream(f).pipe(r)}})}).listen(port);
