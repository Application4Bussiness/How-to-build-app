/* Giữ ứng dụng trên máy để mở nhanh và mở được khi mất mạng.
   Tệp có ?v= lấy bản đã lưu (đổi số v là tải bản mới); trang chính hỏi mạng trước, chậm quá 3 giây thì dùng bản đã lưu. Không đụng tới máy chủ Google. */
const V = 'ket-qua-thau-1';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon/192.png'])).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ket-qua-thau-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const cat = (q, r) => { if (r.ok) { const b = r.clone(); caches.open(V).then(c => c.put(q, b)); } return r; };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (q.mode === 'navigate') return e.respondWith(caches.match('./').then(cu => { const m = fetch(q).then(r => cat('./', r)); return cu ? Promise.race([m, new Promise(ok => setTimeout(() => ok(cu), 3000))]).catch(() => cu) : m; }));
  e.respondWith(caches.match(q).then(cu => cu && (u.search.includes('v=') || /\.(woff2|png)$/.test(u.pathname)) ? cu : fetch(q).then(r => cat(q, r)).catch(() => cu || Response.error())));
});
