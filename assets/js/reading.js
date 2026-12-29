/* =========================================================
   Anvirnxy · 精装爱好页：看书（hobbies/reading.html）
   书架 + 状态筛选 + 点击书脊看详情
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const R = SITE.reading || {};
  const root = document.getElementById("reading-root");
  if (!root) return;

  const $ = (sel, r = document) => r.querySelector(sel);
  const $$ = (sel, r = document) => Array.from(r.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rawBooks = (Array.isArray(R.books) ? R.books : [])
    .concat(Array.isArray(R.finishedBooks) ? R.finishedBooks : [])
    .concat(Array.isArray(R.wishBooks) ? R.wishBooks : []);
  const normalizeTitle = (s) => String(s || "").toLowerCase().replace(/[\s·:：，,。.!！?？\-—()（）]/g, "");
  const readTitles = new Set(
    rawBooks.filter((b) => b.status !== "wish").map((b) => normalizeTitle(b.title)).filter(Boolean)
  );
  const books = rawBooks.filter((b) => b.status !== "wish" || !readTitles.has(normalizeTitle(b.title)));

  const STATUS = {
    done: { label: "读完", icon: "✓" },
    reading: { label: "在读", icon: "📖" },
    wish: { label: "想读", icon: "🌱" }
  };

  /* 图书馆配色：低饱和布面 + 烫金文字 */
  const BOOK_CATEGORIES = [
    {
      name: "心理",
      re: /心理|精神|梦|冲突|神经|疗愈|创伤|多巴胺|脑科|成瘾|依赖|弗洛姆|霍妮|弗洛伊德|拉康|福柯/,
      palettes: [
        { bg: "#5b405d", ink: "#ead9bf" }, { bg: "#6e2f35", ink: "#f0dcc0" },
        { bg: "#315b5b", ink: "#e5d8b8" }, { bg: "#7a3b4a", ink: "#f2dfc8" }
      ]
    },
    {
      name: "哲学与社会",
      re: /哲学|伦理|逻辑|政治|社会|资本|消费|工作|无聊|透明|爱欲|他者|存在|论|斐德若|苏格拉底|柏拉图|尼采|黑格尔|马克思|韦伯|鲍曼|德里达|德勒兹|阿尔都塞|本雅明|马尔库塞|韩炳哲|阿甘本|齐泽克|巴迪欧|施特劳斯|列维|雅斯贝尔斯|萨特|加缪|纪德|叔本华|斯宾诺莎|卢梭|霍布斯/,
      palettes: [
        { bg: "#2f4054", ink: "#e9d9b6" }, { bg: "#3b3b3b", ink: "#ddc9a3" },
        { bg: "#4f6570", ink: "#f0e2c4" }, { bg: "#49445b", ink: "#e8d7b5" }
      ]
    },
    {
      name: "文学",
      re: /小说|文学|诗|故事|活着|变形|雪国|白夜|伊豆|窗边|阿勒泰|撒哈拉|飞鸟|人呐|黑羊|房思琪|德米安|在轮下|悉达多|生命之书|单向街|瓦尔登湖|窄门|五号屠宰场|平面国|事件/,
      palettes: [
        { bg: "#344d42", ink: "#e6d8b8" }, { bg: "#965844", ink: "#f7e5c8" },
        { bg: "#9a6b3f", ink: "#f3e6c8" }, { bg: "#5b405d", ink: "#ead9bf" }
      ]
    },
    {
      name: "艺术与生活",
      re: /艺术|设计|生活|蒙太奇|神话|修辞|摄影|电影|音乐|朋友|时间/,
      palettes: [
        { bg: "#7a3b4a", ink: "#f2dfc8" }, { bg: "#315b5b", ink: "#e5d8b8" },
        { bg: "#c9b995", ink: "#3b2f25" }, { bg: "#5b405d", ink: "#ead9bf" }
      ]
    },
    {
      name: "历史与商业",
      re: /历史|人类|文明|枪炮|时间简史|置身事内|乡土|经济|发展|创业|硅谷|资本论/,
      palettes: [
        { bg: "#9a6b3f", ink: "#f3e6c8" }, { bg: "#666b45", ink: "#f1e5c6" },
        { bg: "#4f6570", ink: "#f0e2c4" }, { bg: "#6b4a38", ink: "#efdec2" }
      ]
    },
    {
      name: "科普",
      re: /科学|细胞|习惯|行为|模型|认知|觉醒|科普|简史/,
      palettes: [
        { bg: "#315b5b", ink: "#e5d8b8" }, { bg: "#4f6570", ink: "#f0e2c4" },
        { bg: "#344d42", ink: "#e6d8b8" }, { bg: "#2f4054", ink: "#e9d9b6" }
      ]
    }
  ];
  const OTHER_PALETTES = [
    { bg: "#3b3b3b", ink: "#ddc9a3" }, { bg: "#c9b995", ink: "#3b2f25" },
    { bg: "#6b4a38", ink: "#efdec2" }, { bg: "#4f6570", ink: "#f0e2c4" }
  ];

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getBookDesign(book, index) {
    const text = ((book.title || "") + " " + (book.author || "")).toLowerCase();
    const cat = BOOK_CATEGORIES.find((c) => c.re.test(text));
    const palettes = cat ? cat.palettes : OTHER_PALETTES;
    const h = hashString(text || String(index));
    const p = palettes[h % palettes.length];
    return {
      category: cat ? cat.name : "其他",
      bg: p.bg,
      ink: p.ink,
      width: 40 + (h % 13),
      height: 156 + ((h >>> 5) % 48)
    };
  }

  const count = (s) => books.filter((b) => b.status === s).length;
  const statOf = (s) => (R.stats && R.stats[s] != null ? String(R.stats[s]) : String(count(s)));

  root.innerHTML = `
    <header class="rf-hero" style="--rf-bg: linear-gradient(135deg, #fff1c9 0%, var(--yellow) 60%, var(--orange) 100%);">
      <div>
        <span class="eyebrow">📖 BOOKSHELF</span>
        <h1>把读过的书，<br>摆上<span class="mark">一面墙</span></h1>
        <p class="rf-tagline">闲书和专业书都读</p>
        <p class="rf-intro">${esc(R.intro || "")}</p>
      </div>
      <div class="rf-emoji" aria-hidden="true">📖</div>
    </header>

    <div class="rd-stats">
      <div class="card rd-stat reveal"><span class="num">${esc(statOf("done"))}</span><span class="lbl">读完</span></div>
      <div class="card rd-stat reveal" data-delay="60"><span class="num">${esc(statOf("reading"))}</span><span class="lbl">在读</span></div>
      <div class="card rd-stat reveal" data-delay="120"><span class="num">${esc(statOf("wish"))}</span><span class="lbl">想读</span></div>
    </div>

    <section class="rf-section" id="rd-weread"></section>

    <section class="rf-section">
      <div class="shelf-meta">
        <span>MY LIBRARY · <b id="shelf-count">0</b> 本</span>
        <span>布面精装 · 按主题配色</span>
      </div>
      <div class="shelf-tabs" id="shelf-tabs"></div>
      <div class="shelf-wrap">
        <div class="shelf" id="shelf"></div>
        <div class="shelf-plank" aria-hidden="true"></div>
      </div>
      <p class="shelf-hint" id="shelf-hint"></p>
    </section>`;

  const tabsEl = $("#shelf-tabs");
  const shelfEl = $("#shelf");
  const shelfCountEl = $("#shelf-count");
  const hintEl = $("#shelf-hint");
  let active = "all";

  function renderShelf() {
    if (shelfCountEl) shelfCountEl.textContent = books.length;
    if (!books.length) {
      if (tabsEl) tabsEl.innerHTML = "";
      shelfEl.innerHTML = Array.from({ length: 9 }).map(() => `<span class="book-empty" aria-hidden="true"></span>`).join("");
      if (hintEl) hintEl.textContent = "已经读完 200+ 本啦，这里先摆几本最想推荐的书——把书单发给我（书名 + 作者 + 一句感受），书架就会摆满。";
      return;
    }
    if (tabsEl) {
      const tabs = [
        ["all", `全部 ${books.length}`],
        ["done", `读完 ${books.filter((b) => b.status === "done").length}`],
        ["reading", `在读 ${books.filter((b) => b.status === "reading").length}`],
        ["wish", `想读 ${books.filter((b) => b.status === "wish").length}`]
      ];
      tabsEl.innerHTML = tabs.map(([id, label]) =>
        `<button class="filter-btn ${id === active ? "active" : ""}" type="button" data-tab="${id}">${label}</button>`).join("");
    }
    const list = active === "all" ? books : books.filter((b) => b.status === active);
    if (!list.length) {
      shelfEl.innerHTML = Array.from({ length: 6 }).map(() => `<span class="book-empty" aria-hidden="true"></span>`).join("");
      if (hintEl) hintEl.textContent = "这个分类下还没有书。";
      return;
    }
    shelfEl.innerHTML = list.map((b) => {
      const idx = books.indexOf(b);
      const d = getBookDesign(b, idx);
      return `<button class="book-spine ${b.status === "wish" ? "wish" : ""} ${b.status === "reading" ? "reading" : ""}" type="button" data-i="${idx}" data-category="${esc(d.category)}" style="--spine:${d.bg};--spine-ink:${d.ink};--book-w:${d.width}px;--book-h:${d.height}px" title="${esc(b.title)}" aria-label="${esc(b.title)}${b.author ? "，" + esc(b.author) : ""}">${esc(b.title)}</button>`;
    }).join("");
    if (hintEl) hintEl.textContent = active === "wish" ? "根据你的阅读偏好推荐，点一本书脊查看推荐理由。" : "点一本书脊，看看它的一句话。";
  }

  function openBook(i) {
    const b = books[i];
    if (!b || !window.openModal) return;
    const st = STATUS[b.status] || STATUS.wish;
    const design = getBookDesign(b, i);
    window.openModal(`
      <div class="modal-head"><h3>${esc(b.title)}</h3><button class="icon-btn" type="button" data-close-modal aria-label="关闭">✕</button></div>
      <div class="modal-body">
        <div class="book-modal-cover" style="--cover:${design.bg};--cover-ink:${design.ink}">
          <span>${esc(b.title)}</span>
          ${b.author ? `<small>${esc(b.author)}</small>` : ""}
        </div>
        <div class="project-tags" style="margin-bottom:14px">
          <span class="tag">${st.icon} ${st.label}</span>
          ${b.status === "wish" ? '<span class="tag">✨ 为你推荐</span>' : ""}
          <span class="tag">${esc(design.category)}</span>
          ${b.author ? `<span class="tag">${esc(b.author)}</span>` : ""}
        </div>
        <p style="color:var(--ink);font-size:1.02rem;">${esc(b.note || (b.status === "done" ? "已读完。" : "还没写下一句话。"))}</p>
        <div class="modal-actions">
          <button class="btn mint sm" type="button" data-confetti>🎉 好书</button>
        </div>
      </div>`);
    const cf = document.querySelector(".modal [data-confetti]");
    if (cf) cf.addEventListener("click", () => { if (window.confettiBurst) window.confettiBurst(innerWidth / 2, innerHeight / 2, 80); });
  }

  if (tabsEl) {
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      active = btn.dataset.tab;
      renderShelf();
    });
  }
  if (shelfEl) {
    shelfEl.addEventListener("click", (e) => {
      const spine = e.target.closest(".book-spine");
      if (spine) openBook(Number(spine.dataset.i));
    });
  }

  /* 微信读书主页 */
  const wrEl = $("#rd-weread");
  if (wrEl && R.weread) {
    const w = R.weread;
    const imgSrc = w.image ? (/^(https?:|data:)/.test(w.image) ? w.image : "../" + w.image) : "";
    wrEl.innerHTML = `
      <h2>📱 我的微信读书主页</h2>
      <div class="card weread-card reveal">
        <div class="weread-shot ${imgSrc ? "" : "no-img"}" id="weread-shot">
          <span class="weread-fallback" aria-hidden="true">📱</span>
          ${imgSrc ? `<img src="${esc(imgSrc)}" alt="微信读书主页截图" loading="lazy">` : ""}
        </div>
        <div class="weread-info">
          <div class="weread-head">
            <span class="weread-name">${esc(w.name || "")}</span>
            ${w.badge ? `<span class="tag">${esc(w.badge)}</span>` : ""}
          </div>
          <div class="weread-stats">
            ${(w.stats || []).map((s) => `<div class="weread-stat"><b>${esc(s.num)}</b><span>${esc(s.label)}</span></div>`).join("")}
          </div>
          <p class="weread-note">截图来自我的微信读书主页。书单还在慢慢搬进来。</p>
        </div>
      </div>`;
    const img = wrEl.querySelector(".weread-shot img");
    if (img) {
      img.addEventListener("error", () => {
        img.remove();
        const shot = $("#weread-shot");
        if (shot) shot.classList.add("no-img");
      });
    }
  }

  renderShelf();
  if (window.refreshReveal) window.refreshReveal();
})();
