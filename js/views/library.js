(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  window.PsicoQuest.Views.renderLibrary = function (ctx) {
    const { PQ, Engine, ui, ICONS, AREA_GROUPS, escapeHtml, t, locArea, locLevel } = ctx;
    function _inner() {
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
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} ${escapeHtml(t("libBackToHub"))}</button>
          </div>
          <h1 class="section-heading" style="margin-top:0">${escapeHtml(t("libCompTitle"))}</h1>
          <p class="section-sub">${escapeHtml(t("libCompSub"))}</p>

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
            <div class="case-vignette"><strong>${escapeHtml(t("libCompCaseLabel"))}</strong> ${escapeHtml(selectedCase.vignette)}</div>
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
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} ${escapeHtml(t("libBackToHub"))}</button>
          </div>
          <h1 class="section-heading" style="margin-top:0">${escapeHtml(t("libGlosTitle", { n: lib.glossary.length }))}</h1>
          <p class="section-sub">${escapeHtml(t("libGlosSub"))}</p>

          <div class="glossary-controls">
            <input
              type="search"
              id="glossary-search"
              class="search-input"
              placeholder="${escapeHtml(t("libGlosSearchPlaceholder"))}"
              value="${escapeHtml(ui.glossaryQuery)}"
            />
            <div class="chip-group">
              <button class="filter-chip ${ui.glossaryApproachFilter === "all" ? "active" : ""}" data-glossary-filter="all">${escapeHtml(t("libAll"))}</button>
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
                : `<p style="color:var(--text-muted)">${escapeHtml(t("libGlosEmpty", { q: ui.glossaryQuery }))}</p>`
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
            <strong>${escapeHtml(isFull ? t("libDepthFullTitle") : t("libDepthQuickTitle"))}</strong>
            <span>${
              isFull
                ? escapeHtml(t("libDepthFullDesc"))
                : escapeHtml(t("libDepthQuickDesc"))
            }</span>
          </div>
          <div class="depth-segmented" role="group" aria-label="Profundidade da leitura">
            <button class="depth-btn ${!isFull ? "active" : ""}" data-lib-depth="reduzido">
              ${ICONS.zap} ${escapeHtml(t("libReduced"))}
            </button>
            <button class="depth-btn ${isFull ? "active" : ""}" data-lib-depth="completo">
              ${ICONS.bookOpen} ${escapeHtml(t("libComplete"))}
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
                  ${ICONS.check} ${escapeHtml(areaIsStudied ? t("libManualStudied") : t("libMarkManualStudied"))}
                </button>
                <span class="reading-time-pill">${ICONS.clock} ${escapeHtml(t("libReadTime", { m: readMins }))}</span>
              </div>
              <button class="btn btn-secondary" style="padding:7px 13px;font-size:0.83rem" data-save-lib-note="${selectedApproach.id}" data-note-topic-title="${escapeHtml("Resumo: " + selectedApproach.name)}">
                ${ICONS.edit} ${escapeHtml(t("libSaveNoteBtn"))}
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
                    ${ICONS.check} ${escapeHtml(topicStudied ? t("libStudiedDone") : t("libMarkStudied"))}
                  </button>
                  <span class="reading-time-pill">${ICONS.clock} ${escapeHtml(t("libReadTime", { m: tpReadMins }))}</span>
                </div>
                <button class="btn btn-secondary" style="padding:7px 13px;font-size:0.83rem" data-save-lib-note="${selectedApproach.id}" data-note-topic-title="${escapeHtml(activeTopicLvl.title)}">
                  ${ICONS.edit} ${escapeHtml(t("libSaveNoteBtn"))}
                </button>
              </div>

              <span class="badge ${activeTopicLvl.category === "teoria" ? "badge-teoria" : "badge-problema"}">
                ${badgeTxt} • ${escapeHtml(selectedApproach.name)}
              </span>
              ${
                topicStudied
                  ? `<div class="study-loop-cta is-done"><span>✓ <strong>${escapeHtml(t("libStudiedCta"))}</strong></span><button type="button" class="btn btn-primary" style="background:${selectedApproach.color};padding:8px 14px;font-size:0.84rem" data-start-level="${activeTopicLvl.id}">${ICONS.play} ${escapeHtml(t("libTestNowBtn"))}</button></div>`
                  : ""
              }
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
                  ${ICONS.play} ${escapeHtml(t("libPracticeTopicBtn"))}
                </button>
                <button class="btn btn-secondary" data-lib-read-mode="all">
                  ${ICONS.bookOpen} ${escapeHtml(t("libBackManualBtn", { area: locArea(selectedApproach).name }))}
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
                  <h4>${escapeHtml(locLevel(lvl))}</h4>
                  <p>${escapeHtml(lvl.subtitle)}</p>
                  <span style="font-size:0.8rem;font-weight:700;color:${selectedApproach.color};margin-top:4px;display:inline-flex;align-items:center;gap:4px">
                    ${escapeHtml(isFull ? t("libReadFullLink") : t("libReadQuickLink"))} ${ICONS.arrowRight}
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
            <button class="btn btn-secondary" data-lib-mode="hub">${ICONS.arrowLeft} ${escapeHtml(t("libBackToAllAreas"))}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-secondary" data-start-flashcards="${selectedApproach.id}">
                🗂️ ${escapeHtml(t("libFlashcardsAreaBtn", { area: locArea(selectedApproach).name }))}
              </button>
              <button class="btn btn-primary" style="background:${selectedApproach.color}" data-practice-approach="${selectedApproach.id}">
                ${ICONS.play} ${escapeHtml(t("libGoLevelsBtn"))}
              </button>
            </div>
          </div>

          <section class="selected-area-hero" style="--accent:${selectedApproach.color}">
            <div class="approach-title-wrap">
              <div class="approach-icon-badge" style="background:${selectedApproach.color}">
                ${ICONS[selectedApproach.icon] || ICONS.brain}
              </div>
              <div style="flex:1">
                <h1 style="font-family:var(--font-serif);margin:0;font-size:1.55rem">${escapeHtml(locArea(selectedApproach).fullName)}</h1>
                <div class="approach-founders" style="margin-top:4px">Referências: ${escapeHtml(selectedApproach.founders)}</div>
                <div style="display:flex;align-items:center;gap:10px;margin-top:8px;max-width:340px">
                  <div class="mini-progress" style="flex:1"><div class="mini-progress-fill" style="width:${areaProg.pct}%;--accent:${selectedApproach.color}"></div></div>
                  <span style="font-size:0.77rem;font-weight:700;color:var(--text-secondary)">${escapeHtml(t("libStudiedCount", { done: areaProg.done, total: areaProg.total }))} (${areaProg.pct}%)</span>
                </div>
              </div>
            </div>
          </section>

          ${renderDepthSwitch()}

          <div class="read-mode-tabs" style="--accent:${selectedApproach.color}" role="tablist">
            <button class="read-mode-btn ${ui.libraryReadMode === "all" ? "active" : ""}" data-lib-read-mode="all">
              ${ICONS.bookOpen} ${escapeHtml(t("libTabAll"))}
            </button>
            <button class="read-mode-btn ${ui.libraryReadMode === "theories" ? "active" : ""}" data-lib-read-mode="theories">
              ${ICONS.layers} ${escapeHtml(isDev ? t("libTabAuthors") : t("libTabTheories"))} (${theories.length})
            </button>
            ${
              stages.length > 0
                ? `
              <button class="read-mode-btn ${ui.libraryReadMode === "stages" ? "active" : ""}" data-lib-read-mode="stages">
                ${ICONS.sprout} ${escapeHtml(t("libTabStages"))} (${stages.length})
              </button>
            `
                : ""
            }
            <button class="read-mode-btn ${ui.libraryReadMode === "issues" ? "active" : ""}" data-lib-read-mode="issues">
              ${ICONS.target} ${escapeHtml(t("libTabIssues"))} (${issues.length})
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
                <span class="badge badge-neutral">${escapeHtml(t("libStudiedCount", { done: prog.done, total: prog.total }))}</span>
              </div>
              <div>
                <h3>${escapeHtml(locArea(a).name)}</h3>
                <p style="margin-top:4px">${escapeHtml(locArea(a).shortDesc)}</p>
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
                  <span>${escapeHtml(t("libCompletedPct", { pct: prog.pct }))}</span>
                  <span class="open-cue">${escapeHtml(t("libStudyBtn"))} ${ICONS.arrowRight}</span>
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
            <h1 class="section-heading" style="margin:0 0 4px">${escapeHtml(t("libTitle"))}</h1>
            <p class="section-sub" style="margin:0">
              ${escapeHtml(t("libSub", { n: approaches.length }))}
            </p>
          </div>
          <div class="depth-segmented" role="group" aria-label="Profundidade padrão da biblioteca">
            <button class="depth-btn ${!isFullHub ? "active" : ""}" data-lib-depth="reduzido">
              ${ICONS.zap} ${escapeHtml(t("libDepthReduced"))}
            </button>
            <button class="depth-btn ${isFullHub ? "active" : ""}" data-lib-depth="completo">
              ${ICONS.bookOpen} ${escapeHtml(t("libDepthComplete"))}
            </button>
          </div>
        </div>

        <section class="library-shortcuts">
          <button class="shortcut-card" data-action="toggle-lib-intro">
            <div class="shortcut-icon">${ICONS.bookOpen}</div>
            <div>
              <strong>${escapeHtml(t("libShortcutIntroTitle"))}</strong>
              <span>${escapeHtml(ui.libraryIntroOpen ? t("libShortcutIntroHide") : t("libShortcutIntroShow"))}</span>
            </div>
          </button>

          <button class="shortcut-card" data-lib-mode="comparator">
            <div class="shortcut-icon">${ICONS.columns}</div>
            <div>
              <strong>${escapeHtml(t("libShortcutCompTitle"))}</strong>
              <span>${escapeHtml(t("libShortcutCompSub"))}</span>
            </div>
          </button>

          <button class="shortcut-card" data-lib-mode="glossary">
            <div class="shortcut-icon">${ICONS.search}</div>
            <div>
              <strong>${escapeHtml(t("libShortcutGlosTitle"))}</strong>
              <span>${escapeHtml(t("libShortcutGlosSub", { n: lib.glossary.length }))}</span>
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
            <div class="area-group-title">${ICONS[g.icon] || ICONS.layers} ${escapeHtml(t(g.id === "bases" ? "axis1Title" : g.id === "abordagem" ? "axis2Title" : g.id === "clinica_saude" ? "axis3Title" : "axis4Title"))} (${groupAreas.length})</div>
            <section class="area-grid">${renderLibAreaCards(groupAreas)}</section>
          `;
        }).join("")}
      </main>
    `;
  }

      return renderLibrary();
    }
    return _inner();
  };
})();