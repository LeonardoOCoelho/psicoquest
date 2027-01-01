(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  const AXIS_I18N_MAP = {
    bases: { short: "axis1Short", title: "axis1Title", sub: "axis1Sub" },
    abordagem: { short: "axis2Short", title: "axis2Title", sub: "axis2Sub" },
    clinica_saude: { short: "axis3Short", title: "axis3Title", sub: "axis3Sub" },
    contextos: { short: "axis4Short", title: "axis4Title", sub: "axis4Sub" }
  };

  function bindModes(ctx) {
    const { PQ, Engine, ui, ICONS, AREA_GROUPS, escapeHtml, renderStars, renderDiffBadge, t, locArea } = ctx;

    function renderModesHub() {
      const st = ui.state;
      const approaches = PQ.APPROACHES || [];
      const allCases = PQ.CLINICAL_CASES || [];
      const activeTab = ui.modesTab || "exam";
      const lgBest = (st.lightning && st.lightning.bestByArea && st.lightning.bestByArea[ui.lightningAreaId]) || 0;
      const fcStats = Engine.getFlashcardStats(st, ui.flashcardAreaId);

      let tabBodyHtml = "";

      if (activeTab === "exam") {
        const historyHtml = window.PsicoQuest.Views.renderExamHistorySection
          ? window.PsicoQuest.Views.renderExamHistorySection(ctx, 5)
          : "";
        tabBodyHtml = `
          <section class="srs-banner" style="border-left-color:#4338CA;margin-bottom:20px">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
              <div style="max-width:640px">
                <span class="badge badge-teoria" style="margin-bottom:8px">${escapeHtml(t("modesExamBadge"))}</span>
                <h2>${escapeHtml(t("modesExamTitle"))}</h2>
                <p>${escapeHtml(t("modesExamDesc"))}</p>
              </div>
              <button class="btn btn-primary" style="background:#4338CA" data-nav="exam-setup">
                ${ICONS.fileText} ${escapeHtml(t("modesExamBtn"))}
              </button>
            </div>
            <div class="srs-stats-row" style="margin-top:16px">
              <div class="srs-stat-box">
                <strong style="color:#4338CA">${approaches.length}</strong>
                <span>${escapeHtml(t("modesExamCard1"))}</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:#4338CA">🔒</strong>
                <span>${escapeHtml(t("modesExamCard2"))}</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:#4338CA">📊</strong>
                <span>${escapeHtml(t("modesExamCard3"))}</span>
              </div>
            </div>
          </section>
          ${historyHtml}
        `;
      } else if (activeTab === "cases") {
        // Clinical Cases organized into the 4 Curriculum Axes (similar to Trails!)
        const groupFilter = ui.caseGroupFilter || "all";
        const areaFilter = ui.caseAreaFilter || "all";
        const diffFilter = ui.caseDiffFilter || "all";
        const statusFilter = ui.caseStatusFilter || "all";
        const qLower = (ui.caseSearchQuery || "").trim().toLowerCase();

        const getCaseGroup = (c) => {
          const app = Engine.getApproachById(c.approachId);
          return app ? app.group : "abordagem";
        };

        const matchesNonGroup = (c) => {
          if (areaFilter !== "all" && c.approachName !== areaFilter) return false;
          if (diffFilter !== "all" && (c.difficulty || "medio") !== diffFilter) return false;
          const isDone = Boolean(st.cases && st.cases[c.id]);
          if (statusFilter === "done" && !isDone) return false;
          if (statusFilter === "todo" && isDone) return false;
          if (qLower) {
            const hay = `${c.title} ${c.patientName} ${c.approachName} ${c.summary}`.toLowerCase();
            if (!hay.includes(qLower)) return false;
          }
          return true;
        };

        const casesInGroupScope =
          groupFilter === "all" ? allCases : allCases.filter((c) => getCaseGroup(c) === groupFilter);
        const areaChips = Array.from(new Set(casesInGroupScope.map((c) => c.approachName)));
        const visibleCases = casesInGroupScope.filter(matchesNonGroup);
        const hasActiveFilters = Boolean(
          qLower || diffFilter !== "all" || statusFilter !== "all" || areaFilter !== "all" || groupFilter !== "all"
        );

        const renderCaseCard = (c) => {
          const app = Engine.getApproachById(c.approachId);
          const color = app ? app.color : "#3B63D4";
          const prog = st.cases[c.id];
          return `
            <article class="case-card" style="--accent:${color}">
              <div class="case-head">
                <div class="case-emoji">${c.patientEmoji}</div>
                <div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                    <span class="badge" style="background:${color}1f;color:${color}">${escapeHtml(app ? locArea(app).name : c.approachName)}</span>
                    ${renderDiffBadge(c.difficulty)}
                  </div>
                  <h3 style="margin:0;font-size:1.02rem">${escapeHtml(c.title)}</h3>
                  <span style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(c.patientName)} • ${escapeHtml(t("casesTurnsUnit"))}</span>
                </div>
              </div>
              <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);flex-grow:1">${escapeHtml(c.summary)}</p>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px">
                <span style="font-size:0.78rem;font-weight:700;color:${prog ? "var(--success)" : "var(--text-muted)"}">
                  ${escapeHtml(prog ? t("casesBestPts", { best: prog.bestPoints, max: prog.maxPoints }) : t("casesNotPlayed"))}
                </span>
                <button class="btn btn-primary" style="background:${color};padding:8px 14px;font-size:0.84rem" data-start-case="${c.id}">
                  ${ICONS.play} ${escapeHtml(prog ? t("casesReplayBtn") : t("casesStartBtn"))}
                </button>
              </div>
            </article>
          `;
        };

        const groupedCasesHtml = (AREA_GROUPS || [])
          .filter((g) => groupFilter === "all" || groupFilter === g.id)
          .map((g) => {
            const gCases = visibleCases.filter((c) => getCaseGroup(c) === g.id);
            if (!gCases.length) return "";
            const totalAxisCases = allCases.filter((c) => getCaseGroup(c) === g.id);
            const doneAxisCases = totalAxisCases.filter((c) => st.cases && st.cases[c.id]).length;
            const map = AXIS_I18N_MAP[g.id];
            const axisTitle = map ? t(map.title) : g.title;
            const axisSub = map ? t(map.sub) : g.subtitle;
            return `
              <div class="trail-axis-header">
                <div>
                  <div class="area-group-title" style="margin:0">${ICONS[g.icon] || ICONS.layers} ${escapeHtml(axisTitle)}</div>
                  ${axisSub ? `<p class="trail-axis-sub">${escapeHtml(axisSub)}</p>` : ""}
                </div>
                <span class="badge badge-neutral">${gCases.length} • ${escapeHtml(t("casesAxisCount", { done: doneAxisCases, total: totalAxisCases.length }))}</span>
              </div>
              <section class="cases-grid" style="margin-bottom:22px">${gCases.map(renderCaseCard).join("")}</section>
            `;
          })
          .filter(Boolean)
          .join("");

        tabBodyHtml = `
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:14px">
            <div>
              <h2 class="section-heading" style="margin:0 0 4px">${escapeHtml(t("casesTitle", { n: allCases.length }))}</h2>
              <p class="section-sub" style="margin:0">${escapeHtml(t("casesSub"))}</p>
            </div>
            <span class="badge badge-neutral">${escapeHtml(t("casesShowingCount", { shown: visibleCases.length, total: allCases.length }))}</span>
          </div>

          <div class="trails-controls-bar" style="margin-bottom:12px">
            <div class="category-toggle" style="flex-wrap:wrap" role="group">
              <button type="button" class="cat-btn ${groupFilter === "all" ? "active" : ""}" data-case-group="all" aria-pressed="${groupFilter === "all"}">${escapeHtml(t("casesAllAxes", { n: allCases.length }))}</button>
              ${(AREA_GROUPS || [])
                .map((g) => {
                  const cnt = allCases.filter((c) => getCaseGroup(c) === g.id).length;
                  const map = AXIS_I18N_MAP[g.id];
                  const lbl = map ? t(map.short) : g.shortLabel;
                  return `<button type="button" class="cat-btn ${groupFilter === g.id ? "active" : ""}" data-case-group="${g.id}" aria-pressed="${groupFilter === g.id}">${escapeHtml(lbl)} (${cnt})</button>`;
                })
                .join("")}
            </div>

            <div class="note-search-wrap trails-search-box">
              ${ICONS.search}
              <input
                id="case-search-input"
                class="note-search-input"
                type="search"
                placeholder="${escapeHtml(t("casesSearchPlaceholder"))}"
                aria-label="${escapeHtml(t("casesSearchPlaceholder"))}"
                value="${escapeHtml(ui.caseSearchQuery || "")}"
              />
            </div>
          </div>

          <div class="cases-filter-bar">
            <div class="category-toggle" role="group" aria-label="Status">
              <button type="button" class="cat-btn ${statusFilter === "all" ? "active" : ""}" data-case-status="all" aria-pressed="${statusFilter === "all"}">${escapeHtml(t("casesStatusAll"))}</button>
              <button type="button" class="cat-btn ${statusFilter === "todo" ? "active" : ""}" data-case-status="todo" aria-pressed="${statusFilter === "todo"}">${escapeHtml(t("casesStatusTodo"))}</button>
              <button type="button" class="cat-btn ${statusFilter === "done" ? "active" : ""}" data-case-status="done" aria-pressed="${statusFilter === "done"}">${escapeHtml(t("casesStatusDone"))}</button>
            </div>

            <div class="category-toggle" role="group" aria-label="${escapeHtml(t("casesDiffAll"))}">
              <button type="button" class="cat-btn ${diffFilter === "all" ? "active" : ""}" data-case-diff="all" aria-pressed="${diffFilter === "all"}">${escapeHtml(t("casesDiffAll"))}</button>
              <button type="button" class="cat-btn ${diffFilter === "facil" ? "active" : ""}" data-case-diff="facil" aria-pressed="${diffFilter === "facil"}">${escapeHtml(t("diffEasy"))}</button>
              <button type="button" class="cat-btn ${diffFilter === "medio" ? "active" : ""}" data-case-diff="medio" aria-pressed="${diffFilter === "medio"}">${escapeHtml(t("diffMedium"))}</button>
              <button type="button" class="cat-btn ${diffFilter === "dificil" ? "active" : ""}" data-case-diff="dificil" aria-pressed="${diffFilter === "dificil"}">${escapeHtml(t("diffHard"))}</button>
            </div>
          </div>

          <div class="chip-group" style="margin-bottom:18px">
            <button class="filter-chip ${areaFilter === "all" ? "active" : ""}" data-case-filter="all">${escapeHtml(t("casesStatusAll"))} (${casesInGroupScope.length})</button>
            ${areaChips
              .map(
                (name) => `
              <button class="filter-chip ${areaFilter === name ? "active" : ""}" data-case-filter="${escapeHtml(name)}">
                ${escapeHtml(name)}
              </button>
            `
              )
              .join("")}
          </div>

          ${
            groupedCasesHtml ||
            `
              <div class="note-editor-card" style="text-align:center;padding:34px 20px">
                <div style="font-size:2rem">🔎</div>
                <h3 style="margin:0">${escapeHtml(t("casesEmptyTitle"))}</h3>
                <p style="margin:0;color:var(--text-secondary)">${escapeHtml(t("casesEmptyDesc"))}</p>
                ${
                  hasActiveFilters
                    ? `<div style="margin-top:8px"><button type="button" class="btn btn-secondary" data-action="clear-case-filters">${escapeHtml(t("casesClearFilters"))}</button></div>`
                    : ""
                }
              </div>
            `
          }
        `;
      } else if (activeTab === "flashcards") {
        tabBodyHtml = `
          <div style="margin-bottom:16px">
            <h2 class="section-heading" style="margin:0 0 4px">${escapeHtml(t("flashcardsHubTitle"))}</h2>
            <p class="section-sub" style="margin:0">${escapeHtml(t("flashcardsHubSub"))}</p>
          </div>

          <section class="flashcard-setup-card" style="margin-bottom:22px;display:flex;flex-direction:column;gap:16px">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px">
              <div style="max-width:600px">
                <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:8px">${escapeHtml(t("flashcardsBadge"))}</span>
                <h3 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">${escapeHtml(t("flashcardsTitle"))}</h3>
                <p style="margin:0;color:var(--text-secondary);font-size:0.9rem">${escapeHtml(t("flashcardsDesc"))}</p>
              </div>
              <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${ui.flashcardAreaId}">
                ${ICONS.play} ${escapeHtml(t("flashcardsStartBtn"))}
              </button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
              <select id="flashcard-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem;max-width:360px;flex:1">
                <option value="all" ${ui.flashcardAreaId === "all" ? "selected" : ""}>${escapeHtml(t("flashcardsAllAreas", { n: approaches.length, total: fcStats.total }))}</option>
                ${approaches
                  .map(
                    (a) =>
                      `<option value="${a.id}" ${ui.flashcardAreaId === a.id ? "selected" : ""}>${escapeHtml(t("lightningFocusOn", { area: locArea(a).name }))}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="srs-stats-row">
              <div class="srs-stat-box">
                <strong style="color:#7C3AED">${fcStats.dueCount}</strong>
                <span>${escapeHtml(t("reviewFlashcardsStat"))}</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:var(--primary)">${fcStats.newCount}</strong>
                <span>✨ ${escapeHtml(t("trailsNewLabel"))}</span>
              </div>
              <div class="srs-stat-box">
                <strong style="color:var(--success)">${fcStats.masteredCount}/${fcStats.total}</strong>
                <span>${escapeHtml(t("trailsMasteredLabel"))}</span>
              </div>
            </div>
          </section>

          <h3 style="margin:0 0 10px;font-size:1rem">${escapeHtml(t("flashcardsQuickAreas"))}</h3>
          <div class="flashcards-quick-grid">
            ${approaches
              .map((a) => {
                const ast = Engine.getFlashcardStats(st, a.id);
                return `
                  <button type="button" class="fc-area-pill" style="--accent:${a.color}" data-start-flashcards="${a.id}">
                    <span class="dot" style="background:${a.color}"></span>
                    <span style="flex:1;text-align:left">${escapeHtml(locArea(a).name)}</span>
                    <span class="badge badge-neutral" style="font-size:0.72rem">${ast.total}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;
      } else {
        // Minigames tab: Modo Relâmpago (60s) + Qual abordagem disse isso?
        tabBodyHtml = `
          <div style="margin-bottom:16px">
            <h2 class="section-heading" style="margin:0 0 4px">${escapeHtml(t("minigamesHubTitle"))}</h2>
            <p class="section-sub" style="margin:0">${escapeHtml(t("minigamesHubSub"))}</p>
          </div>

          <div class="two-col-grid" style="margin-bottom:18px">
            <section class="lightning-setup-card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
              <div>
                <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:8px">${escapeHtml(t("lightningBadge"))}</span>
                <h2 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">${escapeHtml(t("lightningTitle"))}</h2>
                <p style="margin:0;color:var(--text-secondary);font-size:0.89rem">${escapeHtml(t("lightningDesc"))}</p>
              </div>

              <div style="display:flex;flex-direction:column;gap:10px">
                <select id="lightning-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem">
                  <option value="all" ${ui.lightningAreaId === "all" ? "selected" : ""}>${escapeHtml(t("lightningAllAreas", { n: approaches.length }))}</option>
                  ${approaches
                    .map(
                      (a) =>
                        `<option value="${a.id}" ${ui.lightningAreaId === a.id ? "selected" : ""}>${escapeHtml(t("lightningFocusOn", { area: locArea(a).name }))}</option>`
                    )
                    .join("")}
                </select>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                  <span style="font-size:0.82rem;font-weight:700;color:var(--text-muted)">
                    ${escapeHtml(t("lightningRecordLabel", { best: lgBest, overall: (st.lightning && st.lightning.bestScore) || 0 }))}
                  </span>
                  <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${ui.lightningAreaId}">
                    ${ICONS.zap} ${escapeHtml(t("lightningStartBtn"))}
                  </button>
                </div>
              </div>
            </section>

            <section class="mode-card" style="--accent:#6D4CBB;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
              <div>
                <div class="mode-icon">💬</div>
                <h3>${escapeHtml(t("whoSaidTitle"))}</h3>
                <p>${escapeHtml(t("whoSaidDesc"))}</p>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700">
                  ${escapeHtml(st.minigames.whoSaidItPlays > 0 ? t("whoSaidBest", { best: st.minigames.whoSaidItBest }) : t("whoSaidDefault"))}
                </span>
                <button class="btn btn-primary" style="background:#6D4CBB" data-action="start-whosaid">
                  ${ICONS.play} ${escapeHtml(t("whoSaidPlayBtn"))}
                </button>
              </div>
            </section>
          </div>
        `;
      }

      return `
        <main class="container animate-in">
          <h1 class="section-heading" style="margin-top:0">${escapeHtml(t("modesTitle"))}</h1>
          <p class="section-sub">${escapeHtml(t("modesSub"))}</p>

          <nav class="modes-subtabs" role="tablist" aria-label="${escapeHtml(t("modesTitle"))}">
            <button type="button" class="modes-subtab-btn ${activeTab === "exam" ? "active" : ""}" data-modes-tab="exam" role="tab" aria-selected="${activeTab === "exam"}">
              📝 ${escapeHtml(t("modesTabExam"))}
            </button>
            <button type="button" class="modes-subtab-btn ${activeTab === "cases" ? "active" : ""}" data-modes-tab="cases" role="tab" aria-selected="${activeTab === "cases"}">
              🩺 ${escapeHtml(t("modesTabCases", { n: allCases.length }))}
            </button>
            <button type="button" class="modes-subtab-btn ${activeTab === "flashcards" ? "active" : ""}" data-modes-tab="flashcards" role="tab" aria-selected="${activeTab === "flashcards"}">
              🗂️ ${escapeHtml(t("modesTabFlashcards"))}
            </button>
            <button type="button" class="modes-subtab-btn ${activeTab === "minigames" ? "active" : ""}" data-modes-tab="minigames" role="tab" aria-selected="${activeTab === "minigames"}">
              ⚡ ${escapeHtml(t("modesTabMinigames"))}
            </button>
          </nav>

          ${tabBodyHtml}
        </main>
      `;
    }

    function renderLightningPlay() {
      const lg = ui.activeLightning;
      if (!lg) return renderModesHub();

      if (lg.done) {
        const acc = lg.answered ? Math.round((lg.score / lg.answered) * 100) : 0;
        const res = lg.resultSummary || { earnedXp: 0, isNewRecord: false };
        return `
          <main class="container animate-in">
            <div class="results-card" style="max-width:680px;margin:0 auto">
              <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:10px">${escapeHtml(t("lightningDoneBadge"))}</span>
              <h1 style="font-family:var(--font-serif);margin:0 0 6px">${escapeHtml(t("lightningDoneTitle", { score: lg.score }))}</h1>
              <p style="color:var(--text-secondary);margin:0 0 18px">
                <strong>${escapeHtml(lg.areaName)}</strong> ${res.isNewRecord ? " • 🏆 <strong>Record!</strong>" : ""}
              </p>
              <div class="profile-metrics" style="margin-bottom:22px">
                <div class="metric-box"><strong>${lg.score}</strong><span>✓</span></div>
                <div class="metric-box"><strong>${lg.answered}</strong><span>Total</span></div>
                <div class="metric-box"><strong>${acc}%</strong><span>%</span></div>
                <div class="metric-box"><strong>×${lg.bestCombo}</strong><span>Combo</span></div>
                <div class="metric-box"><strong style="color:var(--primary)">+${res.earnedXp}</strong><span>XP</span></div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${lg.areaId}">
                  ${ICONS.refresh} ${escapeHtml(t("lightningRetryBtn"))}
                </button>
                <button class="btn btn-secondary" data-nav="modes">
                  ${ICONS.arrowLeft} ${escapeHtml(t("lightningBackBtn"))}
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
            <button class="btn btn-secondary" data-action="exit-lightning">${ICONS.arrowLeft} ${escapeHtml(t("lightningExitBtn"))}</button>
            <span class="badge" style="background:${lg.color}1f;color:${lg.color}">⚡ ${escapeHtml(lg.areaName)}</span>
          </div>

          <div class="lightning-hud">
            <div id="lightning-timer-display" class="lightning-timer ${lg.remainingSeconds <= 10 ? "urgent" : ""}">
              ⏱️ ${lg.remainingSeconds}s
            </div>
            <div class="lightning-stats">
              <span style="color:var(--success)">✓ ${lg.score}</span>
              <span style="color:var(--text-muted)">| ${lg.answered}</span>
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
                ${escapeHtml(q.approachId ? locArea(Engine.getApproachById(q.approachId)).name : q.approachName || lg.areaName)} • ${q.type === "tf" ? "V/F" : "MCQ"}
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

    function renderFlashcardsPlay() {
      const fc = ui.activeFlashcards;
      if (!fc) return renderModesHub();

      if (fc.done) {
        const totalReviewed = fc.stats.again + fc.stats.hard + fc.stats.easy;
        return `
          <main class="container animate-in">
            <div class="results-card" style="max-width:660px;margin:0 auto">
              <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:10px">${escapeHtml(t("flashcardsDoneBadge"))}</span>
              <h1 style="font-family:var(--font-serif);margin:0 0 8px">${escapeHtml(t("flashcardsDoneTitle"))}</h1>
              <p style="color:var(--text-secondary);margin:0 0 18px"><strong>${escapeHtml(fc.areaName)}</strong></p>
              <div class="profile-metrics" style="margin-bottom:22px">
                <div class="metric-box"><strong>${totalReviewed}</strong><span>Total</span></div>
                <div class="metric-box"><strong style="color:var(--success)">${fc.stats.easy}</strong><span>✅</span></div>
                <div class="metric-box"><strong style="color:var(--warning)">${fc.stats.hard}</strong><span>🤔</span></div>
                <div class="metric-box"><strong style="color:var(--primary)">+${fc.stats.xp}</strong><span>XP</span></div>
              </div>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
                <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${fc.areaId}">
                  ${ICONS.refresh} ${escapeHtml(t("flashcardsAgainBtn"))}
                </button>
                <button class="btn btn-secondary" data-nav="modes">
                  ${ICONS.arrowLeft} ${escapeHtml(t("lightningBackBtn"))}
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
            <button class="btn btn-secondary" data-nav="modes">${ICONS.arrowLeft} ${escapeHtml(t("flashcardsExitBtn"))}</button>
            <span class="badge badge-neutral">${fc.index + 1} / ${fc.cards.length}</span>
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
                ${escapeHtml(fc.flipped ? t("flashcardsPromptDef") : t("flashcardsPromptTerm"))}
              </div>
              <h2 class="flashcard-term">${escapeHtml(card.term)}</h2>
              ${
                fc.flipped
                  ? `<div class="flashcard-def animate-in">${escapeHtml(card.def)}</div>`
                  : `<p style="color:var(--text-muted);font-size:0.9rem;margin:18px 0 0">${escapeHtml(t("flashcardsHintFlip"))}</p>`
              }
            </div>

            <div style="font-size:0.78rem;color:var(--text-muted)">
              ${escapeHtml(fc.flipped ? t("flashcardsHintRate") : t("flashcardsHintFlip"))}
            </div>
          </div>

          ${
            fc.flipped
              ? `
            <div class="flashcard-actions animate-in">
              <button class="fc-rate-btn again" data-fc-rate="again">
                ${escapeHtml(t("flashcardsAgain"))}
                <span>${escapeHtml(t("flashcardsAgainSub"))}</span>
              </button>
              <button class="fc-rate-btn hard" data-fc-rate="hard">
                ${escapeHtml(t("flashcardsHard"))}
                <span>${escapeHtml(t("flashcardsHardSub"))}</span>
              </button>
              <button class="fc-rate-btn easy" data-fc-rate="easy">
                ${escapeHtml(t("flashcardsEasy"))}
                <span>${escapeHtml(t("flashcardsEasySub"))}</span>
              </button>
            </div>
            ${
              card.areaId && card.areaId !== "geral"
                ? `
              <div style="text-align:center;margin-top:16px">
                <button class="btn btn-ghost" data-fc-open-lib="${card.areaId}" data-fc-lib-topic="${card.levelId || ""}" data-fc-lib-mode="${card.readMode || "all"}">
                  ${ICONS.bookOpen} ${escapeHtml(t("flashcardsReadLib"))}
                </button>
              </div>
            `
                : ""
            }
          `
              : `
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-primary" style="background:${card.color}" data-fc-flip="1">
                ${escapeHtml(t("flashcardsFlipBtn"))}
              </button>
            </div>
          `
          }
        </main>
      `;
    }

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
              <p class="results-subtitle">${escapeHtml(c.title)} • ${escapeHtml(app ? locArea(app).name : c.approachName)}</p>

              <div class="results-metrics">
                <div class="metric-tile">
                  <span class="metric-value" style="color:${accent}">${ac.totalPoints}/${ac.maxPoints}</span>
                  <span class="metric-label">Precisão Clínica (${pct}%)</span>
                </div>
                <div class="metric-tile">
                  <span class="metric-value" style="color:var(--success)">+${ac.earnedXp} XP</span>
                  <span class="metric-label">XP</span>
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
                <button class="btn btn-primary" style="background:${accent}" data-start-case="${c.id}">${ICONS.refresh} ${escapeHtml(t("casesReplayBtn"))}</button>
                <button class="btn btn-secondary" data-nav="modes">${escapeHtml(t("lightningBackBtn"))}</button>
                <button class="btn btn-ghost" data-nav="home">${escapeHtml(t("navHome"))}</button>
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
              <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} ${escapeHtml(t("navPractice"))}</button>
              <div style="text-align:center">
                <strong style="font-size:0.94rem;display:block">${c.patientEmoji} ${escapeHtml(c.title)}</strong>
                <span style="font-size:0.78rem;color:var(--text-muted)">
                  Turno ${ac.turnIndex + 1} / ${c.turns.length} • ${ac.totalPoints}/${ac.maxPoints} pts
                </span>
              </div>
              <span class="badge" style="background:${accent}1f;color:${accent}">${escapeHtml(app ? locArea(app).name : c.approachName)}</span>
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

    function renderMinigamePlay() {
      const mg = ui.activeMinigame;
      if (!mg) return renderModesHub();

      if (mg.finished) {
        const total = mg.items.length;
        const score = mg.score;
        return `
          <main class="container animate-in">
            <section class="results-card">
              <div style="font-size:2.4rem;margin-bottom:8px">💬</div>
              <h1>${escapeHtml(t("minigameDoneTitle"))}</h1>
              <p class="results-subtitle">${escapeHtml(t("whoSaidTitle"))}</p>

              <div class="results-metrics">
                <div class="metric-tile">
                  <span class="metric-value" style="color:var(--primary)">${score}/${total}</span>
                  <span class="metric-label">✓</span>
                </div>
                <div class="metric-tile">
                  <span class="metric-value" style="color:var(--success)">+${mg.earnedXp} XP</span>
                  <span class="metric-label">XP</span>
                </div>
                <div class="metric-tile">
                  <span class="metric-value">${Math.round((score / total) * 100)}%</span>
                  <span class="metric-label">%</span>
                </div>
              </div>

              <div class="results-actions">
                <button class="btn btn-primary" style="background:#6D4CBB" data-action="start-whosaid">${ICONS.refresh} ${escapeHtml(t("minigameReplayBtn"))}</button>
                <button class="btn btn-secondary" data-nav="modes">${escapeHtml(t("minigameBackBtn"))}</button>
                <button class="btn btn-ghost" data-nav="home">${escapeHtml(t("navHome"))}</button>
              </div>
            </section>
          </main>
        `;
      }

      const item = mg.items[mg.index];
      const total = mg.items.length;
      const answered = mg.selected !== null;
      const progressPct = Math.round(((mg.index + (answered ? 1 : 0)) / total) * 100);
      const isCorrect = answered && mg.selected === item.correctIndex;
      const accent = "#6D4CBB";
      const letters = ["A", "B", "C", "D"];

      return `
        <main class="container animate-in">
          <div class="quiz-wrap" style="--accent:${accent}">
            <div class="quiz-topbar">
              <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} ${escapeHtml(t("quizExit"))}</button>
              <div style="text-align:center">
                <strong style="display:block">${escapeHtml(t("whoSaidTitle"))}</strong>
                <span style="font-size:0.78rem;color:var(--text-muted)">${mg.index + 1} / ${total} • ✓ ${mg.score}</span>
              </div>
              <span class="badge badge-neutral">${progressPct}%</span>
            </div>

            <div class="quiz-progress-track">
              <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
            </div>

            <section class="quiz-card">
              <div class="quiz-meta-tags">
                ${item.tag ? `<span class="badge badge-neutral">${escapeHtml(item.tag)}</span>` : `<span class="badge badge-adaptive">${escapeHtml(t("whoSaidTitle"))}</span>`}
                ${renderDiffBadge(item.difficulty)}
              </div>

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

              ${
                answered
                  ? `
                  <div class="explanation-box ${isCorrect ? "correct" : "wrong"}">
                    <div class="explanation-head">
                      ${isCorrect ? ICONS.check : ICONS.x}
                      ${isCorrect ? "Acertou!" : "Não foi dessa vez:"}
                    </div>
                    <p class="explanation-text">${escapeHtml(item.explanation)}</p>
                  </div>

                  <div class="quiz-footer">
                    <span></span>
                    <button class="btn btn-primary" style="background:${accent}" data-action="next-mg">
                      ${mg.index + 1 < total ? escapeHtml(t("onbNext")) : escapeHtml(t("quizSeeResult"))} ${ICONS.arrowRight}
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

    return { renderModesHub, renderLightningPlay, renderFlashcardsPlay, renderCasePlay, renderMinigamePlay };
  }

  window.PsicoQuest.Views.renderModesHub = (ctx) => bindModes(ctx).renderModesHub();
  window.PsicoQuest.Views.renderLightningPlay = (ctx) => bindModes(ctx).renderLightningPlay();
  window.PsicoQuest.Views.renderFlashcardsPlay = (ctx) => bindModes(ctx).renderFlashcardsPlay();
  window.PsicoQuest.Views.renderCasePlay = (ctx) => bindModes(ctx).renderCasePlay();
  window.PsicoQuest.Views.renderMinigamePlay = (ctx) => bindModes(ctx).renderMinigamePlay();
})();
