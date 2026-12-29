(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  const scriptPromises = {};

  function loadScript(src) {
    if (scriptPromises[src]) return scriptPromises[src];
    scriptPromises[src] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => resolve(src);
      s.onerror = () => {
        delete scriptPromises[src];
        reject(new Error("Falha ao carregar " + src));
      };
      document.head.appendChild(s);
    });
    return scriptPromises[src];
  }

  function loadSequential(list) {
    return list.reduce((p, src) => p.then(() => loadScript(src)), Promise.resolve());
  }

  function loadParallel(list) {
    const unique = Array.from(new Set(list));
    return Promise.all(unique.map(loadScript));
  }

  // Optional per-level bundles (ready for 50-question/theory split without loading whole area)
  const LEVEL_QUESTION_FILES = {};

  const AREA_QUESTION_FILES = {
    tcc: [
      "js/data/tcc.js",
      "js/data/tcc_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_clinicas.js"
    ],
    psicanalise: [
      "js/data/psicanalise.js",
      "js/data/psicanalise_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_clinicas.js"
    ],
    sistemica: [
      "js/data/sistemica.js",
      "js/data/sistemica_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_clinicas.js"
    ],
    behaviorismo: [
      "js/data/behaviorismo.js",
      "js/data/abordagens_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_expansao.js"
    ],
    humanismo: [
      "js/data/humanismo.js",
      "js/data/abordagens_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_expansao.js"
    ],
    jung: [
      "js/data/jung.js",
      "js/data/abordagens_extra.js",
      "js/data/abordagens_problemas.js",
      "js/data/clinica_problemas_extra.js",
      "js/data/extra_theories_expansao.js"
    ],
    ppb: ["js/data/ppb.js", "js/data/extra_areas_24stars.js"],
    desenvolvimento: ["js/data/desenvolvimento_autores.js", "js/data/desenvolvimento_fases.js"],
    neuropsicologia: [
      "js/data/neuropsicologia.js",
      "js/data/neuro_transtornos.js",
      "js/data/extra_areas_24stars.js",
      "js/data/neuro_pesquisa_extra.js"
    ],
    psicopatologia: ["js/data/psicopatologia.js", "js/data/psicopatologia_extra.js"],
    escolar: ["js/data/escolar.js", "js/data/escolar_extra.js", "js/data/extra_areas_24stars.js"],
    avaliacao: ["js/data/avaliacao.js", "js/data/extra_areas_24stars.js"],
    hospitalar: ["js/data/hospitalar.js"],
    esporte: ["js/data/esporte.js"],
    juridica: ["js/data/juridica.js"],
    social: ["js/data/social.js", "js/data/social_saude_extra.js"],
    pot: ["js/data/pot.js", "js/data/institucional_trabalho.js"],
    pesquisa: ["js/data/pesquisa.js", "js/data/neuro_pesquisa_extra.js"],
    saude_etica: ["js/data/saude_etica.js", "js/data/social_saude_extra.js"]
  };

  // Unified rebuilt Library architecture under js/data/library/
  const LIBRARY_CORE_FILES = [
    "js/data/library/core.js",
    "js/data/library/diagrams.js"
  ];

  const LIBRARY_AREA_FILES = [
    "js/data/library/areas_abordagens.js",
    "js/data/library/areas_bases.js",
    "js/data/library/areas_clinica_saude.js",
    "js/data/library/areas_contextos.js"
  ];

  const LIBRARY_TOPIC_FILES = [
    "js/data/library/topics_abordagens_a.js",
    "js/data/library/topics_abordagens_b.js",
    "js/data/library/topics_bases.js",
    "js/data/library/topics_clinica_saude.js",
    "js/data/library/topics_contextos.js"
  ];

  const LIBRARY_BY_AREA = {
    tcc: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_a.js"],
    psicanalise: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_a.js"],
    sistemica: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_a.js"],
    behaviorismo: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_b.js"],
    humanismo: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_b.js"],
    jung: ["js/data/library/areas_abordagens.js", "js/data/library/topics_abordagens_b.js"],
    ppb: ["js/data/library/areas_bases.js", "js/data/library/topics_bases.js"],
    desenvolvimento: ["js/data/library/areas_bases.js", "js/data/library/topics_bases.js"],
    neuropsicologia: ["js/data/library/areas_bases.js", "js/data/library/topics_bases.js"],
    pesquisa: ["js/data/library/areas_bases.js", "js/data/library/topics_bases.js"],
    psicopatologia: ["js/data/library/areas_clinica_saude.js", "js/data/library/topics_clinica_saude.js"],
    avaliacao: ["js/data/library/areas_clinica_saude.js", "js/data/library/topics_clinica_saude.js"],
    hospitalar: ["js/data/library/areas_clinica_saude.js", "js/data/library/topics_clinica_saude.js"],
    saude_etica: ["js/data/library/areas_clinica_saude.js", "js/data/library/topics_clinica_saude.js"],
    escolar: ["js/data/library/areas_contextos.js", "js/data/library/topics_contextos.js"],
    pot: ["js/data/library/areas_contextos.js", "js/data/library/topics_contextos.js"],
    social: ["js/data/library/areas_contextos.js", "js/data/library/topics_contextos.js"],
    juridica: ["js/data/library/areas_contextos.js", "js/data/library/topics_contextos.js"],
    esporte: ["js/data/library/areas_contextos.js", "js/data/library/topics_contextos.js"]
  };

  const MODES_INTERACTIVE_CHAIN = [
    "js/data/cases.js",
    "js/data/cases_extra.js",
    "js/data/minigames.js",
    "js/data/minigames_extra.js",
    "js/data/interactive_bank.js",
    "js/data/interactive_extra.js",
    "js/data/interactive_bank_2.js"
  ];

  let libCorePromise = null;
  let libFullPromise = null;
  let modesPromise = null;
  let allQuestionsPromise = null;

  function loadLibraryCore() {
    if (!libCorePromise) {
      libCorePromise = loadSequential(LIBRARY_CORE_FILES);
    }
    return libCorePromise;
  }

  function loadLibraryArea(areaId) {
    return loadLibraryCore().then(() => {
      const files = LIBRARY_BY_AREA[areaId] || LIBRARY_AREA_FILES;
      return loadParallel(files);
    });
  }

  function loadLibraryBase() {
    return loadLibraryCore().then(() => loadParallel(LIBRARY_AREA_FILES));
  }

  function loadLibraryFull() {
    if (!libFullPromise) {
      libFullPromise = loadLibraryCore().then(() => loadParallel(LIBRARY_AREA_FILES.concat(LIBRARY_TOPIC_FILES)));
    }
    return libFullPromise;
  }

  function loadModesAndInteractive() {
    if (!modesPromise) {
      modesPromise = loadSequential(MODES_INTERACTIVE_CHAIN);
    }
    return modesPromise;
  }

  function loadLevelQuestions(levelId, areaId) {
    if (levelId && LEVEL_QUESTION_FILES[levelId]) {
      const files = Array.isArray(LEVEL_QUESTION_FILES[levelId])
        ? LEVEL_QUESTION_FILES[levelId]
        : [LEVEL_QUESTION_FILES[levelId]];
      return Promise.all([loadParallel(files), loadModesAndInteractive(), areaId ? loadLibraryArea(areaId) : Promise.resolve()]);
    }
    return loadAreaQuestions(areaId);
  }

  function loadAreaQuestions(areaId) {
    const files = AREA_QUESTION_FILES[areaId] || [];
    return Promise.all([loadParallel(files), loadModesAndInteractive(), loadLibraryArea(areaId)]);
  }

  function loadAreasQuestions(areaIds, levelIdsByArea) {
    const files = [];
    (areaIds || []).forEach((id) => {
      const specificLevels = levelIdsByArea && Array.isArray(levelIdsByArea[id]) && levelIdsByArea[id].length > 0 ? levelIdsByArea[id] : null;
      if (specificLevels && specificLevels.every((lid) => Boolean(LEVEL_QUESTION_FILES[lid]))) {
        specificLevels.forEach((lid) => {
          const entry = LEVEL_QUESTION_FILES[lid];
          (Array.isArray(entry) ? entry : [entry]).forEach((f) => files.push(f));
        });
      } else {
        (AREA_QUESTION_FILES[id] || []).forEach((f) => files.push(f));
      }
    });
    return Promise.all([loadParallel(files), loadModesAndInteractive()]);
  }

  function loadAllQuestions() {
    if (!allQuestionsPromise) {
      const allFiles = [];
      Object.keys(AREA_QUESTION_FILES).forEach((k) => {
        AREA_QUESTION_FILES[k].forEach((f) => allFiles.push(f));
      });
      allQuestionsPromise = Promise.all([loadParallel(allFiles), loadModesAndInteractive()]);
    }
    return allQuestionsPromise;
  }

  function loadForSearch() {
    return Promise.all([loadLibraryFull(), loadModesAndInteractive()]);
  }

  window.PsicoQuest.Loader = {
    LEVEL_QUESTION_FILES,
    AREA_QUESTION_FILES,
    LIBRARY_CORE_FILES,
    LIBRARY_AREA_FILES,
    LIBRARY_TOPIC_FILES,
    MODES_INTERACTIVE_CHAIN,
    loadLibraryCore,
    loadLibraryArea,
    loadLibraryBase,
    loadLibraryFull,
    loadModesAndInteractive,
    loadLevelQuestions,
    loadAreaQuestions,
    loadAreasQuestions,
    loadAllQuestions,
    loadForSearch
  };
})();
