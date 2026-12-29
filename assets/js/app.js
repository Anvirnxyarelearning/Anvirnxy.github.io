/* =========================================================
   Anvirnxy · Playground — 全局交互
   页头/页脚注入、主题、命令面板、弹窗、彩带、光标、页面渲染
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const page = document.body.dataset.page || "";
  const BASE = document.body.dataset.base || "";
  const activeId = page === "hobby" ? "hobbies" : page;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* 国旗用 SVG 图片渲染，避免 Windows 不显示国旗 emoji */
  function flagsHTML(flags) {
    if (!Array.isArray(flags) || !flags.length) return "";
    return `<span class="flag-line">` + flags.map((f, i) => {
      const img = `<img class="flag" src="assets/img/flags/${esc(f.code)}.svg" alt="${esc(f.name || "")}" title="${esc(f.name || "")}">`;
      const arrow = i < flags.length - 1 ? `<span class="flag-arrow" aria-hidden="true">→</span>` : "";
      return img + arrow;
    }).join("") + `</span>`;
  }

  /* ---------- 本地存储（file:// 下也安全） ---------- */
  const store = {
    get(key, fallback) {
      try { const raw = localStorage.getItem(key); return raw == null ? fallback : JSON.parse(raw); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    }
  };

  /* =========================================================
     Toast
     ========================================================= */
  let toastWrap = null;
  function toast(msg, ms = 2200) {
    if (!toastWrap) {
      toastWrap = document.createElement("div");
      toastWrap.className = "toast-wrap";
      document.body.appendChild(toastWrap);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    toastWrap.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 260); }, ms);
  }
  window.toast = toast;

  /* =========================================================
     彩带
     ========================================================= */
  let confettiCanvas, confettiCtx, particles = [], confettiRunning = false;
  const CONFETTI_COLORS = ["#ff6b6b", "#4d7cfe", "#ffd23f", "#3ddc97", "#b69cff", "#ff8fd8", "#ff9f45"];
  function initConfetti() {
    confettiCanvas = document.createElement("canvas");
    confettiCanvas.id = "confetti-canvas";
    document.body.appendChild(confettiCanvas);
    confettiCtx = confettiCanvas.getContext("2d");
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      confettiCanvas.width = innerWidth * dpr;
      confettiCanvas.height = innerHeight * dpr;
      confettiCanvas.style.width = innerWidth + "px";
      confettiCanvas.style.height = innerHeight + "px";
      confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
  }
  function confettiBurst(x, y, count = 70) {
    if (reduceMotion) return;
    if (!confettiCanvas) initConfetti();
    x = x == null ? innerWidth / 2 : x;
    y = y == null ? innerHeight / 2 : y;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        w: 6 + Math.random() * 7,
        h: 8 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
        life: 0, maxLife: 70 + Math.random() * 50,
        shape: Math.random() > 0.75 ? "circle" : "rect"
      });
    }
    if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(tickConfetti); }
  }
  function tickConfetti() {
    confettiCtx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      confettiCtx.save();
      confettiCtx.globalAlpha = alpha;
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rot);
      confettiCtx.fillStyle = p.color;
      if (p.shape === "circle") {
        confettiCtx.beginPath(); confettiCtx.arc(0, 0, p.w / 2, 0, Math.PI * 2); confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      confettiCtx.restore();
      if (p.life >= p.maxLife || p.y > innerHeight + 40) particles.splice(i, 1);
    }
    if (particles.length) { requestAnimationFrame(tickConfetti); }
    else { confettiRunning = false; confettiCtx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  window.confettiBurst = confettiBurst;

  /* =========================================================
     复制文本
     ========================================================= */
  function copyText(text, okMsg = "已复制到剪贴板 ✓") {
    const fallback = () => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(okMsg); } catch (e) { toast("复制失败，请手动复制"); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast(okMsg)).catch(fallback);
    } else { fallback(); }
  }
  window.copyText = copyText;

  /* =========================================================
     主题：固定亮色模式（夜间模式样式不稳定，已移除切换）
     ========================================================= */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", "light");
    try { localStorage.removeItem("anvir-theme"); } catch (e) { /* 忽略 */ }
  }

  /* =========================================================
     页头 / 页脚
     ========================================================= */
  function renderChrome() {
    const header = $("#site-header");
    if (header) {
      const links = (SITE.pages || []).map((p) =>
        `<a href="${BASE}${esc(p.href)}" class="${p.id === activeId ? "active" : ""}" ${p.id === activeId ? 'aria-current="page"' : ""}>${esc(p.label)}</a>`
      ).join("");
      header.className = "site-header";
      header.innerHTML = `
        <div class="container">
          <div class="nav-bar">
            <a class="brand" href="${BASE}index.html" aria-label="回到首页">
              <span class="brand-mark">${esc(SITE.brandMark || "A")}</span>
              <span class="brand-text">${esc(SITE.name || "Anvirnxy")}<span class="dot">.</span></span>
            </a>
            <nav class="nav-links" aria-label="主导航">${links}</nav>
            <div class="nav-actions">
              <button class="cmd-trigger" id="cmd-trigger" type="button" aria-label="打开命令面板">
                <span>🔍</span><span class="cmd-label">快速跳转</span><kbd>Ctrl K</kbd>
              </button>
              <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="打开菜单" aria-expanded="false">☰</button>
            </div>
          </div>
        </div>`;
    }

    const menu = document.createElement("div");
    menu.className = "mobile-menu";
    menu.id = "mobile-menu";
    menu.setAttribute("aria-hidden", "true");
    menu.innerHTML = `
      <button class="icon-btn close-menu" id="close-menu" type="button" aria-label="关闭菜单">✕</button>
      <nav aria-label="移动端导航">
        ${(SITE.pages || []).map((p) => `<a href="${BASE}${esc(p.href)}">${esc(p.icon)} ${esc(p.label)}</a>`).join("")}
      </nav>`;
    document.body.appendChild(menu);

    const footer = $("#site-footer");
    if (footer) {
      footer.className = "site-footer";
      const quick = (SITE.pages || []).map((p) => `<a href="${BASE}${esc(p.href)}">${esc(p.label)}</a>`).join("");
      const socials = (SITE.socials || []).slice(0, 6).map((s) => {
        if (!s.url) {
          const copyVal = s.copy || s.label;
          const copyMsg = s.copyMsg || ("已复制「" + copyVal + "」，去对应平台搜索即可找到我");
          return `<a href="#" data-copy="${esc(copyVal)}" data-copy-msg="${esc(copyMsg)}">${esc(s.icon)} ${esc(s.label)}</a>`;
        }
        const isMail = String(s.url).startsWith("mailto:");
        return `<a href="${esc(s.url)}"${isMail ? "" : ' target="_blank" rel="noopener noreferrer"'}>${esc(s.icon)} ${esc(s.label)}</a>`;
      }).join("");
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <a class="brand" href="${BASE}index.html"><span class="brand-mark">${esc(SITE.brandMark || "A")}</span><span>${esc(SITE.name || "Anvirnxy")}<span class="dot">.</span></span></a>
              <p style="margin-top:14px">${esc(SITE.tagline || "")}。这个网站会一直生长，欢迎常来看看。</p>
            </div>
            <div>
              <h4>快速逛逛</h4>
              <div class="footer-links">${quick}</div>
            </div>
            <div>
              <h4>找到我</h4>
              <div class="footer-links">${socials}</div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© <span id="year">2025</span> ${esc(SITE.name || "全炳坤")} · 用无数杯抹茶和 <span class="heart">💚</span> 做成</span>
            <span>试试按 <b>Ctrl + K</b> 召唤快捷面板 ✨</span>
          </div>
        </div>`;
    }
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function bindChrome() {
    const header = $("#site-header");
    const onScroll = () => { if (header) header.classList.toggle("scrolled", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const menu = $("#mobile-menu");
    const menuBtn = $("#menu-btn");
    const setMenu = (open) => {
      if (!menu) return;
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.classList.toggle("no-scroll", open);
      if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    if (menuBtn) menuBtn.addEventListener("click", () => setMenu(true));
    const closeBtn = $("#close-menu");
    if (closeBtn) closeBtn.addEventListener("click", () => setMenu(false));
    if (menu) menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

    const cmdTrigger = $("#cmd-trigger");
    if (cmdTrigger) cmdTrigger.addEventListener("click", openCommandPalette);

    // 彩蛋：连点 logo 5 次
    let logoClicks = 0, logoTimer = null;
    $$(".brand-mark").forEach((mark) => {
      mark.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        logoClicks++;
        clearTimeout(logoTimer);
        logoTimer = setTimeout(() => { logoClicks = 0; }, 1800);
        if (logoClicks >= 5) {
          logoClicks = 0;
          confettiBurst(innerWidth / 2, innerHeight / 3, 140);
          toast("🎉 你发现了隐藏彩蛋！今天也要开心呀", 3000);
        }
      });
    });
  }

  /* =========================================================
     命令面板
     ========================================================= */
  let cmdBackdrop, cmdInput, cmdList, cmdItems = [], cmdActive = 0;
  function commandList() {
    const list = (SITE.pages || []).map((p) => ({
      icon: p.icon, label: p.label, desc: p.desc || p.href,
      run: () => { location.href = BASE + p.href; }
    }));
    list.push(
      { icon: "🎉", label: "放一串彩带", desc: "解压一下", run: () => confettiBurst(innerWidth / 2, innerHeight / 2, 120) },
      { icon: "📋", label: "复制公众号名称", desc: (SITE.contactHint && SITE.contactHint.copyValue) || "Xareox", run: () => {
        const v = (SITE.contactHint && SITE.contactHint.copyValue) || "Xareox";
        copyText(v, "已复制「" + v + "」，打开微信搜索即可关注");
      } },
      { icon: "✉️", label: "复制我的邮箱", desc: SITE.email || "", run: () => copyText(SITE.email || "", "邮箱已复制 ✓") },
      { icon: "🎲", label: "随机打开一个项目", desc: "逛到哪算哪", run: () => { location.href = BASE + "projects.html?random=1"; } },
      { icon: "🎮", label: "去游乐场打虫子", desc: "小游戏", run: () => { location.href = BASE + "playground.html"; } }
    );
    return list;
  }
  function buildCommandPalette() {
    if (cmdBackdrop) return;
    cmdBackdrop = document.createElement("div");
    cmdBackdrop.className = "cmd-backdrop";
    cmdBackdrop.innerHTML = `
      <div class="cmd-panel" role="dialog" aria-modal="true" aria-label="命令面板">
        <div class="cmd-input-row">
          <span>🔍</span>
          <input id="cmd-input" type="text" placeholder="输入页面名或动作…" autocomplete="off" spellcheck="false">
          <span class="cmd-esc">ESC</span>
        </div>
        <div class="cmd-list" id="cmd-list"></div>
      </div>`;
    document.body.appendChild(cmdBackdrop);
    cmdInput = $("#cmd-input", cmdBackdrop);
    cmdList = $("#cmd-list", cmdBackdrop);
    cmdInput.addEventListener("input", () => renderCommandItems(cmdInput.value));
    cmdBackdrop.addEventListener("click", (e) => { if (e.target === cmdBackdrop) closeCommandPalette(); });
    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); moveCommand(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveCommand(-1); }
      else if (e.key === "Enter") { e.preventDefault(); runCommand(cmdActive); }
      else if (e.key === "Escape") { closeCommandPalette(); }
    });
  }
  function renderCommandItems(query = "") {
    const q = query.trim().toLowerCase();
    const all = commandList();
    const matched = all.filter((c) => !q || (c.label + " " + c.desc).toLowerCase().includes(q));
    cmdItems = matched;
    cmdActive = 0;
    if (!matched.length) {
      cmdList.innerHTML = `<div class="cmd-empty">没有找到「${esc(query)}」，换个关键词试试？</div>`;
      return;
    }
    cmdList.innerHTML = matched.map((c, i) =>
      `<button class="cmd-item ${i === 0 ? "active" : ""}" type="button" data-i="${i}">
        <span class="cmd-ico">${c.icon}</span><span>${esc(c.label)}</span><span class="cmd-desc">${esc(c.desc)}</span>
      </button>`).join("");
    $$(".cmd-item", cmdList).forEach((btn) => {
      btn.addEventListener("click", () => runCommand(Number(btn.dataset.i)));
      btn.addEventListener("mousemove", () => { cmdActive = Number(btn.dataset.i); highlightCommand(); });
    });
  }
  function highlightCommand() {
    $$(".cmd-item", cmdList).forEach((btn, i) => btn.classList.toggle("active", i === cmdActive));
    const el = $$(".cmd-item", cmdList)[cmdActive];
    if (el) el.scrollIntoView({ block: "nearest" });
  }
  function moveCommand(delta) {
    if (!cmdItems.length) return;
    cmdActive = (cmdActive + delta + cmdItems.length) % cmdItems.length;
    highlightCommand();
  }
  function runCommand(i) {
    const cmd = cmdItems[i];
    closeCommandPalette();
    if (cmd && typeof cmd.run === "function") setTimeout(cmd.run, 60);
  }
  function openCommandPalette() {
    buildCommandPalette();
    cmdBackdrop.classList.add("open");
    document.body.classList.add("no-scroll");
    cmdInput.value = "";
    renderCommandItems("");
    setTimeout(() => cmdInput.focus(), 40);
  }
  function closeCommandPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
  window.openCommandPalette = openCommandPalette;

  function bindGlobalKeys() {
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdBackdrop && cmdBackdrop.classList.contains("open")) closeCommandPalette();
        else openCommandPalette();
        return;
      }
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault(); openCommandPalette(); return;
      }
      if (e.key === "Escape") {
        closeCommandPalette();
        closeModal();
        const menu = $("#mobile-menu");
        if (menu && menu.classList.contains("open")) {
          menu.classList.remove("open"); menu.setAttribute("aria-hidden", "true");
          document.body.classList.remove("no-scroll");
        }
      }
    });
  }

  /* =========================================================
     通用弹窗
     ========================================================= */
  let modalBackdrop;
  function ensureModal() {
    if (modalBackdrop) return;
    modalBackdrop = document.createElement("div");
    modalBackdrop.className = "modal-backdrop";
    modalBackdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div id="modal-content"></div></div>`;
    document.body.appendChild(modalBackdrop);
    modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
  }
  function openModal(html) {
    ensureModal();
    $("#modal-content", modalBackdrop).innerHTML = html;
    modalBackdrop.classList.add("open");
    document.body.classList.add("no-scroll");
    const closeBtn = $("[data-close-modal]", modalBackdrop);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    const modal = $(".modal", modalBackdrop);
    if (modal) modal.scrollTop = 0;
    setTimeout(() => { const b = $("[data-close-modal]", modalBackdrop); if (b) b.focus(); }, 60);
  }
  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }
  window.openModal = openModal;
  window.closeModal = closeModal;

  function modalHeader(title) {
    return `<div class="modal-head"><h3>${esc(title)}</h3><button class="icon-btn" type="button" data-close-modal aria-label="关闭">✕</button></div>`;
  }

  /* =========================================================
     光标 & 点击星星 & 滚动出现 & 倾斜
     ========================================================= */
  function initCursor() {
    if (reduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const dot = document.createElement("div"); dot.className = "cursor-dot";
    const ring = document.createElement("div"); ring.className = "cursor-ring";
    document.body.append(dot, ring);
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      const hit = e.target.closest && e.target.closest("a, button, .card, .mole-hole, [data-tilt], input, textarea");
      ring.classList.toggle("grow", !!hit);
    });
  }

  function initClickSparks() {
    if (reduceMotion) return;
    const symbols = ["✦", "✧", "✨", "⭐", "◆"];
    document.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      const n = 4;
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        s.className = "spark";
        s.textContent = symbols[(Math.random() * symbols.length) | 0];
        s.style.left = e.clientX + "px";
        s.style.top = e.clientY + "px";
        s.style.setProperty("--dx", (Math.random() * 70 - 35) + "px");
        s.style.setProperty("--dy", (Math.random() * 50 - 40) + "px");
        s.style.setProperty("--rot", (Math.random() * 240 - 120) + "deg");
        s.style.color = CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0];
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 650);
      }
    }, { passive: true });
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add("in"), delay);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    els.forEach((el) => io.observe(el));
  }
  window.refreshReveal = initReveal;

  function initTilt() {
    if (reduceMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translate(-3px,-3px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });
  }

  function initPageTransitions() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/i.test(href)) return;
      if (a.hostname && a.hostname !== location.hostname) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(() => { location.href = href; }, reduceMotion ? 0 : 170);
    });
    window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));
  }

  /* =========================================================
     页面渲染：首页
     ========================================================= */
  function renderHome() {
    const eyebrowEl = $("#hero-eyebrow");
    if (eyebrowEl && Array.isArray(SITE.heroLines) && SITE.heroLines.length) {
      let ei = 0;
      eyebrowEl.textContent = SITE.heroLines[0];
      eyebrowEl.classList.add("eyebrow-cycle");
      eyebrowEl.title = "点我换一句";
      eyebrowEl.setAttribute("role", "button");
      eyebrowEl.setAttribute("tabindex", "0");
      const cycle = () => {
        ei = (ei + 1) % SITE.heroLines.length;
        eyebrowEl.textContent = SITE.heroLines[ei];
        eyebrowEl.classList.remove("pop");
        void eyebrowEl.offsetWidth;
        eyebrowEl.classList.add("pop");
      };
      eyebrowEl.addEventListener("click", cycle);
      eyebrowEl.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cycle(); } });
    }
    const greetEl = $("#hero-greeting");
    if (greetEl) {
      const h = new Date().getHours();
      const g = h < 6 ? "夜深了" : h < 11 ? "早上好" : h < 14 ? "中午好" : h < 18 ? "下午好" : "晚上好";
      greetEl.textContent = g + "，";
    }
    const nameEl = $("#hero-name"); if (nameEl) nameEl.textContent = SITE.name || "Anvirnxy";
    const avatarEl = $("#hero-avatar"); if (avatarEl) avatarEl.textContent = SITE.avatarEmoji || "🪐";
    const avatarName = $("#avatar-name"); if (avatarName) avatarName.textContent = "@" + String(SITE.englishName || SITE.name || "Anvirnxy").toLowerCase();
    const tagline = $("#hero-tagline"); if (tagline) tagline.textContent = SITE.tagline || "";
    const statusEl = $("#hero-status"); if (statusEl) statusEl.textContent = SITE.status || "";
    const locEl = $("#hero-location"); if (locEl) locEl.innerHTML = flagsHTML(SITE.locationFlags) || esc(SITE.location || "");

    // 角色轮播
    const roleEl = $("#role-text");
    if (roleEl && Array.isArray(SITE.roles) && SITE.roles.length) {
      let idx = 0;
      roleEl.textContent = SITE.roles[0];
      if (!reduceMotion) {
        setInterval(() => {
          idx = (idx + 1) % SITE.roles.length;
          roleEl.classList.add("pop");
          roleEl.textContent = SITE.roles[idx];
          setTimeout(() => roleEl.classList.remove("pop"), 320);
        }, 2300);
      }
    }

    // 数据条
    const statsEl = $("#home-stats");
    if (statsEl && Array.isArray(SITE.stats)) {
      statsEl.innerHTML = SITE.stats.map((s) => `
        <div class="stat-card card reveal" data-tilt><span class="num">${esc(s.num)}</span><span class="lbl">${esc(s.label)}</span></div>`).join("");
    }
    // 关键词
    const kwEl = $("#home-keywords");
    if (kwEl && Array.isArray(SITE.keywords)) {
      kwEl.innerHTML = SITE.keywords.map((k, i) => `
        <div class="card kw-card hoverable reveal" data-delay="${i * 80}">
          <span class="kw-no">0${i + 1}</span>
          <div class="kw-emoji">${esc(k.emoji)}</div>
          <h3>${esc(k.title)}</h3>
          <p>${esc(k.text)}</p>
        </div>`).join("");
    }
    // 精选项目
    const projEl = $("#home-projects");
    if (projEl && Array.isArray(SITE.projects)) {
      projEl.innerHTML = SITE.projects.slice(0, 3).map((p, i) => projectCardHTML(p, i)).join("");
      bindProjectCards(projEl);
    }
    // 精选手记
    const notesEl = $("#home-notes");
    if (notesEl && Array.isArray(SITE.notes)) {
      notesEl.innerHTML = SITE.notes.slice(0, 2).map((n, i) => noteCardHTML(n, i)).join("");
      bindNoteCards(notesEl);
    }
    // 播客展示区
    const podEl = $("#home-podcast");
    if (podEl && SITE.podcast) {
      const pod = SITE.podcast;
      const platforms = (pod.platforms || []).map((pf) => {
        if (pf.url) {
          return `<a class="btn ghost sm" href="${esc(pf.url)}" target="_blank" rel="noopener noreferrer">${esc(pf.icon)} ${esc(pf.label)}</a>`;
        }
        return `<button class="btn ghost sm" type="button" data-copy="${esc(pod.title)}" data-copy-msg="${esc("已复制「" + pod.title + "」，去 " + pf.label + " 搜索即可收听")}">${esc(pf.icon)} ${esc(pf.label)}</button>`;
      }).join("");
      podEl.innerHTML = `
        <div class="card podcast-band reveal">
          <div class="podcast-main">
            <div class="podcast-cover" aria-hidden="true">${esc(pod.emoji || "🎙️")}</div>
            <div>
              <span class="eyebrow">${esc(pod.kicker || "我的播客")}</span>
              <h2>《${esc(pod.title)}》</h2>
              <p>${esc(pod.intro || "")}</p>
            </div>
          </div>
          <div class="podcast-platforms">${platforms}</div>
        </div>`;
    }

    // 兴趣菜单入口（首页）
    const hobbyEl = $("#home-hobbies");
    if (hobbyEl && Array.isArray(SITE.hobbies)) {
      hobbyEl.innerHTML = SITE.hobbies.map((h) => `
        <a class="hobby-pill" href="hobbies/${esc(h.slug)}.html" style="--hobby-color:${esc(h.color)}">
          <span class="hp-emoji" aria-hidden="true">${esc(h.emoji)}</span><span>${esc(h.name)}</span>
        </a>`).join("");
    }

    // 时间线预览（关于页）
    const nowEl = $("#home-now");
    if (nowEl && SITE.about && Array.isArray(SITE.about.currently)) {
      nowEl.innerHTML = SITE.about.currently.map((c) => `
        <div class="now-item card hoverable reveal">
          <span class="n-emoji">${esc(c.emoji)}</span>
          <div><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>
        </div>`).join("");
    }
  }

  /* =========================================================
     项目卡片 / 弹窗
     ========================================================= */
  function projectCardHTML(p, i) {
    return `
      <article class="card project-card hoverable reveal" data-delay="${(i % 3) * 70}" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="查看项目：${esc(p.title)}">
        <div class="project-cover" style="background:${esc(p.color)}">
          <span class="cat">${esc(p.category)}</span>
          <span class="year">${esc(p.year)}</span>
          <span class="emoji">${esc(p.emoji)}</span>
        </div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="project-tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <span class="project-more">看看详情 <span class="arrow">→</span></span>
        </div>
      </article>`;
  }
  function bindProjectCards(root) {
    $$("[data-project]", root).forEach((card) => {
      const open = () => openProject(card.dataset.project);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }
  function openProject(id) {
    const p = (SITE.projects || []).find((x) => x.id === id);
    if (!p) return;
    const actions = [];
    if (p.links && p.links.demo) {
      actions.push(`<a class="btn coral sm" href="${esc(p.links.demo)}" target="_blank" rel="noopener noreferrer">🔗 ${esc(p.links.demoLabel || "去看看")}</a>`);
    }
    if (p.links && p.links.code) {
      actions.push(`<a class="btn ghost sm" href="${esc(p.links.code)}" target="_blank" rel="noopener noreferrer">💻 查看代码</a>`);
    }
    if (p.links && Array.isArray(p.links.more)) {
      p.links.more.forEach((l) => {
        actions.push(`<a class="btn ghost sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.icon || "🔗")} ${esc(l.label)}</a>`);
      });
    }
    if (p.copy) {
      actions.push(`<button class="btn lilac sm" type="button" data-copy="${esc(p.copy.value)}" data-copy-msg="${esc(p.copy.msg || "已复制 ✓")}">📋 ${esc(p.copy.label || "复制")}</button>`);
    }
    actions.push(`<button class="btn mint sm" type="button" data-confetti>🎉 鼓励一下</button>`);
    openModal(`
      ${modalHeader(p.title)}
      <div class="modal-cover" style="background:${esc(p.color)}"><span>${esc(p.emoji)}</span></div>
      <div class="modal-body">
        <div class="project-tags" style="margin-bottom:14px">
          <span class="tag">${esc(p.category)}</span><span class="tag">${esc(p.year)}</span>
          ${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        <p>${esc(p.summary)}</p>
        <h4>✨ 亮点</h4>
        <ul class="checklist">${(p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        ${p.qr ? `<div class="qr-box"><img src="${esc(p.qr)}" alt="公众号二维码" loading="lazy"><span>微信扫一扫，关注公众号「Xareox」</span></div>` : ""}
        <div class="modal-actions">${actions.join("")}</div>
      </div>`);
    bindConfettiButtons(modalBackdrop);
  }

  /* =========================================================
     手记卡片 / 弹窗
     ========================================================= */
  function noteCardHTML(n, i) {
    return `
      <article class="card note-card hoverable reveal" data-delay="${(i % 2) * 80}" data-note="${esc(n.id)}" tabindex="0" role="button" aria-label="阅读手记：${esc(n.title)}">
        <div class="note-emoji" style="background:${esc(n.color)}">${esc(n.emoji)}</div>
        <div>
          <div class="note-meta"><span>${esc(n.date)}</span><span>·</span><span>${esc(n.category)}</span><span>·</span><span>${esc(n.readTime)}</span></div>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
        </div>
      </article>`;
  }
  function bindNoteCards(root) {
    $$("[data-note]", root).forEach((card) => {
      const open = () => openNote(card.dataset.note);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }
  function openNote(id) {
    const n = (SITE.notes || []).find((x) => x.id === id);
    if (!n) return;
    openModal(`
      ${modalHeader(n.title)}
      <div class="modal-cover" style="background:${esc(n.color)}"><span>${esc(n.emoji)}</span></div>
      <div class="modal-body">
        <div class="note-meta" style="display:flex;gap:10px;flex-wrap:wrap;font-size:.84rem;color:var(--muted);font-weight:600;margin-bottom:16px">
          <span>${esc(n.date)}</span><span>·</span><span>${esc(n.category)}</span><span>·</span><span>${esc(n.readTime)}</span>
        </div>
        <article>${(n.body || []).map((para) => `<p>${esc(para)}</p>`).join("")}</article>
        <div class="modal-actions">
          <button class="btn mint sm" type="button" data-confetti>🎉 写得不错</button>
          <a class="btn ghost sm" href="${BASE}notes.html">← 返回手记</a>
        </div>
      </div>`);
    bindConfettiButtons(modalBackdrop);
  }

  /* =========================================================
     照片轮播（仅在视口内自动切换，悬停暂停）
     ========================================================= */
  function buildPhotoCarousel(root, photos) {
    if (!root || !Array.isArray(photos) || !photos.length) return;
    const stage = $(".photo-stage", root);
    if (!stage) return;
    const dotsEl = $(".photo-dots", root);
    const capEl = $(".photo-caption", root);
    const INTERVAL = 2600;
    let slides = [];
    let index = 0, timer = null, visible = false, paused = false;

    const update = () => {
      slides.forEach((s, i) => s.img.classList.toggle("active", i === index));
      if (capEl) capEl.textContent = slides[index] ? (slides[index].caption || "") : "";
      if (dotsEl) $$(".photo-dot", dotsEl).forEach((d, i) => d.classList.toggle("active", i === index));
    };
    const buildDots = () => {
      if (!dotsEl) return;
      dotsEl.innerHTML = slides.map((_, i) => `<button type="button" class="photo-dot" aria-label="第 ${i + 1} 张照片"></button>`).join("");
      $$(".photo-dot", dotsEl).forEach((d, i) => d.addEventListener("click", () => { index = i; update(); restart(); }));
    };
    const next = () => { if (slides.length > 1) { index = (index + 1) % slides.length; update(); } };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    const start = () => {
      if (timer || !visible || paused || reduceMotion || slides.length < 2) return;
      timer = setInterval(next, INTERVAL);
    };
    const restart = () => { stop(); start(); };

    photos.forEach((p) => {
      const img = new Image();
      img.alt = p.caption || "";
      img.className = "photo-slide";
      img.decoding = "async";
      img.addEventListener("load", () => {
        root.classList.remove("no-photos");
        slides.push({ img, caption: p.caption || "" });
        buildDots();
        update();
        start();
      });
      img.addEventListener("error", () => { img.remove(); });
      img.src = p.src;
      stage.appendChild(img);
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) start(); else stop();
        });
      }, { threshold: 0.2 });
      io.observe(root);
    } else {
      visible = true;
      start();
    }

    root.setAttribute("tabindex", "0");
    root.addEventListener("mouseenter", () => { paused = true; stop(); });
    root.addEventListener("mouseleave", () => { paused = false; start(); });
    root.addEventListener("focusin", () => { paused = true; stop(); });
    root.addEventListener("focusout", () => { paused = false; start(); });
    root.addEventListener("keydown", (e) => {
      if (!slides.length) return;
      if (e.key === "ArrowRight") { next(); restart(); }
      if (e.key === "ArrowLeft") { index = (index - 1 + slides.length) % slides.length; update(); restart(); }
    });
  }

  function initPhotoCarousels() {
    const photos = SITE.photos || [];
    if (!photos.length) return;
    $$("[data-carousel]").forEach((root) => buildPhotoCarousel(root, photos));
  }

  /* =========================================================
     关于页
     ========================================================= */
  function renderAbout() {
    const textEl = $("#about-text");
    if (textEl && SITE.about) {
      textEl.innerHTML = SITE.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
        `<div class="sign">${esc(SITE.about.sign || "")}</div>`;
    }
    const pfEl = $("#profile-card");
    if (pfEl) {
      pfEl.innerHTML = `
        <div class="pf-avatar">${esc(SITE.avatarEmoji || "🪞")}</div>
        <h3>${esc(SITE.name || "全炳坤")}</h3>
        <div class="pf-role">${esc(SITE.tagline || "")}</div>
        <ul class="pf-rows">
          <li><span>🎂 生日</span><span>${esc(SITE.birthday || "—")} · ${esc(SITE.zodiac || "")}</span></li>
          <li><span>📍 坐标</span><span>${esc(SITE.location || "—")}</span></li>
          <li><span>🧭 MBTI</span><span>${esc(SITE.mbti || "—")}</span></li>
          <li><span>💬 微信</span><span>${esc(SITE.wechat || "—")}</span></li>
        </ul>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn coral sm" type="button" data-copy="${esc(SITE.wechat || "")}" data-copy-msg="已复制微信号「${esc(SITE.wechat || "")}」，打开微信添加好友即可">💬 复制微信号</button>
          <a class="btn ghost sm" href="contact.html">更多联系方式</a>
        </div>`;
    }
    const factsEl = $("#about-facts");
    if (factsEl && SITE.about) {
      factsEl.innerHTML = SITE.about.facts.map((f, i) => `
        <div class="card fact-card reveal" data-delay="${(i % 4) * 60}">
          <span class="f-emoji">${esc(f.emoji)}</span>
          <h4>${f.flags ? flagsHTML(SITE.locationFlags) : esc(f.title)}</h4>
          <p>${esc(f.text)}</p>
        </div>`).join("");
    }
    const nowEl = $("#about-now");
    if (nowEl && SITE.about) {
      nowEl.innerHTML = SITE.about.currently.map((c) => `
        <div class="now-item card hoverable reveal">
          <span class="n-emoji">${esc(c.emoji)}</span>
          <div><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>
        </div>`).join("");
    }
    const symEl = $("#about-symbols");
    if (symEl && SITE.about && SITE.about.symbols) {
      const s = SITE.about.symbols;
      symEl.innerHTML = `
        <div class="section-head reveal">
          <span class="eyebrow">🔮 ${esc(s.kicker || "抓周")}</span>
          <h2>${esc(s.title || "")}</h2>
          <p>${esc(s.text || "")}</p>
        </div>
        <div class="symbols-grid">
          ${(s.items || []).map((it, i) => `
            <div class="card symbol-card reveal" data-delay="${i * 80}">
              <span class="sym-emoji" aria-hidden="true">${esc(it.emoji)}</span>
              <span class="sym-line">${esc(it.line)}</span>
              <h3>${esc(it.name)}</h3>
              <p>${esc(it.desc)}</p>
            </div>`).join("")}
        </div>`;
    }

    const perEl = $("#about-persona");
    if (perEl && SITE.about && SITE.about.persona) {
      const p = SITE.about.persona;
      perEl.innerHTML = `
        <div class="card persona-card reveal">
          <span class="eyebrow">🧭 ${esc(p.kicker || "性格侧写")}</span>
          <h2>${esc(p.title || "")}</h2>
          <p class="persona-text">${esc(p.text || "")}</p>
          <div class="persona-chips">${(p.traits || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          <blockquote class="persona-quote">“${esc(p.quote || "")}”</blockquote>
          <p class="persona-direction">${esc(p.direction || "")}</p>
        </div>`;
    }

    const hobEl = $("#about-hobbies");
    if (hobEl && SITE.about && Array.isArray(SITE.about.hobbies)) {
      hobEl.innerHTML = `
        <div class="section-head reveal">
          <span class="eyebrow">🎈 ${esc(SITE.about.hobbiesKicker || "兴趣爱好")}</span>
          <h2>${esc(SITE.about.hobbiesTitle || "我的兴趣清单")}</h2>
          <p>${esc(SITE.about.hobbiesNote || "")}</p>
        </div>
        <div class="hobby-grid">
          ${SITE.about.hobbies.map((h, i) => `
            <div class="hobby-item reveal" data-delay="${(i % 8) * 40}">
              <span class="hobby-emoji" aria-hidden="true">${esc(h.emoji)}</span>
              <strong>${esc(h.name)}</strong>
              <span class="hobby-note">${esc(h.note || "")}</span>
            </div>`).join("")}
        </div>`;
    }

    renderSkills("#about-skills");
    renderTimeline("#about-timeline", 3);
  }

  /* =========================================================
     技能条 / 时间线
     ========================================================= */
  function renderSkills(selector) {
    const el = $(selector);
    if (!el || !Array.isArray(SITE.skills)) return;
    el.innerHTML = SITE.skills.map((s) => `
      <div class="skill-row reveal">
        <div class="skill-top"><span>${esc(s.name)}</span><span>${Number(s.level) || 0}%</span></div>
        <div class="skill-track"><div class="skill-fill" data-level="${Number(s.level) || 0}" style="background:${esc(s.color)}"></div></div>
      </div>`).join("");
    const fill = (bar) => { bar.style.width = Math.max(0, Math.min(100, Number(bar.dataset.level) || 0)) + "%"; };
    if ("IntersectionObserver" in window && !reduceMotion) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { setTimeout(() => fill(entry.target), 150); io.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      $$(".skill-fill", el).forEach((bar) => io.observe(bar));
    } else {
      $$(".skill-fill", el).forEach(fill);
    }
  }

  function renderTimeline(selector, limit) {
    const el = $(selector);
    if (!el || !Array.isArray(SITE.timeline)) return;
    const items = limit ? SITE.timeline.slice(0, limit) : SITE.timeline;
    el.innerHTML = items.map((t, i) => `
      <div class="tl-item reveal" data-delay="${i * 60}">
        <div class="card tl-card">
          <div class="tl-top"><span class="tl-year">${esc(t.year)}</span><h3>${esc(t.title)}</h3></div>
          <div class="tl-org">${esc(t.org)}</div>
          <p>${esc(t.desc)}</p>
        </div>
      </div>`).join("");
  }

  /* =========================================================
     项目页
     ========================================================= */
  function renderProjectsPage() {
    const grid = $("#projects-grid");
    const filterBar = $("#project-filters");
    if (!grid || !Array.isArray(SITE.projects)) return;
    const cats = ["全部", ...Array.from(new Set(SITE.projects.map((p) => p.category)))];
    const params = new URLSearchParams(location.search);
    let active = cats.includes(params.get("cat")) ? params.get("cat") : "全部";

    const draw = () => {
      const list = active === "全部" ? SITE.projects : SITE.projects.filter((p) => p.category === active);
      grid.innerHTML = list.length
        ? list.map((p, i) => projectCardHTML(p, i)).join("")
        : `<div class="card center" style="grid-column:1/-1;padding:40px">这个分类下还没有项目，换一个看看？</div>`;
      bindProjectCards(grid);
      window.refreshReveal();
      initTilt();
    };
    if (filterBar) {
      filterBar.innerHTML = cats.map((c) =>
        `<button class="filter-btn ${c === active ? "active" : ""}" type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        active = btn.dataset.cat;
        $$(".filter-btn", filterBar).forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    }
    draw();

    if (params.get("random") === "1") {
      const pick = SITE.projects[(Math.random() * SITE.projects.length) | 0];
      if (pick) setTimeout(() => openProject(pick.id), 450);
    }
  }

  /* =========================================================
     手记页
     ========================================================= */
  function renderNotesPage() {
    const grid = $("#notes-grid");
    const filterBar = $("#note-filters");
    if (!grid || !Array.isArray(SITE.notes)) return;
    const cats = ["全部", ...Array.from(new Set(SITE.notes.map((n) => n.category)))];
    let active = "全部";
    const draw = () => {
      const list = active === "全部" ? SITE.notes : SITE.notes.filter((n) => n.category === active);
      grid.innerHTML = list.length
        ? list.map((n, i) => noteCardHTML(n, i)).join("")
        : `<div class="card center" style="grid-column:1/-1;padding:40px">这里还空着，等我写点新的 ✍️</div>`;
      bindNoteCards(grid);
      window.refreshReveal();
    };
    if (filterBar) {
      filterBar.innerHTML = cats.map((c) =>
        `<button class="filter-btn ${c === active ? "active" : ""}" type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        active = btn.dataset.cat;
        $$(".filter-btn", filterBar).forEach((b) => b.classList.toggle("active", b === btn));
        draw();
      });
    }
    draw();
  }

  /* =========================================================
     简历页
     ========================================================= */
  function renderResumePage() {
    const skillEl = $("#resume-skills");
    if (skillEl && SITE.resume && Array.isArray(SITE.resume.skillGroups)) {
      skillEl.innerHTML = SITE.resume.skillGroups.map((g) => `
        <div class="skill-group reveal">
          <h4>${esc(g.icon || "🔹")} ${esc(g.title || "")}</h4>
          <p>${esc(g.text || "")}</p>
        </div>`).join("");
    } else {
      renderSkills("#resume-skills");
    }

    const sumEl = $("#resume-summary");
    if (sumEl && SITE.resume) {
      sumEl.innerHTML = `
        <p style="margin: 0 0 12px; color: var(--muted);">${esc(SITE.resume.summary || "")}</p>
        <div class="persona-chips" style="margin: 0;">
          <span class="chip">🎯 ${esc(SITE.resume.direction || "")}</span>
          <span class="chip">💬 微信 ${esc(SITE.wechat || "")}</span>
          <span class="chip">✉️ ${esc(SITE.email || "")}</span>
        </div>`;
    }

    const eduEl = $("#resume-education");
    if (eduEl && SITE.resume && Array.isArray(SITE.resume.education)) {
      eduEl.innerHTML = SITE.resume.education.map((e, i) => `
        <div class="card edu-card reveal" data-delay="${i * 70}">
          <div class="exp-head">
            <div>
              <h3>${esc(e.school)}</h3>
              <div class="exp-role">${esc(e.degree)}</div>
            </div>
            <span class="exp-period">${esc(e.period)}</span>
          </div>
          <p>${esc(e.detail || "")}</p>
          ${e.extra ? `<p class="edu-extra">${esc(e.extra)}</p>` : ""}
          <div class="project-tags">${(e.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>`).join("");
    }

    const expEl = $("#resume-experiences");
    if (expEl && SITE.resume && Array.isArray(SITE.resume.experiences)) {
      expEl.innerHTML = SITE.resume.experiences.map((x, i) => `
        <div class="card exp-card reveal" data-delay="${i * 70}">
          <div class="exp-head">
            <div>
              <h3>${esc(x.role)}</h3>
              <div class="exp-org">${esc(x.org)}</div>
            </div>
            <span class="exp-period">${esc(x.period)}</span>
          </div>
          <ul class="exp-bullets">${(x.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          <div class="project-tags">${(x.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>`).join("");
    }

    const projEl = $("#resume-projects");
    if (projEl && SITE.resume && Array.isArray(SITE.resume.projects)) {
      projEl.innerHTML = SITE.resume.projects.map((x, i) => `
        <div class="card exp-card reveal" data-delay="${i * 70}">
          <div class="exp-head">
            <div>
              <h3>${esc(x.role)}</h3>
              <div class="exp-org">${esc(x.org)}</div>
            </div>
            <span class="exp-period">${esc(x.period)}</span>
          </div>
          <ul class="exp-bullets">${(x.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          <div class="project-tags">${(x.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>`).join("");
    }

    const awardsEl = $("#resume-awards");
    if (awardsEl && Array.isArray(SITE.awards)) {
      awardsEl.innerHTML = SITE.awards.map((a, i) => `
        <div class="card award-item reveal" data-delay="${i * 60}">
          <span class="a-emoji">${esc(a.emoji)}</span>
          <div class="a-txt"><strong>${esc(a.title)}</strong><span>${esc(a.year)}</span></div>
        </div>`).join("");
    }
    const printBtn = $("#print-resume");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    const confettiBtn = $("#resume-confetti");
    if (confettiBtn) confettiBtn.addEventListener("click", () => confettiBurst(innerWidth / 2, innerHeight / 2, 110));
  }

  /* =========================================================
     联系页
     ========================================================= */
  function renderContactPage() {
    const linksEl = $("#contact-links");
    if (linksEl && Array.isArray(SITE.socials)) {
      linksEl.innerHTML = SITE.socials.map((s) => {
        const icon = `<span class="cl-ico">${esc(s.icon)}</span>`;
        const txt = `<span class="cl-txt"><strong>${esc(s.label)}</strong><span>${esc(s.handle || s.url || "")}</span></span>`;
        if (!s.url) {
          const copyVal = s.copy || s.label;
          const copyMsg = s.copyMsg || ("已复制「" + copyVal + "」，去对应平台搜索即可找到我");
          return `<button class="card contact-link hoverable" type="button" data-copy="${esc(copyVal)}" data-copy-msg="${esc(copyMsg)}">
            ${icon}${txt}<span class="cl-go">📋</span>
          </button>`;
        }
        const isMail = String(s.url).startsWith("mailto:");
        return `<a class="card contact-link hoverable" href="${esc(s.url)}" ${isMail ? "" : 'target="_blank" rel="noopener noreferrer"'}>
          ${icon}${txt}<span class="cl-go">↗</span>
        </a>`;
      }).join("");
    }
    const hintEl = $("#contact-copy-card");
    if (hintEl && SITE.contactHint) {
      const h = SITE.contactHint;
      hintEl.innerHTML = `
        <h3 style="font-size: 1.1rem; margin-bottom: 6px;">📋 ${esc(h.title || "")}</h3>
        <p style="font-size: .92rem; color: rgba(27,27,47,.8); margin-bottom: 14px;">${esc(h.text || "")}</p>
        <button class="btn ghost sm" type="button" data-copy="${esc(h.copyValue || "")}" data-copy-msg="${esc(h.copyMsg || "已复制 ✓")}">${esc(h.copyLabel || "复制")}</button>`;
    }
    const qrEl = $("#wechat-qr-card");
    if (qrEl && SITE.wechatQR) {
      qrEl.innerHTML = `
        <h3 style="font-size: 1.05rem; margin-bottom: 6px;">📱 扫码关注公众号</h3>
        <p style="font-size: .9rem; color: var(--muted); margin-bottom: 14px;">微信扫一扫，关注「Xareox」，新文章会第一时间出现。</p>
        <div class="qr-wrap"><img src="${esc(SITE.wechatQR)}" alt="公众号 Xareox 二维码" loading="lazy"></div>`;
    }
    bindGuestbook();
  }

  function guestbookKey() { return "anvir-guestbook-v1"; }
  function loadGuestbook() {
    const saved = store.get(guestbookKey(), null);
    if (Array.isArray(saved)) return saved;
    const seed = (SITE.guestbookSeed || []).map((g) => ({ ...g }));
    store.set(guestbookKey(), seed);
    return seed;
  }
  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  function bindGuestbook() {
    const form = $("#guestbook-form");
    const listEl = $("#guestbook-list");
    if (!form || !listEl) return;
    const draw = () => {
      const items = loadGuestbook();
      listEl.innerHTML = items.length
        ? items.map((g) => `
          <div class="guest-item">
            <div class="g-head"><span class="g-name">${esc(g.name)}</span><span class="g-time">${esc(g.time)}</span></div>
            <p class="g-text">${esc(g.text)}</p>
          </div>`).join("")
        : `<div class="guest-item"><p class="g-text muted">还没有留言，来抢个沙发吧 🛋️</p></div>`;
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = $("#gb-name", form);
      const textInput = $("#gb-text", form);
      const name = (nameInput.value || "").trim() || "匿名小伙伴";
      const text = (textInput.value || "").trim();
      if (!text) { toast("先写点什么再发送吧 ✍️"); textInput.focus(); return; }
      const items = loadGuestbook();
      items.unshift({ name, text: text.slice(0, 300), time: formatNow() });
      store.set(guestbookKey(), items);
      form.reset();
      draw();
      confettiBurst(innerWidth / 2, innerHeight * 0.62, 90);
      toast("留言已发布（保存在本机浏览器里）🎉", 2600);
    });
    draw();
  }

  /* =========================================================
     彩带按钮绑定
     ========================================================= */
  function bindConfettiButtons(root = document) {
    $$("[data-confetti]", root).forEach((btn) => {
      if (btn.dataset.confettiBound) return;
      btn.dataset.confettiBound = "1";
      btn.addEventListener("click", (e) => {
        const r = btn.getBoundingClientRect();
        confettiBurst(r.left + r.width / 2, r.top, 90);
      });
    });
  }

  function bindCopyButtons() {
    document.addEventListener("click", (e) => {
      const el = e.target.closest && e.target.closest("[data-copy]");
      if (!el) return;
      e.preventDefault();
      const value = el.getAttribute("data-copy") || "";
      if (!value) return;
      copyText(value, el.getAttribute("data-copy-msg") || "已复制 ✓");
    });
  }

  /* =========================================================
     启动
     ========================================================= */
  function init() {
    renderChrome();
    applyTheme();
    bindChrome();
    bindCopyButtons();
    bindGlobalKeys();
    initCursor();
    initClickSparks();
    initPageTransitions();

    switch (page) {
      case "home":       renderHome(); break;
      case "about":      renderAbout(); break;
      case "projects":   renderProjectsPage(); break;
      case "resume":     renderResumePage(); break;
      case "notes":      renderNotesPage(); break;
      case "contact":    renderContactPage(); break;
      default: break;
    }
    initPhotoCarousels();
    initReveal();
    initTilt();
    bindConfettiButtons();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
