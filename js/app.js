/* Koh Map — Ứng dụng bản đồ tương tác mã nguồn mở (MapLibre GL JS) */
(function () {
  "use strict";

  const INITIAL_CENTER = [106.7009, 10.7769];
  const INITIAL_ZOOM = 12.6;

  // Chuẩn hóa tiếng Việt để tìm kiếm không dấu: đổi Đ/đ -> d trước khi tách dấu
  function normalizeVi(str) {
    return String(str || "")
      .replace(/[Đđ]/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  // Tính khoảng cách chim bay theo công thức Haversine (đơn vị: mét)
  function haversineMeters(lng1, lat1, lng2, lat2) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // Tạo đa giác tròn theo bán kính mét quanh tâm (lng, lat)
  function createCirclePolygon(lng, lat, radiusMeters, steps = 64) {
    const coords = [];
    const latRad = (lat * Math.PI) / 180;
    const dLat = radiusMeters / 111320;
    const dLng = radiusMeters / (111320 * Math.cos(latRad));
    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * 2 * Math.PI;
      coords.push([lng + dLng * Math.cos(theta), lat + dLat * Math.sin(theta)]);
    }
    return coords;
  }

  // Kiểu nền bản đồ véc-tơ mở (tối và sáng) không cần khóa truy cập, không dấu mờ
  function getBasemapStyleUrl(theme) {
    return theme === "dark"
      ? "https://tiles.openfreemap.org/styles/dark"
      : "https://tiles.openfreemap.org/styles/positron";
  }

  // Trạng thái ứng dụng
  const state = {
    theme: "dark",
    mode: "price", // price | zoning | metro | 3d
    showOverlayMaster: true,
    showTod: true,
    showZoningLabels: true,
    show3dHouses: false,
    showLowRatio: false,
    showLandmarks: false,
    selectedDistricts: new Set(["quan-1", "quan-3"]),
    selectedMetroLines: new Set(["metro-1", "metro-2", "metro-2-ext", "metro-6"]),
    activePopup: null,
    measurePoint: null,
    measureMarkers: [],
    landmarkMarkers: [],
    orbitTimer: null,
    history: loadHistory()
  };

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem("koh_map_history") || "[]");
    } catch {
      return [];
    }
  }

  function saveHistory(item) {
    state.history = [
      item,
      ...state.history.filter((x) => x.id !== item.id)
    ].slice(0, 15);
    try {
      localStorage.setItem("koh_map_history", JSON.stringify(state.history));
    } catch {
      // Bỏ qua nếu trình duyệt chặn bộ nhớ cục bộ
    }
    renderHistoryList();
  }

  // Đọc tham số chia sẻ từ URL hash nếu có
  function parseHashParams() {
    const hash = window.location.hash.replace(/^#/, "");
    const params = new URLSearchParams(hash);
    const lat = parseFloat(params.get("lat"));
    const lng = parseFloat(params.get("lng"));
    const z = parseFloat(params.get("z"));
    const p = parseFloat(params.get("p"));
    const b = parseFloat(params.get("b"));
    const m = params.get("m");
    return {
      center: !isNaN(lat) && !isNaN(lng) ? [lng, lat] : INITIAL_CENTER,
      zoom: !isNaN(z) ? z : INITIAL_ZOOM,
      pitch: !isNaN(p) ? p : 0,
      bearing: !isNaN(b) ? b : 0,
      mode: ["price", "zoning", "metro", "3d"].includes(m) ? m : "price"
    };
  }

  const initView = parseHashParams();
  state.mode = initView.mode;

  // Khởi tạo bản đồ MapLibre GL JS
  const map = new maplibregl.Map({
    container: "map",
    style: getBasemapStyleUrl(state.theme),
    center: initView.center,
    zoom: initView.zoom,
    pitch: initView.pitch,
    bearing: initView.bearing,
    maxPitch: 70,
    attributionControl: false
  });

  map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: "metric" }), "bottom-left");

  // Tạo dữ liệu GeoJSON cho từng lớp
  function buildStreetsGeoJSON() {
    return {
      type: "FeatureCollection",
      features: window.KOH_STREETS.map((s) => ({
        type: "Feature",
        properties: {
          id: s.id,
          name: s.name,
          district: s.district,
          range: s.range,
          marketPrice: s.marketPrice,
          statePrice: s.statePrice,
          ratio: Number((s.marketPrice / s.statePrice).toFixed(2))
        },
        geometry: {
          type: "LineString",
          coordinates: s.coords
        }
      }))
    };
  }

  function buildDistrictsGeoJSON() {
    return {
      type: "FeatureCollection",
      features: window.KOH_DISTRICTS.filter((d) => state.selectedDistricts.has(d.id)).map((d) => ({
        type: "Feature",
        properties: { id: d.id, name: d.name },
        geometry: { type: "Polygon", coordinates: [d.polygon] }
      }))
    };
  }

  function buildMetroLinesGeoJSON() {
    const lines = [];
    const stations = [];
    const seenStation = new Set();

    window.KOH_METRO_LINES.forEach((line) => {
      if (!state.selectedMetroLines.has(line.id)) return;
      lines.push({
        type: "Feature",
        properties: {
          id: line.id,
          name: line.name,
          code: line.code,
          color: line.color,
          dashed: line.dashed ? 1 : 0,
          status: line.status
        },
        geometry: {
          type: "LineString",
          coordinates: line.stations.map((st) => [st.lng, st.lat])
        }
      });
      line.stations.forEach((st) => {
        const key = `${st.name}_${st.line}`;
        if (seenStation.has(key)) return;
        seenStation.add(key);
        stations.push({
          type: "Feature",
          properties: {
            name: st.name,
            line: st.line,
            color: line.color
          },
          geometry: { type: "Point", coordinates: [st.lng, st.lat] }
        });
      });
    });

    return {
      lines: { type: "FeatureCollection", features: lines },
      stations: { type: "FeatureCollection", features: stations }
    };
  }

  function buildTodGeoJSON() {
    return {
      type: "FeatureCollection",
      features: state.showTod
        ? window.KOH_TOD_ZONES.map((z) => ({
            type: "Feature",
            properties: { id: z.id, name: z.name, status: z.status, areaHa: z.areaHa },
            geometry: { type: "Polygon", coordinates: [z.polygon] }
          }))
        : []
    };
  }

  function buildZoningGeoJSON() {
    const colorMap = Object.fromEntries(window.KOH_ZONING_CATEGORIES.map((c) => [c.key, c.color]));
    return {
      type: "FeatureCollection",
      features: window.KOH_ZONING_BLOCKS.map((b) => ({
        type: "Feature",
        properties: {
          id: b.id,
          code: b.code,
          name: b.name,
          category: b.category,
          color: colorMap[b.category] || "#ca8a04",
          district: b.district,
          far: b.far,
          density: b.density,
          maxFloors: b.maxFloors,
          areaM2: b.areaM2,
          edges: b.edges,
          label: `${b.code} · ${b.far} · ${b.density}`
        },
        geometry: { type: "Polygon", coordinates: [b.polygon] }
      }))
    };
  }

  function build3dGeoJSON() {
    return {
      type: "FeatureCollection",
      features: window.KOH_3D_PROJECTS.filter((p) => {
        if (state.mode === "3d") return p.type === "project" || state.show3dHouses;
        return state.show3dHouses && p.type === "house";
      }).map((p) => ({
        type: "Feature",
        properties: {
          id: p.id,
          name: p.name,
          address: p.address,
          summary: p.summary,
          height: p.height,
          baseHeight: p.baseHeight,
          color: p.color,
          type: p.type
        },
        geometry: { type: "Polygon", coordinates: [p.polygon] }
      }))
    };
  }

  function buildLowRatioPointsGeoJSON() {
    const sorted = [...window.KOH_STREETS]
      .sort((a, b) => a.marketPrice / a.statePrice - b.marketPrice / b.statePrice)
      .slice(0, 8);
    return {
      type: "FeatureCollection",
      features: sorted.map((s) => {
        const mid = s.coords[Math.floor(s.coords.length / 2)];
        return {
          type: "Feature",
          properties: {
            id: s.id,
            name: s.name,
            ratio: (s.marketPrice / s.statePrice).toFixed(1)
          },
          geometry: { type: "Point", coordinates: mid }
        };
      })
    };
  }

  // Nạp toàn bộ lớp dữ liệu lên MapLibre (gọi lúc tải lần đầu và khi đổi nền sáng/tối)
  function addAllLayers() {
    // 1. Ranh giới quận
    map.addSource("districts", { type: "geojson", data: buildDistrictsGeoJSON() });
    map.addLayer({
      id: "districts-fill",
      type: "fill",
      source: "districts",
      paint: { "fill-color": "#38bdf8", "fill-opacity": 0.08 }
    });
    map.addLayer({
      id: "districts-line",
      type: "line",
      source: "districts",
      paint: { "line-color": "#38bdf8", "line-width": 1.6, "line-dasharray": [3, 2], "line-opacity": 0.75 }
    });

    // 2. Vùng TOD
    map.addSource("tod-zones", { type: "geojson", data: buildTodGeoJSON() });
    map.addLayer({
      id: "tod-fill",
      type: "fill",
      source: "tod-zones",
      paint: { "fill-color": "#a855f7", "fill-opacity": 0.16 }
    });
    map.addLayer({
      id: "tod-line",
      type: "line",
      source: "tod-zones",
      paint: { "line-color": "#c084fc", "line-width": 2, "line-dasharray": [4, 3] }
    });
    map.addLayer({
      id: "tod-label",
      type: "symbol",
      source: "tod-zones",
      layout: {
        "text-field": ["get", "name"],
        "text-size": 11.5,
        "text-font": ["Noto Sans Bold"]
      },
      paint: {
        "text-color": "#e9d5ff",
        "text-halo-color": "#111315",
        "text-halo-width": 1.5
      }
    });

    // 3. Phân khu quy hoạch
    map.addSource("zoning-blocks", { type: "geojson", data: buildZoningGeoJSON() });
    map.addLayer({
      id: "zoning-fill",
      type: "fill",
      source: "zoning-blocks",
      paint: { "fill-color": ["get", "color"], "fill-opacity": 0.45 }
    });
    map.addLayer({
      id: "zoning-line",
      type: "line",
      source: "zoning-blocks",
      paint: { "line-color": ["get", "color"], "line-width": 1.8 }
    });
    map.addLayer({
      id: "zoning-label",
      type: "symbol",
      source: "zoning-blocks",
      layout: {
        "text-field": ["get", "label"],
        "text-size": 11,
        "text-font": ["Noto Sans Bold"]
      },
      paint: {
        "text-color": "#ffffff",
        "text-halo-color": "#111315",
        "text-halo-width": 1.4
      }
    });

    // 4. Bản đồ nhiệt tuyến đường giá đất
    map.addSource("streets", { type: "geojson", data: buildStreetsGeoJSON() });
    const priceColorExpr = [
      "interpolate",
      ["linear"],
      ["get", "marketPrice"],
      200, "#fde68a",
      350, "#fb923c",
      550, "#ef4444",
      750, "#ec4899",
      950, "#f472b6"
    ];
    map.addLayer({
      id: "streets-glow",
      type: "line",
      source: "streets",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": priceColorExpr,
        "line-width": ["interpolate", ["linear"], ["zoom"], 11, 8, 15, 16],
        "line-blur": 7,
        "line-opacity": 0.52
      }
    });
    map.addLayer({
      id: "streets-line",
      type: "line",
      source: "streets",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": priceColorExpr,
        "line-width": ["interpolate", ["linear"], ["zoom"], 11, 3.2, 15, 6.5],
        "line-opacity": 0.96
      }
    });

    // Vòng xanh tuyến hệ số thấp hơn
    map.addSource("low-ratio-points", { type: "geojson", data: buildLowRatioPointsGeoJSON() });
    map.addLayer({
      id: "low-ratio-ring",
      type: "circle",
      source: "low-ratio-points",
      paint: {
        "circle-radius": 14,
        "circle-color": "rgba(16, 185, 129, 0.22)",
        "circle-stroke-color": "#10b981",
        "circle-stroke-width": 2.4
      }
    });

    // 5. Tuyến & Ga Metro
    const metroData = buildMetroLinesGeoJSON();
    map.addSource("metro-lines", { type: "geojson", data: metroData.lines });
    map.addSource("metro-stations", { type: "geojson", data: metroData.stations });

    map.addLayer({
      id: "metro-glow",
      type: "line",
      source: "metro-lines",
      paint: {
        "line-color": ["get", "color"],
        "line-width": 9,
        "line-blur": 6,
        "line-opacity": 0.45
      }
    });
    map.addLayer({
      id: "metro-solid",
      type: "line",
      source: "metro-lines",
      filter: ["==", ["get", "dashed"], 0],
      paint: { "line-color": ["get", "color"], "line-width": 3.4 }
    });
    map.addLayer({
      id: "metro-dashed",
      type: "line",
      source: "metro-lines",
      filter: ["==", ["get", "dashed"], 1],
      paint: { "line-color": ["get", "color"], "line-width": 2.8, "line-dasharray": [3, 2.5] }
    });
    map.addLayer({
      id: "metro-stations-dot",
      type: "circle",
      source: "metro-stations",
      paint: {
        "circle-radius": 5,
        "circle-color": "#ffffff",
        "circle-stroke-color": ["get", "color"],
        "circle-stroke-width": 2.6
      }
    });
    map.addLayer({
      id: "metro-stations-label",
      type: "symbol",
      source: "metro-stations",
      minzoom: 11.4,
      layout: {
        "text-field": ["get", "name"],
        "text-size": 11,
        "text-offset": [0, 1.15],
        "text-anchor": "top",
        "text-font": ["Noto Sans Regular"]
      },
      paint: {
        "text-color": state.theme === "dark" ? "#f8fafc" : "#0f172a",
        "text-halo-color": state.theme === "dark" ? "#0f172a" : "#ffffff",
        "text-halo-width": 1.6
      }
    });

    // 6. Vòng đo khoảng cách ga Metro
    map.addSource("metro-measure-rings", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addSource("metro-measure-lines", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    map.addLayer({
      id: "measure-rings-fill",
      type: "fill",
      source: "metro-measure-rings",
      paint: { "fill-color": "#14b8a6", "fill-opacity": 0.08 }
    });
    map.addLayer({
      id: "measure-rings-line",
      type: "line",
      source: "metro-measure-rings",
      paint: { "line-color": "#14b8a6", "line-width": 1.6, "line-dasharray": [4, 3] }
    });
    map.addLayer({
      id: "measure-lines",
      type: "line",
      source: "metro-measure-lines",
      paint: { "line-color": "#5eead4", "line-width": 2.2, "line-dasharray": [3, 2] }
    });

    // 7. Mô hình khối 3D
    map.addSource("projects-3d", { type: "geojson", data: build3dGeoJSON() });
    map.addLayer({
      id: "projects-3d-extrusion",
      type: "fill-extrusion",
      source: "projects-3d",
      paint: {
        "fill-extrusion-color": ["get", "color"],
        "fill-extrusion-height": ["get", "height"],
        "fill-extrusion-base": ["get", "baseHeight"],
        "fill-extrusion-opacity": 0.88
      }
    });

    syncLayerVisibility();
    if (state.measurePoint) {
      renderMetroMeasurement(state.measurePoint[0], state.measurePoint[1]);
    }
  }

  function setVis(layerId, visible) {
    if (map.getLayer(layerId)) {
      map.setLayoutProperty(layerId, "visibility", visible ? "visible" : "none");
    }
  }

  function syncLayerVisibility() {
    const showPrice = state.mode === "price" || state.mode === "zoning";
    const showZoning = state.mode === "zoning";
    const show3d = state.mode === "3d" || state.show3dHouses;

    setVis("streets-glow", showPrice);
    setVis("streets-line", showPrice);
    setVis("low-ratio-ring", state.showLowRatio);

    setVis("districts-fill", state.showOverlayMaster);
    setVis("districts-line", state.showOverlayMaster);
    setVis("metro-glow", state.showOverlayMaster || state.mode === "metro");
    setVis("metro-solid", state.showOverlayMaster || state.mode === "metro");
    setVis("metro-dashed", state.showOverlayMaster || state.mode === "metro");
    setVis("metro-stations-dot", state.showOverlayMaster || state.mode === "metro");
    setVis("metro-stations-label", state.showOverlayMaster || state.mode === "metro");
    setVis("tod-fill", state.showOverlayMaster && state.showTod);
    setVis("tod-line", state.showOverlayMaster && state.showTod);
    setVis("tod-label", state.showOverlayMaster && state.showTod);

    setVis("zoning-fill", showZoning);
    setVis("zoning-line", showZoning);
    setVis("zoning-label", showZoning && state.showZoningLabels);

    setVis("projects-3d-extrusion", show3d);
    if (map.getSource("projects-3d")) {
      map.getSource("projects-3d").setData(build3dGeoJSON());
    }

    document.getElementById("orbitDock").classList.toggle("hidden", !(state.mode === "3d" || map.getPitch() > 20));
  }

  // Chuyển đổi chế độ bản đồ
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const metroHint = document.getElementById("metroHint");
    const contextDrawer = document.getElementById("contextDrawer");
    const sectionZoning = document.getElementById("sectionZoningControls");
    const section3dProj = document.getElementById("section3dProjects");

    metroHint.classList.toggle("hidden", mode !== "metro");

    if (mode === "zoning" || mode === "3d") {
      contextDrawer.classList.remove("hidden");
      sectionZoning.classList.toggle("hidden", mode !== "zoning");
      section3dProj.classList.toggle("hidden", mode !== "3d");
    } else {
      contextDrawer.classList.add("hidden");
    }

    if (mode === "3d") {
      clearMetroMeasurement();
      map.easeTo({ pitch: 58, bearing: -24, zoom: Math.max(map.getZoom(), 13.6), duration: 700 });
    } else {
      stopOrbit();
      if (map.getPitch() > 5) {
        map.easeTo({ pitch: 0, bearing: 0, duration: 500 });
      }
    }

    if (mode === "zoning" && map.getZoom() < 13.8) {
      map.easeTo({ center: [106.696, 10.779], zoom: 14.3, duration: 600 });
    }

    syncLayerVisibility();
  }

  // Tạo biểu đồ đường nhỏ (sparkline SVG)
  function buildSparkline(values) {
    const w = 96;
    const h = 24;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values
      .map((v, i) => {
        const x = (i / (values.length - 1)) * w;
        const y = h - 3 - ((v - min) / span) * (h - 6);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="#ef4444" stroke-width="2" points="${pts}" /></svg>`;
  }

  // Hiển thị thẻ thông tin tuyến đường khi bấm
  function showStreetPopup(street, lngLat) {
    if (state.activePopup) state.activePopup.remove();
    const ratio = (street.marketPrice / street.statePrice).toFixed(1);
    const html = `
      <div class="pop-title">${street.name}</div>
      <div class="pop-sub">${street.district} · ${street.range}</div>
      <div class="pop-price-big">${street.marketPrice.toLocaleString("vi-VN")} <span class="pop-price-unit">triệu / m² đất</span></div>
      <div class="pop-state-box">
        <div><strong>Bảng giá đất nhà nước (QĐ 79/2024):</strong> ${street.statePrice.toLocaleString("vi-VN")} tr/m²</div>
        <div>Giá tham khảo thị trường gấp <strong>${ratio} lần</strong> giá nhà nước</div>
      </div>
      <div class="pop-spark">
        <span>Biến động tham khảo gần đây</span>
        ${buildSparkline(street.trend)}
      </div>
      <div class="pop-actions">
        <button type="button" class="pop-btn primary" data-pop-metro="${lngLat.lng},${lngLat.lat}">Đo tới ga Metro</button>
        <button type="button" class="pop-btn" data-pop-est="${street.id}">Ước tính căn</button>
      </div>
    `;
    state.activePopup = new maplibregl.Popup({ maxWidth: "320px" })
      .setLngLat(lngLat)
      .setHTML(html)
      .addTo(map);

    saveHistory({
      id: street.id,
      name: street.name,
      district: street.district,
      marketPrice: street.marketPrice,
      center: street.coords[Math.floor(street.coords.length / 2)]
    });
  }

  // Hiển thị thẻ thông tin ô phố quy hoạch
  function showZoningPopup(props, lngLat) {
    if (state.activePopup) state.activePopup.remove();
    const cat = window.KOH_ZONING_CATEGORIES.find((c) => c.key === props.category);
    const html = `
      <div class="pop-title">${props.code} · ${props.name}</div>
      <div class="pop-sub">${props.district} · ${cat ? cat.label : "Quy hoạch"}</div>
      <div class="pop-state-box">
        <div><strong>Chỉ tiêu:</strong> ${props.far} · ${props.density} · ${props.maxFloors}</div>
        <div><strong>Diện tích ô phố:</strong> ~${Number(props.areaM2).toLocaleString("vi-VN")} m²</div>
        <div><strong>Kích thước cạnh ước tính:</strong> ${props.edges}</div>
      </div>
      <div class="pop-sub" style="margin-top:8px;margin-bottom:0">Thông số tham khảo từ định hướng quy hoạch TP.HCM. Số liệu pháp lý căn cứ theo sổ đỏ và trích lục chính thức.</div>
    `;
    state.activePopup = new maplibregl.Popup({ maxWidth: "320px" })
      .setLngLat(lngLat)
      .setHTML(html)
      .addTo(map);
  }

  // Hiển thị thẻ thông tin khối 3D
  function show3dPopup(props, lngLat) {
    if (state.activePopup) state.activePopup.remove();
    const html = `
      <div class="pop-title">${props.name}</div>
      <div class="pop-sub">${props.address}</div>
      <div class="pop-state-box">
        <div>${props.summary}</div>
        <div><strong>Chiều cao mô phỏng:</strong> ~${props.height} m</div>
      </div>
    `;
    state.activePopup = new maplibregl.Popup({ maxWidth: "300px" })
      .setLngLat(lngLat)
      .setHTML(html)
      .addTo(map);
  }

  // Đo khoảng cách tới các ga Metro gần nhất
  function clearMetroMeasurement() {
    state.measurePoint = null;
    state.measureMarkers.forEach((m) => m.remove());
    state.measureMarkers = [];
    if (map.getSource("metro-measure-rings")) {
      map.getSource("metro-measure-rings").setData({ type: "FeatureCollection", features: [] });
      map.getSource("metro-measure-lines").setData({ type: "FeatureCollection", features: [] });
    }
    document.getElementById("btnClearMetroMeasure").classList.add("hidden");
  }

  function renderMetroMeasurement(lng, lat) {
    clearMetroMeasurement();
    state.measurePoint = [lng, lat];
    document.getElementById("btnClearMetroMeasure").classList.remove("hidden");

    // 3 vòng tròn đồng tâm 300m, 500m, 1000m
    const ringFeatures = [300, 500, 1000].map((r) => ({
      type: "Feature",
      properties: { radius: r },
      geometry: { type: "Polygon", coordinates: [createCirclePolygon(lng, lat, r)] }
    }));
    map.getSource("metro-measure-rings").setData({ type: "FeatureCollection", features: ringFeatures });

    // Tìm 4 ga Metro gần nhất (loại trùng tên ga giao nhau)
    const allStations = [];
    const seen = new Set();
    window.KOH_METRO_LINES.forEach((line) => {
      line.stations.forEach((st) => {
        const key = `${st.name}`;
        if (seen.has(key)) return;
        seen.add(key);
        const dist = haversineMeters(lng, lat, st.lng, st.lat);
        allStations.push({ ...st, dist, color: line.color });
      });
    });
    allStations.sort((a, b) => a.dist - b.dist);
    const nearest = allStations.slice(0, 4);

    // Kẻ đường nối nét đứt
    const lineFeatures = nearest.map((st) => ({
      type: "Feature",
      properties: { dist: st.dist },
      geometry: { type: "LineString", coordinates: [[lng, lat], [st.lng, st.lat]] }
    }));
    map.getSource("metro-measure-lines").setData({ type: "FeatureCollection", features: lineFeatures });

    // Ghim tâm điểm đo
    const originEl = document.createElement("div");
    originEl.style.cssText = "width:14px;height:14px;border-radius:50%;background:#14b8a6;border:3px solid #fff;box-shadow:0 0 12px #14b8a6;";
    state.measureMarkers.push(new maplibregl.Marker({ element: originEl }).setLngLat([lng, lat]).addTo(map));

    // Thẻ nổi cho từng ga gần nhất
    nearest.forEach((st) => {
      const distText = st.dist >= 1000 ? `${(st.dist / 1000).toFixed(2)} km` : `${st.dist} m`;
      const walkMin = Math.max(1, Math.round(st.dist / 75));
      const card = document.createElement("div");
      card.className = "metro-measure-card";
      card.innerHTML = `${st.name} · ${distText}<small>Tuyến ${st.line} · ~${walkMin} phút đi bộ</small>`;
      const marker = new maplibregl.Marker({ element: card, anchor: "bottom", offset: [0, -8] })
        .setLngLat([st.lng, st.lat])
        .addTo(map);
      state.measureMarkers.push(marker);
    });
  }

  // Sự kiện bấm trên bản đồ
  map.on("load", () => {
    addAllLayers();
    setMode(state.mode);
    updateViewportRankings();
  });

  map.on("click", (e) => {
    if (state.mode === "metro") {
      renderMetroMeasurement(e.lngLat.lng, e.lngLat.lat);
      return;
    }

    // Ưu tiên kiểm tra bấm vào khối 3D
    if (map.getLayer("projects-3d-extrusion")) {
      const hit3d = map.queryRenderedFeatures(e.point, { layers: ["projects-3d-extrusion"] });
      if (hit3d.length) {
        show3dPopup(hit3d[0].properties, e.lngLat);
        return;
      }
    }

    // Kiểm tra bấm vào tuyến đường giá đất
    if (map.getLayer("streets-line")) {
      const hitStreet = map.queryRenderedFeatures(e.point, { layers: ["streets-line", "streets-glow"] });
      if (hitStreet.length) {
        const st = window.KOH_STREETS.find((x) => x.id === hitStreet[0].properties.id);
        if (st) {
          showStreetPopup(st, e.lngLat);
          return;
        }
      }
    }

    // Kiểm tra bấm vào ô phố quy hoạch
    if (state.mode === "zoning" && map.getLayer("zoning-fill")) {
      const hitZoning = map.queryRenderedFeatures(e.point, { layers: ["zoning-fill"] });
      if (hitZoning.length) {
        showZoningPopup(hitZoning[0].properties, e.lngLat);
        return;
      }
    }
  });

  // Đổi con trỏ chuột khi di qua tuyến đường / khối 3D
  ["streets-line", "zoning-fill", "projects-3d-extrusion"].forEach((layerId) => {
    map.on("mouseenter", layerId, () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", layerId, () => {
      map.getCanvas().style.cursor = "";
    });
  });

  map.on("moveend", () => {
    updateViewportRankings();
    document.getElementById("orbitDock").classList.toggle("hidden", !(state.mode === "3d" || map.getPitch() > 20));
  });

  // Xử lý nút bên trong Popup (ủy quyền sự kiện)
  document.addEventListener("click", (e) => {
    const metroBtn = e.target.closest("[data-pop-metro]");
    if (metroBtn) {
      const [lng, lat] = metroBtn.dataset.popMetro.split(",").map(Number);
      if (state.activePopup) state.activePopup.remove();
      setMode("metro");
      renderMetroMeasurement(lng, lat);
      return;
    }
    const estBtn = e.target.closest("[data-pop-est]");
    if (estBtn) {
      openEstimator(estBtn.dataset.popEst);
    }
  });

  // --- CẬP NHẬT GIAO DIỆN DANH SÁCH & BỘ LỌC ---

  function renderDistrictsList(query = "") {
    const norm = normalizeVi(query);
    const el = document.getElementById("districtList");
    const items = window.KOH_DISTRICTS.filter((d) => !norm || normalizeVi(d.name).includes(norm));
    el.innerHTML = items
      .map(
        (d) => `
      <label class="check-row">
        <span class="check-left">
          <input type="checkbox" data-district-id="${d.id}" ${state.selectedDistricts.has(d.id) ? "checked" : ""} />
          <span>${d.name}</span>
        </span>
        <button type="button" class="chip-btn" data-fly-district="${d.id}">Xem</button>
      </label>`
      )
      .join("");
  }

  function renderWardsList(query = "") {
    const norm = normalizeVi(query);
    const el = document.getElementById("wardList");
    const html = window.KOH_DISTRICTS.map((d) => {
      const wards = d.wards.filter((w) => !norm || normalizeVi(w).includes(norm) || normalizeVi(d.name).includes(norm));
      if (!wards.length) return "";
      return `
        <div class="ward-group">
          <div class="ward-group-head">
            <span>${d.name}</span>
            <small>${wards.length} phường</small>
          </div>
          <div class="ward-chips">
            ${wards.map((w) => `<button type="button" class="ward-chip" data-fly-district="${d.id}">${w}</button>`).join("")}
          </div>
        </div>`;
    }).join("");
    el.innerHTML = html || `<div class="muted" style="font-size:12.5px">Không tìm thấy phường phù hợp.</div>`;
  }

  function renderMetroLineList(query = "") {
    const norm = normalizeVi(query);
    const el = document.getElementById("metroLineList");
    const items = window.KOH_METRO_LINES.filter((m) => !norm || normalizeVi(m.name).includes(norm));
    el.innerHTML = items
      .map(
        (m) => `
      <label class="check-row">
        <span class="check-left">
          <input type="checkbox" data-metro-id="${m.id}" ${state.selectedMetroLines.has(m.id) ? "checked" : ""} />
          <span class="line-dot" style="background:${m.color}"></span>
          <span>${m.shortName}<br><small class="muted">${m.status} · ${m.stations.length} ga</small></span>
        </span>
      </label>`
      )
      .join("");
  }

  function renderZoningLegend() {
    document.getElementById("zoningLegendList").innerHTML = window.KOH_ZONING_CATEGORIES.map(
      (c) => `
      <div class="zoning-legend-item">
        <span class="zoning-swatch" style="background:${c.color}"></span>
        <span>${c.label}</span>
      </div>`
    ).join("");
  }

  function render3dLists() {
    const houses = window.KOH_3D_PROJECTS.filter((p) => p.type === "house");
    const projects = window.KOH_3D_PROJECTS.filter((p) => p.type === "project");

    document.getElementById("list3dHouses").innerHTML = houses
      .map(
        (h) => `
      <button type="button" class="compact-item" data-fly-3d="${h.id}">
        <div class="rank-top"><span>${h.name}</span></div>
        <div class="compact-sub">${h.summary}</div>
      </button>`
      )
      .join("");

    document.getElementById("list3dProjects").innerHTML = projects
      .map(
        (p) => `
      <button type="button" class="compact-item" data-fly-3d="${p.id}">
        <div class="rank-top"><span>${p.name}</span><small class="muted">${p.region}</small></div>
        <div class="compact-sub">${p.summary}</div>
      </button>`
      )
      .join("");
  }

  // Cập nhật Top 5 tuyến giá cao & tuyến hệ số thấp trong khung nhìn hiện tại
  function updateViewportRankings() {
    const bounds = map.getBounds();
    const inView = window.KOH_STREETS.filter((s) =>
      s.coords.some(([lng, lat]) => bounds.contains([lng, lat]))
    );
    const pool = inView.length >= 3 ? inView : window.KOH_STREETS;

    const topHigh = [...pool].sort((a, b) => b.marketPrice - a.marketPrice).slice(0, 5);
    const maxP = topHigh[0]?.marketPrice || 1000;
    document.getElementById("highPriceList").innerHTML = topHigh
      .map(
        (s) => `
      <button type="button" class="rank-item" data-fly-street="${s.id}">
        <div class="rank-top">
          <span>${s.name}</span>
          <span class="rank-price">${s.marketPrice} tr/m²</span>
        </div>
        <div class="rank-sub">${s.district} · Nhà nước ${s.statePrice} tr/m²</div>
        <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${Math.round((s.marketPrice / maxP) * 100)}%"></div></div>
      </button>`
      )
      .join("");

    const topLow = [...pool]
      .sort((a, b) => a.marketPrice / a.statePrice - b.marketPrice / b.statePrice)
      .slice(0, 5);
    document.getElementById("lowRatioList").innerHTML = topLow
      .map((s) => {
        const ratio = (s.marketPrice / s.statePrice).toFixed(1);
        const pct = Math.min(100, Math.round((Number(ratio) / 4) * 100));
        return `
      <button type="button" class="rank-item" data-fly-street="${s.id}">
        <div class="rank-top">
          <span>${s.name}</span>
          <span class="rank-price" style="color:#10b981">×${ratio} lần</span>
        </div>
        <div class="rank-sub">${s.district} · Tham khảo ${s.marketPrice} / Nhà nước ${s.statePrice} tr</div>
        <div class="rank-bar-bg"><div class="rank-bar-fill low" style="width:${pct}%"></div></div>
      </button>`;
      })
      .join("");
  }

  function renderHistoryList() {
    const el = document.getElementById("historyList");
    if (!state.history.length) {
      el.innerHTML = `<div class="muted" style="font-size:12.5px">Chưa có tuyến đường nào được xem. Bấm vào một tuyến đường phát sáng trên bản đồ để xem chi tiết.</div>`;
      return;
    }
    el.innerHTML = state.history
      .map(
        (h) => `
      <button type="button" class="compact-item" data-fly-street="${h.id}">
        <div class="rank-top"><span>${h.name}</span><span class="rank-price">${h.marketPrice} tr/m²</span></div>
        <div class="compact-sub">${h.district}</div>
      </button>`
      )
      .join("");
  }

  function renderLandmarksList() {
    document.getElementById("landmarkList").innerHTML = window.KOH_LANDMARKS.map(
      (lm) => `
      <button type="button" class="compact-item" data-fly-landmark="${lm.id}">
        <div class="rank-top"><span>${lm.name}</span><small class="muted">${lm.district}</small></div>
        <div class="compact-sub">${lm.desc}</div>
      </button>`
    ).join("");
  }

  function syncLandmarkMarkers() {
    state.landmarkMarkers.forEach((m) => m.remove());
    state.landmarkMarkers = [];
    if (!state.showLandmarks) return;
    window.KOH_LANDMARKS.forEach((lm) => {
      const pin = document.createElement("div");
      pin.style.cssText =
        "background:#f97316;color:#fff;font-size:11px;font-weight:700;padding:3px 7px;border-radius:999px;border:2px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.4);cursor:pointer;white-space:nowrap;";
      pin.textContent = lm.name;
      pin.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (state.activePopup) state.activePopup.remove();
        state.activePopup = new maplibregl.Popup({ maxWidth: "280px" })
          .setLngLat([lm.lng, lm.lat])
          .setHTML(`<div class="pop-title">${lm.name}</div><div class="pop-sub">${lm.district} · ${lm.category}</div><div style="font-size:12.5px;line-height:1.5">${lm.desc}</div>`)
          .addTo(map);
      });
      state.landmarkMarkers.push(new maplibregl.Marker({ element: pin }).setLngLat([lm.lng, lm.lat]).addTo(map));
    });
  }

  // --- TÌM KIẾM THÔNG MINH KHÔNG DẤU (Đ/đ -> d) ---
  function buildSearchIndex() {
    const idx = [];
    window.KOH_STREETS.forEach((s) =>
      idx.push({
        kind: "Đường",
        tagClass: "",
        title: s.name,
        sub: `${s.district} · ~${s.marketPrice} tr/m²`,
        norm: normalizeVi(`${s.name} ${s.district} ${s.wardGroup}`),
        action: () => flyToStreet(s.id)
      })
    );
    window.KOH_3D_PROJECTS.forEach((p) =>
      idx.push({
        kind: "3D",
        tagClass: "tag-3d",
        title: p.name,
        sub: p.address,
        norm: normalizeVi(`${p.name} ${p.address} ${p.region}`),
        action: () => flyTo3d(p.id)
      })
    );
    const seenSt = new Set();
    window.KOH_METRO_LINES.forEach((line) =>
      line.stations.forEach((st) => {
        if (seenSt.has(st.name)) return;
        seenSt.add(st.name);
        idx.push({
          kind: `Metro ${st.line}`,
          tagClass: "tag-metro",
          title: st.name,
          sub: line.shortName,
          norm: normalizeVi(`${st.name} ${line.name}`),
          action: () => {
            map.flyTo({ center: [st.lng, st.lat], zoom: 15.2, duration: 750 });
          }
        });
      })
    );
    window.KOH_LANDMARKS.forEach((lm) =>
      idx.push({
        kind: "Điểm đến",
        tagClass: "",
        title: lm.name,
        sub: `${lm.district} · ${lm.category}`,
        norm: normalizeVi(`${lm.name} ${lm.district}`),
        action: () => flyToLandmark(lm.id)
      })
    );
    return idx;
  }

  const searchIndex = buildSearchIndex();
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const btnClearSearch = document.getElementById("btnClearSearch");

  function handleSearch() {
    const q = normalizeVi(searchInput.value);
    btnClearSearch.classList.toggle("hidden", !searchInput.value);
    if (!q) {
      searchResults.classList.add("hidden");
      return;
    }
    const matches = searchIndex.filter((item) => item.norm.includes(q)).slice(0, 10);
    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-item"><span class="search-item-sub">Không tìm thấy địa điểm khớp với "${searchInput.value}".</span></div>`;
    } else {
      searchResults.innerHTML = matches
        .map(
          (m, i) => `
        <button type="button" class="search-item" data-search-idx="${i}">
          <div>
            <div class="search-item-title">${m.title}</div>
            <div class="search-item-sub">${m.sub}</div>
          </div>
          <span class="search-tag ${m.tagClass}">${m.kind}</span>
        </button>`
        )
        .join("");
      searchResults._matches = matches;
    }
    searchResults.classList.remove("hidden");
  }

  searchInput.addEventListener("input", handleSearch);
  searchInput.addEventListener("focus", handleSearch);
  btnClearSearch.addEventListener("click", () => {
    searchInput.value = "";
    handleSearch();
    searchInput.focus();
  });
  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-search-idx]");
    if (!item || !searchResults._matches) return;
    const picked = searchResults._matches[Number(item.dataset.searchIdx)];
    if (picked) picked.action();
    searchResults.classList.add("hidden");
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#searchWrap")) searchResults.classList.add("hidden");
  });

  // --- HÀM BAY TỚI ĐỐI TƯỢNG ---
  function flyToStreet(id) {
    const st = window.KOH_STREETS.find((x) => x.id === id);
    if (!st) return;
    const mid = st.coords[Math.floor(st.coords.length / 2)];
    map.flyTo({ center: mid, zoom: 15.2, duration: 800 });
    showStreetPopup(st, { lng: mid[0], lat: mid[1] });
  }

  function flyTo3d(id) {
    const p = window.KOH_3D_PROJECTS.find((x) => x.id === id);
    if (!p) return;
    if (p.type === "house") {
      state.show3dHouses = true;
      document.getElementById("toggle3dHouses").checked = true;
      document.getElementById("list3dHouses").classList.remove("hidden");
    }
    setMode("3d");
    map.flyTo({ center: p.center, zoom: 16.2, pitch: 62, bearing: -28, duration: 900 });
    show3dPopup(p, { lng: p.center[0], lat: p.center[1] });
  }

  function flyToLandmark(id) {
    const lm = window.KOH_LANDMARKS.find((x) => x.id === id);
    if (!lm) return;
    state.showLandmarks = true;
    document.getElementById("toggleLandmarks").checked = true;
    syncLandmarkMarkers();
    map.flyTo({ center: [lm.lng, lm.lat], zoom: 15.6, duration: 800 });
  }

  // --- CÔNG CỤ ƯỚC TÍNH GIÁ NHÀ NHANH ---
  function initEstimator() {
    const sel = document.getElementById("estStreet");
    sel.innerHTML = window.KOH_STREETS.map(
      (s) => `<option value="${s.id}">${s.name} (${s.district}) — ${s.marketPrice} tr/m²</option>`
    ).join("");
    ["estStreet", "estArea", "estPosition", "estFloors"].forEach((id) => {
      document.getElementById(id).addEventListener("input", computeEstimate);
    });
    computeEstimate();
  }

  function computeEstimate() {
    const st = window.KOH_STREETS.find((x) => x.id === document.getElementById("estStreet").value) || window.KOH_STREETS[0];
    const area = Math.max(10, Number(document.getElementById("estArea").value) || 80);
    const pos = Number(document.getElementById("estPosition").value) || 1;
    const floors = Math.max(0, Number(document.getElementById("estFloors").value) || 0);

    const landUnit = Math.round(st.marketPrice * pos);
    const landTotal = (landUnit * area) / 1000; // tỷ đồng
    const buildTotal = (area * floors * 8) / 1000; // tỷ đồng (~8 tr/m2 sàn)
    const total = landTotal + buildTotal;

    document.getElementById("estResult").innerHTML = `
      <div style="font-size:12px;margin-bottom:4px">Tổng giá trị ước tính tham khảo</div>
      <div style="font-size:24px;font-weight:700">${total.toFixed(2)} tỷ đồng</div>
      <div style="font-size:12px;margin-top:4px">
        Đất (~${landUnit} tr/m²): <strong>${landTotal.toFixed(2)} tỷ</strong> · Xây dựng (${floors} tầng): <strong>${buildTotal.toFixed(2)} tỷ</strong>
      </div>`;
  }

  function openEstimator(streetId) {
    if (streetId) {
      document.getElementById("estStreet").value = streetId;
      computeEstimate();
    }
    document.getElementById("estimatorModal").classList.remove("hidden");
  }

  // --- XOAY 360° & ĐIỀU KHIỂN BẢN ĐỒ ---
  function stopOrbit() {
    if (state.orbitTimer) {
      cancelAnimationFrame(state.orbitTimer);
      state.orbitTimer = null;
      document.getElementById("btnOrbit360").classList.remove("active");
    }
  }

  function toggleOrbit() {
    if (state.orbitTimer) {
      stopOrbit();
      return;
    }
    document.getElementById("btnOrbit360").classList.add("active");
    const step = () => {
      map.rotateTo((map.getBearing() + 0.35) % 360, { duration: 0 });
      state.orbitTimer = requestAnimationFrame(step);
    };
    state.orbitTimer = requestAnimationFrame(step);
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add("hidden"), 2600);
  }

  function shareCurrentView() {
    const c = map.getCenter();
    const params = new URLSearchParams({
      lat: c.lat.toFixed(5),
      lng: c.lng.toFixed(5),
      z: map.getZoom().toFixed(2),
      p: Math.round(map.getPitch()),
      b: Math.round(map.getBearing()),
      m: state.mode
    });
    const url = `${window.location.origin}${window.location.pathname}#${params.toString()}`;
    window.history.replaceState(null, "", `#${params.toString()}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast("Đã sao chép liên kết góc nhìn hiện tại!"),
        () => showToast("Đã cập nhật liên kết trên thanh địa chỉ.")
      );
    } else {
      showToast("Đã cập nhật liên kết trên thanh địa chỉ.");
    }
  }

  // --- GẮN TOÀN BỘ SỰ KIỆN GIAO DIỆN ---
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  document.getElementById("btnResetView").addEventListener("click", (e) => {
    e.preventDefault();
    stopOrbit();
    map.flyTo({ center: INITIAL_CENTER, zoom: INITIAL_ZOOM, pitch: 0, bearing: 0, duration: 750 });
  });

  document.getElementById("btnClearMetroMeasure").addEventListener("click", clearMetroMeasurement);

  document.getElementById("btnCollapseContext").addEventListener("click", () => {
    document.getElementById("contextDrawer").classList.add("hidden");
  });

  document.getElementById("toggle3dHouses").addEventListener("change", (e) => {
    state.show3dHouses = e.target.checked;
    document.getElementById("list3dHouses").classList.toggle("hidden", !state.show3dHouses);
    if (state.show3dHouses && map.getPitch() < 30) {
      map.easeTo({ pitch: 52, duration: 500 });
    }
    syncLayerVisibility();
  });

  document.getElementById("toggleZoningLabels").addEventListener("change", (e) => {
    state.showZoningLabels = e.target.checked;
    syncLayerVisibility();
  });

  // Thẻ thông tin bên phải
  const infoDrawer = document.getElementById("infoDrawer");
  const btnToggleInfoDrawer = document.getElementById("btnToggleInfoDrawer");

  document.querySelectorAll(".info-tab-item").forEach((item) => {
    item.querySelector(".info-tab-btn").addEventListener("click", () => {
      const tab = item.dataset.tab;
      document.querySelectorAll(".info-tab-item").forEach((x) => x.classList.remove("active"));
      item.classList.add("active");
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      document.getElementById(`pane-${tab}`).classList.add("active");
      infoDrawer.classList.remove("hidden");
      btnToggleInfoDrawer.classList.remove("collapsed");
    });
  });

  btnToggleInfoDrawer.addEventListener("click", () => {
    const collapsed = infoDrawer.classList.toggle("hidden");
    btnToggleInfoDrawer.classList.toggle("collapsed", collapsed);
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".sub-pane").forEach((p) => p.classList.remove("active"));
      document.getElementById(`sub-${btn.dataset.areaSub}`).classList.add("active");
    });
  });

  document.getElementById("toggleOverlayMaster").addEventListener("change", (e) => {
    state.showOverlayMaster = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById("toggleLowRatio").addEventListener("change", (e) => {
    state.showLowRatio = e.target.checked;
    syncLayerVisibility();
  });

  document.getElementById("toggleLandmarks").addEventListener("change", (e) => {
    state.showLandmarks = e.target.checked;
    syncLandmarkMarkers();
  });

  document.getElementById("toggleTodZones").addEventListener("change", (e) => {
    state.showTod = e.target.checked;
    if (map.getSource("tod-zones")) map.getSource("tod-zones").setData(buildTodGeoJSON());
    syncLayerVisibility();
  });

  document.getElementById("filterDistrict").addEventListener("input", (e) => renderDistrictsList(e.target.value));
  document.getElementById("filterWard").addEventListener("input", (e) => renderWardsList(e.target.value));
  document.getElementById("filterMetro").addEventListener("input", (e) => renderMetroLineList(e.target.value));

  document.getElementById("btnSelectCoreDistricts").addEventListener("click", () => {
    state.selectedDistricts = new Set(window.KOH_DISTRICTS.filter((d) => d.core).map((d) => d.id));
    renderDistrictsList(document.getElementById("filterDistrict").value);
    if (map.getSource("districts")) map.getSource("districts").setData(buildDistrictsGeoJSON());
  });

  document.getElementById("btnSelectAllDistricts").addEventListener("click", () => {
    const allSelected = state.selectedDistricts.size === window.KOH_DISTRICTS.length;
    state.selectedDistricts = allSelected ? new Set() : new Set(window.KOH_DISTRICTS.map((d) => d.id));
    renderDistrictsList(document.getElementById("filterDistrict").value);
    if (map.getSource("districts")) map.getSource("districts").setData(buildDistrictsGeoJSON());
  });

  document.getElementById("btnSelectAllMetro").addEventListener("click", () => {
    const allSelected = state.selectedMetroLines.size === window.KOH_METRO_LINES.length;
    state.selectedMetroLines = allSelected ? new Set() : new Set(window.KOH_METRO_LINES.map((m) => m.id));
    renderMetroLineList(document.getElementById("filterMetro").value);
    const md = buildMetroLinesGeoJSON();
    if (map.getSource("metro-lines")) {
      map.getSource("metro-lines").setData(md.lines);
      map.getSource("metro-stations").setData(md.stations);
    }
  });

  document.getElementById("btnClearHistory").addEventListener("click", () => {
    state.history = [];
    localStorage.removeItem("koh_map_history");
    renderHistoryList();
  });

  // Ủy quyền sự kiện cho danh sách quận, metro, giá cao, 3D, điểm đến
  document.addEventListener("change", (e) => {
    const distCb = e.target.closest("[data-district-id]");
    if (distCb) {
      const id = distCb.dataset.districtId;
      if (distCb.checked) state.selectedDistricts.add(id);
      else state.selectedDistricts.delete(id);
      if (map.getSource("districts")) map.getSource("districts").setData(buildDistrictsGeoJSON());
      return;
    }
    const metroCb = e.target.closest("[data-metro-id]");
    if (metroCb) {
      const id = metroCb.dataset.metroId;
      if (metroCb.checked) state.selectedMetroLines.add(id);
      else state.selectedMetroLines.delete(id);
      const md = buildMetroLinesGeoJSON();
      if (map.getSource("metro-lines")) {
        map.getSource("metro-lines").setData(md.lines);
        map.getSource("metro-stations").setData(md.stations);
      }
    }
  });

  document.addEventListener("click", (e) => {
    const flyDist = e.target.closest("[data-fly-district]");
    if (flyDist) {
      const d = window.KOH_DISTRICTS.find((x) => x.id === flyDist.dataset.flyDistrict);
      if (d) {
        state.selectedDistricts.add(d.id);
        renderDistrictsList(document.getElementById("filterDistrict").value);
        if (map.getSource("districts")) map.getSource("districts").setData(buildDistrictsGeoJSON());
        map.flyTo({ center: d.center, zoom: d.zoom, duration: 750 });
      }
      return;
    }
    const flySt = e.target.closest("[data-fly-street]");
    if (flySt) {
      flyToStreet(flySt.dataset.flyStreet);
      return;
    }
    const fly3d = e.target.closest("[data-fly-3d]");
    if (fly3d) {
      flyTo3d(fly3d.dataset.fly3d);
      return;
    }
    const flyLm = e.target.closest("[data-fly-landmark]");
    if (flyLm) {
      flyToLandmark(flyLm.dataset.flyLandmark);
    }
  });

  // Cụm nút điều khiển góc dưới phải
  document.getElementById("btnZoomIn").addEventListener("click", () => map.zoomIn({ duration: 250 }));
  document.getElementById("btnZoomOut").addEventListener("click", () => map.zoomOut({ duration: 250 }));
  document.getElementById("btnCompass").addEventListener("click", () => {
    stopOrbit();
    map.easeTo({ bearing: 0, pitch: 0, duration: 450 });
  });
  document.getElementById("btnRotateLeft").addEventListener("click", () => {
    stopOrbit();
    map.easeTo({ bearing: map.getBearing() - 35, duration: 350 });
  });
  document.getElementById("btnRotateRight").addEventListener("click", () => {
    stopOrbit();
    map.easeTo({ bearing: map.getBearing() + 35, duration: 350 });
  });
  document.getElementById("btnOrbit360").addEventListener("click", toggleOrbit);
  document.getElementById("btnShareView").addEventListener("click", shareCurrentView);

  document.getElementById("btnToggleTheme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("iconSun").classList.toggle("hidden", state.theme === "light");
    document.getElementById("iconMoon").classList.toggle("hidden", state.theme === "dark");
    map.once("style.load", () => {
      addAllLayers();
    });
    map.setStyle(getBasemapStyleUrl(state.theme), { diff: false });
  });

  document.getElementById("btnLocate").addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast("Trình duyệt không hỗ trợ định vị GPS.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        map.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 15.2, duration: 900 });
        showToast("Đã di chuyển tới vị trí hiện tại.");
      },
      () => showToast("Không thể lấy vị trí (vui lòng cấp quyền định vị).")
    );
  });

  // Hộp thoại & Menu
  document.getElementById("btnOpenAbout").addEventListener("click", () => {
    document.getElementById("aboutModal").classList.remove("hidden");
  });
  document.getElementById("btnOpenEstimator").addEventListener("click", () => openEstimator());
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => document.getElementById(btn.dataset.closeModal).classList.add("hidden"));
  });
  document.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", (e) => {
      if (e.target === bd) bd.classList.add("hidden");
    });
  });

  const menuBackdrop = document.getElementById("menuBackdrop");
  document.getElementById("btnOpenMenu").addEventListener("click", () => menuBackdrop.classList.remove("hidden"));
  document.getElementById("btnCloseMenu").addEventListener("click", () => menuBackdrop.classList.add("hidden"));
  menuBackdrop.addEventListener("click", (e) => {
    if (e.target === menuBackdrop) menuBackdrop.classList.add("hidden");
  });
  document.querySelectorAll("[data-jump-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.dataset.jumpMode);
      menuBackdrop.classList.add("hidden");
    });
  });
  document.getElementById("menuEstimatorBtn").addEventListener("click", () => {
    menuBackdrop.classList.add("hidden");
    openEstimator();
  });
  document.getElementById("menuAboutBtn").addEventListener("click", () => {
    menuBackdrop.classList.add("hidden");
    document.getElementById("aboutModal").classList.remove("hidden");
  });
  document.getElementById("menuShareBtn").addEventListener("click", () => {
    menuBackdrop.classList.add("hidden");
    shareCurrentView();
  });

  // Tự thu gọn ngăn kéo thông tin trên màn hình điện thoại để nhìn rõ bản đồ
  function syncMobileDrawer() {
    if (window.innerWidth <= 767) {
      infoDrawer.classList.add("hidden");
      btnToggleInfoDrawer.classList.add("collapsed");
    }
  }
  syncMobileDrawer();
  window.addEventListener("resize", syncMobileDrawer);

  // Khởi tạo giao diện ban đầu
  renderDistrictsList();
  renderWardsList();
  renderMetroLineList();
  renderZoningLegend();
  render3dLists();
  renderHistoryList();
  renderLandmarksList();
  initEstimator();
})();
