(function () {
  const PQ = window.PsicoQuest;
  const Engine = PQ.Engine;
  const Sound = PQ.Sound;
  const Loader = PQ.Loader;

  let loadingOverlayTimer = null;
  function showLazyOverlay(label) {
    let el = document.getElementById("lazy-overlay");
    if (!el) {
      el = document.createElement("div");
      el.id = "lazy-overlay";
      el.className = "lazy-overlay";
      document.body.appendChild(el);
    }
    el.innerHTML = `<div class="lazy-pill"><div class="loading-spinner" style="width:20px;height:20px;border-width:2.5px;margin:0"></div><span>${escapeHtml(label || "Carregando conteúdo...")}</span></div>`;
  }

  function hideLazyOverlay() {
    if (loadingOverlayTimer) {
      clearTimeout(loadingOverlayTimer);
      loadingOverlayTimer = null;
    }
    const el = document.getElementById("lazy-overlay");
    if (el) el.remove();
  }

  function withLoading(promise, label) {
    loadingOverlayTimer = setTimeout(() => showLazyOverlay(label), 110);
    return Promise.resolve(promise).finally(() => hideLazyOverlay());
  }

  const ICONS = {
    home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    brain: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z"/></svg>`,
    layers: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    activity: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    sun: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    compass: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    users: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    cpu: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    sprout: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
    stethoscope: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`,
    clipboard: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
    graduation: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    eye: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    globe: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
    briefcase: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    flask: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"/><path d="M14 9.3V2"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>`,
    shield: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`,
    trophy: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    heartPulse: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>`,
    scale: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
    zap: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    star: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    starFilled: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    clock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    fileText: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    target: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    bookOpen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    columns: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/></svg>`,
    book: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    user: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    gamepad: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M6 12h4"/><path d="M8 10v4"/><path d="M15 13h.01"/><path d="M18 11h.01"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    volumeOn: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volumeOff: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    sparkle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    check: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    x: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    arrowLeft: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
    refresh: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`
  };

  const DIFF_LABELS = {
    facil: "Fácil",
    medio: "Médio",
    dificil: "Difícil"
  };

  const AREA_GROUPS = [
    { id: "abordagem", shortLabel: "Abordagens", title: "Abordagens Psicoterapêuticas", icon: "layers" },
    { id: "bases", shortLabel: "Bases & Desenv.", title: "Bases Científicas & Desenvolvimento", icon: "cpu" },
    { id: "clinica_saude", shortLabel: "Clínica & Saúde", title: "Clínica, Saúde & Avaliação", icon: "stethoscope" },
    { id: "contextos", shortLabel: "Contextos", title: "Educação, Instituições, Sociedade & Esporte", icon: "briefcase" }
  ];

  let examTimerInterval = null;
  let lightningTimerInterval = null;

  const ui = {
    view: "home", // 'home' | 'trails' | 'modes' | 'notebook' | 'exam-setup' | 'library' | 'profile' | 'avatar-picker' | 'quiz' | 'results' | 'case-play' | 'minigame-play' | 'lightning-play' | 'flashcards-play'
    selectedGroupFilter: "all",
    activeTrailApproachId: null,
    selectedCategoryFilter: "all",
    libraryViewMode: "hub",
    libraryIntroOpen: false,
    libraryApproachId: "tcc",
    libraryReadMode: "all",
    libraryTopicId: null,
    comparatorCaseId: "caso-depressao",
    glossaryQuery: "",
    glossaryApproachFilter: "all",
    reviewOnlyMissed: false,
    // Global search modal
    searchOpen: false,
    searchQuery: "",
    // Study Notebook
    notebookTab: "srs", // 'srs' | 'favorites' | 'notes'
    favAreaFilter: "all",
    noteAreaFilter: "all",
    editingNoteId: null,
    noteDraft: null,
    // Custom Exam config
    examConfig: {
      areaIds: ["tcc", "psicanalise", "behaviorismo", "psicopatologia", "avaliacao"],
      count: 15,
      difficulty: "misto",
      timerMinutes: 0,
      proofMode: true
    },
    // Modes filters & state
    caseAreaFilter: "all",
    lightningAreaId: "all",
    flashcardAreaId: "all",
    activeLightning: null,
    activeFlashcards: null,
    quiz: null,
    lastResult: null,
    activeCase: null,
    activeMinigame: null,
    state: Engine.loadState()
  };

  function clearExamTimer() {
    if (examTimerInterval) {
      clearInterval(examTimerInterval);
      examTimerInterval = null;
    }
  }

  function clearLightningTimer() {
    if (lightningTimerInterval) {
      clearInterval(lightningTimerInterval);
      lightningTimerInterval = null;
    }
  }

  function formatSeconds(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTodayPt() {
    return new Date().toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }

  function applySettings() {
    document.documentElement.setAttribute("data-theme", ui.state.theme || "light");
    Sound.setEnabled(ui.state.soundEnabled !== false);
  }

  function showAchievementToasts(list) {
    if (!list || !list.length) return;
    Sound.achievement();
    const container = document.getElementById("toast-container");
    if (!container) return;

    list.forEach((ach, i) => {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "ach-toast";
        el.innerHTML = `
          <div class="ach-toast-icon">${ach.icon}</div>
          <div>
            <div class="ach-toast-label">Conquista Desbloqueada!</div>
            <div class="ach-toast-title">${escapeHtml(ach.title)}</div>
          </div>
        `;
        container.appendChild(el);
        setTimeout(() => {
          el.style.opacity = "0";
          el.style.transition = "opacity 0.3s ease";
          setTimeout(() => el.remove(), 320);
        }, 4200);
      }, i * 500);
    });
  }

  function renderStars(count) {
    let html = `<span class="stars" aria-label="${count} de 3 estrelas">`;
    for (let i = 1; i <= 3; i++) {
      html += `<span class="${i <= count ? "star-on" : "star-off"}">★</span>`;
    }
    html += `</span>`;
    return html;
  }

  function renderDiffBadge(diff) {
    const key = diff || "medio";
    return `<span class="badge badge-${key}">${DIFF_LABELS[key] || "Médio"}</span>`;
  }

  /* ========================================================================
     Quiz Actions (Levels, Daily, SRS, Lightning 60s, Flashcards SRS)
     ======================================================================== */
  function startLevel(levelId) {
    const meta = Engine.getLevelMeta(levelId);
    if (!meta) return;
    withLoading(Loader.loadAreaQuestions(meta.approach.id), `Carregando ${meta.approach.name}...`).then(() => {
      const run = Engine.buildLevelRun(levelId, ui.state);
      if (!run.questions.length) return;

      ui.quiz = {
        mode: "level",
        levelId,
        approachId: meta.approach.id,
        title: meta.level.title,
        subtitle: meta.approach.name,
        adaptiveLabel: run.profile ? run.profile.label : "",
        accentColor: meta.approach.color,
        questions: run.questions,
        currentIndex: 0,
        selectedOption: null,
        matchState: null,
        answers: []
      };
      ui.view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function startDailyChallenge() {
    withLoading(Loader.loadAllQuestions(), "Preparando Desafio Diário...").then(() => {
      const run = Engine.buildDailyRun(ui.state);
      if (!run.questions.length) return;

      ui.quiz = {
        mode: "daily",
        levelId: null,
        approachId: null,
        title: "Desafio Diário — Mix das Áreas",
        subtitle: formatTodayPt(),
        adaptiveLabel: run.profile ? run.profile.label : "",
        accentColor: "#6d4cbb",
        questions: run.questions,
        currentIndex: 0,
        selectedOption: null,
        answers: []
      };
      ui.view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function startSrsReview(includeScheduled) {
    clearExamTimer();
    withLoading(Loader.loadAllQuestions(), "Carregando Caderno de Revisão...").then(() => {
      const questions = Engine.buildSrsRun(ui.state, includeScheduled);
      if (!questions.length) return;

      ui.quiz = {
        mode: "srs",
        levelId: null,
        approachId: null,
        title: "Caderno de Estudos — Revisão Espaçada",
        subtitle: `${questions.length} pergunta(s) selecionada(s)`,
        adaptiveLabel: "Revisão Inteligente (SRS)",
        accentColor: "#d97706",
        proofMode: false,
        questions,
        currentIndex: 0,
        selectedOption: null,
        answers: []
      };
      ui.view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function startFavoritesReview() {
    clearExamTimer();
    withLoading(Loader.loadAllQuestions(), "Carregando Favoritas...").then(() => {
      const questions = Engine.buildFavoritesRun(ui.state, ui.favAreaFilter);
      if (!questions.length) return;

      ui.quiz = {
        mode: "favorites",
        levelId: null,
        approachId: null,
        title: "Caderno de Estudos — Perguntas Favoritadas",
        subtitle: `${questions.length} pergunta(s) salva(s)`,
        adaptiveLabel: "Treino de Favoritas",
        accentColor: "#eab308",
        proofMode: false,
        questions,
        currentIndex: 0,
        selectedOption: null,
        answers: []
      };
      ui.view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function startCustomExam() {
    clearExamTimer();
    const cfg = ui.examConfig;
    if (!cfg.areaIds.length) return;
    withLoading(Loader.loadAreasQuestions(cfg.areaIds), "Montando Simulado...").then(() => {
      const questions = Engine.buildCustomExam(ui.state, cfg);
      if (!questions.length) return;

      const totalSeconds = cfg.timerMinutes > 0 ? cfg.timerMinutes * 60 : null;
      ui.quiz = {
        mode: "exam",
        levelId: null,
        approachId: null,
        title: `Simulado Personalizado (${questions.length} questões)`,
        subtitle: `${cfg.areaIds.length} área(s) selecionada(s)`,
        adaptiveLabel: cfg.proofMode ? "Modo Prova (gabarito ao final)" : "Simulado com feedback",
        accentColor: "#4338CA",
        proofMode: Boolean(cfg.proofMode),
        remainingSeconds: totalSeconds,
        questions,
        currentIndex: 0,
        selectedOption: null,
        answers: []
      };

      if (totalSeconds !== null) {
        examTimerInterval = setInterval(() => {
          if (!ui.quiz || ui.view !== "quiz") {
            clearExamTimer();
            return;
          }
          ui.quiz.remainingSeconds -= 1;
          const el = document.getElementById("exam-timer-val");
          if (el) el.textContent = formatSeconds(ui.quiz.remainingSeconds);
          const pill = document.getElementById("exam-timer-pill");
          if (pill && ui.quiz.remainingSeconds <= 60) pill.classList.add("urgent");
          if (ui.quiz.remainingSeconds <= 0) {
            clearExamTimer();
            finishQuiz();
          }
        }, 1000);
      }

      ui.view = "quiz";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ========================================================================
     Modo Relâmpago (60 segundos) — Escolha qualquer área ou Todas!
     ======================================================================== */
  function startLightning(areaId) {
    clearExamTimer();
    clearLightningTimer();
    const targetArea = areaId || ui.lightningAreaId || "all";
    ui.lightningAreaId = targetArea;
    const loadP = targetArea === "all" ? Loader.loadAllQuestions() : Loader.loadAreaQuestions(targetArea);
    withLoading(loadP, "Preparando Modo Relâmpago (60s)...").then(() => {
      const pool = Engine.buildLightningPool(targetArea);
      if (!pool.length) return;
      const app = targetArea === "all" ? null : Engine.getApproachById(targetArea);
      ui.activeLightning = {
        areaId: targetArea,
        areaName: app ? app.name : "Todas as 19 Áreas",
        color: app ? app.color : "#EA580C",
        pool,
        index: 0,
        score: 0,
        answered: 0,
        combo: 0,
        bestCombo: 0,
        remainingSeconds: 60,
        lastFlash: null,
        done: false,
        resultSummary: null
      };
      ui.view = "lightning-play";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });

      lightningTimerInterval = setInterval(() => {
        if (!ui.activeLightning || ui.activeLightning.done || ui.view !== "lightning-play") {
          clearLightningTimer();
          return;
        }
        ui.activeLightning.remainingSeconds -= 1;
        const tEl = document.getElementById("lightning-timer-display");
        if (tEl) {
          tEl.textContent = `${ui.activeLightning.remainingSeconds}s`;
          if (ui.activeLightning.remainingSeconds <= 10) tEl.classList.add("urgent");
        }
        if (ui.activeLightning.remainingSeconds <= 0) {
          finishLightning();
        }
      }, 1000);
    });
  }

  function handleLightningAnswer(answerVal) {
    const lg = ui.activeLightning;
    if (!lg || lg.done) return;
    const q = lg.pool[lg.index % lg.pool.length];
    const isCorrect = q.type === "tf" ? answerVal === q.isTrue : answerVal === q.correctIndex;
    lg.answered += 1;
    if (isCorrect) {
      lg.score += 1;
      lg.combo += 1;
      lg.bestCombo = Math.max(lg.bestCombo, lg.combo);
      lg.lastFlash = { ok: true, text: lg.combo >= 3 ? `Correto! 🔥 Combo ×${lg.combo}!` : "Correto! +1 ponto" };
      Sound.correct();
    } else {
      lg.combo = 0;
      const rightTxt = q.type === "tf" ? (q.isTrue ? "Verdadeiro" : "Falso") : q.options[q.correctIndex];
      lg.lastFlash = { ok: false, text: `Ops! Correta: ${rightTxt}` };
      Sound.wrong();
    }
    lg.index += 1;
    if (lg.index >= lg.pool.length) {
      lg.pool = Engine.shuffle(lg.pool);
      lg.index = 0;
    }
    render();
  }

  function finishLightning() {
    clearLightningTimer();
    const lg = ui.activeLightning;
    if (!lg || lg.done) return;
    lg.done = true;
    const res = Engine.recordLightningResult(ui.state, lg.areaId, lg.score, lg.answered);
    lg.resultSummary = res;
    Sound.complete();
    showAchievementToasts(res.newAchievements);
    render();
  }

  /* ========================================================================
     Flashcards SRS (Cartões de Memorização)
     ======================================================================== */
  function startFlashcards(areaId, mode) {
    const targetArea = areaId || ui.flashcardAreaId || "all";
    ui.flashcardAreaId = targetArea;
    withLoading(Loader.loadLibraryFull(), "Carregando Flashcards...").then(() => {
      const cards = Engine.buildFlashcardSession(ui.state, targetArea, mode || "smart", 15);
      if (!cards.length) return;
      const app = targetArea === "all" ? null : Engine.getApproachById(targetArea);
      ui.activeFlashcards = {
        areaId: targetArea,
        areaName: app ? app.name : "Todas as 19 Áreas",
        cards,
        index: 0,
        flipped: false,
        stats: { again: 0, hard: 0, easy: 0, xp: 0 },
        done: false
      };
      ui.view = "flashcards-play";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function flipFlashcard() {
    if (!ui.activeFlashcards || ui.activeFlashcards.done) return;
    ui.activeFlashcards.flipped = !ui.activeFlashcards.flipped;
    render();
  }

  function rateFlashcard(rating) {
    const fc = ui.activeFlashcards;
    if (!fc || fc.done || !fc.flipped) return;
    const card = fc.cards[fc.index];
    const res = Engine.recordFlashcardReview(ui.state, card.id, rating);
    fc.stats[rating] = (fc.stats[rating] || 0) + 1;
    fc.stats.xp += res.earnedXp;
    if (rating === "again") {
      fc.cards.push(card);
      Sound.wrong();
    } else {
      Sound.correct();
    }
    showAchievementToasts(res.newAchievements);
    if (fc.index + 1 < fc.cards.length) {
      fc.index += 1;
      fc.flipped = false;
    } else {
      fc.done = true;
      Sound.complete();
    }
    render();
  }

  function selectAnswer(optionIndex) {
    if (!ui.quiz || ui.quiz.selectedOption !== null) return;
    const q = ui.quiz.questions[ui.quiz.currentIndex];
    let isCorrect = false;
    if (q.type === "tf") {
      isCorrect = Boolean(optionIndex) === Boolean(q.isTrue);
    } else {
      isCorrect = optionIndex === q.correctIndex;
    }
    ui.quiz.selectedOption = optionIndex;
    ui.quiz.answers.push({ question: q, selectedOption: optionIndex, isCorrect });

    if (ui.quiz.proofMode) {
      Sound.match();
      if (ui.quiz.currentIndex + 1 < ui.quiz.questions.length) {
        ui.quiz.currentIndex += 1;
        ui.quiz.selectedOption = null;
        ui.quiz.matchState = null;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        finishQuiz();
      }
      return;
    }

    if (isCorrect) Sound.correct();
    else Sound.wrong();
    render();
  }

  function handleQuizMatchClick(side, pairIdx) {
    if (!ui.quiz || ui.quiz.selectedOption !== null) return;
    const q = ui.quiz.questions[ui.quiz.currentIndex];
    if (!q || q.type !== "match") return;
    if (!ui.quiz.matchState) {
      ui.quiz.matchState = { selectedLeft: null, matched: [], wrongFlash: null, mistakes: 0 };
    }
    const ms = ui.quiz.matchState;
    if (ms.matched.includes(pairIdx)) return;

    if (side === "left") {
      ms.selectedLeft = ms.selectedLeft === pairIdx ? null : pairIdx;
      ms.wrongFlash = null;
      render();
      return;
    }

    if (ms.selectedLeft === null) return;
    if (ms.selectedLeft === pairIdx) {
      ms.matched.push(pairIdx);
      ms.selectedLeft = null;
      ms.wrongFlash = null;
      Sound.match();

      if (ms.matched.length === q.pairs.length) {
        const isCorrect = ms.mistakes <= 1;
        ui.quiz.selectedOption = { completed: true, mistakes: ms.mistakes };
        ui.quiz.answers.push({ question: q, selectedOption: ui.quiz.selectedOption, isCorrect });
        if (isCorrect) Sound.correct();
        else Sound.wrong();
      }
      render();
    } else {
      ms.mistakes += 1;
      ms.wrongFlash = { left: ms.selectedLeft, right: pairIdx };
      Sound.wrong();
      render();
      setTimeout(() => {
        if (ui.quiz && ui.quiz.matchState) {
          ui.quiz.matchState.wrongFlash = null;
          ui.quiz.matchState.selectedLeft = null;
          render();
        }
      }, 480);
    }
  }

  function nextQuestion() {
    if (!ui.quiz || ui.quiz.selectedOption === null) return;
    if (ui.quiz.currentIndex + 1 < ui.quiz.questions.length) {
      ui.quiz.currentIndex += 1;
      ui.quiz.selectedOption = null;
      ui.quiz.matchState = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    clearExamTimer();
    const qz = ui.quiz;
    const correctCount = qz.answers.filter((a) => a.isCorrect).length;
    const totalCount = qz.questions.length;

    const outcome = Engine.recordRunResult(ui.state, {
      mode: qz.mode,
      levelId: qz.levelId,
      correctCount,
      totalCount,
      answers: qz.answers
    });

    // Build per-area breakdown for exams & daily challenges
    const areaMap = {};
    for (const ans of qz.answers) {
      const id = ans.question.approachId || "geral";
      if (!areaMap[id]) {
        areaMap[id] = {
          name: ans.question.approachName || "Geral",
          color: ans.question.approachColor || "#3B63D4",
          correct: 0,
          total: 0
        };
      }
      areaMap[id].total += 1;
      if (ans.isCorrect) areaMap[id].correct += 1;
    }

    Sound.complete();
    showAchievementToasts(outcome.newAchievements);

    ui.lastResult = {
      mode: qz.mode,
      levelId: qz.levelId,
      approachId: qz.approachId,
      title: qz.title,
      accentColor: qz.accentColor,
      correctCount,
      totalCount,
      earnedXp: outcome.earnedXp,
      stars: Engine.getStars(correctCount, totalCount),
      areaBreakdown: Object.values(areaMap),
      answers: qz.answers
    };
    ui.reviewOnlyMissed = false;
    ui.quiz = null;
    ui.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     Clinical Case Simulator Actions
     ======================================================================== */
  function startClinicalCase(caseId) {
    withLoading(Loader.loadModesAndInteractive(), "Carregando Caso Clínico...").then(() => {
      const caseData = (PQ.CLINICAL_CASES || []).find((c) => c.id === caseId);
      if (!caseData) return;
      ui.activeCase = {
        caseData,
        turnIndex: 0,
        selectedOption: null,
        totalPoints: 0,
        maxPoints: caseData.turns.length * 2,
        log: [],
        finished: false,
        earnedXp: 0
      };
      ui.view = "case-play";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function selectCaseOption(optIdx) {
    const ac = ui.activeCase;
    if (!ac || ac.selectedOption !== null) return;
    const turn = ac.caseData.turns[ac.turnIndex];
    const opt = turn.options[optIdx];
    ac.selectedOption = optIdx;
    ac.totalPoints += opt.points;
    ac.log.push({ turn, chosen: opt });
    if (opt.quality === "best") Sound.correct();
    else if (opt.quality === "ok") Sound.match();
    else Sound.wrong();
    render();
  }

  function nextCaseTurn() {
    const ac = ui.activeCase;
    if (!ac || ac.selectedOption === null) return;
    if (ac.turnIndex + 1 < ac.caseData.turns.length) {
      ac.turnIndex += 1;
      ac.selectedOption = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      ac.finished = true;
      const res = Engine.recordCaseResult(ui.state, ac.caseData.id, ac.totalPoints, ac.maxPoints);
      ac.earnedXp = res.earnedXp;
      Sound.complete();
      showAchievementToasts(res.newAchievements);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ========================================================================
     Minigames Actions
     ======================================================================== */
  function startWhoSaidIt() {
    withLoading(Loader.loadModesAndInteractive(), "Carregando desafio...").then(() => {
      const pool = (PQ.MINIGAMES && PQ.MINIGAMES.whoSaidIt) || [];
      if (!pool.length) return;
      const seenSet = new Set(ui.state.minigames.whoSaidItSeen || []);
      const unseen = Engine.shuffle(pool.filter((i) => !seenSet.has(i.id)));
      const seen = Engine.shuffle(pool.filter((i) => seenSet.has(i.id)));
      const items = Engine.shuffle([...unseen, ...seen].slice(0, 10)).map((item) => {
        const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.correctIndex }));
        const sh = Engine.shuffle(indexed);
        return Object.assign({}, item, {
          options: sh.map((o) => o.text),
          correctIndex: sh.findIndex((o) => o.isCorrect)
        });
      });

      ui.activeMinigame = {
        type: "whoSaidIt",
        title: "Qual abordagem disse isso?",
        items,
        index: 0,
        selected: null,
        score: 0,
        finished: false,
        earnedXp: 0
      };
      ui.view = "minigame-play";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function startTrueOrMyth(tagFilter) {
    const rawPool = (PQ.MINIGAMES && PQ.MINIGAMES.trueOrMyth) || [];
    const pool = tagFilter && tagFilter !== "all" ? rawPool.filter((i) => i.tag === tagFilter) : rawPool;
    if (!pool.length) return;
    const seenSet = new Set(ui.state.minigames.trueOrMythSeen || []);
    const unseen = Engine.shuffle(pool.filter((i) => !seenSet.has(i.id)));
    const seen = Engine.shuffle(pool.filter((i) => seenSet.has(i.id)));
    const items = Engine.shuffle([...unseen, ...seen].slice(0, Math.min(12, pool.length)));

    ui.activeMinigame = {
      type: "trueOrMyth",
      title: tagFilter && tagFilter !== "all" ? `Verdadeiro ou Mito — ${tagFilter}` : "Verdadeiro ou Mito?",
      items,
      index: 0,
      selected: null,
      score: 0,
      finished: false,
      earnedXp: 0
    };
    ui.view = "minigame-play";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startMatchSet(setId) {
    const sets = (PQ.MINIGAMES && PQ.MINIGAMES.matchSets) || [];
    const chosen = sets.find((s) => s.id === setId) || sets[0];
    if (!chosen) return;

    const leftItems = Engine.shuffle(chosen.pairs.map((p, idx) => ({ pairIdx: idx, text: p.left })));
    const rightItems = Engine.shuffle(chosen.pairs.map((p, idx) => ({ pairIdx: idx, text: p.right })));

    ui.activeMinigame = {
      type: "match",
      set: chosen,
      leftItems,
      rightItems,
      selectedLeft: null,
      matchedPairIndices: [],
      wrongFlash: null,
      attempts: 0,
      mistakes: 0,
      finished: false,
      earnedXp: 0
    };
    ui.view = "minigame-play";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleMinigameAnswer(val) {
    const mg = ui.activeMinigame;
    if (!mg || mg.selected !== null) return;
    const item = mg.items[mg.index];
    mg.selected = val;
    const ok = mg.type === "whoSaidIt" ? val === item.correctIndex : val === item.isTrue;
    if (ok) {
      mg.score += 1;
      Sound.correct();
    } else {
      Sound.wrong();
    }
    render();
  }

  function nextMinigameItem() {
    const mg = ui.activeMinigame;
    if (!mg || mg.selected === null) return;
    if (mg.index + 1 < mg.items.length) {
      mg.index += 1;
      mg.selected = null;
      render();
    } else {
      mg.finished = true;
      const res = Engine.recordMinigameResult(ui.state, mg.type, mg.score, mg.items.length, {
        seenIds: mg.items.map((i) => i.id)
      });
      mg.earnedXp = res.earnedXp;
      Sound.complete();
      showAchievementToasts(res.newAchievements);
      render();
    }
  }

  function handleMatchClick(side, pairIdx) {
    const mg = ui.activeMinigame;
    if (!mg || mg.type !== "match" || mg.finished) return;
    if (mg.matchedPairIndices.includes(pairIdx)) return;

    if (side === "left") {
      mg.selectedLeft = mg.selectedLeft === pairIdx ? null : pairIdx;
      mg.wrongFlash = null;
      render();
      return;
    }

    // Clicked right side
    if (mg.selectedLeft === null) return;
    mg.attempts += 1;
    if (mg.selectedLeft === pairIdx) {
      mg.matchedPairIndices.push(pairIdx);
      mg.selectedLeft = null;
      mg.wrongFlash = null;
      Sound.match();

      if (mg.matchedPairIndices.length === mg.set.pairs.length) {
        mg.finished = true;
        const res = Engine.recordMinigameResult(ui.state, "match", mg.set.pairs.length, mg.set.pairs.length, {
          setId: mg.set.id
        });
        mg.earnedXp = res.earnedXp;
        Sound.complete();
        showAchievementToasts(res.newAchievements);
      }
      render();
    } else {
      mg.mistakes += 1;
      mg.wrongFlash = { left: mg.selectedLeft, right: pairIdx };
      Sound.wrong();
      render();
      setTimeout(() => {
        if (ui.activeMinigame && ui.activeMinigame.type === "match") {
          ui.activeMinigame.wrongFlash = null;
          ui.activeMinigame.selectedLeft = null;
          render();
        }
      }, 550);
    }
  }

  /* ========================================================================
     Render: Topbar (Search Bar on Top!) & Bottom Dock Navigation
     ======================================================================== */
  function renderTopbar() {
    const pLvl = Engine.getPlayerLevel(ui.state.xp || 0);
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <button class="brand" data-nav="home" aria-label="Ir para o início">
            <span class="brand-mark">${ICONS.brain}</span>
            <span>
              <span class="brand-name">PsicoQuest</span>
              <span class="brand-sub">Estudos em Psicologia</span>
            </span>
          </button>

          <button class="topbar-search-btn" data-action="open-search" aria-label="Buscar níveis, teorias, biblioteca ou anotações">
            ${ICONS.search}
            <span>Pesquisar teorias, autores, transtornos, biblioteca...</span>
            <span class="topbar-search-kbd">Ctrl+K</span>
          </button>

          <div class="topbar-meta">
            <span class="stat-pill streak" title="Sequência de dias estudando">🔥 ${ui.state.streak || 0}d</span>
            <button class="stat-pill xp" style="border:none" data-nav="profile" title="Ver perfil e conquistas">
              Nv.${pLvl.level} • ${ui.state.xp || 0} XP
            </button>
            <button class="icon-btn" data-action="toggle-sound" title="${ui.state.soundEnabled !== false ? "Desativar sons" : "Ativar sons"}" aria-label="Alternar som">
              ${ui.state.soundEnabled !== false ? ICONS.volumeOn : ICONS.volumeOff}
            </button>
            <button class="icon-btn" data-action="toggle-theme" title="Alternar tema claro/escuro" aria-label="Alternar tema">
              ${ui.state.theme === "dark" ? ICONS.sun : ICONS.moon}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  function renderBottomNav() {
    const activeTab =
      ui.view === "library"
        ? "library"
        : ui.view === "profile" || ui.view === "avatar-picker"
        ? "profile"
        : ui.view === "trails"
        ? "trails"
        : ui.view === "notebook"
        ? "notebook"
        : ui.view === "modes" || ui.view === "exam-setup" || ui.view === "case-play" || ui.view === "minigame-play"
        ? "modes"
        : "home";

    return `
      <nav class="bottom-nav" aria-label="Navegação principal">
        <div class="bottom-nav-inner">
          <button class="bottom-nav-btn ${activeTab === "home" ? "active" : ""}" data-nav="home">
            ${ICONS.home}
            <span>Início</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "trails" ? "active" : ""}" data-nav="trails">
            ${ICONS.gamepad}
            <span>Trilhas</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "modes" ? "active" : ""}" data-nav="modes">
            ${ICONS.sparkle}
            <span>Simulados</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "notebook" ? "active" : ""}" data-nav="notebook">
            ${ICONS.edit}
            <span>Caderno</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "library" ? "active" : ""}" data-nav="library">
            ${ICONS.book}
            <span>Biblioteca</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "profile" ? "active" : ""}" data-nav="profile">
            ${ICONS.user}
            <span>Perfil</span>
          </button>
        </div>
      </nav>
    `;
  }

  /* ========================================================================
     Render: Dedicated Home / Landing Dashboard
     ======================================================================== */
  function renderHome() {
    const st = ui.state;
    const pLvl = Engine.getPlayerLevel(st.xp || 0);
    const adaptive = Engine.getAdaptiveProfile(st, null, 15);
    const daily = Engine.getDailyStatus(st);
    const srs = Engine.getSrsSummary(st);
    const totalQuestions = Engine.getTotalQuestionCount();
    const casesCount = (PQ.CLINICAL_CASES && PQ.CLINICAL_CASES.length) || 15;
    const casesDone = Object.keys(st.cases || {}).length;
    const achUnlocked = (st.achievements || []).length;
    const achTotal = Engine.ACHIEVEMENTS.length;

    return `
      <main class="container animate-in">
        <section class="home-welcome">
          <div class="welcome-user">
            <div class="avatar-circle">${escapeHtml(st.profile.avatar)}</div>
            <div>
              <span class="badge badge-adaptive" style="margin-bottom:6px">${adaptive.label}</span>
              <h1>Olá, ${escapeHtml(st.profile.name)}!</h1>
              <p>
                Explore <strong>${(PQ.APPROACHES || []).length} áreas da Psicologia</strong> com ${totalQuestions} perguntas adaptadas ao seu nível,
                vertentes teóricas, casos clínicos simulados e biblioteca descomplicada.
              </p>
            </div>
          </div>

          <div class="level-xp-panel">
            <div class="level-xp-top">
              <span class="level-pill">Nível ${pLvl.level} • ${pLvl.rank.badge} ${pLvl.rank.title}</span>
              <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700">${pLvl.progressPct}%</span>
            </div>
            <div class="mini-progress" style="height:8px">
              <div class="mini-progress-fill" style="width:${pLvl.progressPct}%;--accent:var(--primary)"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap">
              <span style="font-size:0.78rem;color:var(--text-secondary)">
                Faltam <strong>${pLvl.xpToNext} XP</strong> para o Nível ${pLvl.level + 1}
              </span>
              <button class="btn btn-ghost" style="padding:4px 10px;font-size:0.8rem" data-nav="profile">
                Ver Conquistas (${achUnlocked}/${achTotal}) →
              </button>
            </div>
          </div>
        </section>

        <section class="home-split-banners">
          <div class="daily-hero">
            <div>
              <span class="daily-eyebrow">${ICONS.sparkle} Nível Diário • ${escapeHtml(formatTodayPt())}</span>
              <h1>Desafio do Dia: Mix Completo</h1>
              <p>15 perguntas objetivas misturando abordagens clínicas e áreas transversais no seu nível atual.</p>
              <div class="daily-pills">
                <span class="daily-chip">${(PQ.APPROACHES || []).length} áreas misturadas</span>
                <span class="daily-chip">Explicação curta em cada questão</span>
              </div>
            </div>
            <div class="daily-action-box">
              <button class="btn btn-daily" data-action="start-daily">
                ${daily.completed ? ICONS.refresh : ICONS.play}
                ${daily.completed ? "Novo Mix Diário" : "Jogar Desafio de Hoje"}
              </button>
              <span class="daily-status-note">
                ${
                  daily.completed
                    ? `✓ Concluído hoje • Melhor: ${daily.bestScore}/${daily.bestTotal}`
                    : "Bônus de +40 XP ao concluir hoje"
                }
              </span>
            </div>
          </div>

          <div class="srs-banner">
            <div>
              <span class="badge badge-medio" style="margin-bottom:8px">📓 Erros (SRS) • Favoritas • Notas</span>
              <h2>Caderno de Estudos</h2>
              <p>Revise erros com repetição espaçada, reveja suas perguntas favoritadas e organize suas anotações pessoais.</p>
            </div>

            <div class="srs-stats-row">
              <div class="srs-stat-box">
                <strong style="color:var(--warning)">${srs.dueCount}</strong>
                <span>Erros p/ hoje</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:#eab308">${(st.favorites || []).length}</strong>
                <span>Favoritadas</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:var(--primary)">${(st.notes || []).length}</strong>
                <span>Anotações</span>
              </div>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-primary" style="flex:1;background:var(--warning)" data-nav="notebook">
                ${ICONS.edit} Abrir Caderno
              </button>
              <button class="btn btn-secondary" data-nav="exam-setup">
                ${ICONS.fileText} Criar Simulado
              </button>
            </div>
          </div>
        </section>

        <h2 class="section-heading" style="margin-top:6px">Escolha Como Estudar Hoje</h2>
        <p class="section-sub">Alterne entre trilhas organizadas, simulações clínicas, jogos rápidos e leitura acessível.</p>

        <section class="modes-grid">
          <button class="mode-card" style="--accent:#3B63D4" data-nav="trails">
            <div class="mode-icon">🗺️</div>
            <h3>Trilhas por Área (${(PQ.APPROACHES || []).length} áreas)</h3>
            <p>Abordagens com suas vertentes teóricas (TREC, Esquemas, ACT/DBT, Lacan, Estrutural, Narrativa...) + Escolar, Neuro, Desenvolvimento, Psicopatologia e Avaliação.</p>
            <div class="mode-card-foot">
              <span>${(PQ.APPROACHES || []).reduce((acc, a) => acc + a.levels.length, 0)} níveis • ${totalQuestions} perguntas</span>
              <span>Explorar →</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#4338CA" data-nav="exam-setup">
            <div class="mode-icon">📝</div>
            <h3>Simulado / Prova Personalizada</h3>
            <p>Monte provas estilo Enade, faculdade ou concurso: escolha áreas, 15/30/50 questões, cronômetro e relatório por área.</p>
            <div class="mode-card-foot">
              <span>${st.examsCompleted || 0} simulado(s) feito(s)</span>
              <span>Configurar →</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#8E3B63" data-nav="modes">
            <div class="mode-icon">🩺</div>
            <h3>Simulador de Casos Clínicos</h3>
            <p>Atenda pacientes fictícios em sessões de 5 turnos em TCC, Psicanálise, Neuro, Jung, Escolar, Avaliação e mais.</p>
            <div class="mode-card-foot">
              <span>${casesDone}/${casesCount} casos concluídos</span>
              <span>Simular →</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#EA580C" data-start-lightning="all">
            <div class="mode-icon">⚡</div>
            <h3>Modo Relâmpago (60s)</h3>
            <p>Quantas perguntas você consegue acertar em 1 minuto? Escolha jogar todas as 19 áreas ou focar na abordagem que preferir!</p>
            <div class="mode-card-foot">
              <span>Recorde: ${(st.lightning && st.lightning.bestScore) || 0} acertos</span>
              <span>Jogar 60s →</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#7C3AED" data-start-flashcards="all">
            <div class="mode-icon">🗂️</div>
            <h3>Flashcards (Memorização SRS)</h3>
            <p>Cartões interativos com centenas de termos técnicos das 19 áreas e repetição espaçada para fixar conceitos de prova.</p>
            <div class="mode-card-foot">
              <span>${st.flashcardsReviewedTotal || 0} revisão(ões) feita(s)</span>
              <span>Estudar cartões →</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#D96B27" data-nav="library">
            <div class="mode-icon">📖</div>
            <h3>Biblioteca (Reduzido &amp; Completo)</h3>
            <p>Alterne entre resumos rápidos e estudos universitários aprofundados, com diagramas SVG, sumário clicável e progresso de leitura.</p>
            <div class="mode-card-foot">
              <span>${(PQ.APPROACHES || []).length} áreas • ${(st.studiedTopics || []).length} estudado(s)</span>
              <span>Estudar →</span>
            </div>
          </button>
        </section>

        <section class="difficulty-bar">
          <div class="difficulty-info">
            <strong>🎯 Dificuldade das Perguntas: ${adaptive.label}</strong>
            <span>
              No modo <strong>Adaptativo</strong>, o jogo ajusta a mistura de perguntas Fáceis, Médias e Difíceis conforme o seu Nível (${pLvl.level}) e seu desempenho em cada área.
            </span>
          </div>
          <div class="category-toggle" role="group" aria-label="Modo de dificuldade">
            <button class="cat-btn ${st.difficultyMode === "adaptativo" ? "active" : ""}" data-set-diff="adaptativo">Adaptativo</button>
            <button class="cat-btn ${st.difficultyMode === "facil" ? "active" : ""}" data-set-diff="facil">Fácil</button>
            <button class="cat-btn ${st.difficultyMode === "medio" ? "active" : ""}" data-set-diff="medio">Médio</button>
            <button class="cat-btn ${st.difficultyMode === "dificil" ? "active" : ""}" data-set-diff="dificil">Difícil</button>
          </div>
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Trails View — Clean Icon-Driven Area Picker -> Area Detail
     ======================================================================== */
  function renderTrails() {
    const st = ui.state;
    const approaches = PQ.APPROACHES || [];
    const adaptive = Engine.getAdaptiveProfile(st, null, 15);

    // State 2: An area is selected -> show its levels cleanly divided into Theories, Stages (if Dev) & Specific Issues
    if (ui.activeTrailApproachId) {
      const approach = approaches.find((a) => a.id === ui.activeTrailApproachId);
      if (approach) {
        const isDev = approach.id === "desenvolvimento";
        const theoryLevels = approach.levels.filter((l) => l.category === "teoria" && l.subGroup !== "fases");
        const stageLevels = approach.levels.filter((l) => l.subGroup === "fases");
        const problemLevels = approach.levels.filter((l) => l.category === "problema");
        const showTheories =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "teoria") && theoryLevels.length > 0;
        const showStages =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "fases") && stageLevels.length > 0;
        const showProblems =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "problema") && problemLevels.length > 0;

        const renderLevelCards = (list) =>
          list
            .map((lvl) => {
              const stats = Engine.getLevelStats(lvl.id, st);
              const seenPct = stats.totalPool ? Math.round((stats.seenCount / stats.totalPool) * 100) : 0;
              const isStage = lvl.subGroup === "fases";
              const isTheory = lvl.category === "teoria";
              const badgeLabel = isStage ? "Fase do Ciclo Vital" : isTheory ? (isDev ? "Teoria / Autor" : "Teoria / Vertente") : "Questão Específica";
              return `
                <article class="level-card" style="--accent:${approach.color}">
                  <div class="level-card-top">
                    <span class="badge ${isTheory ? "badge-teoria" : "badge-problema"}">
                      ${badgeLabel}
                    </span>
                    ${renderStars(stats.stars)}
                  </div>

                  <div>
                    <h3>${escapeHtml(lvl.title)}</h3>
                    <p>${escapeHtml(lvl.subtitle)}</p>
                  </div>

                  <div>
                    <div class="level-meta-row">
                      <span>${stats.plays > 0 ? `Melhor: ${stats.bestScore}/${stats.bestTotal}` : `${lvl.questionsPerRun} questões aleatórias`}</span>
                      <span>${stats.stars === 3 ? "✓ Dominado" : stats.plays > 0 ? `${stats.plays} ${stats.plays === 1 ? "tentativa" : "tentativas"}` : "Novo"}</span>
                    </div>
                  </div>

                  <div class="level-card-footer">
                    <button class="level-play-btn" data-start-level="${lvl.id}">
                      ${stats.plays > 0 ? ICONS.refresh : ICONS.play}
                      ${stats.plays > 0 ? "Repetir (perguntas novas)" : "Iniciar Nível"}
                    </button>
                  </div>
                </article>
              `;
            })
            .join("");

        return `
          <main class="container animate-in">
            <div class="back-bar">
              <button class="btn btn-secondary" data-action="trails-back">
                ${ICONS.arrowLeft} Todas as Áreas
              </button>

              <div class="category-toggle">
                <button class="cat-btn ${ui.selectedCategoryFilter === "all" ? "active" : ""}" data-filter-cat="all">Todos (${approach.levels.length})</button>
                <button class="cat-btn ${ui.selectedCategoryFilter === "teoria" ? "active" : ""}" data-filter-cat="teoria">${isDev ? "Autores" : "Teorias"} (${theoryLevels.length})</button>
                ${
                  stageLevels.length > 0
                    ? `<button class="cat-btn ${ui.selectedCategoryFilter === "fases" ? "active" : ""}" data-filter-cat="fases">Fases — Papalia (${stageLevels.length})</button>`
                    : ""
                }
                <button class="cat-btn ${ui.selectedCategoryFilter === "problema" ? "active" : ""}" data-filter-cat="problema">Questões (${problemLevels.length})</button>
              </div>
            </div>

            <section class="selected-area-hero" style="--accent:${approach.color}">
              <div class="approach-title-wrap">
                <div class="approach-icon-badge" style="background:${approach.color}">
                  ${ICONS[approach.icon] || ICONS.brain}
                </div>
                <div>
                  <h1 style="font-family:var(--font-serif);margin:0;font-size:1.55rem">${escapeHtml(approach.fullName)}</h1>
                  <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.9rem">${escapeHtml(approach.shortDesc)}</p>
                  <div class="approach-founders">Referências: ${escapeHtml(approach.founders)}</div>
                </div>
              </div>
              <button class="btn btn-secondary" data-open-library="${approach.id}">
                ${ICONS.book} Estudar na Biblioteca
              </button>
            </section>

            <section class="difficulty-bar">
              <div class="difficulty-info">
                <strong>🎯 Calibração: ${adaptive.label}</strong>
                <span>15 questões aleatórias por rodada (Objetivas + até 4 V/F + até 4 Ligar a Coluna).</span>
              </div>
              <div class="category-toggle">
                <button class="cat-btn ${st.difficultyMode === "adaptativo" ? "active" : ""}" data-set-diff="adaptativo">Adaptativo</button>
                <button class="cat-btn ${st.difficultyMode === "facil" ? "active" : ""}" data-set-diff="facil">Fácil</button>
                <button class="cat-btn ${st.difficultyMode === "medio" ? "active" : ""}" data-set-diff="medio">Médio</button>
                <button class="cat-btn ${st.difficultyMode === "dificil" ? "active" : ""}" data-set-diff="dificil">Difícil</button>
              </div>
            </section>

            ${
              showTheories
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.bookOpen} ${isDev ? "Teorias por Autor" : "Teorias &amp; Vertentes"}</span>
                  <span class="sub-count">${theoryLevels.length} ${theoryLevels.length === 1 ? "nível" : "níveis"}</span>
                </div>
                <div class="levels-grid">${renderLevelCards(theoryLevels)}</div>
              </div>
            `
                : ""
            }

            ${
              showStages
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.sprout} Fases do Desenvolvimento Humano (Papalia &amp; Martorell)</span>
                  <span class="sub-count">${stageLevels.length} fases do ciclo vital</span>
                </div>
                <div class="levels-grid">${renderLevelCards(stageLevels)}</div>
              </div>
            `
                : ""
            }

            ${
              showProblems
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.target} Questões &amp; Contextos Específicos</span>
                  <span class="sub-count">${problemLevels.length} ${problemLevels.length === 1 ? "teste individual" : "testes individuais"}</span>
                </div>
                <div class="levels-grid">${renderLevelCards(problemLevels)}</div>
              </div>
            `
                : ""
            }
          </main>
        `;
      }
    }

    // State 1: Clean Icon-First Area Selection Grid organized into 4 macro-groups
    const renderAreaCards = (list) =>
      list
        .map((a) => {
          const theoriesCount = a.levels.filter((l) => l.category === "teoria" && l.subGroup !== "fases").length;
          const stagesCount = a.levels.filter((l) => l.subGroup === "fases").length;
          const issuesCount = a.levels.filter((l) => l.category === "problema").length;
          let stars = 0;
          let completedLvls = 0;
          const maxStars = a.levels.length * 3;
          for (const lvl of a.levels) {
            const ls = Engine.getLevelStats(lvl.id, st);
            stars += ls.stars;
            if (ls.plays > 0) completedLvls += 1;
          }
          const starPct = maxStars ? Math.round((stars / maxStars) * 100) : 0;

          return `
            <button class="area-card" style="--accent:${a.color}" data-select-trail-area="${a.id}">
              <div class="area-card-head">
                <div class="area-icon-lg">${ICONS[a.icon] || ICONS.brain}</div>
                <span class="badge badge-neutral">★ ${stars}/${maxStars}</span>
              </div>

              <div>
                <h3>${escapeHtml(a.name)}</h3>
                <p style="margin-top:4px">${escapeHtml(a.shortDesc)}</p>
              </div>

              <div class="area-pills">
                <span class="area-pill">${ICONS.bookOpen} ${theoriesCount} ${theoriesCount === 1 ? "Teoria" : "Teorias"}</span>
                ${stagesCount > 0 ? `<span class="area-pill">${ICONS.sprout} ${stagesCount} Fases</span>` : ""}
                <span class="area-pill">${ICONS.target} ${issuesCount} ${issuesCount === 1 ? "Questão" : "Questões"}</span>
              </div>

              <div>
                <div class="mini-progress" style="margin-bottom:8px">
                  <div class="mini-progress-fill" style="width:${starPct}%;--accent:${a.color}"></div>
                </div>
                <div class="area-card-foot">
                  <span>${completedLvls}/${a.levels.length} níveis jogados</span>
                  <span class="open-cue">Abrir níveis ${ICONS.arrowRight}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("");

    return `
      <main class="container animate-in">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;margin-bottom:18px">
          <div>
            <h1 class="section-heading" style="margin:0 0 4px">Escolha uma Área para Praticar</h1>
            <p class="section-sub" style="margin:0">
              ${approaches.length} áreas organizadas em 4 eixos: selecione uma área para abrir seus níveis de <strong>Teorias</strong> e <strong>Questões Específicas</strong>.
            </p>
          </div>
          <div class="category-toggle" style="flex-wrap:wrap">
            <button class="cat-btn ${ui.selectedGroupFilter === "all" ? "active" : ""}" data-filter-group="all">Todas (${approaches.length})</button>
            ${AREA_GROUPS.map((g) => {
              const cnt = approaches.filter((a) => a.group === g.id).length;
              return `<button class="cat-btn ${ui.selectedGroupFilter === g.id ? "active" : ""}" data-filter-group="${g.id}">${escapeHtml(g.shortLabel)} (${cnt})</button>`;
            }).join("")}
          </div>
        </div>

        <section class="difficulty-bar">
          <div class="difficulty-info">
            <strong>🎯 Calibração de Dificuldade: ${adaptive.label}</strong>
            <span>Escolha deixar no modo Adaptativo ou focar em perguntas Fáceis, Médias ou Difíceis.</span>
          </div>
          <div class="category-toggle">
            <button class="cat-btn ${st.difficultyMode === "adaptativo" ? "active" : ""}" data-set-diff="adaptativo">Adaptativo</button>
            <button class="cat-btn ${st.difficultyMode === "facil" ? "active" : ""}" data-set-diff="facil">Fácil</button>
            <button class="cat-btn ${st.difficultyMode === "medio" ? "active" : ""}" data-set-diff="medio">Médio</button>
            <button class="cat-btn ${st.difficultyMode === "dificil" ? "active" : ""}" data-set-diff="dificil">Difícil</button>
          </div>
        </section>

        ${AREA_GROUPS.filter((g) => ui.selectedGroupFilter === "all" || ui.selectedGroupFilter === g.id)
          .map((g) => {
            const groupAreas = approaches.filter((a) => a.group === g.id);
            if (!groupAreas.length) return "";
            return `
              <div class="area-group-title">${ICONS[g.icon] || ICONS.layers} ${escapeHtml(g.title)} (${groupAreas.length})</div>
              <section class="area-grid">${renderAreaCards(groupAreas)}</section>
            `;
          })
          .join("")}
      </main>
    `;
  }

  /* ========================================================================
     Render: Extra Modes Hub (Simulado, Relâmpago 60s, Flashcards SRS, Casos & Qual Abordagem)
     ======================================================================== */
  function renderModesHub() {
    const st = ui.state;
    const approaches = PQ.APPROACHES || [];
    const allCases = PQ.CLINICAL_CASES || [];
    const caseAreas = Array.from(new Set(allCases.map((c) => c.approachName)));
    const visibleCases =
      ui.caseAreaFilter === "all" ? allCases : allCases.filter((c) => c.approachName === ui.caseAreaFilter);
    const lgBest = (st.lightning && st.lightning.bestByArea && st.lightning.bestByArea[ui.lightningAreaId]) || 0;
    const fcStats = Engine.getFlashcardStats(st, ui.flashcardAreaId);

    return `
      <main class="container animate-in">
        <h1 class="section-heading" style="margin-top:0">Simulados, Relâmpago, Flashcards &amp; Casos Clínicos</h1>
        <p class="section-sub">Quatro formatos complementares às Trilhas para testar velocidade, memorização ativa e raciocínio clínico.</p>

        <!-- 1. Custom Exam Banner -->
        <section class="srs-banner" style="border-left-color:#4338CA;margin-bottom:22px">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
            <div style="max-width:620px">
              <span class="badge badge-teoria" style="margin-bottom:8px">📝 Estilo Enade, Faculdade &amp; Concursos</span>
              <h2>Modo Simulado / Prova Personalizada</h2>
              <p>
                Escolha exatamente quais das <strong>${approaches.length} áreas</strong> quer misturar,
                defina <strong>15, 30 ou 50 questões</strong>, adicione cronômetro opcional e receba um relatório detalhado por área.
              </p>
            </div>
            <button class="btn btn-primary" style="background:#4338CA" data-nav="exam-setup">
              ${ICONS.fileText} Configurar Simulado →
            </button>
          </div>
        </section>

        <!-- 2. Modo Relâmpago (60s) & Flashcards SRS side by side -->
        <div class="two-col-grid" style="margin-bottom:28px">
          <section class="lightning-setup-card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:8px">⚡ Contra o Relógio • 60 segundos</span>
              <h2 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">Modo Relâmpago (1 Minuto)</h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.89rem">
                Responda o máximo de perguntas objetivas e V/F que conseguir em <strong>60 segundos</strong>! Escolha testar todas as áreas ou treinar agilidade em uma abordagem específica.
              </p>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px">
              <select id="lightning-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem">
                <option value="all" ${ui.lightningAreaId === "all" ? "selected" : ""}>Todas as ${approaches.length} Áreas (Mix Geral)</option>
                ${approaches
                  .map((a) => `<option value="${a.id}" ${ui.lightningAreaId === a.id ? "selected" : ""}>Focar em: ${escapeHtml(a.name)}</option>`)
                  .join("")}
              </select>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span style="font-size:0.82rem;font-weight:700;color:var(--text-muted)">
                  🏆 Recorde neste filtro: <strong>${lgBest}</strong> | Geral: <strong>${(st.lightning && st.lightning.bestScore) || 0}</strong>
                </span>
                <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${ui.lightningAreaId}">
                  ${ICONS.zap} Iniciar 60s!
                </button>
              </div>
            </div>
          </section>

          <section class="flashcard-setup-card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:8px">🗂️ Memorização Ativa • Repetição Espaçada</span>
              <h2 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">Flashcards de Termos Técnicos</h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.89rem">
                Vire os cartões de termos e conceitos da Biblioteca e avalie sua lembrança (<em>Esqueci / Difícil / Dominei</em>) no sistema SRS.
              </p>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px">
              <select id="flashcard-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem">
                <option value="all" ${ui.flashcardAreaId === "all" ? "selected" : ""}>Todas as ${approaches.length} Áreas (${fcStats.total} cartões)</option>
                ${approaches
                  .map((a) => `<option value="${a.id}" ${ui.flashcardAreaId === a.id ? "selected" : ""}>Focar em: ${escapeHtml(a.name)}</option>`)
                  .join("")}
              </select>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted)">
                  🔁 Pendentes: <strong>${fcStats.dueCount}</strong> • ✨ Novos: <strong>${fcStats.newCount}</strong> • ✅ Dominados: <strong>${fcStats.masteredCount}</strong>
                </span>
                <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${ui.flashcardAreaId}">
                  ${ICONS.play} Estudar Flashcards
                </button>
              </div>
            </div>
          </section>
        </div>

        <!-- 3. Clinical Cases Section -->
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:14px">
          <div>
            <h2 class="section-heading" style="margin:0 0 4px">🩺 Simulador de Casos Clínicos (${allCases.length} casos)</h2>
            <p class="section-sub" style="margin:0">Conduza sessões de 5 turnos escolhendo intervenções coerentes com cada abordagem e área aplicada.</p>
          </div>
        </div>

        <div class="chip-group" style="margin-bottom:16px">
          <button class="filter-chip ${ui.caseAreaFilter === "all" ? "active" : ""}" data-case-filter="all">Todos (${allCases.length})</button>
          ${caseAreas
            .map(
              (name) => `
            <button class="filter-chip ${ui.caseAreaFilter === name ? "active" : ""}" data-case-filter="${escapeHtml(name)}">
              ${escapeHtml(name)}
            </button>
          `
            )
            .join("")}
        </div>

        <section class="cases-grid">
          ${visibleCases
            .map((c) => {
              const app = Engine.getApproachById(c.approachId);
              const color = app ? app.color : "#3B63D4";
              const prog = st.cases[c.id];
              return `
                <article class="case-card" style="--accent:${color}">
                  <div class="case-head">
                    <div class="case-emoji">${c.patientEmoji}</div>
                    <div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                        <span class="badge" style="background:${color}1f;color:${color}">${escapeHtml(c.approachName)}</span>
                        ${renderDiffBadge(c.difficulty)}
                      </div>
                      <h3 style="margin:0;font-size:1.02rem">${escapeHtml(c.title)}</h3>
                      <span style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(c.patientName)} • 5 turnos</span>
                    </div>
                  </div>
                  <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);flex-grow:1">${escapeHtml(c.summary)}</p>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px">
                    <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted)">
                      ${prog ? `✓ Melhor: ${prog.bestPoints}/${prog.maxPoints} pts` : "Ainda não atendido"}
                    </span>
                    <button class="btn btn-primary" style="background:${color};padding:8px 14px;font-size:0.84rem" data-start-case="${c.id}">
                      ${ICONS.play} ${prog ? "Refazer Sessão" : "Iniciar Sessão"}
                    </button>
                  </div>
                </article>
              `;
            })
            .join("")}
        </section>

        <!-- 4. Exclusive Comparative Minigame -->
        <h2 class="section-heading">💬 Desafio Comparativo Exclusivo</h2>
        <p class="section-sub">Como V/F e Ligar a Coluna agora vivem dentro de todas as trilhas, aqui fica o desafio especial de reconhecimento de falas clínicas.</p>

        <section class="modes-grid" style="grid-template-columns:minmax(280px, 520px)">
          <div class="mode-card" style="--accent:#6D4CBB">
            <div class="mode-icon">💬</div>
            <h3>Qual abordagem disse isso?</h3>
            <p>42 falas típicas de sessão e conceitos marcantes (incluindo TREC, Esquemas, ACT, DBT, Lacan, Winnicott, Satir e Narrativa). Identifique qual escola falou!</p>
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600">
              ${st.minigames.whoSaidItPlays > 0 ? `Melhor marca: ${st.minigames.whoSaidItBest}/10` : "Rodadas de 10 falas"}
            </div>
            <button class="btn btn-primary" style="background:#6D4CBB;margin-top:6px" data-action="start-whosaid">
              ${ICONS.play} Jogar agora
            </button>
          </div>
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Modo Relâmpago (60 segundos) Play & Results Screen
     ======================================================================== */
  function renderLightningPlay() {
    const lg = ui.activeLightning;
    if (!lg) return renderModesHub();

    if (lg.done) {
      const acc = lg.answered ? Math.round((lg.score / lg.answered) * 100) : 0;
      const res = lg.resultSummary || { earnedXp: 0, isNewRecord: false };
      return `
        <main class="container animate-in">
          <div class="results-card" style="max-width:680px;margin:0 auto">
            <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:10px">⚡ Modo Relâmpago — Tempo Esgotado!</span>
            <h1 style="font-family:var(--font-serif);margin:0 0 6px">${lg.score} acerto${lg.score === 1 ? "" : "s"} em 60 segundos!</h1>
            <p style="color:var(--text-secondary);margin:0 0 18px">
              Área: <strong>${escapeHtml(lg.areaName)}</strong> ${res.isNewRecord ? " • 🏆 <strong>Novo Recorde!</strong>" : ""}
            </p>
            <div class="profile-metrics" style="margin-bottom:22px">
              <div class="metric-box"><strong>${lg.score}</strong><span>Acertos</span></div>
              <div class="metric-box"><strong>${lg.answered}</strong><span>Respondidas</span></div>
              <div class="metric-box"><strong>${acc}%</strong><span>Precisão</span></div>
              <div class="metric-box"><strong>×${lg.bestCombo}</strong><span>Maior Combo</span></div>
              <div class="metric-box"><strong style="color:var(--primary)">+${res.earnedXp}</strong><span>XP Ganho</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${lg.areaId}">
                ${ICONS.refresh} Tentar bater o recorde!
              </button>
              <button class="btn btn-secondary" data-nav="modes">
                ${ICONS.arrowLeft} Voltar aos Modos
              </button>
            </div>
          </div>
        </main>
      `;
    }

    const q = lg.pool[lg.index % lg.pool.length];
    return `
      <main class="container animate-in" style="max-width:780px">
        <div class="back-bar">
          <button class="btn btn-secondary" data-action="exit-lightning">${ICONS.arrowLeft} Encerrar</button>
          <span class="badge" style="background:${lg.color}1f;color:${lg.color}">⚡ ${escapeHtml(lg.areaName)}</span>
        </div>

        <div class="lightning-hud">
          <div id="lightning-timer-display" class="lightning-timer ${lg.remainingSeconds <= 10 ? "urgent" : ""}">
            ⏱️ ${lg.remainingSeconds}s
          </div>
          <div class="lightning-stats">
            <span style="color:var(--success)">✓ ${lg.score} acertos</span>
            <span style="color:var(--text-muted)">| ${lg.answered} resp.</span>
            ${lg.combo >= 2 ? `<span class="lightning-combo">🔥 ×${lg.combo}</span>` : ""}
          </div>
        </div>

        ${
          lg.lastFlash
            ? `<div class="lightning-flash ${lg.lastFlash.ok ? "ok" : "err"}">${lg.lastFlash.ok ? "✓" : "✕"} ${escapeHtml(lg.lastFlash.text)}</div>`
            : ""
        }

        <section class="question-card" style="--accent:${q.approachColor || lg.color}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
            <span class="badge" style="background:${q.approachColor || lg.color}1f;color:${q.approachColor || lg.color}">
              ${escapeHtml(q.approachName || lg.areaName)} • ${q.type === "tf" ? "Verdadeiro ou Falso" : "Objetiva"}
            </span>
            ${renderDiffBadge(q.difficulty)}
          </div>
          <h2 class="question-text" style="margin-bottom:16px">${escapeHtml(q.question)}</h2>

          ${
            q.type === "tf"
              ? `
            <div class="tf-grid">
              <button class="tf-btn" data-lightning-tf="true">✓ Verdadeiro</button>
              <button class="tf-btn" data-lightning-tf="false">✕ Falso</button>
            </div>
          `
              : `
            <div class="options-list">
              ${q.options
                .map(
                  (opt, idx) => `
                <button class="option-btn" data-lightning-opt="${idx}">
                  <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                  <span class="option-text">${escapeHtml(opt)}</span>
                </button>
              `
                )
                .join("")}
            </div>
          `
          }
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Flashcards SRS Play & Summary Screen
     ======================================================================== */
  function renderFlashcardsPlay() {
    const fc = ui.activeFlashcards;
    if (!fc) return renderModesHub();

    if (fc.done) {
      const totalReviewed = fc.stats.again + fc.stats.hard + fc.stats.easy;
      return `
        <main class="container animate-in">
          <div class="results-card" style="max-width:660px;margin:0 auto">
            <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:10px">🗂️ Sessão de Flashcards Concluída!</span>
            <h1 style="font-family:var(--font-serif);margin:0 0 8px">Ótima revisão ativa!</h1>
            <p style="color:var(--text-secondary);margin:0 0 18px">Filtro: <strong>${escapeHtml(fc.areaName)}</strong></p>
            <div class="profile-metrics" style="margin-bottom:22px">
              <div class="metric-box"><strong>${totalReviewed}</strong><span>Revisões</span></div>
              <div class="metric-box"><strong style="color:var(--success)">${fc.stats.easy}</strong><span>Dominei</span></div>
              <div class="metric-box"><strong style="color:var(--warning)">${fc.stats.hard}</strong><span>Difícil</span></div>
              <div class="metric-box"><strong style="color:var(--primary)">+${fc.stats.xp}</strong><span>XP Ganho</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${fc.areaId}">
                ${ICONS.refresh} Nova rodada de 15 cartões
              </button>
              <button class="btn btn-secondary" data-nav="modes">
                ${ICONS.arrowLeft} Voltar aos Modos
              </button>
            </div>
          </div>
        </main>
      `;
    }

    const card = fc.cards[fc.index];
    const progressPct = Math.round(((fc.index + 1) / fc.cards.length) * 100);

    return `
      <main class="container animate-in flashcard-stage">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="modes">${ICONS.arrowLeft} Sair dos Flashcards</button>
          <span class="badge badge-neutral">Cartão ${fc.index + 1} de ${fc.cards.length}</span>
        </div>

        <div class="mini-progress" style="margin-bottom:18px;height:7px">
          <div class="mini-progress-fill" style="width:${progressPct}%;--accent:${card.color}"></div>
        </div>

        <div class="flashcard-card ${fc.flipped ? "flipped" : ""}" style="--accent:${card.color}" data-fc-flip="1" role="button" tabindex="0">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge" style="background:${card.color}1f;color:${card.color}">${escapeHtml(card.areaName)}</span>
            <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600">${escapeHtml(card.levelTitle)}</span>
          </div>

          <div>
            <div style="font-size:0.76rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);font-weight:800">
              ${fc.flipped ? "📖 Definição & Conceito" : "❓ Termo Técnico — Tente lembrar!"}
            </div>
            <h2 class="flashcard-term">${escapeHtml(card.term)}</h2>
            ${
              fc.flipped
                ? `<div class="flashcard-def animate-in">${escapeHtml(card.def)}</div>`
                : `<p style="color:var(--text-muted);font-size:0.9rem;margin:18px 0 0">Clique no cartão (ou pressione <strong>Espaço</strong>) para revelar a resposta</p>`
            }
          </div>

          <div style="font-size:0.78rem;color:var(--text-muted)">
            ${fc.flipped ? "Avalie abaixo o quanto você lembrou deste conceito:" : "💡 Pense na explicação antes de virar o cartão"}
          </div>
        </div>

        ${
          fc.flipped
            ? `
          <div class="flashcard-actions animate-in">
            <button class="fc-rate-btn again" data-fc-rate="again">
              😓 Esqueci
              <span>Rever nesta sessão</span>
            </button>
            <button class="fc-rate-btn hard" data-fc-rate="hard">
              🤔 Difícil
              <span>Revisar amanhã (+1d)</span>
            </button>
            <button class="fc-rate-btn easy" data-fc-rate="easy">
              ✅ Dominei
              <span>Espaçar revisão (+5d)</span>
            </button>
          </div>
          ${
            card.areaId && card.areaId !== "geral"
              ? `
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-ghost" data-fc-open-lib="${card.areaId}" data-fc-lib-topic="${card.levelId || ""}" data-fc-lib-mode="${card.readMode || "all"}">
                ${ICONS.bookOpen} Ler aprofundamento deste tema na Biblioteca →
              </button>
            </div>
          `
              : ""
          }
        `
            : `
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-primary" style="background:${card.color}" data-fc-flip="1">
              Virar Cartão (Espaço)
            </button>
          </div>
        `
        }
      </main>
    `;
  }

  /* ========================================================================
     Render: Study Notebook (Errors SRS | Favorites | Personal Notes)
     ======================================================================== */
  function renderNotebook() {
    const st = ui.state;
    const srs = Engine.getSrsSummary(st);
    const favCount = (st.favorites || []).length;
    const notesCount = (st.notes || []).length;
    const approaches = PQ.APPROACHES || [];

    let bodyHtml = "";

    if (ui.notebookTab === "srs") {
      bodyHtml = `
        <section class="srs-banner" style="margin-bottom:20px">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
            <div style="max-width:600px">
              <span class="badge badge-medio" style="margin-bottom:8px">🔁 Revisão Espaçada (1d → 3d → 7d → Dominada)</span>
              <h2>Fila de Revisão de Erros</h2>
              <p>Toda pergunta que você errar entra automaticamente aqui e volta no intervalo ideal para fortalecer a memória de longo prazo.</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${
                srs.dueCount > 0
                  ? `<button class="btn btn-primary" style="background:var(--warning)" data-action="start-srs-due">
                      ${ICONS.play} Revisar ${srs.dueCount} pendente(s) hoje
                    </button>`
                  : ""
              }
              ${
                srs.dueCount + srs.scheduledCount > 0
                  ? `<button class="btn btn-secondary" data-action="start-srs-all">
                      Praticar todos os erros ativos (${srs.dueCount + srs.scheduledCount})
                    </button>`
                  : `<span class="badge badge-facil" style="padding:10px 14px">Nenhum erro pendente — parabéns!</span>`
              }
            </div>
          </div>

          <div class="srs-stats-row">
            <div class="srs-stat-box">
              <strong style="color:var(--warning)">${srs.dueCount}</strong>
              <span>Prontas para hoje</span>
            </div>
            <div class="srs-stat-box">
              <strong>${srs.scheduledCount}</strong>
              <span>Agendadas (próximos dias)</span>
            </div>
            <div class="srs-stat-box">
              <strong style="color:var(--success)">${srs.masteredCount}</strong>
              <span>Dominadas</span>
            </div>
          </div>
        </section>
      `;
    } else if (ui.notebookTab === "favorites") {
      const favItems = Engine.getFavoriteQuestions(st, ui.favAreaFilter);
      bodyHtml = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px">
          <div class="chip-group">
            <button class="filter-chip ${ui.favAreaFilter === "all" ? "active" : ""}" data-fav-filter="all">Todas (${favCount})</button>
            ${approaches
              .filter((a) => Engine.getFavoriteQuestions(st, a.id).length > 0)
              .map(
                (a) => `
              <button class="filter-chip ${ui.favAreaFilter === a.id ? "active" : ""}" data-fav-filter="${a.id}">
                <span class="dot" style="background:${a.color}"></span> ${escapeHtml(a.name)}
              </button>
            `
              )
              .join("")}
          </div>
          ${
            favItems.length > 0
              ? `<button class="btn btn-primary" style="background:#ca8a04" data-action="start-fav-run">
                  ${ICONS.play} Treinar ${Math.min(15, favItems.length)} Favorita(s)
                </button>`
              : ""
          }
        </div>

        ${
          favItems.length === 0
            ? `<div class="note-editor-card" style="text-align:center;padding:34px 20px">
                <div style="font-size:2rem">⭐</div>
                <h3 style="margin:0">Nenhuma pergunta favoritada ainda</h3>
                <p style="margin:0;color:var(--text-secondary)">Durante qualquer quiz ou revisão, clique no botão <strong>⭐ Favoritar</strong> para guardar questões importantes aqui.</p>
              </div>`
            : `<div class="review-list">
                ${favItems
                  .map(
                    (f) => `
                  <div class="review-item" style="border-left:4px solid ${f.approach.color}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <span class="badge" style="background:${f.approach.color}1f;color:${f.approach.color}">${escapeHtml(f.approach.name)}</span>
                        ${renderDiffBadge(f.question.difficulty)}
                        <span class="badge badge-neutral">${escapeHtml(f.level.title)}</span>
                      </div>
                      <button class="fav-star-btn is-fav" data-toggle-fav="${f.question.id}">${ICONS.starFilled} Remover</button>
                    </div>
                    <p class="review-q">${escapeHtml(f.question.question)}</p>
                    <p class="review-ans"><strong style="color:var(--success)">✓ Resposta correta:</strong> ${escapeHtml(f.question.options[f.question.correctIndex])}</p>
                    <p class="review-exp">${escapeHtml(f.question.explanation)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>`
        }
      `;
    } else {
      // Personal Notes tab
      const editingNote = ui.editingNoteId ? (st.notes || []).find((n) => n.id === ui.editingNoteId) : null;
      const visibleNotes = (st.notes || []).filter(
        (n) => ui.noteAreaFilter === "all" || n.areaId === ui.noteAreaFilter
      );
      bodyHtml = `
        <section class="note-editor-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:1.05rem">${editingNote ? "✏️ Editando anotação" : "📝 Nova anotação pessoal"}</h3>
            ${editingNote ? `<button class="btn btn-ghost" data-action="cancel-note-edit">Cancelar edição</button>` : ""}
          </div>
          <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:10px">
            <input id="note-title-input" class="note-input" type="text" maxlength="90" placeholder="Título do resumo (ex: Diferença entre Reforço Negativo e Punição)" value="${escapeHtml(editingNote ? editingNote.title : (ui.noteDraft ? ui.noteDraft.title : ""))}" />
            <select id="note-area-select" class="note-select">
              <option value="geral" ${(!editingNote && (!ui.noteDraft || ui.noteDraft.areaId === "geral")) || (editingNote && editingNote.areaId === "geral") ? "selected" : ""}>Área: Geral</option>
              ${approaches
                .map((a) => {
                  const selArea = editingNote ? editingNote.areaId : ui.noteDraft ? ui.noteDraft.areaId : "geral";
                  return `<option value="${a.id}" ${selArea === a.id ? "selected" : ""}>${escapeHtml(a.name)}</option>`;
                })
                .join("")}
            </select>
          </div>
          <textarea id="note-body-input" class="note-textarea" placeholder="Escreva seus resumos, insights de aula, conexões entre autores ou dúvidas para revisar...">${escapeHtml(editingNote ? editingNote.body : (ui.noteDraft ? ui.noteDraft.body : ""))}</textarea>
          <div style="display:flex;justify-content:flex-end">
            <button class="btn btn-primary" data-action="save-note">
              ${editingNote ? "Atualizar anotação" : "Salvar no Caderno"}
            </button>
          </div>
        </section>

        <div class="chip-group" style="margin-bottom:14px">
          <button class="filter-chip ${ui.noteAreaFilter === "all" ? "active" : ""}" data-note-filter="all">Todas (${notesCount})</button>
          <button class="filter-chip ${ui.noteAreaFilter === "geral" ? "active" : ""}" data-note-filter="geral">Geral</button>
          ${approaches
            .filter((a) => (st.notes || []).some((n) => n.areaId === a.id))
            .map(
              (a) => `
            <button class="filter-chip ${ui.noteAreaFilter === a.id ? "active" : ""}" data-note-filter="${a.id}">
              <span class="dot" style="background:${a.color}"></span> ${escapeHtml(a.name)}
            </button>
          `
            )
            .join("")}
        </div>

        ${
          visibleNotes.length === 0
            ? `<p style="color:var(--text-muted);text-align:center;padding:24px 0">Nenhuma anotação salva neste filtro ainda.</p>`
            : `<div class="notes-grid">
                ${visibleNotes
                  .map((n) => {
                    const app = Engine.getApproachById(n.areaId);
                    const color = app ? app.color : "#3B63D4";
                    const areaLabel = app ? app.name : "Geral";
                    const dateStr = new Date(n.updatedAt).toLocaleDateString("pt-BR");
                    return `
                      <article class="note-card" style="--accent:${color}">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                          <span class="badge" style="background:${color}1f;color:${color}">${escapeHtml(areaLabel)}</span>
                          <span style="font-size:0.74rem;color:var(--text-muted)">${dateStr}</span>
                        </div>
                        <h4>${escapeHtml(n.title)}</h4>
                        <p>${escapeHtml(n.body)}</p>
                        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;border-top:1px solid var(--border)">
                          <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.8rem" data-edit-note="${n.id}">${ICONS.edit} Editar</button>
                          <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.8rem;color:var(--danger)" data-delete-note="${n.id}">${ICONS.trash} Excluir</button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>`
        }
      `;
    }

    return `
      <main class="container animate-in">
        <h1 class="section-heading" style="margin-top:0">Caderno de Estudos</h1>
        <p class="section-sub">Seus erros em revisão espaçada, perguntas favoritadas e anotações pessoais em um só lugar.</p>

        <section class="notebook-tabs" role="tablist">
          <button class="notebook-tab-card ${ui.notebookTab === "srs" ? "active" : ""}" style="--accent:#d97706" data-notebook-tab="srs">
            <div class="notebook-tab-icon">${ICONS.refresh}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">Erros &amp; Revisão (SRS)</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${srs.dueCount} pendente(s) hoje • ${srs.masteredCount} dominadas</span>
            </div>
          </button>

          <button class="notebook-tab-card ${ui.notebookTab === "favorites" ? "active" : ""}" style="--accent:#ca8a04" data-notebook-tab="favorites">
            <div class="notebook-tab-icon">${ICONS.starFilled}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">Perguntas Favoritadas</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${favCount} questão(ões) salva(s)</span>
            </div>
          </button>

          <button class="notebook-tab-card ${ui.notebookTab === "notes" ? "active" : ""}" style="--accent:#3B63D4" data-notebook-tab="notes">
            <div class="notebook-tab-icon">${ICONS.edit}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">Anotações Pessoais</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${notesCount} nota(s) no caderno</span>
            </div>
          </button>
        </section>

        ${bodyHtml}
      </main>
    `;
  }

  /* ========================================================================
     Render: Custom Exam / Simulado Setup Screen
     ======================================================================== */
  function renderExamSetup() {
    const approaches = PQ.APPROACHES || [];
    const cfg = ui.examConfig;
    const selectedSet = new Set(cfg.areaIds);

    return `
      <main class="container animate-in">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="modes">${ICONS.arrowLeft} Voltar</button>
        </div>

        <section class="exam-setup-card">
          <span class="badge badge-teoria" style="margin-bottom:8px">📝 Prova Personalizada (Enade, Faculdade &amp; Concursos)</span>
          <h1 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.75rem">Montar Simulado</h1>
          <p style="margin:0 0 16px;color:var(--text-secondary);font-size:0.93rem">
            Selecione as áreas que entrarão na prova, o número de questões e o cronômetro.
          </p>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <strong style="font-size:0.92rem">1. Escolha as áreas (${cfg.areaIds.length} selecionada${cfg.areaIds.length === 1 ? "" : "s"}):</strong>
            <div class="chip-group">
              <button class="filter-chip" data-exam-preset="all">Selecionar Todas</button>
              <button class="filter-chip" data-exam-preset="abordagem">Abordagens</button>
              <button class="filter-chip" data-exam-preset="bases">Bases &amp; Desenv.</button>
              <button class="filter-chip" data-exam-preset="clinica_saude">Clínica &amp; Saúde</button>
              <button class="filter-chip" data-exam-preset="contextos">Contextos</button>
              <button class="filter-chip" data-exam-preset="clear">Limpar</button>
            </div>
          </div>

          <div class="exam-areas-grid">
            ${approaches
              .map((a) => {
                const isSel = selectedSet.has(a.id);
                return `
                  <button class="exam-area-toggle ${isSel ? "selected" : ""}" style="--accent:${a.color}" data-exam-area="${a.id}">
                    <span class="dot" style="background:${a.color};width:10px;height:10px"></span>
                    <span style="flex:1">${escapeHtml(a.name)}</span>
                    <span>${isSel ? "✓" : "+"}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="exam-options-row">
            <div class="exam-opt-box">
              <label>2. Quantidade de questões</label>
              <div class="category-toggle">
                <button class="cat-btn ${cfg.count === 15 ? "active" : ""}" data-exam-count="15">15</button>
                <button class="cat-btn ${cfg.count === 30 ? "active" : ""}" data-exam-count="30">30</button>
                <button class="cat-btn ${cfg.count === 50 ? "active" : ""}" data-exam-count="50">50</button>
              </div>
            </div>

            <div class="exam-opt-box">
              <label>3. Dificuldade</label>
              <div class="category-toggle">
                <button class="cat-btn ${cfg.difficulty === "misto" ? "active" : ""}" data-exam-diff="misto">Misto</button>
                <button class="cat-btn ${cfg.difficulty === "facil" ? "active" : ""}" data-exam-diff="facil">Fácil</button>
                <button class="cat-btn ${cfg.difficulty === "medio" ? "active" : ""}" data-exam-diff="medio">Médio</button>
                <button class="cat-btn ${cfg.difficulty === "dificil" ? "active" : ""}" data-exam-diff="dificil">Difícil</button>
              </div>
            </div>

            <div class="exam-opt-box">
              <label>4. Cronômetro</label>
              <div class="category-toggle">
                <button class="cat-btn ${cfg.timerMinutes === 0 ? "active" : ""}" data-exam-timer="0">Livre</button>
                <button class="cat-btn ${cfg.timerMinutes === 20 ? "active" : ""}" data-exam-timer="20">20m</button>
                <button class="cat-btn ${cfg.timerMinutes === 40 ? "active" : ""}" data-exam-timer="40">40m</button>
                <button class="cat-btn ${cfg.timerMinutes === 60 ? "active" : ""}" data-exam-timer="60">60m</button>
              </div>
            </div>

            <div class="exam-opt-box">
              <label>5. Correção</label>
              <div class="category-toggle">
                <button class="cat-btn ${cfg.proofMode ? "active" : ""}" data-exam-proof="true">Só no final (Prova)</button>
                <button class="cat-btn ${!cfg.proofMode ? "active" : ""}" data-exam-proof="false">Imediata</button>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end">
            <button class="btn btn-primary" style="background:#4338CA;padding:13px 24px" data-action="launch-exam" ${cfg.areaIds.length === 0 ? "disabled" : ""}>
              ${ICONS.play} Iniciar Simulado (${cfg.count} questões)
            </button>
          </div>
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Quiz Screen (Levels, Daily, SRS)
     ======================================================================== */
  function renderQuiz() {
    const qz = ui.quiz;
    const q = qz.questions[qz.currentIndex];
    const total = qz.questions.length;
    const progressPct = Math.round(((qz.currentIndex + (qz.selectedOption !== null ? 1 : 0)) / total) * 100);
    const accent = q.approachColor || qz.accentColor;
    const letters = ["A", "B", "C", "D"];
    const answered = qz.selectedOption !== null;
    const isCorrect =
      answered &&
      (q.type === "tf"
        ? Boolean(qz.selectedOption) === Boolean(q.isTrue)
        : q.type === "match"
        ? qz.selectedOption.mistakes <= 1
        : qz.selectedOption === q.correctIndex);
    const currentCorrectCount = qz.answers.filter((a) => a.isCorrect).length;
    const isFav = (!q.type || q.type === "mcq") && Engine.isFavorite(ui.state, q.id);
    const ms = qz.matchState || { selectedLeft: null, matched: [], wrongFlash: null, mistakes: 0 };

    const typeLabel =
      q.type === "tf" ? "Verdadeiro ou Falso" : q.type === "match" ? "Ligar a Coluna" : "Objetiva";

    let interactionHtml = "";
    if (q.type === "tf") {
      interactionHtml = `
        <h2 class="quiz-question-text">“${escapeHtml(q.question)}”</h2>
        <div class="tf-buttons">
          <button
            class="tf-btn ${answered ? (q.isTrue ? "is-correct" : qz.selectedOption === true ? "is-wrong" : "") : ""}"
            data-select-tf="true"
            ${answered ? "disabled" : ""}
          >
            ✓ Verdadeiro
          </button>
          <button
            class="tf-btn ${answered ? (!q.isTrue ? "is-correct" : qz.selectedOption === false ? "is-wrong" : "") : ""}"
            data-select-tf="false"
            ${answered ? "disabled" : ""}
          >
            ✗ Falso
          </button>
        </div>
      `;
    } else if (q.type === "match") {
      interactionHtml = `
        <h2 class="quiz-question-text" style="margin-bottom:8px">${escapeHtml(q.question)}</h2>
        <p style="margin:0 0 12px;font-size:0.84rem;color:var(--text-secondary)">
          Conecte os ${q.pairs.length} pares (clique à esquerda e depois no correspondente à direita) • ${ms.matched.length}/${q.pairs.length} ligados • ${ms.mistakes} erro(s)
        </p>
        <div class="match-board">
          <div class="match-col">
            <div class="match-col-title">Coluna A</div>
            ${q.leftItems
              .map((it) => {
                const matched = ms.matched.includes(it.pairIdx);
                const selected = ms.selectedLeft === it.pairIdx;
                const wrong = ms.wrongFlash && ms.wrongFlash.left === it.pairIdx;
                return `
                  <button
                    class="match-item ${matched ? "is-matched" : ""} ${selected ? "is-selected" : ""} ${wrong ? "is-shake" : ""}"
                    data-quiz-match-side="left"
                    data-quiz-match-idx="${it.pairIdx}"
                    ${matched || answered ? "disabled" : ""}
                  >
                    ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="match-col">
            <div class="match-col-title">Coluna B</div>
            ${q.rightItems
              .map((it) => {
                const matched = ms.matched.includes(it.pairIdx);
                const wrong = ms.wrongFlash && ms.wrongFlash.right === it.pairIdx;
                return `
                  <button
                    class="match-item ${matched ? "is-matched" : ""} ${wrong ? "is-shake" : ""}"
                    data-quiz-match-side="right"
                    data-quiz-match-idx="${it.pairIdx}"
                    ${matched || answered ? "disabled" : ""}
                  >
                    ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    } else {
      interactionHtml = `
        <h2 class="quiz-question-text">${escapeHtml(q.question)}</h2>
        <div class="options-list" role="radiogroup" aria-label="Alternativas">
          ${q.options
            .map((opt, idx) => {
              let cls = "option-btn";
              if (answered) {
                if (idx === q.correctIndex) cls += " is-correct";
                else if (idx === qz.selectedOption) cls += " is-wrong";
                else cls += " is-dimmed";
              }
              return `
                <button class="${cls}" data-select-option="${idx}" ${answered ? "disabled" : ""}>
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    return `
      <main class="container animate-in">
        <div class="quiz-wrap" style="--accent:${accent}">
          <div class="quiz-topbar">
            <button class="btn btn-ghost" data-action="exit-quiz">
              ${ICONS.arrowLeft} Sair
            </button>
            <div style="text-align:center">
              <strong style="font-size:0.94rem;display:block">${escapeHtml(qz.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">
                Pergunta ${qz.currentIndex + 1} de ${total}${qz.proofMode ? "" : ` • ${currentCorrectCount} acerto${currentCorrectCount === 1 ? "" : "s"}`}
                ${qz.adaptiveLabel ? ` • ${escapeHtml(qz.adaptiveLabel)}` : ""}
              </span>
            </div>
            ${
              qz.remainingSeconds !== null && qz.remainingSeconds !== undefined
                ? `<span id="exam-timer-pill" class="timer-pill ${qz.remainingSeconds <= 60 ? "urgent" : ""}">${ICONS.clock} <span id="exam-timer-val">${formatSeconds(qz.remainingSeconds)}</span></span>`
                : `<span class="badge badge-neutral">${progressPct}%</span>`
            }
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
          </div>

          <section class="quiz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap">
              <div class="quiz-meta-tags" style="margin-bottom:0">
                <span class="badge" style="background:${accent}1f;color:${accent}">
                  ${escapeHtml(q.approachName)}
                </span>
                <span class="badge badge-adaptive">${typeLabel}</span>
                ${renderDiffBadge(q.difficulty)}
              </div>
              ${
                !q.type || q.type === "mcq"
                  ? `<button class="fav-star-btn ${isFav ? "is-fav" : ""}" data-toggle-fav="${q.id}" title="Salvar no Caderno de Estudos">
                      ${isFav ? ICONS.starFilled : ICONS.star} ${isFav ? "Favoritada" : "Favoritar"}
                    </button>`
                  : ""
              }
            </div>

            ${interactionHtml}

            ${
              answered
                ? `
                <div class="explanation-box ${isCorrect ? "correct" : "wrong"}">
                  <div class="explanation-head">
                    ${isCorrect ? ICONS.check : ICONS.x}
                    ${
                      isCorrect
                        ? "Resposta correta!"
                        : q.type === "tf"
                        ? q.isTrue
                          ? "A afirmação é VERDADEIRA:"
                          : "A afirmação é FALSA:"
                        : q.type === "match"
                        ? "Concluído com erros extras — revise os pares:"
                        : "Não foi dessa vez — salva no Caderno de Estudos:"
                    }
                  </div>
                  <p class="explanation-text">${escapeHtml(q.explanation)}</p>
                </div>

                <div class="quiz-footer">
                  <span class="kbd-hint">Pressione Enter para continuar</span>
                  <button class="btn btn-primary" style="background:${accent}" data-action="next-question">
                    ${qz.currentIndex + 1 < total ? "Próxima pergunta" : "Ver resultado final"}
                    ${ICONS.arrowRight}
                  </button>
                </div>
              `
                : `
                <div class="quiz-footer">
                  <span class="kbd-hint">${q.type === "tf" ? "Clique em Verdadeiro ou Falso" : q.type === "match" ? "Ligue os 3 pares para avançar" : "Atalho: teclas 1 a 4 selecionam uma alternativa"}</span>
                  <span></span>
                </div>
              `
            }
          </section>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     Render: Results Screen
     ======================================================================== */
  function renderResults() {
    const res = ui.lastResult;
    if (!res) return renderHome();

    const pct = Math.round((res.correctCount / res.totalCount) * 100);
    const pLvl = Engine.getPlayerLevel(ui.state.xp);
    let headline = "Bom treino! Continue praticando";
    if (pct >= 90) headline = "Excelente domínio!";
    else if (pct >= 70) headline = "Ótimo desempenho!";
    else if (pct >= 50) headline = "No caminho certo!";

    const levelStats = res.levelId ? Engine.getLevelStats(res.levelId, ui.state) : null;
    const remainingNew = levelStats ? Math.max(0, levelStats.totalPool - levelStats.seenCount) : 0;
    const reviewItems = ui.reviewOnlyMissed ? res.answers.filter((a) => !a.isCorrect) : res.answers;

    return `
      <main class="container animate-in">
        <section class="results-card">
          <div class="results-stars">${renderStars(res.stars)}</div>
          <h1>${headline}</h1>
          <p class="results-subtitle">
            ${escapeHtml(res.title)} • <strong>Nível ${pLvl.level}</strong> (${pLvl.rank.badge} ${pLvl.rank.title})
          </p>

          <div class="results-metrics">
            <div class="metric-tile">
              <span class="metric-value" style="color:${res.accentColor}">${res.correctCount}/${res.totalCount}</span>
              <span class="metric-label">Acertos (${pct}%)</span>
            </div>
            <div class="metric-tile">
              <span class="metric-value" style="color:var(--success)">+${res.earnedXp} XP</span>
              <span class="metric-label">Experiência ganha</span>
            </div>
            <div class="metric-tile">
              <span class="metric-value">
                ${levelStats ? `${levelStats.seenCount}/${levelStats.totalPool}` : `🔥 ${ui.state.streak}d`}
              </span>
              <span class="metric-label">
                ${levelStats ? "Perguntas descobertas" : "Sequência diária"}
              </span>
            </div>
          </div>

          <div class="results-actions">
            ${
              res.mode === "daily"
                ? `<button class="btn btn-primary" data-action="start-daily">${ICONS.refresh} Novo Mix Diário (outras perguntas)</button>`
                : res.mode === "srs" || res.mode === "favorites"
                ? `<button class="btn btn-primary" style="background:var(--warning)" data-nav="notebook">Voltar ao Caderno de Estudos</button>`
                : res.mode === "exam"
                ? `<button class="btn btn-primary" style="background:#4338CA" data-nav="exam-setup">${ICONS.refresh} Novo Simulado</button>`
                : `<button class="btn btn-primary" style="background:${res.accentColor}" data-start-level="${res.levelId}">
                    ${ICONS.refresh} Repetir nível ${remainingNew > 0 ? `(${remainingNew} inéditas!)` : "(nova combinação)"}
                  </button>`
            }
            ${
              res.approachId
                ? `<button class="btn btn-secondary" data-open-library="${res.approachId}">${ICONS.book} Revisar na Biblioteca</button>`
                : ""
            }
            <button class="btn btn-secondary" data-nav="trails">Ir para Trilhas</button>
            <button class="btn btn-ghost" data-nav="home">Início</button>
          </div>

          ${
            res.areaBreakdown && res.areaBreakdown.length > 1
              ? `
            <div style="text-align:left;margin-bottom:22px">
              <h3 style="margin:0 0 10px;font-size:1rem">📊 Desempenho por Área</h3>
              <div class="exam-breakdown-grid">
                ${res.areaBreakdown
                  .map((b) => {
                    const bpct = Math.round((b.correct / b.total) * 100);
                    return `
                      <div class="breakdown-tile" style="--accent:${b.color}">
                        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:6px">
                          <span>${escapeHtml(b.name)}</span>
                          <span>${b.correct}/${b.total} (${bpct}%)</span>
                        </div>
                        <div class="mini-progress">
                          <div class="mini-progress-fill" style="width:${bpct}%;--accent:${b.color}"></div>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `
              : ""
          }

          <div class="review-section">
            <div class="review-header">
              <h3>Revisão das respostas (${res.answers.length})</h3>
              <div class="category-toggle">
                <button class="cat-btn ${!ui.reviewOnlyMissed ? "active" : ""}" data-review-filter="all">Todas</button>
                <button class="cat-btn ${ui.reviewOnlyMissed ? "active" : ""}" data-review-filter="missed">
                  Apenas erros (${res.totalCount - res.correctCount})
                </button>
              </div>
            </div>

            ${
              reviewItems.length === 0
                ? `<p style="color:var(--success);font-weight:700;text-align:center;padding:18px 0">Você acertou todas as perguntas desta rodada! 🎉</p>`
                : `
                <div class="review-list">
                  ${reviewItems
                    .map(
                      (item) => `
                    <div class="review-item ${item.isCorrect ? "ok" : "err"}">
                      <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <span class="badge badge-neutral">${escapeHtml(item.question.approachName)}</span>
                          ${renderDiffBadge(item.question.difficulty)}
                        </div>
                        <button class="fav-star-btn ${Engine.isFavorite(ui.state, item.question.id) ? "is-fav" : ""}" data-toggle-fav="${item.question.id}">
                          ${Engine.isFavorite(ui.state, item.question.id) ? ICONS.starFilled : ICONS.star} ${Engine.isFavorite(ui.state, item.question.id) ? "Favoritada" : "Favoritar"}
                        </button>
                      </div>
                      <p class="review-q">${escapeHtml(item.question.question)}</p>
                      <p class="review-ans">
                        ${
                          item.question.type === "tf"
                            ? `<strong style="color:${item.isCorrect ? "var(--success)" : "var(--danger)"}">${item.isCorrect ? "✓" : "✗"} Gabarito V/F:</strong> ${item.question.isTrue ? "Verdadeiro" : "Falso"}`
                            : item.question.type === "match"
                            ? `<strong style="color:${item.isCorrect ? "var(--success)" : "var(--danger)"}">🔗 Pares corretos:</strong> ${item.question.pairs.map((p) => `${escapeHtml(p.left)} → ${escapeHtml(p.right)}`).join(" | ")}`
                            : item.isCorrect
                            ? `<strong style="color:var(--success)">✓ Sua resposta:</strong> ${escapeHtml(item.question.options[item.selectedOption])}`
                            : `<strong style="color:var(--danger)">✗ Sua resposta:</strong> ${escapeHtml(item.question.options[item.selectedOption])}<br/>
                               <strong style="color:var(--success)">✓ Correta:</strong> ${escapeHtml(item.question.options[item.question.correctIndex])}`
                        }
                      </p>
                      <p class="review-exp">${escapeHtml(item.question.explanation)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
            }
          </div>
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Clinical Case Play Screen
     ======================================================================== */
  function renderCasePlay() {
    const ac = ui.activeCase;
    if (!ac) return renderModesHub();
    const c = ac.caseData;
    const app = Engine.getApproachById(c.approachId);
    const accent = app ? app.color : "#3B63D4";

    if (ac.finished) {
      const pct = Math.round((ac.totalPoints / ac.maxPoints) * 100);
      return `
        <main class="container animate-in">
          <section class="results-card">
            <div style="font-size:2.6rem;margin-bottom:6px">${c.patientEmoji}</div>
            <h1>Sessão Concluída!</h1>
            <p class="results-subtitle">${escapeHtml(c.title)} • ${escapeHtml(c.approachName)}</p>

            <div class="results-metrics">
              <div class="metric-tile">
                <span class="metric-value" style="color:${accent}">${ac.totalPoints}/${ac.maxPoints}</span>
                <span class="metric-label">Precisão Clínica (${pct}%)</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--success)">+${ac.earnedXp} XP</span>
                <span class="metric-label">Experiência ganha</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value">${renderStars(Engine.getStars(ac.totalPoints, ac.maxPoints))}</span>
                <span class="metric-label">Aliança Terapêutica</span>
              </div>
            </div>

            <div class="everyday-box" style="text-align:left;margin-bottom:22px">
              <h3>📝 Síntese Clínica</h3>
              <p style="margin:0;color:var(--text-secondary);font-size:0.93rem">${escapeHtml(c.closingInsight)}</p>
            </div>

            <div class="results-actions">
              <button class="btn btn-primary" style="background:${accent}" data-start-case="${c.id}">${ICONS.refresh} Refazer Caso</button>
              <button class="btn btn-secondary" data-nav="modes">Escolher Outro Caso</button>
              <button class="btn btn-ghost" data-nav="home">Início</button>
            </div>
          </section>
        </main>
      `;
    }

    const turn = c.turns[ac.turnIndex];
    const answered = ac.selectedOption !== null;
    const chosen = answered ? turn.options[ac.selectedOption] : null;
    const progressPct = Math.round(((ac.turnIndex + (answered ? 1 : 0)) / c.turns.length) * 100);
    const letters = ["A", "B", "C"];

    return `
      <main class="container animate-in">
        <div class="quiz-wrap" style="--accent:${accent}">
          <div class="quiz-topbar">
            <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Casos Clínicos</button>
            <div style="text-align:center">
              <strong style="font-size:0.94rem;display:block">${c.patientEmoji} ${escapeHtml(c.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">
                Turno ${ac.turnIndex + 1} de ${c.turns.length} • Aliança: ${ac.totalPoints}/${ac.maxPoints} pts
              </span>
            </div>
            <span class="badge" style="background:${accent}1f;color:${accent}">${escapeHtml(c.approachName)}</span>
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
          </div>

          <section class="quiz-card">
            <span class="badge badge-neutral">${escapeHtml(turn.context)}</span>

            <div class="case-dialogue-box">
              <div class="case-speaker">${escapeHtml(turn.speaker)} diz:</div>
              <p class="case-quote">“${escapeHtml(turn.dialogue)}”</p>
            </div>

            <h3 style="margin:0 0 14px;font-size:1.02rem">${escapeHtml(turn.prompt)}</h3>

            <div class="options-list">
              ${turn.options
                .map((opt, idx) => {
                  let cls = "option-btn";
                  if (answered) {
                    if (opt.quality === "best") cls += " is-correct";
                    else if (idx === ac.selectedOption && opt.quality === "ok") cls += " is-partial";
                    else if (idx === ac.selectedOption) cls += " is-wrong";
                    else cls += " is-dimmed";
                  }
                  return `
                    <button class="${cls}" data-case-option="${idx}" ${answered ? "disabled" : ""}>
                      <span class="option-letter">${letters[idx]}</span>
                      <span>${escapeHtml(opt.text)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>

            ${
              answered
                ? `
                <div class="explanation-box ${chosen.quality === "best" ? "correct" : chosen.quality === "ok" ? "partial" : "wrong"}">
                  <div class="explanation-head">
                    ${
                      chosen.quality === "best"
                        ? `${ICONS.check} Excelente intervenção! (+2 pts)`
                        : chosen.quality === "ok"
                        ? `⚠️ Intervenção parcial (+1 pt)`
                        : `${ICONS.x} Fora da condução recomendada (0 pts)`
                    }
                  </div>
                  <p class="explanation-text">${escapeHtml(chosen.feedback)}</p>
                </div>

                <div class="quiz-footer">
                  <span></span>
                  <button class="btn btn-primary" style="background:${accent}" data-action="next-case-turn">
                    ${ac.turnIndex + 1 < c.turns.length ? "Próximo turno da sessão" : "Encerrar sessão"}
                    ${ICONS.arrowRight}
                  </button>
                </div>
              `
                : ""
            }
          </section>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     Render: Minigames Play Screen
     ======================================================================== */
  function renderMinigamePlay() {
    const mg = ui.activeMinigame;
    if (!mg) return renderModesHub();

    if (mg.finished) {
      const total = mg.type === "match" ? mg.set.pairs.length : mg.items.length;
      const score = mg.type === "match" ? mg.set.pairs.length : mg.score;
      return `
        <main class="container animate-in">
          <section class="results-card">
            <div style="font-size:2.4rem;margin-bottom:8px">⚡</div>
            <h1>Mini-Desafio Concluído!</h1>
            <p class="results-subtitle">${escapeHtml(mg.type === "match" ? mg.set.title : mg.title)}</p>

            <div class="results-metrics">
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--primary)">${score}/${total}</span>
                <span class="metric-label">${mg.type === "match" ? "Pares conectados" : "Acertos"}</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--success)">+${mg.earnedXp} XP</span>
                <span class="metric-label">Experiência ganha</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value">${mg.type === "match" ? mg.mistakes : `${Math.round((score / total) * 100)}%`}</span>
                <span class="metric-label">${mg.type === "match" ? "Tentativas erradas" : "Aproveitamento"}</span>
              </div>
            </div>

            <div class="results-actions">
              ${
                mg.type === "whoSaidIt"
                  ? `<button class="btn btn-primary" data-action="start-whosaid">${ICONS.refresh} Nova Rodada</button>`
                  : mg.type === "trueOrMyth"
                  ? `<button class="btn btn-primary" data-action="start-truemyth">${ICONS.refresh} Nova Rodada</button>`
                  : `<button class="btn btn-primary" data-start-match="${mg.set.id}">${ICONS.refresh} Jogar de Novo</button>`
              }
              <button class="btn btn-secondary" data-nav="modes">Voltar para Prática Extra</button>
              <button class="btn btn-ghost" data-nav="home">Início</button>
            </div>
          </section>
        </main>
      `;
    }

    // 1) Connect Pairs
    if (mg.type === "match") {
      const doneCount = mg.matchedPairIndices.length;
      const total = mg.set.pairs.length;
      return `
        <main class="container animate-in">
          <div class="quiz-wrap" style="--accent:#1F8A70">
            <div class="quiz-topbar">
              <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Sair</button>
              <div style="text-align:center">
                <strong style="display:block">${escapeHtml(mg.set.title)}</strong>
                <span style="font-size:0.78rem;color:var(--text-muted)">${doneCount}/${total} pares conectados • ${mg.mistakes} erro(s)</span>
              </div>
              ${renderDiffBadge(mg.set.difficulty)}
            </div>

            <section class="quiz-card">
              <p style="margin:0 0 8px;color:var(--text-secondary);font-size:0.9rem">
                Clique em um conceito à esquerda e depois na definição ou exemplo correspondente à direita.
              </p>

              <div class="match-board">
                <div class="match-col">
                  <div class="match-col-title">Conceito / Termo</div>
                  ${mg.leftItems
                    .map((it) => {
                      const matched = mg.matchedPairIndices.includes(it.pairIdx);
                      const selected = mg.selectedLeft === it.pairIdx;
                      const wrong = mg.wrongFlash && mg.wrongFlash.left === it.pairIdx;
                      return `
                        <button
                          class="match-item ${matched ? "is-matched" : ""} ${selected ? "is-selected" : ""} ${wrong ? "is-shake" : ""}"
                          data-match-side="left"
                          data-match-idx="${it.pairIdx}"
                          ${matched ? "disabled" : ""}
                        >
                          ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>

                <div class="match-col">
                  <div class="match-col-title">Definição / Exemplo</div>
                  ${mg.rightItems
                    .map((it) => {
                      const matched = mg.matchedPairIndices.includes(it.pairIdx);
                      const wrong = mg.wrongFlash && mg.wrongFlash.right === it.pairIdx;
                      return `
                        <button
                          class="match-item ${matched ? "is-matched" : ""} ${wrong ? "is-shake" : ""}"
                          data-match-side="right"
                          data-match-idx="${it.pairIdx}"
                          ${matched ? "disabled" : ""}
                        >
                          ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </section>
          </div>
        </main>
      `;
    }

    // 2) Who Said It & 3) True or Myth
    const item = mg.items[mg.index];
    const total = mg.items.length;
    const answered = mg.selected !== null;
    const progressPct = Math.round(((mg.index + (answered ? 1 : 0)) / total) * 100);
    const isCorrect =
      answered && (mg.type === "whoSaidIt" ? mg.selected === item.correctIndex : mg.selected === item.isTrue);
    const accent = mg.type === "whoSaidIt" ? "#6D4CBB" : "#B91C1C";
    const letters = ["A", "B", "C", "D"];

    return `
      <main class="container animate-in">
        <div class="quiz-wrap" style="--accent:${accent}">
          <div class="quiz-topbar">
            <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Sair</button>
            <div style="text-align:center">
              <strong style="display:block">${escapeHtml(mg.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">Item ${mg.index + 1} de ${total} • ${mg.score} acerto(s)</span>
            </div>
            <span class="badge badge-neutral">${progressPct}%</span>
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
          </div>

          <section class="quiz-card">
            <div class="quiz-meta-tags">
              ${item.tag ? `<span class="badge badge-neutral">${escapeHtml(item.tag)}</span>` : `<span class="badge badge-adaptive">Qual abordagem?</span>`}
              ${renderDiffBadge(item.difficulty)}
            </div>

            ${
              mg.type === "whoSaidIt"
                ? `
                <div class="case-dialogue-box">
                  <div class="case-speaker">Fala clínica / conceito:</div>
                  <p class="case-quote">“${escapeHtml(item.quote)}”</p>
                </div>
                <div class="options-list">
                  ${item.options
                    .map((opt, idx) => {
                      let cls = "option-btn";
                      if (answered) {
                        if (idx === item.correctIndex) cls += " is-correct";
                        else if (idx === mg.selected) cls += " is-wrong";
                        else cls += " is-dimmed";
                      }
                      return `
                        <button class="${cls}" data-mg-answer="${idx}" ${answered ? "disabled" : ""}>
                          <span class="option-letter">${letters[idx]}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              `
                : `
                <h2 class="quiz-question-text">“${escapeHtml(item.statement)}”</h2>
                <div class="tf-buttons">
                  <button
                    class="tf-btn ${answered ? (item.isTrue ? "is-correct" : mg.selected === true ? "is-wrong" : "") : ""}"
                    data-mg-tf="true"
                    ${answered ? "disabled" : ""}
                  >
                    ✓ Verdadeiro
                  </button>
                  <button
                    class="tf-btn ${answered ? (!item.isTrue ? "is-correct" : mg.selected === false ? "is-wrong" : "") : ""}"
                    data-mg-tf="false"
                    ${answered ? "disabled" : ""}
                  >
                    ✗ Mito
                  </button>
                </div>
              `
            }

            ${
              answered
                ? `
                <div class="explanation-box ${isCorrect ? "correct" : "wrong"}">
                  <div class="explanation-head">
                    ${isCorrect ? ICONS.check : ICONS.x}
                    ${isCorrect ? "Acertou!" : mg.type === "trueOrMyth" ? (item.isTrue ? "Na verdade, isso é VERDADEIRO!" : "Cuidado: isso é um MITO!") : "Não foi dessa vez:"}
                  </div>
                  <p class="explanation-text">${escapeHtml(item.explanation)}</p>
                </div>

                <div class="quiz-footer">
                  <span></span>
                  <button class="btn btn-primary" style="background:${accent}" data-action="next-mg">
                    ${mg.index + 1 < total ? "Próximo" : "Ver resultado"} ${ICONS.arrowRight}
                  </button>
                </div>
              `
                : ""
            }
          </section>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     Render: Library — Clean Hub -> Area Reader (All / Specific Theory / Specific Issue)
     ======================================================================== */
  function renderLibrary() {
    const lib = PQ.LIBRARY;
    if (!lib) {
      return `<main class="container"><div class="loading-splash"><div class="loading-spinner"></div><p>Carregando Biblioteca...</p></div></main>`;
    }
    const approaches = PQ.APPROACHES || [];

    // View A: Comparator dedicated screen
    if (ui.libraryViewMode === "comparator") {
      const selectedCase = lib.caseComparisons.find((c) => c.id === ui.comparatorCaseId) || lib.caseComparisons[0];
      const comparatorApproaches = approaches.filter((a) => selectedCase.perspectives[a.id]);
      return `
        <main class="container animate-in">
          <div class="back-bar">
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} Voltar à Biblioteca</button>
          </div>
          <h1 class="section-heading" style="margin-top:0">Comparador Interativo: 1 Situação, 6 Olhares</h1>
          <p class="section-sub">Compare lado a lado como diferentes abordagens clínicas explicam o mesmo problema cotidiano.</p>

          <section class="comparator-box">
            <div class="chip-group">
              ${lib.caseComparisons
                .map(
                  (c) => `
                <button class="filter-chip ${c.id === selectedCase.id ? "active" : ""}" data-select-case="${c.id}">
                  ${escapeHtml(c.title)}
                </button>
              `
                )
                .join("")}
            </div>
            <div class="case-vignette"><strong>Caso:</strong> ${escapeHtml(selectedCase.vignette)}</div>
            <div class="perspectives-grid">
              ${comparatorApproaches
                .map(
                  (a) => `
                <div class="perspective-card" style="--accent:${a.color}">
                  <h4><span class="dot" style="background:${a.color}"></span> ${escapeHtml(a.name)}</h4>
                  <p>${escapeHtml(selectedCase.perspectives[a.id])}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </section>
        </main>
      `;
    }

    // View B: Glossary dedicated screen
    if (ui.libraryViewMode === "glossary") {
      const qLower = ui.glossaryQuery.trim().toLowerCase();
      const filteredGlossary = lib.glossary.filter((item) => {
        const matchesApproach =
          ui.glossaryApproachFilter === "all" || item.approach === ui.glossaryApproachFilter;
        const matchesQuery =
          !qLower ||
          item.term.toLowerCase().includes(qLower) ||
          item.desc.toLowerCase().includes(qLower) ||
          item.approach.toLowerCase().includes(qLower);
        return matchesApproach && matchesQuery;
      });
      const glossaryApproaches = ["Geral", ...approaches.map((a) => a.name)];

      return `
        <main class="container animate-in">
          <div class="back-bar">
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} Voltar à Biblioteca</button>
          </div>
          <h1 class="section-heading" style="margin-top:0">Glossário Descomplicado (${lib.glossary.length} termos)</h1>
          <p class="section-sub">Pesquise termos de qualquer abordagem ou área em linguagem simples.</p>

          <div class="glossary-controls">
            <input
              type="search"
              id="glossary-search"
              class="search-input"
              placeholder="Buscar termo (ex: SATEPSI, reforço negativo, recalque, ZDP, heurística)..."
              value="${escapeHtml(ui.glossaryQuery)}"
            />
            <div class="chip-group">
              <button class="filter-chip ${ui.glossaryApproachFilter === "all" ? "active" : ""}" data-glossary-filter="all">Todos</button>
              ${glossaryApproaches
                .map(
                  (name) => `
                <button class="filter-chip ${ui.glossaryApproachFilter === name ? "active" : ""}" data-glossary-filter="${escapeHtml(name)}">
                  ${escapeHtml(name)}
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="glossary-grid">
            ${
              filteredGlossary.length
                ? filteredGlossary
                    .map(
                      (item) => `
                  <div class="glossary-card">
                    <div class="glossary-top">
                      <h4>${escapeHtml(item.term)}</h4>
                      <span class="badge badge-neutral">${escapeHtml(item.approach)}</span>
                    </div>
                    <p>${escapeHtml(item.desc)}</p>
                  </div>
                `
                    )
                    .join("")
                : `<p style="color:var(--text-muted)">Nenhum termo encontrado para "${escapeHtml(ui.glossaryQuery)}".</p>`
            }
          </div>
        </main>
      `;
    }

    // View C: Inside a selected Area -> Choose: Read All | Specific Theory | Stages (if Dev) | Specific Issue + Depth Toggle (Reduzido vs Completo)
    if (ui.libraryViewMode === "area") {
      const selectedApproach = approaches.find((a) => a.id === ui.libraryApproachId) || approaches[0];
      const areaGuide = (lib.areasById && lib.areasById[selectedApproach.id]) || null;
      const guide = lib.approaches.find((g) => g.id === selectedApproach.id) || areaGuide || lib.approaches[0];
      const isDev = selectedApproach.id === "desenvolvimento";
      const theories = selectedApproach.levels.filter((l) => l.category === "teoria" && l.subGroup !== "fases");
      const stages = selectedApproach.levels.filter((l) => l.subGroup === "fases");
      const issues = selectedApproach.levels.filter((l) => l.category === "problema");
      const allTopics = lib.topics || {};
      const depth = ui.state.libraryDepth === "reduzido" ? "reduzido" : "completo";
      const isFull = depth === "completo";

      const estimateReadTime = (chunks) => {
        const words = chunks.join(" ").trim().split(/\s+/).filter(Boolean).length;
        return Math.max(1, Math.round(words / 185));
      };

      const renderBibliographyFooter = (refs, idAttr) => {
        if (!refs) return "";
        const books = Array.isArray(refs.books) ? refs.books : [];
        const articles = Array.isArray(refs.articles) ? refs.articles : [];
        if (!books.length && !articles.length) return "";
        return `
          <footer ${idAttr ? `id="${idAttr}"` : ""} class="bibliography-footer" style="--accent:${selectedApproach.color}">
            <h3>📚 Referências Bibliográficas (Livros dos Autores &amp; Artigos Reconhecidos)</h3>
            ${
              books.length
                ? `
              <div class="bib-group">
                <h4>📘 Obras Clássicas &amp; Livros de Referência</h4>
                <ul class="bib-list">
                  ${books.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                </ul>
              </div>
            `
                : ""
            }
            ${
              articles.length
                ? `
              <div class="bib-group">
                <h4>📄 Artigos Científicos Reconhecidos &amp; Normativas</h4>
                <ul class="bib-list">
                  ${articles.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
                </ul>
              </div>
            `
                : ""
            }
          </footer>
        `;
      };

      const renderDepthSwitch = () => `
        <div class="depth-toggle-bar" style="--accent:${selectedApproach.color}">
          <div class="depth-toggle-info">
            <strong>${isFull ? "📖 Modo Conteúdo Completo (Manual de Estudo)" : "⚡ Modo Conteúdo Reduzido (Revisão Rápida)"}</strong>
            <span>${
              isFull
                ? "Exibindo epistemologia, autores, conceitos destrinchados em profundidade, metodologia, diagramas, autoavaliação e bibliografia acadêmica."
                : "Exibindo síntese direta, conceitos-chave traduzidos, exemplos e referências para revisão ágil."
            }</span>
          </div>
          <div class="depth-segmented" role="group" aria-label="Profundidade da leitura">
            <button class="depth-btn ${!isFull ? "active" : ""}" data-lib-depth="reduzido">
              ${ICONS.zap} Reduzido
            </button>
            <button class="depth-btn ${isFull ? "active" : ""}" data-lib-depth="completo">
              ${ICONS.bookOpen} Completo
            </button>
          </div>
        </div>
      `;

      let readerContentHtml = "";

      if (ui.libraryReadMode === "all") {
        const extraDiagram = isDev && PQ.DIAGRAMS && PQ.DIAGRAMS.desenvolvimento_fases ? PQ.DIAGRAMS.desenvolvimento_fases : null;
        const areaStudyKey = `area:${selectedApproach.id}`;
        const areaIsStudied = Engine.isTopicStudied(ui.state, areaStudyKey);
        const hasDiagram = Boolean((PQ.DIAGRAMS && PQ.DIAGRAMS[selectedApproach.id]) || extraDiagram);
        const deepConcepts = (areaGuide && areaGuide.deepConcepts) || [];
        const epi = areaGuide && areaGuide.epistemology;
        const meth = areaGuide && areaGuide.methodology;
        const authorsList = (areaGuide && areaGuide.authors) || [];
        const studyQuestions = (areaGuide && areaGuide.studyQuestions) || [];
        const areaRefs = areaGuide && areaGuide.references;

        const readChunks = isFull
          ? [
              guide.summary,
              epi ? `${epi.origin} ${epi.historicalContext} ${epi.objectAndPurpose}` : "",
              authorsList.map((a) => `${a.name} ${a.contribution}`).join(" "),
              deepConcepts.map((c) => `${c.term} ${c.deepAnalysis} ${c.clinicalOrPracticalIllustration || ""}`).join(" "),
              meth ? `${meth.settingAndStance} ${meth.ethicalBoundaries}` : "",
              (areaGuide && areaGuide.critiquesAndDebates) || ""
            ]
          : [guide.summary, deepConcepts.map((c) => `${c.term} ${c.shortPlain}`).join(" ")];
        const readMins = estimateReadTime(readChunks);

        readerContentHtml = `
          <article class="guide-article" style="--accent:${selectedApproach.color}">
            <div class="study-actions-bar">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <button class="btn-studied ${areaIsStudied ? "is-done" : ""}" data-toggle-studied="${areaStudyKey}">
                  ${ICONS.check} ${areaIsStudied ? "Manual estudado ✓" : "Marcar manual como estudado"}
                </button>
                <span class="reading-time-pill">${ICONS.clock} Leitura: ~${readMins} min</span>
              </div>
              <button class="btn btn-secondary" style="padding:7px 13px;font-size:0.83rem" data-save-lib-note="${selectedApproach.id}" data-note-topic-title="${escapeHtml("Resumo: " + selectedApproach.name)}">
                ${ICONS.edit} Salvar anotação no Caderno
              </button>
            </div>

            ${
              isFull
                ? `
              <nav class="toc-bar" aria-label="Sumário rápido do manual">
                <span class="toc-label">Sumário:</span>
                ${epi ? `<button class="toc-link" data-toc-scroll="sec-historia">Epistemologia</button>` : ""}
                ${authorsList.length ? `<button class="toc-link" data-toc-scroll="sec-autores">Autores</button>` : ""}
                ${deepConcepts.length ? `<button class="toc-link" data-toc-scroll="sec-conceitos">Conceitos Aprofundados</button>` : ""}
                ${meth ? `<button class="toc-link" data-toc-scroll="sec-pratica">Metodologia</button>` : ""}
                ${hasDiagram ? `<button class="toc-link" data-toc-scroll="sec-diagrama">Diagrama</button>` : ""}
                <button class="toc-link" data-toc-scroll="sec-aplicacao">Clínica &amp; Mitos</button>
                ${studyQuestions.length ? `<button class="toc-link" data-toc-scroll="sec-questoes">Autoavaliação</button>` : ""}
                ${areaRefs ? `<button class="toc-link" data-toc-scroll="sec-referencias">Referências</button>` : ""}
              </nav>
            `
                : ""
            }

            <blockquote class="guide-quote">“${escapeHtml(guide.tagline)}”</blockquote>
            <p class="library-body" style="max-width:78ch;line-height:1.72">${escapeHtml(guide.summary)}</p>

            ${
              !isFull
                ? `
              <div class="depth-hint-banner">
                <span>⚡ Você está no <strong>Modo Reduzido</strong> (~${readMins} min). Ative o <strong>Modo Completo</strong> para ler epistemologia, obras dos autores, explicação aprofundada de cada conceito, metodologia, diagramas e perguntas de autoavaliação.</span>
                <button class="btn btn-secondary" data-lib-depth="completo">${ICONS.bookOpen} Ver Conteúdo Completo</button>
              </div>
            `
                : ""
            }

            ${
              isFull && epi
                ? `
              <section id="sec-historia" class="extended-section" style="--accent:${selectedApproach.color}">
                <div class="extended-block">
                  <h3>🏛️ Origem, Evolução Histórica &amp; Epistemologia</h3>
                  <p class="extended-p"><strong>Origem e fundação:</strong> ${escapeHtml(epi.origin)}</p>
                  <p class="extended-p"><strong>Evolução histórica:</strong> ${escapeHtml(epi.historicalContext)}</p>
                  <p class="extended-p"><strong>Objeto de estudo e finalidade:</strong> ${escapeHtml(epi.objectAndPurpose)}</p>
                </div>
              </section>
            `
                : ""
            }

            ${
              isFull && authorsList.length
                ? `
              <section id="sec-autores" class="extended-block" style="margin:18px 0">
                <h3>👤 Principais Autores &amp; Obras Fundamentais</h3>
                <div class="author-cards-grid">
                  ${authorsList
                    .map(
                      (au) => `
                    <div class="author-card">
                      <div class="author-card-head">
                        <strong>${escapeHtml(au.name)}</strong>
                        ${au.period ? `<span class="author-period">${escapeHtml(au.period)}</span>` : ""}
                      </div>
                      ${au.landmarkWorks ? `<div class="author-works">📚 ${escapeHtml(au.landmarkWorks)}</div>` : ""}
                      <p>${escapeHtml(au.contribution)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </section>
            `
                : ""
            }

            ${
              deepConcepts.length
                ? isFull
                  ? `
                <section id="sec-conceitos" style="margin:22px 0">
                  <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.22rem">🧠 Conceitos Fundamentais Aprofundados</h3>
                  <p style="margin:0 0 12px;font-size:0.88rem;color:var(--text-secondary)">
                    Explicação detalhada de como cada conceito central opera na teoria, seu contexto autoral e sua manifestação prática.
                  </p>
                  <div class="deep-concepts-stack">
                    ${deepConcepts
                      .map(
                        (c) => `
                      <div class="deep-concept-card">
                        <h4>${escapeHtml(c.term)}</h4>
                        ${c.shortPlain ? `<p class="deep-concept-lead">${escapeHtml(c.shortPlain)}</p>` : ""}
                        <p class="deep-concept-body">${escapeHtml(c.deepAnalysis)}</p>
                        ${
                          c.clinicalOrPracticalIllustration
                            ? `<div class="deep-concept-illus"><strong>💡 Na clínica / na prática:</strong> ${escapeHtml(c.clinicalOrPracticalIllustration)}</div>`
                            : ""
                        }
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </section>
              `
                  : `
                <h3 id="sec-conceitos" style="margin:22px 0 6px;font-size:1.1rem">Conceitos-chave traduzidos</h3>
                <div class="concepts-grid">
                  ${deepConcepts
                    .map(
                      (c) => `
                    <div class="concept-card">
                      <h4>${escapeHtml(c.term)}</h4>
                      <p>${escapeHtml(c.shortPlain)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
                : ""
            }

            ${
              isFull && meth
                ? `
              <section id="sec-pratica" class="extended-block" style="margin:20px 0">
                <h3>🛠️ Metodologia, Setting, Técnicas &amp; Limites Éticos</h3>
                <p class="extended-p">${escapeHtml(meth.settingAndStance)}</p>
                ${
                  meth.coreTechniques && meth.coreTechniques.length
                    ? `
                  <div class="techniques-grid">
                    ${meth.coreTechniques
                      .map(
                        (t) => `
                      <div class="technique-card">
                        <strong>${escapeHtml(t.name)}</strong>
                        <p>${escapeHtml(t.howItWorks)}</p>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                `
                    : ""
                }
                ${meth.ethicalBoundaries ? `<p class="extended-p" style="margin-top:8px"><strong>⚖️ Balizas éticas e de atuação:</strong> ${escapeHtml(meth.ethicalBoundaries)}</p>` : ""}
              </section>
            `
                : ""
            }

            ${
              isFull && PQ.DIAGRAMS && PQ.DIAGRAMS[selectedApproach.id]
                ? `
              <div id="sec-diagrama" class="diagram-card">
                <h3>🗺️ ${escapeHtml(PQ.DIAGRAMS[selectedApproach.id].title)}</h3>
                ${PQ.DIAGRAMS[selectedApproach.id].svg}
                <p class="diagram-caption">${escapeHtml(PQ.DIAGRAMS[selectedApproach.id].caption)}</p>
              </div>
            `
                : ""
            }

            ${
              isFull && extraDiagram
                ? `
              <div class="diagram-card">
                <h3>🌱 ${escapeHtml(extraDiagram.title)}</h3>
                ${extraDiagram.svg}
                <p class="diagram-caption">${escapeHtml(extraDiagram.caption)}</p>
              </div>
            `
                : ""
            }

            ${
              lib.branchesByApproach && lib.branchesByApproach[selectedApproach.id]
                ? `
              <div class="branches-box">
                <h3>🗺️ Principais Teorias &amp; Vertentes dentro de ${escapeHtml(selectedApproach.name)}</h3>
                <div class="branches-grid">
                  ${lib.branchesByApproach[selectedApproach.id]
                    .map(
                      (b) => `
                    <div class="branch-card">
                      <h4>${escapeHtml(b.name)}</h4>
                      <p>${escapeHtml(b.desc)}</p>
                      <button class="branch-play-link" data-lib-topic="${b.levelId}" data-lib-topic-mode="${b.levelId.indexOf("des-fase-") === 0 ? "stages" : "theories"}">
                        Estudar este tema →
                      </button>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            `
                : ""
            }

            <div id="sec-aplicacao" class="everyday-box">
              <h3>💡 ${escapeHtml(guide.everydayExample.title)}</h3>
              <p class="everyday-scenario"><strong>Situação:</strong> ${escapeHtml(guide.everydayExample.scenario)}</p>
              <ul class="everyday-list">
                ${guide.everydayExample.breakdown.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
              </ul>
            </div>

            <div class="two-col-grid">
              <div class="info-panel">
                <h3>🩺 ${escapeHtml(guide.clinicalView.title)}</h3>
                ${guide.clinicalView.items
                  .map(
                    (it) => `
                  <div class="clinical-item">
                    <strong>${escapeHtml(it.label)}</strong>
                    <p>${escapeHtml(it.text)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div class="info-panel">
                <h3>🔎 Mitos vs. Realidade</h3>
                ${guide.myths
                  .map(
                    (m) => `
                  <div class="myth-item">
                    <div><span class="myth-label">Mito:</span> ${escapeHtml(m.myth)}</div>
                    <div style="margin-top:4px"><span class="reality-label">Realidade:</span> ${escapeHtml(m.reality)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            ${
              isFull && areaGuide && areaGuide.critiquesAndDebates
                ? `
              <div class="extended-block" style="margin-top:20px">
                <h3>⚖️ Debates Contemporâneos, Limites &amp; Críticas</h3>
                <p class="extended-p">${escapeHtml(areaGuide.critiquesAndDebates)}</p>
              </div>
            `
                : ""
            }

            ${
              isFull && studyQuestions.length
                ? `
              <section id="sec-questoes" class="study-questions-box">
                <h3>✏️ Perguntas de Autoavaliação &amp; Estudo Ativo</h3>
                <p style="margin:0 0 12px;font-size:0.86rem;color:var(--text-secondary)">
                  Teste sua compreensão explicando com suas próprias palavras — ou clique para responder direto no seu Caderno de Estudos.
                </p>
                <div class="study-q-list">
                  ${studyQuestions
                    .map(
                      (q, idx) => `
                    <div class="study-q-item">
                      <p><strong>${idx + 1}.</strong> ${escapeHtml(q)}</p>
                      <button class="btn btn-secondary" style="padding:6px 11px;font-size:0.78rem;white-space:nowrap" data-save-lib-note="${selectedApproach.id}" data-note-topic-title="${escapeHtml("Autoavaliação (" + selectedApproach.name + ")")}" data-note-topic-body="${escapeHtml("Pergunta: " + q + "\n\nMinha resposta:\n")}">
                        ${ICONS.edit} Responder no Caderno
                      </button>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </section>
            `
                : ""
            }

            ${renderBibliographyFooter(areaRefs, "sec-referencias")}
          </article>
        `;
      } else {
        const list = ui.libraryReadMode === "stages" ? stages : ui.libraryReadMode === "theories" ? theories : issues;
        const modeNoun =
          ui.libraryReadMode === "stages"
            ? "fase do desenvolvimento"
            : ui.libraryReadMode === "theories"
              ? isDev
                ? "teoria / autor"
                : "teoria / vertente"
              : "questão específica";
        const activeTopicLvl = ui.libraryTopicId ? list.find((l) => l.id === ui.libraryTopicId) : null;

        if (activeTopicLvl) {
          const tp = allTopics[activeTopicLvl.id] || null;
          const isStage = activeTopicLvl.subGroup === "fases";
          const topicStudied = Engine.isTopicStudied(ui.state, activeTopicLvl.id);
          const coreConcepts = (tp && tp.coreConcepts) || [];
          const badgeTxt = isStage
            ? "Fase do Ciclo Vital (Papalia & Martorell)"
            : activeTopicLvl.category === "teoria"
              ? "Teoria / Vertente"
              : "Questão Específica";
          const tpReadMins = tp
            ? estimateReadTime(
                isFull
                  ? [
                      tp.summary,
                      tp.context,
                      (tp.deepExplanation || []).join(" "),
                      coreConcepts.map((c) => `${c.term} ${c.deepExplanation}`).join(" "),
                      tp.practice,
                      tp.critiquesOrLimits
                    ]
                  : [tp.summary, (tp.keyPoints || []).join(" "), tp.example]
              )
            : 2;

          readerContentHtml = `
            <div style="margin-bottom:14px">
              <button class="btn btn-ghost" data-lib-clear-topic="1">
                ${ICONS.arrowLeft} Escolher outra ${modeNoun}
              </button>
            </div>
            <article class="topic-reader-card" style="--accent:${selectedApproach.color}">
              <div class="study-actions-bar">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                  <button class="btn-studied ${topicStudied ? "is-done" : ""}" data-toggle-studied="${activeTopicLvl.id}">
                    ${ICONS.check} ${topicStudied ? "Tema estudado ✓" : "Marcar como estudado"}
                  </button>
                  <span class="reading-time-pill">${ICONS.clock} Leitura: ~${tpReadMins} min</span>
                </div>
                <button class="btn btn-secondary" style="padding:7px 13px;font-size:0.83rem" data-save-lib-note="${selectedApproach.id}" data-note-topic-title="${escapeHtml(activeTopicLvl.title)}">
                  ${ICONS.edit} Salvar anotação no Caderno
                </button>
              </div>

              <span class="badge ${activeTopicLvl.category === "teoria" ? "badge-teoria" : "badge-problema"}">
                ${badgeTxt} • ${escapeHtml(selectedApproach.name)}
              </span>
              <h2>${escapeHtml(activeTopicLvl.title)}</h2>

              ${
                isFull && tp
                  ? `
                <nav class="toc-bar" aria-label="Sumário do tema">
                  <span class="toc-label">Sumário:</span>
                  <button class="toc-link" data-toc-scroll="top-contexto">Contexto &amp; Autores</button>
                  <button class="toc-link" data-toc-scroll="top-teoria">Aprofundamento</button>
                  <button class="toc-link" data-toc-scroll="top-conceitos">Conceitos Destrinchados</button>
                  <button class="toc-link" data-toc-scroll="top-pratica">Prática</button>
                  <button class="toc-link" data-toc-scroll="top-limites">Limites</button>
                  <button class="toc-link" data-toc-scroll="top-referencias">Referências</button>
                </nav>
              `
                  : ""
              }

              <p class="library-body" style="max-width:78ch;font-size:1rem;line-height:1.72;color:var(--text)">
                ${escapeHtml(tp ? tp.summary : activeTopicLvl.subtitle)}
              </p>

              ${
                !isFull && tp
                  ? `
                <div class="depth-hint-banner" style="margin:14px 0">
                  <span>⚡ Leitura no <strong>Modo Reduzido</strong> (~${tpReadMins} min). Quer ler o estudo aprofundado (contexto histórico, explicação detalhada de cada conceito, prática e debates)?</span>
                  <button class="btn btn-secondary" data-lib-depth="completo">${ICONS.bookOpen} Ativar Modo Completo</button>
                </div>
              `
                  : ""
              }

              ${
                isFull && tp && tp.context
                  ? `
                <div id="top-contexto" class="extended-block topic-deep-block">
                  <h3>📜 Contexto Histórico, Origem &amp; Autores</h3>
                  <p class="extended-p">${escapeHtml(tp.context)}</p>
                </div>
              `
                  : ""
              }

              ${
                isFull && tp && tp.deepExplanation && tp.deepExplanation.length
                  ? `
                <div id="top-teoria" class="extended-block topic-deep-block">
                  <h3>📖 Aprofundamento Teórico &amp; Conceitual</h3>
                  ${tp.deepExplanation.map((p) => `<p class="extended-p">${escapeHtml(p)}</p>`).join("")}
                </div>
              `
                  : ""
              }

              ${
                coreConcepts.length
                  ? isFull
                    ? `
                  <section id="top-conceitos" style="margin:20px 0">
                    <h3 style="margin:0 0 8px;font-family:var(--font-serif);font-size:1.14rem">🧠 Conceitos Essenciais Destrinchados</h3>
                    <div class="deep-concepts-stack">
                      ${coreConcepts
                        .map(
                          (cc) => `
                        <div class="deep-concept-card">
                          <h4>${escapeHtml(cc.term)}</h4>
                          <p class="deep-concept-lead">${escapeHtml(cc.shortDef)}</p>
                          <p class="deep-concept-body">${escapeHtml(cc.deepExplanation)}</p>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  </section>
                `
                    : `
                  <div class="extended-block topic-deep-block">
                    <h3>🧩 Conceitos-Chave (Resumo)</h3>
                    <div class="tech-terms-grid">
                      ${coreConcepts
                        .map(
                          (cc) => `
                        <div class="tech-term-card">
                          <strong>${escapeHtml(cc.term)}</strong>
                          <p>${escapeHtml(cc.shortDef)}</p>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                  : ""
              }

              ${
                tp && tp.keyPoints && tp.keyPoints.length
                  ? `
                <h3 style="margin:20px 0 8px;font-size:1.05rem">${isFull ? "✅ Síntese dos Pontos-Chave para Revisão" : "Pontos essenciais para entender"}</h3>
                <ul class="topic-keypoints">
                  ${tp.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
                </ul>
              `
                  : ""
              }

              ${
                isFull && tp && tp.practice
                  ? `
                <div id="top-pratica" class="extended-block topic-deep-block">
                  <h3>🩺 Aplicação na Prática &amp; Intervenção</h3>
                  <p class="extended-p">${escapeHtml(tp.practice)}</p>
                </div>
              `
                  : ""
              }

              ${
                tp && tp.example
                  ? `
                <div class="everyday-box" style="margin:18px 0">
                  <h3>💡 Exemplo na prática</h3>
                  <p style="margin:0;font-size:0.93rem;color:var(--text-secondary)">${escapeHtml(tp.example)}</p>
                </div>
              `
                  : ""
              }

              ${
                isFull && tp && tp.critiquesOrLimits
                  ? `
                <div id="top-limites" class="extended-block topic-deep-block">
                  <h3>⚖️ Limites, Cuidados Éticos &amp; Debates</h3>
                  <p class="extended-p">${escapeHtml(tp.critiquesOrLimits)}</p>
                </div>
              `
                  : ""
              }

              ${renderBibliographyFooter(tp && tp.references, "top-referencias")}

              <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px">
                <button class="btn btn-primary" style="background:${selectedApproach.color}" data-start-level="${activeTopicLvl.id}">
                  ${ICONS.play} Praticar este tema no Quiz (15 perguntas)
                </button>
                <button class="btn btn-secondary" data-lib-read-mode="all">
                  ${ICONS.bookOpen} Voltar ao manual completo de ${escapeHtml(selectedApproach.name)}
                </button>
              </div>
            </article>
          `;
        } else {
          readerContentHtml = `
            <p class="section-sub" style="margin-bottom:14px">
              Selecione qual ${modeNoun} de <strong>${escapeHtml(selectedApproach.name)}</strong> você quer ler (${isFull ? "<strong>Modo Completo</strong> ativo" : "<strong>Modo Reduzido</strong> ativo"}):
            </p>
            <div class="topic-picker-grid" style="--accent:${selectedApproach.color}">
              ${list
                .map((lvl) => {
                  const done = Engine.isTopicStudied(ui.state, lvl.id);
                  return `
                <button class="topic-pick-card" data-lib-topic="${lvl.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%">
                    <span class="badge ${lvl.category === "teoria" ? "badge-teoria" : "badge-problema"}">
                      ${lvl.subGroup === "fases" ? "Fase (Papalia)" : lvl.category === "teoria" ? "Teoria" : "Questão Específica"}
                    </span>
                    ${done ? `<span style="font-size:0.75rem;font-weight:800;color:var(--success)">✓ Estudado</span>` : ""}
                  </div>
                  <h4>${escapeHtml(lvl.title)}</h4>
                  <p>${escapeHtml(lvl.subtitle)}</p>
                  <span style="font-size:0.8rem;font-weight:700;color:${selectedApproach.color};margin-top:4px;display:inline-flex;align-items:center;gap:4px">
                    ${isFull ? "Ler estudo completo" : "Ler resumo rápido"} ${ICONS.arrowRight}
                  </span>
                </button>
              `;
                })
                .join("")}
            </div>
          `;
        }
      }

      const areaProg = Engine.getAreaStudyProgress(selectedApproach.id, ui.state);

      return `
        <main class="container animate-in">
          <div class="back-bar">
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} Todas as Áreas da Biblioteca</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-secondary" data-start-flashcards="${selectedApproach.id}">
                🗂️ Flashcards de ${escapeHtml(selectedApproach.name)}
              </button>
              <button class="btn btn-primary" style="background:${selectedApproach.color}" data-practice-approach="${selectedApproach.id}">
                ${ICONS.play} Ir para os níveis
              </button>
            </div>
          </div>

          <section class="selected-area-hero" style="--accent:${selectedApproach.color}">
            <div class="approach-title-wrap">
              <div class="approach-icon-badge" style="background:${selectedApproach.color}">
                ${ICONS[selectedApproach.icon] || ICONS.brain}
              </div>
              <div style="flex:1">
                <h1 style="font-family:var(--font-serif);margin:0;font-size:1.55rem">${escapeHtml(selectedApproach.fullName)}</h1>
                <div class="approach-founders" style="margin-top:4px">Referências: ${escapeHtml(selectedApproach.founders)}</div>
                <div style="display:flex;align-items:center;gap:10px;margin-top:8px;max-width:340px">
                  <div class="mini-progress" style="flex:1"><div class="mini-progress-fill" style="width:${areaProg.pct}%;--accent:${selectedApproach.color}"></div></div>
                  <span style="font-size:0.77rem;font-weight:700;color:var(--text-secondary)">${areaProg.done}/${areaProg.total} estudados (${areaProg.pct}%)</span>
                </div>
              </div>
            </div>
          </section>

          ${renderDepthSwitch()}

          <div class="read-mode-tabs" style="--accent:${selectedApproach.color}" role="tablist">
            <button class="read-mode-btn ${ui.libraryReadMode === "all" ? "active" : ""}" data-lib-read-mode="all">
              ${ICONS.bookOpen} Ler Tudo (Guia da Área)
            </button>
            <button class="read-mode-btn ${ui.libraryReadMode === "theories" ? "active" : ""}" data-lib-read-mode="theories">
              ${ICONS.layers} ${isDev ? "Teorias por Autor" : "Teorias &amp; Vertentes"} (${theories.length})
            </button>
            ${
              stages.length > 0
                ? `
              <button class="read-mode-btn ${ui.libraryReadMode === "stages" ? "active" : ""}" data-lib-read-mode="stages">
                ${ICONS.sprout} Fases — Papalia (${stages.length})
              </button>
            `
                : ""
            }
            <button class="read-mode-btn ${ui.libraryReadMode === "issues" ? "active" : ""}" data-lib-read-mode="issues">
              ${ICONS.target} Questões Específicas (${issues.length})
            </button>
          </div>

          ${readerContentHtml}
        </main>
      `;
    }

    // View D: Clean Icon-First Library Hub organized into 4 macro-groups + global depth toggle
    const depthHub = ui.state.libraryDepth === "reduzido" ? "reduzido" : "completo";
    const isFullHub = depthHub === "completo";

    const renderLibAreaCards = (list) =>
      list
        .map((a) => {
          const theoriesCount = a.levels.filter((l) => l.category === "teoria" && l.subGroup !== "fases").length;
          const stagesCount = a.levels.filter((l) => l.subGroup === "fases").length;
          const issuesCount = a.levels.filter((l) => l.category === "problema").length;
          const prog = Engine.getAreaStudyProgress(a.id, ui.state);
          return `
            <button class="area-card" style="--accent:${a.color}" data-open-library="${a.id}">
              <div class="area-card-head">
                <div class="area-icon-lg">${ICONS[a.icon] || ICONS.brain}</div>
                <span class="badge badge-neutral">${prog.done}/${prog.total} estudados</span>
              </div>
              <div>
                <h3>${escapeHtml(a.name)}</h3>
                <p style="margin-top:4px">${escapeHtml(a.shortDesc)}</p>
              </div>
              <div class="area-pills">
                <span class="area-pill">${ICONS.bookOpen} ${theoriesCount} ${theoriesCount === 1 ? "Teoria" : "Teorias"}</span>
                ${stagesCount > 0 ? `<span class="area-pill">${ICONS.sprout} ${stagesCount} Fases</span>` : ""}
                <span class="area-pill">${ICONS.target} ${issuesCount} ${issuesCount === 1 ? "Questão" : "Questões"}</span>
              </div>
              <div>
                <div class="mini-progress" style="margin-bottom:8px">
                  <div class="mini-progress-fill" style="width:${prog.pct}%;--accent:${a.color}"></div>
                </div>
                <div class="area-card-foot">
                  <span>${prog.pct}% concluído</span>
                  <span class="open-cue">Estudar ${ICONS.arrowRight}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("");

    return `
      <main class="container animate-in">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;margin-bottom:14px">
          <div>
            <h1 class="section-heading" style="margin:0 0 4px">Biblioteca &amp; Guia de Estudos</h1>
            <p class="section-sub" style="margin:0">
              Alterne entre <strong>Conteúdo Reduzido</strong> (revisão ágil) e <strong>Conteúdo Completo</strong> (estudo aprofundado) em todas as ${approaches.length} áreas e suas teorias.
            </p>
          </div>
          <div class="depth-segmented" role="group" aria-label="Profundidade padrão da biblioteca">
            <button class="depth-btn ${!isFullHub ? "active" : ""}" data-lib-depth="reduzido">
              ${ICONS.zap} Conteúdo Reduzido
            </button>
            <button class="depth-btn ${isFullHub ? "active" : ""}" data-lib-depth="completo">
              ${ICONS.bookOpen} Conteúdo Completo
            </button>
          </div>
        </div>

        <section class="library-shortcuts">
          <button class="shortcut-card" data-action="toggle-lib-intro">
            <div class="shortcut-icon">${ICONS.bookOpen}</div>
            <div>
              <strong>Novo na Psicologia? Comece aqui</strong>
              <span>${ui.libraryIntroOpen ? "Ocultar introdução" : "Entenda a metáfora das lentes em 1 minuto"}</span>
            </div>
          </button>

          <button class="shortcut-card" data-lib-mode="comparator">
            <div class="shortcut-icon">${ICONS.columns}</div>
            <div>
              <strong>Comparador: 1 Situação, 6 Olhares</strong>
              <span>Veja como cada abordagem lê o mesmo caso</span>
            </div>
          </button>

          <button class="shortcut-card" data-lib-mode="glossary">
            <div class="shortcut-icon">${ICONS.search}</div>
            <div>
              <strong>Glossário Descomplicado</strong>
              <span>${lib.glossary.length} termos explicados em linguagem simples</span>
            </div>
          </button>
        </section>

        ${
          ui.libraryIntroOpen
            ? `
          <section class="library-hero animate-in">
            <span class="badge badge-teoria" style="margin-bottom:10px">Introdução para iniciantes</span>
            <h2 style="font-family:var(--font-serif);margin:0 0 10px">${escapeHtml(lib.intro.title)}</h2>
            <p class="library-lead">${escapeHtml(lib.intro.lead)}</p>
            ${lib.intro.paragraphs.map((p) => `<p class="library-body">${escapeHtml(p)}</p>`).join("")}
            <div class="tips-grid">
              ${lib.intro.quickTips
                .map(
                  (t) => `
                <div class="tip-card">
                  <h4>${escapeHtml(t.title)}</h4>
                  <p>${escapeHtml(t.text)}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </section>
        `
            : ""
        }

        ${AREA_GROUPS.map((g) => {
          const groupAreas = approaches.filter((a) => a.group === g.id);
          if (!groupAreas.length) return "";
          return `
            <div class="area-group-title">${ICONS[g.icon] || ICONS.layers} ${escapeHtml(g.title)} (${groupAreas.length})</div>
            <section class="area-grid">${renderLibAreaCards(groupAreas)}</section>
          `;
        }).join("")}
      </main>
    `;
  }

  /* ========================================================================
     Render: Profile & Dedicated Avatar Selection Screen
     ======================================================================== */
  function renderAvatarPicker() {
    const st = ui.state;
    return `
      <main class="container animate-in">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="profile">${ICONS.arrowLeft} Voltar ao Perfil</button>
          <span class="badge badge-adaptive">Avatar atual: ${escapeHtml(st.profile.avatar)}</span>
        </div>
        <h1 class="section-heading" style="margin-top:0">Escolha seu Ícone de Perfil</h1>
        <p class="section-sub">Selecione um dos ${Engine.AVATARS.length} ícones temáticos abaixo para personalizar sua conta.</p>

        ${Engine.AVATAR_CATEGORIES.map(
          (cat) => `
          <section class="avatar-category-block">
            <h3>${escapeHtml(cat.label)}</h3>
            <div class="avatar-gallery-grid">
              ${cat.icons
                .map(
                  (av) => `
                <button class="avatar-tile-lg ${st.profile.avatar === av ? "active" : ""}" data-set-avatar="${av}" title="Selecionar ${av}">
                  ${av}
                </button>
              `
                )
                .join("")}
            </div>
          </section>
        `
        ).join("")}
      </main>
    `;
  }

  function renderProfile() {
    const st = ui.state;
    const pLvl = Engine.getPlayerLevel(st.xp || 0);
    const adaptive = Engine.getAdaptiveProfile(st, null, 15);
    const accuracy = st.totalAnswered ? Math.round((st.totalCorrect / st.totalAnswered) * 100) : 0;
    const unlockedSet = new Set(st.achievements || []);
    const completedLevels = Engine.countCompletedLevels(st);

    let totalStars = 0;
    let maxStars = 0;
    let totalLevels = 0;
    const approachSummaries = (PQ.APPROACHES || []).map((approach) => {
      let stars = 0;
      let doneLevels = 0;
      const possibleStars = approach.levels.length * 3;
      totalLevels += approach.levels.length;
      for (const lvl of approach.levels) {
        const ls = Engine.getLevelStats(lvl.id, st);
        stars += ls.stars;
        if (ls.plays > 0) doneLevels += 1;
      }
      totalStars += stars;
      maxStars += possibleStars;
      return {
        approach,
        stars,
        possibleStars,
        doneLevels,
        totalLevels: approach.levels.length,
        pct: possibleStars ? Math.round((stars / possibleStars) * 100) : 0
      };
    });

    return `
      <main class="container animate-in">
        <section class="profile-hero">
          <button class="avatar-trigger-btn" data-nav="avatar-picker" title="Clique para trocar seu ícone de perfil" aria-label="Trocar ícone de perfil">
            ${escapeHtml(st.profile.avatar)}
            <span class="avatar-edit-pill">${ICONS.edit}</span>
          </button>

          <div>
            <span class="badge badge-adaptive" style="margin-bottom:6px">
              Nível ${pLvl.level} • ${pLvl.rank.badge} ${pLvl.rank.title}
            </span>
            <h1 style="font-family:var(--font-serif);margin:0 0 4px;font-size:1.6rem">${escapeHtml(st.profile.name)}</h1>

            <div class="name-input-row">
              <input id="profile-name-input" class="name-input" type="text" maxlength="32" value="${escapeHtml(st.profile.name)}" placeholder="Seu nome" />
              <button class="btn btn-secondary" style="padding:8px 14px;font-size:0.84rem" data-action="save-name">Salvar nome</button>
              <button class="btn btn-ghost" style="padding:8px 12px;font-size:0.82rem" data-nav="avatar-picker">Trocar ícone</button>
            </div>
          </div>

          <div class="level-xp-panel" style="min-width:230px">
            <div class="level-xp-top">
              <span class="level-pill">⚡ ${st.xp} XP</span>
              <span style="font-size:0.78rem;color:var(--text-muted)">${pLvl.progressPct}%</span>
            </div>
            <div class="mini-progress" style="height:8px">
              <div class="mini-progress-fill" style="width:${pLvl.progressPct}%;--accent:var(--primary)"></div>
            </div>
            <div style="font-size:0.77rem;color:var(--text-secondary);margin-top:8px">
              Faltam <strong>${pLvl.xpToNext} XP</strong> para o Nível ${pLvl.level + 1}
            </div>
          </div>
        </section>

        <section class="profile-grid">
          <div class="profile-card">
            <span class="profile-label">Taxa de Acerto Geral</span>
            <div class="profile-big">${accuracy}%</div>
            <span class="profile-label">${st.totalCorrect || 0} acertos em ${st.totalAnswered || 0} respostas</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">Níveis Concluídos</span>
            <div class="profile-big">${completedLevels}/${totalLevels}</div>
            <span class="profile-label">${Object.keys(st.cases || {}).length}/${(PQ.CLINICAL_CASES || []).length} casos clínicos finalizados</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">Estrelas Conquistadas</span>
            <div class="profile-big">★ ${totalStars}/${maxStars}</div>
            <span class="profile-label">${st.examsCompleted || 0} simulado(s) personalizado(s)</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">Ofensiva &amp; Conquistas</span>
            <div class="profile-big">🏆 ${unlockedSet.size}/${Engine.ACHIEVEMENTS.length}</div>
            <span class="profile-label">Sequência atual: 🔥 ${st.streak || 0} dia(s)</span>
          </div>
        </section>

        <section class="difficulty-bar">
          <div class="difficulty-info">
            <strong>🎯 Calibração de Dificuldade: ${adaptive.label}</strong>
            <span>
              Iniciante (Nv. 1–2): 60% Fácil • Intermediário (Nv. 3–5): 50% Médio • Avançado (Nv. 6+ ou 82%+): 55% Difícil.
            </span>
          </div>
          <div class="category-toggle">
            <button class="cat-btn ${st.difficultyMode === "adaptativo" ? "active" : ""}" data-set-diff="adaptativo">Adaptativo</button>
            <button class="cat-btn ${st.difficultyMode === "facil" ? "active" : ""}" data-set-diff="facil">Fácil</button>
            <button class="cat-btn ${st.difficultyMode === "medio" ? "active" : ""}" data-set-diff="medio">Médio</button>
            <button class="cat-btn ${st.difficultyMode === "dificil" ? "active" : ""}" data-set-diff="dificil">Difícil</button>
          </div>
        </section>

        <h2 class="section-heading">🏆 Conquistas &amp; Medalhas (${unlockedSet.size}/${Engine.ACHIEVEMENTS.length})</h2>
        <div class="achievements-grid">
          ${Engine.ACHIEVEMENTS.map((ach) => {
            const isUnlocked = unlockedSet.has(ach.id);
            return `
              <div class="ach-card ${isUnlocked ? "unlocked" : "locked"}">
                <div class="ach-icon">${ach.icon}</div>
                <div>
                  <h4>${escapeHtml(ach.title)} ${isUnlocked ? "✓" : ""}</h4>
                  <p>${escapeHtml(ach.desc)}</p>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <h2 class="section-heading" style="font-size:1.28rem">Progresso por Área (${(PQ.APPROACHES || []).length} Áreas)</h2>
        <div class="approach-progress-list">
          ${approachSummaries
            .map(
              (item) => `
            <div class="approach-prog-row">
              <div class="approach-prog-top">
                <strong>
                  <span class="dot" style="background:${item.approach.color};margin-right:6px"></span>
                  ${escapeHtml(item.approach.fullName)}
                </strong>
                <span style="font-size:0.84rem;color:var(--text-secondary)">
                  ${item.doneLevels}/${item.totalLevels} níveis • ★ ${item.stars}/${item.possibleStars}
                </span>
              </div>
              <div class="mini-progress">
                <div class="mini-progress-fill" style="width:${item.pct}%;--accent:${item.approach.color}"></div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        <div style="margin-top:32px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <button class="btn btn-secondary" data-action="toggle-sound">
            ${st.soundEnabled !== false ? ICONS.volumeOn : ICONS.volumeOff}
            Efeitos sonoros: ${st.soundEnabled !== false ? "Ligados" : "Desligados"}
          </button>
          <button class="btn btn-danger-outline" data-action="reset-progress">
            Zerar todo o progresso salvo
          </button>
        </div>
      </main>
    `;
  }

  /* ========================================================================
     Render: Global Search Modal (Ctrl + K)
     ======================================================================== */
  function renderSearchModal() {
    const root = document.getElementById("search-modal-root");
    if (!root) return;
    if (!ui.searchOpen) {
      root.innerHTML = "";
      return;
    }

    const q = ui.searchQuery || "";
    const results = Engine.globalSearch(q, ui.state);
    const totalHits =
      results.levels.length + results.library.length + results.cases.length + results.glossary.length + results.notes.length;

    root.innerHTML = `
      <div class="search-overlay" data-action="close-search-bg">
        <div class="search-modal" role="dialog" aria-modal="true" aria-label="Busca Global">
          <div class="search-modal-head">
            ${ICONS.search}
            <input
              id="global-search-input"
              class="search-modal-input"
              type="search"
              placeholder="Buscar níveis, autores, transtornos, biblioteca, casos ou anotações..."
              value="${escapeHtml(q)}"
            />
            <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.78rem" data-action="close-search">Esc</button>
          </div>
          <div class="search-modal-body">
            ${
              q.trim().length < 2
                ? `<p style="margin:6px 0;color:var(--text-secondary);font-size:0.88rem">
                    Digite pelo menos 2 letras. Experimente buscar: <strong>Vygotsky</strong>, <strong>TOC</strong>, <strong>SATEPSI</strong>, <strong>Burnout</strong>, <strong>Lacan</strong> ou <strong>SUS</strong>.
                  </p>`
                : totalHits === 0
                ? `<p style="margin:6px 0;color:var(--text-muted);font-size:0.9rem">Nenhum resultado encontrado para "${escapeHtml(q)}".</p>`
                : `
                ${
                  results.levels.length
                    ? `<div>
                        <p class="search-group-title">🎮 Níveis para Jogar (${results.levels.length})</p>
                        ${results.levels
                          .map(
                            (l) => `
                          <button class="search-result-item" data-search-level="${l.levelId}">
                            <div>
                              <strong>${escapeHtml(l.title)}</strong>
                              <span>${escapeHtml(l.areaName)} • ${escapeHtml(l.subtitle)}</span>
                            </div>
                            <span class="badge" style="background:${l.color}1f;color:${l.color}">Jogar →</span>
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
                ${
                  results.library.length
                    ? `<div>
                        <p class="search-group-title">📖 Biblioteca (${results.library.length})</p>
                        ${results.library
                          .map(
                            (it) => `
                          <button class="search-result-item" data-search-lib-area="${it.areaId}" data-search-lib-topic="${it.levelId || ""}" data-search-lib-mode="${it.readMode || "all"}">
                            <div>
                              <strong>${escapeHtml(it.title)}</strong>
                              <span>${escapeHtml(it.subtitle)}</span>
                            </div>
                            <span class="badge badge-neutral">${escapeHtml(it.tag)}</span>
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
                ${
                  results.cases.length
                    ? `<div>
                        <p class="search-group-title">🩺 Casos Clínicos (${results.cases.length})</p>
                        ${results.cases
                          .map(
                            (c) => `
                          <button class="search-result-item" data-search-case="${c.id}">
                            <div>
                              <strong>${c.patientEmoji} ${escapeHtml(c.title)}</strong>
                              <span>${escapeHtml(c.approachName)} • ${escapeHtml(c.patientName)}</span>
                            </div>
                            <span class="badge badge-neutral">Simular →</span>
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
                ${
                  results.glossary.length
                    ? `<div>
                        <p class="search-group-title">🔎 Glossário (${results.glossary.length})</p>
                        ${results.glossary
                          .map(
                            (g) => `
                          <button class="search-result-item" data-search-glossary="${escapeHtml(g.term)}">
                            <div>
                              <strong>${escapeHtml(g.term)}</strong>
                              <span>${escapeHtml(g.desc)}</span>
                            </div>
                            <span class="badge badge-neutral">${escapeHtml(g.approach)}</span>
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
                ${
                  results.notes.length
                    ? `<div>
                        <p class="search-group-title">📝 Suas Anotações (${results.notes.length})</p>
                        ${results.notes
                          .map(
                            (n) => `
                          <button class="search-result-item" data-search-note="${n.id}">
                            <div>
                              <strong>${escapeHtml(n.title)}</strong>
                              <span>${escapeHtml(n.body.slice(0, 90))}</span>
                            </div>
                            <span class="badge badge-neutral">Caderno →</span>
                          </button>
                        `
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              `
            }
          </div>
        </div>
      </div>
    `;

    const inp = document.getElementById("global-search-input");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
      inp.addEventListener("input", (e) => {
        ui.searchQuery = e.target.value;
        renderSearchModal();
      });
    }
  }

  /* ========================================================================
     Master Render & Events
     ======================================================================== */
  function render() {
    applySettings();
    const root = document.getElementById("app");
    if (!root) return;

    let bodyHtml = "";
    if (ui.view === "quiz" && ui.quiz) bodyHtml = renderQuiz();
    else if (ui.view === "results") bodyHtml = renderResults();
    else if (ui.view === "case-play") bodyHtml = renderCasePlay();
    else if (ui.view === "minigame-play") bodyHtml = renderMinigamePlay();
    else if (ui.view === "lightning-play") bodyHtml = renderLightningPlay();
    else if (ui.view === "flashcards-play") bodyHtml = renderFlashcardsPlay();
    else if (ui.view === "trails") bodyHtml = renderTrails();
    else if (ui.view === "modes") bodyHtml = renderModesHub();
    else if (ui.view === "notebook") bodyHtml = renderNotebook();
    else if (ui.view === "exam-setup") bodyHtml = renderExamSetup();
    else if (ui.view === "library") bodyHtml = renderLibrary();
    else if (ui.view === "avatar-picker") bodyHtml = renderAvatarPicker();
    else if (ui.view === "profile") bodyHtml = renderProfile();
    else bodyHtml = renderHome();

    root.innerHTML = renderTopbar() + bodyHtml + renderBottomNav();
    renderSearchModal();

    const lgSelect = document.getElementById("lightning-area-select");
    if (lgSelect) {
      lgSelect.addEventListener("change", (e) => {
        ui.lightningAreaId = e.target.value;
        render();
      });
    }

    const fcSelect = document.getElementById("flashcard-area-select");
    if (fcSelect) {
      fcSelect.addEventListener("change", (e) => {
        ui.flashcardAreaId = e.target.value;
        render();
      });
    }

    const searchInput = document.getElementById("glossary-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        const caret = e.target.selectionStart;
        ui.glossaryQuery = val;
        render();
        const nextInput = document.getElementById("glossary-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(caret, caret);
        }
      });
    }
  }

  document.addEventListener("click", (e) => {
    // Close search modal if clicking directly on dark backdrop
    if (e.target && e.target.getAttribute && e.target.getAttribute("data-action") === "close-search-bg") {
      ui.searchOpen = false;
      renderSearchModal();
      return;
    }

    const target = e.target.closest(
      "[data-action], [data-nav], [data-filter-group], [data-select-trail-area], [data-filter-cat], [data-set-diff], [data-start-level], [data-open-library], [data-lib-mode], [data-lib-read-mode], [data-lib-depth], [data-lib-topic], [data-lib-clear-topic], [data-toggle-studied], [data-save-lib-note], [data-toc-scroll], [data-start-lightning], [data-lightning-opt], [data-lightning-tf], [data-start-flashcards], [data-fc-flip], [data-fc-rate], [data-fc-open-lib], [data-select-option], [data-select-tf], [data-quiz-match-side], [data-review-filter], [data-practice-approach], [data-select-case], [data-glossary-filter], [data-start-case], [data-case-option], [data-start-match], [data-match-side], [data-mg-answer], [data-mg-tf], [data-set-avatar], [data-toggle-fav], [data-notebook-tab], [data-fav-filter], [data-note-filter], [data-edit-note], [data-delete-note], [data-exam-area], [data-exam-preset], [data-exam-count], [data-exam-diff], [data-exam-timer], [data-exam-proof], [data-case-filter], [data-search-level], [data-search-lib-area], [data-search-case], [data-search-glossary], [data-search-note]"
    );
    if (!target) return;

    const action = target.getAttribute("data-action");
    if (action === "open-search") {
      withLoading(Loader.loadForSearch(), "Carregando busca...").then(() => {
        ui.searchOpen = true;
        renderSearchModal();
      });
      return;
    }
    if (action === "close-search") {
      ui.searchOpen = false;
      renderSearchModal();
      return;
    }
    if (action === "start-fav-run") {
      startFavoritesReview();
      return;
    }
    if (action === "launch-exam") {
      startCustomExam();
      return;
    }
    if (action === "save-note") {
      const titleEl = document.getElementById("note-title-input");
      const bodyEl = document.getElementById("note-body-input");
      const areaEl = document.getElementById("note-area-select");
      const title = titleEl ? titleEl.value.trim() : "";
      const body = bodyEl ? bodyEl.value.trim() : "";
      if (!title && !body) return;
      const res = Engine.saveNote(ui.state, {
        id: ui.editingNoteId,
        title: title || "Anotação sem título",
        body,
        areaId: areaEl ? areaEl.value : "geral"
      });
      ui.editingNoteId = null;
      ui.noteDraft = null;
      Sound.match();
      showAchievementToasts(res.newAchievements);
      render();
      return;
    }
    if (action === "cancel-note-edit") {
      ui.editingNoteId = null;
      ui.noteDraft = null;
      render();
      return;
    }
    if (action === "exit-lightning") {
      clearLightningTimer();
      ui.activeLightning = null;
      ui.view = "modes";
      render();
      return;
    }
    if (action === "trails-back") {
      ui.activeTrailApproachId = null;
      ui.selectedCategoryFilter = "all";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (action === "toggle-lib-intro") {
      ui.libraryIntroOpen = !ui.libraryIntroOpen;
      render();
      return;
    }
    if (action === "toggle-theme") {
      ui.state.theme = ui.state.theme === "dark" ? "light" : "dark";
      Engine.saveState(ui.state);
      render();
      return;
    }
    if (action === "toggle-sound") {
      ui.state.soundEnabled = ui.state.soundEnabled === false;
      Engine.saveState(ui.state);
      render();
      if (ui.state.soundEnabled) Sound.match();
      return;
    }
    if (action === "start-daily") {
      startDailyChallenge();
      return;
    }
    if (action === "start-srs-due") {
      startSrsReview(false);
      return;
    }
    if (action === "start-srs-all") {
      startSrsReview(true);
      return;
    }
    if (action === "start-whosaid") {
      startWhoSaidIt();
      return;
    }
    if (action === "start-truemyth") {
      startTrueOrMyth(ui.tfTagFilter);
      return;
    }
    if (action === "exit-quiz") {
      clearExamTimer();
      ui.quiz = null;
      ui.view = "trails";
      render();
      return;
    }
    if (action === "next-question") {
      nextQuestion();
      return;
    }
    if (action === "next-case-turn") {
      nextCaseTurn();
      return;
    }
    if (action === "next-mg") {
      nextMinigameItem();
      return;
    }
    if (action === "save-name") {
      const inp = document.getElementById("profile-name-input");
      if (inp && inp.value.trim()) {
        ui.state.profile.name = inp.value.trim().slice(0, 32);
        Engine.saveState(ui.state);
        Sound.match();
        render();
      }
      return;
    }
    if (action === "reset-progress") {
      if (window.confirm("Tem certeza que deseja zerar XP, nível, conquistas, caderno de erros e histórico?")) {
        const theme = ui.state.theme;
        const sound = ui.state.soundEnabled;
        ui.state = Engine.resetProgress();
        ui.state.theme = theme;
        ui.state.soundEnabled = sound;
        Engine.saveState(ui.state);
        render();
      }
      return;
    }

    const nav = target.getAttribute("data-nav");
    if (nav) {
      clearExamTimer();
      clearLightningTimer();
      ui.quiz = null;
      ui.activeCase = null;
      ui.activeMinigame = null;
      ui.activeLightning = null;
      ui.activeFlashcards = null;
      if (nav === "trails") {
        ui.activeTrailApproachId = null;
        ui.selectedCategoryFilter = "all";
        ui.view = nav;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (nav === "library") {
        withLoading(Loader.loadLibraryCore(), "Abrindo Biblioteca...").then(() => {
          ui.libraryViewMode = "hub";
          ui.libraryTopicId = null;
          ui.view = "library";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        return;
      }
      if (nav === "modes") {
        withLoading(Promise.all([Loader.loadModesAndInteractive(), Loader.loadLibraryFull()]), "Carregando Modos & Flashcards...").then(() => {
          ui.view = "modes";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        return;
      }
      if (nav === "notebook") {
        withLoading(Loader.loadAllQuestions(), "Abrindo Caderno de Estudos...").then(() => {
          ui.view = "notebook";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        return;
      }
      ui.view = nav;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const groupF = target.getAttribute("data-filter-group");
    if (groupF) {
      ui.selectedGroupFilter = groupF;
      render();
      return;
    }

    const trailArea = target.getAttribute("data-select-trail-area");
    if (trailArea) {
      ui.activeTrailApproachId = trailArea;
      ui.selectedCategoryFilter = "all";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const catF = target.getAttribute("data-filter-cat");
    if (catF) {
      ui.selectedCategoryFilter = catF;
      render();
      return;
    }

    const setDiff = target.getAttribute("data-set-diff");
    if (setDiff) {
      ui.state.difficultyMode = setDiff;
      Engine.saveState(ui.state);
      render();
      return;
    }

    const startLvl = target.getAttribute("data-start-level");
    if (startLvl) {
      startLevel(startLvl);
      return;
    }

    const openLib = target.getAttribute("data-open-library");
    if (openLib) {
      withLoading(Loader.loadLibraryArea(openLib), "Abrindo manual na Biblioteca...").then(() => {
        const readRes = Engine.recordLibraryAreaRead(ui.state, openLib);
        showAchievementToasts(readRes.newAchievements);
        ui.libraryApproachId = openLib;
        ui.libraryViewMode = "area";
        ui.libraryReadMode = "all";
        ui.libraryTopicId = null;
        ui.view = "library";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    const toggleStudied = target.getAttribute("data-toggle-studied");
    if (toggleStudied) {
      const res = Engine.toggleStudiedTopic(ui.state, toggleStudied);
      if (res.studied) Sound.match();
      showAchievementToasts(res.newAchievements);
      render();
      return;
    }

    const saveLibNoteArea = target.getAttribute("data-save-lib-note");
    if (saveLibNoteArea) {
      const topicTitle = target.getAttribute("data-note-topic-title") || "";
      const topicBody = target.getAttribute("data-note-topic-body") || "";
      ui.noteDraft = {
        areaId: saveLibNoteArea,
        title: topicTitle,
        body: topicBody
      };
      ui.editingNoteId = null;
      ui.notebookTab = "notes";
      ui.view = "notebook";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      const bodyInp = document.getElementById("note-body-input");
      if (bodyInp) bodyInp.focus();
      return;
    }

    const tocId = target.getAttribute("data-toc-scroll");
    if (tocId) {
      const el = document.getElementById(tocId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const startLg = target.getAttribute("data-start-lightning");
    if (startLg) {
      startLightning(startLg);
      return;
    }

    const lgOpt = target.getAttribute("data-lightning-opt");
    if (lgOpt !== null) {
      handleLightningAnswer(Number(lgOpt));
      return;
    }

    const lgTf = target.getAttribute("data-lightning-tf");
    if (lgTf !== null) {
      handleLightningAnswer(lgTf === "true");
      return;
    }

    const startFc = target.getAttribute("data-start-flashcards");
    if (startFc) {
      startFlashcards(startFc);
      return;
    }

    if (target.hasAttribute("data-fc-flip")) {
      flipFlashcard();
      return;
    }

    const fcRate = target.getAttribute("data-fc-rate");
    if (fcRate) {
      rateFlashcard(fcRate);
      return;
    }

    const fcLibArea = target.getAttribute("data-fc-open-lib");
    if (fcLibArea) {
      const tId = target.getAttribute("data-fc-lib-topic") || null;
      const rMode = target.getAttribute("data-fc-lib-mode") || "all";
      withLoading(Loader.loadLibraryFull(), "Abrindo tema na Biblioteca...").then(() => {
        ui.activeFlashcards = null;
        ui.libraryApproachId = fcLibArea;
        ui.libraryViewMode = "area";
        ui.libraryReadMode = tId ? rMode : "all";
        ui.libraryTopicId = tId || null;
        ui.view = "library";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    const libMode = target.getAttribute("data-lib-mode");
    if (libMode) {
      ui.libraryViewMode = libMode;
      ui.libraryTopicId = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const libReadMode = target.getAttribute("data-lib-read-mode");
    if (libReadMode) {
      ui.libraryReadMode = libReadMode;
      ui.libraryTopicId = null;
      render();
      return;
    }

    const libDepth = target.getAttribute("data-lib-depth");
    if (libDepth) {
      ui.state.libraryDepth = libDepth === "reduzido" ? "reduzido" : "completo";
      Engine.saveState(ui.state);
      render();
      return;
    }

    const libTopic = target.getAttribute("data-lib-topic");
    if (libTopic) {
      const forcedMode = target.getAttribute("data-lib-topic-mode");
      if (forcedMode) ui.libraryReadMode = forcedMode;
      ui.libraryTopicId = libTopic;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target.hasAttribute("data-lib-clear-topic")) {
      ui.libraryTopicId = null;
      render();
      return;
    }

    const selectOpt = target.getAttribute("data-select-option");
    if (selectOpt !== null) {
      selectAnswer(Number(selectOpt));
      return;
    }

    const selectTf = target.getAttribute("data-select-tf");
    if (selectTf !== null) {
      selectAnswer(selectTf === "true");
      return;
    }

    const quizMatchSide = target.getAttribute("data-quiz-match-side");
    if (quizMatchSide) {
      handleQuizMatchClick(quizMatchSide, Number(target.getAttribute("data-quiz-match-idx")));
      return;
    }

    const revF = target.getAttribute("data-review-filter");
    if (revF) {
      ui.reviewOnlyMissed = revF === "missed";
      render();
      return;
    }

    const pracApp = target.getAttribute("data-practice-approach");
    if (pracApp) {
      ui.activeTrailApproachId = pracApp;
      ui.selectedCategoryFilter = "all";
      ui.view = "trails";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const selCase = target.getAttribute("data-select-case");
    if (selCase) {
      ui.comparatorCaseId = selCase;
      render();
      return;
    }

    const glosF = target.getAttribute("data-glossary-filter");
    if (glosF) {
      ui.glossaryApproachFilter = glosF;
      render();
      return;
    }

    const startCase = target.getAttribute("data-start-case");
    if (startCase) {
      startClinicalCase(startCase);
      return;
    }

    const caseOpt = target.getAttribute("data-case-option");
    if (caseOpt !== null) {
      selectCaseOption(Number(caseOpt));
      return;
    }

    const startMatch = target.getAttribute("data-start-match");
    if (startMatch) {
      startMatchSet(startMatch);
      return;
    }

    const matchSide = target.getAttribute("data-match-side");
    if (matchSide) {
      handleMatchClick(matchSide, Number(target.getAttribute("data-match-idx")));
      return;
    }

    const mgAns = target.getAttribute("data-mg-answer");
    if (mgAns !== null) {
      handleMinigameAnswer(Number(mgAns));
      return;
    }

    const mgTf = target.getAttribute("data-mg-tf");
    if (mgTf !== null) {
      handleMinigameAnswer(mgTf === "true");
      return;
    }

    const avatar = target.getAttribute("data-set-avatar");
    if (avatar) {
      ui.state.profile.avatar = avatar;
      Engine.saveState(ui.state);
      Sound.match();
      render();
      return;
    }

    const favId = target.getAttribute("data-toggle-fav");
    if (favId) {
      const res = Engine.toggleFavorite(ui.state, favId);
      if (res.added) Sound.match();
      showAchievementToasts(res.newAchievements);
      render();
      return;
    }

    const nbTab = target.getAttribute("data-notebook-tab");
    if (nbTab) {
      ui.notebookTab = nbTab;
      ui.editingNoteId = null;
      render();
      return;
    }

    const favF = target.getAttribute("data-fav-filter");
    if (favF) {
      ui.favAreaFilter = favF;
      render();
      return;
    }

    const noteF = target.getAttribute("data-note-filter");
    if (noteF) {
      ui.noteAreaFilter = noteF;
      render();
      return;
    }

    const editNote = target.getAttribute("data-edit-note");
    if (editNote) {
      ui.editingNoteId = editNote;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const delNote = target.getAttribute("data-delete-note");
    if (delNote) {
      if (window.confirm("Excluir esta anotação?")) {
        Engine.deleteNote(ui.state, delNote);
        if (ui.editingNoteId === delNote) ui.editingNoteId = null;
        render();
      }
      return;
    }

    const caseFilter = target.getAttribute("data-case-filter");
    if (caseFilter) {
      ui.caseAreaFilter = caseFilter;
      render();
      return;
    }

    const examArea = target.getAttribute("data-exam-area");
    if (examArea) {
      const idx = ui.examConfig.areaIds.indexOf(examArea);
      if (idx >= 0) ui.examConfig.areaIds.splice(idx, 1);
      else ui.examConfig.areaIds.push(examArea);
      render();
      return;
    }

    const examPreset = target.getAttribute("data-exam-preset");
    if (examPreset) {
      const apps = PQ.APPROACHES || [];
      if (examPreset === "all") ui.examConfig.areaIds = apps.map((a) => a.id);
      else if (["abordagem", "bases", "clinica_saude", "contextos"].includes(examPreset)) {
        ui.examConfig.areaIds = apps.filter((a) => a.group === examPreset).map((a) => a.id);
      } else ui.examConfig.areaIds = [];
      render();
      return;
    }

    const examCount = target.getAttribute("data-exam-count");
    if (examCount) {
      ui.examConfig.count = Number(examCount);
      render();
      return;
    }

    const examDiff = target.getAttribute("data-exam-diff");
    if (examDiff) {
      ui.examConfig.difficulty = examDiff;
      render();
      return;
    }

    const examTimer = target.getAttribute("data-exam-timer");
    if (examTimer !== null) {
      ui.examConfig.timerMinutes = Number(examTimer);
      render();
      return;
    }

    const examProof = target.getAttribute("data-exam-proof");
    if (examProof !== null) {
      ui.examConfig.proofMode = examProof === "true";
      render();
      return;
    }

    // Global Search Result Actions
    const sLvl = target.getAttribute("data-search-level");
    if (sLvl) {
      ui.searchOpen = false;
      renderSearchModal();
      startLevel(sLvl);
      return;
    }

    const sLibArea = target.getAttribute("data-search-lib-area");
    if (sLibArea) {
      const sTopic = target.getAttribute("data-search-lib-topic");
      const sMode = target.getAttribute("data-search-lib-mode") || "all";
      ui.searchOpen = false;
      withLoading(Loader.loadLibraryFull(), "Abrindo Biblioteca...").then(() => {
        ui.libraryApproachId = sLibArea;
        ui.libraryViewMode = "area";
        ui.libraryReadMode = sTopic ? (sTopic.indexOf("des-fase-") === 0 ? "stages" : sMode) : "all";
        ui.libraryTopicId = sTopic || null;
        ui.view = "library";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    const sCase = target.getAttribute("data-search-case");
    if (sCase) {
      ui.searchOpen = false;
      renderSearchModal();
      startClinicalCase(sCase);
      return;
    }

    const sGlos = target.getAttribute("data-search-glossary");
    if (sGlos) {
      ui.searchOpen = false;
      ui.libraryViewMode = "glossary";
      ui.glossaryQuery = sGlos;
      ui.glossaryApproachFilter = "all";
      ui.view = "library";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const sNote = target.getAttribute("data-search-note");
    if (sNote) {
      ui.searchOpen = false;
      ui.notebookTab = "notes";
      ui.editingNoteId = sNote;
      ui.view = "notebook";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
  });

  // Global keyboard shortcuts (Ctrl+K for Search, Esc to close, 1-4 & Enter during quiz, Space for Flashcards)
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!ui.searchOpen) {
        withLoading(Loader.loadForSearch(), "Carregando busca...").then(() => {
          ui.searchOpen = true;
          renderSearchModal();
        });
      } else {
        ui.searchOpen = false;
        renderSearchModal();
      }
      return;
    }
    if (e.key === "Escape" && ui.searchOpen) {
      ui.searchOpen = false;
      renderSearchModal();
      return;
    }

    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (ui.view === "flashcards-play" && ui.activeFlashcards && !ui.activeFlashcards.done) {
      if (e.key === " ") {
        e.preventDefault();
        flipFlashcard();
      } else if (ui.activeFlashcards.flipped) {
        if (e.key === "1") rateFlashcard("again");
        else if (e.key === "2") rateFlashcard("hard");
        else if (e.key === "3") rateFlashcard("easy");
      }
      return;
    }

    if (ui.view === "quiz" && ui.quiz) {
      if (ui.quiz.selectedOption === null) {
        if (e.key >= "1" && e.key <= "4") {
          const idx = Number(e.key) - 1;
          const curQ = ui.quiz.questions[ui.quiz.currentIndex];
          if (curQ && curQ.options && idx < curQ.options.length) selectAnswer(idx);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextQuestion();
      }
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    render();
  });
})();
