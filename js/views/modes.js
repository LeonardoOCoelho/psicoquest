(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  function bindModes(ctx) {
    const { PQ, Engine, ui, ICONS, escapeHtml, renderStars, renderDiffBadge, locArea } = ctx;
  function renderModesHub() {
    const st = ui.state;
    const approaches = PQ.APPROACHES || [];
    const allCases = PQ.CLINICAL_CASES || [];
    const caseAreas = Array.from(new Set(allCases.map((c) => c.approachName)));
    const visibleCases =
      ui.caseAreaFilter === "all" ? allCases : allCases.filter((c) => c.approachName === ui.caseAreaFilter);
    const lgBest = (st.lightning && st.lightning.bestByArea && st.lightning.bestByArea[ui.lightningAreaId]) || 0;
    const fcStats = Engine.getFlashcardStats(st, ui.flashcardAreaId);

    return `
      <main class="container animate-in">
        <h1 class="section-heading" style="margin-top:0">Simulados, Relâmpago, Flashcards &amp; Casos Clínicos</h1>
        <p class="section-sub">Quatro formatos complementares às Trilhas para testar velocidade, memorização ativa e raciocínio clínico.</p>

        <!-- 1. Custom Exam Banner -->
        <section class="srs-banner" style="border-left-color:#4338CA;margin-bottom:22px">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
            <div style="max-width:620px">
              <span class="badge badge-teoria" style="margin-bottom:8px">📝 Estilo Enade, Faculdade &amp; Concursos</span>
              <h2>Modo Simulado / Prova Personalizada</h2>
              <p>
                Escolha exatamente quais das <strong>${approaches.length} áreas</strong> quer misturar,
                defina <strong>15, 30 ou 50 questões</strong>, adicione cronômetro opcional, escolha receber feedback <strong>só ao acabar</strong> ou imediato e veja o relatório por área.
              </p>
            </div>
            <button class="btn btn-primary" style="background:#4338CA" data-nav="exam-setup">
              ${ICONS.fileText} Configurar Simulado →
            </button>
          </div>
        </section>

        <!-- 2. Modo Relâmpago (60s) & Flashcards SRS side by side -->
        <div class="two-col-grid" style="margin-bottom:28px">
          <section class="lightning-setup-card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:8px">⚡ Contra o Relógio • 60 segundos</span>
              <h2 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">Modo Relâmpago (1 Minuto)</h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.89rem">
                Responda o máximo de perguntas objetivas e V/F que conseguir em <strong>60 segundos</strong>! Escolha testar todas as áreas ou treinar agilidade em uma abordagem específica.
              </p>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px">
              <select id="lightning-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem">
                <option value="all" ${ui.lightningAreaId === "all" ? "selected" : ""}>Todas as ${approaches.length} Áreas (Mix Geral)</option>
                ${approaches
                  .map((a) => `<option value="${a.id}" ${ui.lightningAreaId === a.id ? "selected" : ""}>Focar em: ${escapeHtml(locArea(a).name)}</option>`)
                  .join("")}
              </select>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span style="font-size:0.82rem;font-weight:700;color:var(--text-muted)">
                  🏆 Recorde neste filtro: <strong>${lgBest}</strong> | Geral: <strong>${(st.lightning && st.lightning.bestScore) || 0}</strong>
                </span>
                <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${ui.lightningAreaId}">
                  ${ICONS.zap} Iniciar 60s!
                </button>
              </div>
            </div>
          </section>

          <section class="flashcard-setup-card" style="margin-bottom:0;display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:8px">🗂️ Memorização Ativa • Repetição Espaçada</span>
              <h2 style="font-family:var(--font-serif);margin:0 0 6px;font-size:1.35rem">Flashcards de Termos Técnicos</h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.89rem">
                Vire os cartões de termos e conceitos da Biblioteca e avalie sua lembrança (<em>Esqueci / Difícil / Dominei</em>) no sistema SRS.
              </p>
            </div>

            <div style="display:flex;flex-direction:column;gap:10px">
              <select id="flashcard-area-select" class="note-select" style="padding:9px 12px;font-size:0.88rem">
                <option value="all" ${ui.flashcardAreaId === "all" ? "selected" : ""}>Todas as ${approaches.length} Áreas (${fcStats.total} cartões)</option>
                ${approaches
                  .map((a) => `<option value="${a.id}" ${ui.flashcardAreaId === a.id ? "selected" : ""}>Focar em: ${escapeHtml(locArea(a).name)}</option>`)
                  .join("")}
              </select>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
                <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted)">
                  🔁 Pendentes: <strong>${fcStats.dueCount}</strong> • ✨ Novos: <strong>${fcStats.newCount}</strong> • ✅ Dominados: <strong>${fcStats.masteredCount}</strong>
                </span>
                <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${ui.flashcardAreaId}">
                  ${ICONS.play} Estudar Flashcards
                </button>
              </div>
            </div>
          </section>
        </div>

        <!-- 3. Clinical Cases Section -->
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:14px">
          <div>
            <h2 class="section-heading" style="margin:0 0 4px">🩺 Simulador de Casos Clínicos (${allCases.length} casos)</h2>
            <p class="section-sub" style="margin:0">Conduza sessões de 5 turnos escolhendo intervenções coerentes com cada abordagem e área aplicada.</p>
          </div>
        </div>

        <div class="chip-group" style="margin-bottom:16px">
          <button class="filter-chip ${ui.caseAreaFilter === "all" ? "active" : ""}" data-case-filter="all">Todos (${allCases.length})</button>
          ${caseAreas
            .map(
              (name) => `
            <button class="filter-chip ${ui.caseAreaFilter === name ? "active" : ""}" data-case-filter="${escapeHtml(name)}">
              ${escapeHtml(name)}
            </button>
          `
            )
            .join("")}
        </div>

        <section class="cases-grid">
          ${visibleCases
            .map((c) => {
              const app = Engine.getApproachById(c.approachId);
              const color = app ? app.color : "#3B63D4";
              const prog = st.cases[c.id];
              return `
                <article class="case-card" style="--accent:${color}">
                  <div class="case-head">
                    <div class="case-emoji">${c.patientEmoji}</div>
                    <div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                        <span class="badge" style="background:${color}1f;color:${color}">${escapeHtml(c.approachName)}</span>
                        ${renderDiffBadge(c.difficulty)}
                      </div>
                      <h3 style="margin:0;font-size:1.02rem">${escapeHtml(c.title)}</h3>
                      <span style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(c.patientName)} • 5 turnos</span>
                    </div>
                  </div>
                  <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);flex-grow:1">${escapeHtml(c.summary)}</p>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px">
                    <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted)">
                      ${prog ? `✓ Melhor: ${prog.bestPoints}/${prog.maxPoints} pts` : "Ainda não atendido"}
                    </span>
                    <button class="btn btn-primary" style="background:${color};padding:8px 14px;font-size:0.84rem" data-start-case="${c.id}">
                      ${ICONS.play} ${prog ? "Refazer Sessão" : "Iniciar Sessão"}
                    </button>
                  </div>
                </article>
              `;
            })
            .join("")}
        </section>

        <!-- 4. Exclusive Comparative Minigame -->
        <h2 class="section-heading">💬 Desafio Comparativo Exclusivo</h2>
        <p class="section-sub">Como V/F e Ligar a Coluna agora vivem dentro de todas as trilhas, aqui fica o desafio especial de reconhecimento de falas clínicas.</p>

        <section class="modes-grid" style="grid-template-columns:minmax(280px, 520px)">
          <div class="mode-card" style="--accent:#6D4CBB">
            <div class="mode-icon">💬</div>
            <h3>Qual abordagem disse isso?</h3>
            <p>42 falas típicas de sessão e conceitos marcantes (incluindo TREC, Esquemas, ACT, DBT, Lacan, Winnicott, Satir e Narrativa). Identifique qual escola falou!</p>
            <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600">
              ${st.minigames.whoSaidItPlays > 0 ? `Melhor marca: ${st.minigames.whoSaidItBest}/10` : "Rodadas de 10 falas"}
            </div>
            <button class="btn btn-primary" style="background:#6D4CBB;margin-top:6px" data-action="start-whosaid">
              ${ICONS.play} Jogar agora
            </button>
          </div>
        </section>
      </main>
    `;
  }

  /* ========================================================================
     Render: Modo Relâmpago (60 segundos) Play & Results Screen
     ======================================================================== */
  function renderLightningPlay() {
    const lg = ui.activeLightning;
    if (!lg) return renderModesHub();

    if (lg.done) {
      const acc = lg.answered ? Math.round((lg.score / lg.answered) * 100) : 0;
      const res = lg.resultSummary || { earnedXp: 0, isNewRecord: false };
      return `
        <main class="container animate-in">
          <div class="results-card" style="max-width:680px;margin:0 auto">
            <span class="badge" style="background:rgba(234,88,12,0.16);color:#EA580C;margin-bottom:10px">⚡ Modo Relâmpago — Tempo Esgotado!</span>
            <h1 style="font-family:var(--font-serif);margin:0 0 6px">${lg.score} acerto${lg.score === 1 ? "" : "s"} em 60 segundos!</h1>
            <p style="color:var(--text-secondary);margin:0 0 18px">
              Área: <strong>${escapeHtml(lg.areaName)}</strong> ${res.isNewRecord ? " • 🏆 <strong>Novo Recorde!</strong>" : ""}
            </p>
            <div class="profile-metrics" style="margin-bottom:22px">
              <div class="metric-box"><strong>${lg.score}</strong><span>Acertos</span></div>
              <div class="metric-box"><strong>${lg.answered}</strong><span>Respondidas</span></div>
              <div class="metric-box"><strong>${acc}%</strong><span>Precisão</span></div>
              <div class="metric-box"><strong>×${lg.bestCombo}</strong><span>Maior Combo</span></div>
              <div class="metric-box"><strong style="color:var(--primary)">+${res.earnedXp}</strong><span>XP Ganho</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary" style="background:#EA580C" data-start-lightning="${lg.areaId}">
                ${ICONS.refresh} Tentar bater o recorde!
              </button>
              <button class="btn btn-secondary" data-nav="modes">
                ${ICONS.arrowLeft} Voltar aos Modos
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
          <button class="btn btn-secondary" data-action="exit-lightning">${ICONS.arrowLeft} Encerrar</button>
          <span class="badge" style="background:${lg.color}1f;color:${lg.color}">⚡ ${escapeHtml(lg.areaName)}</span>
        </div>

        <div class="lightning-hud">
          <div id="lightning-timer-display" class="lightning-timer ${lg.remainingSeconds <= 10 ? "urgent" : ""}">
            ⏱️ ${lg.remainingSeconds}s
          </div>
          <div class="lightning-stats">
            <span style="color:var(--success)">✓ ${lg.score} acertos</span>
            <span style="color:var(--text-muted)">| ${lg.answered} resp.</span>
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
              ${escapeHtml(q.approachName || lg.areaName)} • ${q.type === "tf" ? "Verdadeiro ou Falso" : "Objetiva"}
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

  /* ========================================================================
     Render: Flashcards SRS Play & Summary Screen
     ======================================================================== */
  function renderFlashcardsPlay() {
    const fc = ui.activeFlashcards;
    if (!fc) return renderModesHub();

    if (fc.done) {
      const totalReviewed = fc.stats.again + fc.stats.hard + fc.stats.easy;
      return `
        <main class="container animate-in">
          <div class="results-card" style="max-width:660px;margin:0 auto">
            <span class="badge" style="background:rgba(124,58,237,0.15);color:#7C3AED;margin-bottom:10px">🗂️ Sessão de Flashcards Concluída!</span>
            <h1 style="font-family:var(--font-serif);margin:0 0 8px">Ótima revisão ativa!</h1>
            <p style="color:var(--text-secondary);margin:0 0 18px">Filtro: <strong>${escapeHtml(fc.areaName)}</strong></p>
            <div class="profile-metrics" style="margin-bottom:22px">
              <div class="metric-box"><strong>${totalReviewed}</strong><span>Revisões</span></div>
              <div class="metric-box"><strong style="color:var(--success)">${fc.stats.easy}</strong><span>Dominei</span></div>
              <div class="metric-box"><strong style="color:var(--warning)">${fc.stats.hard}</strong><span>Difícil</span></div>
              <div class="metric-box"><strong style="color:var(--primary)">+${fc.stats.xp}</strong><span>XP Ganho</span></div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <button class="btn btn-primary" style="background:#7C3AED" data-start-flashcards="${fc.areaId}">
                ${ICONS.refresh} Nova rodada de 15 cartões
              </button>
              <button class="btn btn-secondary" data-nav="modes">
                ${ICONS.arrowLeft} Voltar aos Modos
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
          <button class="btn btn-secondary" data-nav="modes">${ICONS.arrowLeft} Sair dos Flashcards</button>
          <span class="badge badge-neutral">Cartão ${fc.index + 1} de ${fc.cards.length}</span>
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
              ${fc.flipped ? "📖 Definição & Conceito" : "❓ Termo Técnico — Tente lembrar!"}
            </div>
            <h2 class="flashcard-term">${escapeHtml(card.term)}</h2>
            ${
              fc.flipped
                ? `<div class="flashcard-def animate-in">${escapeHtml(card.def)}</div>`
                : `<p style="color:var(--text-muted);font-size:0.9rem;margin:18px 0 0">Clique no cartão (ou pressione <strong>Espaço</strong>) para revelar a resposta</p>`
            }
          </div>

          <div style="font-size:0.78rem;color:var(--text-muted)">
            ${fc.flipped ? "Avalie abaixo o quanto você lembrou deste conceito:" : "💡 Pense na explicação antes de virar o cartão"}
          </div>
        </div>

        ${
          fc.flipped
            ? `
          <div class="flashcard-actions animate-in">
            <button class="fc-rate-btn again" data-fc-rate="again">
              😓 Esqueci
              <span>Rever nesta sessão</span>
            </button>
            <button class="fc-rate-btn hard" data-fc-rate="hard">
              🤔 Difícil
              <span>Revisar amanhã (+1d)</span>
            </button>
            <button class="fc-rate-btn easy" data-fc-rate="easy">
              ✅ Dominei
              <span>Espaçar revisão (+5d)</span>
            </button>
          </div>
          ${
            card.areaId && card.areaId !== "geral"
              ? `
            <div style="text-align:center;margin-top:16px">
              <button class="btn btn-ghost" data-fc-open-lib="${card.areaId}" data-fc-lib-topic="${card.levelId || ""}" data-fc-lib-mode="${card.readMode || "all"}">
                ${ICONS.bookOpen} Ler aprofundamento deste tema na Biblioteca →
              </button>
            </div>
          `
              : ""
          }
        `
            : `
          <div style="text-align:center;margin-top:16px">
            <button class="btn btn-primary" style="background:${card.color}" data-fc-flip="1">
              Virar Cartão (Espaço)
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
            <p class="results-subtitle">${escapeHtml(c.title)} • ${escapeHtml(c.approachName)}</p>

            <div class="results-metrics">
              <div class="metric-tile">
                <span class="metric-value" style="color:${accent}">${ac.totalPoints}/${ac.maxPoints}</span>
                <span class="metric-label">Precisão Clínica (${pct}%)</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--success)">+${ac.earnedXp} XP</span>
                <span class="metric-label">Experiência ganha</span>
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
              <button class="btn btn-primary" style="background:${accent}" data-start-case="${c.id}">${ICONS.refresh} Refazer Caso</button>
              <button class="btn btn-secondary" data-nav="modes">Escolher Outro Caso</button>
              <button class="btn btn-ghost" data-nav="home">Início</button>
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
            <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Casos Clínicos</button>
            <div style="text-align:center">
              <strong style="font-size:0.94rem;display:block">${c.patientEmoji} ${escapeHtml(c.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">
                Turno ${ac.turnIndex + 1} de ${c.turns.length} • Aliança: ${ac.totalPoints}/${ac.maxPoints} pts
              </span>
            </div>
            <span class="badge" style="background:${accent}1f;color:${accent}">${escapeHtml(c.approachName)}</span>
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

  /* ========================================================================
     Render: Minigames Play Screen
     ======================================================================== */
  function renderMinigamePlay() {
    const mg = ui.activeMinigame;
    if (!mg) return renderModesHub();

    if (mg.finished) {
      const total = mg.type === "match" ? mg.set.pairs.length : mg.items.length;
      const score = mg.type === "match" ? mg.set.pairs.length : mg.score;
      return `
        <main class="container animate-in">
          <section class="results-card">
            <div style="font-size:2.4rem;margin-bottom:8px">⚡</div>
            <h1>Mini-Desafio Concluído!</h1>
            <p class="results-subtitle">${escapeHtml(mg.type === "match" ? mg.set.title : mg.title)}</p>

            <div class="results-metrics">
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--primary)">${score}/${total}</span>
                <span class="metric-label">${mg.type === "match" ? "Pares conectados" : "Acertos"}</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value" style="color:var(--success)">+${mg.earnedXp} XP</span>
                <span class="metric-label">Experiência ganha</span>
              </div>
              <div class="metric-tile">
                <span class="metric-value">${mg.type === "match" ? mg.mistakes : `${Math.round((score / total) * 100)}%`}</span>
                <span class="metric-label">${mg.type === "match" ? "Tentativas erradas" : "Aproveitamento"}</span>
              </div>
            </div>

            <div class="results-actions">
              ${
                mg.type === "whoSaidIt"
                  ? `<button class="btn btn-primary" data-action="start-whosaid">${ICONS.refresh} Nova Rodada</button>`
                  : mg.type === "trueOrMyth"
                  ? `<button class="btn btn-primary" data-action="start-truemyth">${ICONS.refresh} Nova Rodada</button>`
                  : `<button class="btn btn-primary" data-start-match="${mg.set.id}">${ICONS.refresh} Jogar de Novo</button>`
              }
              <button class="btn btn-secondary" data-nav="modes">Voltar para Prática Extra</button>
              <button class="btn btn-ghost" data-nav="home">Início</button>
            </div>
          </section>
        </main>
      `;
    }

    // 1) Connect Pairs
    if (mg.type === "match") {
      const doneCount = mg.matchedPairIndices.length;
      const total = mg.set.pairs.length;
      return `
        <main class="container animate-in">
          <div class="quiz-wrap" style="--accent:#1F8A70">
            <div class="quiz-topbar">
              <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Sair</button>
              <div style="text-align:center">
                <strong style="display:block">${escapeHtml(mg.set.title)}</strong>
                <span style="font-size:0.78rem;color:var(--text-muted)">${doneCount}/${total} pares conectados • ${mg.mistakes} erro(s)</span>
              </div>
              ${renderDiffBadge(mg.set.difficulty)}
            </div>

            <section class="quiz-card">
              <p style="margin:0 0 8px;color:var(--text-secondary);font-size:0.9rem">
                Clique em um conceito à esquerda e depois na definição ou exemplo correspondente à direita.
              </p>

              <div class="match-board">
                <div class="match-col">
                  <div class="match-col-title">Conceito / Termo</div>
                  ${mg.leftItems
                    .map((it) => {
                      const matched = mg.matchedPairIndices.includes(it.pairIdx);
                      const selected = mg.selectedLeft === it.pairIdx;
                      const wrong = mg.wrongFlash && mg.wrongFlash.left === it.pairIdx;
                      return `
                        <button
                          class="match-item ${matched ? "is-matched" : ""} ${selected ? "is-selected" : ""} ${wrong ? "is-shake" : ""}"
                          data-match-side="left"
                          data-match-idx="${it.pairIdx}"
                          ${matched ? "disabled" : ""}
                        >
                          ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>

                <div class="match-col">
                  <div class="match-col-title">Definição / Exemplo</div>
                  ${mg.rightItems
                    .map((it) => {
                      const matched = mg.matchedPairIndices.includes(it.pairIdx);
                      const wrong = mg.wrongFlash && mg.wrongFlash.right === it.pairIdx;
                      return `
                        <button
                          class="match-item ${matched ? "is-matched" : ""} ${wrong ? "is-shake" : ""}"
                          data-match-side="right"
                          data-match-idx="${it.pairIdx}"
                          ${matched ? "disabled" : ""}
                        >
                          ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                        </button>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            </section>
          </div>
        </main>
      `;
    }

    // 2) Who Said It & 3) True or Myth
    const item = mg.items[mg.index];
    const total = mg.items.length;
    const answered = mg.selected !== null;
    const progressPct = Math.round(((mg.index + (answered ? 1 : 0)) / total) * 100);
    const isCorrect =
      answered && (mg.type === "whoSaidIt" ? mg.selected === item.correctIndex : mg.selected === item.isTrue);
    const accent = mg.type === "whoSaidIt" ? "#6D4CBB" : "#B91C1C";
    const letters = ["A", "B", "C", "D"];

    return `
      <main class="container animate-in">
        <div class="quiz-wrap" style="--accent:${accent}">
          <div class="quiz-topbar">
            <button class="btn btn-ghost" data-nav="modes">${ICONS.arrowLeft} Sair</button>
            <div style="text-align:center">
              <strong style="display:block">${escapeHtml(mg.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">Item ${mg.index + 1} de ${total} • ${mg.score} acerto(s)</span>
            </div>
            <span class="badge badge-neutral">${progressPct}%</span>
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
          </div>

          <section class="quiz-card">
            <div class="quiz-meta-tags">
              ${item.tag ? `<span class="badge badge-neutral">${escapeHtml(item.tag)}</span>` : `<span class="badge badge-adaptive">Qual abordagem?</span>`}
              ${renderDiffBadge(item.difficulty)}
            </div>

            ${
              mg.type === "whoSaidIt"
                ? `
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
              `
                : `
                <h2 class="quiz-question-text">“${escapeHtml(item.statement)}”</h2>
                <div class="tf-buttons">
                  <button
                    class="tf-btn ${answered ? (item.isTrue ? "is-correct" : mg.selected === true ? "is-wrong" : "") : ""}"
                    data-mg-tf="true"
                    ${answered ? "disabled" : ""}
                  >
                    ✓ Verdadeiro
                  </button>
                  <button
                    class="tf-btn ${answered ? (!item.isTrue ? "is-correct" : mg.selected === false ? "is-wrong" : "") : ""}"
                    data-mg-tf="false"
                    ${answered ? "disabled" : ""}
                  >
                    ✗ Mito
                  </button>
                </div>
              `
            }

            ${
              answered
                ? `
                <div class="explanation-box ${isCorrect ? "correct" : "wrong"}">
                  <div class="explanation-head">
                    ${isCorrect ? ICONS.check : ICONS.x}
                    ${isCorrect ? "Acertou!" : mg.type === "trueOrMyth" ? (item.isTrue ? "Na verdade, isso é VERDADEIRO!" : "Cuidado: isso é um MITO!") : "Não foi dessa vez:"}
                  </div>
                  <p class="explanation-text">${escapeHtml(item.explanation)}</p>
                </div>

                <div class="quiz-footer">
                  <span></span>
                  <button class="btn btn-primary" style="background:${accent}" data-action="next-mg">
                    ${mg.index + 1 < total ? "Próximo" : "Ver resultado"} ${ICONS.arrowRight}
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