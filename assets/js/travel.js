/* =========================================================
   Anvirnxy · 旅行页（hobbies/travel.html）
   矢量世界地图（大陆底图 + 到访国 / 愿望地填色）+ 标记 + 筛选 + 缩放拖拽
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const T = SITE.travel || {};
  const visited = Array.isArray(T.visited) ? T.visited : [];
  const wishlist = Array.isArray(T.wishlist) ? T.wishlist : [];
  if (!visited.length && !wishlist.length) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- 地图投影（等距圆柱） ---------- */
  const W = 1000, H = 560, LAT_TOP = 84, LAT_BOT = -58;
  const proj = (lat, lon) => ({
    x: (lon + 180) / 360 * W,
    y: (LAT_TOP - lat) / (LAT_TOP - LAT_BOT) * H
  });

  /* =========================================================
     地图几何（经度, 纬度）—— 手绘简化轮廓，风格化用途
     ========================================================= */

  /* 底图：未到访的大陆 / 岛屿 */
  const BASE_LAND = [
    /* 北美洲 */
    [[-168,66],[-165,60],[-155,58],[-140,60],[-133,55],[-124,49],[-124,42],[-117,33],[-110,23],[-105,20],[-97,16],[-92,15],[-88,16],[-83,9],[-78,8],[-80,15],[-88,21],[-97,22],[-97,26],[-90,29],[-83,29],[-81,25],[-80,32],[-75,36],[-70,42],[-60,47],[-56,52],[-64,60],[-78,62],[-95,68],[-110,69],[-125,70],[-140,70],[-156,71],[-168,66]],
    /* 格陵兰 */
    [[-45,83],[-22,82],[-18,76],[-22,70],[-42,60],[-50,62],[-55,68],[-60,76],[-58,82],[-45,83]],
    /* 南美洲 */
    [[-81,8],[-75,11],[-62,11],[-52,5],[-50,0],[-44,-2],[-35,-5],[-39,-13],[-48,-25],[-58,-35],[-62,-40],[-65,-45],[-68,-52],[-72,-54],[-75,-48],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-6],[-80,2],[-81,8]],
    /* 欧洲大陆 */
    [[-9,43],[-9,37],[-5,36],[0,39],[3,42],[8,44],[13,38],[16,40],[19,40],[24,41],[27,40],[29,41],[35,45],[40,47],[48,47],[55,52],[60,56],[66,62],[70,68],[60,70],[40,68],[30,70],[25,71],[20,69],[12,66],[5,60],[8,57],[10,54],[4,52],[-2,50],[-5,48],[-9,43]],
    /* 英国 */
    [[-5,50],[-6,53],[-5,55],[-6,58],[-3,58],[0,53],[1,51],[-5,50]],
    /* 爱尔兰 */
    [[-10,52],[-10,55],[-6,55],[-6,52],[-10,52]],
    /* 冰岛 */
    [[-24,64],[-22,66],[-14,66],[-13,64],[-22,63],[-24,64]],
    /* 亚洲大陆 */
    [[27,40],[30,42],[36,42],[45,40],[50,37],[55,38],[60,37],[62,35],[68,32],[70,28],[72,24],[72,20],[75,15],[78,8],[80,10],[80,15],[85,20],[90,22],[93,20],[95,16],[98,10],[102,1],[104,10],[107,10],[109,15],[108,21],[112,22],[118,24],[122,30],[122,37],[126,40],[129,42],[131,45],[136,48],[140,53],[143,58],[150,60],[160,62],[170,66],[180,68],[170,70],[150,72],[130,73],[110,74],[90,73],[75,72],[60,70],[55,68],[50,66],[40,66],[33,68],[30,70],[25,71],[20,69],[30,60],[40,50],[35,45],[27,40]],
    /* 马达加斯加 */
    [[44,-16],[49,-13],[50,-19],[47,-25],[44,-22],[44,-16]],
    /* 新西兰 */
    [[173,-35],[178,-38],[174,-41],[172,-43],[167,-46],[166,-45],[170,-42],[173,-35]],
    /* 巴布亚新几内亚 */
    [[141,-3],[150,-6],[150,-10],[143,-9],[141,-3]],
    /* 菲律宾 */
    [[120,18],[124,18],[126,10],[122,6],[120,12],[120,18]]
  ];

  /* 到访国家的填色形状（按国家代码） */
  const COUNTRY_SHAPES = {
    CN: [
      [[73,39],[80,45],[90,47],[96,42],[105,42],[112,45],[120,50],[125,53],[130,48],[135,48],[131,43],[124,40],[122,37],[121,32],[122,30],[120,26],[117,24],[110,21],[108,21],[106,22],[100,21],[97,24],[92,28],[85,28],[80,32],[76,36],[73,39]]
    ],
    CA: [
      [[-140,60],[-128,70],[-110,70],[-95,73],[-80,73],[-62,68],[-56,52],[-66,45],[-70,42],[-80,42],[-83,45],[-89,48],[-95,49],[-100,49],[-115,49],[-124,49],[-133,55],[-140,60]],
      [[-80,73],[-64,70],[-62,64],[-72,62],[-80,68],[-80,73]]
    ],
    AU: [
      [[113,-22],[114,-34],[118,-35],[129,-32],[138,-35],[141,-38],[147,-38],[150,-37],[153,-28],[146,-19],[142,-11],[136,-12],[130,-11],[125,-14],[122,-18],[113,-22]],
      [[145,-41],[148,-41],[147,-43],[145,-43],[145,-41]]
    ],
    MY: [
      [[100,6.5],[103,5.5],[104,2],[103.5,1.3],[101,2.8],[100,6.5]]
    ],
    ID: [
      [[95,5.5],[98,2],[104,-5.5],[102,-6.5],[97,1.5],[95,5.5]],
      [[105,-6],[114,-7.5],[114,-8.8],[105,-7.2],[105,-6]],
      [[109,1.5],[113,3.5],[117,4.5],[119,1],[117,-3.5],[110,-3.5],[109,1.5]],
      [[119,1],[125,1.5],[125,-4],[120,-5.5],[119,-2],[119,1]],
      [[131,-1],[141,-2.5],[141,-9],[134,-8],[131,-4],[131,-1]]
    ],
    VN: [
      [[102,22.5],[106,23],[108,21.5],[109,16],[109,11],[106,8.8],[105,9.5],[107,14],[104.5,18.5],[102,22.5]]
    ],
    TH: [
      [[98,19.5],[101,20],[103,18],[105.5,15.5],[105,12],[102.5,12],[101,6.5],[100,6.5],[99,10],[98,14],[98,19.5]]
    ],
    JP: [
      [[140,41],[142,40],[141,36],[140,35],[136,34],[132,34],[131,35],[134,36],[137,37],[139,39],[140,41]],
      [[140,45.5],[145,44],[145,42],[141,42],[140,45.5]],
      [[130,33.5],[132,33],[132,31],[130,31],[130,33.5]]
    ],
    KR: [
      [[126,38],[129,38],[129,35],[127,34.3],[126,35.5],[126,38]]
    ],
    IT: [
      [[7,45],[12,46],[13,45],[12,42],[16,40],[18,40],[17,39],[15,38],[16,38],[13,38],[12,42],[10,44],[8,44],[7,45]],
      [[12,38],[15,38],[15,37],[12,37]],
      [[8,41],[10,41],[9.5,39],[8.5,39],[8,41]]
    ],
    FR: [
      [[-4,48],[-1,49.5],[2,51],[5,49.5],[8,49],[7,44],[4,43],[3,42.5],[0,42.5],[-1,43],[-2,43.5],[-1,46],[-4,48]],
      [[8.5,43],[9.5,43],[9.3,41.5],[8.7,41.5],[8.5,43]]
    ],
    DE: [
      [[6,51],[7,54],[10,55],[14,54],[15,51],[13,49],[12,48],[10,47.5],[8,48],[7,49],[6,51]]
    ],
    CH: [
      [[6,46],[6.5,47.6],[9,47.6],[10.5,46.8],[10,46],[8,46],[6,46]]
    ],
    AT: [
      [[9.5,47.5],[12,48.5],[15,49],[17,48.5],[16.5,47],[15,46.5],[13,46.5],[11,46.8],[9.5,47.5]]
    ],
    BE: [
      [[2.5,51],[5,51.5],[6,50.5],[6,49.5],[4,49.6],[2.5,50],[2.5,51]]
    ],
    NL: [
      [[3.5,51.5],[5,53.5],[7,53.3],[7,52],[6,51.2],[4,51.3],[3.5,51.5]]
    ],
    LK: [
      [[80,9.5],[82,8],[81,6],[80,6],[79.8,8],[80,9.5]]
    ]
  };

  /* 愿望清单的填色形状（按愿望 id） */
  const WISH_SHAPES = {
    nordics: [
      [[5,58],[5,62],[12,65],[15,69],[21,70],[25,71],[30,70],[31,66],[30,60],[24,60],[21,56],[12,56],[10,59],[5,58]],
      [[8,55],[10,58],[13,57],[13,55],[10,54.5],[8,55]]
    ],
    africa: [
      [[-17,15],[-16,22],[-10,31],[0,36],[10,37],[12,33],[25,32],[33,31],[35,25],[43,12],[51,12],[48,5],[41,-2],[40,-10],[35,-20],[32,-26],[28,-33],[20,-35],[18,-30],[13,-20],[11,-5],[9,4],[3,6],[-5,5],[-10,6],[-14,10],[-17,15]]
    ]
  };

  /* 其他未到访国家的可点击轮廓（手绘简化形状） */
  const OTHER_SHAPES = [
    { name: "美国", en: "United States", continent: "北美洲", polys: [
      [[-124,49],[-95,49],[-89,48],[-83,45],[-80,42],[-75,36],[-81,31],[-80,25],[-83,29],[-89,30],[-97,26],[-100,29],[-106,31.8],[-111,31.3],[-117,32.5],[-124,42],[-124,49]],
      [[-168,66],[-165,60],[-155,58],[-140,60],[-141,70],[-156,71],[-168,66]]
    ]},
    { name: "墨西哥", en: "Mexico", continent: "北美洲", polys: [
      [[-117,32.5],[-111,31.3],[-106,31.8],[-100,29],[-97,26],[-97,22],[-92,18],[-88,21],[-87,21],[-88,16],[-92,15],[-97,16],[-105,20],[-110,23],[-114,28],[-117,32.5]]
    ]},
    { name: "格陵兰（丹麦）", en: "Greenland", continent: "北美洲", polys: [
      [[-45,83],[-22,82],[-18,76],[-22,70],[-42,60],[-50,62],[-55,68],[-60,76],[-58,82],[-45,83]]
    ]},
    { name: "巴西", en: "Brazil", continent: "南美洲", polys: [
      [[-50,0],[-44,-2],[-35,-5],[-39,-13],[-48,-25],[-53,-33],[-57,-30],[-58,-20],[-60,-15],[-65,-10],[-70,-8],[-73,-7],[-70,0],[-60,4],[-52,5],[-50,0]]
    ]},
    { name: "阿根廷", en: "Argentina", continent: "南美洲", polys: [
      [[-65,-22],[-62,-40],[-65,-45],[-68,-52],[-72,-54],[-73,-48],[-71,-40],[-69,-30],[-65,-22]]
    ]},
    { name: "智利", en: "Chile", continent: "南美洲", polys: [
      [[-70,-18],[-68,-22],[-70,-30],[-71,-40],[-73,-48],[-75,-48],[-73,-40],[-71,-30],[-70,-18]]
    ]},
    { name: "秘鲁", en: "Peru", continent: "南美洲", polys: [
      [[-81,-6],[-76,-14],[-70,-18],[-69,-10],[-73,-3],[-79,-3],[-81,-6]]
    ]},
    { name: "哥伦比亚", en: "Colombia", continent: "南美洲", polys: [
      [[-79,-3],[-73,-3],[-69,-1],[-67,2],[-72,8],[-77,8],[-79,2],[-79,-3]]
    ]},
    { name: "委内瑞拉", en: "Venezuela", continent: "南美洲", polys: [
      [[-73,-3],[-69,-1],[-67,2],[-62,5],[-60,8],[-67,8],[-72,10],[-73,6],[-73,-3]]
    ]},
    { name: "玻利维亚", en: "Bolivia", continent: "南美洲", polys: [
      [[-69,-10],[-65,-10],[-60,-15],[-58,-20],[-62,-22],[-67,-22],[-69,-18],[-69,-10]]
    ]},
    { name: "英国", en: "United Kingdom", continent: "欧洲", polys: [
      [[-5,50],[-6,53],[-5,55],[-6,58],[-3,58],[0,53],[1,51],[-5,50]]
    ]},
    { name: "爱尔兰", en: "Ireland", continent: "欧洲", polys: [
      [[-10,52],[-10,55],[-6,55],[-6,52],[-10,52]]
    ]},
    { name: "冰岛", en: "Iceland", continent: "欧洲", polys: [
      [[-24,64],[-22,66],[-14,66],[-13,64],[-22,63],[-24,64]]
    ]},
    { name: "西班牙", en: "Spain", continent: "欧洲", polys: [
      [[-9,43],[-9,37],[-5,36],[-2,36],[0,39],[3,42],[3,43.5],[-2,43.4],[-9,43]]
    ]},
    { name: "葡萄牙", en: "Portugal", continent: "欧洲", polys: [
      [[-9,43],[-9,37],[-7,37],[-6.5,41],[-8,42],[-9,43]]
    ]},
    { name: "波兰", en: "Poland", continent: "欧洲", polys: [
      [[14,54],[19,55],[23,54],[24,50],[22,49],[19,49],[15,51],[14,54]]
    ]},
    { name: "乌克兰", en: "Ukraine", continent: "欧洲", polys: [
      [[22,52],[30,52],[37,50],[40,48],[38,46],[34,46],[30,46],[28,48],[22,49],[22,52]]
    ]},
    { name: "希腊", en: "Greece", continent: "欧洲", polys: [
      [[20,40],[24,41],[26,40],[25,36],[22,36],[20,39],[20,40]]
    ]},
    { name: "俄罗斯", en: "Russia", continent: "亚洲", polys: [
      [[28,60],[30,70],[60,70],[90,73],[110,74],[130,73],[150,72],[170,70],[180,68],[170,66],[160,62],[150,60],[143,58],[140,53],[136,48],[131,45],[130,43],[125,45],[120,50],[115,50],[108,50],[98,52],[90,52],[85,50],[80,52],[70,55],[60,55],[55,52],[48,48],[40,47],[38,50],[40,53],[35,56],[30,58],[28,60]]
    ]},
    { name: "土耳其", en: "Turkey", continent: "亚洲", polys: [
      [[26,40],[30,42],[36,42],[42,41],[45,40],[42,37],[36,36],[30,37],[26,40]]
    ]},
    { name: "哈萨克斯坦", en: "Kazakhstan", continent: "亚洲", polys: [
      [[48,47],[55,52],[60,55],[70,55],[80,52],[85,50],[80,45],[73,39],[68,43],[60,46],[52,47],[48,47]]
    ]},
    { name: "蒙古", en: "Mongolia", continent: "亚洲", polys: [
      [[88,50],[98,52],[108,50],[116,50],[120,47],[112,44],[104,43],[96,43],[90,46],[88,50]]
    ]},
    { name: "印度", en: "India", continent: "亚洲", polys: [
      [[68,32],[70,28],[72,24],[72,20],[75,15],[78,8],[80,10],[80,15],[85,20],[90,22],[92,28],[88,28],[80,32],[74,35],[68,32]]
    ]},
    { name: "巴基斯坦", en: "Pakistan", continent: "亚洲", polys: [
      [[61,30],[68,32],[74,35],[72,30],[70,25],[68,24],[62,25],[61,30]]
    ]},
    { name: "沙特阿拉伯", en: "Saudi Arabia", continent: "亚洲", polys: [
      [[35,29],[40,31],[48,30],[52,25],[56,24],[52,17],[45,13],[43,12],[39,20],[35,29]]
    ]},
    { name: "伊朗", en: "Iran", continent: "亚洲", polys: [
      [[44,39],[48,40],[55,38],[62,35],[61,30],[56,27],[52,28],[48,30],[44,33],[44,39]]
    ]},
    { name: "新西兰", en: "New Zealand", continent: "大洋洲", polys: [
      [[173,-35],[178,-38],[174,-41],[172,-43],[167,-46],[166,-45],[170,-42],[173,-35]]
    ]},
    { name: "巴布亚新几内亚", en: "Papua New Guinea", continent: "大洋洲", polys: [
      [[141,-3],[150,-6],[150,-10],[143,-9],[141,-3]]
    ]}
  ];

  function pathFromPoly(poly) {
    return "M" + poly.map(([lon, lat]) => {
      const p = proj(lat, lon);
      return p.x.toFixed(1) + " " + p.y.toFixed(1);
    }).join("L") + "Z";
  }
  function pathFromPolys(polys) {
    return polys.map(pathFromPoly).join(" ");
  }

  /* ---------- 标记布局（欧洲密集区自动错开） ---------- */
  function layoutMarkers() {
    const placed = [];
    const items = [];
    visited.forEach((v, i) => items.push({ type: "visited", i, data: v }));
    wishlist.forEach((w, i) => items.push({ type: "wish", i, data: w }));
    return items.map((it) => {
      const p = proj(it.data.lat, it.data.lon);
      let x = p.x, y = p.y, tries = 0;
      while (tries < 40 && placed.some((q) => Math.hypot(q.x - x, q.y - y) < 15)) {
        tries++;
        const ang = tries * 2.4, rad = 5 + tries * 1.4;
        x = p.x + Math.cos(ang) * rad;
        y = p.y + Math.sin(ang) * rad;
      }
      placed.push({ x, y });
      return { type: it.type, i: it.i, data: it.data, x, y };
    });
  }

  /* ---------- 缩放 / 拖拽 ---------- */
  let k = 1, tx = 0, ty = 0, svg = null, view = null;
  function applyView() {
    if (view) view.setAttribute("transform", `translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${k.toFixed(3)})`);
  }
  function clampPan() {
    tx = Math.min(0, Math.max(W * (1 - k), tx));
    ty = Math.min(0, Math.max(H * (1 - k), ty));
  }
  function zoomAt(factor, cx, cy) {
    const nk = Math.min(3.4, Math.max(1, k * factor));
    if (nk === k) return;
    tx = cx - (cx - tx) * (nk / k);
    ty = cy - (cy - ty) * (nk / k);
    k = nk;
    clampPan();
    applyView();
  }
  function resetView() { k = 1; tx = 0; ty = 0; applyView(); }

  /* ---------- 提示 / 信息面板 ---------- */
  let selected = null;
  function showTip(name, status, e) {
    const tip = $("#tv-tooltip"), wrap = $("#tv-map-wrap");
    if (!tip || !wrap) return;
    const r = wrap.getBoundingClientRect();
    tip.innerHTML = `<b>${esc(name)}</b> · ${esc(status)}`;
    tip.style.left = (e.clientX - r.left) + "px";
    tip.style.top = (e.clientY - r.top) + "px";
    tip.classList.add("show");
  }
  function hideTip() { const tip = $("#tv-tooltip"); if (tip) tip.classList.remove("show"); }

  function renderInfo() {
    const el = $("#tv-info");
    if (!el) return;
    if (!selected) {
      el.innerHTML = `<div class="tv-info-empty"><div style="font-size:2rem;margin-bottom:8px">🗺️</div>点地图上的国家或圆点，<br>看看那是哪里。</div>`;
      return;
    }
    if (selected.type === "visited") {
      const v = visited[selected.i];
      if (!v) return;
      el.innerHTML = `
        <div class="tv-info-badge">${esc(v.code)}</div>
        <h3>${esc(v.name)}</h3>
        <div class="en">${esc(v.en || "")}</div>
        <div class="tv-info-chips"><span class="tag">✓ 已到访</span><span class="tag">${esc(v.continent || "")}</span></div>`;
    } else if (selected.type === "other") {
      const o = OTHER_SHAPES[selected.i];
      if (!o) return;
      const emojiMap = { "亚洲": "🌏", "欧洲": "🌍", "北美洲": "🌎", "南美洲": "🌎", "大洋洲": "🌏", "非洲": "🌍" };
      el.innerHTML = `
        <div class="tv-info-badge other">${emojiMap[o.continent] || "🌍"}</div>
        <h3>${esc(o.name)}</h3>
        <div class="en">${esc(o.en || "")}</div>
        <div class="tv-info-chips"><span class="tag">还没去过</span><span class="tag">${esc(o.continent)}</span></div>
        <p class="tv-reason">先在地图上认认它在哪儿，说不定哪天就去了。</p>`;
    } else {
      const w = wishlist[selected.i];
      if (!w) return;
      el.innerHTML = `
        <div class="tv-info-badge wish">${esc(w.emoji || "★")}</div>
        <h3>${esc(w.name)}</h3>
        <div class="en">${esc(w.en || "")}</div>
        <div class="tv-info-chips"><span class="tag">⭐ 愿望清单</span>${w.continent ? `<span class="tag">${esc(w.continent)}</span>` : ""}</div>
        ${w.reason ? `<p class="tv-reason">${esc(w.reason)}</p>` : ""}
        ${Array.isArray(w.places) ? `<div>${w.places.map((p) => `<span class="tv-place-chip">${esc(p)}</span>`).join("")}</div>` : ""}
        ${Array.isArray(w.route) ? `<div class="tv-info-chips" style="margin-top:12px"><span class="tag">🧭 路线已经画在地图上</span></div>` : ""}`;
    }
  }

  function selectMarker(type, i, scrollToMap) {
    selected = { type, i };
    if (view) {
      $$(".tv-marker, .tv-shape", view).forEach((m) => {
        m.classList.toggle("sel", m.dataset.type === type && Number(m.dataset.i) === i);
      });
    }
    renderInfo();
    if (scrollToMap) {
      const map = $("#tv-map");
      if (map) map.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- 筛选 ---------- */
  const FILTERS = ["全部", "已到访", "想去", "亚洲", "欧洲", "北美洲", "大洋洲", "非洲"];
  let activeFilter = "全部";
  function matchFilter(type, data) {
    if (activeFilter === "全部") return true;
    if (activeFilter === "已到访") return type === "visited";
    if (activeFilter === "想去") return type === "wish";
    return !!(data && data.continent === activeFilter);
  }
  function applyFilter() {
    if (!view) return;
    $$(".tv-marker, .tv-shape", view).forEach((m) => {
      const type = m.dataset.type;
      const i = Number(m.dataset.i);
      const data = type === "visited" ? visited[i] : type === "wish" ? wishlist[i] : OTHER_SHAPES[i];
      m.classList.toggle("dim", !matchFilter(type, data));
    });
    $$(".tv-route", view).forEach((p) => p.classList.toggle("dim", !(activeFilter === "全部" || activeFilter === "想去")));
  }

  /* ---------- 地图渲染 ---------- */
  function renderMap() {
    svg = $("#tv-map-svg");
    view = $("#tv-map-view");
    if (!svg || !view) return;
    const items = layoutMarkers();
    let html = "";

    /* 1. 底图大陆 */
    html += `<g class="tv-land-layer">${BASE_LAND.map((poly) => `<path class="tv-land" d="${pathFromPoly(poly)}"></path>`).join("")}</g>`;

    /* 2. 其他未到访国家（可点击） */
    let others = "";
    OTHER_SHAPES.forEach((o, i) => {
      others += `<path class="tv-shape other" data-type="other" data-i="${i}" tabindex="0" role="button" aria-label="${esc(o.name)}（还没去过）" d="${pathFromPolys(o.polys)}"></path>`;
    });
    html += `<g class="tv-shape-layer other-layer">${others}</g>`;

    /* 3. 愿望清单的填色（北欧 / 非洲） */
    let shapes = "";
    wishlist.forEach((w, i) => {
      const polys = WISH_SHAPES[w.id];
      if (polys) shapes += `<path class="tv-shape wish" data-type="wish" data-i="${i}" tabindex="0" role="button" aria-label="${esc(w.name)}（愿望清单）" d="${pathFromPolys(polys)}"></path>`;
    });

    /* 4. 到访国家的填色 */
    visited.forEach((v, i) => {
      const polys = COUNTRY_SHAPES[v.code];
      if (polys) shapes += `<path class="tv-shape visited" data-type="visited" data-i="${i}" tabindex="0" role="button" aria-label="${esc(v.name)}（已到访）" d="${pathFromPolys(polys)}"></path>`;
    });
    html += `<g class="tv-shape-layer">${shapes}</g>`;

    /* 5. 欧亚非大环线路线 */
    wishlist.forEach((w) => {
      if (Array.isArray(w.route)) {
        const pts = w.route.map(([lat, lon]) => { const p = proj(lat, lon); return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
        html += `<polyline class="tv-route" points="${pts}"></polyline>`;
      }
    });

    /* 5. 标记 */
    items.forEach((it) => {
      if (it.type === "visited") {
        html += `<g class="tv-marker visited" data-type="visited" data-i="${it.i}" transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(it.data.name)}（已到访）">
          <circle class="halo" r="14"></circle>
          <circle class="dot" r="7.5"></circle>
          <text class="code" dy="2.4">${esc(it.data.code)}</text>
        </g>`;
      } else {
        html += `<g class="tv-marker wish" data-type="wish" data-i="${it.i}" transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(it.data.name)}（愿望清单）">
          <circle class="halo" r="18"></circle>
          <circle class="dot" r="11"></circle>
          <text class="emoji" dy="4">${esc(it.data.emoji || "★")}</text>
        </g>`;
      }
    });
    view.innerHTML = html;

    /* 交互：标记 + 国家形状 */
    const bindEl = (el, name, status, type, i) => {
      if (!name) return;
      el.addEventListener("mouseenter", (e) => showTip(name, status, e));
      el.addEventListener("mousemove", (e) => showTip(name, status, e));
      el.addEventListener("mouseleave", hideTip);
      el.addEventListener("click", (e) => { e.stopPropagation(); hideTip(); selectMarker(type, i, false); });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectMarker(type, i, false); }
      });
    };
    $$(".tv-marker", view).forEach((m) => {
      const type = m.dataset.type, i = Number(m.dataset.i);
      const it = items.find((x) => x.type === type && x.i === i);
      if (!it) return;
      bindEl(m, it.data.name, type === "visited" ? "已到访" : "愿望清单", type, i);
    });
    $$(".tv-shape", view).forEach((s) => {
      const type = s.dataset.type, i = Number(s.dataset.i);
      let data, status;
      if (type === "visited") { data = visited[i]; status = "已到访"; }
      else if (type === "wish") { data = wishlist[i]; status = "愿望清单"; }
      else { data = OTHER_SHAPES[i]; status = "还没去过"; }
      if (data) bindEl(s, data.name, status, type, i);
    });

    /* 筛选按钮 */
    const fEl = $("#tv-filters");
    if (fEl) {
      fEl.innerHTML = FILTERS.map((f) => `<button class="tv-filter-btn ${f === activeFilter ? "active" : ""}" type="button" data-filter="${esc(f)}">${esc(f)}</button>`).join("");
      fEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        $$(".tv-filter-btn", fEl).forEach((b) => b.classList.toggle("active", b === btn));
        applyFilter();
      });
    }

    /* 缩放按钮 */
    $$(".tv-zoom [data-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.zoom;
        if (act === "in") zoomAt(1.35, W / 2, H / 2);
        else if (act === "out") zoomAt(1 / 1.35, W / 2, H / 2);
        else resetView();
      });
    });

    /* 滚轮缩放 */
    svg.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = svg.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width * W;
      const cy = (e.clientY - r.top) / r.height * H;
      zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, cx, cy);
    }, { passive: false });

    /* 拖拽平移 */
    let drag = null;
    svg.addEventListener("pointerdown", (e) => {
      if (e.target.closest && e.target.closest(".tv-marker, .tv-shape")) return;
      drag = { x: e.clientX, y: e.clientY, tx, ty };
      svg.classList.add("dragging");
      if (svg.setPointerCapture) { try { svg.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ } }
    });
    svg.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const r = svg.getBoundingClientRect();
      tx = drag.tx + (e.clientX - drag.x) * (W / r.width);
      ty = drag.ty + (e.clientY - drag.y) * (H / r.height);
      clampPan();
      applyView();
    });
    const endDrag = () => { drag = null; svg.classList.remove("dragging"); };
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);

    renderInfo();
  }

  /* ---------- 统计 / 印章 ---------- */
  function renderStats() {
    const el = $("#tv-stats");
    if (!el) return;
    const conts = Array.from(new Set(visited.map((v) => v.continent).filter(Boolean)));
    const items = [
      { num: visited.length, unit: "个", label: "已到访国家", sub: "点亮在世界地图上" },
      { num: conts.length, unit: "个", label: "走过的大洲", sub: conts.join(" · ") },
      { num: wishlist.length, unit: "个", label: "下一站心愿", sub: "还在地图上看着" },
      { num: "∞", unit: "", label: "想看的世界", sub: "小到一屏，大到一生" }
    ];
    el.innerHTML = items.map((s) => `
      <div class="tv-stat reveal">
        <span class="num">${esc(s.num)}</span>${s.unit ? `<span class="unit">${esc(s.unit)}</span>` : ""}
        <div class="txt"><strong>${esc(s.label)}</strong><span>${esc(s.sub)}</span></div>
      </div>`).join("");
    const stamp = $("#tv-stamp-num");
    if (stamp) stamp.textContent = visited.length;
  }

  /* ---------- 地图癖 ---------- */
  function renderQuote() {
    const el = $("#tv-quote-card");
    if (!el || !T.quote) return;
    const q = T.quote;
    el.innerHTML = `
      <span class="eyebrow">🧭 ${esc(q.kicker || "我的地图癖")}</span>
      <h2>${esc(q.title || "")}</h2>
      ${(q.paragraphs || []).map((p) => `<p>${esc(p)}</p>`).join("")}
      ${q.sign ? `<p class="sign">${esc(q.sign)}</p>` : ""}`;
  }

  /* ---------- 愿望清单 ---------- */
  function randomWish() {
    if (!wishlist.length) return;
    const idx = Math.floor(Math.random() * wishlist.length);
    const w = wishlist[idx];
    selectMarker("wish", idx, true);
    if (window.toast) window.toast("下一站：" + (w.emoji || "") + " " + w.name, 2600);
    if (window.confettiBurst) window.confettiBurst(innerWidth / 2, innerHeight / 3, 90);
  }

  function renderWishlist() {
    const grid = $("#tv-wish-grid");
    if (grid) {
      grid.innerHTML = wishlist.map((w, i) => `
        <article class="tv-wish-card reveal" data-delay="${i * 70}">
          <span class="bar" aria-hidden="true"></span>
          <span class="w-emoji" aria-hidden="true">${esc(w.emoji || "★")}</span>
          <h3>${esc(w.name)}</h3>
          <div class="en">${esc(w.en || "")}</div>
          <p class="reason">${esc(w.reason || "")}</p>
          ${Array.isArray(w.places) ? `<div class="places">${w.places.map((p) => `<span class="tag">${esc(p)}</span>`).join("")}</div>` : ""}
          <button class="btn ghost sm" type="button" data-wish="${i}">🗺️ 在地图上看看</button>
        </article>`).join("");
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-wish]");
        if (!btn) return;
        selectMarker("wish", Number(btn.dataset.wish), true);
      });
    }
    const rnd = $("#tv-random"), rndHero = $("#tv-random-hero");
    if (rnd) rnd.addEventListener("click", randomWish);
    if (rndHero) rndHero.addEventListener("click", randomWish);
  }

  /* ---------- 国家清单 ---------- */
  function renderCountries() {
    const el = $("#tv-country-groups");
    if (!el) return;
    const order = ["亚洲", "欧洲", "北美洲", "大洋洲", "南美洲", "非洲"];
    const groups = {};
    visited.forEach((v, i) => {
      if (!groups[v.continent]) groups[v.continent] = [];
      groups[v.continent].push({ v, i });
    });
    const conts = order.filter((c) => groups[c]).concat(Object.keys(groups).filter((c) => !order.includes(c)));
    el.innerHTML = conts.map((c) => `
      <div class="tv-group reveal">
        <div class="tv-group-title">${esc(c)}<small>${groups[c].length} 个国家</small></div>
        <div class="tv-country-list">
          ${groups[c].map(({ v, i }) => `
            <button class="tv-country-pill" type="button" data-v="${i}"><i class="pill-flag"><img src="../assets/img/flags/${esc((v.code || "").toLowerCase())}.svg" alt="" loading="lazy"></i>${esc(v.name)}</button>`).join("")}
        </div>
      </div>`).join("");
    el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-v]");
      if (!btn) return;
      selectMarker("visited", Number(btn.dataset.v), true);
    });
  }

  /* ---------- 上一个 / 下一个爱好 ---------- */
  function renderPrevNext() {
    const el = $("#tv-prevnext");
    if (!el) return;
    const hs = Array.isArray(SITE.hobbies) ? SITE.hobbies : [];
    const idx = hs.findIndex((h) => h.slug === "travel");
    if (idx === -1) return;
    const prev = hs[(idx - 1 + hs.length) % hs.length];
    const next = hs[(idx + 1) % hs.length];
    el.innerHTML = `
      <a class="hobby-nav-link" href="${esc(prev.slug)}.html">← ${esc(prev.emoji)} ${esc(prev.name)}</a>
      <a class="hobby-nav-link next" href="${esc(next.slug)}.html">${esc(next.emoji)} ${esc(next.name)} →</a>`;
  }

  /* ---------- 启动 ---------- */
  function init() {
    const lead = $("#tv-lead");
    if (lead && T.intro) lead.textContent = T.intro;
    renderStats();
    renderMap();
    renderQuote();
    renderWishlist();
    renderCountries();
    renderPrevNext();
    if (window.refreshReveal) window.refreshReveal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
