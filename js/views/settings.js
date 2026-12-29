(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  const PALETTES = [
    {
      id: "default",
      name: { "pt-BR": "Índigo Clássico", en: "Classic Indigo", es: "Índigo Clásico" },
      mood: { "pt-BR": "Editorial acolhedor", en: "Warm editorial", es: "Editorial acogedor" },
      light: { bg: "#f6f4ef", card: "#ffffff", primary: "#3b63d4", secondary: "#6d4cbb", text: "#1c1f24" },
      dark: { bg: "#13161b", card: "#1b1f27", primary: "#6c8eff", secondary: "#a78bfa", text: "#f1f3f7" }
    },
    {
      id: "esmeralda",
      name: { "pt-BR": "Calma Botânica", en: "Botanical Calm", es: "Calma Botánica" },
      mood: { "pt-BR": "Foco sereno e leitura longa", en: "Serene focus & long reading", es: "Enfoque sereno y lectura prolongada" },
      light: { bg: "#f1f6f4", card: "#ffffff", primary: "#0f766e", secondary: "#1f8a70", text: "#162421" },
      dark: { bg: "#0f1716", card: "#162120", primary: "#2dd4bf", secondary: "#34d399", text: "#ecfdf5" }
    },
    {
      id: "terracota",
      name: { "pt-BR": "Ateliê Quente", en: "Warm Atelier", es: "Taller Cálido" },
      mood: { "pt-BR": "Menos luz azul, tom areia", en: "Less blue light, sand tone", es: "Menos luz azul, tono arena" },
      light: { bg: "#faf4ee", card: "#ffffff", primary: "#c2592a", secondary: "#d97706", text: "#261a14" },
      dark: { bg: "#181311", card: "#221b18", primary: "#fb923c", secondary: "#f59e0b", text: "#fff7ed" }
    },
    {
      id: "ametista",
      name: { "pt-BR": "Noite Ametista", en: "Amethyst Night", es: "Noche Amatista" },
      mood: { "pt-BR": "Criativo e contemporâneo", en: "Creative & modern", es: "Creativo y contemporáneo" },
      light: { bg: "#f5f3fa", card: "#ffffff", primary: "#7c3aed", secondary: "#ec4899", text: "#1f192e" },
      dark: { bg: "#14111c", card: "#1c1828", primary: "#a78bfa", secondary: "#f472b6", text: "#f5f3ff" }
    },
    {
      id: "oceano",
      name: { "pt-BR": "Horizonte Oceano", en: "Ocean Horizon", es: "Horizonte Océano" },
      mood: { "pt-BR": "Claro, limpo e dinâmico", en: "Crisp, clean & dynamic", es: "Claro, limpio y dinámico" },
      light: { bg: "#f1f6fb", card: "#ffffff", primary: "#0284c7", secondary: "#0e7490", text: "#102030" },
      dark: { bg: "#0e1621", card: "#152030", primary: "#38bdf8", secondary: "#22d3ee", text: "#f0f9ff" }
    }
  ];

  function renderMiniUiPreview(colors) {
    return `
      <div class="theme-mini-preview" style="background:${colors.bg}">
        <div class="theme-mini-bar">
          <div class="theme-mini-dots">
            <span style="background:${colors.primary}"></span>
            <span style="background:${colors.secondary};opacity:0.75"></span>
            <span style="background:${colors.text};opacity:0.25"></span>
          </div>
          <div class="theme-mini-pill" style="background:${colors.primary}"></div>
        </div>
        <div class="theme-mini-cards">
          <div class="theme-mini-box" style="background:${colors.card}">
            <div class="theme-mini-line" style="width:78%;background:${colors.text};opacity:0.75"></div>
            <div class="theme-mini-line" style="width:52%;background:${colors.text};opacity:0.28"></div>
            <div class="theme-mini-line" style="width:42%;height:8px;margin-top:2px;background:${colors.primary}"></div>
          </div>
          <div class="theme-mini-box" style="background:${colors.card}">
            <div class="theme-mini-line" style="width:65%;background:${colors.secondary};opacity:0.8"></div>
            <div class="theme-mini-line" style="width:88%;background:${colors.text};opacity:0.22"></div>
            <div class="theme-mini-line" style="width:60%;background:${colors.text};opacity:0.22"></div>
          </div>
        </div>
      </div>
    `;
  }

  window.PsicoQuest.Views.renderSettings = function (ctx) {
    const { Auth, ui, ICONS, escapeHtml, t } = ctx;
    const st = ui.state;
    const s = st.settings || {};
    const isDark = st.theme === "dark";
    const activePaletteId = s.palette || "default";
    const activePalette = PALETTES.find((p) => p.id === activePaletteId) || PALETTES[0];
    const soundOn = st.soundEnabled !== false;
    const volume = typeof s.soundVolume === "number" ? s.soundVolume : 80;
    const lang = s.language || "pt-BR";
    const fontSize = s.fontSize || "normal";
    const dailyGoal = Number(s.dailyGoal || 15);
    const activeAcc = Auth ? Auth.getActiveAccount() : null;
    const palName = (p) => (p.name && p.name[lang]) || p.name["pt-BR"];
    const palMood = (p) => (p.mood && p.mood[lang]) || p.mood["pt-BR"];

    return `
      <main class="container animate-in">
        <div class="back-bar">
          <button class="btn btn-secondary" data-nav="profile">${ICONS.arrowLeft} ${escapeHtml(t("backToProfile"))}</button>
          <button class="btn btn-ghost" data-action="reset-settings" style="font-size:0.82rem">
            ${ICONS.refresh} ${escapeHtml(t("resetDefaults"))}
          </button>
        </div>

        <h1 class="section-heading" style="margin-top:0">${escapeHtml(t("settingsTitle"))}</h1>
        <p class="section-sub">${escapeHtml(t("settingsSubtitle"))}</p>

        <div class="settings-grid">
          <!-- 1. Aparência -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>🎨 ${escapeHtml(t("appearanceHeading"))}</h2>
                <p>${escapeHtml(t("appearanceSub"))}</p>
              </div>
              <span class="badge badge-adaptive">${isDark ? "🌙" : "☀️"} ${escapeHtml(palName(activePalette))}</span>
            </div>

            <div class="theme-mode-grid" role="group" aria-label="${escapeHtml(t("appearanceHeading"))}">
              <button type="button" class="theme-mode-card ${!isDark ? "active" : ""}" data-set-theme="light" aria-pressed="${!isDark}">
                ${renderMiniUiPreview(activePalette.light)}
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div>
                    <strong style="display:block;font-size:0.93rem">${escapeHtml(t("modeDay"))}</strong>
                    <span style="font-size:0.78rem;color:var(--text-secondary)">${escapeHtml(t("modeDayDesc"))}</span>
                  </div>
                  ${!isDark ? `<span class="badge badge-facil">${escapeHtml(t("activeTag"))}</span>` : ""}
                </div>
              </button>

              <button type="button" class="theme-mode-card ${isDark ? "active" : ""}" data-set-theme="dark" aria-pressed="${isDark}">
                ${renderMiniUiPreview(activePalette.dark)}
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div>
                    <strong style="display:block;font-size:0.93rem">${escapeHtml(t("modeNight"))}</strong>
                    <span style="font-size:0.78rem;color:var(--text-secondary)">${escapeHtml(t("modeNightDesc"))}</span>
                  </div>
                  ${isDark ? `<span class="badge badge-facil">${escapeHtml(t("activeTag"))}</span>` : ""}
                </div>
              </button>
            </div>

            <div style="margin-bottom:10px">
              <strong style="font-size:0.9rem;display:block">${escapeHtml(t("palettesHeading"))}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(t("palettesSub", { mode: isDark ? t("modeWordNight") : t("modeWordDay") }))}</span>
            </div>

            <div class="palette-preview-grid" role="group" aria-label="${escapeHtml(t("palettesHeading"))}">
              ${PALETTES.map((p) => {
                const variant = isDark ? p.dark : p.light;
                const isSel = activePaletteId === p.id;
                return `
                  <button
                    type="button"
                    class="palette-card ${isSel ? "active" : ""}"
                    style="--swatch-primary:${variant.primary}"
                    data-set-palette="${p.id}"
                    aria-pressed="${isSel}"
                  >
                    ${renderMiniUiPreview(variant)}
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                      <div class="palette-swatches" aria-hidden="true">
                        <span class="palette-swatch-dot" style="background:${variant.primary}"></span>
                        <span class="palette-swatch-dot" style="background:${variant.secondary}"></span>
                        <span class="palette-swatch-dot" style="background:${variant.bg}"></span>
                      </div>
                      ${isSel ? `<span class="badge badge-facil" style="font-size:0.7rem;padding:2px 7px">${escapeHtml(t("activeTagFem"))}</span>` : ""}
                    </div>
                    <div>
                      <strong style="display:block;font-size:0.88rem">${escapeHtml(palName(p))}</strong>
                      <span style="font-size:0.76rem;color:var(--text-secondary)">${escapeHtml(palMood(p))}</span>
                    </div>
                  </button>
                `;
              }).join("")}
            </div>
          </section>

          <!-- 2. Áudio -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>🔊 ${escapeHtml(t("audioHeading"))}</h2>
                <p>${escapeHtml(t("audioSub"))}</p>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("soundEffectsLabel"))}</strong>
                <span>${escapeHtml(t("soundEffectsDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${soundOn ? "is-on" : ""}"
                data-action="toggle-sound"
                role="switch"
                aria-checked="${soundOn}"
                aria-label="${escapeHtml(t("soundEffectsLabel"))}"
              ></button>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("soundVolumeLabel", { v: volume }))}</strong>
                <span>${escapeHtml(t("soundVolumeDesc"))}</span>
              </div>
              <div class="volume-control-wrap">
                <input
                  id="sound-volume-slider"
                  class="volume-slider"
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value="${volume}"
                  ${!soundOn ? "disabled" : ""}
                  aria-label="${escapeHtml(t("soundVolumeLabel", { v: volume }))}"
                />
                <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:0.82rem" data-action="test-sound" ${!soundOn ? "disabled" : ""}>
                  ${ICONS.volumeOn} ${escapeHtml(t("testSoundBtn"))}
                </button>
              </div>
            </div>
          </section>

          <!-- 3. Idioma -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>🌐 ${escapeHtml(t("languageHeading"))}</h2>
                <p>${escapeHtml(t("languageSub"))}</p>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("languageInterfaceLabel"))}</strong>
                <span>${escapeHtml(t("languageInterfaceDesc"))}</span>
              </div>
              <div class="category-toggle" role="group" aria-label="${escapeHtml(t("languageInterfaceLabel"))}">
                <button type="button" class="cat-btn ${lang === "pt-BR" ? "active" : ""}" data-set-lang="pt-BR" aria-pressed="${lang === "pt-BR"}">🇧🇷 Português</button>
                <button type="button" class="cat-btn ${lang === "en" ? "active" : ""}" data-set-lang="en" aria-pressed="${lang === "en"}">🇺🇸 English</button>
                <button type="button" class="cat-btn ${lang === "es" ? "active" : ""}" data-set-lang="es" aria-pressed="${lang === "es"}">🇪🇸 Español</button>
              </div>
            </div>
          </section>

          <!-- 4. Acessibilidade -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>♿ ${escapeHtml(t("accessibilityHeading"))}</h2>
                <p>${escapeHtml(t("accessibilitySub"))}</p>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("fontSizeLabel"))}</strong>
                <span>${escapeHtml(t("fontSizeDesc"))}</span>
              </div>
              <div class="category-toggle" role="group" aria-label="${escapeHtml(t("fontSizeLabel"))}">
                <button type="button" class="cat-btn ${fontSize === "normal" ? "active" : ""}" data-set-font-size="normal" aria-pressed="${fontSize === "normal"}">${escapeHtml(t("fontNormal"))}</button>
                <button type="button" class="cat-btn ${fontSize === "large" ? "active" : ""}" data-set-font-size="large" aria-pressed="${fontSize === "large"}">${escapeHtml(t("fontLarge"))}</button>
                <button type="button" class="cat-btn ${fontSize === "xlarge" ? "active" : ""}" data-set-font-size="xlarge" aria-pressed="${fontSize === "xlarge"}">${escapeHtml(t("fontXLarge"))}</button>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("highContrastLabel"))}</strong>
                <span>${escapeHtml(t("highContrastDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${s.highContrast ? "is-on" : ""}"
                data-toggle-setting="highContrast"
                role="switch"
                aria-checked="${Boolean(s.highContrast)}"
                aria-label="${escapeHtml(t("highContrastLabel"))}"
              ></button>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("reduceMotionLabel"))}</strong>
                <span>${escapeHtml(t("reduceMotionDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${s.reduceMotion ? "is-on" : ""}"
                data-toggle-setting="reduceMotion"
                role="switch"
                aria-checked="${Boolean(s.reduceMotion)}"
                aria-label="${escapeHtml(t("reduceMotionLabel"))}"
              ></button>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("dyslexiaLabel"))}</strong>
                <span>${escapeHtml(t("dyslexiaDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${s.dyslexiaFont ? "is-on" : ""}"
                data-toggle-setting="dyslexiaFont"
                role="switch"
                aria-checked="${Boolean(s.dyslexiaFont)}"
                aria-label="${escapeHtml(t("dyslexiaLabel"))}"
              ></button>
            </div>
          </section>

          <!-- 5. Preferências de Estudo (sem barra de dificuldade — fica exclusivamente no Perfil!) -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>📚 ${escapeHtml(t("studyPrefsHeading"))}</h2>
                <p>${escapeHtml(t("studyPrefsSub"))}</p>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("dailyGoalSettingLabel"))}</strong>
                <span>${escapeHtml(t("dailyGoalSettingDesc"))}</span>
              </div>
              <div class="category-toggle" role="group" aria-label="${escapeHtml(t("dailyGoalSettingLabel"))}">
                <button type="button" class="cat-btn ${dailyGoal === 10 ? "active" : ""}" data-set-daily-goal="10" aria-pressed="${dailyGoal === 10}">${escapeHtml(t("perDayUnit", { n: 10 }))}</button>
                <button type="button" class="cat-btn ${dailyGoal === 15 ? "active" : ""}" data-set-daily-goal="15" aria-pressed="${dailyGoal === 15}">${escapeHtml(t("perDayUnit", { n: 15 }))}</button>
                <button type="button" class="cat-btn ${dailyGoal === 30 ? "active" : ""}" data-set-daily-goal="30" aria-pressed="${dailyGoal === 30}">${escapeHtml(t("perDayUnit", { n: 30 }))}</button>
                <button type="button" class="cat-btn ${dailyGoal === 50 ? "active" : ""}" data-set-daily-goal="50" aria-pressed="${dailyGoal === 50}">${escapeHtml(t("perDayUnit", { n: 50 }))}</button>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("libraryDepthLabel"))}</strong>
                <span>${escapeHtml(t("libraryDepthDesc"))}</span>
              </div>
              <div class="category-toggle" role="group" aria-label="${escapeHtml(t("libraryDepthLabel"))}">
                <button type="button" class="cat-btn ${st.libraryDepth === "reduzido" ? "active" : ""}" data-lib-depth="reduzido" aria-pressed="${st.libraryDepth === "reduzido"}">${escapeHtml(t("libReduced"))}</button>
                <button type="button" class="cat-btn ${st.libraryDepth !== "reduzido" ? "active" : ""}" data-lib-depth="completo" aria-pressed="${st.libraryDepth !== "reduzido"}">${escapeHtml(t("libComplete"))}</button>
              </div>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("shortcutsLabel"))}</strong>
                <span>${escapeHtml(t("shortcutsDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${s.keyboardShortcuts !== false ? "is-on" : ""}"
                data-toggle-setting="keyboardShortcuts"
                role="switch"
                aria-checked="${s.keyboardShortcuts !== false}"
                aria-label="${escapeHtml(t("shortcutsLabel"))}"
              ></button>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("confirmExitLabel"))}</strong>
                <span>${escapeHtml(t("confirmExitDesc"))}</span>
              </div>
              <button
                type="button"
                class="toggle-switch ${s.confirmOnExit !== false ? "is-on" : ""}"
                data-toggle-setting="confirmOnExit"
                role="switch"
                aria-checked="${s.confirmOnExit !== false}"
                aria-label="${escapeHtml(t("confirmExitLabel"))}"
              ></button>
            </div>

            <div class="settings-row">
              <div class="settings-row-info">
                <strong>${escapeHtml(t("replayTutorialLabel"))}</strong>
                <span>${escapeHtml(t("replayTutorialDesc"))}</span>
              </div>
              <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:0.83rem" data-action="open-onboarding">
                🎓 ${escapeHtml(t("replayTutorialBtn"))}
              </button>
            </div>
          </section>

          <!-- 6. Conta & Dados -->
          <section class="settings-card">
            <div class="settings-card-head">
              <div>
                <h2>🔐 ${escapeHtml(t("accountDataHeading"))}</h2>
                <p>${escapeHtml(activeAcc ? t("accountConnectedSub", { email: activeAcc.email }) : t("accountGuestSub"))}</p>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${
                  activeAcc
                    ? `<button type="button" class="btn btn-secondary" data-action="sync-now">${ICONS.refresh} ${escapeHtml(t("profileSyncNow"))}</button>
                       <button type="button" class="btn btn-secondary" data-nav="profile">${ICONS.user} ${escapeHtml(t("manageAccountBtn"))}</button>`
                    : `<button type="button" class="btn btn-primary" data-action="open-auth-register">${ICONS.user} ${escapeHtml(t("createCloudAccountBtn"))}</button>
                       <button type="button" class="btn btn-secondary" data-action="open-auth-login">${escapeHtml(t("profileSignIn"))}</button>`
                }
              </div>
              <button type="button" class="btn btn-danger-outline" data-action="reset-progress">
                ${escapeHtml(t("profileResetProgress"))}
              </button>
            </div>
          </section>
        </div>
      </main>
    `;
  };
})();
