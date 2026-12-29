(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  const STORAGE_KEY = "psicoquest_v2_state";
  const LEGACY_KEY = "psicoquest_v1_state";

  const AVATAR_CATEGORIES = [
    {
      label: "Mente & Ciência",
      icons: ["🧠", "🔬", "🧬", "💡", "🧩", "🔭", "⚖️"]
    },
    {
      label: "Estudos & Clínica",
      icons: ["📚", "🦉", "🎓", "🩺", "📋", "🛋️", "🏛️"]
    },
    {
      label: "Natureza & Equilíbrio",
      icons: ["🌿", "🦋", "🧭", "🌅", "🌙", "✨", "🌊"]
    },
    {
      label: "Esporte, e-Sports & Expressão",
      icons: ["🏆", "🎮", "🎯", "⚡", "🏃", "🎨", "🌟"]
    }
  ];

  const AVATARS = AVATAR_CATEGORIES.reduce((acc, c) => acc.concat(c.icons), []);

  const RANKS = [
    { minLevel: 1, title: "Curioso da Mente", badge: "🌱" },
    { minLevel: 3, title: "Observador Clínico", badge: "🔍" },
    { minLevel: 5, title: "Explorador de Abordagens", badge: "🧭" },
    { minLevel: 8, title: "Estudante Dedicado", badge: "📚" },
    { minLevel: 12, title: "Pesquisador da Psique", badge: "🧠" },
    { minLevel: 16, title: "Mestre em Psicologia", badge: "🏛️" }
  ];

  // SRS box review delays in days: box 0 = today, 1 = +1d, 2 = +3d, 3 = +7d, 4 = mastered
  const SRS_INTERVALS = [0, 1, 3, 7];
  const MAX_SRS_ERRORS = 30;
  let srsOrderSeq = 0;

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addDaysToDateKey(dateKey, days) {
    const parts = dateKey.split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + days);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getYesterdayKey() {
    return addDaysToDateKey(getTodayKey(), -1);
  }

  function defaultState() {
    return {
      profile: {
        name: "Estudante de Psicologia",
        avatar: "🧠"
      },
      xp: 0,
      streak: 0,
      lastPlayedDate: null,
      theme: "light",
      soundEnabled: true,
      settings: {
        palette: "default", // 'default' | 'esmeralda' | 'terracota' | 'ametista' | 'oceano'
        language: "pt-BR", // 'pt-BR' | 'en' | 'es'
        soundVolume: 80, // 0..100
        fontSize: "normal", // 'normal' | 'large' | 'xlarge'
        highContrast: false,
        reduceMotion: false,
        dyslexiaFont: false,
        keyboardShortcuts: true,
        confirmOnExit: true,
        dailyGoal: 15 // 10 | 15 | 30 | 50
      },
      dailyAnswered: {},
      onboardingCompleted: false,
      difficultyMode: "adaptativo", // "adaptativo" | "facil" | "medio" | "dificil"
      libraryDepth: "completo", // "reduzido" | "completo"
      totalAnswered: 0,
      totalCorrect: 0,
      tfCorrect: 0,
      matchCorrect: 0,
      libraryAreasRead: [],
      studiedTopics: [], // Array of studied Library keys ("area:<id>" or "<levelId>")
      perfectRuns: 0,
      lastLevelId: null,
      levels: {},
      daily: {},
      // SRS Notebook: { [questionId]: { levelId, approachId, box: 0..3, nextReviewDate, wrongCount, recordedAt } }
      srs: {},
      srsMasteredTotal: 0,
      srsSessionsCompleted: 0,
      favorites: [], // Array of questionIds
      notes: [], // Array of { id, title, body, areaId, updatedAt }
      examsCompleted: 0,
      examHistory: [], // Array of recent Simulado results (max 30)
      examConfig: {
        areaIds: ["tcc", "psicanalise", "behaviorismo", "psicopatologia", "avaliacao"],
        levelIdsByArea: {},
        expandedTheoryAreas: ["tcc"],
        count: 15,
        difficulty: "misto",
        timerMinutes: 0,
        proofMode: true
      },
      cases: {},
      // Lightning 60s Mode
      lightning: {
        plays: 0,
        bestScore: 0,
        bestByArea: {}
      },
      // Flashcards SRS Mode
      flashcardsSrs: {},
      flashcardsReviewedTotal: 0,
      // Minigames progress
      minigames: {
        whoSaidItPlays: 0,
        whoSaidItBest: 0,
        whoSaidItSeen: [],
        matchSetsCompleted: [],
        matchPlays: 0,
        trueOrMythPlays: 0,
        trueOrMythBest: 0,
        trueOrMythSeen: []
      },
      // Unlocked achievement IDs
      achievements: []
    };
  }

  function normalizeExamConfig(rawCfg, fallback) {
    const base = Object.assign(
      {
        areaIds: ["tcc", "psicanalise", "behaviorismo", "psicopatologia", "avaliacao"],
        levelIdsByArea: {},
        expandedTheoryAreas: ["tcc"],
        count: 15,
        difficulty: "misto",
        timerMinutes: 0,
        proofMode: true
      },
      fallback || {}
    );
    if (!rawCfg || typeof rawCfg !== "object") return base;
    const validAreaIds = new Set((window.PsicoQuest.APPROACHES || []).map((a) => a.id));
    const areaIds = Array.isArray(rawCfg.areaIds)
      ? rawCfg.areaIds.filter((id) => validAreaIds.size === 0 || validAreaIds.has(id))
      : base.areaIds.slice();
    const levelIdsByArea = {};
    if (rawCfg.levelIdsByArea && typeof rawCfg.levelIdsByArea === "object") {
      for (const [aId, list] of Object.entries(rawCfg.levelIdsByArea)) {
        if (areaIds.includes(aId) && Array.isArray(list) && list.length > 0) {
          levelIdsByArea[aId] = Array.from(new Set(list.filter((x) => typeof x === "string")));
        }
      }
    }
    const expandedTheoryAreas = Array.isArray(rawCfg.expandedTheoryAreas)
      ? rawCfg.expandedTheoryAreas.filter((id) => areaIds.includes(id))
      : areaIds.length <= 2
      ? areaIds.slice()
      : [];
    const allowedCounts = [15, 30, 50];
    const count = allowedCounts.includes(Number(rawCfg.count)) ? Number(rawCfg.count) : base.count;
    const allowedDiffs = ["misto", "facil", "medio", "dificil"];
    const difficulty = allowedDiffs.includes(rawCfg.difficulty) ? rawCfg.difficulty : base.difficulty;
    const allowedTimers = [0, 20, 40, 60];
    const timerMinutes = allowedTimers.includes(Number(rawCfg.timerMinutes))
      ? Number(rawCfg.timerMinutes)
      : base.timerMinutes;
    const proofMode = typeof rawCfg.proofMode === "boolean" ? rawCfg.proofMode : base.proofMode;
    return { areaIds, levelIdsByArea, expandedTheoryAreas, count, difficulty, timerMinutes, proofMode };
  }

  function mergeParsedState(parsed) {
    const base = defaultState();
    const merged = Object.assign(base, parsed || {});
    merged.profile = Object.assign(base.profile, (parsed && parsed.profile) || {});
    merged.settings = Object.assign(base.settings, (parsed && parsed.settings) || {});
    merged.dailyAnswered = Object.assign({}, (parsed && parsed.dailyAnswered) || {});
    merged.minigames = Object.assign(base.minigames, (parsed && parsed.minigames) || {});
    merged.srs = Object.assign({}, (parsed && parsed.srs) || {});
    merged.srsMasteredTotal = Number((parsed && parsed.srsMasteredTotal) || 0);
    merged.favorites = Array.isArray(parsed && parsed.favorites) ? parsed.favorites.slice() : [];
    merged.notes = Array.isArray(parsed && parsed.notes) ? parsed.notes.slice() : [];
    merged.libraryAreasRead = Array.isArray(parsed && parsed.libraryAreasRead) ? parsed.libraryAreasRead.slice() : [];
    merged.studiedTopics = Array.isArray(parsed && parsed.studiedTopics) ? parsed.studiedTopics.slice() : [];
    merged.examsCompleted = Number((parsed && parsed.examsCompleted) || 0);
    merged.examHistory = Array.isArray(parsed && parsed.examHistory) ? parsed.examHistory.slice(0, 30) : [];
    merged.examConfig = normalizeExamConfig(parsed && parsed.examConfig, base.examConfig);
    merged.cases = Object.assign({}, (parsed && parsed.cases) || {});
    merged.lightning = Object.assign(base.lightning, (parsed && parsed.lightning) || {});
    merged.lightning.bestByArea = Object.assign({}, (parsed && parsed.lightning && parsed.lightning.bestByArea) || {});
    merged.flashcardsSrs = Object.assign({}, (parsed && parsed.flashcardsSrs) || {});
    merged.flashcardsReviewedTotal = Number((parsed && parsed.flashcardsReviewedTotal) || 0);
    merged.achievements = Array.isArray(parsed && parsed.achievements) ? parsed.achievements.slice() : [];
    if (parsed && typeof parsed.onboardingCompleted === "boolean") {
      merged.onboardingCompleted = parsed.onboardingCompleted;
    } else if (parsed && ((parsed.totalAnswered || 0) > 0 || (Array.isArray(parsed.notes) && parsed.notes.length > 0))) {
      merged.onboardingCompleted = true;
    } else {
      merged.onboardingCompleted = false;
    }
    cleanMasteredAndPruneSrs(merged);
    return merged;
  }

  function getStorageKey() {
    if (window.PsicoQuest.Auth && typeof window.PsicoQuest.Auth.getStateStorageKey === "function") {
      return window.PsicoQuest.Auth.getStateStorageKey();
    }
    return STORAGE_KEY;
  }

  function loadState() {
    try {
      const key = getStorageKey();
      let raw = localStorage.getItem(key);
      if (!raw && key === STORAGE_KEY) {
        // Migrate smoothly from v1 if present (guest mode only)
        raw = localStorage.getItem(LEGACY_KEY);
      }
      if (!raw) {
        const fresh = defaultState();
        const activeAcc = window.PsicoQuest.Auth && window.PsicoQuest.Auth.getActiveAccount();
        if (activeAcc && activeAcc.displayName) {
          fresh.profile.name = activeAcc.displayName;
        }
        return fresh;
      }
      const parsed = JSON.parse(raw);
      return mergeParsedState(parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function saveExamConfig(state, config) {
    state.examConfig = normalizeExamConfig(config, state.examConfig);
    saveState(state);
    return state.examConfig;
  }

  function recordExamHistory(state, entry) {
    state.examHistory = Array.isArray(state.examHistory) ? state.examHistory : [];
    state.examHistory.unshift({
      id: "exam-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      date: getTodayKey(),
      timestamp: Date.now(),
      correctCount: entry.correctCount || 0,
      totalCount: entry.totalCount || 0,
      pct: entry.totalCount ? Math.round((entry.correctCount / entry.totalCount) * 100) : 0,
      durationSeconds: typeof entry.durationSeconds === "number" ? Math.max(0, entry.durationSeconds) : null,
      proofMode: Boolean(entry.proofMode),
      areas: Array.isArray(entry.areas) ? entry.areas : [],
      topics: Array.isArray(entry.topics) ? entry.topics : []
    });
    if (state.examHistory.length > 30) {
      state.examHistory = state.examHistory.slice(0, 30);
    }
    saveState(state);
  }

  function saveState(state) {
    try {
      localStorage.setItem(getStorageKey(), JSON.stringify(state));
    } catch (e) {
      // ignore storage errors
    }
    if (window.PsicoQuest.Auth && typeof window.PsicoQuest.Auth.scheduleCloudSync === "function") {
      window.PsicoQuest.Auth.scheduleCloudSync(state);
    }
  }

  // Player numerical level curve:
  // Level 1: 0 XP, Level 2: 200 XP, Level 3: 460 XP, Level 4: 780 XP...
  function getXpThresholdForLevel(lvl) {
    if (lvl <= 1) return 0;
    let total = 0;
    for (let i = 1; i < lvl; i++) {
      total += 180 + (i - 1) * 70;
    }
    return total;
  }

  function getPlayerLevel(xp) {
    let lvl = 1;
    while (xp >= getXpThresholdForLevel(lvl + 1) && lvl < 50) {
      lvl += 1;
    }
    const currentMin = getXpThresholdForLevel(lvl);
    const nextMin = getXpThresholdForLevel(lvl + 1);
    const pct = Math.min(100, Math.round(((xp - currentMin) / (nextMin - currentMin)) * 100));

    let rank = RANKS[0];
    for (const r of RANKS) {
      if (lvl >= r.minLevel) rank = r;
    }

    return {
      level: lvl,
      currentXp: xp,
      currentMin,
      nextMin,
      xpToNext: Math.max(0, nextMin - xp),
      progressPct: pct,
      rank
    };
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function shuffle(arr, rng) {
    const copy = arr.slice();
    const rand = rng || Math.random;
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function getApproachById(approachId) {
    return (window.PsicoQuest.APPROACHES || []).find((a) => a.id === approachId) || null;
  }

  function getLevelMeta(levelId) {
    for (const approach of window.PsicoQuest.APPROACHES || []) {
      const found = approach.levels.find((l) => l.id === levelId);
      if (found) return { level: found, approach };
    }
    return null;
  }

  function getQuestionsForLevel(levelId) {
    return (window.PsicoQuest.questionsByLevel && window.PsicoQuest.questionsByLevel[levelId]) || [];
  }

  function findQuestionById(questionId) {
    for (const approach of window.PsicoQuest.APPROACHES || []) {
      for (const lvl of approach.levels) {
        const qs = getQuestionsForLevel(lvl.id);
        const found = qs.find((q) => q.id === questionId);
        if (found) return { question: found, level: lvl, approach };
      }
    }
    return null;
  }

  function prepareQuestion(q, approachMeta, levelMeta, rng) {
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex
    }));
    const shuffledOpts = shuffle(indexed, rng);
    const newCorrectIndex = shuffledOpts.findIndex((o) => o.isCorrect);
    return {
      id: q.id,
      type: "mcq",
      difficulty: q.difficulty || "medio",
      question: q.question,
      options: shuffledOpts.map((o) => o.text),
      correctIndex: newCorrectIndex,
      explanation: q.explanation,
      approachId: approachMeta ? approachMeta.id : null,
      approachName: approachMeta ? approachMeta.name : "",
      approachColor: approachMeta ? approachMeta.color : "#3B63D4",
      levelId: levelMeta ? levelMeta.id : null,
      levelTitle: levelMeta ? levelMeta.title : ""
    };
  }

  function prepareTfQuestion(item, approachMeta, levelMeta) {
    return {
      id: item.id,
      type: "tf",
      difficulty: item.difficulty || "medio",
      question: item.statement,
      isTrue: Boolean(item.isTrue),
      explanation: item.explanation,
      approachId: approachMeta ? approachMeta.id : null,
      approachName: approachMeta ? approachMeta.name : "",
      approachColor: approachMeta ? approachMeta.color : "#3B63D4",
      levelId: levelMeta ? levelMeta.id : null,
      levelTitle: levelMeta ? levelMeta.title : ""
    };
  }

  function prepareMatchQuestion(item, approachMeta, levelMeta) {
    const pairs = item.pairs.slice(0, 3);
    return {
      id: item.id,
      type: "match",
      difficulty: item.difficulty || "medio",
      question: item.prompt || "Ligue cada conceito da esquerda à sua definição ou exemplo correspondente:",
      pairs,
      leftItems: shuffle(pairs.map((p, idx) => ({ pairIdx: idx, text: p.left }))),
      rightItems: shuffle(pairs.map((p, idx) => ({ pairIdx: idx, text: p.right }))),
      explanation: item.explanation,
      approachId: approachMeta ? approachMeta.id : null,
      approachName: approachMeta ? approachMeta.name : "",
      approachColor: approachMeta ? approachMeta.color : "#3B63D4",
      levelId: levelMeta ? levelMeta.id : null,
      levelTitle: levelMeta ? levelMeta.title : ""
    };
  }

  // Maps approachId to matching tags used in MINIGAMES.trueOrMyth
  const APPROACH_TO_TAGS = {
    tcc: ["TCC"],
    psicanalise: ["Psicanálise"],
    sistemica: ["Sistêmica"],
    behaviorismo: ["Behaviorismo"],
    humanismo: ["Humanismo", "Humanismo & Existencial"],
    jung: ["Jung", "Psicologia Analítica"],
    ppb: ["Processos Básicos"],
    desenvolvimento: ["Desenvolvimento"],
    neuropsicologia: ["Neuropsicologia"],
    psicopatologia: ["Psicopatologia"],
    escolar: ["Escolar & Educação"],
    avaliacao: ["Avaliação Psicológica"],
    hospitalar: ["Psicologia Hospitalar"],
    juridica: ["Jurídica & Forense", "Psicologia Jurídica"],
    esporte: ["Esporte & e-Sports"],
    social: ["Social & Comunitária"],
    pot: ["Organizacional (POT)", "Institucional & Trabalho"],
    pesquisa: ["Pesquisa & Evidências"],
    saude_etica: ["História, Ética & SUS"]
  };

  function getTfCandidatesForLevel(levelId, approachId) {
    const bank = window.PsicoQuest.TF_BANK || [];
    const exact = bank.filter((it) => Array.isArray(it.levelIds) && it.levelIds.includes(levelId));
    const sameArea = bank.filter(
      (it) => it.approachId === approachId && (!Array.isArray(it.levelIds) || !it.levelIds.includes(levelId))
    );
    const mgTags = APPROACH_TO_TAGS[approachId] || [];
    const fromMinigames = ((window.PsicoQuest.MINIGAMES && window.PsicoQuest.MINIGAMES.trueOrMyth) || []).filter((t) =>
      mgTags.includes(t.tag)
    );
    return [...shuffle(exact), ...shuffle(sameArea), ...shuffle(fromMinigames)];
  }

  function getMatchCandidatesForLevel(levelId, approachId) {
    const bank = window.PsicoQuest.MATCH_BANK || [];
    const exact = bank.filter((it) => Array.isArray(it.levelIds) && it.levelIds.includes(levelId));
    const sameArea = bank.filter(
      (it) => it.approachId === approachId && (!Array.isArray(it.levelIds) || !it.levelIds.includes(levelId))
    );

    // Also synthesize fresh 3-pair matching cards from Library keyConcepts for that area
    const synth = [];
    const guide = ((window.PsicoQuest.LIBRARY && window.PsicoQuest.LIBRARY.approaches) || []).find(
      (g) => g.id === approachId
    );
    if (guide && Array.isArray(guide.keyConcepts) && guide.keyConcepts.length >= 3) {
      const shConcepts = shuffle(guide.keyConcepts);
      for (let i = 0; i + 2 < shConcepts.length && synth.length < 2; i += 3) {
        const chunk = shConcepts.slice(i, i + 3);
        synth.push({
          id: `mt-lib-${approachId}-${i}`,
          approachId,
          difficulty: "medio",
          prompt: "Ligue cada conceito fundamental desta área à sua explicação:",
          pairs: chunk.map((c) => ({
            left: c.term,
            right: c.plain.length > 105 ? c.plain.slice(0, 102) + "..." : c.plain
          })),
          explanation: `Esses conceitos (${chunk.map((c) => c.term).join(", ")}) formam a base teórica desta área.`
        });
      }
    }

    return [...shuffle(exact), ...shuffle(sameArea), ...synth];
  }

  /**
   * Computes the adaptive difficulty profile based on Player Level AND approach performance.
   * Returns { tier: 'iniciante'|'intermediario'|'avancado', label, quotas: { facil, medio, dificil } }
   */
  function getAdaptiveProfile(state, approachId, totalCount) {
    const count = totalCount || 15;
    const mode = state.difficultyMode || "adaptativo";

    if (mode === "facil") {
      return {
        mode,
        tier: "iniciante",
        label: "Foco Fácil",
        quotas: { facil: count, medio: 0, dificil: 0 }
      };
    }
    if (mode === "medio") {
      return {
        mode,
        tier: "intermediario",
        label: "Foco Médio",
        quotas: { facil: 0, medio: count, dificil: 0 }
      };
    }
    if (mode === "dificil") {
      return {
        mode,
        tier: "avancado",
        label: "Foco Difícil",
        quotas: { facil: 0, medio: 0, dificil: count }
      };
    }

    // Adaptive calculation
    const pLvl = getPlayerLevel(state.xp || 0).level;
    let approachAccuracy = null;
    if (approachId) {
      const app = getApproachById(approachId);
      if (app) {
        let sumScore = 0;
        let sumTotal = 0;
        for (const l of app.levels) {
          const prog = state.levels[l.id];
          if (prog && prog.plays > 0) {
            sumScore += prog.bestScore || 0;
            sumTotal += prog.bestTotal || 15;
          }
        }
        if (sumTotal > 0) approachAccuracy = sumScore / sumTotal;
      }
    }

    const globalAcc = state.totalAnswered >= 10 ? state.totalCorrect / state.totalAnswered : null;
    const effectiveAcc = approachAccuracy !== null ? approachAccuracy : globalAcc;

    let tier = "iniciante";
    if (pLvl >= 6 || (effectiveAcc !== null && effectiveAcc >= 0.82 && pLvl >= 3)) {
      tier = "avancado";
    } else if (pLvl >= 3 || (effectiveAcc !== null && effectiveAcc >= 0.65 && state.totalAnswered >= 15)) {
      tier = "intermediario";
    }

    if (tier === "iniciante") {
      const f = Math.round(count * 0.6);
      const m = Math.round(count * 0.3);
      return {
        mode,
        tier,
        label: "Adaptativo • Iniciante",
        quotas: { facil: f, medio: m, dificil: Math.max(0, count - f - m) }
      };
    }
    if (tier === "intermediario") {
      const f = Math.round(count * 0.25);
      const m = Math.round(count * 0.5);
      return {
        mode,
        tier,
        label: "Adaptativo • Intermediário",
        quotas: { facil: f, medio: m, dificil: Math.max(0, count - f - m) }
      };
    }
    const f = Math.round(count * 0.13);
    const m = Math.round(count * 0.33);
    return {
      mode,
      tier,
      label: "Adaptativo • Avançado",
      quotas: { facil: f, medio: m, dificil: Math.max(0, count - f - m) }
    };
  }

  /**
   * Picks N questions from a pool combining:
   * 1) Non-repetition (unseen > seen-not-last-missed > seen-not-last > last-run)
   * 2) Adaptive difficulty quotas (facil / medio / dificil)
   */
  function selectWithDifficultyAndNovelty(pool, count, progress, quotas, rng) {
    const seenSet = new Set((progress && progress.seenIds) || []);
    const lastRunSet = new Set((progress && progress.lastRunIds) || []);
    const missedSet = new Set((progress && progress.missedIds) || []);

    function rankWithinBucket(list) {
      const unseen = shuffle(list.filter((q) => !seenSet.has(q.id)), rng);
      const seenNotLastMissed = shuffle(
        list.filter((q) => seenSet.has(q.id) && !lastRunSet.has(q.id) && missedSet.has(q.id)),
        rng
      );
      const seenNotLast = shuffle(
        list.filter((q) => seenSet.has(q.id) && !lastRunSet.has(q.id) && !missedSet.has(q.id)),
        rng
      );
      const fromLast = shuffle(list.filter((q) => lastRunSet.has(q.id)), rng);
      return [...unseen, ...seenNotLastMissed, ...seenNotLast, ...fromLast];
    }

    const buckets = {
      facil: rankWithinBucket(pool.filter((q) => (q.difficulty || "medio") === "facil")),
      medio: rankWithinBucket(pool.filter((q) => (q.difficulty || "medio") === "medio")),
      dificil: rankWithinBucket(pool.filter((q) => (q.difficulty || "medio") === "dificil"))
    };

    const chosen = [];
    const chosenIds = new Set();

    // First pass: satisfy difficulty quotas preferring fresh/non-last-run questions
    for (const diff of ["facil", "medio", "dificil"]) {
      const target = quotas[diff] || 0;
      let taken = 0;
      for (const q of buckets[diff]) {
        if (taken >= target) break;
        if (!chosenIds.has(q.id) && (!lastRunSet.has(q.id) || pool.length <= count)) {
          chosen.push(q);
          chosenIds.add(q.id);
          taken++;
        }
      }
    }

    // Second pass: fill remaining slots prioritizing unseen/not-last-run across adjacent difficulties
    if (chosen.length < count) {
      const allRanked = rankWithinBucket(pool);
      for (const q of allRanked) {
        if (chosen.length >= count) break;
        if (!chosenIds.has(q.id)) {
          chosen.push(q);
          chosenIds.add(q.id);
        }
      }
    }

    return shuffle(chosen.slice(0, count), rng);
  }

  function buildLevelRun(levelId, state) {
    const meta = getLevelMeta(levelId);
    if (!meta) return { questions: [], profile: null };
    const mcqPool = getQuestionsForLevel(levelId);
    const totalCount = meta.level.questionsPerRun || 15;
    const progress = state.levels[levelId] || null;
    const profile = getAdaptiveProfile(state, meta.approach.id, totalCount);

    // Draw up to 4 True/False and up to 4 Match-Column randomly per run!
    const tfPool = getTfCandidatesForLevel(levelId, meta.approach.id);
    const matchPool = getMatchCandidatesForLevel(levelId, meta.approach.id);

    const tfWant = Math.min(4, tfPool.length, 2 + Math.floor(Math.random() * 3)); // 2 to 4 T/F
    const matchWant = Math.min(4, matchPool.length, 2 + Math.floor(Math.random() * 3)); // 2 to 4 Match
    const tfChosen = tfPool.slice(0, tfWant).map((it) => prepareTfQuestion(it, meta.approach, meta.level));
    const matchChosen = matchPool.slice(0, matchWant).map((it) => prepareMatchQuestion(it, meta.approach, meta.level));

    const mcqNeed = Math.max(0, totalCount - tfChosen.length - matchChosen.length);
    // Trails may repeat questions across runs, always shuffled in random order while honoring adaptive difficulty
    const mcqQuotas = getAdaptiveProfile(state, meta.approach.id, mcqNeed).quotas;
    const mcqSelected = selectWithDifficultyAndNovelty(mcqPool, mcqNeed, progress, mcqQuotas);
    const mcqChosen = mcqSelected.map((q) => prepareQuestion(q, meta.approach, meta.level));

    return {
      questions: shuffle([...mcqChosen, ...tfChosen, ...matchChosen]),
      profile
    };
  }

  /**
   * Daily Challenge: Mixes across all 10 areas (15 questions total, honoring adaptive difficulty!)
   */
  function buildDailyRun(state) {
    const today = getTodayKey();
    const dailyRecord = state.daily[today] || {
      completed: false,
      bestScore: 0,
      plays: 0,
      lastRunIds: [],
      seenIds: []
    };

    const approaches = window.PsicoQuest.APPROACHES || [];
    const totalCount = 15;
    const isFirstOfficialRun = dailyRecord.plays === 0;
    const rng = isFirstOfficialRun ? mulberry32(hashString("psicoquest-daily-v2-" + today)) : Math.random;

    const seenToday = new Set(dailyRecord.seenIds || []);
    const lastRunToday = new Set(dailyRecord.lastRunIds || []);
    const profile = getAdaptiveProfile(state, null, totalCount);

    // Pick 1-2 questions from each of the 10 areas until we have 15
    const shuffledAreas = shuffle(approaches, rng);
    const collected = [];
    const usedIds = new Set();

    // First round: 1 from each area (10 questions), second round: +1 from 5 areas = 15
    const slotsPerArea = shuffledAreas.map((_, idx) => (idx < 5 ? 2 : 1));

    shuffledAreas.forEach((approach, idx) => {
      const want = slotsPerArea[idx];
      const areaItems = [];
      for (const lvl of approach.levels) {
        const qs = getQuestionsForLevel(lvl.id);
        for (const q of qs) {
          areaItems.push({ q, level: lvl, approach });
        }
      }

      // Filter by novelty + preference for current tier difficulty
      const fresh = shuffle(areaItems.filter((it) => !seenToday.has(it.q.id) && !usedIds.has(it.q.id)), rng);
      const notLast = shuffle(
        areaItems.filter((it) => seenToday.has(it.q.id) && !lastRunToday.has(it.q.id) && !usedIds.has(it.q.id)),
        rng
      );
      const fallback = shuffle(areaItems.filter((it) => !usedIds.has(it.q.id)), rng);

      const preferredDiff =
        state.difficultyMode !== "adaptativo"
          ? state.difficultyMode
          : profile.tier === "avancado"
          ? "dificil"
          : profile.tier === "intermediario"
          ? "medio"
          : "facil";

      const ordered = [...fresh, ...notLast, ...fallback].sort((a, b) => {
        const aMatch = (a.q.difficulty || "medio") === preferredDiff ? 0 : 1;
        const bMatch = (b.q.difficulty || "medio") === preferredDiff ? 0 : 1;
        return aMatch - bMatch;
      });

      for (const it of ordered.slice(0, want)) {
        usedIds.add(it.q.id);
        collected.push(prepareQuestion(it.q, it.approach, it.level, rng));
      }
    });

    return {
      questions: shuffle(collected, rng),
      profile
    };
  }

  /* ========================================================================
     SRS (Spaced Repetition Error Notebook — capped to last 30 errors)
     ======================================================================== */
  function getSrsTimestamp(rec) {
    if (!rec) return 0;
    if (typeof rec.recordedAt === "number" && Number.isFinite(rec.recordedAt)) return rec.recordedAt;
    if (rec.lastReviewed) {
      const parsed = Date.parse(rec.lastReviewed);
      if (!Number.isNaN(parsed)) return parsed;
    }
    return 0;
  }

  function cleanMasteredAndPruneSrs(state) {
    const srs = state && state.srs ? state.srs : {};
    let cleaned = 0;
    for (const [qid, rec] of Object.entries(srs)) {
      if (rec && (rec.box || 0) >= 4) {
        delete srs[qid];
        cleaned++;
      }
    }
    if (cleaned > 0) {
      state.srsMasteredTotal = (state.srsMasteredTotal || 0) + cleaned;
    }
    pruneSrsErrors(state);
  }

  function pruneSrsErrors(state) {
    const srs = state && state.srs ? state.srs : {};
    const entries = Object.entries(srs);
    if (entries.length <= MAX_SRS_ERRORS) return;
    entries.sort((a, b) => getSrsTimestamp(b[1]) - getSrsTimestamp(a[1]));
    const trimmed = {};
    for (const [qid, rec] of entries.slice(0, MAX_SRS_ERRORS)) {
      trimmed[qid] = rec;
    }
    state.srs = trimmed;
  }

  function registerSrsError(state, questionId, levelId, approachId) {
    const today = getTodayKey();
    const prev = state.srs[questionId];
    srsOrderSeq = (srsOrderSeq + 1) % 1000;
    state.srs[questionId] = {
      levelId: levelId || (prev && prev.levelId) || null,
      approachId: approachId || (prev && prev.approachId) || null,
      box: 0,
      nextReviewDate: today,
      wrongCount: ((prev && prev.wrongCount) || 0) + 1,
      lastReviewed: today,
      recordedAt: Date.now() * 1000 + srsOrderSeq
    };
    cleanMasteredAndPruneSrs(state);
  }

  function removeSrsError(state, questionId) {
    if (state.srs && state.srs[questionId]) {
      delete state.srs[questionId];
      saveState(state);
    }
  }

  function getSrsItems(state, areaFilter) {
    const today = getTodayKey();
    const entries = Object.entries(state.srs || {});
    entries.sort((a, b) => getSrsTimestamp(b[1]) - getSrsTimestamp(a[1]));
    const out = [];
    for (const [qid, rec] of entries.slice(0, MAX_SRS_ERRORS)) {
      if ((rec.box || 0) >= 4) continue;
      const found = findQuestionById(qid);
      if (!found) continue;
      if (areaFilter && areaFilter !== "all" && found.approach.id !== areaFilter) continue;
      let status = "due";
      if (rec.nextReviewDate && rec.nextReviewDate > today) status = "scheduled";
      out.push({
        questionId: qid,
        rec,
        status,
        question: found.question,
        level: found.level,
        approach: found.approach
      });
    }
    return out;
  }

  function registerSrsSuccess(state, questionId) {
    const rec = state.srs[questionId];
    if (!rec) return;
    const today = getTodayKey();
    const nextBox = Math.min(4, (rec.box || 0) + 1);
    if (nextBox >= 4) {
      // Auto-clear mastered error to keep the 30-error window dedicated to active mistakes
      delete state.srs[questionId];
      state.srsMasteredTotal = (state.srsMasteredTotal || 0) + 1;
    } else {
      rec.box = nextBox;
      rec.lastReviewed = today;
      rec.nextReviewDate = addDaysToDateKey(today, SRS_INTERVALS[nextBox] || 1);
    }
  }

  function getSrsSummary(state) {
    const today = getTodayKey();
    const entries = Object.entries(state.srs || {});
    let dueCount = 0;
    let scheduledCount = 0;

    for (const [, rec] of entries) {
      if ((rec.box || 0) >= 4) continue;
      if (!rec.nextReviewDate || rec.nextReviewDate <= today) {
        dueCount++;
      } else {
        scheduledCount++;
      }
    }

    return {
      total: dueCount + scheduledCount,
      limit: MAX_SRS_ERRORS,
      dueCount,
      scheduledCount,
      masteredCount: state.srsMasteredTotal || 0
    };
  }

  function buildSrsRun(state, includeScheduled) {
    const today = getTodayKey();
    const entries = Object.entries(state.srs || {}).filter(([, rec]) => (rec.box || 0) < 4);
    const due = entries.filter(([, rec]) => !rec.nextReviewDate || rec.nextReviewDate <= today);
    const upcoming = entries.filter(([, rec]) => rec.nextReviewDate && rec.nextReviewDate > today);

    const list = includeScheduled ? [...shuffle(due), ...shuffle(upcoming)] : shuffle(due);
    const maxItems = includeScheduled ? MAX_SRS_ERRORS : 15;
    const questions = [];
    for (const [qid] of list.slice(0, maxItems)) {
      const found = findQuestionById(qid);
      if (found) {
        questions.push(prepareQuestion(found.question, found.approach, found.level));
      }
    }
    return questions;
  }

  /* ========================================================================
     Study Notebook: Favorites & Personal Notes
     ======================================================================== */
  function isFavorite(state, questionId) {
    return (state.favorites || []).includes(questionId);
  }

  function toggleFavorite(state, questionId) {
    state.favorites = state.favorites || [];
    const idx = state.favorites.indexOf(questionId);
    let added = false;
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
    } else {
      state.favorites.unshift(questionId);
      added = true;
    }
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { added, newAchievements };
  }

  function getFavoriteQuestions(state, areaFilter) {
    const out = [];
    for (const qid of state.favorites || []) {
      const found = findQuestionById(qid);
      if (found && (!areaFilter || areaFilter === "all" || found.approach.id === areaFilter)) {
        out.push(found);
      }
    }
    return out;
  }

  function buildFavoritesRun(state, areaFilter) {
    const items = shuffle(getFavoriteQuestions(state, areaFilter)).slice(0, 15);
    return items.map((f) => prepareQuestion(f.question, f.approach, f.level));
  }

  function saveNote(state, noteData) {
    state.notes = state.notes || [];
    const nowIso = new Date().toISOString();
    if (noteData.id) {
      const existing = state.notes.find((n) => n.id === noteData.id);
      if (existing) {
        existing.title = noteData.title;
        existing.body = noteData.body;
        existing.areaId = noteData.areaId || "geral";
        existing.updatedAt = nowIso;
      }
    } else {
      state.notes.unshift({
        id: "note-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        title: noteData.title,
        body: noteData.body,
        areaId: noteData.areaId || "geral",
        updatedAt: nowIso
      });
    }
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { newAchievements };
  }

  function deleteNote(state, noteId) {
    state.notes = (state.notes || []).filter((n) => n.id !== noteId);
    saveState(state);
  }

  /* ========================================================================
     Custom Exam / Simulado Builder (with optional specific theory/level filter)
     ======================================================================== */
  function getSelectedLevelsForArea(app, config) {
    const byArea = config && config.levelIdsByArea;
    if (byArea && Array.isArray(byArea[app.id]) && byArea[app.id].length > 0) {
      const allowed = new Set(byArea[app.id]);
      const matched = app.levels.filter((l) => allowed.has(l.id));
      if (matched.length > 0) return matched;
    }
    return app.levels;
  }

  function estimateCustomExamPool(config) {
    const areas = (window.PsicoQuest.APPROACHES || []).filter((a) => (config.areaIds || []).includes(a.id));
    let totalAvailable = 0;
    let selectedLevelsCount = 0;
    for (const app of areas) {
      const levels = getSelectedLevelsForArea(app, config);
      selectedLevelsCount += levels.length;
      for (const lvl of levels) {
        const loaded = getQuestionsForLevel(lvl.id);
        totalAvailable += loaded.length > 0 ? loaded.length : (lvl.poolSize || 24);
      }
    }
    return {
      totalAvailable,
      selectedLevelsCount,
      areaCount: areas.length
    };
  }

  function buildCustomExam(state, config) {
    // config: { areaIds: [], levelIdsByArea?: { [areaId]: string[] }, count: 15|30|50, difficulty: 'adaptativo'|'misto'|'facil'|'medio'|'dificil' }
    const areas = (window.PsicoQuest.APPROACHES || []).filter((a) => config.areaIds.includes(a.id));
    if (!areas.length) return [];
    const count = config.count || 15;
    const diffPref = config.difficulty || "misto";

    // Gather pool per area (respecting specific theories/levels if chosen)
    const perArea = Math.max(1, Math.floor(count / areas.length));
    let remainder = count - perArea * areas.length;
    const chosen = [];
    const usedIds = new Set();

    const shuffledAreas = shuffle(areas);
    for (const app of shuffledAreas) {
      const target = perArea + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;

      const selectedLevels = getSelectedLevelsForArea(app, config);
      const isCustomLevels =
        config.levelIdsByArea &&
        Array.isArray(config.levelIdsByArea[app.id]) &&
        config.levelIdsByArea[app.id].length > 0;

      if (isCustomLevels && selectedLevels.length > 1) {
        // Balance across the specifically chosen theories/topics within this area
        const perLevel = Math.max(1, Math.floor(target / selectedLevels.length));
        let lvlRem = Math.max(0, target - perLevel * selectedLevels.length);
        for (const lvl of shuffle(selectedLevels)) {
          const lvlTarget = perLevel + (lvlRem > 0 ? 1 : 0);
          if (lvlRem > 0) lvlRem--;
          const lvlItems = getQuestionsForLevel(lvl.id).map((q) => ({ q, level: lvl, approach: app }));
          let filtered = lvlItems;
          if (diffPref === "facil" || diffPref === "medio" || diffPref === "dificil") {
            const exact = lvlItems.filter((it) => (it.q.difficulty || "medio") === diffPref);
            filtered = exact.length >= lvlTarget ? exact : lvlItems;
          }
          let taken = 0;
          for (const it of shuffle(filtered)) {
            if (taken >= lvlTarget || chosen.length >= count) break;
            if (!usedIds.has(it.q.id)) {
              usedIds.add(it.q.id);
              chosen.push(prepareQuestion(it.q, it.approach, it.level));
              taken++;
            }
          }
        }
      }

      const items = [];
      for (const lvl of selectedLevels) {
        const qs = getQuestionsForLevel(lvl.id);
        for (const q of qs) items.push({ q, level: lvl, approach: app });
      }

      let filtered = items;
      if (diffPref === "facil" || diffPref === "medio" || diffPref === "dificil") {
        const exact = items.filter((it) => (it.q.difficulty || "medio") === diffPref);
        filtered = exact.length >= target ? exact : items;
      }

      for (const it of shuffle(filtered)) {
        if (chosen.filter((c) => c.approachId === app.id).length >= target) break;
        if (!usedIds.has(it.q.id)) {
          usedIds.add(it.q.id);
          chosen.push(prepareQuestion(it.q, it.approach, it.level));
        }
      }
    }

    // Top-up if any area had fewer questions than target (strictly within selected levels!)
    if (chosen.length < count) {
      const allRest = [];
      for (const app of areas) {
        const selectedLevels = getSelectedLevelsForArea(app, config);
        for (const lvl of selectedLevels) {
          for (const q of getQuestionsForLevel(lvl.id)) {
            if (!usedIds.has(q.id)) allRest.push({ q, level: lvl, approach: app });
          }
        }
      }
      for (const it of shuffle(allRest)) {
        if (chosen.length >= count) break;
        usedIds.add(it.q.id);
        chosen.push(prepareQuestion(it.q, it.approach, it.level));
      }
    }

    return shuffle(chosen.slice(0, count));
  }

  /* ========================================================================
     Global Search across Levels, Library, Cases, Glossary, and Notes
     ======================================================================== */
  function globalSearch(rawQuery, state) {
    const q = (rawQuery || "").trim().toLowerCase();
    if (!q || q.length < 2) return { levels: [], library: [], cases: [], glossary: [], notes: [] };

    const levels = [];
    const library = [];
    const topicGuides = (window.PsicoQuest.LIBRARY && window.PsicoQuest.LIBRARY.topicGuides) || {};

    for (const app of window.PsicoQuest.APPROACHES || []) {
      const appText = `${app.name} ${app.fullName} ${app.shortDesc} ${app.founders}`.toLowerCase();
      if (appText.includes(q)) {
        library.push({
          type: "area",
          areaId: app.id,
          title: app.fullName,
          subtitle: app.shortDesc,
          color: app.color,
          tag: "Guia Completo"
        });
      }
      for (const lvl of app.levels) {
        const tg = topicGuides[lvl.id];
        const hay = `${lvl.title} ${lvl.subtitle} ${app.name} ${tg ? tg.intro : ""}`.toLowerCase();
        if (hay.includes(q)) {
          levels.push({
            levelId: lvl.id,
            areaId: app.id,
            areaName: app.name,
            color: app.color,
            category: lvl.category,
            title: lvl.title,
            subtitle: lvl.subtitle
          });
          library.push({
            type: "topic",
            areaId: app.id,
            levelId: lvl.id,
            readMode: lvl.category === "teoria" ? "theories" : "issues",
            title: lvl.title,
            subtitle: app.name + " • " + lvl.subtitle,
            color: app.color,
            tag: lvl.category === "teoria" ? "Leitura: Teoria" : "Leitura: Questão"
          });
        }
      }
    }

    const cases = (window.PsicoQuest.CLINICAL_CASES || [])
      .filter((c) => `${c.title} ${c.patientName} ${c.approachName} ${c.summary}`.toLowerCase().includes(q))
      .slice(0, 6);

    const glossary = ((window.PsicoQuest.LIBRARY && window.PsicoQuest.LIBRARY.glossary) || [])
      .filter((g) => `${g.term} ${g.desc} ${g.approach}`.toLowerCase().includes(q))
      .slice(0, 8);

    const notes = (state.notes || [])
      .filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q))
      .slice(0, 5);

    return {
      levels: levels.slice(0, 8),
      library: library.slice(0, 8),
      cases,
      glossary,
      notes
    };
  }

  /* ========================================================================
     Streak & Run Recording
     ======================================================================== */
  function touchStreak(state) {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    if (state.lastPlayedDate !== today) {
      if (state.lastPlayedDate === yesterday) {
        state.streak = (state.streak || 0) + 1;
      } else {
        state.streak = 1;
      }
      state.lastPlayedDate = today;
    }
  }

  function recordRunResult(state, runInfo) {
    // runInfo: { mode: 'level'|'daily'|'srs', levelId?, correctCount, totalCount, answers: [{question, isCorrect}] }
    const today = getTodayKey();
    touchStreak(state);

    state.totalAnswered = (state.totalAnswered || 0) + runInfo.totalCount;
    state.totalCorrect = (state.totalCorrect || 0) + runInfo.correctCount;
    state.dailyAnswered = state.dailyAnswered || {};
    state.dailyAnswered[today] = (state.dailyAnswered[today] || 0) + runInfo.totalCount;

    const accuracy = runInfo.totalCount > 0 ? runInfo.correctCount / runInfo.totalCount : 0;
    if (accuracy === 1 && runInfo.totalCount >= 5) {
      state.perfectRuns = (state.perfectRuns || 0) + 1;
    }

    let earnedXp = runInfo.correctCount * 15 + 25;
    if (accuracy >= 0.8) earnedXp += 35;
    if (accuracy === 1) earnedXp += 45;
    if (runInfo.mode === "daily") earnedXp += 40;
    if (runInfo.mode === "srs") earnedXp += 30;
    if (runInfo.mode === "exam") {
      earnedXp += 60;
      state.examsCompleted = (state.examsCompleted || 0) + 1;
    }
    state.xp = (state.xp || 0) + earnedXp;

    const questionIds = runInfo.answers.map((a) => a.question.id);
    const missedIds = runInfo.answers.filter((a) => !a.isCorrect).map((a) => a.question.id);

    // Update SRS Error Notebook (for MCQ questions that exist in questionsByLevel) + T/F and Match counters
    for (const ans of runInfo.answers) {
      if (ans.question.type === "tf" && ans.isCorrect) {
        state.tfCorrect = (state.tfCorrect || 0) + 1;
      } else if (ans.question.type === "match" && ans.isCorrect) {
        state.matchCorrect = (state.matchCorrect || 0) + 1;
      }
      if (!ans.question.type || ans.question.type === "mcq") {
        if (!ans.isCorrect) {
          registerSrsError(state, ans.question.id, ans.question.levelId, ans.question.approachId);
        } else if (state.srs[ans.question.id]) {
          registerSrsSuccess(state, ans.question.id);
        }
      }
    }

    if (runInfo.mode === "srs") {
      state.srsSessionsCompleted = (state.srsSessionsCompleted || 0) + 1;
    } else if (runInfo.mode === "daily") {
      const prev = state.daily[today] || {
        completed: false,
        bestScore: 0,
        plays: 0,
        lastRunIds: [],
        seenIds: []
      };
      const seenSet = new Set([...(prev.seenIds || []), ...questionIds]);
      state.daily[today] = {
        completed: true,
        bestScore: Math.max(prev.bestScore || 0, runInfo.correctCount),
        bestTotal: runInfo.totalCount,
        plays: (prev.plays || 0) + 1,
        lastRunIds: questionIds,
        seenIds: Array.from(seenSet)
      };
    } else if (runInfo.levelId) {
      const prev = state.levels[runInfo.levelId] || {
        plays: 0,
        bestScore: 0,
        bestTotal: runInfo.totalCount,
        lastRunIds: [],
        seenIds: [],
        missedIds: []
      };
      const seenSet = new Set([...(prev.seenIds || []), ...questionIds]);
      const missedSet = new Set(prev.missedIds || []);
      const newlyMissedSet = new Set(missedIds);
      for (const qid of questionIds) {
        if (newlyMissedSet.has(qid)) missedSet.add(qid);
        else missedSet.delete(qid);
      }
      state.lastLevelId = runInfo.levelId;
      state.levels[runInfo.levelId] = {
        plays: (prev.plays || 0) + 1,
        bestScore: Math.max(prev.bestScore || 0, runInfo.correctCount),
        bestTotal: runInfo.totalCount,
        lastRunIds: questionIds,
        seenIds: Array.from(seenSet),
        missedIds: Array.from(missedSet)
      };
    }

    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { earnedXp, accuracy, newAchievements };
  }

  function recordCaseResult(state, caseId, points, maxPoints) {
    touchStreak(state);
    const prev = state.cases[caseId] || { bestPoints: 0, maxPoints, plays: 0 };
    state.cases[caseId] = {
      bestPoints: Math.max(prev.bestPoints || 0, points),
      maxPoints,
      plays: (prev.plays || 0) + 1
    };
    const earnedXp = points * 20 + 40;
    state.xp = (state.xp || 0) + earnedXp;
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { earnedXp, newAchievements };
  }

  function recordMinigameResult(state, type, score, total, extra) {
    touchStreak(state);
    const mg = state.minigames;
    let earnedXp = score * 12 + 20;

    if (type === "whoSaidIt") {
      mg.whoSaidItPlays = (mg.whoSaidItPlays || 0) + 1;
      mg.whoSaidItBest = Math.max(mg.whoSaidItBest || 0, score);
      if (extra && extra.seenIds) {
        mg.whoSaidItSeen = Array.from(new Set([...(mg.whoSaidItSeen || []), ...extra.seenIds]));
      }
    } else if (type === "trueOrMyth") {
      mg.trueOrMythPlays = (mg.trueOrMythPlays || 0) + 1;
      mg.trueOrMythBest = Math.max(mg.trueOrMythBest || 0, score);
      if (extra && extra.seenIds) {
        mg.trueOrMythSeen = Array.from(new Set([...(mg.trueOrMythSeen || []), ...extra.seenIds]));
      }
    } else if (type === "match") {
      mg.matchPlays = (mg.matchPlays || 0) + 1;
      earnedXp = 75;
      if (extra && extra.setId) {
        mg.completedMatchSets = Array.from(new Set([...(mg.completedMatchSets || []), extra.setId]));
      }
    }

    state.xp = (state.xp || 0) + earnedXp;
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { earnedXp, newAchievements };
  }

  /* ========================================================================
     Achievements System (16 Badges)
     ======================================================================== */
  function recordLibraryAreaRead(state, areaId) {
    state.libraryAreasRead = state.libraryAreasRead || [];
    if (!state.libraryAreasRead.includes(areaId)) {
      state.libraryAreasRead.push(areaId);
      const newAchievements = evaluateAchievements(state);
      saveState(state);
      return { newAchievements };
    }
    return { newAchievements: [] };
  }

  function countTotalStars(state) {
    let stars = 0;
    for (const app of window.PsicoQuest.APPROACHES || []) {
      for (const lvl of app.levels) {
        stars += getLevelStats(lvl.id, state).stars;
      }
    }
    return stars;
  }

  function countCompletedLevels(state) {
    let count = 0;
    for (const app of window.PsicoQuest.APPROACHES || []) {
      for (const lvl of app.levels) {
        if (state.levels[lvl.id] && state.levels[lvl.id].plays > 0) count++;
      }
    }
    return count;
  }

  function countTotalDiscovered(state) {
    let total = 0;
    for (const app of window.PsicoQuest.APPROACHES || []) {
      for (const lvl of app.levels) {
        const prog = state.levels[lvl.id];
        if (prog && prog.seenIds) total += prog.seenIds.length;
      }
    }
    return total;
  }

  function countExploredApproaches(state) {
    let count = 0;
    for (const app of window.PsicoQuest.APPROACHES || []) {
      const played = app.levels.some((l) => state.levels[l.id] && state.levels[l.id].plays > 0);
      if (played) count++;
    }
    return count;
  }

  function hasThreeStarsInApproach(state, approachId) {
    const app = getApproachById(approachId);
    if (!app) return false;
    return app.levels.some((l) => {
      const st = getLevelStats(l.id, state);
      return st.stars >= 3;
    });
  }

  const ACHIEVEMENTS = [
    {
      id: "first-step",
      icon: "🌱",
      title: "Primeiros Passos",
      desc: "Conclua sua primeira rodada de perguntas.",
      check: (s) => (s.totalAnswered || 0) >= 10
    },
    {
      id: "daily-hero",
      icon: "☀️",
      title: "Mente em Dia",
      desc: "Complete um Desafio Diário.",
      check: (s) => Object.values(s.daily || {}).some((d) => d.completed)
    },
    {
      id: "perfect-run",
      icon: "💎",
      title: "Precisão Cirúrgica",
      desc: "Acerte 100% das perguntas em uma rodada.",
      check: (s) => (s.perfectRuns || 0) >= 1
    },
    {
      id: "tcc-master",
      icon: "🧠",
      title: "Caçador de Distorções",
      desc: "Conquiste 3 estrelas em qualquer nível de TCC.",
      check: (s) => hasThreeStarsInApproach(s, "tcc")
    },
    {
      id: "psi-master",
      icon: "🛋️",
      title: "Mergulho no Inconsciente",
      desc: "Conquiste 3 estrelas em qualquer nível de Psicanálise.",
      check: (s) => hasThreeStarsInApproach(s, "psicanalise")
    },
    {
      id: "beh-master",
      icon: "📈",
      title: "Mestre das Contingências",
      desc: "Conquiste 3 estrelas em qualquer nível de Behaviorismo.",
      check: (s) => hasThreeStarsInApproach(s, "behaviorismo")
    },
    {
      id: "hum-master",
      icon: "🌅",
      title: "Em Busca de Sentido",
      desc: "Conquiste 3 estrelas em Humanismo & Existencial.",
      check: (s) => hasThreeStarsInApproach(s, "humanismo")
    },
    {
      id: "jung-master",
      icon: "🧭",
      title: "Integrador da Sombra",
      desc: "Conquiste 3 estrelas em Psicologia Analítica.",
      check: (s) => hasThreeStarsInApproach(s, "jung")
    },
    {
      id: "ava-player",
      icon: "📋",
      title: "Avaliador Ético",
      desc: "Complete um nível de Avaliação Psicológica.",
      check: (s) => {
        const app = getApproachById("avaliacao");
        return Boolean(app && app.levels.some((l) => s.levels[l.id] && s.levels[l.id].plays > 0));
      }
    },
    {
      id: "clinical-1",
      icon: "🩺",
      title: "Olhar Clínico",
      desc: "Finalize seu primeiro Caso Clínico no Simulador.",
      check: (s) => Object.keys(s.cases || {}).length >= 1
    },
    {
      id: "clinical-3",
      icon: "🏅",
      title: "Terapeuta Experiente",
      desc: "Finalize pelo menos 3 Casos Clínicos diferentes.",
      check: (s) => Object.keys(s.cases || {}).length >= 3
    },
    {
      id: "srs-reviewer",
      icon: "🔁",
      title: "Memória de Aço",
      desc: "Conclua uma sessão no Caderno de Erros (Revisão Espaçada).",
      check: (s) => (s.srsSessionsCompleted || 0) >= 1
    },
    {
      id: "minigame-trio",
      icon: "⚡",
      title: "Reflexo Rápido",
      desc: "Jogue todos os 3 formatos de Mini-Desafios.",
      check: (s) =>
        (s.minigames.whoSaidItPlays || 0) >= 1 &&
        (s.minigames.matchPlays || 0) >= 1 &&
        (s.minigames.trueOrMythPlays || 0) >= 1
    },
    {
      id: "polymath",
      icon: "🌐",
      title: "Polímata da Psique",
      desc: "Jogue níveis em pelo menos 5 áreas diferentes da Psicologia.",
      check: (s) => countExploredApproaches(s) >= 5
    },
    {
      id: "streak-3",
      icon: "🔥",
      title: "Constância (3 dias)",
      desc: "Complete atividades por 3 dias seguidos.",
      check: (s) => (s.streak || 0) >= 3
    },
    {
      id: "streak-7",
      icon: "🔥",
      title: "Semana Imparável (7 dias)",
      desc: "Mantenha sua sequência de estudos por 7 dias seguidos.",
      check: (s) => (s.streak || 0) >= 7
    },
    {
      id: "streak-14",
      icon: "⚡",
      title: "Hábito Consolidado (14 dias)",
      desc: "Estude psicologia por 14 dias consecutivos.",
      check: (s) => (s.streak || 0) >= 14
    },
    {
      id: "streak-30",
      icon: "👑",
      title: "Mês da Mente (30 dias)",
      desc: "Alcance a marca lendária de 30 dias seguidos.",
      check: (s) => (s.streak || 0) >= 30
    },
    {
      id: "veteran-250",
      icon: "📚",
      title: "Veterano de Estudos",
      desc: "Responda 250 questões no total na plataforma.",
      check: (s) => (s.totalAnswered || 0) >= 250
    },
    {
      id: "tf-master",
      icon: "⚖️",
      title: "Mestre do V ou F",
      desc: "Acerte 25 questões de Verdadeiro ou Falso nas trilhas.",
      check: (s) => (s.tfCorrect || 0) >= 25
    },
    {
      id: "match-master",
      icon: "🔗",
      title: "Mestre das Associações",
      desc: "Conclua 15 desafios de Ligar a Coluna nas trilhas.",
      check: (s) => (s.matchCorrect || 0) >= 15
    },
    {
      id: "levels-10",
      icon: "🗺️",
      title: "Maratonista de Trilhas",
      desc: "Complete pelo menos 10 níveis diferentes.",
      check: (s) => countCompletedLevels(s) >= 10
    },
    {
      id: "stars-50",
      icon: "⭐",
      title: "Chuva de Estrelas",
      desc: "Conquiste 50 estrelas somando todos os níveis.",
      check: (s) => countTotalStars(s) >= 50
    },
    {
      id: "stars-150",
      icon: "🌌",
      title: "Constelação Psicológica",
      desc: "Conquiste 150 estrelas somando todos os níveis.",
      check: (s) => countTotalStars(s) >= 150
    },
    {
      id: "library-reader",
      icon: "📖",
      title: "Leitor Curioso",
      desc: "Explore guias de 5 áreas diferentes na Biblioteca.",
      check: (s) => (s.libraryAreasRead || []).length >= 5
    },
    {
      id: "esporte-player",
      icon: "🏆",
      title: "Atleta Mental",
      desc: "Complete um nível de Psicologia do Esporte & e-Sports.",
      check: (s) => {
        const app = getApproachById("esporte");
        return Boolean(app && app.levels.some((l) => s.levels[l.id] && s.levels[l.id].plays > 0));
      }
    },
    {
      id: "escolar-player",
      icon: "🎓",
      title: "Olhar Escolar Crítico",
      desc: "Complete um nível de Psicologia Escolar e da Educação.",
      check: (s) => {
        const app = getApproachById("escolar");
        return Boolean(app && app.levels.some((l) => s.levels[l.id] && s.levels[l.id].plays > 0));
      }
    },
    {
      id: "theory-explorer",
      icon: "🧬",
      title: "Mestre das Vertentes",
      desc: "Jogue 3 ou mais níveis de Teorias dentro de uma mesma abordagem.",
      check: (s) =>
        (window.PsicoQuest.APPROACHES || []).some((app) => {
          const playedTheories = app.levels.filter(
            (l) => l.category === "teoria" && s.levels[l.id] && s.levels[l.id].plays > 0
          );
          return playedTheories.length >= 3;
        })
    },
    {
      id: "exam-finisher",
      icon: "📝",
      title: "Pronto para a Prova",
      desc: "Conclua seu primeiro Simulado Personalizado.",
      check: (s) => (s.examsCompleted || 0) >= 1
    },
    {
      id: "notebook-organizer",
      icon: "⭐",
      title: "Caderno Organizado",
      desc: "Favorite pelo menos 1 pergunta e crie 1 anotação pessoal.",
      check: (s) => (s.favorites || []).length >= 1 && (s.notes || []).length >= 1
    },
    {
      id: "social-pot",
      icon: "🌍",
      title: "Olhar Social & Trabalho",
      desc: "Jogue um nível de Psicologia Social ou Organizacional (POT).",
      check: (s) =>
        ["social", "pot"].some((id) => {
          const app = getApproachById(id);
          return Boolean(app && app.levels.some((l) => s.levels[l.id] && s.levels[l.id].plays > 0));
        })
    },
    {
      id: "science-ethics",
      icon: "🔬",
      title: "Cientista & Ético",
      desc: "Jogue Pesquisa & Evidências ou História, Ética & SUS.",
      check: (s) =>
        ["pesquisa", "saude_etica"].some((id) => {
          const app = getApproachById(id);
          return Boolean(app && app.levels.some((l) => s.levels[l.id] && s.levels[l.id].plays > 0));
        })
    },
    {
      id: "lightning-10",
      icon: "⚡",
      title: "Raio Psicológico",
      desc: "Acerte 10 ou mais perguntas em uma única rodada do Modo Relâmpago (60s).",
      check: (s) => Boolean(s.lightning && s.lightning.bestScore >= 10)
    },
    {
      id: "flashcards-20",
      icon: "🗂️",
      title: "Mestre dos Cartões",
      desc: "Revise 20 ou mais Flashcards de termos técnicos no modo SRS.",
      check: (s) => (s.flashcardsReviewedTotal || 0) >= 20
    },
    {
      id: "studied-10",
      icon: "🎓",
      title: "Leitor Dedicado",
      desc: "Marque 10 ou mais guias ou temas como estudados na Biblioteca.",
      check: (s) => (s.studiedTopics || []).length >= 10
    }
  ];

  function toggleStudiedTopic(state, key) {
    state.studiedTopics = state.studiedTopics || [];
    const idx = state.studiedTopics.indexOf(key);
    let studied = false;
    if (idx >= 0) {
      state.studiedTopics.splice(idx, 1);
      studied = false;
    } else {
      state.studiedTopics.push(key);
      studied = true;
    }
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { studied, newAchievements };
  }

  function isTopicStudied(state, key) {
    return Array.isArray(state.studiedTopics) && state.studiedTopics.includes(key);
  }

  function getAreaStudyProgress(areaId, state) {
    const app = getApproachById(areaId);
    if (!app) return { done: 0, total: 0, pct: 0 };
    const keys = [`area:${areaId}`, ...app.levels.map((l) => l.id)];
    const studiedSet = new Set(state.studiedTopics || []);
    let done = 0;
    for (const k of keys) {
      if (studiedSet.has(k)) done++;
    }
    return { done, total: keys.length, pct: keys.length ? Math.round((done / keys.length) * 100) : 0 };
  }

  /* ========================================================================
     Modo Relâmpago (60 segundos) — Escolha qualquer área ou Todas!
     ======================================================================== */
  function buildLightningPool(areaId) {
    const apps = window.PsicoQuest.APPROACHES || [];
    const targetApps = !areaId || areaId === "all" ? apps : apps.filter((a) => a.id === areaId);
    const items = [];

    for (const app of targetApps) {
      for (const lvl of app.levels) {
        const qs = getQuestionsForLevel(lvl.id);
        for (const q of qs) {
          items.push(prepareQuestion(q, app, lvl));
        }
      }
    }

    const tfBank = window.PsicoQuest.TF_BANK || [];
    const areaSet = new Set(targetApps.map((a) => a.id));
    for (const tf of tfBank) {
      if (!areaSet.has(tf.approachId)) continue;
      const app = getApproachById(tf.approachId);
      items.push(prepareTfQuestion(tf, app, null));
    }

    return shuffle(items);
  }

  function recordLightningResult(state, areaId, score, answered) {
    touchStreak(state);
    const key = areaId || "all";
    state.lightning = state.lightning || { plays: 0, bestScore: 0, bestByArea: {} };
    state.lightning.plays = (state.lightning.plays || 0) + 1;
    state.lightning.bestScore = Math.max(state.lightning.bestScore || 0, score);
    state.lightning.bestByArea = state.lightning.bestByArea || {};
    state.lightning.bestByArea[key] = Math.max(state.lightning.bestByArea[key] || 0, score);
    state.totalAnswered = (state.totalAnswered || 0) + answered;
    state.totalCorrect = (state.totalCorrect || 0) + score;
    const todayKey = getTodayKey();
    state.dailyAnswered = state.dailyAnswered || {};
    state.dailyAnswered[todayKey] = (state.dailyAnswered[todayKey] || 0) + answered;

    const earnedXp = score * 10 + 25;
    state.xp = (state.xp || 0) + earnedXp;
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { earnedXp, newAchievements, isNewRecord: score > 0 && score >= state.lightning.bestByArea[key] };
  }

  /* ========================================================================
     Flashcards SRS (Termos Técnicos de topicDeep + Glossário)
     ======================================================================== */
  function getAllFlashcards(areaId) {
    const lib = window.PsicoQuest.LIBRARY;
    if (!lib) return [];
    const apps = window.PsicoQuest.APPROACHES || [];
    const cards = [];
    const seenTerm = new Set();

    // 1) All technicalTerms from topicDeep (tied to exact area & level!)
    const td = lib.topicDeep || {};
    for (const app of apps) {
      if (areaId && areaId !== "all" && app.id !== areaId) continue;
      for (const lvl of app.levels) {
        const deep = td[lvl.id];
        if (!deep || !Array.isArray(deep.technicalTerms)) continue;
        deep.technicalTerms.forEach((tt, idx) => {
          const norm = String(tt.term || "").trim().toLowerCase();
          if (!norm || seenTerm.has(norm)) return;
          seenTerm.add(norm);
          cards.push({
            id: `fc:${lvl.id}:${idx}`,
            term: tt.term,
            def: tt.def,
            areaId: app.id,
            areaName: app.name,
            color: app.color,
            levelId: lvl.id,
            levelTitle: lvl.title,
            readMode: lvl.subGroup === "fases" ? "stages" : lvl.category === "teoria" ? "theories" : "issues"
          });
        });
      }
    }

    // 2) Glossary entries as complementary cards
    const appByName = {};
    apps.forEach((a) => {
      appByName[a.name.toLowerCase()] = a;
    });
    for (const g of lib.glossary || []) {
      const norm = String(g.term || "").trim().toLowerCase();
      if (!norm || seenTerm.has(norm)) continue;
      const matchedApp = appByName[String(g.approach || "").toLowerCase()] || null;
      const gAreaId = matchedApp ? matchedApp.id : "geral";
      if (areaId && areaId !== "all" && gAreaId !== areaId) continue;
      seenTerm.add(norm);
      cards.push({
        id: `fc:glos:${hashString(norm)}`,
        term: g.term,
        def: g.desc,
        areaId: gAreaId,
        areaName: matchedApp ? matchedApp.name : g.approach || "Geral",
        color: matchedApp ? matchedApp.color : "#3B63D4",
        levelId: null,
        levelTitle: "Glossário Geral",
        readMode: "all"
      });
    }

    return cards;
  }

  function getDueFlashcardsCount(state) {
    const today = getTodayKey();
    const srs = (state && state.flashcardsSrs) || {};
    let dueCount = 0;
    for (const rec of Object.values(srs)) {
      if (rec && (rec.box || 0) < 3 && rec.nextReviewDate && rec.nextReviewDate <= today) {
        dueCount++;
      }
    }
    return dueCount;
  }

  function getRecommendedNextLevel(state) {
    const approaches = window.PsicoQuest.APPROACHES || [];
    if (state && state.lastLevelId) {
      for (const app of approaches) {
        const idx = app.levels.findIndex((l) => l.id === state.lastLevelId);
        if (idx >= 0) {
          const curProg = state.levels && state.levels[state.lastLevelId];
          if (!curProg || (curProg.bestScore || 0) < Math.ceil((curProg.bestTotal || 15) * 0.7)) {
            return { approach: app, level: app.levels[idx], reasonKey: "recContinue" };
          }
          const nextInArea = app.levels
            .slice(idx + 1)
            .find((l) => !(state.levels && state.levels[l.id] && state.levels[l.id].plays > 0));
          if (nextInArea) {
            return { approach: app, level: nextInArea, reasonKey: "recNextInArea" };
          }
        }
      }
    }
    for (const app of approaches) {
      const firstUnplayed = app.levels.find((l) => !(state && state.levels && state.levels[l.id] && state.levels[l.id].plays > 0));
      if (firstUnplayed) {
        return {
          approach: app,
          level: firstUnplayed,
          reasonKey: state && state.totalAnswered > 0 ? "recNextSuggested" : "recStartBase"
        };
      }
    }
    const firstApp = approaches[0];
    return firstApp && firstApp.levels[0]
      ? { approach: firstApp, level: firstApp.levels[0], reasonKey: "recReviewTrail" }
      : null;
  }

  function getFlashcardStats(state, areaId) {
    const today = getTodayKey();
    const cards = getAllFlashcards(areaId);
    const srs = state.flashcardsSrs || {};
    let dueCount = 0;
    let masteredCount = 0;
    let newCount = 0;
    for (const c of cards) {
      const rec = srs[c.id];
      if (!rec) {
        newCount++;
      } else if (rec.box >= 3) {
        masteredCount++;
      } else if (rec.nextReviewDate <= today) {
        dueCount++;
      }
    }
    return { total: cards.length, dueCount, masteredCount, newCount };
  }

  function buildFlashcardSession(state, areaId, mode, limit) {
    const maxCards = limit || 15;
    const today = getTodayKey();
    const cards = getAllFlashcards(areaId);
    const srs = state.flashcardsSrs || {};

    const due = shuffle(cards.filter((c) => srs[c.id] && srs[c.id].box < 3 && srs[c.id].nextReviewDate <= today));
    const unseen = shuffle(cards.filter((c) => !srs[c.id]));
    const scheduled = shuffle(cards.filter((c) => srs[c.id] && srs[c.id].box < 3 && srs[c.id].nextReviewDate > today));
    const mastered = shuffle(cards.filter((c) => srs[c.id] && srs[c.id].box >= 3));

    if (mode === "due") {
      return [...due, ...scheduled, ...unseen].slice(0, maxCards);
    }
    if (mode === "new") {
      return [...unseen, ...due, ...mastered].slice(0, maxCards);
    }
    return [...due, ...unseen, ...scheduled, ...mastered].slice(0, maxCards);
  }

  function recordFlashcardReview(state, cardId, rating) {
    touchStreak(state);
    const today = getTodayKey();
    state.flashcardsSrs = state.flashcardsSrs || {};
    const prev = state.flashcardsSrs[cardId] || { box: 0, reviews: 0 };
    let nextBox = prev.box;
    let delayDays = 0;

    if (rating === "again") {
      nextBox = 0;
      delayDays = 0;
    } else if (rating === "hard") {
      nextBox = Math.min(2, Math.max(1, prev.box));
      delayDays = 1;
    } else {
      nextBox = Math.min(3, prev.box + 2);
      delayDays = nextBox >= 3 ? 5 : 2;
    }

    state.flashcardsSrs[cardId] = {
      box: nextBox,
      reviews: (prev.reviews || 0) + 1,
      nextReviewDate: addDaysToDateKey(today, delayDays)
    };
    state.flashcardsReviewedTotal = (state.flashcardsReviewedTotal || 0) + 1;
    const earnedXp = rating === "easy" ? 8 : rating === "hard" ? 6 : 4;
    state.xp = (state.xp || 0) + earnedXp;
    const newAchievements = evaluateAchievements(state);
    saveState(state);
    return { earnedXp, newAchievements };
  }

  function evaluateAchievements(state) {
    const unlockedSet = new Set(state.achievements || []);
    const newlyUnlocked = [];
    for (const ach of ACHIEVEMENTS) {
      if (!unlockedSet.has(ach.id) && ach.check(state)) {
        unlockedSet.add(ach.id);
        newlyUnlocked.push(ach);
      }
    }
    state.achievements = Array.from(unlockedSet);
    return newlyUnlocked;
  }

  function getStars(score, total) {
    if (!total) return 0;
    const pct = score / total;
    if (pct >= 0.9) return 3;
    if (pct >= 0.7) return 2;
    if (pct >= 0.45) return 1;
    return 0;
  }

  function getTotalQuestionCount() {
    let total = 0;
    for (const app of window.PsicoQuest.APPROACHES || []) {
      for (const lvl of app.levels) {
        const len = getQuestionsForLevel(lvl.id).length;
        total += len > 0 ? len : (lvl.poolSize || 24);
      }
    }
    return total;
  }

  function getLevelStats(levelId, state) {
    const pool = getQuestionsForLevel(levelId);
    const totalPool = pool.length > 0 ? pool.length : 24;
    const prog = state.levels[levelId] || null;
    const seenCount = prog ? Math.min(totalPool, (prog.seenIds || []).length) : 0;
    const bestScore = prog ? prog.bestScore || 0 : 0;
    const bestTotal = prog ? prog.bestTotal || 15 : 15;
    const plays = prog ? prog.plays || 0 : 0;
    return {
      totalPool,
      seenCount,
      plays,
      bestScore,
      bestTotal,
      stars: plays > 0 ? getStars(bestScore, bestTotal) : 0
    };
  }

  function getDailyStatus(state) {
    const today = getTodayKey();
    const rec = state.daily[today];
    return {
      dateKey: today,
      completed: Boolean(rec && rec.completed),
      bestScore: rec ? rec.bestScore || 0 : 0,
      bestTotal: rec ? rec.bestTotal || 15 : 15,
      plays: rec ? rec.plays || 0 : 0
    };
  }

  function resetProgress() {
    const fresh = defaultState();
    const activeAcc = window.PsicoQuest.Auth && window.PsicoQuest.Auth.getActiveAccount();
    if (activeAcc && activeAcc.displayName) {
      fresh.profile.name = activeAcc.displayName;
    }
    saveState(fresh);
    return fresh;
  }

  window.PsicoQuest.Engine = {
    AVATARS,
    AVATAR_CATEGORIES,
    ACHIEVEMENTS,
    loadState,
    saveState,
    mergeParsedState,
    createFreshState: defaultState,
    saveExamConfig,
    recordExamHistory,
    estimateCustomExamPool,
    resetProgress,
    getTodayKey,
    getPlayerLevel,
    getAdaptiveProfile,
    getApproachById,
    getLevelMeta,
    getQuestionsForLevel,
    findQuestionById,
    buildLevelRun,
    buildDailyRun,
    MAX_SRS_ERRORS,
    getSrsSummary,
    getSrsItems,
    removeSrsError,
    buildSrsRun,
    isFavorite,
    toggleFavorite,
    getFavoriteQuestions,
    buildFavoritesRun,
    saveNote,
    deleteNote,
    buildCustomExam,
    globalSearch,
    recordRunResult,
    recordCaseResult,
    recordMinigameResult,
    recordLibraryAreaRead,
    toggleStudiedTopic,
    isTopicStudied,
    getAreaStudyProgress,
    buildLightningPool,
    recordLightningResult,
    getAllFlashcards,
    getDueFlashcardsCount,
    getRecommendedNextLevel,
    getFlashcardStats,
    buildFlashcardSession,
    recordFlashcardReview,
    evaluateAchievements,
    getStars,
    getTotalQuestionCount,
    getLevelStats,
    getDailyStatus,
    countTotalStars,
    countCompletedLevels,
    countTotalDiscovered,
    countExploredApproaches,
    shuffle
  };
})();
