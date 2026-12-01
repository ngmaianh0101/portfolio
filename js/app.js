/* ==========================================================================
   MAIN PORTFOLIO CONTROLLER — UI, FX, BILINGUAL, MULTI-PHOTO GALLERY & CV
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const BUNDLE = window.PORTFOLIO_MEDIA_BUNDLE || {};
  const Storage = window.PortfolioStorage;
  const Audio = window.MarioAudio;
  const ADMIN_MODE = new URLSearchParams(window.location.search).has("admin");
  const IS_LOCKED = Boolean(window.PORTFOLIO_LOCKED) && !ADMIN_MODE;
  const MAX_WORLD_INDEX = 5; // 6 worlds total: 0..5

  const state = {
    lang: Storage.getPref("lang", "vi"),
    theme: Storage.getPref("theme", "light"),
    unlockedMax: Math.min(Storage.getPref("unlocked_max", 0), MAX_WORLD_INDEX),
    unlockAll: Storage.getPref("unlock_all", false),
    activeStage: 0,
    score: 0,
    coins: 0,
    lightboxItems: [],
    lightboxIndex: 0
  };

  let game = null;

  function getDict() {
    return DATA.i18n[state.lang] || DATA.i18n.vi;
  }

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function formatScore(num) {
    return String(num).padStart(6, "0");
  }

  function spawnDomFx(x, y, text = "+100") {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fxLayer = document.getElementById("fx-layer");
    if (!fxLayer) return;

    const popup = document.createElement("div");
    popup.className = "fx-popup";
    popup.textContent = text;
    popup.style.left = x + "px";
    popup.style.top = (y - 10) + "px";
    fxLayer.appendChild(popup);
    setTimeout(() => popup.remove(), 920);

    const colors = ["#fbd000", "#dc2626", "#15803d", "#0369a1"];
    for (let i = 0; i < 6; i++) {
      const spark = document.createElement("div");
      spark.className = "fx-spark";
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
      const dist = 26 + Math.random() * 24;
      spark.style.left = x + "px";
      spark.style.top = y + "px";
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      spark.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      fxLayer.appendChild(spark);
      setTimeout(() => spark.remove(), 680);
    }
  }

  function addScore(points, originEl) {
    state.score += points;
    document.getElementById("hud-score").textContent = formatScore(state.score);
    if (originEl) {
      const rect = originEl.getBoundingClientRect();
      spawnDomFx(rect.left + rect.width / 2, rect.top + 8, "+" + points);
    }
  }

  function addCoins(count) {
    state.coins += count;
    document.getElementById("hud-coins").textContent = String(state.coins).padStart(2, "0");
  }

  // ---------- Theme & Language ----------
  function applyTheme(theme) {
    state.theme = theme;
    Storage.setPref("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    Audio.setTheme(theme);
    if (game) game.setTheme(theme);

    const t = getDict();
    document.getElementById("theme-icon").textContent = theme === "dark" ? "☀️" : "🌙";
    document.getElementById("theme-label").textContent =
      theme === "dark" ? t.hud.themeLight : t.hud.themeDark;
  }

  function applyLanguage() {
    const t = getDict();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const effectiveKey =
        IS_LOCKED && key === "exp.subtitle"
          ? "exp.subtitleLocked"
          : IS_LOCKED && key === "footer.hint"
            ? "footer.hintLocked"
            : key;
      const val = getByPath(t, effectiveKey);
      if (typeof val === "string") el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = getByPath(t, el.getAttribute("data-i18n-placeholder"));
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    document.getElementById("lang-flag").textContent = state.lang === "vi" ? "🇻🇳" : "🇬🇧";
    document.getElementById("lang-code").textContent = state.lang === "vi" ? "VI / EN" : "EN / VI";

    document.getElementById("bgm-label").textContent = Audio.bgmEnabled ? t.hud.bgmOn : t.hud.bgmOff;
    const introBgmText = document.getElementById("intro-bgm-text");
    if (introBgmText) {
      introBgmText.textContent = Audio.bgmEnabled ? t.intro.bgmToggleOn : t.intro.bgmToggle;
    }
    document.getElementById("theme-label").textContent =
      state.theme === "dark" ? t.hud.themeLight : t.hud.themeDark;
    const unlockBtnText = document.querySelector("#btn-unlock-all .btn-text");
    if (unlockBtnText) {
      unlockBtnText.textContent = state.unlockAll ? t.hud.unlockAllDone : t.hud.unlockAll;
    }

    updateGameHeader();
    renderWorldNav();
    renderEducation();
    renderSkills();
    renderExperiences();
  }

  // ---------- World Progression ----------
  function isStageAccessible(index) {
    return state.unlockAll || index <= state.unlockedMax;
  }

  function syncLockStates() {
    const sections = document.querySelectorAll(".world-section");
    let openCount = 0;

    sections.forEach((sec, idx) => {
      const unlocked = isStageAccessible(idx);
      sec.classList.toggle("world-unlocked", unlocked);
      sec.classList.toggle("world-locked", !unlocked);
      if (unlocked) openCount++;

      const gate = sec.querySelector(".stage-gate-bar");
      if (gate) {
        gate.classList.toggle("stage-cleared", idx < state.unlockedMax || state.unlockAll);
      }
    });

    document.getElementById("hud-progress").textContent = `${openCount}/6`;
    const introCount = document.getElementById("intro-open-count");
    if (introCount) introCount.textContent = String(openCount);

    document.querySelectorAll(".intro-pipe-btn").forEach((btn) => {
      const idx = Number(btn.dataset.introPipe || 0);
      const accessible = isStageAccessible(idx);
      const cleared = idx < state.unlockedMax;
      btn.classList.toggle("is-open", accessible);
      const badge = btn.querySelector(".pipe-badge");
      if (badge) badge.textContent = accessible ? (cleared ? "★" : "▶") : "🔒";
    });

    const unlockBtn = document.getElementById("btn-unlock-all");
    unlockBtn.classList.toggle("active", state.unlockAll);
    unlockBtn.setAttribute("aria-pressed", String(state.unlockAll));
    const t = getDict();
    unlockBtn.querySelector(".btn-text").textContent = state.unlockAll ? t.hud.unlockAllDone : t.hud.unlockAll;

    renderWorldNav();
  }

  function renderWorldNav() {
    const track = document.getElementById("world-track");
    const t = getDict();
    track.innerHTML = "";

    t.worlds.forEach((w, idx) => {
      const a = document.createElement("a");
      a.href = "#" + w.id;
      const accessible = isStageAccessible(idx);
      const cleared = idx < state.unlockedMax;
      a.className = "world-node" + (accessible ? " unlocked" : "") + (cleared ? " cleared" : "") + (idx === state.activeStage ? " active" : "");
      a.innerHTML = `<span aria-hidden="true">${accessible ? (cleared ? "★" : "▶") : "🔒"}</span><span>${w.code} ${w.label}</span>`;
      a.addEventListener("click", (e) => {
        if (!accessible) {
          e.preventDefault();
          Audio.playSfx("bump");
          focusChallengeForStage(Math.max(0, idx - 1));
          return;
        }
        Audio.playSfx("coin");
        document.getElementById("hud-world-label").textContent = "WORLD " + w.code;
      });
      track.appendChild(a);
    });
  }

  function updateGameHeader() {
    const st = DATA.stages[Math.min(state.activeStage, DATA.stages.length - 1)][state.lang];
    document.getElementById("game-stage-title").textContent = st.title;
    document.getElementById("game-stage-goal").textContent = st.goal;
  }

  function focusChallengeForStage(stageIndex) {
    const clamped = Math.max(0, Math.min(stageIndex, DATA.stages.length - 1));
    state.activeStage = clamped;
    updateGameHeader();
    renderWorldNav();

    game.resetStage(clamped, true);
    document.getElementById("game-overlay").classList.add("hidden");
    document.querySelector(".game-cabinet").scrollIntoView({ behavior: "smooth", block: "center" });
    Audio.playSfx("powerup");
  }

  function handleStageCleared(clearedStageIndex) {
    const nextSectionIdx = Math.min(MAX_WORLD_INDEX, clearedStageIndex + 1);
    if (nextSectionIdx > state.unlockedMax) {
      state.unlockedMax = nextSectionIdx;
      Storage.setPref("unlocked_max", state.unlockedMax);
    }
    syncLockStates();

    const t = getDict();
    const overlay = document.getElementById("game-overlay");
    overlay.classList.remove("hidden");
    document.getElementById("overlay-kicker").textContent = `WORLD 1-${clearedStageIndex + 1} CLEAR!`;
    document.getElementById("overlay-title").textContent = t.game.clearedTitle;
    document.getElementById("overlay-desc").textContent = t.game.clearedDesc;

    const playBtn = document.getElementById("btn-play-stage");
    playBtn.innerHTML = `<span aria-hidden="true">🟢</span><span>${t.game.nextBtn}</span>`;
    playBtn.dataset.mode = "next";
    playBtn.dataset.nextWorld = "world-" + (nextSectionIdx + 1);
    playBtn.dataset.nextStage = String(Math.min(DATA.stages.length - 1, nextSectionIdx));

    const cabinet = document.querySelector(".game-cabinet");
    if (cabinet) {
      const r = cabinet.getBoundingClientRect();
      spawnDomFx(r.left + r.width / 2, r.top + 60, "STAGE CLEAR!");
    }
  }

  // ---------- Render Sections ----------
  function renderEducation() {
    const grid = document.getElementById("edu-grid");
    grid.innerHTML = "";
    DATA.education.forEach((edu) => {
      const info = edu[state.lang];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "mario-panel edu-card";
      card.style.textAlign = "left";
      card.style.fontFamily = "inherit";
      card.style.color = "inherit";
      card.innerHTML = `
        <div class="edu-badge" aria-hidden="true">${edu.icon}</div>
        <div>
          <h3>${info.title}</h3>
          <p>${info.detail}</p>
        </div>
      `;
      card.addEventListener("click", () => {
        Audio.playSfx("coin");
        addScore(100, card);
      });
      grid.appendChild(card);
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = "";

    DATA.skills.forEach((sk) => {
      const info = sk[state.lang];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "skill-block-card";
      card.innerHTML = `
        <div class="skill-head">
          <div class="q-cube" aria-hidden="true">?</div>
          <div>
            <h3>${sk.icon} ${info.name}</h3>
          </div>
        </div>
        <p class="skill-evidence">${info.evidence}</p>
        <span class="skill-power-pill">★ ${info.power}</span>
      `;
      card.addEventListener("click", () => {
        card.classList.remove("bumped");
        void card.offsetWidth;
        card.classList.add("bumped", "activated");
        Audio.playSfx("powerup");
        addScore(100, card);
      });
      grid.appendChild(card);
    });

    const chipsWrap = document.getElementById("channel-chips");
    chipsWrap.innerHTML = "";
    DATA.channels.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "channel-chip";
      btn.textContent = ch;
      btn.addEventListener("click", () => {
        Audio.playSfx("coin");
        addCoins(1);
        addScore(50, btn);
      });
      chipsWrap.appendChild(btn);
    });
  }

  async function renderExperiences() {
    const timeline = document.getElementById("exp-timeline");
    const t = getDict();
    timeline.innerHTML = "";
    const staticExpMap = (DATA.staticMedia && DATA.staticMedia.experiences) || {};
    const bundleExpMap = BUNDLE.experiences || {};

    for (const exp of DATA.experiences) {
      const info = exp[state.lang];
      const staticPhotos = (staticExpMap[exp.id] || []).map((src, i) => ({
        id: `static_${exp.id}_${i}`,
        dataUrl: src,
        isStatic: true
      }));
      const bundledPhotos = (bundleExpMap[exp.id] || []).map((ph, i) => ({
        id: ph.id || `bundle_${exp.id}_${i}`,
        dataUrl: ph.dataUrl || ph,
        isStatic: true
      }));
      const savedPhotos = IS_LOCKED && staticPhotos.length > 0 ? [] : await Storage.getExpPhotos(exp.id);
      const photos = staticPhotos.concat(bundledPhotos, savedPhotos);
      const periodText = state.lang === "en" ? exp.periodEn : exp.period;

      const card = document.createElement("article");
      card.className = "exp-card";

      // In Locked Mode, hide empty slots and hide the gallery box completely if there are 0 photos
      const emptySlotsCount = IS_LOCKED ? 0 : photos.length === 0 ? 2 : 1;
      const showGalleryBox = !IS_LOCKED || photos.length > 0;

      card.innerHTML = `
        <div class="exp-top">
          <div>
            <h3 class="exp-role">${info.role}</h3>
            <p class="exp-org">${info.org}</p>
          </div>
          <span class="exp-date">${periodText}</span>
        </div>
        <ul class="exp-bullets">
          ${info.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        ${
          showGalleryBox
            ? `<div class="exp-gallery-box">
          <div class="exp-gallery-header">
            <span class="exp-gallery-title">📸 ${t.exp.galleryLabel} (${photos.length})</span>
            ${
              IS_LOCKED
                ? ""
                : `<label class="mario-btn mario-btn-small mario-btn-gold exp-upload-btn">
              <input type="file" accept="image/*" multiple class="sr-only" data-exp-upload="${exp.id}" />
              ${t.exp.addPhotosBtn}
            </label>`
            }
          </div>
          <div class="exp-photo-grid" data-photo-count="${photos.length}"></div>
        </div>`
            : ""
        }
      `;

      if (showGalleryBox) {
        const photoGrid = card.querySelector(".exp-photo-grid");

        photos.forEach((ph, idx) => {
          const slot = document.createElement("div");
          slot.className = "photo-slot";
          const canDelete = !IS_LOCKED && !ph.isStatic;
          slot.innerHTML = `
            <img src="${ph.dataUrl}" alt="${info.role}" loading="lazy" decoding="async" />
            ${canDelete ? `<button type="button" class="photo-del-btn" aria-label="Xóa ảnh">✕</button>` : ""}
          `;
          slot.querySelector("img").addEventListener("click", () => {
            Audio.playSfx("coin");
            openLightbox(photos, idx);
          });
          if (canDelete) {
            slot.querySelector(".photo-del-btn").addEventListener("click", async () => {
              Audio.playSfx("bump");
              await Storage.removeExpPhoto(exp.id, ph.id);
              renderExperiences();
            });
          }
          photoGrid.appendChild(slot);
        });

        for (let i = 0; i < emptySlotsCount; i++) {
          const emptyLabel = document.createElement("label");
          emptyLabel.className = "photo-empty-slot";
          emptyLabel.innerHTML = `
            <input type="file" accept="image/*" multiple class="sr-only" />
            <span aria-hidden="true">🖼️</span>
            <span>${t.exp.emptySlotTitle} #${photos.length + i + 1}</span>
            <small>${t.exp.emptySlotSub}</small>
          `;
          emptyLabel.querySelector("input").addEventListener("change", async (e) => {
            if (!e.target.files.length) return;
            await Storage.addExpPhotos(exp.id, Array.from(e.target.files));
            Audio.playSfx("powerup");
            addScore(150, emptyLabel);
            renderExperiences();
          });
          photoGrid.appendChild(emptyLabel);
        }

        const bulkInput = card.querySelector(`[data-exp-upload="${exp.id}"]`);
        if (bulkInput) {
          bulkInput.addEventListener("change", async (e) => {
            if (!e.target.files.length) return;
            await Storage.addExpPhotos(exp.id, Array.from(e.target.files));
            Audio.playSfx("powerup");
            addScore(150, card);
            renderExperiences();
          });
        }
      }

      timeline.appendChild(card);
    }
  }

  // ---------- Modals & CV Viewer ----------
  function openLightbox(items, startIndex) {
    state.lightboxItems = items;
    state.lightboxIndex = startIndex;
    updateLightboxView();
    document.getElementById("lightbox-modal").classList.remove("hidden");
  }

  function updateLightboxView() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    document.getElementById("lightbox-img").src = item.dataUrl;
    document.getElementById("lightbox-img").alt = `Ảnh ${state.lightboxIndex + 1}`;
    document.getElementById("lightbox-caption").textContent =
      `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
  }

  async function renderCvModalContent() {
    const uploadedViewer = document.getElementById("cv-uploaded-viewer");
    const sheet = document.getElementById("cv-printable-sheet");
    const resetBtn = document.getElementById("cv-file-reset");
    const dlBtn = document.getElementById("cv-download-file-btn");

    const attached =
      (DATA.staticMedia && DATA.staticMedia.cvFile) ||
      BUNDLE.cvFile ||
      (await Storage.getCvFile());
    if (attached) {
      uploadedViewer.classList.remove("hidden");
      sheet.classList.add("hidden");
      if (!IS_LOCKED) resetBtn.classList.remove("hidden");
      dlBtn.classList.remove("hidden");
      dlBtn.href = attached.dataUrl;
      dlBtn.setAttribute("download", attached.name || "CV_Nguyen_Mai_Anh");

      if (attached.type === "application/pdf") {
        uploadedViewer.innerHTML = `<iframe src="${attached.dataUrl}" title="CV PDF Nguyễn Mai Anh"></iframe>`;
      } else {
        uploadedViewer.innerHTML = `<img src="${attached.dataUrl}" alt="CV Nguyễn Mai Anh" decoding="async" />`;
      }
      return;
    }

    uploadedViewer.classList.add("hidden");
    sheet.classList.remove("hidden");
    resetBtn.classList.add("hidden");
    dlBtn.classList.add("hidden");

    const isEn = state.lang === "en";
    const avatarUrl =
      (DATA.staticMedia && DATA.staticMedia.avatar) ||
      BUNDLE.avatar ||
      (await Storage.getHeroAvatar());
    const avatarHtml = avatarUrl
      ? `<img src="${avatarUrl}" alt="Nguyễn Mai Anh" />`
      : `<span>MA</span>`;

    sheet.innerHTML = `
      <div class="cv-header-banner">
        <div class="cv-photo-circle">${avatarHtml}</div>
        <div>
          <h2>${DATA.profile.name}</h2>
          <p>MARKETING INTERN</p>
        </div>
      </div>
      <div class="cv-columns">
        <aside class="cv-sidebar">
          <section>
            <h4>${isEn ? "CONTACT" : "THÔNG TIN LIÊN HỆ"}</h4>
            <ul>
              <li>📞 ${DATA.profile.phone}</li>
              <li>✉️ ${DATA.profile.email}</li>
              <li>📍 ${DATA.profile.location}</li>
            </ul>
          </section>
          <section>
            <h4>${isEn ? "SKILLS" : "KĨ NĂNG"}</h4>
            <ul>
              ${DATA.skills.map((s) => `<li>${s[state.lang].name}</li>`).join("")}
            </ul>
          </section>
          <section>
            <h4>${isEn ? "EDUCATION" : "HỌC VẤN"}</h4>
            <ul>
              ${DATA.education.map((e) => `<li><strong>${e[state.lang].title}</strong><br />${e[state.lang].detail}</li>`).join("")}
            </ul>
          </section>
        </aside>
        <div class="cv-main-col">
          <section>
            <h4>${isEn ? "ABOUT ME" : "GIỚI THIỆU BẢN THÂN"}</h4>
            <p>${getDict().about.bio}</p>
          </section>
          <section>
            <h4>${isEn ? "EXPERIENCE" : "KINH NGHIỆM"}</h4>
            ${DATA.experiences
              .map(
                (exp) => `
              <div class="cv-exp-item">
                <strong>${exp[state.lang].role} — ${exp[state.lang].org} (${isEn ? exp.periodEn : exp.period})</strong>
                <ul>${exp[state.lang].bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
              </div>`
              )
              .join("")}
          </section>
        </div>
      </div>
    `;
  }

  async function openCvModal() {
    await renderCvModalContent();
    document.getElementById("cv-modal").classList.remove("hidden");
  }

  // ---------- Hero Avatar ----------
  async function initHeroAvatar() {
    const box = document.getElementById("hero-avatar-box");
    const canvas = document.getElementById("hero-avatar-canvas");
    const img = document.getElementById("hero-photo-img");
    window.MarioSprites.drawHeroAvatar(canvas);

    const saved =
      (DATA.staticMedia && DATA.staticMedia.avatar) ||
      BUNDLE.avatar ||
      (await Storage.getHeroAvatar());
    if (saved) {
      img.src = saved;
      img.classList.remove("hidden");
      canvas.classList.add("hidden");
      box.classList.add("has-photo");
    }

    document.getElementById("hero-photo-input").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const dataUrl = await Storage.setHeroAvatar(file);
      img.src = dataUrl;
      img.classList.remove("hidden");
      canvas.classList.add("hidden");
      box.classList.add("has-photo");
      Audio.playSfx("powerup");
      addScore(200, img);
    });
  }

  // ---------- Interactive Intro Warp Pipe Arena (Hiep-2 style) ----------
  const introArena = {
    tick: 0,
    marioX: 44,
    marioY: 164,
    targetPipeIdx: -1,
    animPhase: "idle", // idle | run | jump | drop
    jumpVy: 0,
    pipes: [0, 1, 2, 3, 4, 5].map((i) => ({
      idx: i,
      x: 132 + i * 126,
      y: 144,
      w: 56,
      h: 56
    }))
  };

  function launchIntroPipe(pipeIdx) {
    if (introArena.animPhase !== "idle") return;
    const pipe = introArena.pipes[pipeIdx];
    if (!pipe) return;
    introArena.targetPipeIdx = pipeIdx;
    introArena.animPhase = "run";
    document.querySelectorAll(".intro-pipe-btn").forEach((b) => {
      b.classList.toggle("is-running", Number(b.dataset.introPipe) === pipeIdx);
    });
    Audio.playSfx("jump");
  }

  function finishIntroPipe(pipeIdx) {
    introArena.animPhase = "idle";
    introArena.marioX = 44;
    introArena.marioY = 164;
    document.querySelectorAll(".intro-pipe-btn").forEach((b) => b.classList.remove("is-running"));

    if (isStageAccessible(pipeIdx)) {
      Audio.playSfx("pipe");
      const targetEl = document.getElementById("world-" + (pipeIdx + 1));
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    } else {
      focusChallengeForStage(Math.max(0, pipeIdx - 1));
    }
  }

  function initIntroArena() {
    const canvas = document.getElementById("intro-arena-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * canvas.width;
      const hit = introArena.pipes.find((p) => cx >= p.x - 16 && cx <= p.x + p.w + 16);
      if (hit) launchIntroPipe(hit.idx);
    });

    function frame() {
      introArena.tick++;
      const isDark = state.theme === "dark";
      const W = canvas.width;
      const H = canvas.height;
      const groundY = 200;

      // Update Mario pipe run/jump animation
      const targetPipe = introArena.pipes[introArena.targetPipeIdx];
      if (introArena.animPhase === "run" && targetPipe) {
        const destX = targetPipe.x - 28;
        if (Math.abs(introArena.marioX - destX) > 6) {
          introArena.marioX += introArena.marioX < destX ? 7.5 : -7.5;
        } else {
          introArena.animPhase = "jump";
          introArena.jumpVy = -9.8;
        }
      } else if (introArena.animPhase === "jump" && targetPipe) {
        introArena.marioX += (targetPipe.x + 14 - introArena.marioX) * 0.22;
        introArena.marioY += introArena.jumpVy;
        introArena.jumpVy += 0.65;
        if (introArena.jumpVy > 0 && introArena.marioY >= targetPipe.y - 30) {
          introArena.animPhase = "drop";
          Audio.playSfx("pipe");
        }
      } else if (introArena.animPhase === "drop" && targetPipe) {
        introArena.marioY += 3.5;
        if (introArena.marioY > targetPipe.y + 8) {
          const idx = introArena.targetPipeIdx;
          finishIntroPipe(idx);
        }
      }

      // Draw Sky
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      if (isDark) {
        grad.addColorStop(0, "#090d24");
        grad.addColorStop(1, "#162044");
      } else {
        grad.addColorStop(0, "#3b7be8");
        grad.addColorStop(1, "#93c9ff");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Clouds or stars
      if (isDark) {
        ctx.fillStyle = "#fde047";
        [[90, 32], [240, 56], [420, 28], [610, 48], [790, 34]].forEach(([sx, sy], i) => {
          if ((introArena.tick + i * 12) % 40 < 30) ctx.fillRect(sx, sy, 4, 4);
        });
      } else {
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        [[110, 42], [390, 34], [690, 48]].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.arc(cx, cy, 16, 0, Math.PI * 2);
          ctx.arc(cx + 18, cy - 6, 20, 0, Math.PI * 2);
          ctx.arc(cx + 38, cy, 15, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Hills
      ctx.fillStyle = isDark ? "#1b2e52" : "#2ea443";
      ctx.beginPath();
      ctx.arc(160, groundY, 70, Math.PI, 0);
      ctx.arc(540, groundY, 92, Math.PI, 0);
      ctx.fill();

      // Draw Pipes & floating coins / labels
      introArena.pipes.forEach((p) => {
        const open = isStageAccessible(p.idx);
        window.MarioSprites.drawCoin(ctx, p.x + 17, p.y - 42, 22, introArena.tick + p.idx * 7);
        window.MarioSprites.drawPipe(ctx, p.x, p.y, p.w, p.h);
        ctx.save();
        ctx.fillStyle = open ? "#fde047" : "#e2e8f0";
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`1-${p.idx + 1}`, p.x + p.w / 2, p.y + 38);
        ctx.restore();
      });

      // Draw Mario (clipped above pipe during drop)
      ctx.save();
      if (introArena.animPhase === "drop" && targetPipe) {
        ctx.beginPath();
        ctx.rect(0, 0, W, targetPipe.y + 4);
        ctx.clip();
      }
      const mState = introArena.animPhase === "run" ? "run" : introArena.animPhase === "jump" ? "jump" : "idle";
      window.MarioSprites.drawPlayer(ctx, introArena.marioX, introArena.marioY, 30, 36, true, mState, introArena.tick);
      ctx.restore();

      // Ground strip
      ctx.fillStyle = isDark ? "#2563eb" : "#3da341";
      ctx.fillRect(0, groundY, W, 8);
      ctx.fillStyle = isDark ? "#1e293b" : "#c84c0c";
      ctx.fillRect(0, groundY + 8, W, H - groundY - 8);
      ctx.strokeStyle = "#181512";
      ctx.lineWidth = 2;
      for (let gx = 0; gx < W; gx += 32) {
        ctx.strokeRect(gx, groundY + 8, 32, 34);
      }

      window.requestAnimationFrame(frame);
    }

    frame();
  }

  function syncBgmButtons() {
    const on = Audio.bgmEnabled;
    const t = getDict();
    document.getElementById("bgm-icon").textContent = on ? "🎵" : "🔇";
    document.getElementById("bgm-label").textContent = on ? t.hud.bgmOn : t.hud.bgmOff;
    document.getElementById("btn-bgm").setAttribute("aria-pressed", String(on));
    const introBgmText = document.getElementById("intro-bgm-text");
    if (introBgmText) {
      introBgmText.textContent = on ? t.intro.bgmToggleOn : t.intro.bgmToggle;
    }
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const sfxTarget = e.target.closest("[data-sfx]");
      if (sfxTarget) Audio.playSfx(sfxTarget.getAttribute("data-sfx"));
    });

    // Game Intro Pipe Buttons & Action Buttons
    document.querySelectorAll(".intro-pipe-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pipeIdx = Number(btn.dataset.introPipe || 0);
        launchIntroPipe(pipeIdx);
      });
    });

    document.getElementById("btn-intro-start").addEventListener("click", () => {
      if (!Audio.bgmEnabled) {
        Audio.startBgm();
        syncBgmButtons();
      }
      addScore(100, document.getElementById("btn-intro-start"));
      document.getElementById("world-1").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btn-intro-quick").addEventListener("click", () => {
      state.unlockAll = true;
      Storage.setPref("unlock_all", true);
      syncLockStates();
      addScore(200, document.getElementById("btn-intro-quick"));
      document.getElementById("world-1").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("btn-intro-cv").addEventListener("click", openCvModal);

    document.getElementById("btn-intro-bgm").addEventListener("click", () => {
      const on = Audio.toggleBgm();
      syncBgmButtons();
      if (on) Audio.playSfx("powerup");
    });

    document.getElementById("btn-bgm").addEventListener("click", () => {
      const on = Audio.toggleBgm();
      syncBgmButtons();
      if (on) Audio.playSfx("powerup");
    });

    document.getElementById("btn-sfx").addEventListener("click", () => {
      Audio.sfxEnabled = !Audio.sfxEnabled;
      document.getElementById("sfx-icon").textContent = Audio.sfxEnabled ? "🔊" : "🔈";
      document.getElementById("btn-sfx").setAttribute("aria-pressed", String(Audio.sfxEnabled));
      if (Audio.sfxEnabled) Audio.playSfx("coin");
    });

    document.getElementById("btn-theme").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
      Audio.playSfx("pipe");
    });

    document.getElementById("btn-lang").addEventListener("click", () => {
      state.lang = state.lang === "vi" ? "en" : "vi";
      Storage.setPref("lang", state.lang);
      Audio.playSfx("coin");
      applyLanguage();
    });

    document.getElementById("btn-unlock-all").addEventListener("click", () => {
      state.unlockAll = !state.unlockAll;
      Storage.setPref("unlock_all", state.unlockAll);
      syncLockStates();
    });

    document.getElementById("btn-start-adventure").addEventListener("click", () => {
      if (!Audio.bgmEnabled) {
        Audio.startBgm();
        const t = getDict();
        document.getElementById("bgm-icon").textContent = "🎵";
        document.getElementById("bgm-label").textContent = t.hud.bgmOn;
      }
      focusChallengeForStage(Math.min(state.unlockedMax, DATA.stages.length - 1));
    });

    document.getElementById("btn-play-stage").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const overlay = document.getElementById("game-overlay");
      if (btn.dataset.mode === "next") {
        const targetId = btn.dataset.nextWorld;
        const nextStage = Number(btn.dataset.nextStage || 0);
        btn.dataset.mode = "play";
        state.activeStage = nextStage;
        updateGameHeader();
        game.resetStage(nextStage, false);

        const t = getDict();
        document.getElementById("overlay-kicker").textContent = "SUPER MAI ANH BROS.";
        document.getElementById("overlay-title").textContent = t.game.readyTitle;
        document.getElementById("overlay-desc").textContent = t.game.readyDesc;
        btn.innerHTML = `<span aria-hidden="true">🎮</span><span>${t.game.playBtn}</span>`;

        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
        Audio.playSfx("pipe");
      } else {
        overlay.classList.add("hidden");
        game.start();
        Audio.playSfx("powerup");
      }
    });

    document.querySelectorAll(".btn-complete-challenge").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusChallengeForStage(Number(btn.dataset.stageTrigger || 0));
      });
    });

    document.querySelectorAll(".btn-focus-game").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusChallengeForStage(Math.max(0, Number(btn.dataset.unlockStage || 1) - 1));
      });
    });

    document.querySelectorAll(".highlight-brick").forEach((brick) => {
      brick.addEventListener("click", () => addScore(100, brick));
    });

    // CV Buttons (both Hero and HUD)
    document.getElementById("btn-download-cv").addEventListener("click", openCvModal);
    document.getElementById("btn-hud-cv").addEventListener("click", openCvModal);
    document.getElementById("cv-modal-close").addEventListener("click", () => {
      document.getElementById("cv-modal").classList.add("hidden");
    });
    document.getElementById("btn-print-cv").addEventListener("click", () => window.print());

    document.getElementById("cv-file-upload").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      await Storage.setCvFile(file);
      Audio.playSfx("powerup");
      await renderCvModalContent();
    });

    document.getElementById("cv-file-reset").addEventListener("click", async () => {
      await Storage.clearCvFile();
      await renderCvModalContent();
    });

    // Lightbox controls
    document.getElementById("lightbox-close").addEventListener("click", () => {
      document.getElementById("lightbox-modal").classList.add("hidden");
    });
    document.getElementById("lightbox-prev").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      updateLightboxView();
      Audio.playSfx("click");
    });
    document.getElementById("lightbox-next").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
      updateLightboxView();
      Audio.playSfx("click");
    });

    // Contact form & Copy Email
    document.getElementById("btn-copy-email").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
      } catch {
        // Clipboard fallback ignored
      }
      document.getElementById("form-feedback").textContent = getDict().contact.copied;
      addScore(100, document.getElementById("btn-copy-email"));
    });

    document.getElementById("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const msg = document.getElementById("sender-msg").value.trim();
      const subject = encodeURIComponent(`[Portfolio Contact] ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      document.getElementById("form-feedback").textContent = getDict().contact.mailOpened;
      addScore(250, e.target);
    });
  }

  async function exportMediaBundleFile() {
    const bundle = {
      avatar: (await Storage.getHeroAvatar()) || (DATA.staticMedia && DATA.staticMedia.avatar) || "",
      cvFile: (await Storage.getCvFile()) || (DATA.staticMedia && DATA.staticMedia.cvFile) || null,
      experiences: {}
    };
    const bundleExpMap = BUNDLE.experiences || {};
    for (const exp of DATA.experiences) {
      const saved = await Storage.getExpPhotos(exp.id);
      const merged = (bundleExpMap[exp.id] || []).concat(saved).map((p, idx) => ({
        id: p.id || `ph_${exp.id}_${idx}`,
        dataUrl: p.dataUrl || p
      }));
      bundle.experiences[exp.id] = merged;
    }
    const content =
      "// Bundled portfolio media for cross-browser & GitHub Pages display\n" +
      "window.PORTFOLIO_MEDIA_BUNDLE = " +
      JSON.stringify(bundle) +
      ";\n";
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "media-bundle.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function init() {
    document.documentElement.setAttribute("data-locked", IS_LOCKED ? "true" : "false");
    const adminBar = document.getElementById("admin-export-bar");
    if (adminBar && ADMIN_MODE) {
      adminBar.classList.remove("hidden");
      const expBtn = document.getElementById("btn-export-bundle");
      if (expBtn) expBtn.addEventListener("click", exportMediaBundleFile);
    }
    const canvas = document.getElementById("mario-canvas");
    game = new window.MarioStageGame(canvas, {
      onScore: (pts) => {
        state.score += pts;
        document.getElementById("hud-score").textContent = formatScore(state.score);
      },
      onCoin: (c) => addCoins(c),
      onStageClear: handleStageCleared,
      onStartRequested: () => {
        document.getElementById("game-overlay").classList.add("hidden");
        game.start();
      }
    });

    applyTheme(state.theme);
    applyLanguage();
    syncLockStates();
    initHeroAvatar();
    initIntroArena();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
