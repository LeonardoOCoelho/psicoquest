(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  window.PsicoQuest.Views.renderAvatarPicker = function (ctx) {
    const { Engine, ui, ICONS, escapeHtml } = ctx;
    const st = ui.state;
    return `
      <main class="container animate-in">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="profile">${ICONS.arrowLeft} Voltar ao Perfil</button>
        </div>

        <section class="avatar-picker-hero">
          <div class="avatar-circle" style="width:74px;height:74px;font-size:2.3rem">${escapeHtml(st.profile.avatar)}</div>
          <div>
            <span class="badge badge-adaptive" style="margin-bottom:6px">Personalização do Perfil</span>
            <h1 style="font-family:var(--font-serif);margin:0 0 4px;font-size:1.55rem">Escolha seu Ícone de Estudante</h1>
            <p style="margin:0;color:var(--text-secondary);font-size:0.9rem">
              Clique em qualquer símbolo abaixo para aplicá-lo imediatamente ao seu perfil.
            </p>
          </div>
        </section>

        ${Engine.AVATAR_CATEGORIES.map(
          (cat) => `
          <section class="avatar-category-card">
            <h3>${escapeHtml(cat.label)}</h3>
            <div class="avatar-grid-lg">
              ${cat.icons
                .map(
                  (av) => `
                <button class="avatar-btn-lg ${st.profile.avatar === av ? "active" : ""}" data-set-avatar="${av}" aria-label="Escolher avatar ${av}" aria-pressed="${st.profile.avatar === av}">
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
  };

  window.PsicoQuest.Views.renderProfile = function (ctx) {
    const { PQ, Engine, Auth, ui, ICONS, escapeHtml, t, locArea, locAch, locName } = ctx;
    const st = ui.state;
    const activeAccount = Auth ? Auth.getActiveAccount() : null;
    const syncInfo = Auth ? Auth.getSyncStatus() : { status: "idle", lastSyncedAt: null };
    const todayKey = Engine.getTodayKey();
    const todayAnswered = (st.dailyAnswered && st.dailyAnswered[todayKey]) || 0;
    const dailyGoal = (st.settings && st.settings.dailyGoal) || 15;
    const dailyGoalPct = Math.min(100, Math.round((todayAnswered / dailyGoal) * 100));
    const pLvl = Engine.getPlayerLevel(st.xp || 0);
    const adaptive = Engine.getAdaptiveProfile(st, null, 15);
    const unlockedSet = new Set(st.achievements || []);
    const accuracy = st.totalAnswered ? Math.round((st.totalCorrect / st.totalAnswered) * 100) : 0;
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

    const historyHtml = window.PsicoQuest.Views.renderExamHistorySection
      ? window.PsicoQuest.Views.renderExamHistorySection(ctx, 5)
      : "";

    const syncBadgeText =
      syncInfo.status === "syncing"
        ? "🔄 Sincronizando..."
        : syncInfo.status === "offline"
        ? "📴 Offline (salvo localmente)"
        : syncInfo.status === "error"
        ? "⚠️ Erro na sincronização"
        : "☁️ Sincronizado na nuvem";

    const accountCardHtml = activeAccount
      ? `
        <section class="account-card">
          <div class="account-card-top">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                <span class="badge badge-facil">${escapeHtml(t("profileCloudConnected"))}</span>
                <span class="badge badge-neutral" id="cloud-sync-badge">${syncBadgeText}</span>
              </div>
              <h2 style="margin:0;font-size:1.15rem">${escapeHtml(activeAccount.displayName)}</h2>
              <p>${escapeHtml(activeAccount.email)}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-secondary" style="padding:8px 13px;font-size:0.84rem" data-action="sync-now">
                ${ICONS.refresh} ${escapeHtml(t("profileSyncNow"))}
              </button>
              <button class="btn btn-secondary" style="padding:8px 13px;font-size:0.84rem" data-action="toggle-password-form">
                ${escapeHtml(ui.passwordFormOpen ? t("profileClosePassword") : t("profileChangePassword"))}
              </button>
              <button class="btn btn-ghost" style="padding:8px 12px;font-size:0.84rem" data-action="logout-account">
                ${escapeHtml(t("profileSignOut"))}
              </button>
            </div>
          </div>
          ${
            ui.passwordFormOpen
              ? `
                <form id="change-password-form" class="password-change-form">
                  <input id="new-pass-input" class="note-input" type="password" placeholder="Nova senha (mín. 6 caracteres)" minlength="6" required />
                  <input id="confirm-pass-input" class="note-input" type="password" placeholder="Confirmar nova senha" minlength="6" required />
                  <button type="submit" class="btn btn-primary" style="padding:9px 14px">Salvar nova senha</button>
                </form>
                ${ui.passwordError ? `<div class="auth-error">${escapeHtml(ui.passwordError)}</div>` : ""}
              `
              : ""
          }
        </section>
      `
      : `
        <section class="account-card is-guest">
          <div class="account-card-top">
            <div>
              <span class="badge badge-adaptive" style="margin-bottom:6px">${escapeHtml(t("profileGuestBadge"))}</span>
              <h2 style="margin:0;font-size:1.15rem">${escapeHtml(t("profileGuestTitle"))}</h2>
              <p>${escapeHtml(t("profileGuestDesc"))}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-primary" data-action="open-auth-register">
                ${ICONS.user} ${escapeHtml(t("profileCreateAccount"))}
              </button>
              <button class="btn btn-secondary" data-action="open-auth-login">
                ${escapeHtml(t("profileSignIn"))}
              </button>
            </div>
          </div>
        </section>
      `;

    return `
      <main class="container animate-in">
        ${accountCardHtml}

        <section class="profile-hero">
          <button class="avatar-trigger-btn" data-nav="avatar-picker" title="Clique para trocar seu ícone de perfil" aria-label="Trocar ícone de perfil">
            ${escapeHtml(st.profile.avatar)}
            <span class="avatar-edit-pill">${ICONS.edit}</span>
          </button>

          <div>
            <div class="profile-badges-row">
              <span class="badge badge-adaptive">
                ${escapeHtml(t("levelLabel", { lvl: pLvl.level }))} • ${pLvl.rank.badge} ${escapeHtml(t("rank_" + pLvl.rank.title))}
              </span>
              <span class="streak-badge-profile" title="${escapeHtml(t("streakTooltip"))}">
                ${escapeHtml(t("profileStreakBadge", { n: st.streak || 0 }))}
              </span>
            </div>
            <h1 style="font-family:var(--font-serif);margin:0 0 4px;font-size:1.6rem">${escapeHtml(locName(st.profile.name))}</h1>

            <div class="name-input-row">
              <input id="profile-name-input" class="name-input" type="text" maxlength="32" value="${escapeHtml(locName(st.profile.name))}" placeholder="${escapeHtml(t("authNameLabel"))}" />
              <button class="btn btn-secondary" style="padding:8px 14px;font-size:0.84rem" data-action="save-name">${escapeHtml(t("profileSaveName"))}</button>
              <button class="btn btn-ghost" style="padding:8px 12px;font-size:0.82rem" data-nav="avatar-picker">${escapeHtml(t("profileChangeIcon"))}</button>
              <button class="btn btn-secondary" style="padding:8px 13px;font-size:0.82rem" data-nav="settings">${ICONS.settings} ${escapeHtml(t("profileOpenSettings"))}</button>
            </div>
          </div>

          <div class="level-xp-panel" style="min-width:230px">
            <div class="level-xp-top">
              <span class="level-pill">${escapeHtml(t("levelLabel", { lvl: pLvl.level }))} • ⚡ ${st.xp} XP</span>
              <span style="font-size:0.78rem;color:var(--text-muted)">${pLvl.progressPct}%</span>
            </div>
            <div class="mini-progress" style="height:8px">
              <div class="mini-progress-fill" style="width:${pLvl.progressPct}%;--accent:var(--primary)"></div>
            </div>
            <div style="font-size:0.77rem;color:var(--text-secondary);margin-top:8px">
              ${escapeHtml(t("xpToNext", { xp: pLvl.xpToNext, next: pLvl.level + 1 }))}
            </div>
            <div style="font-size:0.76rem;color:var(--text-muted);margin-top:6px;padding-top:6px;border-top:1px solid var(--border)">
              ${escapeHtml(t("dailyGoalLabel"))}: <strong>${todayAnswered}/${dailyGoal}</strong> (${dailyGoalPct}%)
            </div>
          </div>
        </section>

        <section class="profile-grid">
          <div class="profile-card">
            <span class="profile-label">${escapeHtml(t("profileAccuracy"))}</span>
            <div class="profile-big">${accuracy}%</div>
            <span class="profile-label">${st.totalCorrect || 0}/${st.totalAnswered || 0}</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">${escapeHtml(t("profileCompletedLevels"))}</span>
            <div class="profile-big">${completedLevels}/${totalLevels}</div>
            <span class="profile-label">${escapeHtml(t("profileCasesStat", { done: Object.keys(st.cases || {}).length, total: (PQ.CLINICAL_CASES || []).length }))}</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">${escapeHtml(t("profileStars"))}</span>
            <div class="profile-big">★ ${totalStars}/${maxStars}</div>
            <span class="profile-label">${escapeHtml(t("profileExamsStat", { n: st.examsCompleted || 0 }))}</span>
          </div>
          <div class="profile-card">
            <span class="profile-label">${escapeHtml(t("profileStreakAch"))}</span>
            <div class="profile-big">🏆 ${unlockedSet.size}/${Engine.ACHIEVEMENTS.length}</div>
            <span class="profile-label">🔥 ${st.streak || 0}d</span>
          </div>
        </section>

        <section class="difficulty-bar">
          <div class="difficulty-info">
            <strong>${escapeHtml(t("profileDiffTitle", { label: t("diffLabel_" + adaptive.label) }))}</strong>
            <span>${escapeHtml(t("profileDiffDesc"))}</span>
          </div>
          <div class="category-toggle" role="group">
            <button class="cat-btn ${st.difficultyMode === "adaptativo" ? "active" : ""}" data-set-diff="adaptativo" aria-pressed="${st.difficultyMode === "adaptativo"}">${escapeHtml(t("diffAdaptive"))}</button>
            <button class="cat-btn ${st.difficultyMode === "facil" ? "active" : ""}" data-set-diff="facil" aria-pressed="${st.difficultyMode === "facil"}">${escapeHtml(t("diffEasy"))}</button>
            <button class="cat-btn ${st.difficultyMode === "medio" ? "active" : ""}" data-set-diff="medio" aria-pressed="${st.difficultyMode === "medio"}">${escapeHtml(t("diffMedium"))}</button>
            <button class="cat-btn ${st.difficultyMode === "dificil" ? "active" : ""}" data-set-diff="dificil" aria-pressed="${st.difficultyMode === "dificil"}">${escapeHtml(t("diffHard"))}</button>
          </div>
        </section>

        ${historyHtml}

        <h2 class="section-heading">${escapeHtml(t("profileAchievements", { done: unlockedSet.size, total: Engine.ACHIEVEMENTS.length }))}</h2>
        <div class="achievements-grid">
          ${Engine.ACHIEVEMENTS.map((ach) => {
            const isUnlocked = unlockedSet.has(ach.id);
            const loc = locAch(ach);
            return `
              <div class="ach-card ${isUnlocked ? "unlocked" : "locked"}">
                <div class="ach-icon">${ach.icon}</div>
                <div>
                  <h4>${escapeHtml(loc.title)} ${isUnlocked ? "✓" : ""}</h4>
                  <p>${escapeHtml(loc.desc)}</p>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <h2 class="section-heading" style="font-size:1.28rem">${escapeHtml(t("profileProgressByArea", { n: (PQ.APPROACHES || []).length }))}</h2>
        <div class="approach-progress-list">
          ${approachSummaries
            .map(
              (item) => `
            <div class="approach-prog-row">
              <div class="approach-prog-top">
                <strong>
                  <span class="dot" style="background:${item.approach.color};margin-right:6px"></span>
                  ${escapeHtml(locArea(item.approach).fullName)}
                </strong>
                <span style="font-size:0.84rem;color:var(--text-secondary)">
                  ${escapeHtml(t("profileLevelsUnit", { done: item.doneLevels, total: item.totalLevels }))} • ★ ${item.stars}/${item.possibleStars}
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
          <button class="btn btn-secondary" data-nav="settings">
            ${ICONS.settings} ${escapeHtml(t("settingsTitle"))}
          </button>
          <button class="btn btn-danger-outline" data-action="reset-progress">
            ${escapeHtml(t("profileResetProgress"))}
          </button>
        </div>
      </main>
    `;
  };

  window.PsicoQuest.Views.renderSearchModal = function (ctx) {
    const { Engine, ui, ICONS, escapeHtml } = ctx;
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
        window.PsicoQuest.Views.renderSearchModal(ctx);
      });
    }
  };

  window.PsicoQuest.Views.renderConfirmModal = function (ctx) {
    const { ui, escapeHtml } = ctx;
    let root = document.getElementById("confirm-modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "confirm-modal-root";
      document.body.appendChild(root);
    }
    const modal = ui.confirmModal;
    if (!modal) {
      root.innerHTML = "";
      return;
    }

    root.innerHTML = `
      <div class="search-overlay confirm-overlay" data-action="cancel-confirm-bg">
        <div class="confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-modal-title" aria-describedby="confirm-modal-desc">
          <h3 id="confirm-modal-title">${escapeHtml(modal.title || "Confirmar ação")}</h3>
          <p id="confirm-modal-desc">${escapeHtml(modal.message || "")}</p>
          <div class="confirm-modal-actions">
            <button type="button" class="btn btn-secondary" data-action="cancel-confirm">
              ${escapeHtml(modal.cancelLabel || "Cancelar")}
            </button>
            <button type="button" class="btn ${modal.danger ? "btn-danger-solid" : "btn-primary"}" data-action="accept-confirm">
              ${escapeHtml(modal.confirmLabel || "Confirmar")}
            </button>
          </div>
        </div>
      </div>
    `;
  };

  window.PsicoQuest.Views.renderAuthModal = function (ctx) {
    const { Auth, ui, ICONS, escapeHtml, t } = ctx;
    let root = document.getElementById("auth-modal-root");
    if (!root) {
      root = document.createElement("div");
      root.id = "auth-modal-root";
      document.body.appendChild(root);
    }
    if (!ui.authModalOpen) {
      root.innerHTML = "";
      return;
    }

    const tab = ui.authTab === "register" ? "register" : "login";
    const activeAcc = Auth ? Auth.getActiveAccount() : null;
    const prefillEmail = ui.authPrefillEmail || "";
    const busy = Boolean(ui.authBusy);

    root.innerHTML = `
      <div class="search-overlay confirm-overlay" data-action="close-auth-bg">
        <div class="auth-modal" role="dialog" aria-modal="true" aria-label="Conta PsicoQuest">
          <div class="auth-modal-head">
            <h2>${escapeHtml(tab === "register" ? t("authCreateTitle") : t("authLoginTitle"))}</h2>
            <button type="button" class="btn btn-ghost" style="padding:5px 10px" data-action="close-auth" aria-label="Close">${ICONS.x}</button>
          </div>

          <div class="category-toggle" role="tablist" style="width:100%;justify-content:center">
            <button type="button" class="cat-btn ${tab === "login" ? "active" : ""}" style="flex:1" data-auth-tab="login" role="tab" aria-selected="${tab === "login"}">${escapeHtml(t("profileSignIn"))}</button>
            <button type="button" class="cat-btn ${tab === "register" ? "active" : ""}" style="flex:1" data-auth-tab="register" role="tab" aria-selected="${tab === "register"}">${escapeHtml(t("profileCreateAccount"))}</button>
          </div>

          ${
            tab === "login"
              ? `
                <form id="auth-login-form" class="auth-form">
                  <div class="auth-field">
                    <label for="auth-email-input">${escapeHtml(t("authEmailLabel"))}</label>
                    <input id="auth-email-input" class="note-input" type="email" placeholder="seu@email.com" value="${escapeHtml(prefillEmail)}" required />
                  </div>
                  <div class="auth-field">
                    <label for="auth-pass-input">${escapeHtml(t("authPasswordLabel"))}</label>
                    <input id="auth-pass-input" class="note-input" type="password" placeholder="••••••" required />
                  </div>
                  ${ui.authError ? `<div class="auth-error">${escapeHtml(ui.authError)}</div>` : ""}
                  ${ui.authInfo ? `<div class="auth-info">${escapeHtml(ui.authInfo)}</div>` : ""}
                  <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;padding:11px" ${busy ? "disabled" : ""}>
                    ${ICONS.user} ${escapeHtml(busy ? t("authLoggingIn") : t("authLoginBtn"))}
                  </button>
                  <button type="button" class="btn btn-ghost" style="width:100%;justify-content:center;font-size:0.82rem" data-action="forgot-password" ${busy ? "disabled" : ""}>
                    ${escapeHtml(t("authForgotBtn"))}
                  </button>
                </form>
              `
              : `
                <form id="auth-register-form" class="auth-form">
                  <div class="auth-field">
                    <label for="auth-name-input">${escapeHtml(t("authNameLabel"))}</label>
                    <input id="auth-name-input" class="note-input" type="text" maxlength="32" value="${escapeHtml(ui.authPrefillName || "")}" required />
                  </div>
                  <div class="auth-field">
                    <label for="auth-email-input">${escapeHtml(t("authEmailLabel"))}</label>
                    <input id="auth-email-input" class="note-input" type="email" maxlength="80" placeholder="seu@email.com" value="${escapeHtml(prefillEmail)}" required />
                  </div>
                  <div class="auth-field">
                    <label for="auth-pass-input">${escapeHtml(t("authPassMinLabel"))}</label>
                    <input id="auth-pass-input" class="note-input" type="password" minlength="6" placeholder="••••••" required />
                  </div>
                  ${
                    !activeAcc
                      ? `
                        <label class="auth-checkbox-row">
                          <input id="auth-import-guest" type="checkbox" checked />
                          <span>${escapeHtml(t("authImportGuest"))}</span>
                        </label>
                      `
                      : ""
                  }
                  ${ui.authError ? `<div class="auth-error">${escapeHtml(ui.authError)}</div>` : ""}
                  ${ui.authInfo ? `<div class="auth-info">${escapeHtml(ui.authInfo)}</div>` : ""}
                  <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;padding:11px" ${busy ? "disabled" : ""}>
                    ${ICONS.user} ${escapeHtml(busy ? t("authRegistering") : t("authRegisterBtn"))}
                  </button>
                </form>
              `
          }

          <p style="margin:14px 0 0;font-size:0.77rem;color:var(--text-muted);line-height:1.45">
            ${escapeHtml(t("authFooterNote"))}
          </p>
        </div>
      </div>
    `;
  };
})();
