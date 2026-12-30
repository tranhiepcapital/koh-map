/* Koh Map — Lớp điều phối tự chủ cục bộ (không gọi máy chủ ngoài) */
(function () {
  "use strict";
  const origFetch = window.fetch.bind(window);
  // Ảnh PNG trong suốt 1x1 cho các ô quy hoạch động khi chạy chế độ tự chủ hoàn toàn
  const EMPTY_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
  function emptyPngResponse() {
    const bin = atob(EMPTY_PNG_B64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return Promise.resolve(new Response(bytes, { status: 200, headers: { "Content-Type": "image/png" } }));
  }
  function jsonResp(obj, status) {
    return Promise.resolve(new Response(JSON.stringify(obj), { status: status || 200, headers: { "Content-Type": "application/json; charset=utf-8" } }));
  }

  window.fetch = function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";

    // Bơm origin hiện tại vào sprite của style.json để MapLibre nạp đúng biểu tượng cục bộ
    if (url.indexOf("assets/map/style.json") !== -1) {
      return origFetch(input, init).then(function (res) {
        return res.text().then(function (txt) {
          const patched = txt.split("__KOH_ORIGIN__").join(window.location.origin);
          return new Response(patched, { status: res.status, headers: { "Content-Type": "application/json" } });
        });
      });
    }

    // Các truy vấn máy chủ động trả về kết quả cục bộ hợp lệ (không gọi ra ngoài, không lỗi console)
    if (url.indexOf("/api/lo") !== -1) return jsonResp({ in: false, at: Date.now(), q: {} });
    if (url.indexOf("/tin-cua-toi/") !== -1) return jsonResp({ in: 0 });
    if (url.indexOf("/api/ban-do-gia/nhay") !== -1) return Promise.resolve(new Response(null, { status: 204 }));
    if (url.indexOf("/api/ban-do-gia/diem") !== -1) return jsonResp([]);
    if (url.indexOf("/api/ban-do-gia/xu") !== -1) return jsonResp({ pts: [], from: "" });
    if (url.indexOf("/api/ban-do-gia/sonha") !== -1) return jsonResp({ ok: true, p: [] });
    if (url.indexOf("/api/ban-do-gia/qh") !== -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/ban-do-gia/td") !== -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/ban-do-gia/can") !== -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/ban-do-gia/tim") !== -1) return jsonResp({ ok: true, r: [] });
    if (url.indexOf("/api/ban-do-gia/dds") !== -1 && url.indexOf(".js") === -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/ban-do-gia/vt") !== -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/sale-3d/") !== -1) return jsonResp({ ok: false });
    if (url.indexOf("/api/theo-doi-kv") !== -1) return jsonResp({ ok: true });
    if (url.indexOf("/api/toi") !== -1) return jsonResp({ in: false });
    // Khi chạy trên máy chủ tĩnh cục bộ (localhost không có Pages Functions), tự chuyển bandoso sang cổng công khai TP.HCM
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      const mBd = /\/qht\/bandoso\/(\d+)\/(\d+)\/(\d+)/.exec(url);
      if (mBd) return origFetch(`https://bando.tphcm.gov.vn/service/gisp/tile/HCMGIS/${mBd[1]}/${mBd[2]}/${mBd[3]}`);
      if (url.indexOf("/qht/bdg9/") !== -1 || url.indexOf("/qht/ranhthua/") !== -1) return emptyPngResponse();
    }

    return origFetch(input, init);
  };

  if (navigator.sendBeacon) {
    const origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      if (typeof url === "string" && (url.indexOf("/api/") !== -1 || url.indexOf("/tin-cua-toi/") !== -1)) {
        return true;
      }
      return origBeacon(url, data);
    };
  }
})();
