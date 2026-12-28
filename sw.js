// Service worker: cho phép cài app và mở lại khi mất mạng.
const V = 'ktnv-v9'; // Đổi số phiên bản khi muốn xóa bộ nhớ đệm cũ trên máy học viên
const CORE = ['./', 'index.html', 'assets/css/style.css', 'assets/js/on-tap-ke-toan.js', 'assets/js/so-do-chu-t.js', 'assets/js/tai-khoan-chi-tiet.js', 'assets/js/chuan-muc-chi-tiet.js', 'assets/js/chuyen-de-ke-toan.js', 'assets/js/app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'assets/img/hero.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  // Không lưu đệm trang quản trị, tài khoản học viên, tải file
  if (u.origin === location.origin && /(admin|student|download)\.php|admin-noidung\.js/.test(u.pathname)) return;
  const sameOrigin = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!sameOrigin && !font) return;
  if (font) { // phông chữ: dùng bản đã lưu, cập nhật ngầm
    e.respondWith(caches.open(V).then(c => c.match(r).then(m => m || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
    return;
  }
  // Trang và nội dung: lấy mới từ mạng trước, mất mạng thì dùng bản đã lưu
  // no-cache: luôn hỏi máy chủ có bản mới không, tránh trộn tệp cũ với tệp mới sau khi cập nhật web
  e.respondWith(fetch(r, {cache: 'no-cache'}).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({type: 'window'}).then(ws => { for (const w of ws) { if ('focus' in w) { w.navigate(url); return w.focus(); } } return self.clients.openWindow(url); }));
});
