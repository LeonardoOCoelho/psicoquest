(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  window.PsicoQuest.Views.renderQuiz = function (ctx) {
    const { Engine, ui, ICONS, escapeHtml, formatSeconds, renderDiffBadge, t, locArea, locLevel } = ctx;
    const qz = ui.quiz;
    const q = qz.questions[qz.currentIndex];
    const total = qz.questions.length;
    const isProof = Boolean(qz.proofMode);
    const proofSelected =
      isProof && qz.selectedByIndex ? qz.selectedByIndex[qz.currentIndex] : null;
    const proofAnsweredCount =
      isProof && qz.selectedByIndex ? qz.selectedByIndex.filter((v) => v !== null).length : 0;
    const progressPct = isProof
      ? Math.round((proofAnsweredCount / total) * 100)
      : Math.round(((qz.currentIndex + (qz.selectedOption !== null ? 1 : 0)) / total) * 100);
    const accent = q.approachColor || qz.accentColor;
    const letters = ["A", "B", "C", "D"];
    const answered = !isProof && qz.selectedOption !== null;
    const isCorrect =
      answered &&
      (q.type === "tf"
        ? Boolean(qz.selectedOption) === Boolean(q.isTrue)
        : q.type === "match"
        ? qz.selectedOption.mistakes <= 1
        : qz.selectedOption === q.correctIndex);
    const currentCorrectCount = qz.answers.filter((a) => a.isCorrect).length;
    const isFav = (!q.type || q.type === "mcq") && Engine.isFavorite(ui.state, q.id);
    const ms = qz.matchState || { selectedLeft: null, matched: [], wrongFlash: null, mistakes: 0 };

    const typeLabel =
      q.type === "tf" ? "Verdadeiro ou Falso" : q.type === "match" ? "Ligar a Coluna" : "Objetiva";

    let interactionHtml = "";
    if (q.type === "tf") {
      interactionHtml = `
        <h2 class="quiz-question-text">“${escapeHtml(q.question)}”</h2>
        <div class="tf-buttons">
          <button
            class="tf-btn ${answered ? (q.isTrue ? "is-correct" : qz.selectedOption === true ? "is-wrong" : "") : ""}"
            data-select-tf="true"
            ${answered ? "disabled" : ""}
          >
            ✓ Verdadeiro
          </button>
          <button
            class="tf-btn ${answered ? (!q.isTrue ? "is-correct" : qz.selectedOption === false ? "is-wrong" : "") : ""}"
            data-select-tf="false"
            ${answered ? "disabled" : ""}
          >
            ✗ Falso
          </button>
        </div>
      `;
    } else if (q.type === "match") {
      interactionHtml = `
        <h2 class="quiz-question-text" style="margin-bottom:8px">${escapeHtml(q.question)}</h2>
        <p style="margin:0 0 12px;font-size:0.84rem;color:var(--text-secondary)">
          Conecte os ${q.pairs.length} pares (clique à esquerda e depois no correspondente à direita) • ${ms.matched.length}/${q.pairs.length} ligados • ${ms.mistakes} erro(s)
        </p>
        <div class="match-board">
          <div class="match-col">
            <div class="match-col-title">Coluna A</div>
            ${q.leftItems
              .map((it) => {
                const matched = ms.matched.includes(it.pairIdx);
                const selected = ms.selectedLeft === it.pairIdx;
                const wrong = ms.wrongFlash && ms.wrongFlash.left === it.pairIdx;
                return `
                  <button
                    class="match-item ${matched ? "is-matched" : ""} ${selected ? "is-selected" : ""} ${wrong ? "is-shake" : ""}"
                    data-quiz-match-side="left"
                    data-quiz-match-idx="${it.pairIdx}"
                    ${matched || answered ? "disabled" : ""}
                  >
                    ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="match-col">
            <div class="match-col-title">Coluna B</div>
            ${q.rightItems
              .map((it) => {
                const matched = ms.matched.includes(it.pairIdx);
                const wrong = ms.wrongFlash && ms.wrongFlash.right === it.pairIdx;
                return `
                  <button
                    class="match-item ${matched ? "is-matched" : ""} ${wrong ? "is-shake" : ""}"
                    data-quiz-match-side="right"
                    data-quiz-match-idx="${it.pairIdx}"
                    ${matched || answered ? "disabled" : ""}
                  >
                    ${matched ? "✓ " : ""}${escapeHtml(it.text)}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    } else {
      interactionHtml = `
        <h2 class="quiz-question-text">${escapeHtml(q.question)}</h2>
        <div class="options-list" role="radiogroup" aria-label="Alternativas">
          ${q.options
            .map((opt, idx) => {
              let cls = "option-btn";
              if (isProof) {
                if (idx === proofSelected) cls += " is-selected";
              } else if (answered) {
                if (idx === q.correctIndex) cls += " is-correct";
                else if (idx === qz.selectedOption) cls += " is-wrong";
                else cls += " is-dimmed";
              }
              return `
                <button class="${cls}" data-select-option="${idx}" ${answered ? "disabled" : ""} aria-pressed="${isProof ? idx === proofSelected : answered && idx === qz.selectedOption}">
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }

    const proofNavStripHtml = isProof
      ? `
        <div class="exam-nav-strip" aria-label="Navegação das questões do simulado">
          ${qz.questions
            .map((_, idx) => {
              const isCur = idx === qz.currentIndex;
              const isAns = qz.selectedByIndex && qz.selectedByIndex[idx] !== null;
              return `<button class="exam-nav-pill ${isAns ? "is-answered" : ""} ${isCur ? "is-current" : ""}" data-quiz-jump="${idx}" title="Ir para questão ${idx + 1}" ${isCur ? 'aria-current="step"' : ""}>${idx + 1}</button>`;
            })
            .join("")}
        </div>
      `
      : "";

    return `
      <main class="container animate-in">
        <div class="quiz-wrap" style="--accent:${accent}">
          <div class="quiz-topbar">
            <button class="btn btn-ghost" data-action="exit-quiz">
              ${ICONS.arrowLeft} ${escapeHtml(t("quizExit"))}
            </button>
            <div style="text-align:center">
              <strong style="font-size:0.94rem;display:block">${escapeHtml(qz.title)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted)">
                Pergunta ${qz.currentIndex + 1} de ${total}${isProof ? ` • ${proofAnsweredCount}/${total} respondida${proofAnsweredCount === 1 ? "" : "s"}` : ` • ${currentCorrectCount} acerto${currentCorrectCount === 1 ? "" : "s"}`}
                ${qz.adaptiveLabel ? ` • ${escapeHtml(qz.adaptiveLabel)}` : ""}
              </span>
            </div>
            ${
              qz.remainingSeconds !== null && qz.remainingSeconds !== undefined
                ? `<span id="exam-timer-pill" class="timer-pill ${qz.remainingSeconds <= 60 ? "urgent" : ""}">${ICONS.clock} <span id="exam-timer-val">${formatSeconds(qz.remainingSeconds)}</span></span>`
                : `<span class="badge badge-neutral">${progressPct}%</span>`
            }
          </div>

          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progressPct}%"></div>
          </div>

          ${
            isProof
              ? `
                <div class="exam-proof-banner">
                  <span>🔒 ${escapeHtml(t("quizProofBanner"))}</span>
                  ${
                    proofAnsweredCount === total
                      ? `<button class="btn btn-primary" style="background:#4338CA;padding:6px 12px;font-size:0.8rem" data-action="finish-proof-exam">${escapeHtml(t("quizFinishProof"))} →</button>`
                      : ""
                  }
                </div>
              `
              : ""
          }

          <section class="quiz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap">
              <div class="quiz-meta-tags" style="margin-bottom:0">
                <span class="badge" style="background:${accent}1f;color:${accent}">
                  ${escapeHtml(q.approachId ? locArea(Engine.getApproachById(q.approachId)).name : q.approachName)}
                </span>
                ${
                  (qz.mode === "exam" || qz.mode === "area-general") && q.levelTitle
                    ? `<span class="badge badge-neutral">${escapeHtml(q.levelId ? locLevel({ id: q.levelId, title: q.levelTitle }) : q.levelTitle)}</span>`
                    : ""
                }
                <span class="badge badge-adaptive">${typeLabel}</span>
                ${renderDiffBadge(q.difficulty)}
              </div>
              ${
                !q.type || q.type === "mcq"
                  ? `<button class="fav-star-btn ${isFav ? "is-fav" : ""}" data-toggle-fav="${q.id}" title="Salvar no Caderno de Estudos" aria-pressed="${isFav}">
                      ${isFav ? ICONS.starFilled : ICONS.star} ${isFav ? "Favoritada" : "Favoritar"}
                    </button>`
                  : ""
              }
            </div>

            ${interactionHtml}

            ${
              isProof
                ? `
                <div class="quiz-footer" style="flex-wrap:wrap">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    ${
                      qz.currentIndex > 0
                        ? `<button class="btn btn-secondary" data-action="prev-question">${ICONS.arrowLeft} Anterior</button>`
                        : ""
                    }
                    <span class="kbd-hint">1–4 marca/troca • Enter avança</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    ${
                      qz.currentIndex + 1 < total
                        ? `<button class="btn btn-primary" style="background:${accent}" data-action="next-question">
                            Próxima pergunta ${ICONS.arrowRight}
                          </button>`
                        : `<button class="btn btn-primary" style="background:#4338CA" data-action="finish-proof-exam">
                            Finalizar e ver feedback ${ICONS.arrowRight}
                          </button>`
                    }
                  </div>
                </div>
                ${proofNavStripHtml}
              `
                : answered
                ? `
                <div class="explanation-box ${isCorrect ? "correct" : "wrong"}">
                  <div class="explanation-head">
                    ${isCorrect ? ICONS.check : ICONS.x}
                    ${
                      isCorrect
                        ? "Resposta correta!"
                        : q.type === "tf"
                        ? q.isTrue
                          ? "A afirmação é VERDADEIRA:"
                          : "A afirmação é FALSA:"
                        : q.type === "match"
                        ? "Concluído com erros extras — revise os pares:"
                        : "Não foi dessa vez — salva no Caderno de Estudos:"
                    }
                  </div>
                  <p class="explanation-text">${escapeHtml(q.explanation)}</p>
                </div>

                <div class="quiz-footer">
                  <span class="kbd-hint">Pressione Enter para continuar</span>
                  <button class="btn btn-primary" style="background:${accent}" data-action="next-question">
                    ${qz.currentIndex + 1 < total ? "Próxima pergunta" : "Ver resultado final"}
                    ${ICONS.arrowRight}
                  </button>
                </div>
              `
                : `
                <div class="quiz-footer">
                  <span class="kbd-hint">${q.type === "tf" ? "Clique em Verdadeiro ou Falso" : q.type === "match" ? "Ligue os 3 pares para avançar" : "Atalho: teclas 1 a 4 selecionam uma alternativa"}</span>
                  <span></span>
                </div>
              `
            }
          </section>
        </div>
      </main>
    `;
  };

  window.PsicoQuest.Views.renderResults = function (ctx) {
    const { Engine, ui, ICONS, escapeHtml, renderStars, renderDiffBadge, t } = ctx;
    const res = ui.lastResult;
    if (!res) return window.PsicoQuest.Views.renderHome(ctx);

    const pct = Math.round((res.correctCount / res.totalCount) * 100);
    const pLvl = Engine.getPlayerLevel(ui.state.xp);
    let headline = "Bom treino! Continue praticando";
    if (pct >= 90) headline = "Excelente domínio!";
    else if (pct >= 70) headline = "Ótimo desempenho!";
    else if (pct >= 50) headline = "No caminho certo!";

    const levelStats =
      res.mode === "area-general" && res.approachId
        ? Engine.getAreaGeneralStats(res.approachId, ui.state)
        : res.levelId
        ? Engine.getLevelStats(res.levelId, ui.state)
        : null;
    const remainingNew = levelStats ? Math.max(0, levelStats.totalPool - levelStats.seenCount) : 0;
    const reviewItems = res.answers
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => (!ui.reviewOnlyMissed ? true : !item.isCorrect));

    return `
      <main class="container animate-in">
        <section class="results-card">
          <div class="results-stars">${renderStars(res.stars)}</div>
          <h1>${headline}</h1>
          <p class="results-subtitle">
            ${escapeHtml(res.title)} • <strong>${escapeHtml(t("levelLabel", { lvl: pLvl.level }))}</strong> (${pLvl.rank.badge} ${escapeHtml(t("rank_" + pLvl.rank.title))})
          </p>

          <div class="results-metrics">
            <div class="metric-tile">
              <span class="metric-value" style="color:${res.accentColor}">${res.correctCount}/${res.totalCount}</span>
              <span class="metric-label">Acertos (${pct}%)</span>
            </div>
            <div class="metric-tile">
              <span class="metric-value" style="color:var(--success)">+${res.earnedXp} XP</span>
              <span class="metric-label">Experiência ganha</span>
            </div>
            <div class="metric-tile">
              <span class="metric-value">
                ${levelStats ? `${levelStats.seenCount}/${levelStats.totalPool}` : `🔥 ${ui.state.streak}d`}
              </span>
              <span class="metric-label">
                ${levelStats ? "Perguntas descobertas" : "Sequência diária"}
              </span>
            </div>
          </div>

          ${
            res.mode === "level" && res.levelId && res.approachId && pct < 70
              ? `
                <div class="study-loop-cta is-warn">
                  <span>📖 ${escapeHtml(t("resultsLowScoreTip"))}</span>
                  <button
                    type="button"
                    class="btn btn-primary"
                    style="background:${res.accentColor}"
                    data-open-lib-topic="${res.levelId}"
                    data-open-lib-area="${res.approachId}"
                    data-open-lib-mode="${res.levelLibMode || "theories"}"
                  >
                    ${ICONS.bookOpen} ${escapeHtml(t("resultsReviewTheoryCta"))}
                  </button>
                </div>
              `
              : ""
          }

          <div class="results-actions">
            ${
              res.mode === "daily"
                ? `<button class="btn btn-primary" data-action="start-daily">${ICONS.refresh} ${escapeHtml(t("dailyBtnReplay"))}</button>`
                : res.mode === "srs" || res.mode === "favorites"
                ? `<button class="btn btn-primary" style="background:var(--warning)" data-nav="notebook">${escapeHtml(t("openNotebookBtn"))}</button>`
                : res.mode === "exam"
                ? `<button class="btn btn-primary" style="background:#4338CA" data-nav="exam-setup">${ICONS.refresh} ${escapeHtml(t("examTitle"))}</button>`
                : res.mode === "area-general"
                ? `<button class="btn btn-primary" style="background:${res.accentColor}" data-start-area-general="${res.approachId}">
                    ${ICONS.refresh} ${escapeHtml(t("trailsGeneralRepeatBtn"))}
                  </button>`
                : `<button class="btn btn-primary" style="background:${res.accentColor}" data-start-level="${res.levelId}">
                    ${ICONS.refresh} ${escapeHtml(t("trailsRepeatLevel"))} ${remainingNew > 0 ? `(${remainingNew}!)` : ""}
                  </button>`
            }
            ${
              res.mode === "level" && res.levelId && res.approachId
                ? `<button class="btn btn-secondary" data-open-lib-topic="${res.levelId}" data-open-lib-area="${res.approachId}" data-open-lib-mode="${res.levelLibMode || "theories"}">${ICONS.book} ${escapeHtml(t("resultsReviewTheoryCta"))}</button>`
                : res.approachId
                ? `<button class="btn btn-secondary" data-open-library="${res.approachId}">${ICONS.book} ${escapeHtml(t("navLibrary"))}</button>`
                : ""
            }
            <button class="btn btn-secondary" data-action="print-study-report">
              🖨️ ${escapeHtml(res.mode === "exam" ? t("printExamBtn") : t("printPdfBtn"))}
            </button>
            <button class="btn btn-secondary" data-nav="trails">${escapeHtml(t("resultsGoTrails"))}</button>
            <button class="btn btn-ghost" data-nav="home">${escapeHtml(t("navHome"))}</button>
          </div>

          ${
            res.areaBreakdown && res.areaBreakdown.length > 1
              ? (() => {
                  const ranked = res.areaBreakdown
                    .map((b) => Object.assign({}, b, { pct: b.total ? Math.round((b.correct / b.total) * 100) : 0 }))
                    .sort((a, b) => b.pct - a.pct || b.correct - a.correct);
                  const strongest = ranked[0];
                  const weakest = ranked[ranked.length - 1];
                  return `
            <div style="text-align:left;margin-bottom:22px">
              <div class="results-insight-banner">
                <div class="results-insight-head">
                  <strong>💡 ${escapeHtml(t("resultsInsightTitle"))}</strong>
                </div>
                <div class="results-insight-cols">
                  <div class="insight-pill is-strong">
                    <span>🏆 ${escapeHtml(t("resultsStrongestLabel"))}</span>
                    <strong>${escapeHtml(strongest.name)} — ${strongest.pct}% (${strongest.correct}/${strongest.total})</strong>
                  </div>
                  <div class="insight-pill is-weak">
                    <span>🎯 ${escapeHtml(t("resultsWeakestLabel"))}</span>
                    <strong>${escapeHtml(weakest.name)} — ${weakest.pct}% (${weakest.correct}/${weakest.total})</strong>
                  </div>
                </div>
                ${
                  weakest.id && weakest.id !== "geral"
                    ? `
                      <div class="results-insight-actions">
                        <button type="button" class="btn btn-secondary" style="padding:7px 13px;font-size:0.82rem" data-open-library="${weakest.id}">
                          ${ICONS.bookOpen} ${escapeHtml(t("resultsReviewLibBtn"))}
                        </button>
                        <button type="button" class="btn btn-primary" style="padding:7px 13px;font-size:0.82rem;background:${weakest.color}" data-practice-approach="${weakest.id}">
                          ${ICONS.play} ${escapeHtml(t("resultsPracticeAreaBtn"))}
                        </button>
                      </div>
                    `
                    : ""
                }
              </div>

              <h3 style="margin:0 0 10px;font-size:1rem">📊 Desempenho por Área</h3>
              <div class="exam-breakdown-grid">
                ${res.areaBreakdown
                  .map((b) => {
                    const bpct = Math.round((b.correct / b.total) * 100);
                    return `
                      <div class="breakdown-tile" style="--accent:${b.color}">
                        <div class="breakdown-tile-head">
                          <span>${escapeHtml(b.name)}</span>
                          <span style="white-space:nowrap">${b.correct}/${b.total} (${bpct}%)</span>
                        </div>
                        <div class="mini-progress">
                          <div class="mini-progress-fill" style="width:${bpct}%;--accent:${b.color}"></div>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `;
                })()
              : ""
          }

          <div class="review-section">
            ${
              res.proofMode
                ? `<div class="exam-proof-banner" style="text-align:left;margin-bottom:14px">
                    <span>📋 <strong>Feedback liberado ao final do simulado:</strong> confira abaixo suas respostas, o gabarito e as explicações completas.</span>
                  </div>`
                : ""
            }
            <div class="review-header">
              <h3>${escapeHtml(res.proofMode ? t("resultsProofHeading", { n: res.answers.length }) : t("resultsReviewHeading", { n: res.answers.length }))}</h3>
              <div class="category-toggle" role="group">
                <button class="cat-btn ${!ui.reviewOnlyMissed ? "active" : ""}" data-review-filter="all" aria-pressed="${!ui.reviewOnlyMissed}">${escapeHtml(t("resultsAll"))}</button>
                <button class="cat-btn ${ui.reviewOnlyMissed ? "active" : ""}" data-review-filter="missed" aria-pressed="${ui.reviewOnlyMissed}">
                  ${escapeHtml(t("resultsMissedOnly", { n: res.totalCount - res.correctCount }))}
                </button>
              </div>
            </div>

            ${
              reviewItems.length === 0
                ? `<p style="color:var(--success);font-weight:700;text-align:center;padding:18px 0">Você acertou todas as perguntas desta rodada! 🎉</p>`
                : `
                <div class="review-list">
                  ${reviewItems
                    .map(
                      ({ item, idx }) => `
                    <div class="review-item ${item.isCorrect ? "ok" : "err"}">
                      <div style="margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <span class="badge badge-neutral">${escapeHtml(item.question.approachName)}</span>
                          ${item.question.levelTitle ? `<span class="badge badge-neutral">${escapeHtml(item.question.levelTitle)}</span>` : ""}
                          ${renderDiffBadge(item.question.difficulty)}
                        </div>
                        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                          <button class="btn btn-ghost" style="padding:5px 9px;font-size:0.78rem" data-create-note-from-review="${idx}">
                            ${ICONS.edit} ${escapeHtml(t("nbCreateNoteBtn"))}
                          </button>
                          <button class="fav-star-btn ${Engine.isFavorite(ui.state, item.question.id) ? "is-fav" : ""}" data-toggle-fav="${item.question.id}" aria-pressed="${Engine.isFavorite(ui.state, item.question.id)}">
                            ${Engine.isFavorite(ui.state, item.question.id) ? ICONS.starFilled : ICONS.star} ${Engine.isFavorite(ui.state, item.question.id) ? "Favoritada" : "Favoritar"}
                          </button>
                        </div>
                      </div>
                      <p class="review-q">${escapeHtml(item.question.question)}</p>
                      <p class="review-ans">
                        ${
                          item.question.type === "tf"
                            ? `<strong style="color:${item.isCorrect ? "var(--success)" : "var(--danger)"}">${item.isCorrect ? "✓" : "✗"} Gabarito V/F:</strong> ${item.question.isTrue ? "Verdadeiro" : "Falso"}`
                            : item.question.type === "match"
                            ? `<strong style="color:${item.isCorrect ? "var(--success)" : "var(--danger)"}">🔗 Pares corretos:</strong> ${item.question.pairs.map((p) => `${escapeHtml(p.left)} → ${escapeHtml(p.right)}`).join(" | ")}`
                            : item.isCorrect
                            ? `<strong style="color:var(--success)">✓ Sua resposta:</strong> ${escapeHtml(item.question.options[item.selectedOption])}`
                            : item.selectedOption === null || item.selectedOption === undefined
                            ? `<strong style="color:var(--danger)">✗ Não respondida</strong><br/>
                               <strong style="color:var(--success)">✓ Correta:</strong> ${escapeHtml(item.question.options[item.question.correctIndex])}`
                            : `<strong style="color:var(--danger)">✗ Sua resposta:</strong> ${escapeHtml(item.question.options[item.selectedOption])}<br/>
                               <strong style="color:var(--success)">✓ Correta:</strong> ${escapeHtml(item.question.options[item.question.correctIndex])}`
                        }
                      </p>
                      <p class="review-exp">${escapeHtml(item.question.explanation)}</p>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
            }
          </div>
        </section>
      </main>
    `;
  };
})();
