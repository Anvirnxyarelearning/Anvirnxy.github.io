/* =========================================================
   Anvirnxy · 精装爱好页：音乐（hobbies/music.html）
   完整播放器 + 心情歌单 + 内置生成式 Lo-fi 试听
   ========================================================= */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const M = SITE.music || {};
  const root = document.getElementById("music-root");
  if (!root) return;

  const $ = (sel, r = document) => r.querySelector(sel);
  const $$ = (sel, r = document) => Array.from(r.querySelectorAll(sel));
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const moods = Array.isArray(M.moods) ? M.moods : [];
  const allTracks = Array.isArray(M.tracks) ? M.tracks.filter((t) => t && t.src) : [];

  const audio = new Audio();
  audio.preload = "metadata";
  audio.volume = 0.8;
  audio.playsInline = true;
  audio.style.display = "none";
  document.body.appendChild(audio);

  let activeFilter = "all";
  let playlist = [];
  let currentIndex = 0;
  let playing = false;
  let shuffle = true;
  let repeat = false;
  let demoUrl = null;

  root.innerHTML = `
    <header class="rf-hero" style="--rf-bg: linear-gradient(135deg, var(--pink) 0%, #ffe3c2 55%, var(--yellow) 100%);">
      <div>
        <span class="eyebrow">🎵 NOW PLAYING</span>
        <h1>耳机<span class="mark">基本不摘</span></h1>
        <p class="rf-tagline">写东西的时候必须有 BGM</p>
        <p class="rf-intro">${esc(M.intro || "")}</p>
      </div>
      <div class="rf-emoji" aria-hidden="true">🎧</div>
    </header>

    <section class="rf-section">
      <div class="card player reveal">
        <div class="vinyl-wrap">
          <div class="vinyl" id="vinyl"><div class="vinyl-label" aria-hidden="true">🎵</div></div>
        </div>
        <div class="player-info">
          <span class="player-kicker" id="player-kicker">NOW PLAYING</span>
          <h2 id="track-title">选一张心情磁带</h2>
          <p id="track-artist">下面可以按心情切换歌单</p>
          <div class="player-progress">
            <span id="current-time">0:00</span>
            <input id="seek" type="range" min="0" max="1000" value="0" aria-label="播放进度">
            <span id="duration">0:00</span>
          </div>
          <div class="player-controls">
            <button class="player-icon" id="shuffle-btn" type="button" aria-label="随机播放" title="随机播放">🔀</button>
            <button class="player-icon" id="prev-btn" type="button" aria-label="上一首">⏮</button>
            <button class="play-btn" id="play-btn" type="button" aria-label="播放">▶</button>
            <button class="player-icon" id="next-btn" type="button" aria-label="下一首">⏭</button>
            <button class="player-icon" id="repeat-btn" type="button" aria-label="单曲循环" title="单曲循环">🔁</button>
            <label class="volume-control" title="音量">
              <span aria-hidden="true">🔊</span>
              <input id="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="音量">
            </label>
          </div>
        </div>
      </div>
      ${M.note ? `<div class="music-note reveal">🎧 ${esc(M.note)}</div>` : ""}
    </section>

    <section class="rf-section">
      <div class="section-head reveal" style="margin-bottom:18px;">
        <span class="eyebrow">💿 MOOD TAPES</span>
        <h2>按心情来一张</h2>
        <p id="mood-description">${esc(M.note || "")}</p>
      </div>
      <div class="mood-tabs" id="mood-tabs"></div>
      <div class="track-list" id="track-list"></div>
    </section>`;

  const vinyl = $("#vinyl");
  const playBtn = $("#play-btn");
  const prevBtn = $("#prev-btn");
  const nextBtn = $("#next-btn");
  const shuffleBtn = $("#shuffle-btn");
  const repeatBtn = $("#repeat-btn");
  const seek = $("#seek");
  const volume = $("#volume");
  const currentTimeEl = $("#current-time");
  const durationEl = $("#duration");
  const titleEl = $("#track-title");
  const artistEl = $("#track-artist");
  const kickerEl = $("#player-kicker");
  const tabsEl = $("#mood-tabs");
  const listEl = $("#track-list");
  const moodDescEl = $("#mood-description");

  function resolveSrc(src) {
    if (!src) return "";
    if (/^(https?:|data:|blob:)/.test(src)) return src;
    return new URL("../" + String(src).replace(/^\.?\//, ""), document.baseURI).href;
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function getPlaylist() {
    if (activeFilter === "all") return allTracks.map((t) => ({ ...t, demo: false }));
    const mood = moods.find((m) => m.id === activeFilter);
    if (!mood) return allTracks.map((t) => ({ ...t, demo: false }));
    const ids = Array.isArray(mood.trackIds) ? mood.trackIds : [];
    const filtered = ids.map((id) => allTracks.find((t) => t.id === id)).filter(Boolean);
    return (filtered.length ? filtered : allTracks).map((t) => ({ ...t, demo: false }));
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function writeString(view, offset, str) {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  }

  /* 生成一段 24 秒的离线 Lo-fi WAV，用于没有真实音源时的试听 */
  function generateDemoWav(mood) {
    const sampleRate = 22050;
    const duration = 24;
    const total = sampleRate * duration;
    const buffer = new ArrayBuffer(44 + total * 2);
    const view = new DataView(buffer);
    writeString(view, 0, "RIFF");
    view.setUint32(4, 36 + total * 2, true);
    writeString(view, 8, "WAVE");
    writeString(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, "data");
    view.setUint32(40, total * 2, true);

    const chords = (mood && Array.isArray(mood.chords) && mood.chords.length)
      ? mood.chords
      : [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]];
    const chordDur = duration / chords.length;
    let offset = 44;

    for (let i = 0; i < total; i++) {
      const t = i / sampleRate;
      const ci = Math.floor(t / chordDur) % chords.length;
      const local = (t % chordDur) / chordDur;
      const env = Math.pow(Math.max(0, Math.sin(Math.PI * local)), 0.7);
      const chord = chords[ci];
      let sample = 0;

      chord.forEach((note) => {
        const f = midiToFreq(note);
        sample += Math.sin(2 * Math.PI * f * t) * 0.1 * env;
        sample += Math.sin(2 * Math.PI * f * 2 * t) * 0.014 * env;
      });

      const bass = midiToFreq(chord[0] - 12);
      sample += Math.sin(2 * Math.PI * bass * t) * 0.07 * env;

      const melody = midiToFreq(chord[chord.length - 1] + 12);
      const melodyPhase = (t % 2) / 2;
      sample += Math.sin(2 * Math.PI * melody * t) * 0.025 * Math.exp(-3 * melodyPhase) * env;
      sample += (Math.random() * 2 - 1) * 0.002;

      sample = Math.max(-0.35, Math.min(0.35, sample));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function ensureDemoUrl(mood) {
    if (demoUrl) URL.revokeObjectURL(demoUrl);
    demoUrl = URL.createObjectURL(generateDemoWav(mood));
    return demoUrl;
  }

  function updateTrackInfo(track) {
    if (!track) return;
    if (titleEl) titleEl.textContent = track.title || "未命名曲目";
    if (artistEl) artistEl.textContent = track.artist || "";
    if (kickerEl) kickerEl.textContent = track.demo ? "NOW PLAYING · DEMO" : "NOW PLAYING";
  }

  function updatePlayUI() {
    playing = !audio.paused && !!audio.src;
    if (vinyl) vinyl.classList.toggle("spinning", playing);
    if (playBtn) {
      playBtn.textContent = playing ? "⏸" : "▶";
      playBtn.setAttribute("aria-label", playing ? "暂停" : "播放");
    }
    $$(".track-row", listEl).forEach((row, i) => row.classList.toggle("active", i === currentIndex));
  }

  function loadTrack(index, autoplay) {
    if (!playlist.length) return;
    currentIndex = (index + playlist.length) % playlist.length;
    const track = playlist[currentIndex];
    const mood = moods.find((m) => m.id === activeFilter) || moods[0];
    const src = track.demo ? ensureDemoUrl(mood) : resolveSrc(track.src);
    if (!src) return;
    audio.src = src;
    audio.load();
    updateTrackInfo(track);
    updatePlayUI();
    if (autoplay) {
      audio.play().catch(() => {
        if (window.toast) window.toast("浏览器拦住了自动播放，请再点一次播放键");
      });
    }
  }

  function nextTrack(autoplay) {
    if (!playlist.length) return;
    let next = currentIndex + 1;
    if (shuffle && playlist.length > 1) {
      do { next = Math.floor(Math.random() * playlist.length); } while (next === currentIndex);
    }
    loadTrack(next, autoplay !== false);
  }

  function prevTrack(autoplay) {
    if (!playlist.length) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    loadTrack(currentIndex - 1, autoplay !== false);
  }

  function renderMoodTabs() {
    if (!tabsEl) return;
    const tabs = [{ id: "all", name: "全部歌曲", emoji: "💿" }].concat(moods);
    tabsEl.innerHTML = tabs.map((m) =>
      `<button class="filter-btn ${m.id === activeFilter ? "active" : ""}" type="button" data-mood="${esc(m.id)}">${esc(m.emoji || "🎵")} ${esc(m.name)}</button>`).join("");
  }

  function renderTracks() {
    if (!listEl) return;
    playlist = getPlaylist();
    if (!playlist.length) {
      listEl.innerHTML = `<div class="card rf-empty reveal"><span class="re-emoji">🎧</span>歌单还空着——把音频文件放进 assets/audio/，再在 data.js 里登记歌曲信息。</div>`;
      return;
    }
    listEl.innerHTML = playlist.map((t, i) => `
      <button class="track-row reveal ${i === currentIndex ? "active" : ""}" type="button" data-track="${i}" data-delay="${(i % 6) * 40}">
        <span class="t-no">${String(i + 1).padStart(2, "0")}</span>
        <span class="t-main">
          <span class="t-title">${esc(t.title || "")}</span>
          <span class="t-artist">${esc(t.artist || "")}</span>
        </span>
        ${t.demo ? '<span class="demo-badge">DEMO</span>' : ""}
        ${t.note ? `<span class="t-note">${esc(t.note)}</span>` : ""}
      </button>`).join("");
    if (moodDescEl) {
      moodDescEl.textContent = activeFilter === "all"
        ? `全部 ${playlist.length} 首 · 上方播放器会随机选一首`
        : (moods.find((m) => m.id === activeFilter) || {}).description || "";
    }
    if (window.refreshReveal) window.refreshReveal();
  }

  function selectMood(id, autoplay) {
    activeFilter = id;
    currentIndex = 0;
    renderMoodTabs();
    renderTracks();
    loadTrack(playlist.length ? Math.floor(Math.random() * playlist.length) : 0, !!autoplay);
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (!audio.src) { loadTrack(currentIndex, true); return; }
      if (audio.paused) audio.play().catch(() => { if (window.toast) window.toast("播放失败，请再点一次"); });
      else audio.pause();
    });
  }
  if (prevBtn) prevBtn.addEventListener("click", () => prevTrack(true));
  if (nextBtn) nextBtn.addEventListener("click", () => nextTrack(true));

  if (shuffleBtn) {
    shuffleBtn.classList.add("active");
    shuffleBtn.addEventListener("click", () => {
      shuffle = !shuffle;
      shuffleBtn.classList.toggle("active", shuffle);
      if (window.toast) window.toast(shuffle ? "随机播放已开启 🔀" : "随机播放已关闭", 1400);
    });
  }
  if (repeatBtn) {
    repeatBtn.addEventListener("click", () => {
      repeat = !repeat;
      repeatBtn.classList.toggle("active", repeat);
      if (window.toast) window.toast(repeat ? "单曲循环已开启 🔁" : "单曲循环已关闭", 1400);
    });
  }
  if (volume) {
    volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
  }
  if (seek) {
    seek.addEventListener("input", () => {
      if (isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
      }
    });
  }

  audio.addEventListener("play", updatePlayUI);
  audio.addEventListener("pause", updatePlayUI);
  audio.addEventListener("timeupdate", () => {
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
    if (seek && isFinite(audio.duration) && audio.duration > 0) {
      seek.value = String((audio.currentTime / audio.duration) * 1000);
    }
  });
  audio.addEventListener("loadedmetadata", () => {
    if (durationEl) durationEl.textContent = formatTime(audio.duration);
  });
  audio.addEventListener("ended", () => {
    if (repeat) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    } else {
      nextTrack(true);
    }
  });
  audio.addEventListener("error", () => {
    if (window.toast) window.toast("音源加载失败，请检查文件或链接");
  });

  if (tabsEl) {
    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mood]");
      if (!btn) return;
      selectMood(btn.dataset.mood, playing);
    });
  }
  if (listEl) {
    listEl.addEventListener("click", (e) => {
      const row = e.target.closest("[data-track]");
      if (!row) return;
      loadTrack(Number(row.dataset.track), true);
    });
  }

  renderMoodTabs();
  renderTracks();
  if (playlist.length) {
    loadTrack(Math.floor(Math.random() * playlist.length), false);
  }
  if (window.refreshReveal) window.refreshReveal();
})();
