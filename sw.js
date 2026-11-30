// Cho phép cài VIEGREEN lên màn hình chính. Luôn lấy bản mới từ mạng, chỉ dùng bản đã lưu khi mất mạng.
const KHO = "viegreen-v14";
const TRANG = ["/", "/app/", "/baogia/", "/nhanvien/", "/quanly/", "/a/", "/khung.js", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/logo.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(KHO).then(c => c.addAll(TRANG)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KHO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   // app Google: không can thiệp
  e.respondWith(fetch(e.request).then(r => { const b = r.clone(); caches.open(KHO).then(c => c.put(e.request, b)); return r; }).catch(() => caches.match(e.request)));
});
