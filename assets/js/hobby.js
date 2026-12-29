/* =========================================================
   Anvirnxy · 爱好板块
   渲染兴趣菜单（hobbies.html）与独立爱好页（hobbies/<slug>.html）
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const hobbies = Array.isArray(SITE.hobbies) ? SITE.hobbies : [];
  const photos = Array.isArray(SITE.photos) ? SITE.photos : [];
  const page = document.body.dataset.page || "";
  const BASE = document.body.dataset.base || "";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- 兴趣菜单（hub） ---------- */
  function renderHub() {
    const root = $("#hobbies-root");
    if (!root || !hobbies.length) return;
    const refined = hobbies.filter((h) => h.refined);
    const normal = hobbies.filter((h) => !h.refined);
    const groups = ["全部", ...Array.from(new Set(normal.map((h) => h.group).filter(Boolean)))];
    let active = "全部";

    root.innerHTML = `
      <section class="hobbies-hero">
        <div class="container">
          <span class="eyebrow">🎨 Hobby Menu</span>
          <h1>我的<span class="mark mint">兴趣菜单</span></h1>
          <p class="lead">工作之外，认真生活。这里装着我所有的「不务正业」——点开任意一张卡片，进到那个爱好里看看。</p>
        </div>
      </section>

      ${refined.length ? `
      <section class="section" style="padding-top: 8px;">
        <div class="container">
          <div class="section-head reveal" style="margin-bottom: 22px;">
            <span class="eyebrow">✨ 精装小站</span>
            <h2>四个认真做的小房间</h2>
            <p>旅行、游戏、看书、音乐——这四个爱好有自己独立的小站，进去慢慢逛。</p>
          </div>
          <div class="hobby-featured-grid" id="hobby-featured">
            ${refined.map((h) => `
              <a class="hobby-feature-card reveal" href="${BASE}hobbies/${esc(h.slug)}.html" style="--hobby-color:${esc(h.color)}">
                <div class="hfc-cover">
                  <span class="hfc-tag">✨ 精装小站</span>
                  <span class="hfc-emoji" aria-hidden="true">${esc(h.emoji)}</span>
                  <span class="hfc-en">${esc(h.en || "")}</span>
                </div>
                <div class="hfc-body">
                  <h3>${esc(h.name)}</h3>
                  <p>${esc(h.note || "")}</p>
                  <span class="hc-go">进入小站 <span class="arrow">→</span></span>
                </div>
              </a>`).join("")}
          </div>
        </div>
      </section>` : ""}

      <section class="section" style="padding-top: 12px;">
        <div class="container">
          <div class="section-head reveal" style="margin-bottom: 20px;">
            <span class="eyebrow">🎨 其他爱好</span>
            <h2>什么都沾一点</h2>
            <p>剩下的爱好也都各自有一个小房间，轻量但同样好玩。</p>
          </div>
          <div class="filter-bar reveal" id="hobby-filters" role="tablist" aria-label="爱好分组"></div>
          <div class="hobby-hub-grid" id="hobby-grid"></div>
        </div>
      </section>`;

    const filterBar = $("#hobby-filters", root);
    const grid = $("#hobby-grid", root);

    const draw = () => {
      const list = active === "全部" ? normal : normal.filter((h) => h.group === active);
      grid.innerHTML = list.map((h) => {
        const no = String(hobbies.indexOf(h) + 1).padStart(2, "0");
        return `
          <a class="hobby-card reveal" href="${BASE}hobbies/${esc(h.slug)}.html" style="--hobby-color:${esc(h.color)}">
            <div class="hobby-card-cover">
              <span class="hc-no">${no}</span>
              <span class="hc-emoji" aria-hidden="true">${esc(h.emoji)}</span>
              <span class="hc-en">${esc(h.en || "")}</span>
            </div>
            <div class="hobby-card-body">
              <h3>${esc(h.name)}</h3>
              <p>${esc(h.note || "")}</p>
              <span class="hc-go">进去看看 <span class="arrow">→</span></span>
            </div>
          </a>`;
      }).join("");
      if (window.refreshReveal) window.refreshReveal();
    };

    filterBar.innerHTML = groups.map((g) =>
      `<button class="filter-btn ${g === active ? "active" : ""}" type="button" data-group="${esc(g)}">${esc(g)}</button>`).join("");
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-group]");
      if (!btn) return;
      active = btn.dataset.group;
      $$(".filter-btn", filterBar).forEach((b) => b.classList.toggle("active", b === btn));
      draw();
    });
    draw();
  }

  /* ---------- 独立爱好页 ---------- */
  function renderHobby() {
    const root = $("#hobby-root");
    if (!root) return;
    if (document.body.dataset.refined === "1") return;
    const slug = document.body.dataset.hobby || "";
    const idx = hobbies.findIndex((h) => h.slug === slug);
    if (idx === -1) {
      root.innerHTML = `<section class="notfound"><div><div class="nf-code grad-text">?</div><h1>没找到这个爱好</h1><p>它可能还在路上。</p><div class="cta-actions" style="justify-content:center;margin-top:20px"><a class="btn coral" href="${BASE}hobbies.html">← 返回兴趣菜单</a></div></div></section>`;
      return;
    }
    const h = hobbies[idx];
    const total = hobbies.length;
    const prev = hobbies[(idx - 1 + total) % total];
    const next = hobbies[(idx + 1) % total];

    const intro = (h.intro || []).map((p) => `<p>${esc(p)}</p>`).join("");
    const tags = (h.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");

    const statsHTML = Array.isArray(h.stats) && h.stats.length
      ? `<section class="hobby-section"><div class="hobby-stats">${h.stats.map((s) => `
          <div class="hobby-stat reveal"><span class="num">${esc(s.num)}</span><span class="lbl">${esc(s.label)}</span></div>`).join("")}</div></section>`
      : "";

    const galleryHTML = h.gallery && photos.length
      ? `<section class="hobby-section">
          <h2>📸 一些照片</h2>
          <div class="hobby-gallery">${photos.map((p) => `
            <figure class="reveal"><img src="${BASE}${esc(p.src)}" alt="${esc(p.caption || "照片")}" loading="lazy"></figure>`).join("")}</div>
        </section>`
      : "";

    const items = Array.isArray(h.items) ? h.items : [];
    const listHTML = `
      <section class="hobby-section">
        <h2>📋 ${esc(h.listTitle || "我的清单")}</h2>
        ${items.length
          ? `<div class="hobby-list">${items.map((it) => `
              <div class="hobby-list-item reveal">
                <span class="hli-emoji" aria-hidden="true">${esc(it.emoji || "🔸")}</span>
                <div><strong>${esc(it.title || "")}</strong><span>${esc(it.note || "")}</span></div>
                ${it.tag ? `<span class="tag">${esc(it.tag)}</span>` : ""}
              </div>`).join("")}</div>`
          : `<div class="card hobby-empty reveal">这个抽屉还在整理中——等我想好放什么，就慢慢填进来。🪴</div>`}
      </section>`;

    root.innerHTML = `
      <div class="hobby-topline">
        <a class="btn ghost sm" href="${BASE}hobbies.html">← 返回兴趣菜单</a>
        <span class="hobby-count">${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} · ${esc(h.group || "")}</span>
      </div>

      <header class="hobby-hero" style="--hobby-color:${esc(h.color)}">
        <div class="hobby-hero-text">
          <span class="eyebrow">${esc(h.emoji)} ${esc(h.en || "")}</span>
          <h1>${esc(h.name)}</h1>
          <p class="hobby-tagline">${esc(h.tagline || h.note || "")}</p>
          <div class="project-tags">${tags}</div>
        </div>
        <div class="hobby-hero-emoji" aria-hidden="true">${esc(h.emoji)}</div>
      </header>

      <section class="hobby-section">
        <div class="card hobby-intro reveal">${intro}</div>
      </section>

      ${statsHTML}
      ${galleryHTML}
      ${listHTML}

      <nav class="hobby-nav" aria-label="切换爱好">
        <a class="hobby-nav-link" href="${BASE}hobbies/${esc(prev.slug)}.html">← ${esc(prev.emoji)} ${esc(prev.name)}</a>
        <a class="hobby-nav-link next" href="${BASE}hobbies/${esc(next.slug)}.html">${esc(next.emoji)} ${esc(next.name)} →</a>
      </nav>`;

    if (window.refreshReveal) window.refreshReveal();
  }

  if (page === "hobbies") renderHub();
  if (page === "hobby") renderHobby();
})();
