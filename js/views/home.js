(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  window.PsicoQuest.Views.renderTopbar = function (ctx) {
    const { ui, ICONS, escapeHtml, t } = ctx;
    const activeAccount = ctx.Auth && ctx.Auth.getActiveAccount();
    const userPhoto = ui.state && ui.state.profile && typeof ui.state.profile.photo === "string" && ui.state.profile.photo.startsWith("data:image/") ? ui.state.profile.photo : null;
    const miniAvatarHtml = userPhoto
      ? `<img class="topbar-avatar-mini" src="${userPhoto}" alt="" />`
      : ICONS.user;
    return `
      <header class="topbar">
        <div class="topbar-inner">
          <button class="brand" data-nav="home" aria-label="${escapeHtml(t("navHome"))}">
            <span class="brand-mark">${ICONS.brain}</span>
            <span>
              <span class="brand-name">PsicoQuest</span>
              <span class="brand-sub">${escapeHtml(t("brandSub"))}</span>
            </span>
          </button>

          <button class="topbar-search-btn" data-action="open-search" aria-label="${escapeHtml(t("searchPlaceholder"))}">
            ${ICONS.search}
            <span>${escapeHtml(t("searchPlaceholder"))}</span>
            <span class="topbar-search-kbd">Ctrl+K</span>
          </button>

          <div class="topbar-meta">
            <span class="stat-pill streak" title="${escapeHtml(t("streakTooltip"))}">🔥 ${ui.state.streak || 0}d</span>
            ${
              activeAccount
                ? `<button class="stat-pill account-pill" data-nav="profile" title="${escapeHtml(activeAccount.email)}">
                    ${miniAvatarHtml} <span>${escapeHtml(activeAccount.displayName)}</span>
                  </button>`
                : `<button class="stat-pill account-pill-guest" data-action="open-auth">
                    ${miniAvatarHtml} <span>${escapeHtml(t("signIn"))}</span>
                  </button>`
            }
            <button class="icon-btn ${ui.view === "settings" ? "is-active" : ""}" data-nav="settings" title="${escapeHtml(t("settingsTitle"))}" aria-label="${escapeHtml(t("settingsTitle"))}">
              ${ICONS.settings}
            </button>
          </div>
        </div>
      </header>
    `;
  };

  window.PsicoQuest.Views.renderBottomNav = function (ctx) {
    const { ui, ICONS, escapeHtml, t } = ctx;
    const activeTab =
      ui.view === "library"
        ? "library"
        : ui.view === "profile" || ui.view === "avatar-picker" || ui.view === "settings"
        ? "profile"
        : ui.view === "trails"
        ? "trails"
        : ui.view === "notebook"
        ? "notebook"
        : ui.view === "modes" ||
          ui.view === "exam-setup" ||
          ui.view === "case-play" ||
          ui.view === "minigame-play" ||
          ui.view === "lightning-play" ||
          ui.view === "flashcards-play"
        ? "modes"
        : "home";

    return `
      <nav class="bottom-nav" aria-label="${escapeHtml(t("mainNavLabel"))}">
        <div class="bottom-nav-inner">
          <button class="bottom-nav-btn ${activeTab === "home" ? "active" : ""}" data-nav="home" ${activeTab === "home" ? 'aria-current="page"' : ""}>
            ${ICONS.home}
            <span>${escapeHtml(t("navHome"))}</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "trails" ? "active" : ""}" data-nav="trails" ${activeTab === "trails" ? 'aria-current="page"' : ""}>
            ${ICONS.gamepad}
            <span>${escapeHtml(t("navTrails"))}</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "modes" ? "active" : ""}" data-nav="modes" ${activeTab === "modes" ? 'aria-current="page"' : ""}>
            ${ICONS.sparkle}
            <span>${escapeHtml(t("navPractice"))}</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "notebook" ? "active" : ""}" data-nav="notebook" ${activeTab === "notebook" ? 'aria-current="page"' : ""}>
            ${ICONS.edit}
            <span>${escapeHtml(t("navNotebook"))}</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "library" ? "active" : ""}" data-nav="library" ${activeTab === "library" ? 'aria-current="page"' : ""}>
            ${ICONS.book}
            <span>${escapeHtml(t("navLibrary"))}</span>
          </button>
          <button class="bottom-nav-btn ${activeTab === "profile" ? "active" : ""}" data-nav="profile" ${activeTab === "profile" ? 'aria-current="page"' : ""}>
            ${ICONS.user}
            <span>${escapeHtml(t("navProfile"))}</span>
          </button>
        </div>
      </nav>
    `;
  };

  window.PsicoQuest.Views.renderHome = function (ctx) {
    const { PQ, Engine, ui, ICONS, escapeHtml, renderAvatarContent, formatTodayPt, t, locArea, locLevel, locName, locMission } = ctx;
    const st = ui.state;
    const pLvl = Engine.getPlayerLevel(st.xp || 0);
    const daily = Engine.getDailyStatus(st);
    const dailyMissions = Engine.getTodayMissions(st);
    const srs = Engine.getSrsSummary(st);
    const dueFlashcards = Engine.getDueFlashcardsCount(st);
    const totalPendingReview = srs.dueCount + dueFlashcards;
    const totalQuestions = Engine.getTotalQuestionCount();
    const casesCount = (PQ.CLINICAL_CASES && PQ.CLINICAL_CASES.length) || 55;
    const casesDone = Object.keys(st.cases || {}).length;
    const achUnlocked = (st.achievements || []).length;
    const achTotal = Engine.ACHIEVEMENTS.length;
    const todayKey = Engine.getTodayKey();
    const todayAnswered = (st.dailyAnswered && st.dailyAnswered[todayKey]) || 0;
    const dailyGoal = (st.settings && st.settings.dailyGoal) || 15;
    const dailyGoalPct = Math.min(100, Math.round((todayAnswered / dailyGoal) * 100));
    const nextRec = Engine.getRecommendedNextLevel(st);

    return `
      <main class="container animate-in">
        <!-- Welcome + Daily Goal -->
        <section class="home-welcome">
          <div class="welcome-user">
            <div class="avatar-circle ${st.profile.photo ? "has-photo" : ""}">${renderAvatarContent(st.profile, locName(st.profile.name))}</div>
            <div>
              <span class="badge ${dailyGoalPct >= 100 ? "badge-facil" : "badge-adaptive"}" style="margin-bottom:6px">
                🎯 ${escapeHtml(t("dailyGoalLabel"))}: ${dailyGoalPct >= 100 ? escapeHtml(t("dailyGoalReached")) : escapeHtml(t("dailyGoalProgress", { done: todayAnswered, goal: dailyGoal }))}
              </span>
              <h1>${escapeHtml(t("helloUser", { name: locName(st.profile.name) }))}</h1>
              <p>${escapeHtml(t("homeWelcomeSub", { areas: (PQ.APPROACHES || []).length, questions: totalQuestions }))}</p>
            </div>
          </div>

          <div class="level-xp-panel">
            <div class="level-xp-top">
              <span class="level-pill">${escapeHtml(t("levelLabel", { lvl: pLvl.level }))} • ${pLvl.rank.badge} ${escapeHtml(t("rank_" + pLvl.rank.title))}</span>
              <span style="font-size:0.8rem;color:var(--text-muted);font-weight:700">${pLvl.progressPct}%</span>
            </div>
            <div class="mini-progress" style="height:8px">
              <div class="mini-progress-fill" style="width:${pLvl.progressPct}%;--accent:var(--primary)"></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap">
              <span style="font-size:0.78rem;color:var(--text-secondary)">
                ${escapeHtml(t("xpToNext", { xp: pLvl.xpToNext, next: pLvl.level + 1 }))}
              </span>
              <button class="btn btn-ghost" style="padding:4px 10px;font-size:0.8rem" data-nav="profile">
                ${escapeHtml(t("viewAchievements", { done: achUnlocked, total: achTotal }))}
              </button>
            </div>
          </div>
        </section>

        <!-- Bloco 1: Seu Dia (Desafio Diário + Continuar Trilha) -->
        <h2 class="section-heading" style="margin-top:4px">${escapeHtml(t("sectionToday"))}</h2>
        <section class="home-split-banners">
          <div class="daily-hero">
            <div>
              <span class="daily-eyebrow">${ICONS.sparkle} ${escapeHtml(t("dailyEyebrow", { date: formatTodayPt() }))}</span>
              <h1>${escapeHtml(t("dailyTitle"))}</h1>
              <p>${escapeHtml(t("dailyDesc"))}</p>
            </div>
            <div class="daily-action-box">
              <button class="btn btn-daily" data-action="start-daily">
                ${daily.completed ? ICONS.refresh : ICONS.play}
                ${escapeHtml(daily.completed ? t("dailyBtnReplay") : t("dailyBtnPlay"))}
              </button>
              <span class="daily-status-note">
                ${escapeHtml(daily.completed ? t("dailyDoneNote", { best: daily.bestScore, total: daily.bestTotal }) : t("dailyBonusNote"))}
              </span>
            </div>
          </div>

          ${
            nextRec
              ? (() => {
                  const recArea = locArea(nextRec.approach);
                  const recTitle = locLevel(nextRec.level);
                  return `
                <div class="home-continue-card" style="--accent:${nextRec.approach.color}">
                  <div>
                    <span class="badge" style="background:${nextRec.approach.color}1f;color:${nextRec.approach.color};margin-bottom:8px">
                      🗺️ ${escapeHtml(t(nextRec.reasonKey, { area: recArea.name }))}
                    </span>
                    <h2>${escapeHtml(t("continueTitle"))}</h2>
                    <p style="margin:0 0 4px;font-weight:700;color:var(--text)">${escapeHtml(recTitle)}</p>
                    <p style="margin:0;font-size:0.84rem;color:var(--text-secondary)">${escapeHtml(recArea.name)} — ${escapeHtml(nextRec.level.subtitle)}</p>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                    <button class="btn btn-primary" style="flex:1;background:${nextRec.approach.color}" data-start-level="${nextRec.level.id}">
                      ${ICONS.play} ${escapeHtml(t("continuePlayBtn"))}
                    </button>
                    <button class="btn btn-secondary" data-select-trail-area="${nextRec.approach.id}">
                      ${escapeHtml(t("continueAreaBtn"))}
                    </button>
                  </div>
                  <button class="btn btn-ghost" style="align-self:flex-start;padding:4px 0;font-size:0.8rem" data-nav="trails">
                    ${escapeHtml(t("continueAllTrails"))}
                  </button>
                </div>
              `;
                })()
              : ""
          }
        </section>

        <!-- Bloco 1.5: Missões Diárias (3 dificuldades com recompensas de XP) -->
        <section class="missions-section">
          <div class="missions-head">
            <div>
              <h2 class="section-heading" style="margin:0 0 2px">🎯 ${escapeHtml(t("dailyMissionsHeading"))}</h2>
              <p class="missions-sub">${escapeHtml(t("dailyMissionsSub"))}</p>
            </div>
            <div class="missions-head-badges">
              <span class="badge ${dailyMissions.allCompleted ? "badge-facil" : "badge-adaptive"}">
                ${escapeHtml(t("dailyMissionsProgress", { done: dailyMissions.completedCount, total: dailyMissions.totalCount }))}
              </span>
              <span class="badge ${dailyMissions.allCompleted ? "badge-facil" : "badge-neutral"}">
                ${escapeHtml(dailyMissions.allCompleted ? t("dailyMissionsBonusDone", { xp: dailyMissions.allBonusXp }) : t("dailyMissionsBonusHint", { xp: dailyMissions.allBonusXp }))}
              </span>
              <button type="button" class="btn btn-ghost" style="padding:4px 10px;font-size:0.78rem" data-action="open-missions-modal">
                ℹ️ ${escapeHtml(t("dailyMissionsCatalogBtn", { n: Engine.DAILY_MISSIONS_CATALOG.length }))}
              </button>
            </div>
          </div>

          <div class="missions-grid">
            ${dailyMissions.missions
              .map((m) => {
                const loc = locMission(m);
                const diffLabel =
                  m.difficulty === "facil"
                    ? t("diffEasy")
                    : m.difficulty === "dificil"
                    ? t("diffHard")
                    : t("dailyMissionsDiffMed");
                const ctaAttr =
                  m.ctaType === "flashcards"
                    ? `data-start-flashcards="${m.ctaTarget || "all"}"`
                    : `data-nav="${m.ctaTarget || "trails"}"`;
                return `
                  <article class="mission-card is-${m.difficulty} ${m.completed ? "is-done" : ""}">
                    <div class="mission-card-top">
                      <span class="badge badge-${m.difficulty}">${escapeHtml(diffLabel)}</span>
                      <span class="mission-xp-pill">⚡ +${m.xp} XP</span>
                    </div>

                    <div class="mission-card-body">
                      <div class="mission-icon">${m.icon}</div>
                      <div>
                        <h3>${escapeHtml(loc.title)}</h3>
                        <p>${escapeHtml(loc.desc)}</p>
                      </div>
                    </div>

                    <div class="mission-progress-wrap">
                      <div class="mini-progress" style="height:7px">
                        <div class="mini-progress-fill" style="width:${m.pct}%;--accent:${m.completed ? "var(--success)" : m.difficulty === "facil" ? "var(--success)" : m.difficulty === "dificil" ? "var(--danger)" : "var(--warning)"}"></div>
                      </div>
                      <div class="mission-card-foot">
                        <span class="mission-counter">${m.current}/${m.target}</span>
                        ${
                          m.completed
                            ? `<span class="mission-done-tag">${escapeHtml(t("dailyMissionsCompletedTag", { xp: m.xp }))}</span>`
                            : `<button type="button" class="btn btn-ghost mission-go-btn" ${ctaAttr}>${escapeHtml(t("dailyMissionsGoBtn"))}</button>`
                        }
                      </div>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- Bloco 2: Revisão Inteligente Unificada (Erros SRS + Flashcards SRS + Caderno) -->
        <h2 class="section-heading" style="margin-top:8px">${escapeHtml(t("sectionReview"))}</h2>
        <section class="srs-banner home-unified-review">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px">
            <div style="max-width:560px">
              <span class="badge ${totalPendingReview > 0 ? "badge-medio" : "badge-facil"}" style="margin-bottom:8px">
                🔁 ${escapeHtml(totalPendingReview > 0 ? t("reviewPendingBadge", { total: totalPendingReview }) : t("reviewAllCaughtUp"))}
              </span>
              <h2 style="margin:0 0 4px">${escapeHtml(t("notebookTitle"))} &amp; SRS</h2>
              <p style="margin:0">${escapeHtml(t("reviewUnifiedDesc"))}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${
                srs.dueCount > 0
                  ? `<button class="btn btn-primary" style="background:var(--warning)" data-action="start-srs-due">
                      ${ICONS.play} ${escapeHtml(t("reviewErrorsBtn", { n: srs.dueCount }))}
                    </button>`
                  : ""
              }
              <button class="btn btn-secondary" data-start-flashcards="all">
                🗂️ ${escapeHtml(t("reviewFlashcardsBtn"))}${dueFlashcards > 0 ? ` (${dueFlashcards})` : ""}
              </button>
              <button class="btn btn-secondary" data-nav="notebook">
                ${ICONS.edit} ${escapeHtml(t("openNotebookBtn"))}
              </button>
            </div>
          </div>

          <div class="srs-stats-row">
            <div class="srs-stat-box">
              <strong style="color:var(--warning)">${srs.dueCount} <small style="font-size:0.74rem;color:var(--text-muted)">(${srs.total}/${srs.limit})</small></strong>
              <span>${escapeHtml(t("reviewErrorsStat"))}</span>
            </div>
            <div class="srs-stat-box">
              <strong style="color:#7C3AED">${dueFlashcards}</strong>
              <span>${escapeHtml(t("reviewFlashcardsStat"))}</span>
            </div>
            <div class="srs-stat-box">
              <strong style="color:var(--primary)">${(st.notes || []).length}</strong>
              <span>${escapeHtml(t("reviewNotesStat"))}</span>
            </div>
          </div>
        </section>

        <!-- Bloco 3: Atalhos Rápidos (3 cards limpos sem duplicidade) -->
        <h2 class="section-heading" style="margin-top:18px">${escapeHtml(t("sectionShortcuts"))}</h2>
        <section class="modes-grid home-shortcuts-grid">
          <button class="mode-card" style="--accent:#4338CA" data-nav="exam-setup">
            <div class="mode-icon">📝</div>
            <h3>${escapeHtml(t("shortcutExamTitle"))}</h3>
            <p>${escapeHtml(t("shortcutExamDesc"))}</p>
            <div class="mode-card-foot">
              <span>${escapeHtml(t("shortcutExamFoot", { n: st.examsCompleted || 0 }))}</span>
              <span>${escapeHtml(t("shortcutExamCue"))}</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#D96B27" data-nav="library">
            <div class="mode-icon">📖</div>
            <h3>${escapeHtml(t("shortcutLibTitle"))}</h3>
            <p>${escapeHtml(t("shortcutLibDesc"))}</p>
            <div class="mode-card-foot">
              <span>${escapeHtml(t("shortcutLibFoot", { n: (st.studiedTopics || []).length }))}</span>
              <span>${escapeHtml(t("shortcutLibCue"))}</span>
            </div>
          </button>

          <button class="mode-card" style="--accent:#8E3B63" data-nav="modes">
            <div class="mode-icon">🩺</div>
            <h3>${escapeHtml(t("shortcutPracticeTitle"))}</h3>
            <p>${escapeHtml(t("shortcutPracticeDesc"))}</p>
            <div class="mode-card-foot">
              <span>${escapeHtml(t("shortcutPracticeFoot", { done: casesDone, total: casesCount, best: (st.lightning && st.lightning.bestScore) || 0 }))}</span>
              <span>${escapeHtml(t("shortcutPracticeCue"))}</span>
            </div>
          </button>
        </section>
      </main>
    `;
  };

  window.PsicoQuest.Views.renderMissionsModal = function (ctx) {
    const { Engine, ui, ICONS, escapeHtml, t, locMission } = ctx;
    let root = document.getElementById("missions-modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "missions-modal-root";
      document.body.appendChild(root);
    }
    if (!ui.missionsModalOpen) {
      root.innerHTML = "";
      return;
    }

    const catalog = Engine.DAILY_MISSIONS_CATALOG || [];
    const todayInfo = Engine.getTodayMissions(ui.state);
    const activeIds = new Set(todayInfo.missions.map((m) => m.id));
    const tiers = [
      { id: "facil", label: t("diffEasy"), xp: 50, cls: "badge-facil" },
      { id: "medio", label: t("dailyMissionsDiffMed"), xp: 100, cls: "badge-medio" },
      { id: "dificil", label: t("diffHard"), xp: 180, cls: "badge-dificil" }
    ];

    root.innerHTML = `
      <div class="search-overlay confirm-overlay" data-action="close-missions-bg">
        <div class="missions-catalog-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("missionsModalTitle", { n: catalog.length }))}">
          <div class="auth-modal-head">
            <div>
              <h2 style="margin:0;font-family:var(--font-serif);font-size:1.3rem">🎯 ${escapeHtml(t("missionsModalTitle", { n: catalog.length }))}</h2>
              <p style="margin:4px 0 0;font-size:0.83rem;color:var(--text-secondary)">${escapeHtml(t("missionsModalSub"))}</p>
            </div>
            <button type="button" class="btn btn-ghost" style="padding:5px 10px" data-action="close-missions-modal" aria-label="Close">${ICONS.x}</button>
          </div>

          <div class="missions-catalog-body">
            ${tiers
              .map((tier) => {
                const items = catalog.filter((m) => m.difficulty === tier.id);
                return `
                  <div class="missions-tier-block">
                    <div class="missions-tier-head">
                      <span class="badge ${tier.cls}">${escapeHtml(tier.label)} • ⚡ +${tier.xp} XP</span>
                      <span style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(t("missionsModalPoolCount", { n: items.length }))}</span>
                    </div>
                    <div class="missions-catalog-grid">
                      ${items
                        .map((m) => {
                          const loc = locMission(m);
                          const isActive = activeIds.has(m.id);
                          return `
                            <div class="mission-cat-item ${isActive ? "is-today" : ""}">
                              <div class="mission-cat-icon">${m.icon}</div>
                              <div>
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                                  <strong>${escapeHtml(loc.title)}</strong>
                                  ${isActive ? `<span class="badge badge-facil" style="font-size:0.68rem;padding:2px 6px">${escapeHtml(t("missionsModalTodayTag"))}</span>` : ""}
                                </div>
                                <p>${escapeHtml(loc.desc)}</p>
                              </div>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  };
})();
