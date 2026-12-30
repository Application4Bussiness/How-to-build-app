/* Giữ ứng dụng trên máy để mở nhanh và mở được khi mất mạng.
   Tệp có ?v= lấy bản đã lưu (đổi số v là tải bản mới); trang chính hỏi mạng trước, chậm quá 3 giây thì dùng bản đã lưu. Không đụng tới máy chủ Google. */
const V = 'ket-qua-thau-3';
// Lần đầu mở: lưu trang chính cùng mọi tệp mà trang gọi tới, để mất mạng ngay sau đó vẫn mở được
const luuHet = async () => {
  const c = await caches.open(V), r = await fetch('./', { cache: 'no-cache' }), chu = await r.clone().text(); await c.put('./', r);
  const tep = [...chu.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|png|webmanifest)(?:\?[^"]*)?)"/g)].map(x => x[1]);
  await Promise.all([...new Set([...tep, 'icon/192.png'])].map(t => c.add(t).catch(() => {})));
  const css = await c.match(tep.find(t => t.includes('.css')) || '-'), phong = css ? [...(await css.text()).matchAll(/url\(["']?(font\/[^"')]+)/g)].map(x => x[1]) : [];
  const mau = await c.match(tep.find(t => t.includes('du-lieu-mau')) || '-'), logo = mau ? [...(await mau.text()).matchAll(/logo\/[\w-]+\.svg/g)].map(x => x[0]) : [];
  await Promise.all([...new Set([...phong, ...logo])].map(t => c.add(t).catch(() => {})));
};
self.addEventListener('install', e => e.waitUntil(luuHet().catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ket-qua-thau-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const cat = (q, r) => { if (r.ok) { const b = r.clone(); caches.open(V).then(c => c.put(q, b)); } return r; };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return;
  if (q.mode === 'navigate') return e.respondWith(caches.match('./').then(cu => { const m = fetch('./', { cache: 'no-cache' }).then(r => cat('./', r)); return cu ? Promise.race([m, new Promise(ok => setTimeout(() => ok(cu), 3000))]).catch(() => cu) : m; }));
  if (/cau-hinh\.js$/.test(u.pathname)) return e.respondWith(fetch(q.url, { cache: 'no-cache' }).then(r => cat(q, r)).catch(() => caches.match(q)));     // địa chỉ máy chủ luôn lấy bản mới nhất
  e.respondWith(caches.match(q).then(cu => cu && (u.search.includes('v=') || /\.(woff2|png)$/.test(u.pathname)) ? cu : fetch(q).then(r => cat(q, r)).catch(() => cu || Response.error())));
});
