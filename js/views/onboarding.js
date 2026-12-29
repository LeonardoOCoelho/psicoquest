(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  const TOTAL_STEPS = 4;

  window.PsicoQuest.Views.renderOnboardingModal = function (ctx) {
    const { ui, ICONS, escapeHtml, t } = ctx;
    const root = document.getElementById("onboarding-modal-root");
    if (!root) return;
    if (!ui.onboardingOpen) {
      root.innerHTML = "";
      return;
    }

    const step = Math.max(0, Math.min(TOTAL_STEPS - 1, Number(ui.onboardingStep || 0)));
    const lang = (ui.state && ui.state.settings && ui.state.settings.language) || "pt-BR";

    const langChoices = [
      { id: "pt-BR", flag: "🇧🇷", label: "Português", sub: "Brasil" },
      { id: "en", flag: "🇺🇸", label: "English", sub: "United States" },
      { id: "es", flag: "🇪🇸", label: "Español", sub: "Internacional" }
    ];

    let bodyHtml = "";
    if (step === 0) {
      bodyHtml = `
        <div class="onb-hero-icon">🧠</div>
        <span class="badge badge-adaptive">${escapeHtml(t("onb0Badge"))}</span>
        <h2 class="onb-title">${escapeHtml(t("onb0Title"))}</h2>
        <p class="onb-desc">${escapeHtml(t("onb0Desc"))}</p>
        <p class="onb-lang-hint">${escapeHtml(t("onb0LangHint"))}</p>
        <div class="onb-lang-grid" role="group" aria-label="${escapeHtml(t("languageInterfaceLabel"))}">
          ${langChoices
            .map((opt) => {
              const active = lang === opt.id;
              return `
                <button
                  type="button"
                  class="onb-lang-card ${active ? "active" : ""}"
                  data-set-lang="${opt.id}"
                  aria-pressed="${active}"
                >
                  <span class="onb-lang-flag">${opt.flag}</span>
                  <strong>${opt.label}</strong>
                  <span>${opt.sub}</span>
                  ${active ? `<span class="onb-lang-check">✓</span>` : ""}
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    } else if (step === 1) {
      bodyHtml = `
        <div class="onb-hero-icon">🗺️</div>
        <span class="badge badge-teoria">${escapeHtml(t("onb1Badge"))}</span>
        <h2 class="onb-title">${escapeHtml(t("onb1Title"))}</h2>
        <p class="onb-desc">${escapeHtml(t("onb1Desc"))}</p>
        <div class="onb-highlights-grid">
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">📚</div>
            <strong>${escapeHtml(t("onb1Card1"))}</strong>
            <span>${escapeHtml(t("onb1Card1Sub"))}</span>
          </div>
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">📖</div>
            <strong>${escapeHtml(t("onb1Card2"))}</strong>
            <span>${escapeHtml(t("onb1Card2Sub"))}</span>
          </div>
        </div>
      `;
    } else if (step === 2) {
      bodyHtml = `
        <div class="onb-hero-icon">📝</div>
        <span class="badge badge-medio">${escapeHtml(t("onb2Badge"))}</span>
        <h2 class="onb-title">${escapeHtml(t("onb2Title"))}</h2>
        <p class="onb-desc">${escapeHtml(t("onb2Desc"))}</p>
        <div class="onb-highlights-grid">
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">📓</div>
            <strong>${escapeHtml(t("onb2Card1"))}</strong>
            <span>${escapeHtml(t("onb2Card1Sub"))}</span>
          </div>
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">🔁</div>
            <strong>${escapeHtml(t("onb2Card2"))}</strong>
            <span>${escapeHtml(t("onb2Card2Sub"))}</span>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="onb-hero-icon">☁️</div>
        <span class="badge badge-facil">${escapeHtml(t("onb3Badge"))}</span>
        <h2 class="onb-title">${escapeHtml(t("onb3Title"))}</h2>
        <p class="onb-desc">${escapeHtml(t("onb3Desc"))}</p>
        <div class="onb-highlights-grid">
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">🔐</div>
            <strong>${escapeHtml(t("onb3Card1"))}</strong>
            <span>${escapeHtml(t("onb3Card1Sub"))}</span>
          </div>
          <div class="onb-highlight-box">
            <div class="onb-highlight-icon">🎨</div>
            <strong>${escapeHtml(t("onb3Card2"))}</strong>
            <span>${escapeHtml(t("onb3Card2Sub"))}</span>
          </div>
        </div>
      `;
    }

    const dotsHtml = Array.from({ length: TOTAL_STEPS })
      .map(
        (_, i) => `
          <button
            type="button"
            class="onb-dot ${i === step ? "active" : i < step ? "done" : ""}"
            data-onb-step="${i}"
            aria-label="${escapeHtml(t("onbStepLabel", { cur: i + 1, total: TOTAL_STEPS }))}"
            aria-current="${i === step ? "step" : "false"}"
          ></button>
        `
      )
      .join("");

    const footerHtml =
      step === 0
        ? `
          <button type="button" class="btn btn-ghost" data-action="onboarding-skip">
            ${escapeHtml(t("onbSkipFull"))}
          </button>
          <button type="button" class="btn btn-primary" data-action="onboarding-next">
            ${escapeHtml(t("onbStartTour"))} ${ICONS.arrowRight}
          </button>
        `
        : step < TOTAL_STEPS - 1
        ? `
          <button type="button" class="btn btn-secondary" data-action="onboarding-prev">
            ${ICONS.arrowLeft} ${escapeHtml(t("onbBack"))}
          </button>
          <button type="button" class="btn btn-primary" data-action="onboarding-next">
            ${escapeHtml(t("onbNext"))} ${ICONS.arrowRight}
          </button>
        `
        : `
          <button type="button" class="btn btn-secondary" data-action="onboarding-prev">
            ${ICONS.arrowLeft} ${escapeHtml(t("onbBack"))}
          </button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
            <button type="button" class="btn btn-secondary" data-action="onboarding-finish-auth">
              ${ICONS.user} ${escapeHtml(t("onbCreateAccount"))}
            </button>
            <button type="button" class="btn btn-primary" data-action="onboarding-finish">
              ${ICONS.check} ${escapeHtml(t("onbFinish"))}
            </button>
          </div>
        `;

    root.innerHTML = `
      <div class="confirm-overlay onboarding-overlay">
        <div class="onboarding-modal animate-in" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("onb0Badge"))}">
          <div class="onb-top-bar">
            <span class="onb-step-pill">${escapeHtml(t("onbStepLabel", { cur: step + 1, total: TOTAL_STEPS }))}</span>
            <button type="button" class="btn btn-ghost onb-skip-top" data-action="onboarding-skip">
              ${escapeHtml(t("onbSkip"))} ✕
            </button>
          </div>

          <div class="onb-body">
            ${bodyHtml}
          </div>

          <div class="onb-dots" role="tablist" aria-label="Tutorial steps">
            ${dotsHtml}
          </div>

          <div class="onb-footer">
            ${footerHtml}
          </div>
        </div>
      </div>
    `;
  };
})();
