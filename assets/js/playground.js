/* =========================================================
   Anvirnxy · Playground — 游乐场小游戏
   1) 敲掉 Bug（30 秒反应小游戏，最高分存本地）
   2) 今日签（随机灵感）
   3) 跟着圆圈深呼吸
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SITE = window.SITE || {};
  const BUGS = ["🐛", "🪲", "🐞", "🦗", "🕷️"];

  /* ---------- 1. 敲掉 Bug ---------- */
  const board = $("#game-board");
  const scoreEl = $("#game-score");
  const timeEl = $("#game-time");
  const bestEl = $("#game-best");
  const startBtn = $("#game-start");
  const msgEl = $("#game-msg");

  const BEST_KEY = "anvir-bug-best";
  const GAME_SECONDS = 30;
  let holes = [];
  let score = 0, timeLeft = GAME_SECONDS, running = false;
  let spawnTimer = null, countdownTimer = null, hideTimers = [];

  function readBest() {
    try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch (e) { return 0; }
  }
  function writeBest(v) {
    try { localStorage.setItem(BEST_KEY, String(v)); } catch (e) { /* 忽略隐私模式 */ }
  }
  function paintHud() {
    if (scoreEl) scoreEl.textContent = score;
    if (timeEl) timeEl.textContent = timeLeft;
    if (bestEl) bestEl.textContent = readBest();
  }

  function buildBoard() {
    if (!board) return;
    board.innerHTML = "";
    holes = [];
    for (let i = 0; i < 9; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mole-hole";
      btn.setAttribute("aria-label", "地洞 " + (i + 1));
      btn.innerHTML = `<span class="bug" aria-hidden="true">🐛</span>`;
      btn.addEventListener("click", () => whack(i));
      board.appendChild(btn);
      holes.push({ el: btn, bugEl: btn.querySelector(".bug"), up: false, hit: false });
    }
  }

  function whack(i) {
    if (!running) { if (msgEl) msgEl.textContent = "先点「开始挑战」再敲哦 👆"; return; }
    const h = holes[i];
    if (!h || !h.up || h.hit) return;
    h.hit = true;
    h.up = false;
    score++;
    h.el.classList.remove("up");
    h.bugEl.textContent = "💥";
    paintHud();
    setTimeout(() => {
      if (!h.up) h.bugEl.textContent = BUGS[(Math.random() * BUGS.length) | 0];
    }, 180);
  }

  function spawn() {
    if (!running) return;
    const free = holes.map((h, i) => ({ h, i })).filter((x) => !x.h.up);
    if (free.length) {
      const pick = free[(Math.random() * free.length) | 0];
      const h = pick.h;
      h.up = true;
      h.hit = false;
      h.bugEl.textContent = BUGS[(Math.random() * BUGS.length) | 0];
      h.el.classList.add("up");
      const life = 620 + Math.random() * 520;
      const t = setTimeout(() => {
        if (h.up) { h.up = false; h.el.classList.remove("up"); }
      }, life);
      hideTimers.push(t);
    }
    const gap = Math.max(360, 760 - (GAME_SECONDS - timeLeft) * 9) + Math.random() * 260;
    spawnTimer = setTimeout(spawn, gap);
  }

  function endGame() {
    running = false;
    clearTimeout(spawnTimer);
    clearInterval(countdownTimer);
    hideTimers.forEach(clearTimeout);
    hideTimers = [];
    holes.forEach((h) => { h.up = false; h.el.classList.remove("up"); h.bugEl.textContent = BUGS[(Math.random() * BUGS.length) | 0]; });

    const prevBest = readBest();
    let record = false;
    if (score > prevBest) { writeBest(score); record = true; }
    paintHud();
    if (startBtn) { startBtn.disabled = false; startBtn.textContent = "🔁 再来一局"; }
    if (msgEl) {
      msgEl.textContent = record
        ? `🎉 新纪录！你敲掉了 ${score} 只 Bug，手速惊人！`
        : `本局敲掉 ${score} 只 Bug，最高纪录 ${Math.max(prevBest, score)}。再试一次？`;
    }
    if (record && window.confettiBurst && !reduceMotion) window.confettiBurst(innerWidth / 2, innerHeight / 2, 120);
  }

  function startGame() {
    if (!board) return;
    running = false;
    clearTimeout(spawnTimer);
    clearInterval(countdownTimer);
    hideTimers.forEach(clearTimeout);
    hideTimers = [];
    holes.forEach((h) => { h.up = false; h.hit = false; h.el.classList.remove("up"); h.bugEl.textContent = BUGS[(Math.random() * BUGS.length) | 0]; });

    score = 0;
    timeLeft = GAME_SECONDS;
    running = true;
    if (startBtn) { startBtn.disabled = true; startBtn.textContent = "游戏中…"; }
    if (msgEl) msgEl.textContent = "看到小虫冒头就点它！加油 ✨";
    paintHud();

    spawn();
    countdownTimer = setInterval(() => {
      timeLeft--;
      paintHud();
      if (timeLeft <= 0) endGame();
    }, 1000);
  }

  if (board) {
    buildBoard();
    paintHud();
    if (startBtn) startBtn.addEventListener("click", startGame);
  }

  /* ---------- 2. 今日签 ---------- */
  const fortuneEmoji = $("#fortune-emoji");
  const fortuneTag = $("#fortune-tag");
  const fortuneText = $("#fortune-text");
  const fortuneBtn = $("#fortune-btn");
  let lastFortune = -1;

  function drawFortune() {
    const list = SITE.fortunes || [];
    if (!list.length || !fortuneText) return;
    let idx = (Math.random() * list.length) | 0;
    if (list.length > 1 && idx === lastFortune) idx = (idx + 1) % list.length;
    lastFortune = idx;
    const f = list[idx];
    if (fortuneEmoji) fortuneEmoji.textContent = f.emoji;
    if (fortuneTag) fortuneTag.textContent = f.tag;
    fortuneText.style.opacity = "0";
    fortuneText.style.transform = "translateY(6px)";
    setTimeout(() => {
      fortuneText.textContent = f.text;
      fortuneText.style.transition = "opacity .3s ease, transform .3s ease";
      fortuneText.style.opacity = "1";
      fortuneText.style.transform = "none";
    }, 140);
  }
  if (fortuneBtn) fortuneBtn.addEventListener("click", () => {
    drawFortune();
    if (window.toast) window.toast("今日签已更新 ✨", 1500);
  });
  if (fortuneText) drawFortune();

  /* ---------- 3. 深呼吸 ---------- */
  const breatheCircle = $("#breathe-circle");
  const breatheBtn = $("#breathe-btn");
  const breatheLabel = $("#breathe-label");
  let breatheTimer = null, breatheOn = false, inhaling = false;

  function setBreathePhase(inhale) {
    inhaling = inhale;
    if (!breatheCircle) return;
    breatheCircle.classList.toggle("inhale", inhale);
    breatheCircle.classList.toggle("exhale", !inhale);
    if (breatheLabel) breatheLabel.textContent = inhale ? "慢慢吸气…" : "缓缓呼气…";
  }
  function stopBreathe() {
    breatheOn = false;
    clearInterval(breatheTimer);
    breatheTimer = null;
    if (breatheCircle) breatheCircle.classList.remove("inhale", "exhale");
    if (breatheLabel) breatheLabel.textContent = "准备好了就点开始";
    if (breatheBtn) breatheBtn.textContent = "🫧 开始深呼吸";
  }
  if (breatheBtn) {
    breatheBtn.addEventListener("click", () => {
      if (breatheOn) { stopBreathe(); return; }
      breatheOn = true;
      breatheBtn.textContent = "⏹ 停一下";
      setBreathePhase(true);
      breatheTimer = setInterval(() => setBreathePhase(!inhaling), 4000);
    });
  }

  /* ---------- 4. 记忆翻牌 ---------- */
  const memBoard = $("#memory-board");
  const memMoves = $("#mem-moves"), memPairs = $("#mem-pairs"), memMsg = $("#mem-msg"), memReset = $("#mem-reset");
  const MEM_EMOJI = ["🍵", "🍜", "🎧", "📷", "🧸", "🧱", "🌙", "⛺"];
  let memFirst = null, memLock = false, memMoveCount = 0, memPairCount = 0;

  function memShuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function memPaint() {
    if (memMoves) memMoves.textContent = memMoveCount;
    if (memPairs) memPairs.textContent = memPairCount;
  }
  function memResetBoard() {
    if (!memBoard) return;
    memFirst = null; memLock = false; memMoveCount = 0; memPairCount = 0;
    memPaint();
    if (memMsg) memMsg.textContent = "点一张卡片翻开它，再找另一张。";
    const deck = memShuffle(MEM_EMOJI.concat(MEM_EMOJI));
    memBoard.innerHTML = deck.map((emo, i) =>
      `<button class="mem-card" type="button" data-emo="${emo}" data-i="${i}" aria-label="第 ${i + 1} 张卡片"><span class="mem-face">❓</span></button>`).join("");
  }
  function memFlip(card) {
    if (!card || memLock) return;
    if (card.classList.contains("flip") || card.classList.contains("matched")) return;
    card.classList.add("flip");
    card.querySelector(".mem-face").textContent = card.dataset.emo;
    if (!memFirst) { memFirst = card; return; }
    memMoveCount++;
    const a = memFirst, b = card;
    memFirst = null;
    if (a.dataset.emo === b.dataset.emo) {
      a.classList.add("matched"); b.classList.add("matched");
      memPairCount++;
      memPaint();
      if (memPairCount === MEM_EMOJI.length) {
        if (memMsg) memMsg.textContent = `🎉 全部配对成功！一共用了 ${memMoveCount} 步。`;
        if (window.toast) window.toast("🎉 记忆翻牌通关！", 2400);
        if (window.confettiBurst && !reduceMotion) window.confettiBurst(innerWidth / 2, innerHeight / 2, 110);
      } else { memPaint(); }
    } else {
      memPaint();
      memLock = true;
      setTimeout(() => {
        [a, b].forEach((c) => { c.classList.remove("flip"); c.querySelector(".mem-face").textContent = "❓"; });
        memLock = false;
      }, 720);
    }
  }
  if (memBoard) {
    memBoard.addEventListener("click", (e) => {
      const card = e.target.closest(".mem-card");
      if (card) memFlip(card);
    });
    if (memReset) memReset.addEventListener("click", memResetBoard);
    memResetBoard();
  }

  /* ---------- 5. 反应力测试 ---------- */
  const rPad = $("#reaction-pad"), rText = $("#reaction-text"), rNow = $("#reaction-now"), rBest = $("#reaction-best"), rMsg = $("#reaction-msg");
  const R_BEST_KEY = "anvir-reaction-best";
  let rState = "idle", rTimer = null, rStart = 0;
  function readRBest() { try { return Number(localStorage.getItem(R_BEST_KEY)) || 0; } catch (e) { return 0; } }
  function paintRBest() { if (rBest) { const b = readRBest(); rBest.textContent = b ? b + "ms" : "—"; } }
  if (rPad) {
    paintRBest();
    rPad.addEventListener("click", () => {
      if (rState === "waiting") {
        clearTimeout(rTimer);
        rState = "idle";
        rPad.classList.remove("waiting");
        rPad.classList.add("early");
        if (rText) rText.textContent = "抢跑了 😅 点我再试一次";
        if (rMsg) rMsg.textContent = "太早了——刚才还没变绿。";
        return;
      }
      if (rState === "ready") {
        const ms = Math.round(performance.now() - rStart);
        rState = "idle";
        rPad.classList.remove("ready");
        if (rText) rText.textContent = "点我再来一次";
        if (rNow) rNow.textContent = ms + "ms";
        const best = readRBest();
        if (!best || ms < best) {
          try { localStorage.setItem(R_BEST_KEY, String(ms)); } catch (e) { /* 忽略 */ }
          if (rMsg) rMsg.textContent = `⚡ ${ms}ms，新的最佳纪录！`;
        } else {
          if (rMsg) rMsg.textContent = ms < 200 ? `⚡ ${ms}ms，手速很快！` : ms < 300 ? `⚡ ${ms}ms，还不错～` : `⚡ ${ms}ms，再来一次试试？`;
        }
        paintRBest();
        return;
      }
      /* idle → waiting */
      rPad.classList.remove("early", "ready");
      rPad.classList.add("waiting");
      rState = "waiting";
      if (rText) rText.textContent = "等它变绿…";
      if (rMsg) rMsg.textContent = "别急，等它变绿再点。";
      rTimer = setTimeout(() => {
        rState = "ready";
        rPad.classList.remove("waiting");
        rPad.classList.add("ready");
        if (rText) rText.textContent = "点！";
        rStart = performance.now();
      }, 1200 + Math.random() * 2200);
    });
  }

  /* ---------- 6. 随机决定器 ---------- */
  const dBox = $("#decider-emoji") ? $("#decider-emoji").parentElement : null;
  const dEmoji = $("#decider-emoji"), dText = $("#decider-text"), dBtn = $("#decider-btn");
  const DECISIONS = [
    { e: "🚶", t: "出门散个步，吹吹风" }, { e: "💧", t: "去喝杯水" }, { e: "🎧", t: "戴上耳机听一首歌" },
    { e: "📷", t: "随手拍一张照片" }, { e: "🍜", t: "去吃碗拉面" }, { e: "🍵", t: "来一杯抹茶" },
    { e: "🧱", t: "拼一会儿积木" }, { e: "📖", t: "读几页书" }, { e: "✍️", t: "写点什么" },
    { e: "😴", t: "早点睡觉，明天再说" }, { e: "🎮", t: "打一局游戏" }, { e: "🗺️", t: "打开地图随便看看一个地方" }
  ];
  let dRolling = false;
  if (dBtn && dBox) {
    dBtn.addEventListener("click", () => {
      if (dRolling) return;
      dRolling = true;
      dBtn.disabled = true;
      dBox.classList.remove("done");
      dBox.classList.add("rolling");
      let n = 0;
      const spin = setInterval(() => {
        const r = DECISIONS[Math.floor(Math.random() * DECISIONS.length)];
        if (dEmoji) dEmoji.textContent = r.e;
        if (dText) dText.textContent = r.t;
        n++;
      }, 70);
      setTimeout(() => {
        clearInterval(spin);
        const pick = DECISIONS[Math.floor(Math.random() * DECISIONS.length)];
        if (dEmoji) dEmoji.textContent = pick.e;
        if (dText) dText.textContent = pick.t;
        dBox.classList.remove("rolling");
        dBox.classList.add("done");
        dBtn.disabled = false;
        dRolling = false;
        if (window.confettiBurst && !reduceMotion) window.confettiBurst(innerWidth / 2, innerHeight / 2, 50);
        if (window.toast) window.toast("就决定是：" + pick.t, 2200);
      }, 1150);
    });
  }

  /* ---------- 7. 涂鸦画板 ---------- */
  const canvas = $("#draw-canvas");
  const swEl = $("#draw-swatches");
  const drawClear = $("#draw-clear"), drawSave = $("#draw-save");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const COLORS = ["#1b1b2f", "#ff6b6b", "#4d7cfe", "#ffd23f", "#3ddc97", "#b69cff", "#ff8fd8", "#ff9f45", "#ffffff"];
    let color = COLORS[0], drawing = false, lastX = 0, lastY = 0;

    const paintBg = () => { ctx.fillStyle = "#fff6e9"; ctx.fillRect(0, 0, canvas.width, canvas.height); };
    const setBrush = () => { ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.lineJoin = "round"; };
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
    };

    paintBg();
    if (swEl) {
      swEl.innerHTML = COLORS.map((c, i) =>
        `<button class="draw-swatch ${i === 0 ? "active" : ""}" type="button" data-c="${c}" style="background:${c}" aria-label="颜色 ${c}"></button>`).join("");
      swEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".draw-swatch");
        if (!btn) return;
        color = btn.dataset.c;
        $$(".draw-swatch", swEl).forEach((b) => b.classList.toggle("active", b === btn));
      });
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      drawing = true;
      const p = pos(e);
      lastX = p.x; lastY = p.y;
      setBrush();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ } }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const p = pos(e);
      setBrush();
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      lastX = p.x; lastY = p.y;
    });
    const endDraw = () => { drawing = false; };
    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);
    canvas.addEventListener("pointerleave", endDraw);

    if (drawClear) drawClear.addEventListener("click", () => { paintBg(); if (window.toast) window.toast("画板已清空 🧽", 1400); });
    if (drawSave) drawSave.addEventListener("click", () => {
      try {
        const a = document.createElement("a");
        a.download = "anvirnxy-doodle.png";
        a.href = canvas.toDataURL("image/png");
        a.click();
        if (window.toast) window.toast("已保存成图片 💾", 1800);
      } catch (e) { if (window.toast) window.toast("保存失败，可以试试截图"); }
    });
  }
})();
