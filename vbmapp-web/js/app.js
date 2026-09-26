/**
 * VB-MAPP 3 Níveis — Lógica Principal (app.js)
 * Trabalho de Conclusão de Curso (TCC)
 * Suporta 170 marcos em 16 domínios (Níveis 1, 2 e 3)
 * Copyright (c) 2026 Hellian Peixinho. Todos os direitos reservados.
 * Protegido pelas Leis nº 9.609/98 (Software) e nº 9.610/98 (Direitos Autorais).
 * Proibida reprodução total ou parcial sem autorização prévia por escrito.
 */

(() => {
  "use strict";

  // ═══════════════════════════════════════════════════════════
  //  CONSTANTES
  // ═══════════════════════════════════════════════════════════
  const STORAGE_KEY = "vbmapp_draft_state";
  const DEFAULT_COLORS = ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"];

  // ═══════════════════════════════════════════════════════════
  //  ESTADO CENTRAL
  // ═══════════════════════════════════════════════════════════
  function createDefaultState() {
    return {
      patient: { code: "", birthDate: "" },
      activeAssessment: 0,
      assessments: DEFAULT_COLORS.map((color, i) => ({
        date: "",
        evaluator: "",
        color: color,
        scores: {},  // { milestone_id: 0 | 0.5 | 1 }
        notes: {}    // { milestone_id: "text" }
      })),
      uiMode: "quick",        // "quick" | "guided"
      activeTab: 0,            // 0=Avaliação, 1=Longitudinal, 2=Exportar
      matrixMode: "recent",    // "recent" | "protocol"
      activeLevelFilter: 0     // 0=Todos, 1=Nível 1, 2=Nível 2, 3=Nível 3
    };
  }

  let state = createDefaultState();

  // ═══════════════════════════════════════════════════════════
  //  PERSISTÊNCIA (localStorage)
  // ═══════════════════════════════════════════════════════════
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      showSaveIndicator();
    } catch (e) {
      console.warn("Erro ao salvar no localStorage:", e);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        // Merge com defaults para garantir estrutura
        state = { ...createDefaultState(), ...saved };
        // Garante que assessments tem 4 entradas
        while (state.assessments.length < 4) {
          state.assessments.push({
            date: "", evaluator: "",
            color: DEFAULT_COLORS[state.assessments.length],
            scores: {}, notes: {}
          });
        }
      }
    } catch (e) {
      console.warn("Erro ao carregar do localStorage:", e);
      state = createDefaultState();
    }
  }

  let saveTimeout = null;
  function debounceSave() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(saveState, 300);
  }

  function showSaveIndicator() {
    const el = document.getElementById("saveIndicator");
    if (!el) return;
    el.classList.add("saving");
    el.querySelector(".save-text").textContent = "Salvando…";
    setTimeout(() => {
      el.classList.remove("saving");
      el.querySelector(".save-text").textContent = "Salvo";
    }, 600);
  }

  // ═══════════════════════════════════════════════════════════
  //  HELPERS
  // ═══════════════════════════════════════════════════════════
  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return document.querySelectorAll(sel); }

  function activeAssessment() {
    return state.assessments[state.activeAssessment];
  }

  function calcAge(birthDate) {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const now = new Date();
    if (isNaN(birth.getTime())) return null;
    let months = (now.getFullYear() - birth.getFullYear()) * 12 +
                 (now.getMonth() - birth.getMonth());
    if (now.getDate() < birth.getDate()) months--;
    if (months < 0) months = 0;
    const years = Math.floor(months / 12);
    const rem = months % 12;
    if (years > 0) return `${years}a ${rem}m`;
    return `${months}m`;
  }

  function getTotalScore() {
    const scores = activeAssessment().scores;
    let total = 0;
    VBMAPP_ALL_MILESTONES.forEach(m => {
      if (scores[m.id] !== undefined && scores[m.id] !== null) {
        total += scores[m.id];
      }
    });
    return total;
  }

  /** Retorna escore de um nível específico (1, 2 ou 3) */
  function getLevelScore(level) {
    const scores = activeAssessment().scores;
    let total = 0;
    getMilestonesByLevel(level).forEach(m => {
      if (scores[m.id] !== undefined && scores[m.id] !== null) {
        total += scores[m.id];
      }
    });
    return total;
  }

  function getDomainScore(domainKey) {
    const scores = activeAssessment().scores;
    let total = 0;
    getMilestonesByDomain(domainKey).forEach(m => {
      if (scores[m.id] !== undefined && scores[m.id] !== null) {
        total += scores[m.id];
      }
    });
    return total;
  }

  // ═══════════════════════════════════════════════════════════
  //  CRONÔMETRO
  // ═══════════════════════════════════════════════════════════
  const timers = {}; // { milestoneId: { interval, remaining, total, running } }

  function parseToTime(toTime) {
    if (!toTime) return 0;
    const match = toTime.match(/(\d+)\s*min/i);
    return match ? parseInt(match[1], 10) * 60 : 0;
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startTimer(milestoneId) {
    const t = timers[milestoneId];
    if (!t || t.running) return;
    t.running = true;
    t.interval = setInterval(() => {
      t.remaining--;
      updateTimerDisplay(milestoneId);
      if (t.remaining <= 0) {
        stopTimer(milestoneId);
        onTimerEnd(milestoneId);
      }
    }, 1000);
  }

  function pauseTimer(milestoneId) {
    const t = timers[milestoneId];
    if (!t) return;
    t.running = false;
    clearInterval(t.interval);
  }

  function resetTimer(milestoneId) {
    const t = timers[milestoneId];
    if (!t) return;
    pauseTimer(milestoneId);
    t.remaining = t.total;
    updateTimerDisplay(milestoneId);
  }

  function stopTimer(milestoneId) {
    const t = timers[milestoneId];
    if (!t) return;
    t.running = false;
    clearInterval(t.interval);
  }

  function onTimerEnd(milestoneId) {
    // Visual flash + optional beep
    const display = document.querySelector(`[data-timer="${milestoneId}"] .timer-display`);
    if (display) {
      display.classList.add("danger");
      display.textContent = "00:00 ✓";
    }
    // Simple beep
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (e) { /* no audio */ }
  }

  function updateTimerDisplay(milestoneId) {
    const t = timers[milestoneId];
    if (!t) return;
    const el = document.querySelector(`[data-timer="${milestoneId}"] .timer-display`);
    if (!el) return;
    el.textContent = formatTime(t.remaining);
    el.classList.remove("warning", "danger");
    const pct = t.remaining / t.total;
    if (pct <= 0.1) el.classList.add("danger");
    else if (pct <= 0.25) el.classList.add("warning");
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO — Acordeão de Domínios
  // ═══════════════════════════════════════════════════════════
  function renderLevelFilterTabs() {
    const container = $("#level-filter-tabs");
    if (!container) return;
    const levels = [
      { value: 0, label: "Todos", sub: "1–3" },
      { value: 1, label: "Nível 1", sub: "0–18m" },
      { value: 2, label: "Nível 2", sub: "18–30m" },
      { value: 3, label: "Nível 3", sub: "30–48m" }
    ];
    container.innerHTML = levels.map(l => `
      <button class="level-tab ${state.activeLevelFilter === l.value ? 'active' : ''}" data-level="${l.value}">
        <span class="level-tab-label">${l.label}</span>
        <span class="level-tab-sub">${l.sub}</span>
      </button>
    `).join("");
    container.querySelectorAll(".level-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeLevelFilter = parseInt(btn.dataset.level, 10);
        debounceSave();
        renderLevelFilterTabs();
        renderAccordion();
        renderMatrix();
        updateScoreCard();
      });
    });
  }

  function renderAccordion() {
    const container = $("#domains-accordion");
    if (!container) return;
    container.innerHTML = "";

    // Filtrar domínios pelo nível ativo
    const visibleDomains = getDomainsForLevel(state.activeLevelFilter);
    let firstOpen = true;

    visibleDomains.forEach((domain) => {
      // Filtra marcos do domínio pelo nível selecionado
      const milestones = getMilestonesByDomain(domain.key).filter(m =>
        state.activeLevelFilter === 0 || m.level === state.activeLevelFilter
      );
      if (!milestones.length) return;

      const domainScore = getDomainScore(domain.key);
      const domainMax = milestones.length; // cada marco vale no máx 1.0

      const section = document.createElement("div");
      section.className = "domain-section" + (firstOpen ? " open" : "");
      section.dataset.domain = domain.key;
      firstOpen = false;

      const levelBadge = state.activeLevelFilter === 0
        ? `<span class="domain-level-badge">L${domain.levels ? domain.levels.join('/') : '1'}</span>`
        : "";

      section.innerHTML = `
        <div class="domain-header" data-domain="${domain.key}">
          <span class="domain-icon" style="background:${domain.color}15; color:${domain.color}">${domain.icon}</span>
          <span class="domain-name">${domain.name}${levelBadge}</span>
          <span class="domain-score-badge" style="background:${domain.color}18; color:${domain.color}">${domainScore.toFixed(1)} / ${domainMax}.0</span>
          <span class="domain-chevron">▾</span>
        </div>
        <div class="domain-body">
          ${milestones.map(m => renderMilestoneCard(m, domain)).join("")}
        </div>
      `;

      container.appendChild(section);
    });

    // Bind accordion toggle
    $$(".domain-header").forEach(header => {
      header.addEventListener("click", () => {
        const section = header.closest(".domain-section");
        section.classList.toggle("open");
      });
    });

    // Bind score buttons, criteria, timers, notes
    bindMilestoneEvents();
  }

  function renderMilestoneCard(milestone, domain) {
    const currentScore = activeAssessment().scores[milestone.id];
    const currentNote = activeAssessment().notes[milestone.id] || "";
    const isQuick = state.uiMode === "quick";

    // Score buttons (quick mode)
    const quickHTML = `
      <div class="score-buttons ${isQuick ? "" : "hidden"}">
        ${[0, 0.5, 1].map(s => {
          const active = currentScore === s ? " active" : "";
          const label = s === 0 ? "0" : s === 0.5 ? "½" : "1";
          return `<button class="score-btn${active}" data-milestone="${milestone.id}" data-score="${s}">
            ${label}
            <span class="score-label">${s === 0 ? "Não adquirido" : s === 0.5 ? "Emergente" : "Adquirido"}</span>
          </button>`;
        }).join("")}
      </div>`;

    // Criteria (guided mode)
    const guidedHTML = `
      <div class="full-question ${isQuick ? "" : "visible"}" data-q="${milestone.id}">${milestone.fullQuestion}</div>
      <div class="score-criteria ${isQuick ? "" : "visible"}" data-criteria="${milestone.id}">
        ${[
          { val: 1, tag: "tag-1", label: "1.0 — Adquirido", text: milestone.criteria.score_1_0 },
          { val: 0.5, tag: "tag-05", label: "½ — Emergente", text: milestone.criteria.score_0_5 },
          { val: 0, tag: "tag-0", label: "0.0 — Não adquirido", text: milestone.criteria.score_0_0 }
        ].map(opt => {
          const sel = currentScore === opt.val ? " selected" : "";
          const checked = currentScore === opt.val ? " checked" : "";
          return `<label class="criteria-option${sel}" data-milestone="${milestone.id}" data-score="${opt.val}">
            <input type="radio" name="criteria_${milestone.id}" value="${opt.val}"${checked}>
            <div class="criteria-text">
              <span class="criteria-score-tag ${opt.tag}">${opt.label}</span>
              <p class="criteria-desc">${opt.text}</p>
            </div>
          </label>`;
        }).join("")}
      </div>`;

    // Timer (only for TO milestones)
    let timerHTML = "";
    if (milestone.toTime) {
      const totalSec = parseToTime(milestone.toTime);
      // Initialize timer state
      if (!timers[milestone.id]) {
        timers[milestone.id] = { interval: null, remaining: totalSec, total: totalSec, running: false };
      }
      const t = timers[milestone.id];
      timerHTML = `
        <div class="timer-container" data-timer="${milestone.id}">
          <span class="timer-label">⏱ Observação ${milestone.toTime}</span>
          <span class="timer-display">${formatTime(t.remaining)}</span>
          <div class="timer-buttons">
            <button class="timer-btn timer-play" data-action="play" data-timer-id="${milestone.id}" title="Iniciar">▶</button>
            <button class="timer-btn timer-pause" data-action="pause" data-timer-id="${milestone.id}" title="Pausar">⏸</button>
            <button class="timer-btn timer-reset" data-action="reset" data-timer-id="${milestone.id}" title="Reiniciar">↺</button>
          </div>
        </div>`;
    }

    return `
      <div class="milestone-card" data-milestone-card="${milestone.id}">
        <div class="milestone-top">
          <span class="milestone-number" style="background:${domain.color}">${milestone.number}M</span>
          <div class="milestone-info">
            <div class="milestone-title">${milestone.title}</div>
            <span class="test-badge">${milestone.testType}${milestone.toTime ? " • " + milestone.toTime : ""}</span>
          </div>
        </div>
        ${quickHTML}
        ${guidedHTML}
        ${timerHTML}
        <textarea class="milestone-notes" data-notes="${milestone.id}"
          placeholder="Exemplares emitidos & observações clínicas…"
          rows="1">${currentNote}</textarea>
      </div>`;
  }

  // ── Bind eventos dos milestones ────────────────
  function bindMilestoneEvents() {
    // Score buttons (quick mode) — click again to deselect
    $$(".score-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const id = btn.dataset.milestone;
        const score = parseFloat(btn.dataset.score);
        const current = activeAssessment().scores[id];
        const isDeselect = (current !== undefined && current !== null && current === score);
        const newScore = isDeselect ? null : score;

        setScore(id, newScore);
        syncQuickButtons(id, newScore);
        syncCriteriaRadio(id, newScore);
      });
    });

    // Criteria options (guided mode) — click again to deselect
    $$(".criteria-option").forEach(opt => {
      opt.addEventListener("click", (e) => {
        // Prevent default label click activation to avoid double-event bug
        e.preventDefault();
        const id = opt.dataset.milestone;
        const score = parseFloat(opt.dataset.score);
        const current = activeAssessment().scores[id];
        const isDeselect = (current !== undefined && current !== null && current === score);
        const newScore = isDeselect ? null : score;

        setScore(id, newScore);
        syncQuickButtons(id, newScore);
        syncCriteriaRadio(id, newScore);
      });
    });

    // Timer buttons
    $$(".timer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.timerId;
        const action = btn.dataset.action;
        if (action === "play") startTimer(id);
        else if (action === "pause") pauseTimer(id);
        else if (action === "reset") resetTimer(id);
      });
    });

    // Notes textareas
    $$(".milestone-notes").forEach(textarea => {
      textarea.addEventListener("input", () => {
        const id = textarea.dataset.notes;
        activeAssessment().notes[id] = textarea.value;
        debounceSave();
        // Auto-resize
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
      });
    });

    // ► Áudio nos cards de marco
    if (typeof AudioManager !== "undefined") {
      // Botões de Ditado por Marco
      $$(".milestone-dictate-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const milestoneId = btn.dataset.milestoneId;
          const assessmentIdx = state.activeAssessment;
          const card = document.querySelector(`[data-milestone-card="${milestoneId}"]`);
          const textarea = card ? card.querySelector(".milestone-notes") : null;
          if (!textarea) return;

          const isListening = btn.classList.contains("listening");
          if (isListening) {
            AudioManager.stopDictation();
            btn.classList.remove("listening");
            btn.querySelector(".btn-label").textContent = "Ditar";
          } else {
            // Para qualquer outro ditado ativo
            $$(".milestone-dictate-btn.listening").forEach(b => {
              b.classList.remove("listening");
              b.querySelector(".btn-label").textContent = "Ditar";
            });
            $("#btnSessionDictate")?.classList.remove("listening");
            AudioManager.stopDictation();

            AudioManager.startDictation(milestoneId, assessmentIdx, textarea);
            btn.classList.add("listening");
            btn.querySelector(".btn-label").textContent = "Parar Ditado";
          }
        });
      });

      // Botões de Gravação por Marco
      $$(".milestone-record-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const milestoneId = btn.dataset.milestoneId;
          const assessmentIdx = state.activeAssessment;
          const timerEl = document.querySelector(`.milestone-rec-timer[data-timer="${milestoneId}"]`);
          const containerEl = document.querySelector(`[data-audio-container="${milestoneId}"]`);
          const isRecording = btn.classList.contains("recording");

          if (isRecording) {
            // Parar
            AudioManager.stopRecording();
            btn.classList.remove("recording");
            btn.querySelector(".btn-label").textContent = "Gravar";
            if (timerEl) { timerEl.classList.remove("visible"); timerEl.textContent = ""; }
          } else {
            // Para gravações anteriores de outros marcos
            $$(".milestone-record-btn.recording").forEach(b => {
              b.classList.remove("recording");
              b.querySelector(".btn-label").textContent = "Gravar";
            });
            AudioManager.stopRecording();

            btn.classList.add("recording");
            btn.querySelector(".btn-label").textContent = "Parar";
            if (timerEl) timerEl.classList.add("visible");

            try {
              await AudioManager.startRecording(milestoneId, assessmentIdx, timerEl, (html, key) => {
                // Parar visual
                btn.classList.remove("recording");
                btn.querySelector(".btn-label").textContent = "Gravar";
                if (timerEl) { timerEl.classList.remove("visible"); timerEl.textContent = ""; }

                // Inserir player no container
                if (containerEl) {
                  containerEl.innerHTML = html;
                  AudioManager.bindPlayer(containerEl, key, () => {
                    containerEl.innerHTML = "";
                  });
                }
              });
            } catch (err) {
              btn.classList.remove("recording");
              btn.querySelector(".btn-label").textContent = "Gravar";
              if (timerEl) { timerEl.classList.remove("visible"); }
              alert("Erro ao acessar microfone: " + err.message);
            }
          }
        });
      });

      // Carrega players de áudios já gravados para os marcos visíveis
      $$(".milestone-record-btn").forEach(async btn => {
        const milestoneId = btn.dataset.milestoneId;
        const assessmentIdx = state.activeAssessment;
        const containerEl = document.querySelector(`[data-audio-container="${milestoneId}"]`);
        if (!containerEl) return;
        try {
          const result = await AudioManager.renderPlayerForCard(milestoneId, assessmentIdx);
          if (result) {
            containerEl.innerHTML = result.html;
            AudioManager.bindPlayer(containerEl, result.key, () => {
              containerEl.innerHTML = "";
            });
          }
        } catch (e) {
          // Sem áudio salvo — ok
        }
      });
    }

  } // fim bindMilestoneEvents

  function syncCriteriaRadio(milestoneId, score) {
    const criteria = document.querySelector(`[data-criteria="${milestoneId}"]`);
    if (!criteria) return;
    criteria.querySelectorAll(".criteria-option").forEach(opt => {
      const s = parseFloat(opt.dataset.score);
      const match = (score !== null && score !== undefined && s === score);
      opt.classList.toggle("selected", match);
      const radio = opt.querySelector("input[type='radio']");
      if (radio) radio.checked = match;
    });
  }

  function syncQuickButtons(milestoneId, score) {
    const card = document.querySelector(`[data-milestone-card="${milestoneId}"]`);
    if (!card) return;
    card.querySelectorAll(".score-btn").forEach(btn => {
      const s = parseFloat(btn.dataset.score);
      const match = (score !== null && score !== undefined && s === score);
      btn.classList.toggle("active", match);
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  SCORE MANAGEMENT
  // ═══════════════════════════════════════════════════════════
  function setScore(milestoneId, score) {
    if (score === null || score === undefined) {
      delete activeAssessment().scores[milestoneId];
    } else {
      activeAssessment().scores[milestoneId] = score;
    }
    debounceSave();
    updateMatrix();
    updateScoreCard();
    updateDomainBadges();
    ChartModule.update(activeAssessment().scores, activeAssessment().color);
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO — Matriz VB-MAPP
  // ═══════════════════════════════════════════════════════════
  function renderMatrix() {
    const wrapper = $("#vbmapp-grid");
    if (!wrapper) return;
    wrapper.innerHTML = "";

    // Definir quais níveis exibir
    const levelsToShow = state.activeLevelFilter === 0
      ? [3, 2, 1]   // L3 topo, L2 centro, L1 base
      : [state.activeLevelFilter];

    const levelNames  = { 1: "Nível 1 (0–18m)", 2: "Nível 2 (18–30m)", 3: "Nível 3 (30–48m)" };
    const levelColors = { 1: "#6366f1", 2: "#a855f7", 3: "#34d399" };
    const rowRange    = { 1: [5, 1], 2: [10, 6], 3: [15, 11] };

    levelsToShow.forEach(lvl => {
      const levelDomains = VB_MAPP_DOMAINS.filter(d => d.levels && d.levels.includes(lvl));
      const [rowEnd, rowStart] = rowRange[lvl];
      const numCols = levelDomains.length + 1; // +1 para label de linha

      // ── Container do bloco (grid independente por nível) ──
      const block = document.createElement("div");
      block.className = "matrix-level-block";
      block.style.gridTemplateColumns = `36px repeat(${levelDomains.length}, 1fr)`;

      // Cabeçalho do bloco (span completo)
      const blockHeader = document.createElement("div");
      blockHeader.className = "matrix-block-header";
      blockHeader.style.gridColumn = `1 / span ${numCols}`;
      blockHeader.innerHTML = `<span style="color:${levelColors[lvl]}">${levelNames[lvl]}</span>`;
      block.appendChild(blockHeader);

      // Labels de domínio
      const cornerTop = document.createElement("div");
      cornerTop.className = "grid-corner grid-row-label";
      block.appendChild(cornerTop);
      levelDomains.forEach(domain => {
        const label = document.createElement("div");
        label.className = "grid-col-label";
        label.textContent = domain.abbr;
        label.title = domain.name;
        label.style.color = domain.color;
        block.appendChild(label);
      });

      // Linhas de marcos
      for (let row = rowEnd; row >= rowStart; row--) {
        const rowLabel = document.createElement("div");
        rowLabel.className = "grid-row-label";
        rowLabel.textContent = `${row}M`;
        block.appendChild(rowLabel);

        levelDomains.forEach(domain => {
          const milestoneId = `${domain.key}_${row}m`;
          const cell = document.createElement("div");
          cell.className = "grid-cell";
          cell.dataset.id = milestoneId;
          cell.textContent = row;
          cell.title = `${domain.name} — ${row}M`;
          applyScoreToCell(cell, milestoneId);
          cell.addEventListener("click", () => { cycleScore(milestoneId); });
          block.appendChild(cell);
        });
      }

      wrapper.appendChild(block);
    });
  }


  function applyScoreToCell(cell, milestoneId) {
    const score = activeAssessment().scores[milestoneId];
    const color = activeAssessment().color;

    cell.classList.remove("scored-full", "scored-half", "scored-zero");
    cell.style.background = "";
    cell.style.backgroundColor = "";

    if (state.matrixMode === "protocol") {
      // Protocol mode: show diagonal gradient when there's evolution 0.5→1.0 across evaluations
      const protocolStyle = getProtocolCellStyle(milestoneId);
      if (protocolStyle) {
        cell.classList.add(protocolStyle.cssClass);
        cell.style.background = protocolStyle.background;
        return;
      }
    }

    // Recent mode (default): use color from active assessment
    if (score === 1) {
      cell.classList.add("scored-full");
      cell.style.backgroundColor = color;
    } else if (score === 0.5) {
      cell.classList.add("scored-half");
      cell.style.background = `linear-gradient(135deg, ${color} 50%, var(--bg-secondary) 50%)`;
    } else if (score === 0) {
      cell.classList.add("scored-zero");
    }
  }

  /**
   * Protocol mode: examines all evaluations chronologically.
   * If a milestone evolved from 0.5 in one eval to 1.0 in a later eval,
   * show diagonal gradient (old color 50% / new color 50%).
   * Otherwise, show the latest scored evaluation's color.
   */
  function getProtocolCellStyle(milestoneId) {
    let lastScoredIndex = -1;
    let lastScore = null;
    let lastColor = null;
    let prevHalfIndex = -1;
    let prevHalfColor = null;

    for (let i = 0; i < state.assessments.length; i++) {
      const s = state.assessments[i].scores[milestoneId];
      if (s !== undefined && s !== null) {
        if (s === 0.5) {
          prevHalfIndex = i;
          prevHalfColor = state.assessments[i].color;
        }
        if (s === 1 && prevHalfIndex >= 0 && prevHalfIndex < i) {
          // Evolution detected: 0.5 → 1.0
          return {
            cssClass: "scored-full",
            background: `linear-gradient(135deg, ${prevHalfColor} 50%, ${state.assessments[i].color} 50%)`
          };
        }
        lastScoredIndex = i;
        lastScore = s;
        lastColor = state.assessments[i].color;
      }
    }

    if (lastScoredIndex < 0) return null;

    if (lastScore === 1) {
      return { cssClass: "scored-full", background: lastColor };
    } else if (lastScore === 0.5) {
      return {
        cssClass: "scored-half",
        background: `linear-gradient(135deg, ${lastColor} 50%, var(--bg-secondary) 50%)`
      };
    } else if (lastScore === 0) {
      return { cssClass: "scored-zero", background: "" };
    }
    return null;
  }

  function updateMatrix() {
    $$(".grid-cell").forEach(cell => {
      if (cell.dataset.id) {
        applyScoreToCell(cell, cell.dataset.id);
      }
    });
  }

  function cycleScore(milestoneId) {
    const current = activeAssessment().scores[milestoneId];
    let next;
    if (current === undefined || current === null) next = 1;
    else if (current === 1) next = 0.5;
    else if (current === 0.5) next = 0;
    else if (current === 0) next = null; // cycle back to deselected
    else next = 1;
    setScore(milestoneId, next);
    // Sync accordion UI
    syncQuickButtons(milestoneId, next);
    syncCriteriaRadio(milestoneId, next);
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO — Score Card & Domain Badges
  // ═══════════════════════════════════════════════════════════
  function updateScoreCard() {
    const filter = state.activeLevelFilter;
    const levelMax   = { 1: 45, 2: 60, 3: 65 };
    const levelLabel = { 1: "Nível 1", 2: "Nível 2", 3: "Nível 3" };

    const totalEl    = $("#totalScore");
    const maxEl      = $(".score-max");
    const labelEl    = $(".score-card-label");
    const sublabelEl = $(".score-card-sublabel");
    const breakdownEl = $(".score-breakdown");

    if (filter === 0) {
      // Modo TODOS: exibe total 0–170 + breakdown
      if (totalEl)    totalEl.textContent    = getTotalScore().toFixed(1);
      if (maxEl)      maxEl.textContent      = "/ 170.0";
      if (labelEl)    labelEl.textContent    = "Escore Total";
      if (sublabelEl) sublabelEl.textContent = "Avaliação Ativa";
      if (breakdownEl) breakdownEl.style.display = "";

      const l1El = $("#scoreL1"), l2El = $("#scoreL2"), l3El = $("#scoreL3");
      if (l1El) l1El.textContent = getLevelScore(1).toFixed(1);
      if (l2El) l2El.textContent = getLevelScore(2).toFixed(1);
      if (l3El) l3El.textContent = getLevelScore(3).toFixed(1);
    } else {
      // Modo NÍVEL ESPECÍFICO: exibe apenas escore do nível selecionado
      const score = getLevelScore(filter);
      const max   = levelMax[filter];
      if (totalEl)    totalEl.textContent    = score.toFixed(1);
      if (maxEl)      maxEl.textContent      = `/ ${max}.0`;
      if (labelEl)    labelEl.textContent    = `Escore — ${levelLabel[filter]}`;
      if (sublabelEl) sublabelEl.textContent = "Avaliação Ativa";
      if (breakdownEl) breakdownEl.style.display = "none";
    }
  }

  function updateDomainBadges() {
    VB_MAPP_DOMAINS.forEach(domain => {
      const section = document.querySelector(`[data-domain="${domain.key}"]`);
      if (!section) return;
      const badge = section.closest(".domain-section")
        ? section.closest(".domain-section").querySelector(".domain-score-badge")
        : null;
      if (badge) {
        // Calcula o máximo do domínio filtrando pelo nível ativo
        const filtered = getMilestonesByDomain(domain.key).filter(m =>
          state.activeLevelFilter === 0 || m.level === state.activeLevelFilter
        );
        const max = filtered.length;
        badge.textContent = `${getDomainScore(domain.key).toFixed(1)} / ${max}.0`;
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  EVENTOS — Cabeçalho do Paciente
  // ═══════════════════════════════════════════════════════════
  function updatePatientInputs() {
    const codeInput = $("#patientCode");
    const birthInput = $("#birthDate");
    if (codeInput) codeInput.value = state.patient.code || "";
    if (birthInput) birthInput.value = state.patient.birthDate || "";
    updateAgeDisplay();
  }

  function bindPatientEvents() {
    const codeInput = $("#patientCode");
    const birthInput = $("#birthDate");

    updatePatientInputs();

    if (codeInput) {
      codeInput.addEventListener("input", () => {
        state.patient.code = codeInput.value;
        debounceSave();
      });
    }

    if (birthInput) {
      birthInput.addEventListener("change", () => {
        state.patient.birthDate = birthInput.value;
        updateAgeDisplay();
        debounceSave();
      });
    }
  }

  function updateAgeDisplay() {
    const el = $("#ageDisplay");
    if (!el) return;
    const age = calcAge(state.patient.birthDate);
    el.textContent = age ? `Idade: ${age}` : "Idade: —";
  }

  // ═══════════════════════════════════════════════════════════
  //  EVENTOS — Abas de Avaliação (1ª–4ª)
  // ═══════════════════════════════════════════════════════════
  function bindAssessmentTabs() {
    $$(".assessment-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const index = parseInt(tab.dataset.index, 10);
        state.activeAssessment = index;
        debounceSave();
        refreshAssessmentUI();
      });
    });

    // Meta inputs
    const dateInput = $("#assessmentDate");
    const evalInput = $("#evaluatorName");
    const colorInput = $("#assessmentColor");

    if (dateInput) {
      dateInput.addEventListener("change", () => {
        activeAssessment().date = dateInput.value;
        debounceSave();
      });
    }
    if (evalInput) {
      evalInput.addEventListener("input", () => {
        activeAssessment().evaluator = evalInput.value;
        debounceSave();
      });
    }
    if (colorInput) {
      colorInput.addEventListener("input", () => {
        activeAssessment().color = colorInput.value;
        // Update tab dot color
        const dot = $$(`.assessment-tab[data-index="${state.activeAssessment}"] .color-dot`);
        if (dot.length) dot[0].style.background = colorInput.value;
        debounceSave();
        updateMatrix();
        ChartModule.update(activeAssessment().scores, activeAssessment().color);
      });
    }
  }

  function refreshAssessmentUI() {
    // Active tab visual
    $$(".assessment-tab").forEach(tab => {
      tab.classList.toggle("active", parseInt(tab.dataset.index, 10) === state.activeAssessment);
    });

    // Update meta inputs
    const a = activeAssessment();
    const dateInput = $("#assessmentDate");
    const evalInput = $("#evaluatorName");
    const colorInput = $("#assessmentColor");

    if (dateInput) dateInput.value = a.date;
    if (evalInput) evalInput.value = a.evaluator;
    if (colorInput) colorInput.value = a.color;

    // Update dot colors from state
    state.assessments.forEach((assess, i) => {
      const dots = $$(`.assessment-tab[data-index="${i}"] .color-dot`);
      if (dots.length) dots[0].style.background = assess.color;
    });

    // Re-render everything for active assessment
    renderAccordion();
    renderMatrix();
    updateScoreCard();
    ChartModule.update(a.scores, a.color);
  }

  // ═══════════════════════════════════════════════════════════
  //  EVENTOS — Master Tabs
  // ═══════════════════════════════════════════════════════════
  function bindMasterTabs() {
    $$(".master-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const tabIndex = parseInt(tab.dataset.tab, 10);
        state.activeTab = tabIndex;

        $$(".master-tab").forEach(t => t.classList.toggle("active", parseInt(t.dataset.tab, 10) === tabIndex));
        $$(".tab-panel").forEach((p, i) => p.classList.toggle("active", i === tabIndex));

        // Aba 1: Visão Longitudinal
        if (tabIndex === 1 && typeof LongitudinalModule !== "undefined") {
          LongitudinalModule.update(state);
        }
        // Aba 2: Áudio — inicializa se necessário
        if (tabIndex === 2 && typeof AudioManager !== "undefined") {
          AudioManager.renderSessionAudios(state.activeAssessment).then(results => {
            const audioList = document.getElementById("sessionAudioList");
            if (!audioList || !results || !results.length) return;
            // Limpa o estado vazio e adiciona players
            const emptyState = audioList.querySelector(".audio-empty-state");
            if (emptyState && results.length > 0) emptyState.remove();
            if (!audioList.querySelector(".audio-session-list-title") && results.length > 0) {
              const title = document.createElement("p");
              title.className = "audio-session-list-title";
              title.textContent = "📂 Gravações desta sessão";
              audioList.prepend(title);
            }
            results.forEach(({ html, key }) => {
              if (audioList.querySelector(`[data-audio-key="${key}"]`)) return;
              const wrapper = document.createElement("div");
              wrapper.innerHTML = html;
              audioList.appendChild(wrapper.firstElementChild);
              AudioManager.bindPlayer(audioList, key, () => {
                const card = audioList.querySelector(`[data-audio-key="${key}"]`);
                if (card) card.remove();
              });
            });
          }).catch(() => {});
        }

        debounceSave();
      });
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  EVENTOS — Modo Toggle (Quick ↔ Guided)
  // ═══════════════════════════════════════════════════════════
  function bindModeToggle() {
    const quickBtn = $("#modeQuick");
    const guidedBtn = $("#modeGuided");

    if (quickBtn) {
      quickBtn.addEventListener("click", () => switchMode("quick"));
    }
    if (guidedBtn) {
      guidedBtn.addEventListener("click", () => switchMode("guided"));
    }
  }

  function switchMode(mode) {
    state.uiMode = mode;
    debounceSave();

    // Button visual
    $$(".mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    // Show/hide quick buttons vs criteria
    const isQuick = mode === "quick";
    $$(".score-buttons").forEach(el => {
      el.classList.toggle("hidden", !isQuick);
    });
    $$(".score-criteria").forEach(el => {
      el.classList.toggle("visible", !isQuick);
    });
    $$(".full-question").forEach(el => {
      el.classList.toggle("visible", !isQuick);
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  EVENTOS — Chart Toggle
  // ═══════════════════════════════════════════════════════════
  function bindChartToggle() {
    $$(".chart-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        $$(".chart-toggle-btn").forEach(b => b.classList.toggle("active", b.dataset.type === type));
        ChartModule.setType(type, activeAssessment().scores, activeAssessment().color);
      });
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  TEMA (CLARO / ESCURO)
  // ═══════════════════════════════════════════════════════════
  function getStoredTheme() {
    const saved = localStorage.getItem("vbmapp_theme");
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vbmapp_theme", theme);
    const icon = $("#themeIcon");
    if (icon) {
      icon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
    const btn = $("#themeToggleBtn");
    if (btn) {
      btn.title = theme === "dark" ? "Mudar para Modo Claro" : "Mudar para Modo Escuro";
    }
    if (typeof ChartModule !== "undefined") {
      ChartModule.update(activeAssessment().scores, activeAssessment().color);
    }
  }

  function bindThemeToggle() {
    const btn = $("#themeToggleBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || getStoredTheme();
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  //  CSS UTILITY — Hidden class
  // ═══════════════════════════════════════════════════════════
  function injectUtilityCSS() {
    const style = document.createElement("style");
    style.textContent = `.hidden { display: none !important; }`;
    document.head.appendChild(style);
  }

  // ═══════════════════════════════════════════════════════════
  //  TOAST NOTIFICATIONS
  // ═══════════════════════════════════════════════════════════
  function showToast(message, type = "success", duration = 4000) {
    const container = $("#toastContainer");
    if (!container) return;

    const icons = {
      success: "✅",
      error: "❌",
      info: "ℹ️",
      warning: "⚠️"
    };

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || "ℹ️"}</span>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-exit");
      setTimeout(() => toast.remove(), 350);
    }, duration);
  }

  // ═══════════════════════════════════════════════════════════
  //  LGPD MODAL
  // ═══════════════════════════════════════════════════════════
  let pendingExportAction = null;

  function showLgpdModal(actionCallback) {
    console.log("[VB-MAPP] showLgpdModal acionado.");
    pendingExportAction = actionCallback;
    const modal = $("#lgpdModal");
    if (modal) {
      modal.style.display = "flex";
      modal.classList.add("visible");
      // Focus trap
      const confirmBtn = $("#lgpdConfirmBtn");
      if (confirmBtn) confirmBtn.focus();
    } else {
      console.warn("[VB-MAPP] Modal LGPD não encontrado no DOM. Executando ação diretamente.");
      actionCallback();
    }
  }

  function hideLgpdModal() {
    const modal = $("#lgpdModal");
    if (modal) {
      modal.classList.remove("visible");
      modal.style.display = "none";
    }
    pendingExportAction = null;
  }

  function bindLgpdModal() {
    const cancelBtn = $("#lgpdCancelBtn");
    const confirmBtn = $("#lgpdConfirmBtn");
    const modal = $("#lgpdModal");

    if (cancelBtn) {
      cancelBtn.addEventListener("click", hideLgpdModal);
    }
    if (confirmBtn) {
      confirmBtn.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("[VB-MAPP] Confirmação do modal LGPD clicada.");
        const action = pendingExportAction;
        hideLgpdModal();
        if (action) {
          action();
        }
      });
    }
    // Close on overlay click
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) hideLgpdModal();
      });
    }
    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("visible")) {
        hideLgpdModal();
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  MODAL TERMOS DE DIREITOS AUTORAIS E PROTEÇÃO LEGAL
  // ═══════════════════════════════════════════════════════════
  function showLegalModal() {
    const modal = $("#legalModal");
    if (modal) {
      modal.style.display = "flex";
      modal.classList.add("visible");
      const ackBtn = $("#btnAckLegalModal");
      if (ackBtn) ackBtn.focus();
    }
  }

  function hideLegalModal() {
    const modal = $("#legalModal");
    if (modal) {
      modal.classList.remove("visible");
      modal.style.display = "none";
    }
  }

  function bindLegalProtection() {
    const openBtn = $("#btnOpenLegalModal");
    const closeBtn = $("#btnCloseLegalModal");
    const ackBtn = $("#btnAckLegalModal");
    const modal = $("#legalModal");

    if (openBtn) openBtn.addEventListener("click", showLegalModal);
    if (closeBtn) closeBtn.addEventListener("click", hideLegalModal);
    if (ackBtn) ackBtn.addEventListener("click", hideLegalModal);

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) hideLegalModal();
      });
    }

    // Fechar com Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("visible")) {
        hideLegalModal();
      }
    });

    // Interceptação de atalhos de cópia/salvamento do navegador
    document.addEventListener("keydown", (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;

      // Ctrl + S (ou Cmd + S) -> Bloqueia salvar página do navegador e orienta o usuário
      if (cmdOrCtrl && e.key.toLowerCase() === "s") {
        e.preventDefault();
        showToast("⚠️ Aplicação protegida por direitos autorais (Leis nº 9.609/98 e 9.610/98). Utilize a aba 'Exportar' para gerar relatórios oficiais em Excel ou PDF.", "warning", 5000);
      }

      // Ctrl + U -> Bloqueia atalho comum de ver código fonte
      if (cmdOrCtrl && e.key.toLowerCase() === "u") {
        e.preventDefault();
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  EXPORT / IMPORT BINDINGS
  // ═══════════════════════════════════════════════════════════
  function bindExportImportEvents() {
    console.log("[VB-MAPP] Vinculando eventos de exportação e importação...");

    // ── Password toggle ──
    $$(".password-toggle-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const input = $("#" + targetId);
        if (input) {
          const isPassword = input.type === "password";
          input.type = isPassword ? "text" : "password";
          btn.textContent = isPassword ? "🙈" : "👁️";
        }
      });
    });

    // ── Export Excel ──
    const btnExcel = $("#btnExportExcel");
    if (btnExcel) {
      btnExcel.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("[VB-MAPP] Clique em 'Exportar Planilha Excel'");
        showLgpdModal(async () => {
          try {
            showToast("Gerando planilha Excel…", "info", 2000);
            const options = {
              includeVisualGrid: $("#chkVisualGrid")?.checked ?? true,
              includeConsolidated: $("#chkConsolidated")?.checked ?? true,
              includeEval: [
                $("#chkEval1")?.checked ?? true,
                $("#chkEval2")?.checked ?? true,
                $("#chkEval3")?.checked ?? true,
                $("#chkEval4")?.checked ?? true
              ],
              password: $("#excelPassword")?.value || ""
            };
            if (typeof ExcelJS === "undefined") {
              throw new Error("Biblioteca ExcelJS não carregou. Verifique sua conexão à internet.");
            }
            const filename = await ExcelModule.exportToExcel(state, options);
            showToast(`Planilha exportada com sucesso: ${filename}`, "success");
          } catch (err) {
            console.error("Erro na exportação Excel:", err);
            showToast("Erro ao exportar: " + (err.message || "Falha desconhecida"), "error", 6000);
          }
        });
      });
    }

    // ── Import Excel ──
    const btnImport = $("#btnImportExcel");
    const fileInput = $("#importFileInput");
    if (btnImport && fileInput) {
      btnImport.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("[VB-MAPP] Clique em 'Importar Planilha VB-MAPP'");
        fileInput.click();
      });

      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
          showToast("Importando dados…", "info", 2000);
          const result = await ExcelModule.importFromExcel(file);

          // 1. Sobrescrever dados do paciente
          state.patient.code = result.patient.code || "";
          state.patient.birthDate = result.patient.birthDate || "";

          // 2. Sobrescrever integralmente as 4 avaliações (limpa dados anteriores)
          for (let i = 0; i < 4; i++) {
            const imported = result.assessments[i];
            state.assessments[i] = {
              date: imported?.date || "",
              evaluator: imported?.evaluator || "",
              color: state.assessments[i]?.color || DEFAULT_COLORS[i],
              scores: imported ? { ...imported.scores } : {},
              notes: imported ? { ...imported.notes } : {}
            };
          }

          // 3. Persistir e atualizar toda a interface
          saveState();
          updatePatientInputs();
          refreshAssessmentUI();

          if (typeof LongitudinalModule !== "undefined") {
            LongitudinalModule.update(state);
          }

          showToast(`Planilha importada com sucesso! Dados anteriores substituídos (${result.importedCount} avaliações sincronizadas).`, "success", 5000);
        } catch (err) {
          console.error("Erro na importação:", err);
          showToast("Erro ao importar arquivo. Verifique se é um arquivo .xlsx válido do VB-MAPP.", "error", 5000);
        }

        // Reset file input
        fileInput.value = "";
      });
    }

    // ── Export PDF ──
    const btnPdf = $("#btnExportPdf");
    if (btnPdf) {
      btnPdf.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("[VB-MAPP] Clique em 'Gerar Relatório PDF'");

        // Ler checkboxes de avaliação selecionadas
        const evalCheckboxes = [
          $("#chkEval1"),
          $("#chkEval2"),
          $("#chkEval3"),
          $("#chkEval4")
        ];
        const selectedIndices = [];
        evalCheckboxes.forEach((chk, i) => {
          if (chk && chk.checked) selectedIndices.push(i);
        });

        if (selectedIndices.length === 0) {
          showToast("Selecione ao menos uma avaliação na seção 'Avaliações para Exportar' para gerar o PDF.", "error", 5000);
          return;
        }

        showLgpdModal(async () => {
          try {
            const evalLabels = ["1ª", "2ª", "3ª", "4ª"];
            const selectedNames = selectedIndices.map(i => evalLabels[i]).join(", ");
            showToast(`Gerando relatório PDF (${selectedNames} Avaliação)…`, "info", 2000);
            const password = $("#pdfPassword")?.value || "";
            const filename = ReportPdfModule.generatePdfReport(state, {
              evalIndices: selectedIndices,
              password: password,
              timerData: window.__vbmapp_getTimers ? window.__vbmapp_getTimers() : {}
            });
            showToast(`Relatório PDF gerado: ${filename}`, "success");
          } catch (err) {
            console.error("Erro na geração do PDF:", err);
            showToast("Erro ao gerar PDF: " + (err.message || "Falha desconhecida"), "error", 6000);
          }
        });
      });
    }

    // ── Export Longitudinal PDF ──
    function triggerExportLongitudinalPdf() {
      showLgpdModal(async () => {
        try {
          if (typeof LongitudinalModule !== "undefined") {
            LongitudinalModule.update(state);
          }
          showToast("Gerando relatório longitudinal em PDF…", "info", 2000);
          const password = $("#pdfPassword")?.value || "";
          const filename = ReportPdfModule.generateLongitudinalPdfReport(state, { password });
          showToast(`Relatório longitudinal gerado: ${filename}`, "success");
        } catch (err) {
          console.error("Erro na geração do PDF longitudinal:", err);
          showToast("Erro ao gerar PDF longitudinal: " + (err.message || "Falha desconhecida"), "error", 6000);
        }
      });
    }

    const btnLongPdfBar = $("#btnExportLongitudinalPdf");
    if (btnLongPdfBar) {
      btnLongPdfBar.addEventListener("click", (e) => {
        e.preventDefault();
        triggerExportLongitudinalPdf();
      });
    }

    const btnLongPdfCentral = $("#btnExportLongitudinalPdfCentral");
    if (btnLongPdfCentral) {
      btnLongPdfCentral.addEventListener("click", (e) => {
        e.preventDefault();
        triggerExportLongitudinalPdf();
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  //  MATRIX MODE TOGGLE
  // ═══════════════════════════════════════════════════════════
  function bindMatrixModeToggle() {
    const radios = document.querySelectorAll('input[name="matrixMode"]');
    radios.forEach(radio => {
      // Restore saved state
      if (radio.value === state.matrixMode) {
        radio.checked = true;
      }
      radio.addEventListener("change", () => {
        state.matrixMode = radio.value;
        debounceSave();
        updateMatrix();
      });
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  INICIALIZAÇÃO
  // ═══════════════════════════════════════════════════════════
  function init() {
    injectUtilityCSS();
    loadState();

    // Garante campo activeLevelFilter no estado carregado
    if (state.activeLevelFilter === undefined) state.activeLevelFilter = 0;

    // Init Theme
    const currentTheme = getStoredTheme();
    applyTheme(currentTheme);
    bindThemeToggle();

    // Render
    bindPatientEvents();
    renderLevelFilterTabs();
    renderAccordion();
    renderMatrix();
    updateScoreCard();

    // Bind events
    bindAssessmentTabs();
    bindMasterTabs();
    bindModeToggle();
    bindChartToggle();
    bindMatrixModeToggle();
    bindLgpdModal();
    bindLegalProtection();
    bindExportImportEvents();

    // Apply saved UI state
    if (state.uiMode !== "quick") {
      switchMode(state.uiMode);
    }

    // Restore active tab
    if (state.activeTab !== 0) {
      $$(".master-tab").forEach(t => t.classList.toggle("active", parseInt(t.dataset.tab, 10) === state.activeTab));
      $$(".tab-panel").forEach((p, i) => p.classList.toggle("active", i === state.activeTab));
      if (state.activeTab === 1 && typeof LongitudinalModule !== "undefined") {
        LongitudinalModule.update(state);
      }
    }

    // Restore assessment tab
    refreshAssessmentUI();

    // Init chart
    const a = activeAssessment();
    ChartModule.init(a.scores, a.color);

    // Listen for dark mode system changes if no explicit user override
    if (window.matchMedia) {
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
        if (!localStorage.getItem("vbmapp_theme")) {
          applyTheme(e.matches ? "dark" : "light");
        }
      });
    }

    // ► Inicializa o módulo de áudio
    if (typeof AudioManager !== "undefined") {
      AudioManager.init().then(() => bindAudioModule());
    }
  }

  // ════════════════════════════════════════════════════════════
  //  CENTRAL DE ÁUDIO DA SESSÃO
  // ════════════════════════════════════════════════════════════
  function bindAudioModule() {
    const btnDictate   = $("#btnSessionDictate");
    const btnRecord    = $("#btnSessionRecord");
    const timerEl      = $("#sessionRecTimer");
    const textarea     = $("#sessionDictateArea");
    const audioList    = $("#sessionAudioList");
    const statusDot    = $("#audioStatusDot");
    const statusText   = $("#audioStatusText");

    // Suporte a transcrição?
    if (!AudioManager.isSpeechSupported() && btnDictate) {
      btnDictate.title = "Ditado por voz não suportado neste navegador. Use Chrome ou Edge.";
      btnDictate.style.opacity = "0.5";
    }

    function setStatus(state, text) {
      if (!statusDot || !statusText) return;
      statusDot.className = "audio-status-dot";
      if (state === "recording") statusDot.classList.add("active-rec");
      if (state === "listening") statusDot.classList.add("active-mic");
      statusText.textContent = text;
    }

    // ─── Botão Ditar Observação (Sessão) ───
    if (btnDictate) {
      btnDictate.addEventListener("click", () => {
        const isListening = btnDictate.classList.contains("listening");
        if (isListening) {
          AudioManager.stopSessionDictation();
          btnDictate.classList.remove("listening");
          btnDictate.querySelector(".btn-label").textContent = "Ditar Observação";
          if (textarea) textarea.classList.remove("listening-glow");
          setStatus("", "Ditado encerrado.");
        } else {
          // Para qualquer ditado ativo nos cards
          $$(".milestone-dictate-btn.listening").forEach(b => {
            b.classList.remove("listening");
            b.querySelector(".btn-label").textContent = "Ditar";
          });
          AudioManager.stopDictation();

          AudioManager.startSessionDictation(textarea);
          btnDictate.classList.add("listening");
          btnDictate.querySelector(".btn-label").textContent = "Parar Ditado";
          if (textarea) textarea.classList.add("listening-glow");
          setStatus("listening", "Ouvindo… Fale agora. O texto será transcrito automaticamente.");
        }
      });
    }

    // ─── Botão Gravar Sessão ───
    if (btnRecord) {
      btnRecord.addEventListener("click", async () => {
        const isRecording = btnRecord.classList.contains("recording");
        if (isRecording) {
          AudioManager.stopSessionRecording();
          btnRecord.classList.remove("recording");
          btnRecord.querySelector(".btn-label").textContent = "Gravar Sessão";
          if (timerEl) { timerEl.classList.remove("visible"); }
          setStatus("", "Gravação concluída. Player disponível abaixo.");
        } else {
          // Para gravações de marcos ativos
          $$(".milestone-record-btn.recording").forEach(b => {
            b.classList.remove("recording");
            b.querySelector(".btn-label").textContent = "Gravar";
          });
          AudioManager.stopRecording();

          btnRecord.classList.add("recording");
          btnRecord.querySelector(".btn-label").textContent = "Parar Gravação";
          if (timerEl) timerEl.classList.add("visible");
          setStatus("recording", "Gravando sessão… Clique em \"Parar Gravação\" quando terminar.");

          try {
            await AudioManager.startSessionRecording(
              state.activeAssessment,
              timerEl,
              (html, key) => {
                // Parar visual
                btnRecord.classList.remove("recording");
                btnRecord.querySelector(".btn-label").textContent = "Gravar Sessão";
                if (timerEl) { timerEl.classList.remove("visible"); }
                setStatus("", "Gravação salva! Reproduza o áudio abaixo.");

                // Inserir player na lista
                if (audioList) {
                  if (!audioList.querySelector(".audio-session-list-title")) {
                    const title = document.createElement("p");
                    title.className = "audio-session-list-title";
                    title.textContent = "📂 Gravações desta sessão";
                    audioList.prepend(title);
                  }
                  const wrapper = document.createElement("div");
                  wrapper.innerHTML = html;
                  audioList.appendChild(wrapper.firstElementChild);
                  AudioManager.bindPlayer(audioList, key, () => {
                    // Remove player ao deletar
                    const card = audioList.querySelector(`[data-audio-key="${key}"]`);
                    if (card) card.remove();
                    if (!audioList.querySelector(".audio-player-card")) {
                      const t = audioList.querySelector(".audio-session-list-title");
                      if (t) t.remove();
                    }
                  });
                }
              }
            );
          } catch (err) {
            btnRecord.classList.remove("recording");
            btnRecord.querySelector(".btn-label").textContent = "Gravar Sessão";
            if (timerEl) { timerEl.classList.remove("visible"); }
            setStatus("", "Erro: " + err.message);
          }
        }
      });
    }

    // Carrega gravações de sessão já existentes no IndexedDB
    AudioManager.renderSessionAudios(state.activeAssessment).then(results => {
      if (!results || !results.length || !audioList) return;
      const title = document.createElement("p");
      title.className = "audio-session-list-title";
      title.textContent = "📂 Gravações desta sessão";
      audioList.prepend(title);
      results.forEach(({ html, key }) => {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = html;
        audioList.appendChild(wrapper.firstElementChild);
        AudioManager.bindPlayer(audioList, key, () => {
          const card = audioList.querySelector(`[data-audio-key="${key}"]`);
          if (card) card.remove();
        });
      });
    }).catch(() => {});
  }

  // ═══════════════════════════════════════════════════════════
  //  API PÚBLICA — para sessionTransfer.js
  // ═══════════════════════════════════════════════════════════

  /** Retorna cópia do estado atual para exportação */
  window.__vbmapp_getState = function() {
    return state;
  };

  /** Retorna snapshot dos timers (tempo restante e total) para o relatório PDF */
  window.__vbmapp_getTimers = function() {
    const snapshot = {};
    Object.keys(timers).forEach(id => {
      const t = timers[id];
      if (t) {
        snapshot[id] = {
          total:     t.total,
          remaining: t.remaining,
          elapsed:   t.total - t.remaining
        };
      }
    });
    return snapshot;
  };

  /**
   * Restaura o estado a partir de um payload importado (QR Code / Código)
   * e re-renderiza toda a interface.
   */
  window.__vbmapp_applyState = function(importedData) {
    // Dados do paciente
    state.patient.code = importedData.patient?.code || "";
    state.patient.birthDate = importedData.patient?.birthDate || "";

    // Avaliações — suporta 170 marcos (todos os níveis)
    for (let i = 0; i < 4; i++) {
      const imp = importedData.assessments?.[i];
      state.assessments[i] = {
        date: imp?.date || "",
        evaluator: imp?.evaluator || "",
        color: imp?.color || DEFAULT_COLORS[i],
        scores: imp?.scores ? { ...imp.scores } : {},
        notes: imp?.notes ? { ...imp.notes } : {}
      };
    }

    // Persiste e re-renderiza
    saveState();
    updatePatientInputs();
    renderLevelFilterTabs();
    refreshAssessmentUI();

    if (typeof LongitudinalModule !== "undefined") {
      LongitudinalModule.update(state);
    }
  };

  /**
   * Reseta o estado para os valores padrão (novo paciente)
   * e re-renderiza toda a interface.
   */
  window.__vbmapp_resetState = function() {
    const prevLevelFilter = state.activeLevelFilter;
    state = createDefaultState();
    state.activeLevelFilter = prevLevelFilter; // mantém o filtro de nível
    localStorage.removeItem(STORAGE_KEY);
    updatePatientInputs();
    renderLevelFilterTabs();
    refreshAssessmentUI();

    if (typeof LongitudinalModule !== "undefined") {
      LongitudinalModule.update(state);
    }
  };

  // Boot
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
