// Cloudflare Pages Function — Lớp mảnh Bản đồ địa chính số HCMGIS chính thức TP.HCM
const EMPTY_PNG = Uint8Array.from(
  atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="),
  (c) => c.charCodeAt(0)
);

export async function onRequestGet({ params }) {
  const { z, x, y } = params;
  if (!/^\d+$/.test(z) || !/^\d+$/.test(x) || !/^\d+$/.test(y)) {
    return new Response("Invalid tile coords", { status: 400 });
  }
  const upstream = `https://bando.tphcm.gov.vn/service/gisp/tile/HCMGIS/${z}/${x}/${y}`;
  try {
    const res = await fetch(upstream, {
      headers: {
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
    // Bỏ qua lỗi mạng tạm thời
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
