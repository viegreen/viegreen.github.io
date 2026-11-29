// Mở trang của app VIEGREEN (Google Apps Script) trong khung toàn màn hình, giữ link ngắn viegreen.github.io trên thanh địa chỉ.
// Cho phép vị trí (GPS), máy ảnh, sao chép: app nhân viên check-in, chụp ảnh vẫn chạy trong khung.
(function () {
  var GOC = "https://script.google.com/macros/s/AKfycbwJX0pLLl98KodPlkcP9AjDBnBucIvGQLF-Yu025OCQ97fuDa0fIpqHG0uxDpO1ADMUjA/exec";
  var css = "html,body{margin:0;height:100%;background:#eef3f1}" +
    "iframe.vg{position:fixed;inset:0;width:100%;height:100%;border:0;background:transparent}" +
    ".vg-cho{position:fixed;inset:0;display:grid;place-items:center;font:15px system-ui,-apple-system,sans-serif;color:#5b6d69}" +
    ".vg-cho i{display:block;width:34px;height:34px;margin:0 auto 12px;border-radius:50%;border:3px solid #cfe2db;border-top-color:#0e7a6b;animation:vgq .8s linear infinite}" +
    "@keyframes vgq{to{transform:rotate(360deg)}}";
  document.head.insertAdjacentHTML("beforeend", "<style>" + css + "</style>");
  window.moKhung = function (thamSo, tieuDe, url) {
    if (tieuDe) document.title = tieuDe;
    var cho = document.createElement("div"); cho.className = "vg-cho"; cho.innerHTML = "<div><i></i>Đang mở VIEGREEN…</div>";
    var f = document.createElement("iframe"); f.className = "vg"; f.title = tieuDe || "VIEGREEN";
    f.allow = "geolocation *; camera *; microphone *; clipboard-read *; clipboard-write *; fullscreen *; web-share *";
    f.src = url || (GOC + (thamSo ? "?" + thamSo : ""));
    document.body.appendChild(cho); document.body.appendChild(f);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  };
  window.VG_GOC = GOC;
})();
