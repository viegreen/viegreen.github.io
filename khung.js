// Mở trang của app VIEGREEN (Google Apps Script) trong khung toàn màn hình, giữ link ngắn viegreen.github.io trên thanh địa chỉ.
// Cho phép vị trí (GPS), máy ảnh, sao chép: app nhân viên check-in, chụp ảnh vẫn chạy trong khung.
// Lỗi đã gặp (30/11/2026): máy đăng nhập NHIỀU tài khoản Google thì Google chuyển link sang /macros/u/1/ -> "Không mở được tệp".
//  - Trang cho khách (anDanh = true): mở khung "credentialless" (không mang tài khoản Google) -> luôn mở được.
//  - Trang quản lý / nhân viên (cần nhớ đăng nhập): mở bình thường; có nút nhỏ "Không mở được?" để mở lại kiểu không mang tài khoản
//    (máy nhớ lựa chọn 30 ngày; kiểu này phải đăng nhập lại mỗi lần mở).
(function () {
  var GOC = "https://script.google.com/macros/s/AKfycbwJX0pLLl98KodPlkcP9AjDBnBucIvGQLF-Yu025OCQ97fuDa0fIpqHG0uxDpO1ADMUjA/exec";
  var KEY = "vg-khung-andanh", NGAY = 864e5;
  var css = "html,body{margin:0;height:100%;background:#eef3f1}" +
    "iframe.vg{position:fixed;inset:0;width:100%;height:100%;border:0;background:transparent}" +
    ".vg-cho{position:fixed;inset:0;display:grid;place-items:center;font:15px system-ui,-apple-system,sans-serif;color:#5b6d69}" +
    ".vg-cho i{display:block;width:34px;height:34px;margin:0 auto 12px;border-radius:50%;border:3px solid #cfe2db;border-top-color:#0e7a6b;animation:vgq .8s linear infinite}" +
    "@keyframes vgq{to{transform:rotate(360deg)}}" +
    ".vg-du{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;display:flex;align-items:center;gap:8px;" +
    "background:#0a4f48;color:#fff;font:600 13.5px system-ui,-apple-system,sans-serif;padding:8px 8px 8px 14px;border-radius:999px;box-shadow:0 10px 24px -8px rgba(0,0,0,.45);transition:opacity .4s}" +
    ".vg-du{white-space:nowrap;max-width:calc(100% - 24px)}.vg-du span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".vg-du button{border:0;border-radius:999px;padding:7px 12px;font:700 13px system-ui,sans-serif;cursor:pointer;background:#c8f169;color:#0b2a24;white-space:nowrap;flex:none;width:auto!important;margin:0!important}" +
    ".vg-du .x{background:transparent!important;color:#fff!important;padding:7px 8px;font-size:16px;line-height:1}";
  document.head.insertAdjacentHTML("beforeend", "<style>" + css + "</style>");
  function nho() { try { var t = +localStorage.getItem(KEY); return t && Date.now() - t < 30 * NGAY; } catch (e) { return false; } }
  function luu(b) { try { b ? localStorage.setItem(KEY, Date.now()) : localStorage.removeItem(KEY); } catch (e) {} }
  function taoKhung(src, tieuDe, anDanh) {
    var f = document.createElement("iframe"); f.className = "vg"; f.title = tieuDe || "VIEGREEN";
    f.allow = "geolocation *; camera *; microphone *; clipboard-read *; clipboard-write *; fullscreen *; web-share *";
    if (anDanh) f.setAttribute("credentialless", "");   // phải gắn TRƯỚC khi khung bắt đầu tải
    f.src = src; return f;
  }
  window.moKhung = function (thamSo, tieuDe, url, anDanh) {
    if (tieuDe) document.title = tieuDe;
    var src = url || (GOC + (thamSo ? "?" + thamSo : ""));
    var cho = document.createElement("div"); cho.className = "vg-cho"; cho.innerHTML = "<div><i></i>Đang mở VIEGREEN…</div>";
    var duPhong = !anDanh && nho();
    var f = taoKhung(src, tieuDe, anDanh || duPhong);
    document.body.appendChild(cho); document.body.appendChild(f);
    if (!anDanh) {   // nút nhỏ hiện 15 giây: Google báo "Không mở được tệp" thì bấm để mở lại
      var du = document.createElement("div"); du.className = "vg-du";
      du.innerHTML = duPhong ? "<span>Đang mở kiểu dự phòng</span><button type=button>Mở bình thường</button><button class=x type=button aria-label=Đóng>×</button>"
                             : "<span>Không mở được?</span><button type=button>Mở lại</button><button class=x type=button aria-label=Đóng>×</button>";
      document.body.appendChild(du);
      var an = function () { du.style.opacity = 0; setTimeout(function () { du.remove(); }, 400); };
      du.querySelector(".x").onclick = an; var hen = setTimeout(an, 15000);
      du.querySelector("button").onclick = function () {
        clearTimeout(hen); luu(!duPhong); f.remove();
        f = taoKhung(src, tieuDe, !duPhong); document.body.appendChild(f); an();
      };
    }
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(function () {});
  };
  window.VG_GOC = GOC;
})();
