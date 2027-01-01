(function () {
  window.PsicoQuest = window.PsicoQuest || {};
  window.PsicoQuest.Views = window.PsicoQuest.Views || {};

  window.PsicoQuest.Views.renderNotebook = function (ctx) {
    const { PQ, Engine, ui, ICONS, escapeHtml, renderDiffBadge, t, locArea, locLevel } = ctx;
    const st = ui.state;
    const srs = Engine.getSrsSummary(st);
    const dueFlashcards = Engine.getDueFlashcardsCount(st);
    const favCount = (st.favorites || []).length;
    const notesCount = (st.notes || []).length;
    const approaches = PQ.APPROACHES || [];

    let bodyHtml = "";

    if (ui.notebookTab === "srs") {
      const allSrsItems = Engine.getSrsItems(st, "all");
      const srsAreaFilter = ui.srsAreaFilter || "all";
      const srsItems = Engine.getSrsItems(st, srsAreaFilter);
      const areasWithSrs = approaches.filter((a) => allSrsItems.some((it) => it.approach.id === a.id));

      bodyHtml = `
        <section class="srs-banner" style="margin-bottom:20px">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px">
            <div style="max-width:600px">
              <span class="badge badge-medio" style="margin-bottom:8px">${escapeHtml(t("nbSrsBadge", { limit: srs.limit }))}</span>
              <h2>${escapeHtml(t("nbErrorsHeading", { total: srs.total, limit: srs.limit }))}</h2>
              <p>${escapeHtml(t("nbErrorsDesc", { limit: srs.limit }))}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${
                srs.dueCount > 0
                  ? `<button class="btn btn-primary" style="background:var(--warning)" data-action="start-srs-due">
                      ${ICONS.play} ${escapeHtml(t("nbReviewDueBtn", { n: srs.dueCount }))}
                    </button>`
                  : ""
              }
              ${
                srs.total > 0
                  ? `<button class="btn btn-secondary" data-action="start-srs-all">
                      ${escapeHtml(t("nbPracticeAllErrorsBtn", { n: srs.total }))}
                    </button>`
                  : `<span class="badge badge-facil" style="padding:10px 14px">${escapeHtml(t("nbNoErrorsPending"))}</span>`
              }
            </div>
          </div>

          ${
            dueFlashcards > 0
              ? `<div class="exam-proof-banner" style="margin:12px 0 0">
                  <span>${escapeHtml(t("nbFlashcardsBanner", { n: dueFlashcards }))}</span>
                  <button type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:0.8rem" data-start-flashcards="all">${escapeHtml(t("nbStudyFlashcardsNow"))}</button>
                </div>`
              : ""
          }

          <div class="srs-stats-row">
            <div class="srs-stat-box">
              <strong style="color:var(--warning)">${srs.total}/${srs.limit}</strong>
              <span>${escapeHtml(t("nbSrsStatActive"))}</span>
            </div>
            <div class="srs-stat-box">
              <strong style="color:var(--warning)">${srs.dueCount}</strong>
              <span>${escapeHtml(t("nbSrsStatDue"))}</span>
            </div>
            <div class="srs-stat-box">
              <strong style="color:var(--success)">${srs.masteredCount}</strong>
              <span>${escapeHtml(t("nbSrsStatMastered"))}</span>
            </div>
          </div>
        </section>

        ${
          allSrsItems.length > 0
            ? `<div class="chip-group" style="margin-bottom:16px" role="group">
                <button class="filter-chip ${srsAreaFilter === "all" ? "active" : ""}" data-srs-filter="all" aria-pressed="${srsAreaFilter === "all"}">${escapeHtml(t("nbAll"))} (${allSrsItems.length})</button>
                ${areasWithSrs
                  .map((a) => {
                    const cnt = allSrsItems.filter((it) => it.approach.id === a.id).length;
                    return `
                      <button class="filter-chip ${srsAreaFilter === a.id ? "active" : ""}" data-srs-filter="${a.id}" aria-pressed="${srsAreaFilter === a.id}">
                        <span class="dot" style="background:${a.color}"></span> ${escapeHtml(locArea(a).name)} (${cnt})
                      </button>
                    `;
                  })
                  .join("")}
              </div>`
            : ""
        }

        ${
          srsItems.length === 0
            ? `<div class="note-editor-card" style="text-align:center;padding:34px 20px">
                <div style="font-size:2rem">🎯</div>
                <h3 style="margin:0">${escapeHtml(allSrsItems.length === 0 ? t("nbErrorsEmptyAll") : t("nbErrorsEmptyArea"))}</h3>
                <p style="margin:0;color:var(--text-secondary)">${escapeHtml(t("nbErrorsEmptyDesc", { limit: srs.limit }))}</p>
              </div>`
            : `<div class="review-list">
                ${srsItems
                  .map((item) => {
                    const isFav = Engine.isFavorite(st, item.questionId);
                    const statusBadge =
                      item.status === "scheduled"
                        ? `<span class="badge badge-neutral">📅 Agendada (${item.rec.nextReviewDate})</span>`
                        : `<span class="badge badge-medio">🔁 Pendente hoje</span>`;
                    return `
                      <div class="review-item" style="border-left:4px solid ${item.approach.color}">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                            <span class="badge" style="background:${item.approach.color}1f;color:${item.approach.color}">${escapeHtml(locArea(item.approach).name)}</span>
                            ${renderDiffBadge(item.question.difficulty)}
                            <span class="badge badge-neutral">${escapeHtml(locLevel(item.level))}</span>
                            ${statusBadge}
                            <span style="font-size:0.75rem;color:var(--text-muted)">Errou ${item.rec.wrongCount || 1}×</span>
                          </div>
                          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                            <button class="btn btn-ghost" style="padding:5px 9px;font-size:0.78rem" data-create-note-from-q="${item.questionId}">
                              ${ICONS.edit} ${escapeHtml(t("nbCreateNoteBtn"))}
                            </button>
                            <button class="fav-star-btn ${isFav ? "is-fav" : ""}" data-toggle-fav="${item.questionId}" aria-pressed="${isFav}">
                              ${isFav ? ICONS.starFilled : ICONS.star} ${isFav ? "Favoritada" : "Favoritar"}
                            </button>
                            <button class="btn btn-ghost" style="padding:5px 9px;font-size:0.78rem;color:var(--danger)" data-remove-srs="${item.questionId}" title="Remover do caderno de erros">
                              ${ICONS.trash} Remover
                            </button>
                          </div>
                        </div>
                        <p class="review-q">${escapeHtml(item.question.question)}</p>
                        <details class="srs-answer-details">
                          <summary>${escapeHtml(t("nbViewAnswerSummary"))}</summary>
                          <p class="review-ans"><strong style="color:var(--success)">✓ Resposta correta:</strong> ${escapeHtml(item.question.options[item.question.correctIndex])}</p>
                          <p class="review-exp">${escapeHtml(item.question.explanation)}</p>
                        </details>
                      </div>
                    `;
                  })
                  .join("")}
              </div>`
        }
      `;
    } else if (ui.notebookTab === "favorites") {
      const favItems = Engine.getFavoriteQuestions(st, ui.favAreaFilter);
      bodyHtml = `
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px">
          <div class="chip-group" role="group">
            <button class="filter-chip ${ui.favAreaFilter === "all" ? "active" : ""}" data-fav-filter="all" aria-pressed="${ui.favAreaFilter === "all"}">${escapeHtml(t("nbAll"))} (${favCount})</button>
            ${approaches
              .filter((a) => Engine.getFavoriteQuestions(st, a.id).length > 0)
              .map(
                (a) => `
              <button class="filter-chip ${ui.favAreaFilter === a.id ? "active" : ""}" data-fav-filter="${a.id}" aria-pressed="${ui.favAreaFilter === a.id}">
                <span class="dot" style="background:${a.color}"></span> ${escapeHtml(locArea(a).name)}
              </button>
            `
              )
              .join("")}
          </div>
          ${
            favItems.length > 0
              ? `<button class="btn btn-primary" style="background:#ca8a04" data-action="start-fav-run">
                  ${ICONS.play} Treinar ${Math.min(15, favItems.length)} Favorita(s)
                </button>`
              : ""
          }
        </div>

        ${
          favItems.length === 0
            ? `<div class="note-editor-card" style="text-align:center;padding:34px 20px">
                <div style="font-size:2rem">⭐</div>
                <h3 style="margin:0">${escapeHtml(t("nbFavsEmptyTitle"))}</h3>
                <p style="margin:0;color:var(--text-secondary)">${escapeHtml(t("nbFavsEmptyDesc"))}</p>
              </div>`
            : `<div class="review-list">
                ${favItems
                  .map(
                    (f) => `
                  <div class="review-item" style="border-left:4px solid ${f.approach.color}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap">
                      <div style="display:flex;gap:6px;flex-wrap:wrap">
                        <span class="badge" style="background:${f.approach.color}1f;color:${f.approach.color}">${escapeHtml(locArea(f.approach).name)}</span>
                        ${renderDiffBadge(f.question.difficulty)}
                        <span class="badge badge-neutral">${escapeHtml(locLevel(f.level))}</span>
                      </div>
                      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                        <button class="btn btn-ghost" style="padding:5px 9px;font-size:0.78rem" data-create-note-from-q="${f.question.id}">
                          ${ICONS.edit} ${escapeHtml(t("nbCreateNoteBtn"))}
                        </button>
                        <button class="fav-star-btn is-fav" data-toggle-fav="${f.question.id}">${ICONS.starFilled} Remover</button>
                      </div>
                    </div>
                    <p class="review-q">${escapeHtml(f.question.question)}</p>
                    <p class="review-ans"><strong style="color:var(--success)">✓ Resposta correta:</strong> ${escapeHtml(f.question.options[f.question.correctIndex])}</p>
                    <p class="review-exp">${escapeHtml(f.question.explanation)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>`
        }
      `;
    } else {
      // Personal Notes tab (default)
      const editingNote = ui.editingNoteId ? (st.notes || []).find((n) => n.id === ui.editingNoteId) : null;
      const noteQ = (ui.noteSearchQuery || "").trim().toLowerCase();
      const visibleNotes = (st.notes || []).filter((n) => {
        const matchesArea = ui.noteAreaFilter === "all" || n.areaId === ui.noteAreaFilter;
        if (!matchesArea) return false;
        if (!noteQ) return true;
        return `${n.title || ""} ${n.body || ""}`.toLowerCase().includes(noteQ);
      });

      bodyHtml = `
        <section class="note-editor-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:1.05rem">${escapeHtml(editingNote ? t("nbEditNote") : t("nbNewNote"))}</h3>
            ${editingNote ? `<button class="btn btn-ghost" data-action="cancel-note-edit">${escapeHtml(t("nbCancelEdit"))}</button>` : ""}
          </div>
          <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:10px">
            <input id="note-title-input" class="note-input" type="text" maxlength="90" placeholder="${escapeHtml(t("nbTitlePlaceholder"))}" value="${escapeHtml(editingNote ? editingNote.title : (ui.noteDraft ? ui.noteDraft.title : ""))}" />
            <select id="note-area-select" class="note-select" aria-label="Área da anotação">
              <option value="geral" ${(!editingNote && (!ui.noteDraft || ui.noteDraft.areaId === "geral")) || (editingNote && editingNote.areaId === "geral") ? "selected" : ""}>${escapeHtml(t("nbGeneral"))}</option>
              ${approaches
                .map((a) => {
                  const selArea = editingNote ? editingNote.areaId : ui.noteDraft ? ui.noteDraft.areaId : "geral";
                  return `<option value="${a.id}" ${selArea === a.id ? "selected" : ""}>${escapeHtml(locArea(a).name)}</option>`;
                })
                .join("")}
            </select>
          </div>
          <textarea id="note-body-input" class="note-textarea" placeholder="${escapeHtml(t("nbBodyPlaceholder"))}">${escapeHtml(editingNote ? editingNote.body : (ui.noteDraft ? ui.noteDraft.body : ""))}</textarea>
          <div style="display:flex;justify-content:flex-end">
            <button class="btn btn-primary" data-action="save-note">
              ${escapeHtml(editingNote ? t("nbUpdateNote") : t("nbSaveNote"))}
            </button>
          </div>
        </section>

        <div class="notes-toolbar">
          <div class="note-search-wrap">
            ${ICONS.search}
            <input
              id="note-search-input"
              class="note-search-input"
              type="search"
              placeholder="${escapeHtml(t("nbSearchNotes"))}"
              aria-label="${escapeHtml(t("nbSearchNotes"))}"
              value="${escapeHtml(ui.noteSearchQuery || "")}"
            />
          </div>
          ${
            visibleNotes.length > 0
              ? `<button type="button" class="btn btn-secondary" style="padding:8px 13px;font-size:0.82rem;white-space:nowrap" data-action="print-study-report">
                  🖨️ ${escapeHtml(t("printNotesBtn"))}
                </button>`
              : ""
          }
          <div class="chip-group" role="group">
            <button class="filter-chip ${ui.noteAreaFilter === "all" ? "active" : ""}" data-note-filter="all" aria-pressed="${ui.noteAreaFilter === "all"}">${escapeHtml(t("nbAll"))} (${notesCount})</button>
            <button class="filter-chip ${ui.noteAreaFilter === "geral" ? "active" : ""}" data-note-filter="geral" aria-pressed="${ui.noteAreaFilter === "geral"}">${escapeHtml(t("nbGeneral"))}</button>
            ${approaches
              .filter((a) => (st.notes || []).some((n) => n.areaId === a.id))
              .map(
                (a) => `
              <button class="filter-chip ${ui.noteAreaFilter === a.id ? "active" : ""}" data-note-filter="${a.id}" aria-pressed="${ui.noteAreaFilter === a.id}">
                <span class="dot" style="background:${a.color}"></span> ${escapeHtml(locArea(a).name)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        ${
          visibleNotes.length === 0
            ? `<p style="color:var(--text-muted);text-align:center;padding:24px 0">${escapeHtml(noteQ ? t("nbNotesEmptySearch", { q: ui.noteSearchQuery }) : t("nbNotesEmptyFilter"))}</p>`
            : `<div class="notes-grid">
                ${visibleNotes
                  .map((n) => {
                    const app = Engine.getApproachById(n.areaId);
                    const color = app ? app.color : "#3B63D4";
                    const areaLabel = app ? locArea(app).name : t("nbGeneral");
                    const dateStr = new Date(n.updatedAt).toLocaleDateString("pt-BR");
                    return `
                      <article class="note-card" style="--accent:${color}">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                          <span class="badge" style="background:${color}1f;color:${color}">${escapeHtml(areaLabel)}</span>
                          <span style="font-size:0.74rem;color:var(--text-muted)">${dateStr}</span>
                        </div>
                        <h4>${escapeHtml(n.title)}</h4>
                        <p>${escapeHtml(n.body)}</p>
                        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;border-top:1px solid var(--border)">
                          <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.8rem" data-edit-note="${n.id}">${ICONS.edit} Editar</button>
                          <button class="btn btn-ghost" style="padding:5px 10px;font-size:0.8rem;color:var(--danger)" data-delete-note="${n.id}">${ICONS.trash} Excluir</button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>`
        }
      `;
    }

    return `
      <main class="container animate-in">
        <h1 class="section-heading" style="margin-top:0">${escapeHtml(t("notebookTitle"))}</h1>
        <p class="section-sub">${escapeHtml(t("notebookSub"))}</p>

        <section class="notebook-tabs" role="tablist" aria-label="${escapeHtml(t("notebookTitle"))}">
          <button class="notebook-tab-card ${ui.notebookTab === "notes" ? "active" : ""}" style="--accent:#3B63D4" data-notebook-tab="notes" role="tab" aria-selected="${ui.notebookTab === "notes"}">
            <div class="notebook-tab-icon">${ICONS.edit}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">${escapeHtml(t("nbTabNotes"))}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(t("nbTabNotesSub", { n: notesCount }))}</span>
            </div>
          </button>

          <button class="notebook-tab-card ${ui.notebookTab === "favorites" ? "active" : ""}" style="--accent:#ca8a04" data-notebook-tab="favorites" role="tab" aria-selected="${ui.notebookTab === "favorites"}">
            <div class="notebook-tab-icon">${ICONS.starFilled}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">${escapeHtml(t("nbTabFavs"))}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(t("nbTabFavsSub", { n: favCount }))}</span>
            </div>
          </button>

          <button class="notebook-tab-card ${ui.notebookTab === "srs" ? "active" : ""}" style="--accent:#d97706" data-notebook-tab="srs" role="tab" aria-selected="${ui.notebookTab === "srs"}">
            <div class="notebook-tab-icon">${ICONS.refresh}</div>
            <div>
              <strong style="display:block;font-size:0.95rem">${escapeHtml(t("nbTabErrors"))}</strong>
              <span style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(t("nbTabErrorsSub", { total: srs.total, limit: srs.limit, due: srs.dueCount }))}</span>
            </div>
          </button>
        </section>

        ${bodyHtml}
      </main>
    `;
  };
})();
