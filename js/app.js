(function () {
  const PQ = window.PsicoQuest;
  const Auth = PQ.Auth;
  const Engine = PQ.Engine;
  const Sound = PQ.Sound;
  const Loader = PQ.Loader;
  const Views = PQ.Views || {};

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
    refresh: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
    settings: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`
  };

  function getLang() {
    return (ui.state && ui.state.settings && ui.state.settings.language) || "pt-BR";
  }

  function t(key, vars) {
    const lang = getLang();
    if (PQ.I18N && typeof PQ.I18N.translate === "function") {
      return PQ.I18N.translate(lang, key, vars);
    }
    return key;
  }

  function locArea(approach) {
    if (!approach) return { name: "", fullName: "", shortDesc: "" };
    if (PQ.I18N && typeof PQ.I18N.localizeArea === "function") {
      return PQ.I18N.localizeArea(getLang(), approach);
    }
    return { name: approach.name, fullName: approach.fullName, shortDesc: approach.shortDesc };
  }

  function locLevel(level) {
    if (!level) return "";
    if (PQ.I18N && typeof PQ.I18N.localizeLevelTitle === "function") {
      return PQ.I18N.localizeLevelTitle(getLang(), level);
    }
    return level.title || "";
  }

  function locAch(ach) {
    if (!ach) return { title: "", desc: "" };
    if (PQ.I18N && typeof PQ.I18N.localizeAchievement === "function") {
      return PQ.I18N.localizeAchievement(getLang(), ach);
    }
    return { title: ach.title, desc: ach.desc };
  }

  function locName(name) {
    if (PQ.I18N && typeof PQ.I18N.localizeDisplayName === "function") {
      return PQ.I18N.localizeDisplayName(getLang(), name);
    }
    return name || "Estudante de Psicologia";
  }

  function locMission(mission) {
    if (!mission) return { title: "", desc: "" };
    if (PQ.I18N && typeof PQ.I18N.localizeMission === "function") {
      return PQ.I18N.localizeMission(getLang(), mission);
    }
    return { title: mission.title, desc: mission.desc };
  }

  const DIFF_LABELS = {
    facil: "Fácil",
    medio: "Médio",
    dificil: "Difícil"
  };

  const AREA_GROUPS = [
    {
      id: "bases",
      shortLabel: "1. Bases",
      title: "Eixo 1 — Fundamentos & Bases Científicas",
      subtitle: "Processos psicológicos básicos, ciclo vital, neuropsicologia e metodologia científica.",
      icon: "cpu"
    },
    {
      id: "abordagem",
      shortLabel: "2. Abordagens",
      title: "Eixo 2 — Abordagens Psicoterapêuticas",
      subtitle: "Das matrizes clássicas (Psicanálise e Behaviorismo) às escolas cognitivas, humanistas, junguiana e sistêmica.",
      icon: "layers"
    },
    {
      id: "clinica_saude",
      shortLabel: "3. Clínica & Saúde",
      title: "Eixo 3 — Clínica, Avaliação & Saúde Pública",
      subtitle: "Psicopatologia, avaliação psicológica/laudos, psicologia hospitalar, ética profissional e SUS.",
      icon: "stethoscope"
    },
    {
      id: "contextos",
      shortLabel: "4. Contextos",
      title: "Eixo 4 — Sociedade, Educação, Trabalho & Campos Aplicados",
      subtitle: "Psicologia social e comunitária, escolar, institucional/trabalho, jurídica e do esporte.",
      icon: "briefcase"
    }
  ];

  let examTimerInterval = null;
  let lightningTimerInterval = null;
  const initialState = Engine.loadState();

  const ui = {
    view: "home",
    selectedGroupFilter: "all",
    trailsSearchQuery: "",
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
    searchOpen: false,
    searchQuery: "",
    confirmModal: null,
    authModalOpen: false,
    authTab: "login",
    authError: "",
    authInfo: "",
    authBusy: false,
    authPrefillName: "",
    authPrefillEmail: "",
    passwordFormOpen: false,
    passwordError: "",
    onboardingOpen: !initialState.onboardingCompleted,
    onboardingStep: 0,
    missionsModalOpen: false,
    syncConflict: null,
    // Study Notebook
    notebookTab: "notes",
    srsAreaFilter: "all",
    favAreaFilter: "all",
    noteAreaFilter: "all",
    noteSearchQuery: "",
    editingNoteId: null,
    noteDraft: null,
    // Persistent Custom Exam config
    examConfig: JSON.parse(JSON.stringify(initialState.examConfig)),
    // Modes filters & state
    modesTab: "exam",
    caseGroupFilter: "all",
    caseAreaFilter: "all",
    caseSearchQuery: "",
    caseDiffFilter: "all",
    caseStatusFilter: "all",
    lightningAreaId: "all",
    flashcardAreaId: "all",
    activeLightning: null,
    activeFlashcards: null,
    quiz: null,
    lastResult: null,
    activeCase: null,
    activeMinigame: null,
    state: initialState
  };

  function persistExamConfig() {
    ui.state.examConfig = Engine.saveExamConfig(ui.state, ui.examConfig);
  }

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
    const lang = (ui.state && ui.state.settings && ui.state.settings.language) || "pt-BR";
    const locale = lang === "en" ? "en-US" : lang === "es" ? "es-ES" : "pt-BR";
    return new Date().toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }

  function applySettings() {
    const root = document.documentElement;
    const s = (ui.state && ui.state.settings) || {};
    root.setAttribute("data-theme", ui.state.theme || "light");
    root.setAttribute("data-palette", s.palette || "default");
    root.setAttribute("data-font-size", s.fontSize || "normal");
    root.setAttribute("data-high-contrast", s.highContrast ? "true" : "false");
    root.setAttribute("data-reduce-motion", s.reduceMotion ? "true" : "false");
    root.setAttribute("data-dyslexia-font", s.dyslexiaFont ? "true" : "false");
    root.setAttribute("lang", s.language || "pt-BR");
    Sound.setEnabled(ui.state.soundEnabled !== false);
    if (typeof Sound.setVolume === "function") {
      Sound.setVolume(typeof s.soundVolume === "number" ? s.soundVolume : 80);
    }
  }

  function showStatusToast(icon, label, title) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "ach-toast";
    el.innerHTML = `
      <div class="ach-toast-icon">${icon}</div>
      <div>
        <div class="ach-toast-label">${escapeHtml(label)}</div>
        <div class="ach-toast-title">${escapeHtml(title)}</div>
      </div>
    `;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.3s ease";
      setTimeout(() => el.remove(), 320);
    }, 3600);
  }

  function showAchievementToasts(list) {
    if (!list || !list.length) return;
    Sound.achievement();
    list.forEach((ach, i) => {
      const loc = locAch(ach);
      setTimeout(() => {
        showStatusToast(ach.icon, t("achUnlockedLabel"), loc.title);
      }, i * 500);
    });
  }

  function showMissionToasts(list) {
    if (!list || !list.length) return;
    Sound.achievement();
    list.forEach((m, i) => {
      setTimeout(() => {
        if (m.isBonus) {
          showStatusToast(m.icon || "🎁", t("dailyMissionsBonusToastLabel"), t("dailyMissionsBonusToastTitle", { xp: m.xp }));
        } else {
          const loc = locMission(m);
          showStatusToast(m.icon || "🎯", t("dailyMissionsToastLabel"), `${loc.title} (+${m.xp} XP)`);
        }
      }, i * 550);
    });
  }

  function openConfirmModal(opts) {
    ui.confirmModal = {
      title: opts.title || "Confirmar ação",
      message: opts.message || "",
      confirmLabel: opts.confirmLabel || "Confirmar",
      cancelLabel: opts.cancelLabel || "Cancelar",
      danger: Boolean(opts.danger),
      onConfirm: opts.onConfirm || null
    };
    Views.renderConfirmModal(getCtx());
  }

  function closeConfirmModal() {
    ui.confirmModal = null;
    Views.renderConfirmModal(getCtx());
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
    const lbl = key === "facil" ? t("diffEasy") : key === "dificil" ? t("diffHard") : t("diffMedium");
    return `<span class="badge badge-${key}">${escapeHtml(lbl)}</span>`;
  }

  function renderAvatarContent(profile, altText) {
    if (profile && typeof profile.photo === "string" && profile.photo.startsWith("data:image/")) {
      return `<img class="avatar-photo-img" src="${profile.photo}" alt="${escapeHtml(altText || "Foto de perfil")}" />`;
    }
    return escapeHtml((profile && profile.avatar) || "🧠");
  }

  function processProfilePhotoFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
      showStatusToast("⚠️", t("avatarPhotoInvalidLabel"), t("avatarPhotoInvalidTitle"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 256;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx2d = canvas.getContext("2d");
          const minDim = Math.min(img.width, img.height);
          const sx = Math.floor((img.width - minDim) / 2);
          const sy = Math.floor((img.height - minDim) / 2);
          ctx2d.fillStyle = "#ffffff";
          ctx2d.fillRect(0, 0, size, size);
          ctx2d.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
          ui.state.profile = ui.state.profile || {};
          ui.state.profile.photo = dataUrl;
          Engine.saveState(ui.state);
          Sound.match();
          render();
          showStatusToast("📷", t("avatarPhotoSavedLabel"), t("avatarPhotoSavedTitle"));
        } catch (err) {
          showStatusToast("⚠️", t("avatarPhotoInvalidLabel"), t("avatarPhotoInvalidTitle"));
        }
      };
      img.onerror = () => {
        showStatusToast("⚠️", t("avatarPhotoInvalidLabel"), t("avatarPhotoInvalidTitle"));
      };
      img.src = String(reader.result || "");
    };
    reader.onerror = () => {
      showStatusToast("⚠️", t("avatarPhotoInvalidLabel"), t("avatarPhotoInvalidTitle"));
    };
    reader.readAsDataURL(file);
  }

  function getCtx() {
    return {
      PQ,
      Auth,
      Engine,
      Sound,
      Loader,
      ui,
      ICONS,
      DIFF_LABELS,
      AREA_GROUPS,
      escapeHtml,
      formatSeconds,
      formatTodayPt,
      renderStars,
      renderDiffBadge,
      renderAvatarContent,
      t,
      locArea,
      locLevel,
      locAch,
      locName,
      locMission
    };
  }

  function completeOnboarding(openAuthAfter) {
    ui.onboardingOpen = false;
    ui.onboardingStep = 0;
    ui.state.onboardingCompleted = true;
    Engine.saveState(ui.state);
    render();
    if (openAuthAfter) {
      openAuthModal("register");
    }
  }

  function reloadAccountState() {
    clearExamTimer();
    clearLightningTimer();
    ui.quiz = null;
    ui.lastResult = null;
    ui.activeCase = null;
    ui.activeMinigame = null;
    ui.activeLightning = null;
    ui.activeFlashcards = null;
    ui.editingNoteId = null;
    ui.noteDraft = null;
    ui.passwordFormOpen = false;
    ui.passwordError = "";
    ui.state = Engine.loadState();
    ui.examConfig = JSON.parse(JSON.stringify(ui.state.examConfig));
  }

  function openAuthModal(tab, prefillEmail) {
    ui.authTab = tab === "register" ? "register" : "login";
    ui.authError = "";
    ui.authInfo = "";
    ui.authBusy = false;
    ui.authPrefillName = "";
    ui.authPrefillEmail = prefillEmail || "";
    ui.authModalOpen = true;
    Views.renderAuthModal(getCtx());
    const firstInp = document.getElementById(ui.authTab === "register" ? "auth-name-input" : "auth-email-input");
    if (firstInp) firstInp.focus();
  }

  function closeAuthModal() {
    ui.authModalOpen = false;
    ui.authError = "";
    ui.authInfo = "";
    ui.authBusy = false;
    ui.authPrefillName = "";
    Views.renderAuthModal(getCtx());
  }

  /* ========================================================================
     Quick Note Creation
     ======================================================================== */
  function openNoteEditorWithQuestion(data) {
    const titleBase = data.levelTitle || data.approachName || "Questão de Estudo";
    const bodyLines = [
      `Questão: ${data.questionText || ""}`,
      data.correctText ? `\nGabarito: ${data.correctText}` : "",
      data.explanation ? `\nExplicação: ${data.explanation}` : "",
      "\nMinhas anotações:\n"
    ]
      .filter(Boolean)
      .join("");

    ui.noteDraft = {
      areaId: data.areaId || "geral",
      title: String(titleBase).slice(0, 90),
      body: bodyLines
    };
    ui.editingNoteId = null;
    ui.notebookTab = "notes";
    ui.view = "notebook";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    const bodyInp = document.getElementById("note-body-input");
    if (bodyInp) {
      bodyInp.focus();
      bodyInp.setSelectionRange(bodyInp.value.length, bodyInp.value.length);
    }
  }

  /* ========================================================================
     Quiz Actions (Levels, Daily, SRS, Favorites, Simulado, Lightning, Flashcards)
     ======================================================================== */
  function startLevel(levelId) {
    const meta = Engine.getLevelMeta(levelId);
    if (!meta) return;
    withLoading(Loader.loadLevelQuestions(levelId, meta.approach.id), `Carregando ${meta.approach.name}...`).then(() => {
      const run = Engine.buildLevelRun(levelId, ui.state);
      if (!run.questions.length) return;
      const levelLibMode =
        meta.level.subGroup === "fases" ? "stages" : meta.level.category === "teoria" ? "theories" : "issues";

      ui.quiz = {
        mode: "level",
        levelId,
        levelLibMode,
        approachId: meta.approach.id,
        title: locLevel(meta.level),
        subtitle: locArea(meta.approach).name,
        adaptiveLabel: run.profile ? t("diffLabel_" + run.profile.label) : "",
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

  function startAreaGeneral(approachId) {
    const approach = Engine.getApproachById(approachId);
    if (!approach) return;
    const la = locArea(approach);
    withLoading(Loader.loadAreaQuestions(approachId), `Carregando ${la.name}...`).then(() => {
      const run = Engine.buildAreaGeneralRun(approachId, ui.state);
      if (!run.questions.length) return;

      ui.quiz = {
        mode: "area-general",
        levelId: `geral-${approachId}`,
        approachId,
        title: t("trailsGeneralTitle", { area: la.name }),
        subtitle: la.fullName,
        adaptiveLabel: run.profile ? t("diffLabel_" + run.profile.label) : "",
        accentColor: approach.color,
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

  function loadNotebookAreasOnDemand() {
    const ref = Engine.getNotebookReferencedAreas(ui.state);
    if (ref.fallbackAll) return Loader.loadAllQuestions();
    if (!ref.areaIds.length) return Promise.resolve();
    return Loader.loadAreasQuestions(ref.areaIds);
  }

  function startDailyChallenge() {
    const targetAreaIds = Engine.pickDailyTargetAreas(ui.state);
    withLoading(Loader.loadAreasQuestions(targetAreaIds), "Preparando Desafio Diário...").then(() => {
      const run = Engine.buildDailyRun(ui.state, targetAreaIds);
      if (!run.questions.length) return;

      ui.quiz = {
        mode: "daily",
        levelId: null,
        approachId: null,
        title: t("dailyTitle"),
        subtitle: formatTodayPt(),
        adaptiveLabel: run.profile ? t("diffLabel_" + run.profile.label) : "",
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
    withLoading(loadNotebookAreasOnDemand(), "Carregando Caderno de Revisão...").then(() => {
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
    withLoading(loadNotebookAreasOnDemand(), "Carregando Favoritas...").then(() => {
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
    persistExamConfig();
    withLoading(Loader.loadAreasQuestions(cfg.areaIds, cfg.levelIdsByArea), "Montando Simulado...").then(() => {
      const questions = Engine.buildCustomExam(ui.state, cfg);
      if (!questions.length) return;

      const totalSeconds = cfg.timerMinutes > 0 ? cfg.timerMinutes * 60 : null;
      const isProof = Boolean(cfg.proofMode);
      const specificTitles = [];
      for (const aId of cfg.areaIds) {
        const app = Engine.getApproachById(aId);
        const selIds = cfg.levelIdsByArea && cfg.levelIdsByArea[aId];
        if (app && Array.isArray(selIds) && selIds.length > 0) {
          for (const lid of selIds) {
            const lvl = app.levels.find((l) => l.id === lid);
            if (lvl) specificTitles.push(lvl.title);
          }
        }
      }
      const examSubtitle =
        specificTitles.length > 0 && specificTitles.length <= 2
          ? specificTitles.join(" • ")
          : specificTitles.length > 2
          ? `${cfg.areaIds.length} área(s) • ${specificTitles.length} teoria(s)/tópico(s)`
          : `${cfg.areaIds.length} área(s) selecionada(s)`;
      ui.quiz = {
        mode: "exam",
        levelId: null,
        approachId: null,
        title: `Simulado Personalizado (${questions.length} questões)`,
        subtitle: examSubtitle,
        topics: specificTitles,
        startedAt: Date.now(),
        adaptiveLabel: isProof ? "Feedback só ao acabar (Prova)" : "Feedback imediato",
        accentColor: "#4338CA",
        proofMode: isProof,
        remainingSeconds: totalSeconds,
        questions,
        currentIndex: 0,
        selectedOption: null,
        selectedByIndex: isProof ? new Array(questions.length).fill(null) : null,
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

  function startLightning(areaId) {
    clearExamTimer();
    clearLightningTimer();
    const targetArea = areaId || ui.lightningAreaId || "all";
    ui.lightningAreaId = targetArea;
    const sampledIds =
      targetArea === "all" && Engine.pickLightningTargetAreas ? Engine.pickLightningTargetAreas(6) : null;
    const loadP =
      targetArea === "all"
        ? sampledIds && sampledIds.length
          ? Loader.loadAreasQuestions(sampledIds)
          : Loader.loadAllQuestions()
        : Loader.loadAreaQuestions(targetArea);
    withLoading(loadP, "Preparando Modo Relâmpago (60s)...").then(() => {
      const pool = Engine.buildLightningPool(targetArea, sampledIds);
      if (!pool.length) return;
      const app = targetArea === "all" ? null : Engine.getApproachById(targetArea);
      ui.activeLightning = {
        areaId: targetArea,
        areaName: app ? locArea(app).name : t("lightningAllAreas", { n: (PQ.APPROACHES || []).length }),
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
    showMissionToasts(res.completedMissions);
    render();
  }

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
    showMissionToasts(res.completedMissions);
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
    if (!ui.quiz) return;
    if (ui.quiz.proofMode) {
      if (!ui.quiz.selectedByIndex) {
        ui.quiz.selectedByIndex = new Array(ui.quiz.questions.length).fill(null);
      }
      ui.quiz.selectedByIndex[ui.quiz.currentIndex] = optionIndex;
      Sound.match();
      render();
      return;
    }

    if (ui.quiz.selectedOption !== null) return;
    const q = ui.quiz.questions[ui.quiz.currentIndex];
    let isCorrect = false;
    if (q.type === "tf") {
      isCorrect = Boolean(optionIndex) === Boolean(q.isTrue);
    } else {
      isCorrect = optionIndex === q.correctIndex;
    }
    ui.quiz.selectedOption = optionIndex;
    ui.quiz.answers.push({ question: q, selectedOption: optionIndex, isCorrect });

    if (isCorrect) Sound.correct();
    else Sound.wrong();
    render();
  }

  function prevQuestion() {
    if (!ui.quiz || !ui.quiz.proofMode) return;
    if (ui.quiz.currentIndex > 0) {
      ui.quiz.currentIndex -= 1;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function goToQuestion(index) {
    if (!ui.quiz || !ui.quiz.proofMode) return;
    if (index >= 0 && index < ui.quiz.questions.length) {
      ui.quiz.currentIndex = index;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function finishProofExam() {
    if (!ui.quiz || !ui.quiz.proofMode) return;
    const unanswered = (ui.quiz.selectedByIndex || []).filter((v) => v === null).length;
    if (unanswered > 0) {
      openConfirmModal({
        title: "Finalizar simulado com questões em branco?",
        message: `Você ainda tem ${unanswered} questão(ões) sem resposta. Deseja encerrar o simulado e ver o feedback completo agora?`,
        confirmLabel: "Finalizar e ver feedback",
        cancelLabel: "Continuar respondendo",
        danger: false,
        onConfirm: () => finishQuiz()
      });
      return;
    }
    finishQuiz();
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
    if (!ui.quiz) return;
    if (ui.quiz.proofMode) {
      if (ui.quiz.currentIndex + 1 < ui.quiz.questions.length) {
        ui.quiz.currentIndex += 1;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        finishProofExam();
      }
      return;
    }
    if (ui.quiz.selectedOption === null) return;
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
    const finalAnswers = qz.proofMode
      ? qz.questions.map((q, idx) => {
          const sel = qz.selectedByIndex ? qz.selectedByIndex[idx] : null;
          const isCorrect =
            sel !== null &&
            (q.type === "tf" ? Boolean(sel) === Boolean(q.isTrue) : sel === q.correctIndex);
          return { question: q, selectedOption: sel, isCorrect };
        })
      : qz.answers;

    const correctCount = finalAnswers.filter((a) => a.isCorrect).length;
    const totalCount = qz.questions.length;

    const outcome = Engine.recordRunResult(ui.state, {
      mode: qz.mode,
      proofMode: Boolean(qz.proofMode),
      levelId: qz.levelId,
      correctCount,
      totalCount,
      answers: finalAnswers
    });

    const areaMap = {};
    for (const ans of finalAnswers) {
      const id = ans.question.approachId || "geral";
      if (!areaMap[id]) {
        areaMap[id] = {
          id,
          name: ans.question.approachName || "Geral",
          color: ans.question.approachColor || "#3B63D4",
          correct: 0,
          total: 0
        };
      }
      areaMap[id].total += 1;
      if (ans.isCorrect) areaMap[id].correct += 1;
    }
    const areaBreakdown = Object.values(areaMap);

    if (qz.mode === "exam") {
      const durationSeconds = qz.startedAt ? Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000)) : null;
      Engine.recordExamHistory(ui.state, {
        correctCount,
        totalCount,
        durationSeconds,
        proofMode: Boolean(qz.proofMode),
        areas: areaBreakdown,
        topics: qz.topics || []
      });
    }

    Sound.complete();
    showAchievementToasts(outcome.newAchievements);
    showMissionToasts(outcome.completedMissions);

    ui.lastResult = {
      mode: qz.mode,
      proofMode: Boolean(qz.proofMode),
      levelId: qz.levelId,
      levelLibMode: qz.levelLibMode || "theories",
      approachId: qz.approachId,
      title: qz.title,
      accentColor: qz.accentColor,
      correctCount,
      totalCount,
      earnedXp: outcome.earnedXp,
      stars: Engine.getStars(correctCount, totalCount),
      areaBreakdown,
      answers: finalAnswers
    };
    ui.reviewOnlyMissed = false;
    ui.quiz = null;
    ui.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     Clinical Cases & Minigames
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
      showMissionToasts(res.completedMissions);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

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

  function handleMinigameAnswer(val) {
    const mg = ui.activeMinigame;
    if (!mg || mg.selected !== null) return;
    const item = mg.items[mg.index];
    mg.selected = val;
    const ok = val === item.correctIndex;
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
      showMissionToasts(res.completedMissions);
      render();
    }
  }

  /* ========================================================================
     Master Render & Events
     ======================================================================== */
  function render() {
    applySettings();
    const root = document.getElementById("app");
    if (!root) return;
    const ctx = getCtx();

    let bodyHtml = "";
    if (ui.view === "quiz" && ui.quiz) bodyHtml = Views.renderQuiz(ctx);
    else if (ui.view === "results") bodyHtml = Views.renderResults(ctx);
    else if (ui.view === "case-play") bodyHtml = Views.renderCasePlay(ctx);
    else if (ui.view === "minigame-play") bodyHtml = Views.renderMinigamePlay(ctx);
    else if (ui.view === "lightning-play") bodyHtml = Views.renderLightningPlay(ctx);
    else if (ui.view === "flashcards-play") bodyHtml = Views.renderFlashcardsPlay(ctx);
    else if (ui.view === "trails") bodyHtml = Views.renderTrails(ctx);
    else if (ui.view === "modes") bodyHtml = Views.renderModesHub(ctx);
    else if (ui.view === "notebook") bodyHtml = Views.renderNotebook(ctx);
    else if (ui.view === "exam-setup") bodyHtml = Views.renderExamSetup(ctx);
    else if (ui.view === "library") bodyHtml = Views.renderLibrary(ctx);
    else if (ui.view === "avatar-picker") bodyHtml = Views.renderAvatarPicker(ctx);
    else if (ui.view === "settings") bodyHtml = Views.renderSettings(ctx);
    else if (ui.view === "profile") bodyHtml = Views.renderProfile(ctx);
    else bodyHtml = Views.renderHome(ctx);

    root.innerHTML = Views.renderTopbar(ctx) + bodyHtml + Views.renderBottomNav(ctx);
    Views.renderSearchModal(ctx);
    Views.renderConfirmModal(ctx);
    Views.renderAuthModal(ctx);
    if (Views.renderOnboardingModal) Views.renderOnboardingModal(ctx);
    if (Views.renderMissionsModal) Views.renderMissionsModal(ctx);
    if (Views.renderSyncConflictModal) Views.renderSyncConflictModal(ctx);

    const caseSearch = document.getElementById("case-search-input");
    if (caseSearch) {
      caseSearch.addEventListener("input", (e) => {
        const val = e.target.value;
        const caret = e.target.selectionStart;
        ui.caseSearchQuery = val;
        render();
        const nextInput = document.getElementById("case-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(caret, caret);
        }
      });
    }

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

    const focusAppSelect = document.getElementById("settings-study-focus-approach");
    if (focusAppSelect) {
      focusAppSelect.addEventListener("change", (e) => {
        ui.state.settings = ui.state.settings || {};
        ui.state.settings.studyFocusApproach = e.target.value || "";
        Engine.saveState(ui.state);
        Sound.match();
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

    const noteSearch = document.getElementById("note-search-input");
    if (noteSearch) {
      noteSearch.addEventListener("input", (e) => {
        const val = e.target.value;
        const caret = e.target.selectionStart;
        ui.noteSearchQuery = val;
        render();
        const nextInput = document.getElementById("note-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(caret, caret);
        }
      });
    }

    const trailsSearch = document.getElementById("trails-search-input");
    if (trailsSearch) {
      trailsSearch.addEventListener("input", (e) => {
        const val = e.target.value;
        const caret = e.target.selectionStart;
        ui.trailsSearchQuery = val;
        render();
        const nextInput = document.getElementById("trails-search-input");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(caret, caret);
        }
      });
    }

    const volSlider = document.getElementById("sound-volume-slider");
    if (volSlider) {
      volSlider.addEventListener("input", (e) => {
        const val = Number(e.target.value);
        ui.state.settings = ui.state.settings || {};
        ui.state.settings.soundVolume = val;
        if (typeof Sound.setVolume === "function") Sound.setVolume(val);
        const labelStrong = volSlider.closest(".settings-row") && volSlider.closest(".settings-row").querySelector(".settings-row-info strong");
        if (labelStrong) labelStrong.textContent = t("soundVolumeLabel", { v: val });
      });
      volSlider.addEventListener("change", () => {
        Engine.saveState(ui.state);
      });
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.getAttribute && e.target.getAttribute("data-action") === "close-search-bg") {
      ui.searchOpen = false;
      Views.renderSearchModal(getCtx());
      return;
    }
    if (e.target && e.target.getAttribute && e.target.getAttribute("data-action") === "cancel-confirm-bg") {
      closeConfirmModal();
      return;
    }
    if (e.target && e.target.getAttribute && e.target.getAttribute("data-action") === "close-auth-bg") {
      closeAuthModal();
      return;
    }
    if (e.target && e.target.getAttribute && e.target.getAttribute("data-action") === "close-missions-bg") {
      ui.missionsModalOpen = false;
      if (Views.renderMissionsModal) Views.renderMissionsModal(getCtx());
      return;
    }

    const target = e.target.closest(
      "[data-action], [data-nav], [data-auth-tab], [data-onb-step], [data-set-theme], [data-set-palette], [data-set-lang], [data-set-font-size], [data-toggle-setting], [data-set-daily-goal], [data-set-study-focus], [data-modes-tab], [data-case-group], [data-case-diff], [data-case-status], [data-filter-group], [data-select-trail-area], [data-filter-cat], [data-set-diff], [data-start-level], [data-start-area-general], [data-open-library], [data-open-lib-topic], [data-lib-mode], [data-lib-read-mode], [data-lib-depth], [data-lib-topic], [data-lib-clear-topic], [data-toggle-studied], [data-save-lib-note], [data-toc-scroll], [data-start-lightning], [data-lightning-opt], [data-lightning-tf], [data-start-flashcards], [data-fc-flip], [data-fc-rate], [data-fc-open-lib], [data-select-option], [data-select-tf], [data-quiz-match-side], [data-quiz-jump], [data-review-filter], [data-practice-approach], [data-select-case], [data-glossary-filter], [data-start-case], [data-case-option], [data-mg-answer], [data-set-avatar], [data-toggle-fav], [data-remove-srs], [data-srs-filter], [data-create-note-from-review], [data-create-note-from-q], [data-notebook-tab], [data-fav-filter], [data-note-filter], [data-edit-note], [data-delete-note], [data-exam-area], [data-exam-expand-area], [data-exam-level], [data-exam-level-preset], [data-exam-preset], [data-exam-count], [data-exam-diff], [data-exam-timer], [data-exam-proof], [data-case-filter], [data-search-level], [data-search-lib-area], [data-search-case], [data-search-glossary], [data-search-note]"
    );
    if (!target) return;

    const onbStep = target.getAttribute("data-onb-step");
    if (onbStep !== null) {
      ui.onboardingStep = Number(onbStep) || 0;
      if (Views.renderOnboardingModal) Views.renderOnboardingModal(getCtx());
      return;
    }

    const setTheme = target.getAttribute("data-set-theme");
    if (setTheme) {
      ui.state.theme = setTheme === "dark" ? "dark" : "light";
      Engine.saveState(ui.state);
      render();
      return;
    }

    const setPalette = target.getAttribute("data-set-palette");
    if (setPalette) {
      ui.state.settings = ui.state.settings || {};
      ui.state.settings.palette = setPalette;
      Engine.saveState(ui.state);
      Sound.match();
      render();
      return;
    }

    const setLang = target.getAttribute("data-set-lang");
    if (setLang) {
      ui.state.settings = ui.state.settings || {};
      ui.state.settings.language = setLang;
      Engine.saveState(ui.state);
      render();
      return;
    }

    const setFontSize = target.getAttribute("data-set-font-size");
    if (setFontSize) {
      ui.state.settings = ui.state.settings || {};
      ui.state.settings.fontSize = setFontSize;
      Engine.saveState(ui.state);
      render();
      return;
    }

    const toggleSetting = target.getAttribute("data-toggle-setting");
    if (toggleSetting) {
      ui.state.settings = ui.state.settings || {};
      const defaultTrue = toggleSetting === "keyboardShortcuts" || toggleSetting === "confirmOnExit";
      const cur = defaultTrue ? ui.state.settings[toggleSetting] !== false : Boolean(ui.state.settings[toggleSetting]);
      ui.state.settings[toggleSetting] = !cur;
      Engine.saveState(ui.state);
      render();
      return;
    }

    const setDailyGoal = target.getAttribute("data-set-daily-goal");
    if (setDailyGoal) {
      ui.state.settings = ui.state.settings || {};
      ui.state.settings.dailyGoal = Number(setDailyGoal);
      Engine.saveState(ui.state);
      render();
      return;
    }

    const setStudyFocus = target.getAttribute("data-set-study-focus");
    if (setStudyFocus) {
      ui.state.settings = ui.state.settings || {};
      ui.state.settings.studyFocus = setStudyFocus;
      Engine.saveState(ui.state);
      Sound.match();
      render();
      return;
    }

    const modesTab = target.getAttribute("data-modes-tab");
    if (modesTab) {
      ui.modesTab = modesTab;
      render();
      return;
    }

    const caseGroup = target.getAttribute("data-case-group");
    if (caseGroup) {
      ui.caseGroupFilter = caseGroup;
      ui.caseAreaFilter = "all";
      render();
      return;
    }

    const caseDiff = target.getAttribute("data-case-diff");
    if (caseDiff) {
      ui.caseDiffFilter = caseDiff;
      render();
      return;
    }

    const caseStatus = target.getAttribute("data-case-status");
    if (caseStatus) {
      ui.caseStatusFilter = caseStatus;
      render();
      return;
    }

    const authTabBtn = target.getAttribute("data-auth-tab");
    if (authTabBtn) {
      openAuthModal(authTabBtn, "");
      return;
    }

    const action = target.getAttribute("data-action");
    if (action === "open-auth" || action === "open-auth-login") {
      openAuthModal("login");
      return;
    }
    if (action === "open-auth-register") {
      openAuthModal("register");
      return;
    }
    if (action === "close-auth") {
      closeAuthModal();
      return;
    }
    if (action === "forgot-password") {
      const emailEl = document.getElementById("auth-email-input");
      const emailVal = emailEl ? emailEl.value.trim() : "";
      ui.authPrefillEmail = emailVal;
      ui.authBusy = true;
      ui.authError = "";
      ui.authInfo = "";
      Views.renderAuthModal(getCtx());
      Auth.sendPasswordReset(emailVal).then((res) => {
        ui.authBusy = false;
        if (!res.ok) ui.authError = res.error || "Não foi possível enviar o e-mail de recuperação.";
        else ui.authInfo = "Enviamos um link de redefinição de senha para o seu e-mail.";
        Views.renderAuthModal(getCtx());
      });
      return;
    }
    if (action === "open-missions-modal") {
      ui.missionsModalOpen = true;
      if (Views.renderMissionsModal) Views.renderMissionsModal(getCtx());
      return;
    }
    if (action === "close-missions-modal") {
      ui.missionsModalOpen = false;
      if (Views.renderMissionsModal) Views.renderMissionsModal(getCtx());
      return;
    }
    if (action === "clear-case-filters") {
      ui.caseGroupFilter = "all";
      ui.caseAreaFilter = "all";
      ui.caseSearchQuery = "";
      ui.caseDiffFilter = "all";
      ui.caseStatusFilter = "all";
      render();
      return;
    }
    if (action === "print-study-report") {
      window.print();
      return;
    }
    if (action === "sync-conflict-merge" || action === "sync-conflict-cloud") {
      const conf = ui.syncConflict;
      ui.syncConflict = null;
      if (Views.renderSyncConflictModal) Views.renderSyncConflictModal(getCtx());
      if (conf && Auth && typeof Auth.resolveSyncConflict === "function") {
        const mode = action === "sync-conflict-merge" ? "merge" : "cloud";
        Auth.resolveSyncConflict(mode, conf.cloudState, conf.guestState).then(() => {
          reloadAccountState();
          Sound.complete();
          render();
          showStatusToast(
            "☁️",
            t("syncSynced"),
            mode === "merge" ? t("syncConflictMergedToast") : t("syncConflictCloudToast")
          );
        });
      }
      return;
    }
    if (action === "sync-now") {
      if (!Auth || !Auth.isSignedIn()) return;
      Auth.pushCloudState(ui.state).then((res) => {
        if (res.ok) {
          Sound.match();
          showStatusToast("☁️", "Sincronizado!", "Seu progresso foi salvo na nuvem com sucesso.");
        } else {
          showStatusToast("⚠️", "Sincronização pendente", "Não foi possível conectar à nuvem agora. Seus dados continuam salvos localmente.");
        }
        render();
      });
      return;
    }
    if (action === "toggle-password-form") {
      ui.passwordFormOpen = !ui.passwordFormOpen;
      ui.passwordError = "";
      render();
      return;
    }
    if (action === "logout-account") {
      const acc = Auth && Auth.getActiveAccount();
      openConfirmModal({
        title: "Sair desta conta?",
        message: `Todo o progresso de "${acc ? acc.displayName : "sua conta"}" já está salvo na nuvem. Você poderá entrar novamente de qualquer dispositivo.`,
        confirmLabel: "Sair da conta",
        cancelLabel: "Cancelar",
        danger: false,
        onConfirm: async () => {
          if (Auth) await Auth.logout();
          reloadAccountState();
          render();
          showStatusToast("👋", "Sessão encerrada", "Você voltou para o modo visitante.");
        }
      });
      return;
    }
    if (action === "pick-profile-photo") {
      const inp = document.getElementById("profile-photo-input");
      if (inp) inp.click();
      return;
    }
    if (action === "remove-profile-photo") {
      if (ui.state.profile && ui.state.profile.photo) {
        ui.state.profile.photo = null;
        Engine.saveState(ui.state);
        Sound.match();
        render();
        showStatusToast("🧠", t("avatarPhotoRemovedLabel"), t("avatarPhotoRemovedTitle"));
      }
      return;
    }
    if (action === "open-onboarding") {
      ui.onboardingStep = 0;
      ui.onboardingOpen = true;
      if (Views.renderOnboardingModal) Views.renderOnboardingModal(getCtx());
      return;
    }
    if (action === "onboarding-next") {
      ui.onboardingStep = Math.min(3, (ui.onboardingStep || 0) + 1);
      if (Views.renderOnboardingModal) Views.renderOnboardingModal(getCtx());
      return;
    }
    if (action === "onboarding-prev") {
      ui.onboardingStep = Math.max(0, (ui.onboardingStep || 0) - 1);
      if (Views.renderOnboardingModal) Views.renderOnboardingModal(getCtx());
      return;
    }
    if (action === "onboarding-skip" || action === "onboarding-finish") {
      completeOnboarding(false);
      return;
    }
    if (action === "onboarding-finish-auth") {
      completeOnboarding(true);
      return;
    }
    if (action === "cancel-confirm") {
      closeConfirmModal();
      return;
    }
    if (action === "accept-confirm") {
      const cb = ui.confirmModal && ui.confirmModal.onConfirm;
      closeConfirmModal();
      if (typeof cb === "function") cb();
      return;
    }
    if (action === "open-search") {
      withLoading(Loader.loadForSearch(), "Carregando busca...").then(() => {
        ui.searchOpen = true;
        Views.renderSearchModal(getCtx());
      });
      return;
    }
    if (action === "close-search") {
      ui.searchOpen = false;
      Views.renderSearchModal(getCtx());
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
      showMissionToasts(res.completedMissions);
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
    if (action === "test-sound") {
      if (ui.state.soundEnabled !== false) Sound.complete();
      return;
    }
    if (action === "reset-settings") {
      ui.state.theme = "light";
      ui.state.soundEnabled = true;
      ui.state.difficultyMode = "adaptativo";
      ui.state.libraryDepth = "completo";
      ui.state.settings = {
        palette: "default",
        language: "pt-BR",
        soundVolume: 80,
        fontSize: "normal",
        highContrast: false,
        reduceMotion: false,
        dyslexiaFont: false,
        keyboardShortcuts: true,
        confirmOnExit: true,
        dailyGoal: 15,
        studyFocus: "continuo",
        studyFocusApproach: ""
      };
      Engine.saveState(ui.state);
      render();
      showStatusToast("⚙️", "Configurações restauradas", "Aparência, áudio e acessibilidade voltaram ao padrão.");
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
    if (action === "exit-quiz") {
      const qz = ui.quiz;
      const wasExam = qz && qz.mode === "exam";
      const hasProgress =
        qz &&
        ((qz.proofMode && (qz.selectedByIndex || []).some((v) => v !== null)) ||
          (!qz.proofMode && (qz.answers || []).length > 0));
      const doExit = () => {
        clearExamTimer();
        ui.quiz = null;
        ui.view = wasExam ? "exam-setup" : "trails";
        render();
      };
      const askConfirm = !(ui.state.settings && ui.state.settings.confirmOnExit === false);
      if (askConfirm && (wasExam || hasProgress)) {
        openConfirmModal({
          title: wasExam ? "Sair do simulado em andamento?" : "Sair desta rodada?",
          message: wasExam
            ? "Se você sair agora, as respostas marcadas neste simulado serão perdidas."
            : "Seu progresso nesta rodada atual não será salvo.",
          confirmLabel: "Sair mesmo assim",
          cancelLabel: "Continuar",
          danger: true,
          onConfirm: doExit
        });
      } else {
        doExit();
      }
      return;
    }
    if (action === "prev-question") {
      prevQuestion();
      return;
    }
    if (action === "next-question") {
      nextQuestion();
      return;
    }
    if (action === "finish-proof-exam") {
      finishProofExam();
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
        const clean = inp.value.trim().slice(0, 32);
        ui.state.profile.name = clean;
        if (Auth && Auth.isSignedIn()) Auth.updateDisplayName(clean);
        Engine.saveState(ui.state);
        Sound.match();
        render();
      }
      return;
    }
    if (action === "reset-progress") {
      openConfirmModal({
        title: "Zerar todo o progresso salvo?",
        message: "Isso apagará seu XP, nível, conquistas, anotações, favoritas, caderno de erros e histórico de simulados.",
        confirmLabel: "Zerar progresso",
        cancelLabel: "Cancelar",
        danger: true,
        onConfirm: () => {
          const theme = ui.state.theme;
          const sound = ui.state.soundEnabled;
          ui.state = Engine.resetProgress();
          ui.state.theme = theme;
          ui.state.soundEnabled = sound;
          ui.examConfig = JSON.parse(JSON.stringify(ui.state.examConfig));
          Engine.saveState(ui.state);
          render();
        }
      });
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
        withLoading(loadNotebookAreasOnDemand(), "Abrindo Caderno de Estudos...").then(() => {
          ui.view = "notebook";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        return;
      }
      if (nav === "exam-setup") {
        ui.view = "exam-setup";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (ui.examConfig.areaIds.length) {
          Loader.loadAreasQuestions(ui.examConfig.areaIds).then(() => {
            if (ui.view === "exam-setup") render();
          });
        }
        return;
      }
      ui.view = nav;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const createNoteFromReview = target.getAttribute("data-create-note-from-review");
    if (createNoteFromReview !== null && ui.lastResult && ui.lastResult.answers) {
      const ans = ui.lastResult.answers[Number(createNoteFromReview)];
      if (ans && ans.question) {
        const q = ans.question;
        const correctText =
          q.type === "tf"
            ? q.isTrue
              ? "Verdadeiro"
              : "Falso"
            : q.type === "match"
            ? (q.pairs || []).map((p) => `${p.left} → ${p.right}`).join(" | ")
            : q.options && q.options[q.correctIndex]
            ? q.options[q.correctIndex]
            : "";
        openNoteEditorWithQuestion({
          areaId: q.approachId || "geral",
          approachName: q.approachName,
          levelTitle: q.levelTitle,
          questionText: q.question,
          correctText,
          explanation: q.explanation
        });
      }
      return;
    }

    const createNoteFromQ = target.getAttribute("data-create-note-from-q");
    if (createNoteFromQ) {
      const found = Engine.findQuestionById(createNoteFromQ);
      if (found) {
        openNoteEditorWithQuestion({
          areaId: found.approach.id,
          approachName: found.approach.name,
          levelTitle: found.level.title,
          questionText: found.question.question,
          correctText: found.question.options[found.question.correctIndex],
          explanation: found.question.explanation
        });
      }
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

    const startGeneral = target.getAttribute("data-start-area-general");
    if (startGeneral) {
      startAreaGeneral(startGeneral);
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

    const openLibTopic = target.getAttribute("data-open-lib-topic");
    if (openLibTopic) {
      const areaId = target.getAttribute("data-open-lib-area");
      const mode = target.getAttribute("data-open-lib-mode") || "theories";
      if (areaId) {
        withLoading(Loader.loadLibraryArea(areaId), "Abrindo resumo na Biblioteca...").then(() => {
          const readRes = Engine.recordLibraryAreaRead(ui.state, areaId);
          showAchievementToasts(readRes.newAchievements);
          ui.libraryApproachId = areaId;
          ui.libraryViewMode = "area";
          ui.libraryReadMode = mode;
          ui.libraryTopicId = openLibTopic;
          ui.view = "library";
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
      return;
    }

    const toggleStudied = target.getAttribute("data-toggle-studied");
    if (toggleStudied) {
      const res = Engine.toggleStudiedTopic(ui.state, toggleStudied);
      if (res.studied) Sound.match();
      showAchievementToasts(res.newAchievements);
      showMissionToasts(res.completedMissions);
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

    const quizJump = target.getAttribute("data-quiz-jump");
    if (quizJump !== null) {
      goToQuestion(Number(quizJump));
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

    const mgAns = target.getAttribute("data-mg-answer");
    if (mgAns !== null) {
      handleMinigameAnswer(Number(mgAns));
      return;
    }

    const avatar = target.getAttribute("data-set-avatar");
    if (avatar) {
      ui.state.profile.avatar = avatar;
      ui.state.profile.photo = null;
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
      showMissionToasts(res.completedMissions);
      render();
      return;
    }

    const removeSrsId = target.getAttribute("data-remove-srs");
    if (removeSrsId) {
      Engine.removeSrsError(ui.state, removeSrsId);
      render();
      return;
    }

    const srsF = target.getAttribute("data-srs-filter");
    if (srsF) {
      ui.srsAreaFilter = srsF;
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
      openConfirmModal({
        title: "Excluir anotação?",
        message: "Esta anotação será removida permanentemente do seu Caderno de Estudos.",
        confirmLabel: "Excluir",
        cancelLabel: "Cancelar",
        danger: true,
        onConfirm: () => {
          Engine.deleteNote(ui.state, delNote);
          if (ui.editingNoteId === delNote) ui.editingNoteId = null;
          render();
        }
      });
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
      ui.examConfig.levelIdsByArea = ui.examConfig.levelIdsByArea || {};
      ui.examConfig.expandedTheoryAreas = ui.examConfig.expandedTheoryAreas || [];
      const idx = ui.examConfig.areaIds.indexOf(examArea);
      if (idx >= 0) {
        ui.examConfig.areaIds.splice(idx, 1);
        delete ui.examConfig.levelIdsByArea[examArea];
        ui.examConfig.expandedTheoryAreas = ui.examConfig.expandedTheoryAreas.filter((id) => id !== examArea);
      } else {
        ui.examConfig.areaIds.push(examArea);
        if (ui.examConfig.areaIds.length <= 3 && !ui.examConfig.expandedTheoryAreas.includes(examArea)) {
          ui.examConfig.expandedTheoryAreas.push(examArea);
        }
      }
      persistExamConfig();
      render();
      if (ui.examConfig.areaIds.includes(examArea)) {
        Loader.loadAreaQuestions(examArea).then(() => {
          if (ui.view === "exam-setup") render();
        });
      }
      return;
    }

    const examExpandArea = target.getAttribute("data-exam-expand-area");
    if (examExpandArea) {
      ui.examConfig.expandedTheoryAreas = ui.examConfig.expandedTheoryAreas || [];
      const idx = ui.examConfig.expandedTheoryAreas.indexOf(examExpandArea);
      if (idx >= 0) ui.examConfig.expandedTheoryAreas.splice(idx, 1);
      else ui.examConfig.expandedTheoryAreas.push(examExpandArea);
      persistExamConfig();
      render();
      return;
    }

    const examLevel = target.getAttribute("data-exam-level");
    if (examLevel) {
      const areaId = target.getAttribute("data-exam-level-area");
      const app = Engine.getApproachById(areaId);
      if (app) {
        ui.examConfig.levelIdsByArea = ui.examConfig.levelIdsByArea || {};
        const cur = ui.examConfig.levelIdsByArea[areaId];
        if (!Array.isArray(cur) || cur.length === 0) {
          ui.examConfig.levelIdsByArea[areaId] = [examLevel];
        } else {
          const i = cur.indexOf(examLevel);
          if (i >= 0) cur.splice(i, 1);
          else cur.push(examLevel);
          if (cur.length === 0 || cur.length >= app.levels.length) {
            delete ui.examConfig.levelIdsByArea[areaId];
          }
        }
      }
      persistExamConfig();
      render();
      return;
    }

    const examLevelPreset = target.getAttribute("data-exam-level-preset");
    if (examLevelPreset) {
      const areaId = target.getAttribute("data-exam-level-area");
      const app = Engine.getApproachById(areaId);
      if (app) {
        ui.examConfig.levelIdsByArea = ui.examConfig.levelIdsByArea || {};
        if (examLevelPreset === "all") {
          delete ui.examConfig.levelIdsByArea[areaId];
        } else if (examLevelPreset === "teoria" || examLevelPreset === "problema") {
          const matched = app.levels.filter((l) => l.category === examLevelPreset).map((l) => l.id);
          if (matched.length > 0 && matched.length < app.levels.length) {
            ui.examConfig.levelIdsByArea[areaId] = matched;
          } else {
            delete ui.examConfig.levelIdsByArea[areaId];
          }
        }
      }
      persistExamConfig();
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
      ui.examConfig.levelIdsByArea = ui.examConfig.levelIdsByArea || {};
      for (const key of Object.keys(ui.examConfig.levelIdsByArea)) {
        if (!ui.examConfig.areaIds.includes(key)) delete ui.examConfig.levelIdsByArea[key];
      }
      ui.examConfig.expandedTheoryAreas = ui.examConfig.areaIds.length <= 2 ? ui.examConfig.areaIds.slice() : [];
      persistExamConfig();
      render();
      if (ui.examConfig.areaIds.length) {
        Loader.loadAreasQuestions(ui.examConfig.areaIds).then(() => {
          if (ui.view === "exam-setup") render();
        });
      }
      return;
    }

    const examCount = target.getAttribute("data-exam-count");
    if (examCount) {
      ui.examConfig.count = Number(examCount);
      persistExamConfig();
      render();
      return;
    }

    const examDiff = target.getAttribute("data-exam-diff");
    if (examDiff) {
      ui.examConfig.difficulty = examDiff;
      persistExamConfig();
      render();
      return;
    }

    const examTimer = target.getAttribute("data-exam-timer");
    if (examTimer !== null) {
      ui.examConfig.timerMinutes = Number(examTimer);
      persistExamConfig();
      render();
      return;
    }

    const examProof = target.getAttribute("data-exam-proof");
    if (examProof !== null) {
      ui.examConfig.proofMode = examProof === "true";
      persistExamConfig();
      render();
      return;
    }

    const sLvl = target.getAttribute("data-search-level");
    if (sLvl) {
      ui.searchOpen = false;
      Views.renderSearchModal(getCtx());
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
      Views.renderSearchModal(getCtx());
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

  document.addEventListener("submit", async (e) => {
    const form = e.target;
    if (!form || !form.id) return;

    if (form.id === "auth-register-form") {
      e.preventDefault();
      const nameEl = document.getElementById("auth-name-input");
      const emailEl = document.getElementById("auth-email-input");
      const passEl = document.getElementById("auth-pass-input");
      const importEl = document.getElementById("auth-import-guest");
      const focusEl = document.getElementById("auth-study-focus");
      const focusAppEl = document.getElementById("auth-study-focus-approach");
      const nameVal = nameEl ? nameEl.value : "";
      const emailVal = emailEl ? emailEl.value : "";
      const passVal = passEl ? passEl.value : "";
      const importVal = importEl ? Boolean(importEl.checked) : false;
      const focusVal = focusEl ? focusEl.value : "continuo";
      const focusAppVal = focusAppEl ? focusAppEl.value : "";

      ui.authBusy = true;
      ui.authError = "";
      ui.authInfo = "";
      ui.authPrefillName = nameVal;
      ui.authPrefillEmail = emailVal;
      ui.authPrefillFocus = focusVal;
      ui.authPrefillFocusApproach = focusAppVal;
      Views.renderAuthModal(getCtx());

      const res = await Auth.register({
        name: nameVal,
        email: emailVal,
        password: passVal,
        importCurrentProgress: importVal,
        studyFocus: focusVal,
        studyFocusApproach: focusAppVal
      });
      ui.authBusy = false;
      if (!res.ok) {
        ui.authError = res.error || "Não foi possível criar a conta.";
        Views.renderAuthModal(getCtx());
        return;
      }
      if (res.needsConfirmation) {
        ui.state.settings = Object.assign({}, ui.state.settings || {}, {
          studyFocus: focusVal,
          studyFocusApproach: focusAppVal
        });
        Engine.saveState(ui.state);
        ui.authTab = "login";
        ui.authPrefillEmail = res.email || emailVal;
        ui.authInfo = "Conta criada! Confirme o link enviado ao seu e-mail e depois faça login para sincronizar seu progresso.";
        Views.renderAuthModal(getCtx());
        Sound.match();
        return;
      }
      closeAuthModal();
      reloadAccountState();
      Sound.complete();
      render();
      showStatusToast("☁️", "Conta criada na nuvem!", `Bem-vindo(a), ${res.account.displayName}!`);
      return;
    }

    if (form.id === "auth-login-form") {
      e.preventDefault();
      const emailEl = document.getElementById("auth-email-input");
      const passEl = document.getElementById("auth-pass-input");
      const emailVal = emailEl ? emailEl.value : "";
      const passVal = passEl ? passEl.value : "";

      ui.authBusy = true;
      ui.authError = "";
      ui.authInfo = "";
      ui.authPrefillEmail = emailVal;
      Views.renderAuthModal(getCtx());

      const res = await Auth.login({ email: emailVal, password: passVal });
      ui.authBusy = false;
      if (!res.ok) {
        ui.authError = res.error || "Não foi possível entrar.";
        Views.renderAuthModal(getCtx());
        return;
      }
      closeAuthModal();
      reloadAccountState();
      if (res.conflict) {
        ui.syncConflict = res.conflict;
        render();
        return;
      }
      Sound.complete();
      render();
      showStatusToast("☁️", "Login realizado!", `Progresso sincronizado para ${res.account.displayName}.`);
      return;
    }

    if (form.id === "change-password-form") {
      e.preventDefault();
      const newEl = document.getElementById("new-pass-input");
      const confirmEl = document.getElementById("confirm-pass-input");
      const newPass = newEl ? newEl.value : "";
      const confirmPass = confirmEl ? confirmEl.value : "";
      if (newPass !== confirmPass) {
        ui.passwordError = "As senhas informadas não conferem.";
        render();
        return;
      }
      const res = await Auth.changePassword(newPass);
      if (!res.ok) {
        ui.passwordError = res.error || "Erro ao alterar senha.";
        render();
        return;
      }
      ui.passwordFormOpen = false;
      ui.passwordError = "";
      Sound.match();
      render();
      showStatusToast("🔑", "Senha atualizada", "Sua nova senha foi salva na sua conta.");
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (!ui.searchOpen) {
        withLoading(Loader.loadForSearch(), "Carregando busca...").then(() => {
          ui.searchOpen = true;
          Views.renderSearchModal(getCtx());
        });
      } else {
        ui.searchOpen = false;
        Views.renderSearchModal(getCtx());
      }
      return;
    }
    if (e.key === "Escape") {
      if (ui.confirmModal) {
        closeConfirmModal();
        return;
      }
      if (ui.onboardingOpen) {
        completeOnboarding(false);
        return;
      }
      if (ui.authModalOpen) {
        closeAuthModal();
        return;
      }
      if (ui.missionsModalOpen) {
        ui.missionsModalOpen = false;
        if (Views.renderMissionsModal) Views.renderMissionsModal(getCtx());
        return;
      }
      if (ui.searchOpen) {
        ui.searchOpen = false;
        Views.renderSearchModal(getCtx());
        return;
      }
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

    if (ui.view === "quiz" && ui.quiz && !ui.confirmModal) {
      if (ui.state.settings && ui.state.settings.keyboardShortcuts === false) return;
      if (ui.quiz.proofMode) {
        if (e.key >= "1" && e.key <= "4") {
          const idx = Number(e.key) - 1;
          const curQ = ui.quiz.questions[ui.quiz.currentIndex];
          if (curQ && curQ.options && idx < curQ.options.length) selectAnswer(idx);
        } else if (e.key === "Enter") {
          e.preventDefault();
          nextQuestion();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevQuestion();
        } else if (e.key === "ArrowRight" && ui.quiz.currentIndex + 1 < ui.quiz.questions.length) {
          e.preventDefault();
          nextQuestion();
        }
      } else if (ui.quiz.selectedOption === null) {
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
    const photoInp = document.getElementById("profile-photo-input");
    if (photoInp) {
      photoInp.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        e.target.value = "";
        if (file) processProfilePhotoFile(file);
      });
    }
    render();
    if (Auth && typeof Auth.setSyncListener === "function") {
      Auth.setSyncListener(({ status, lastSyncedAt }) => {
        const badge = document.getElementById("cloud-sync-badge");
        if (!badge) return;
        const hhmm = Auth.formatSyncTime ? Auth.formatSyncTime(lastSyncedAt) : "";
        badge.textContent =
          status === "syncing"
            ? t("syncSyncing")
            : status === "offline"
            ? t("syncOffline")
            : status === "error"
            ? t("syncError")
            : hhmm
            ? t("syncSyncedAt", { time: hhmm })
            : t("syncSynced");
      });
    }
    if (Auth && typeof Auth.init === "function") {
      Auth.init().then((res) => {
        if (res && res.signedIn) {
          ui.state = Engine.loadState();
          ui.examConfig = JSON.parse(JSON.stringify(ui.state.examConfig));
          if (ui.state.onboardingCompleted) ui.onboardingOpen = false;
          if (res.isRecovery) {
            ui.view = "profile";
            ui.passwordFormOpen = true;
            ui.passwordError = "";
          }
          render();
          if (res.isRecovery) {
            showStatusToast("🔑", "Redefinição de senha", "Digite e salve sua nova senha abaixo.");
            const pwEl = document.getElementById("new-pass-input");
            if (pwEl) pwEl.focus();
          }
        }
      });
    }
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let updateShown = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!hadController || updateShown) return;
        updateShown = true;
        let bar = document.getElementById("sw-update-banner");
        if (!bar) {
          bar = document.createElement("div");
          bar.id = "sw-update-banner";
          bar.className = "sw-update-banner";
          bar.innerHTML = `
            <span>✨ Nova versão do PsicoQuest disponível</span>
            <button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:0.8rem" id="sw-reload-btn">Atualizar</button>
          `;
          document.body.appendChild(bar);
          const btn = document.getElementById("sw-reload-btn");
          if (btn) btn.addEventListener("click", () => window.location.reload());
        }
      });
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  });
})();
