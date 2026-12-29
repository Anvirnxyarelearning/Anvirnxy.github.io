/* =========================================================
   Anvirnxy · 精装爱好页：游戏（hobbies/gaming.html）
   人生存档界面 + 游戏 DNA + 最推荐 + 清单 + 秘籍彩蛋
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const G = SITE.gaming || {};
  const root = document.getElementById("gaming-root");
  if (!root) return;

  const $ = (sel, r = document) => r.querySelector(sel);
  const $$ = (sel, r = document) => Array.from(r.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hours = Number(G.hours) || 50000;
  const fmtWan = (h) => (h >= 10000 ? (h / 10000).toFixed(h % 10000 === 0 ? 0 : 1) + "w" : String(h));
  const platforms = (Array.isArray(G.platforms) ? G.platforms : []).filter((p) => Array.isArray(p.games) && p.games.length);
  const allGames = platforms.reduce((arr, p) => arr.concat(p.games), []);
  const consoleCount = (platforms.find((p) => p.id === "console") || { games: [] }).games.length;

  root.innerHTML = `
    <header class="rf-hero" style="--rf-bg: linear-gradient(135deg, var(--lilac) 0%, #ffd6ef 55%, var(--yellow) 100%);">
      <div>
        <span class="eyebrow">🎮 GAME SAVE</span>
        <h1>5w+ 小时的<span class="mark">人生存档</span></h1>
        <p class="rf-tagline">另一种体验世界的方式</p>
        <p class="rf-intro">${esc(G.intro || "")}</p>
      </div>
      <div class="save-block" aria-hidden="true">
        <div class="save-label">PLAY TIME</div>
        <div class="save-num"><span id="gm-hours">0</span></div>
        <div class="save-unit">HOURS</div>
        <div class="save-blink">▶ PRESS START</div>
      </div>
    </header>

    <div class="gm-pills reveal">
      <span class="gm-pill">⏱️ <b>5w+</b> 小时游戏时长</span>
      <span class="gm-pill">🚗 <b>2w+</b> GTA5 时长</span>
      <span class="gm-pill">🎮 <b>${esc(G.consoleTotal || consoleCount)}</b> 款主机游戏</span>
      <span class="gm-pill">♟️ <b>金铲铲</b> 养老中</span>
    </div>

    ${G.status ? `<div class="card gm-status reveal" style="margin-bottom:30px;padding:18px 22px;font-size:.95rem;"><strong>🎯 现在的状态：</strong>${esc(G.status)}</div>` : ""}

    <section class="rf-section" id="gm-dna"></section>
    <section class="rf-section" id="gm-fav"></section>
    <section class="rf-section" id="gm-games"></section>

    <section class="rf-section">
      <div class="card konami-card reveal">
        <h3>🕹️ 秘籍</h3>
        <p>在键盘上敲一遍经典秘籍，看看会发生什么。</p>
        <div class="konami-keys" aria-hidden="true"><kbd>↑</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd><kbd>←</kbd><kbd>→</kbd><kbd>B</kbd><kbd>A</kbd></div>
        <div><button class="btn lilac" type="button" id="konami-btn">🎮 直接给我 +30 条命</button></div>
      </div>
    </section>`;

  /* 存档时间滚动 */
  const hoursEl = $("#gm-hours");
  if (hoursEl) {
    if (reduceMotion) {
      hoursEl.textContent = fmtWan(hours) + "+";
    } else {
      const dur = 1500, t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        hoursEl.textContent = Math.round(hours * eased).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(tick);
        else hoursEl.textContent = fmtWan(hours) + "+";
      };
      requestAnimationFrame(tick);
    }
  }

  /* 游戏 DNA */
  const dnaEl = $("#gm-dna");
  if (dnaEl) {
    const dna = Array.isArray(G.dna) ? G.dna : [];
    if (dna.length) {
      dnaEl.innerHTML = `<h2>🧬 游戏 DNA</h2>
        <div class="card reveal" style="padding:26px">
          ${dna.map((d) => `
            <div class="dna-row">
              <div class="dna-top"><span>${esc(d.name)}</span><span>${Number(d.value) || 0}%</span></div>
              <div class="dna-track"><div class="dna-fill" data-level="${Math.max(0, Math.min(100, Number(d.value) || 0))}" style="background:${esc(d.color || "var(--lilac)")}"></div></div>
            </div>`).join("")}
        </div>`;
      setTimeout(() => $$(".dna-fill", dnaEl).forEach((bar) => { bar.style.width = bar.dataset.level + "%"; }), 350);
    } else {
      dnaEl.innerHTML = `<h2>🧬 游戏 DNA</h2>
        <div class="card rf-empty reveal"><span class="re-emoji">🧬</span>这块还空着——等我把最常玩的类型整理出来，再画成进度条。</div>`;
    }
  }

  /* 最推荐的一部 */
  const favEl = $("#gm-fav");
  if (favEl) {
    const f = G.favorite;
    if (f && f.title) {
      favEl.innerHTML = `<h2>🏆 最推荐的一部</h2>
        <div class="card fav-card reveal" style="--g-color:${esc(f.color || "var(--lilac)")}">
          <div class="fav-emoji" aria-hidden="true">${esc(f.emoji || "🎮")}</div>
          <div><h3>${esc(f.title)}</h3><p>${esc(f.note || "")}</p></div>
        </div>`;
    } else {
      favEl.innerHTML = `<h2>🏆 最推荐的一部</h2>
        <div class="card rf-empty reveal"><span class="re-emoji">🏆</span>如果只能推荐一部游戏，会是哪一部？等我想好了就放上来。</div>`;
    }
  }

  /* 游戏清单（按平台） */
  const gamesEl = $("#gm-games");
  if (gamesEl) {
    if (platforms.length) {
      let activePlatform = "all";
      const cardHTML = (g, i) => `
        <article class="card game-card hoverable reveal" data-delay="${(i % 3) * 60}" style="--g-color:${esc(g.color || "var(--lilac)")}">
          <div class="g-cover">
            ${g.cover ? `<img class="g-cover-img" src="${/^(https?:|data:)/.test(g.cover) ? esc(g.cover) : "../assets/img/games/" + esc(g.cover)}" alt="${esc(g.title)} 封面" loading="lazy">` : ""}
            <span class="g-cover-emoji" aria-hidden="true">${esc(g.emoji || "🎮")}</span>
            ${g.note ? `<span class="g-note">${esc(g.note)}</span>` : ""}
          </div>
          <div class="g-body">
            <h3>${esc(g.title)}</h3>
            ${g.genre ? `<div class="g-genre">${esc(g.genre)}</div>` : ""}
          </div>
        </article>`;
      const draw = () => {
        const list = activePlatform === "all" ? allGames : ((platforms.find((p) => p.id === activePlatform) || { games: [] }).games);
        gamesEl.innerHTML = `<h2>🎮 玩过的游戏 <small style="font-family:var(--font-body);font-size:.8rem;color:var(--muted);font-weight:600;">已收录 ${allGames.length} 款，主机端累计 ${esc(G.consoleTotal || consoleCount)} 款</small></h2>
          <div class="shelf-tabs" id="gm-tabs">
            <button class="filter-btn ${activePlatform === "all" ? "active" : ""}" type="button" data-pf="all">全部 ${allGames.length}</button>
            ${platforms.map((p) => `<button class="filter-btn ${activePlatform === p.id ? "active" : ""}" type="button" data-pf="${esc(p.id)}">${esc(p.emoji || "🎮")} ${esc(p.name)} ${p.games.length}</button>`).join("")}
          </div>
          <div class="game-grid">${list.map(cardHTML).join("")}</div>`;
        /* 封面加载失败时隐藏图片，保留 emoji 占位 */
        $$(".g-cover-img", gamesEl).forEach((img) => {
          img.addEventListener("error", () => img.remove());
        });
        if (window.refreshReveal) window.refreshReveal();
      };
      draw();
      gamesEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-pf]");
        if (!btn) return;
        activePlatform = btn.dataset.pf;
        draw();
      });
    } else if (Array.isArray(G.games) && G.games.length) {
      gamesEl.innerHTML = `<h2>🎮 玩过的游戏</h2>
        <div class="game-grid">${G.games.map((g, i) => `
          <div class="card game-card hoverable reveal" data-delay="${(i % 3) * 70}" style="--g-color:${esc(g.color || "var(--lilac)")}">
            <div class="g-cover"><span class="g-cover-emoji" aria-hidden="true">${esc(g.emoji || "🎮")}</span></div>
            <div class="g-body"><h3>${esc(g.title)}</h3><div class="g-genre">${esc(g.genre || "")}</div></div>
          </div>`).join("")}</div>`;
    } else {
      gamesEl.innerHTML = `<h2>🎮 玩过的游戏</h2>
        <div class="card rf-empty reveal"><span class="re-emoji">🎮</span>游戏清单还在整理中——等我把常玩的几部列出来。</div>`;
    }
  }

  /* 秘籍彩蛋 */
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  function triggerKonami() {
    if (window.confettiBurst) window.confettiBurst(innerWidth / 2, innerHeight / 3, 120);
    if (window.toast) window.toast("秘籍生效！+30 条命 ❤️", 2600);
  }
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === seq[pos]) {
      pos++;
      if (pos === seq.length) { pos = 0; triggerKonami(); }
    } else {
      pos = key === seq[0] ? 1 : 0;
    }
  });
  const kBtn = $("#konami-btn");
  if (kBtn) kBtn.addEventListener("click", triggerKonami);

  if (window.refreshReveal) window.refreshReveal();
})();
