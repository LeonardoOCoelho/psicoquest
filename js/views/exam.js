(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  function renderExamHistorySection(ctx, maxItems) {
    const { ui, escapeHtml, formatSeconds, t } = ctx;
    const history = (ui.state.examHistory || []).slice(0, maxItems || 10);
    if (!history.length) return "";

    return `
      <section class="exam-history-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
          <div>
            <h2 style="font-family:var(--font-serif);margin:0 0 2px;font-size:1.3rem">${escapeHtml(t("examHistoryTitle", { n: (ui.state.examHistory || []).length }))}</h2>
            <p style="margin:0;font-size:0.84rem;color:var(--text-secondary)">${escapeHtml(t("examHistorySub"))}</p>
          </div>
        </div>
        <div class="exam-history-list">
          ${history
            .map((h) => {
              const dt = h.timestamp
                ? new Date(h.timestamp).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit" })
                : h.date || "";
              const pctColor = h.pct >= 70 ? "var(--success)" : h.pct >= 50 ? "var(--warning)" : "var(--danger)";
              const topicsText =
                h.topics && h.topics.length
                  ? h.topics.slice(0, 3).join(" • ") + (h.topics.length > 3 ? ` +${h.topics.length - 3}` : "")
                  : (h.areas || []).map((a) => a.name).slice(0, 4).join(" • ");
              return `
                <div class="exam-history-item">
                  <div class="exam-history-main">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                      <strong style="font-size:0.95rem;color:${pctColor}">${h.correctCount}/${h.totalCount} (${h.pct}%)</strong>
                      <span class="badge badge-neutral">${dt}</span>
                      <span class="badge ${h.proofMode ? "badge-adaptive" : "badge-neutral"}">${h.proofMode ? "Modo Prova" : "Imediato"}</span>
                      ${typeof h.durationSeconds === "number" ? `<span class="badge badge-neutral">⏱ ${formatSeconds(h.durationSeconds)}</span>` : ""}
                    </div>
                    <div style="font-size:0.83rem;color:var(--text-secondary)">${escapeHtml(topicsText || "Simulado personalizado")}</div>
                    ${
                      h.areas && h.areas.length > 1
                        ? `<div class="exam-history-areas">
                            ${h.areas
                              .map(
                                (a) => `<span class="badge" style="background:${a.color}1a;color:${a.color}">${escapeHtml(a.name)}: ${a.correct}/${a.total}</span>`
                              )
                              .join("")}
                          </div>`
                        : ""
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  window.PsicoQuest.Views.renderExamHistorySection = renderExamHistorySection;

  window.PsicoQuest.Views.renderExamSetup = function (ctx) {
    const { PQ, Engine, ui, ICONS, escapeHtml, t, locArea, locLevel } = ctx;
    const approaches = PQ.APPROACHES || [];
    const cfg = ui.examConfig;
    const selectedSet = new Set(cfg.areaIds);
    const selectedApproaches = approaches.filter((a) => selectedSet.has(a.id));
    const levelIdsByArea = cfg.levelIdsByArea || {};
    const expandedSet = new Set(cfg.expandedTheoryAreas || []);
    const poolInfo = Engine.estimateCustomExamPool(cfg);
    const effectiveCount = poolInfo.totalAvailable > 0 ? Math.min(cfg.count, poolInfo.totalAvailable) : 0;

    let totalCustomTopics = 0;
    for (const a of selectedApproaches) {
      const sel = levelIdsByArea[a.id];
      if (Array.isArray(sel) && sel.length > 0) totalCustomTopics += sel.length;
    }

    const theoriesSectionHtml = selectedApproaches.length
      ? `
        <div style="margin-bottom:10px">
          <strong style="font-size:0.92rem;display:block;margin-bottom:4px">
            ${escapeHtml(t("examStep2"))}${totalCustomTopics > 0 ? escapeHtml(t("examStep2Selected", { n: totalCustomTopics })) : ""}:
          </strong>
          <p style="margin:0 0 12px;font-size:0.82rem;color:var(--text-secondary)">
            ${escapeHtml(t("examStep2Desc"))}
          </p>
          <div class="exam-theories-section">
            ${selectedApproaches
              .map((a) => {
                const customIds = Array.isArray(levelIdsByArea[a.id]) && levelIdsByArea[a.id].length > 0 ? levelIdsByArea[a.id] : null;
                const customSet = customIds ? new Set(customIds) : null;
                const isExpanded = expandedSet.has(a.id);
                const theoryLevels = a.levels.filter((l) => l.category === "teoria");
                const problemLevels = a.levels.filter((l) => l.category === "problema");
                const summaryText = customIds
                  ? t("examSelectedCount", { n: customIds.length, total: a.levels.length })
                  : t("examAllCount", { n: a.levels.length, total: a.levels.length });
                const onlyTheoriesActive =
                  Boolean(customIds) &&
                  theoryLevels.length > 0 &&
                  customIds.length === theoryLevels.length &&
                  theoryLevels.every((l) => customSet.has(l.id));
                const onlyProblemsActive =
                  Boolean(customIds) &&
                  problemLevels.length > 0 &&
                  customIds.length === problemLevels.length &&
                  problemLevels.every((l) => customSet.has(l.id));

                return `
                  <div class="exam-theory-accordion" style="--accent:${a.color}">
                    <button type="button" class="exam-theory-header" data-exam-expand-area="${a.id}" aria-expanded="${isExpanded}">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        <span class="dot" style="background:${a.color};width:10px;height:10px"></span>
                        <strong style="font-size:0.9rem">${escapeHtml(locArea(a).name)}</strong>
                        <span class="badge ${customIds ? "badge-adaptive" : "badge-neutral"}">${escapeHtml(summaryText)}</span>
                      </div>
                      <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700">${escapeHtml(isExpanded ? t("examHideTheories") : t("examShowTheories"))}</span>
                    </button>
                    ${
                      isExpanded
                        ? `
                        <div class="exam-theory-body">
                          <div class="exam-theory-presets">
                            <span style="font-size:0.78rem;color:var(--text-secondary)">
                              ${escapeHtml(customIds ? t("examPickHintCustom") : t("examPickHintAll"))}
                            </span>
                            <div class="chip-group">
                              <button type="button" class="filter-chip ${!customIds ? "active" : ""}" data-exam-level-preset="all" data-exam-level-area="${a.id}" aria-pressed="${!customIds}">${escapeHtml(t("nbAll"))} (${a.levels.length})</button>
                              ${
                                theoryLevels.length > 0
                                  ? `<button type="button" class="filter-chip ${onlyTheoriesActive ? "active" : ""}" data-exam-level-preset="teoria" data-exam-level-area="${a.id}" aria-pressed="${onlyTheoriesActive}">${escapeHtml(t("examOnlyTheories", { n: theoryLevels.length }))}</button>`
                                  : ""
                              }
                              ${
                                problemLevels.length > 0
                                  ? `<button type="button" class="filter-chip ${onlyProblemsActive ? "active" : ""}" data-exam-level-preset="problema" data-exam-level-area="${a.id}" aria-pressed="${onlyProblemsActive}">${escapeHtml(t("examOnlyProblems", { n: problemLevels.length }))}</button>`
                                  : ""
                              }
                            </div>
                          </div>

                          ${
                            theoryLevels.length > 0
                              ? `
                              <div>
                                <div class="exam-theory-group-label">${escapeHtml(t("examGroupTheories"))}</div>
                                <div class="exam-theory-chips">
                                  ${theoryLevels
                                    .map((lvl) => {
                                      const isSel = Boolean(customSet && customSet.has(lvl.id));
                                      return `
                                        <button type="button" class="exam-theory-chip ${isSel ? "selected" : ""}" data-exam-level="${lvl.id}" data-exam-level-area="${a.id}" aria-pressed="${isSel}">
                                          <span>${isSel ? "✓" : "+"}</span>
                                          <span>${escapeHtml(locLevel(lvl))}</span>
                                        </button>
                                      `;
                                    })
                                    .join("")}
                                </div>
                              </div>
                            `
                              : ""
                          }

                          ${
                            problemLevels.length > 0
                              ? `
                              <div>
                                <div class="exam-theory-group-label">${escapeHtml(t("examGroupProblems"))}</div>
                                <div class="exam-theory-chips">
                                  ${problemLevels
                                    .map((lvl) => {
                                      const isSel = Boolean(customSet && customSet.has(lvl.id));
                                      return `
                                        <button type="button" class="exam-theory-chip ${isSel ? "selected" : ""}" data-exam-level="${lvl.id}" data-exam-level-area="${a.id}" aria-pressed="${isSel}">
                                          <span>${isSel ? "✓" : "+"}</span>
                                          <span>${escapeHtml(locLevel(lvl))}</span>
                                        </button>
                                      `;
                                    })
                                    .join("")}
                                </div>
                              </div>
                            `
                              : ""
                          }
                        </div>
                      `
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    return `
      <main class="container animate-in">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="modes">${ICONS.arrowLeft} ${escapeHtml(t("examBack"))}</button>
        </div>

        <section class="exam-setup-card">
          <span class="badge badge-teoria" style="margin-bottom:8px">${escapeHtml(t("examTopBadge"))}</span>
          <h1 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.75rem">${escapeHtml(t("examTitle"))}</h1>
          <p style="margin:0 0 16px;color:var(--text-secondary);font-size:0.93rem">
            ${escapeHtml(t("examSub"))}
          </p>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <strong style="font-size:0.92rem">${escapeHtml(t("examStep1", { n: cfg.areaIds.length }))}</strong>
            <div class="chip-group">
              <button class="filter-chip" data-exam-preset="all">${escapeHtml(t("examSelectAll"))}</button>
              <button class="filter-chip" data-exam-preset="bases">${escapeHtml(t("axis1Short"))}</button>
              <button class="filter-chip" data-exam-preset="abordagem">${escapeHtml(t("axis2Short"))}</button>
              <button class="filter-chip" data-exam-preset="clinica_saude">${escapeHtml(t("axis3Short"))}</button>
              <button class="filter-chip" data-exam-preset="contextos">${escapeHtml(t("axis4Short"))}</button>
              <button class="filter-chip" data-exam-preset="clear">${escapeHtml(t("examClear"))}</button>
            </div>
          </div>

          <div class="exam-areas-grid">
            ${approaches
              .map((a) => {
                const isSel = selectedSet.has(a.id);
                const customCnt =
                  isSel && Array.isArray(levelIdsByArea[a.id]) && levelIdsByArea[a.id].length > 0
                    ? levelIdsByArea[a.id].length
                    : 0;
                return `
                  <button class="exam-area-toggle ${isSel ? "selected" : ""}" style="--accent:${a.color}" data-exam-area="${a.id}" aria-pressed="${isSel}">
                    <span class="dot" style="background:${a.color};width:10px;height:10px"></span>
                    <span style="flex:1">${escapeHtml(locArea(a).name)}${customCnt ? ` <small style="color:var(--text-muted)">(${customCnt})</small>` : ""}</span>
                    <span>${isSel ? "✓" : "+"}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${theoriesSectionHtml}

          <div class="exam-options-row">
            <div class="exam-opt-box">
              <label>${escapeHtml(t("examStep3"))}</label>
              <div class="category-toggle" role="group">
                <button class="cat-btn ${cfg.count === 15 ? "active" : ""}" data-exam-count="15" aria-pressed="${cfg.count === 15}">15</button>
                <button class="cat-btn ${cfg.count === 30 ? "active" : ""}" data-exam-count="30" aria-pressed="${cfg.count === 30}">30</button>
                <button class="cat-btn ${cfg.count === 50 ? "active" : ""}" data-exam-count="50" aria-pressed="${cfg.count === 50}">50</button>
              </div>
              <p class="exam-opt-hint">
                ${
                  poolInfo.totalAvailable === 0
                    ? "—"
                    : `<strong>${escapeHtml(t("examPoolAvailable", { n: poolInfo.totalAvailable }))}</strong> (${escapeHtml(t("examTopicsUnit", { n: poolInfo.selectedLevelsCount }))})`
                }
              </p>
            </div>

            <div class="exam-opt-box">
              <label>${escapeHtml(t("examStep4"))}</label>
              <div class="category-toggle" role="group">
                <button class="cat-btn ${cfg.difficulty === "misto" ? "active" : ""}" data-exam-diff="misto" aria-pressed="${cfg.difficulty === "misto"}">${escapeHtml(t("examMixed"))}</button>
                <button class="cat-btn ${cfg.difficulty === "facil" ? "active" : ""}" data-exam-diff="facil" aria-pressed="${cfg.difficulty === "facil"}">${escapeHtml(t("diffEasy"))}</button>
                <button class="cat-btn ${cfg.difficulty === "medio" ? "active" : ""}" data-exam-diff="medio" aria-pressed="${cfg.difficulty === "medio"}">${escapeHtml(t("diffMedium"))}</button>
                <button class="cat-btn ${cfg.difficulty === "dificil" ? "active" : ""}" data-exam-diff="dificil" aria-pressed="${cfg.difficulty === "dificil"}">${escapeHtml(t("diffHard"))}</button>
              </div>
            </div>

            <div class="exam-opt-box">
              <label>${escapeHtml(t("examStep5"))}</label>
              <div class="category-toggle" role="group">
                <button class="cat-btn ${cfg.timerMinutes === 0 ? "active" : ""}" data-exam-timer="0" aria-pressed="${cfg.timerMinutes === 0}">${escapeHtml(t("examFree"))}</button>
                <button class="cat-btn ${cfg.timerMinutes === 20 ? "active" : ""}" data-exam-timer="20" aria-pressed="${cfg.timerMinutes === 20}">20m</button>
                <button class="cat-btn ${cfg.timerMinutes === 40 ? "active" : ""}" data-exam-timer="40" aria-pressed="${cfg.timerMinutes === 40}">40m</button>
                <button class="cat-btn ${cfg.timerMinutes === 60 ? "active" : ""}" data-exam-timer="60" aria-pressed="${cfg.timerMinutes === 60}">60m</button>
              </div>
            </div>

            <div class="exam-opt-box">
              <label>${escapeHtml(t("examStep6"))}</label>
              <div class="category-toggle" role="group">
                <button class="cat-btn ${cfg.proofMode ? "active" : ""}" data-exam-proof="true" aria-pressed="${cfg.proofMode}">${escapeHtml(t("examProofEnd"))}</button>
                <button class="cat-btn ${!cfg.proofMode ? "active" : ""}" data-exam-proof="false" aria-pressed="${!cfg.proofMode}">${escapeHtml(t("examProofNow"))}</button>
              </div>
              <p class="exam-opt-hint">
                ${escapeHtml(cfg.proofMode ? t("examProofHintEnd") : t("examProofHintNow"))}
              </p>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
            <span style="font-size:0.83rem;color:var(--text-secondary)">
              ${
                poolInfo.totalAvailable > 0
                  ? `${escapeHtml(t("examPoolAvailable", { n: poolInfo.totalAvailable }))} • ${escapeHtml(t("examTopicsUnit", { n: poolInfo.selectedLevelsCount }))}`
                  : ""
              }
            </span>
            <button class="btn btn-primary" style="background:#4338CA;padding:13px 24px" data-action="launch-exam" ${cfg.areaIds.length === 0 ? "disabled" : ""}>
              ${ICONS.play} ${escapeHtml(t("examStartBtn", { n: effectiveCount }))}
            </button>
          </div>
        </section>

        ${renderExamHistorySection(ctx, 10)}
      </main>
    `;
  };
})();
