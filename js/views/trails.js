(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  const AXIS_I18N_MAP = {
    bases: { short: "axis1Short", title: "axis1Title", sub: "axis1Sub" },
    abordagem: { short: "axis2Short", title: "axis2Title", sub: "axis2Sub" },
    clinica_saude: { short: "axis3Short", title: "axis3Title", sub: "axis3Sub" },
    contextos: { short: "axis4Short", title: "axis4Title", sub: "axis4Sub" }
  };

  window.PsicoQuest.Views.renderTrails = function (ctx) {
    const { PQ, Engine, ui, ICONS, AREA_GROUPS, escapeHtml, renderStars, t, locArea, locLevel } = ctx;
    const st = ui.state;
    const approaches = PQ.APPROACHES || [];
    const adaptive = Engine.getAdaptiveProfile(st, null, 15);

    if (ui.activeTrailApproachId) {
      const approach = approaches.find((a) => a.id === ui.activeTrailApproachId);
      if (approach) {
        const isDev = approach.id === "desenvolvimento";
        const theoryLevels = approach.levels.filter((l) => l.category === "teoria" && l.subGroup !== "fases");
        const stageLevels = approach.levels.filter((l) => l.subGroup === "fases");
        const problemLevels = approach.levels.filter((l) => l.category === "problema");
        const showGeneral = ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "geral";
        const showTheories =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "teoria") && theoryLevels.length > 0;
        const showStages =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "fases") && stageLevels.length > 0;
        const showProblems =
          (ui.selectedCategoryFilter === "all" || ui.selectedCategoryFilter === "problema") && problemLevels.length > 0;
        const generalStats = Engine.getAreaGeneralStats(approach.id, st);
        const localizedArea = locArea(approach);

        let areaStars = 0;
        let areaDone = 0;
        const areaMaxStars = approach.levels.length * 3;
        for (const l of approach.levels) {
          const ls = Engine.getLevelStats(l.id, st);
          areaStars += ls.stars;
          if (ls.plays > 0) areaDone += 1;
        }
        const areaPct = approach.levels.length ? Math.round((areaDone / approach.levels.length) * 100) : 0;

        const renderLevelCards = (list, stepOffset) =>
          list
            .map((lvl, idx) => {
              const stats = Engine.getLevelStats(lvl.id, st);
              const isStage = lvl.subGroup === "fases";
              const isTheory = lvl.category === "teoria";
              const badgeLabel = isStage
                ? t("trailsBadgeStage")
                : isTheory
                ? isDev
                  ? t("trailsBadgeAuthor")
                  : t("trailsBadgeTheory")
                : t("trailsBadgeApp");
              const libMode = isStage ? "stages" : isTheory ? "theories" : "issues";
              const stepNum = String((stepOffset || 0) + idx + 1).padStart(2, "0");
              return `
                <article class="level-card ${stats.stars === 3 ? "is-mastered" : ""}" style="--accent:${approach.color}">
                  <div class="level-card-top">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="trail-step-num">${stepNum}</span>
                      <span class="badge ${isTheory ? "badge-teoria" : "badge-problema"}">
                        ${badgeLabel}
                      </span>
                    </div>
                    ${renderStars(stats.stars)}
                  </div>

                  <div>
                    <h3>${escapeHtml(locLevel(lvl))}</h3>
                    <p>${escapeHtml(lvl.subtitle)}</p>
                  </div>

                  <div>
                    <div class="level-meta-row">
                      <span>${stats.plays > 0 ? `${stats.bestScore}/${stats.bestTotal}` : `${lvl.questionsPerRun} Q`} • ${stats.totalPool} banco</span>
                      <span>${stats.stars === 3 ? escapeHtml(t("trailsMasteredLabel")) : stats.plays > 0 ? `${stats.plays}×` : escapeHtml(t("trailsNewLabel"))}</span>
                    </div>
                  </div>

                  <div class="level-card-footer trail-card-actions">
                    <button
                      type="button"
                      class="btn btn-secondary trail-read-btn"
                      data-open-lib-topic="${lvl.id}"
                      data-open-lib-area="${approach.id}"
                      data-open-lib-mode="${libMode}"
                    >
                      ${ICONS.bookOpen} ${escapeHtml(t("trailsReadBtn"))}
                    </button>
                    <button type="button" class="level-play-btn" style="flex:1" data-start-level="${lvl.id}">
                      ${stats.plays > 0 ? ICONS.refresh : ICONS.play}
                      ${escapeHtml(stats.plays > 0 ? t("trailsRepeatLevel") : t("trailsStartLevel"))}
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
                ${ICONS.arrowLeft} ${escapeHtml(t("trailsBackBtn"))}
              </button>

              <div class="category-toggle" role="group">
                <button class="cat-btn ${ui.selectedCategoryFilter === "all" ? "active" : ""}" data-filter-cat="all" aria-pressed="${ui.selectedCategoryFilter === "all"}">${escapeHtml(t("resultsAll"))} (${approach.levels.length})</button>
                <button class="cat-btn ${ui.selectedCategoryFilter === "geral" ? "active" : ""}" data-filter-cat="geral" aria-pressed="${ui.selectedCategoryFilter === "geral"}">${escapeHtml(t("trailsFilterGeneral"))}</button>
                <button class="cat-btn ${ui.selectedCategoryFilter === "teoria" ? "active" : ""}" data-filter-cat="teoria" aria-pressed="${ui.selectedCategoryFilter === "teoria"}">${escapeHtml(isDev ? t("trailsFilterAuthors") : t("trailsFilterTheories"))} (${theoryLevels.length})</button>
                ${
                  stageLevels.length > 0
                    ? `<button class="cat-btn ${ui.selectedCategoryFilter === "fases" ? "active" : ""}" data-filter-cat="fases" aria-pressed="${ui.selectedCategoryFilter === "fases"}">${escapeHtml(t("trailsFilterStages"))} (${stageLevels.length})</button>`
                    : ""
                }
                <button class="cat-btn ${ui.selectedCategoryFilter === "problema" ? "active" : ""}" data-filter-cat="problema" aria-pressed="${ui.selectedCategoryFilter === "problema"}">${escapeHtml(t("trailsFilterApps"))} (${problemLevels.length})</button>
              </div>
            </div>

            <section class="selected-area-hero" style="--accent:${approach.color}">
              <div class="approach-title-wrap" style="flex:1">
                <div class="approach-icon-badge" style="background:${approach.color}">
                  ${ICONS[approach.icon] || ICONS.brain}
                </div>
                <div style="flex:1;min-width:0">
                  <h1 style="font-family:var(--font-serif);margin:0;font-size:1.55rem">${escapeHtml(locArea(approach).fullName)}</h1>
                  <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.9rem">${escapeHtml(locArea(approach).shortDesc)}</p>
                  <div class="approach-founders">${escapeHtml(approach.founders)}</div>
                  <div style="display:flex;align-items:center;gap:10px;margin-top:10px;max-width:380px">
                    <div class="mini-progress" style="flex:1"><div class="mini-progress-fill" style="width:${areaPct}%;--accent:${approach.color}"></div></div>
                    <span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);white-space:nowrap">${escapeHtml(t("trailsStagesCount", { done: areaDone, total: approach.levels.length, stars: areaStars, maxStars: areaMaxStars }))}</span>
                  </div>
                </div>
              </div>
              <div class="trail-area-shortcuts">
                <button class="btn btn-secondary" data-open-library="${approach.id}">
                  ${ICONS.book} ${escapeHtml(t("navLibrary"))}
                </button>
                <button class="btn btn-secondary" data-start-lightning="${approach.id}">
                  ${ICONS.zap} 60s
                </button>
                <button class="btn btn-secondary" data-start-flashcards="${approach.id}">
                  🗂️ Flashcards
                </button>
              </div>
            </section>

            <div class="trail-mode-strip">
              <span>${escapeHtml(t("trailsModeStrip", { label: t("diffLabel_" + adaptive.label) }))}</span>
              <button type="button" class="btn btn-ghost" style="padding:4px 10px;font-size:0.8rem" data-nav="profile">${escapeHtml(t("trailsAdjustDiff"))}</button>
            </div>

            ${
              showGeneral
                ? `
              <section class="trail-general-card ${generalStats.stars === 3 ? "is-mastered" : ""}" style="--accent:${approach.color}">
                <div class="trail-general-main">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                    <span class="badge" style="background:${approach.color}1f;color:${approach.color}">${escapeHtml(t("trailsGeneralBadge"))}</span>
                    ${renderStars(generalStats.stars)}
                    <span class="badge badge-neutral">${escapeHtml(t("trailsPoolTag", { n: generalStats.totalPool }))}</span>
                  </div>
                  <h2>${escapeHtml(t("trailsGeneralTitle", { area: localizedArea.name }))}</h2>
                  <p>${escapeHtml(t("trailsGeneralDesc", { modules: approach.levels.length, pool: generalStats.totalPool }))}</p>
                </div>
                <div class="trail-general-actions">
                  ${
                    generalStats.plays > 0
                      ? `<span class="trail-general-meta">${generalStats.bestScore}/${generalStats.bestTotal} • ${generalStats.plays}×</span>`
                      : `<span class="trail-general-meta">15 Q • ${escapeHtml(t("trailsNewLabel"))}</span>`
                  }
                  <button type="button" class="btn btn-primary" style="background:${approach.color}" data-start-area-general="${approach.id}">
                    ${generalStats.plays > 0 ? ICONS.refresh : ICONS.play}
                    ${escapeHtml(generalStats.plays > 0 ? t("trailsGeneralRepeatBtn") : t("trailsGeneralStartBtn"))}
                  </button>
                </div>
              </section>
            `
                : ""
            }

            ${
              showTheories
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.bookOpen} ${escapeHtml(isDev ? t("trailsStage1Authors") : t("trailsStage1Theories"))}</span>
                  <span class="sub-count">${theoryLevels.length}</span>
                </div>
                <div class="levels-grid">${renderLevelCards(theoryLevels, 0)}</div>
              </div>
            `
                : ""
            }

            ${
              showStages
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.sprout} ${escapeHtml(t("trailsStage2Lifespan"))}</span>
                  <span class="sub-count">${stageLevels.length}</span>
                </div>
                <div class="levels-grid">${renderLevelCards(stageLevels, theoryLevels.length)}</div>
              </div>
            `
                : ""
            }

            ${
              showProblems
                ? `
              <div class="level-subsection">
                <div class="subsection-header">
                  <span style="display:inline-flex;align-items:center;gap:7px">${ICONS.target} ${escapeHtml(t("trailsStageApps", { n: stageLevels.length > 0 ? 3 : 2 }))}</span>
                  <span class="sub-count">${problemLevels.length}</span>
                </div>
                <div class="levels-grid">${renderLevelCards(problemLevels, theoryLevels.length + stageLevels.length)}</div>
              </div>
            `
                : ""
            }
          </main>
        `;
      }
    }

    const totalLevels = approaches.reduce((acc, a) => acc + a.levels.length, 0);
    const completedTotal = Engine.countCompletedLevels(st);
    const totalStars = Engine.countTotalStars(st);
    const maxTotalStars = totalLevels * 3;
    const globalPct = totalLevels ? Math.round((completedTotal / totalLevels) * 100) : 0;
    const nextRec = Engine.getRecommendedNextLevel(st);
    const q = (ui.trailsSearchQuery || "").trim().toLowerCase();

    const matchesQuery = (a) => {
      if (!q) return true;
      const la = locArea(a);
      const hay = `${a.name} ${a.fullName} ${a.shortDesc} ${la.name} ${la.fullName} ${la.shortDesc} ${a.founders} ${a.levels.map((l) => `${l.title} ${locLevel(l)}`).join(" ")}`.toLowerCase();
      return hay.includes(q);
    };

    const renderAreaCards = (list) =>
      list
        .map((a) => {
          const la = locArea(a);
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
                <h3>${escapeHtml(la.name)}</h3>
                <p style="margin-top:4px">${escapeHtml(la.shortDesc)}</p>
              </div>

              <div class="area-pills">
                <span class="area-pill">${ICONS.bookOpen} ${theoriesCount}</span>
                ${stagesCount > 0 ? `<span class="area-pill">${ICONS.sprout} ${stagesCount}</span>` : ""}
                <span class="area-pill">${ICONS.target} ${issuesCount}</span>
              </div>

              <div>
                <div class="mini-progress" style="margin-bottom:8px">
                  <div class="mini-progress-fill" style="width:${starPct}%;--accent:${a.color}"></div>
                </div>
                <div class="area-card-foot">
                  <span>${completedLvls}/${a.levels.length}</span>
                  <span class="open-cue">${escapeHtml(t("trailsOpenBtn"))} ${ICONS.arrowRight}</span>
                </div>
              </div>
            </button>
          `;
        })
        .join("");

    const renderedGroups = AREA_GROUPS.filter((g) => ui.selectedGroupFilter === "all" || ui.selectedGroupFilter === g.id)
      .map((g) => {
        const groupAreas = approaches.filter((a) => a.group === g.id && matchesQuery(a));
        if (!groupAreas.length) return "";
        const axisTotalLvls = groupAreas.reduce((acc, a) => acc + a.levels.length, 0);
        let axisDone = 0;
        for (const a of groupAreas) {
          for (const l of a.levels) {
            if (st.levels && st.levels[l.id] && st.levels[l.id].plays > 0) axisDone += 1;
          }
        }
        const map = AXIS_I18N_MAP[g.id];
        const axisTitle = map ? t(map.title) : g.title;
        const axisSub = map ? t(map.sub) : g.subtitle;
        return `
          <div class="trail-axis-header">
            <div>
              <div class="area-group-title" style="margin:0">${ICONS[g.icon] || ICONS.layers} ${escapeHtml(axisTitle)}</div>
              ${axisSub ? `<p class="trail-axis-sub">${escapeHtml(axisSub)}</p>` : ""}
            </div>
            <span class="badge badge-neutral">${groupAreas.length} • ${axisDone}/${axisTotalLvls}</span>
          </div>
          <section class="area-grid">${renderAreaCards(groupAreas)}</section>
        `;
      })
      .filter(Boolean)
      .join("");

    return `
      <main class="container animate-in">
        <section class="trails-hero-card">
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <span class="badge badge-adaptive">${escapeHtml(t("trailsHeroBadge"))}</span>
              <button type="button" class="badge badge-neutral" style="border:none;cursor:pointer" data-nav="profile" title="${escapeHtml(t("trailsAdjustDiff"))}">
                🎯 ${escapeHtml(t("diffLabel_" + adaptive.label))}
              </button>
            </div>
            <h1 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.65rem">${escapeHtml(t("trailsHeroTitle"))}</h1>
            <p style="margin:0 0 12px;color:var(--text-secondary);font-size:0.9rem">${escapeHtml(t("trailsHeroDesc"))}</p>
            <div style="display:flex;align-items:center;gap:12px;max-width:420px">
              <div class="mini-progress" style="flex:1;height:8px"><div class="mini-progress-fill" style="width:${globalPct}%;--accent:var(--primary)"></div></div>
              <span style="font-size:0.8rem;font-weight:700;color:var(--text-secondary);white-space:nowrap">${escapeHtml(t("trailsStagesCount", { done: completedTotal, total: totalLevels, stars: totalStars, maxStars: maxTotalStars }))}</span>
            </div>
          </div>

          ${
            nextRec
              ? (() => {
                  const recArea = locArea(nextRec.approach);
                  const recTitle = locLevel(nextRec.level);
                  return `
                <div class="trails-next-box" style="--accent:${nextRec.approach.color}">
                  <span style="font-size:0.75rem;font-weight:800;text-transform:uppercase;letter-spacing:0.04em;color:${nextRec.approach.color}">
                    ${escapeHtml(t(nextRec.reasonKey, { area: recArea.name }))}
                  </span>
                  <strong style="display:block;font-size:0.98rem;margin:4px 0 2px">${escapeHtml(recTitle)}</strong>
                  <span style="display:block;font-size:0.8rem;color:var(--text-secondary);margin-bottom:10px">${escapeHtml(recArea.name)}</span>
                  <div style="display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn btn-primary" style="background:${nextRec.approach.color};padding:8px 14px;font-size:0.84rem" data-start-level="${nextRec.level.id}">
                      ${ICONS.play} ${escapeHtml(t("trailsPlayNow"))}
                    </button>
                    <button type="button" class="btn btn-secondary" style="padding:8px 12px;font-size:0.82rem" data-select-trail-area="${nextRec.approach.id}">
                      ${escapeHtml(t("trailsViewArea"))}
                    </button>
                  </div>
                </div>
              `;
                })()
              : ""
          }
        </section>

        <div class="trails-controls-bar">
          <div class="category-toggle" style="flex-wrap:wrap" role="group">
            <button class="cat-btn ${ui.selectedGroupFilter === "all" ? "active" : ""}" data-filter-group="all" aria-pressed="${ui.selectedGroupFilter === "all"}">${escapeHtml(t("trailsAllAxes", { n: approaches.length }))}</button>
            ${AREA_GROUPS.map((g) => {
              const cnt = approaches.filter((a) => a.group === g.id).length;
              const map = AXIS_I18N_MAP[g.id];
              const lbl = map ? t(map.short) : g.shortLabel;
              return `<button class="cat-btn ${ui.selectedGroupFilter === g.id ? "active" : ""}" data-filter-group="${g.id}" aria-pressed="${ui.selectedGroupFilter === g.id}">${escapeHtml(lbl)} (${cnt})</button>`;
            }).join("")}
          </div>

          <div class="note-search-wrap trails-search-box">
            ${ICONS.search}
            <input
              id="trails-search-input"
              class="note-search-input"
              type="search"
              placeholder="${escapeHtml(t("trailsSearchPlaceholder"))}"
              aria-label="${escapeHtml(t("trailsSearchPlaceholder"))}"
              value="${escapeHtml(ui.trailsSearchQuery || "")}"
            />
          </div>
        </div>

        ${
          renderedGroups ||
          `<div class="note-editor-card" style="text-align:center;padding:34px 20px">
            <h3 style="margin:0 0 6px">${escapeHtml(t("trailsEmptyTitle", { q: ui.trailsSearchQuery }))}</h3>
            <p style="margin:0;color:var(--text-secondary)">${escapeHtml(t("trailsEmptyDesc"))}</p>
          </div>`
        }
      </main>
    `;
  };
})();
