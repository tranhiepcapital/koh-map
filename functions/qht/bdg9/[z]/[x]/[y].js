// Cloudflare Pages Function — Lớp mảnh Quy hoạch sử dụng đất (QHPK V2) chính thức TP.HCM
// Lưu ý: ArcGIS MapServer dùng thứ tự {z}/{y}/{x}
const EMPTY_PNG = Uint8Array.from(
  atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="),
  (c) => c.charCodeAt(0)
);

export async function onRequestGet({ params }) {
  const { z, x, y } = params;
  if (!/^\d+$/.test(z) || !/^\d+$/.test(x) || !/^\d+$/.test(y)) {
    return new Response("Invalid tile coords", { status: 400 });
  }
  const upstream = `https://api-gisxaydung.tphcm.gov.vn/arcm/rest/services/HCM/SuDungDat_QHPK_HCM_V2/MapServer/tile/${z}/${y}/${x}?blankTile=false`;
  try {
    const res = await fetch(upstream, {
      headers: {
        Origin: "https://gisxaydung.tphcm.gov.vn",
        Referer: "https://gisxaydung.tphcm.gov.vn/",
        "User-Agent": "Mozilla/5.0 (compatible; KohMap/1.0)"
      },
      cf: { cacheTtl: 86400, cacheEverything: true }
    });
    if (res.ok && (res.headers.get("content-type") || "").includes("image")) {
      return new Response(res.body, {
        status: 200,
        headers: {
          "Content-Type": res.headers.get("content-type") || "image/png",
          "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
  } catch {
    // Trả ảnh trong suốt nếu ngoài phạm vi hoặc lỗi mạng tạm thời
  }
  return new Response(EMPTY_PNG, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
