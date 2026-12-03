(() => {
  const cfg = window.GIFT_CONFIG || {};

  // DOM Elements
  const body = document.body;
  const topHud = document.getElementById("top-hud");
  const momentBadge = document.getElementById("moment-badge");
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const celestialOrb = document.getElementById("celestial-orb");
  const heartsLayer = document.getElementById("hearts-layer");

  const scenes = {
    viewfinder: document.getElementById("scene-viewfinder"),
    title: document.getElementById("scene-title"),
    chapter: document.getElementById("scene-chapter"),
    moments: document.getElementById("scene-moments"),
    polaroid: document.getElementById("scene-polaroid"),
    final: document.getElementById("scene-final"),
  };

  // Scene 1 & 2
  const viewfinderBtn = document.getElementById("viewfinder-btn");
  const titleHint = document.getElementById("title-hint");
  const titleHero = document.getElementById("title-hero");
  const startJourneyBtn = document.getElementById("start-journey-btn");

  // Scene 3
  const chapterNextBtn = document.getElementById("chapter-next-btn");

  // Scene 4
  const momentCard = document.getElementById("moment-card");
  const momentTag = document.getElementById("moment-tag");
  const momentMedia = document.getElementById("moment-media");
  const momentCaption = document.getElementById("moment-caption");
  const momentNextBtn = document.getElementById("moment-next-btn");

  // Scene 5
  const polaroidCamera = document.getElementById("polaroid-camera");
  const shutterBtn = document.getElementById("shutter-btn");
  const camFlash = document.getElementById("cam-flash");
  const cameraPrompt = document.getElementById("camera-prompt");
  const printCounter = document.getElementById("print-counter");
  const ejectStage = document.getElementById("eject-stage");
  const fannedStack = document.getElementById("fanned-stack");
  const polaroidDoneBtn = document.getElementById("polaroid-done-btn");
  const loveCounter = document.getElementById("love-counter");

  // Scene 6
  const hugBtn = document.getElementById("hug-btn");
  const replayBtn = document.getElementById("replay-btn");

  // Modal
  const letterModal = document.getElementById("letter-modal");
  const modalCloseBg = document.getElementById("modal-close-bg");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  // Audio
  const bgAudio = document.getElementById("bg-audio");

  // State
  let currentMomentIdx = 0;
  let printIdx = 0;
  let isMusicPlaying = false;
  let useSynthFallback = false;
  let audioCtx = null;
  let synthTimer = null;
  let titleRevealTimer = null;

  // =========================================================
  // 1. HYDRATE CONFIG TEXT
  // =========================================================
  function hydrateConfig() {
    document.getElementById("vf-title").textContent = cfg.viewfinderTitle || "OUR LOVE STORY...";
    document.getElementById("hero-title").textContent = cfg.heroTitle || "HAPPY ANNIVERSARY!";
    document.getElementById("hero-subtitle").textContent = cfg.heroSubtitle || `FOR ${cfg.recipientName || "YOU"}`;

    if (cfg.chapter) {
      document.getElementById("chapter-super").textContent = cfg.chapter.superTitle;
      document.getElementById("chapter-title").textContent = cfg.chapter.title;
      document.getElementById("chapter-sub").textContent = cfg.chapter.subtitle;
      document.getElementById("chapter-quote").textContent = `"${cfg.chapter.quote}"`;
    }

    if (cfg.finalLetter) {
      document.getElementById("final-title").textContent = cfg.finalLetter.title;
      const finalBody = document.getElementById("final-body");
      finalBody.innerHTML = "";
      (cfg.finalLetter.paragraphs || []).forEach((p) => {
        const el = document.createElement("p");
        el.textContent = p;
        finalBody.appendChild(el);
      });
      document.getElementById("final-sign").textContent = cfg.finalLetter.signOff || "";
      document.getElementById("final-sender").textContent = cfg.finalLetter.sender || "";
      hugBtn.textContent = cfg.finalLetter.buttonText || "Peluk Jauh 🤍";
    }

    if (cfg.music && cfg.music.src) {
      bgAudio.src = cfg.music.src;
      bgAudio.addEventListener("error", () => {
        useSynthFallback = true;
      });
    } else {
      useSynthFallback = true;
    }
  }

  // =========================================================
  // 2. STARRY PIXEL SKY CANVAS (STARS + LANTERNS + SHOOTING STARS)
  // =========================================================
  function initSkyCanvas() {
    const canvas = document.getElementById("sky-canvas");
    const ctx = canvas.getContext("2d");
    let stars = [];
    let lanterns = [];
    let shootingStars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 110 }, () => ({
        x: Math.floor(Math.random() * canvas.width),
        y: Math.floor(Math.random() * (canvas.height * 0.78)),
        size: Math.random() > 0.78 ? 3 : 2,
        cross: Math.random() > 0.86,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.03,
      }));
      lanterns = Array.from({ length: 16 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 2 + Math.random() * 2.5,
        vy: 0.22 + Math.random() * 0.38,
        vx: (Math.random() - 0.5) * 0.25,
      }));
    }

    function maybeSpawnShootingStar() {
      if (Math.random() < 0.009 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * canvas.width * 0.75,
          y: Math.random() * canvas.height * 0.32,
          vx: 8 + Math.random() * 4,
          vy: 3.5 + Math.random() * 2.5,
          life: 1,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.size, s.size);
        if (s.cross) {
          ctx.fillStyle = `rgba(191, 219, 254, ${(alpha * 0.6).toFixed(2)})`;
          ctx.fillRect(s.x - 3, s.y + 1, s.size + 6, 1);
          ctx.fillRect(s.x + 1, s.y - 3, 1, s.size + 6);
        }
      }

      for (const l of lanterns) {
        l.y -= l.vy;
        l.x += l.vx;
        if (l.y < -12) {
          l.y = canvas.height + 12;
          l.x = Math.random() * canvas.width;
        }
        ctx.fillStyle = "rgba(254, 240, 138, 0.16)";
        ctx.beginPath();
        ctx.arc(l.x, l.y, l.r * 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(254, 240, 138, 0.72)";
        ctx.fillRect(Math.floor(l.x - l.r), Math.floor(l.y - l.r), l.r * 2, l.r * 2);
      }

      maybeSpawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const st = shootingStars[i];
        ctx.strokeStyle = `rgba(254, 249, 195, ${st.life.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 4.5, st.y - st.vy * 4.5);
        ctx.stroke();
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.032;
        if (st.life <= 0) shootingStars.splice(i, 1);
      }

      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  }

  // =========================================================
  // 3. MUSIC & SOUND EFFECTS (MP3 + WEB AUDIO FALLBACK)
  // =========================================================
  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function startSynthMelody() {
    ensureAudioCtx();
    if (!audioCtx || synthTimer) return;
    const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    let step = 0;

    const playNote = () => {
      if (!isMusicPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.8);
      step += 1;
    };

    playNote();
    synthTimer = setInterval(playNote, 650);
  }

  function stopSynthMelody() {
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
  }

  function playShutterSound() {
    ensureAudioCtx();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function updateMusicUI() {
    musicToggle.classList.toggle("playing", isMusicPlaying);
    musicToggle.setAttribute("aria-pressed", String(isMusicPlaying));
    musicLabel.textContent = isMusicPlaying ? "MUSIK: ON" : "MUSIK";
  }

  async function startMusic() {
    if (isMusicPlaying) return;
    isMusicPlaying = true;
    updateMusicUI();

    if (!useSynthFallback && bgAudio.src) {
      try {
        await bgAudio.play();
        return;
      } catch {
        useSynthFallback = true;
      }
    }
    startSynthMelody();
  }

  function stopMusic() {
    isMusicPlaying = false;
    updateMusicUI();
    bgAudio.pause();
    stopSynthMelody();
  }

  musicToggle.addEventListener("click", () => {
    if (isMusicPlaying) stopMusic();
    else startMusic();
  });

  // =========================================================
  // 4. SCENE TRANSITIONS
  // =========================================================
  function showScene(name) {
    Object.entries(scenes).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
  }

  function revealTitleHero() {
    clearTimeout(titleRevealTimer);
    celestialOrb.classList.remove("risen");
    celestialOrb.classList.add("high");
    titleHint.classList.add("hidden");
    titleHero.classList.remove("hidden");
  }

  viewfinderBtn.addEventListener("click", () => {
    if (cfg.music?.autoplayOnStart) startMusic();
    showScene("title");
    titleHero.classList.add("hidden");
    titleHint.classList.remove("hidden");
    celestialOrb.classList.remove("high");
    setTimeout(() => celestialOrb.classList.add("risen"), 120);
    titleRevealTimer = setTimeout(revealTitleHero, 1800);
  });

  celestialOrb.addEventListener("click", revealTitleHero);

  startJourneyBtn.addEventListener("click", () => {
    topHud.classList.remove("hidden");
    const total = (cfg.moments || []).length || 3;
    momentBadge.textContent = `Moment 1 / ${total}`;
    showScene("chapter");
  });

  chapterNextBtn.addEventListener("click", () => {
    currentMomentIdx = 0;
    renderMoment(currentMomentIdx);
    showScene("moments");
  });

  // =========================================================
  // 5. MOMENT SHOWCASE
  // =========================================================
  function renderMoment(idx) {
    const list = cfg.moments || [];
    const item = list[idx];
    if (!item) return;

    momentBadge.textContent = `Moment ${idx + 1} / ${list.length}`;
    momentTag.textContent = item.tag || `Moment #${idx + 1}`;
    momentCaption.textContent = item.caption || "";
    momentCard.classList.toggle("tilt-right", idx % 2 === 1);
    momentCard.classList.remove("animate-swap");
    void momentCard.offsetWidth;
    momentCard.classList.add("animate-swap");

    momentMedia.innerHTML = "";
    if (item.type === "video" && item.src) {
      const video = document.createElement("video");
      video.src = item.src;
      video.poster = item.poster || "";
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      momentMedia.appendChild(video);
    } else if (item.type === "video") {
      const img = document.createElement("img");
      img.src = item.poster || "assets/moment-3.svg";
      img.alt = item.tag || "Video memory";
      const overlay = document.createElement("div");
      overlay.className = "video-sim-overlay";
      overlay.innerHTML = `
        <span class="video-rec-pill">▶ VIDEO CLIP</span>
        <p class="video-sub-text">${item.subtitleOverlay || item.caption || ""}</p>
      `;
      momentMedia.appendChild(img);
      momentMedia.appendChild(overlay);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.tag || "Memory photo";
      momentMedia.appendChild(img);
    }
  }

  function nextMoment() {
    const list = cfg.moments || [];
    if (currentMomentIdx < list.length - 1) {
      currentMomentIdx += 1;
      renderMoment(currentMomentIdx);
    } else {
      enterPolaroidScene();
    }
  }

  momentNextBtn.addEventListener("click", nextMoment);
  momentCard.addEventListener("click", (e) => {
    if (e.target.tagName.toLowerCase() === "video") return;
    nextMoment();
  });

  // =========================================================
  // 6. POLAROID LAND CAMERA 1000 & FANNED STACK
  // =========================================================
  function enterPolaroidScene() {
    body.classList.remove("theme-night");
    body.classList.add("theme-polaroid");
    momentBadge.textContent = "Polaroid 1000";
    printIdx = 0;
    const totalPrints = (cfg.polaroidPrints || []).length;
    if (printCounter) printCounter.textContent = `0 / ${totalPrints} Kenangan Tercetak`;
    ejectStage.innerHTML = "";
    fannedStack.innerHTML = "";
    fannedStack.classList.add("hidden");
    polaroidDoneBtn.classList.add("hidden");
    cameraPrompt.textContent = "Tekan tombol merah pada kamera untuk mencetak kenangan 📸";
    showScene("polaroid");
  }

  function openLetterModal(item) {
    document.getElementById("modal-to").textContent = item.to || "";
    document.getElementById("modal-date").textContent = item.date || "";
    document.getElementById("modal-title").textContent = item.title || "";
    const modalBody = document.getElementById("modal-body");
    modalBody.innerHTML = "";
    (item.body || []).forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      modalBody.appendChild(p);
    });
    document.getElementById("modal-photo").src = item.photo || "";
    document.getElementById("modal-photo-caption").textContent = item.photoCaption || "";
    letterModal.classList.remove("hidden");
  }

  function closeLetterModal() {
    letterModal.classList.add("hidden");
  }

  modalCloseBtn.addEventListener("click", closeLetterModal);
  modalCloseBg.addEventListener("click", closeLetterModal);

  function addCardToFannedStack(item) {
    fannedStack.classList.remove("hidden");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "fanned-card";
    const metaSub = [item.to, item.date].filter(Boolean).join(" • ");
    card.innerHTML = `
      <img src="${item.photo}" alt="${item.title}" />
      <div class="fc-title">${item.title}</div>
      <div class="fc-sub">${metaSub}</div>
    `;
    card.addEventListener("click", () => openLetterModal(item));
    fannedStack.appendChild(card);
  }

  function printNextPolaroid() {
    const prints = cfg.polaroidPrints || [];
    if (printIdx >= prints.length) return;

    const item = prints[printIdx];
    printIdx += 1;

    playShutterSound();
    camFlash.classList.remove("flash");
    void camFlash.offsetWidth;
    camFlash.classList.add("flash");

    if (polaroidCamera) {
      polaroidCamera.classList.remove("recoil");
      void polaroidCamera.offsetWidth;
      polaroidCamera.classList.add("recoil");
    }

    if (printCounter) {
      printCounter.textContent = `${printIdx} / ${prints.length} Kenangan Tercetak`;
    }

    ejectStage.innerHTML = "";
    const composite = document.createElement("div");
    composite.className = "ejected-composite";
    composite.innerHTML = `
      <div class="ejected-note">
        <div class="note-meta">
          <span>${item.to}</span>
          <span>${item.date}</span>
        </div>
        <h4>${item.title}</h4>
        <p>${(item.body && item.body[0]) || ""}</p>
      </div>
      <div class="ejected-photo-mini">
        <img src="${item.photo}" alt="${item.title}" />
      </div>
    `;
    composite.addEventListener("click", () => openLetterModal(item));
    ejectStage.appendChild(composite);

    addCardToFannedStack(item);

    if (printIdx < prints.length) {
      cameraPrompt.textContent = `Tercetak ${printIdx} dari ${prints.length}! Klik tombol merah lagi atau ketuk kartu untuk baca.`;
    } else {
      cameraPrompt.textContent = "Semua kenangan sudah tercetak! Klik kartu mana saja untuk membaca, lalu tekan Selesai.";
      polaroidDoneBtn.classList.remove("hidden");
    }
  }

  shutterBtn.addEventListener("click", printNextPolaroid);

  polaroidDoneBtn.addEventListener("click", () => {
    topHud.classList.add("hidden");
    showScene("final");
    spawnHearts(10);
  });

  // =========================================================
  // 7. FINAL LETTER ACTIONS
  // =========================================================
  function spawnHearts(count = 14) {
    const emojis = ["🤍", "💙", "💗", "✨", "🫶"];
    for (let i = 0; i < count; i += 1) {
      const h = document.createElement("span");
      h.className = "floating-heart";
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.left = `${8 + Math.random() * 84}%`;
      h.style.animationDelay = `${Math.random() * 0.7}s`;
      heartsLayer.appendChild(h);
      setTimeout(() => h.remove(), 3900);
    }
  }

  hugBtn.addEventListener("click", () => spawnHearts(18));

  replayBtn.addEventListener("click", () => {
    body.classList.remove("theme-polaroid");
    body.classList.add("theme-night");
    topHud.classList.add("hidden");
    celestialOrb.classList.remove("risen", "high");
    showScene("viewfinder");
  });

  // =========================================================
  // 8. LIVE LOVE COUNTER, 3D POLAROID TILT & STARDUST TAP
  // =========================================================
  function initLoveCounter() {
    if (!loveCounter || !cfg.anniversaryStart) return;
    const startMs = new Date(`${cfg.anniversaryStart}T00:00:00`).getTime();
    if (Number.isNaN(startMs)) return;

    const update = () => {
      const diff = Math.max(0, Date.now() - startMs);
      const days = typeof cfg.fixedDays === "number" ? cfg.fixedDays : Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      loveCounter.innerHTML = `✨ <strong>${days}</strong> Hari • <strong>${hours}</strong> Jam • <strong>${mins}</strong> Menit Bersama`;
    };
    update();
    setInterval(update, 30000);
  }

  momentCard.addEventListener("mousemove", (e) => {
    const rect = momentCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    momentCard.style.transform = `perspective(700px) rotateY(${(x * 10).toFixed(1)}deg) rotateX(${(-y * 10).toFixed(1)}deg) scale(1.03)`;
  });

  momentCard.addEventListener("mouseleave", () => {
    momentCard.style.transform = "";
  });

  document.addEventListener("click", (e) => {
    if (!body.classList.contains("theme-night")) return;
    for (let i = 0; i < 4; i += 1) {
      const spark = document.createElement("span");
      spark.className = "stardust-spark";
      spark.style.left = `${e.clientX + (Math.random() - 0.5) * 26}px`;
      spark.style.top = `${e.clientY + (Math.random() - 0.5) * 26}px`;
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 860);
    }
  });

  // Init
  hydrateConfig();
  initLoveCounter();
  initSkyCanvas();
})();
