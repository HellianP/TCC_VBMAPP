/**
 * VB-MAPP 3 Níveis — Módulo de Visão Longitudinal (js/longitudinal.js)
 * Painel comparativo de evolução clínica das 4 avaliações:
 * 1. Cards de Resumo e Métricas Delta (+X pontos, % evolução)
 * 2. Matriz Consolidada 4x (Modo Diagonal Oficial vs Modo Recente Integral)
 * 3. Gráficos Multidimensionais Chart.js (Radar multicamada, Barras agrupadas, Linha temporal)
 * 4. Filtro reativo de avaliações visíveis
 */

const LongitudinalModule = (() => {
  "use strict";

  // ── Estado interno do módulo longitudinal ──
  let activeState = null;
  let visibleEvals = [0, 1, 2, 3]; // índices das avaliações selecionadas
  let matrixMode = "protocol";      // "protocol" (diagonal) | "recent" (integral)

  // Instâncias dos gráficos Chart.js
  let chartRadar = null;
  let chartBars = null;
  let chartTimeline = null;

  const EVAL_NAMES = ["1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação"];
  const DEFAULT_COLORS = ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"];

  // ── Helpers ──
  function calcTotalScore(assessment) {
    if (!assessment || !assessment.scores) return 0;
    return Object.values(assessment.scores).reduce((sum, val) => sum + (typeof val === "number" ? val : 0), 0);
  }

  function isDarkMode() {
    const theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") return true;
    if (theme === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function getTextColor() {
    return isDarkMode() ? "#cbd5e1" : "#475569";
  }

  function getGridColor() {
    return isDarkMode() ? "rgba(148, 163, 184, 0.2)" : "rgba(148, 163, 184, 0.15)";
  }

  // ═══════════════════════════════════════════════════════════
  // 1. CARDS DE RESUMO E MÉTRICAS DELTA
  // ═══════════════════════════════════════════════════════════
  function renderSummaryCards() {
    const container = document.getElementById("longitudinal-summary-cards");
    if (!container || !activeState) return;

    container.innerHTML = "";

    let previousScore = null;

    activeState.assessments.forEach((assess, i) => {
      const isVisible = visibleEvals.includes(i);
      const totalScore = calcTotalScore(assess);
      const pct = ((totalScore / 170) * 100).toFixed(1);
      const evalColor = assess.color || DEFAULT_COLORS[i];
      const hasData = totalScore > 0 || assess.date || assess.evaluator || Object.keys(assess.scores || {}).length > 0;

      // Cálculo do Delta em relação à avaliação anterior preenchida
      let deltaHtml = "";
      if (i > 0 && previousScore !== null && hasData) {
        const delta = totalScore - previousScore;
        const deltaPct = ((delta / 170) * 100).toFixed(1);
        if (delta > 0) {
          deltaHtml = `<div class="long-card-delta delta-positive" title="Ganho em relação à avaliação anterior">
            <span class="delta-arrow">▲</span> +${delta.toFixed(1)} pts (+${deltaPct}%)
          </div>`;
        } else if (delta < 0) {
          deltaHtml = `<div class="long-card-delta delta-negative" title="Regressão em relação à avaliação anterior">
            <span class="delta-arrow">▼</span> ${delta.toFixed(1)} pts (${deltaPct}%)
          </div>`;
        } else {
          deltaHtml = `<div class="long-card-delta delta-neutral" title="Estabilidade em relação à avaliação anterior">
            <span class="delta-arrow">■</span> Estável (0.0 pts)
          </div>`;
        }
      } else if (i === 0 && hasData) {
        deltaHtml = `<div class="long-card-delta delta-base" title="Linha de base comportamental">
          <span>🎯</span> Linha de Base
        </div>`;
      } else {
        deltaHtml = `<div class="long-card-delta delta-empty"><span>—</span> Aguardando dados</div>`;
      }

      if (hasData) {
        previousScore = totalScore;
      }

      const card = document.createElement("div");
      card.className = `long-summary-card ${!isVisible ? "card-filtered" : ""} ${!hasData ? "card-empty" : ""}`;
      card.style.setProperty("--eval-card-color", evalColor);

      card.innerHTML = `
        <div class="long-card-header">
          <div class="long-card-badge" style="background-color: ${evalColor}20; color: ${evalColor}; border-color: ${evalColor}60;">
            <span class="long-card-dot" style="background-color: ${evalColor};"></span>
            ${EVAL_NAMES[i]}
          </div>
          ${deltaHtml}
        </div>

        <div class="long-card-score">
          <span class="long-score-value">${totalScore.toFixed(1)}</span>
          <span class="long-score-max">/ 170.0</span>
          <span class="long-score-pct">${pct}%</span>
        </div>

        <div class="long-card-progress">
          <div class="long-progress-bar" style="width: ${pct}%; background-color: ${evalColor};"></div>
        </div>

        <div class="long-card-meta">
          <div class="long-meta-item">
            <span class="meta-icon">📅</span>
            <span class="meta-text">${assess.date || "Data não informada"}</span>
          </div>
          <div class="long-meta-item">
            <span class="meta-icon">👤</span>
            <span class="meta-text">${assess.evaluator || "Aplicador não informado"}</span>
          </div>
        </div>
      `;

      container.appendChild(card);
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 2. MATRIZ OFICIAL CONSOLIDADA 4X
  // ═══════════════════════════════════════════════════════════
  function renderMatrix() {
    const gridContainer = document.getElementById("longitudinal-matrix-grid");
    const legendContainer = document.getElementById("longitudinal-matrix-legend");
    if (!gridContainer || !activeState) return;

    // ── Legenda de Cores ──
    if (legendContainer) {
      legendContainer.innerHTML = activeState.assessments
        .map((a, i) => {
          const color = a.color || DEFAULT_COLORS[i];
          const isVisible = visibleEvals.includes(i);
          return `
            <span class="matrix-legend-item ${!isVisible ? "legend-inactive" : ""}">
              <span class="legend-swatch" style="background:${color};"></span>
              <span>${EVAL_NAMES[i]}</span>
            </span>
          `;
        })
        .join("");
    }

    // ── Estrutura da Grade ──
    gridContainer.innerHTML = "";

    const table = document.createElement("table");
    table.className = "long-matrix-table";

    // Cabeçalho dos 9 domínios
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const thLevel = document.createElement("th");
    thLevel.className = "th-level";
    thLevel.textContent = "Marco";
    headerRow.appendChild(thLevel);

    VB_MAPP_DOMAINS.forEach(dom => {
      const th = document.createElement("th");
      th.className = "th-domain";
      th.title = dom.name;
      th.innerHTML = `
        <span class="domain-icon">${dom.icon}</span>
        <span class="domain-abbr">${dom.abbr}</span>
      `;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Linhas: de 15M (topo) até 1M (base) com separadores por bloco
    const tbody = document.createElement("tbody");

    // Bloco L3 (11M–15M), L2 (6M–10M), L1 (1M–5M)
    const blocks = [
      { label: "Nível 3 (30–48m)", rowStart: 15, rowEnd: 11, color: "#34d399",
        domains: VB_MAPP_DOMAINS.filter(d => d.levels && d.levels.includes(3)) },
      { label: "Nível 2 (18–30m)", rowStart: 10, rowEnd: 6,  color: "#a855f7",
        domains: VB_MAPP_DOMAINS.filter(d => d.levels && d.levels.includes(2)) },
      { label: "Nível 1 (0–18m)",  rowStart: 5,  rowEnd: 1,  color: "#6366f1",
        domains: VB_MAPP_DOMAINS.filter(d => d.levels && d.levels.includes(1)) }
    ];

    blocks.forEach(block => {
      // Linha de separador de bloco
      const trSep = document.createElement("tr");
      const tdSep = document.createElement("td");
      tdSep.colSpan = VB_MAPP_DOMAINS.length + 1;
      tdSep.className = "td-block-separator";
      tdSep.innerHTML = `<span style="color:${block.color}">${block.label}</span>`;
      trSep.appendChild(tdSep);
      tbody.appendChild(trSep);

      for (let row = block.rowStart; row >= block.rowEnd; row--) {
        const tr = document.createElement("tr");

        // Célula do Nível (ex.: 5M)
        const tdLabel = document.createElement("td");
        tdLabel.className = "td-level-label";
        tdLabel.textContent = `${row}M`;
        tr.appendChild(tdLabel);

        // Células dos domínios deste bloco
        // Preenche colunas vazias para domínios ausentes neste bloco
        VB_MAPP_DOMAINS.forEach(dom => {
          const inBlock = block.domains.some(d => d.key === dom.key);
          const milestoneId = `${dom.key}_${row}m`;
          const milestone = getMilestoneById(milestoneId);
          const td = document.createElement("td");
          td.className = "td-milestone-cell";

          if (!inBlock || !milestone) {
            // Domínio não existe neste nível — célula vazia
            td.className += " td-empty-domain";
            tr.appendChild(td);
            return;
          }

          // Coleta histórico das avaliações visíveis
          const history = [];
          let firstHalfIndex = -1;
          let firstFullIndex = -1;
          let latestScoredIndex = -1;
          let latestScore = 0;

          activeState.assessments.forEach((assess, i) => {
            if (!visibleEvals.includes(i)) return;

            const s = assess.scores ? assess.scores[milestoneId] : undefined;
            if (s !== undefined && s !== null) {
              history.push({ evalIndex: i, score: s, color: assess.color || DEFAULT_COLORS[i] });
              if (s === 0.5 && firstHalfIndex === -1 && firstFullIndex === -1) {
                firstHalfIndex = i;
              }
              if (s === 1.0 && firstFullIndex === -1) {
                firstFullIndex = i;
              }
              latestScoredIndex = i;
              latestScore = s;
            }
          });

          // Estilização da Célula conforme o Modo
          let cellBg = "";
          let cellText = `${row}M`;
          let statusClass = "cell-unscored";

          if (matrixMode === "protocol") {
            if (firstHalfIndex !== -1 && firstFullIndex !== -1 && firstHalfIndex < firstFullIndex) {
              const colorHalf = activeState.assessments[firstHalfIndex].color || DEFAULT_COLORS[firstHalfIndex];
              const colorFull = activeState.assessments[firstFullIndex].color || DEFAULT_COLORS[firstFullIndex];
              cellBg = `linear-gradient(135deg, ${colorHalf} 50%, ${colorFull} 50%)`;
              statusClass = "cell-diagonal";
            } else if (firstFullIndex !== -1) {
              const colorFull = activeState.assessments[firstFullIndex].color || DEFAULT_COLORS[firstFullIndex];
              cellBg = colorFull;
              statusClass = "cell-full";
            } else if (firstHalfIndex !== -1) {
              const colorHalf = activeState.assessments[firstHalfIndex].color || DEFAULT_COLORS[firstHalfIndex];
              cellBg = `linear-gradient(135deg, ${colorHalf} 50%, transparent 50%)`;
              statusClass = "cell-half";
            }
          } else {
            if (latestScoredIndex !== -1 && latestScore > 0) {
              const color = activeState.assessments[latestScoredIndex].color || DEFAULT_COLORS[latestScoredIndex];
              if (latestScore === 1.0) {
                cellBg = color;
                statusClass = "cell-full";
              } else if (latestScore === 0.5) {
                cellBg = `linear-gradient(135deg, ${color} 50%, transparent 50%)`;
                statusClass = "cell-half";
              }
            }
          }

          if (cellBg) td.style.background = cellBg;
          td.classList.add(statusClass);

          // Tooltip rica
          const historyText = activeState.assessments
            .map((a, i) => {
              const s = a.scores ? a.scores[milestoneId] : undefined;
              const sLabel = s === 1 ? "1.0 pt" : s === 0.5 ? "0.5 pt" : s === 0 ? "0.0 pt" : "Não avaliado";
              return `${EVAL_NAMES[i]}: ${sLabel}`;
            })
            .join(" | ");

          const tooltipTitle = milestone ? milestone.title : milestoneId;
          td.setAttribute("data-tooltip", `${dom.abbr} ${row}M: ${tooltipTitle}\n${historyText}`);
          td.innerHTML = `<span class="cell-label">${cellText}</span>`;
          tr.appendChild(td);
        }); // fim VB_MAPP_DOMAINS.forEach

        tbody.appendChild(tr);
      } // fim for row
    }); // fim blocks.forEach

    table.appendChild(tbody);
    gridContainer.appendChild(table);
  }

  // ═══════════════════════════════════════════════════════════
  // 3. GRÁFICOS MULTIDIMENSIONAIS (CHART.JS)
  // ═══════════════════════════════════════════════════════════
  function renderCharts() {
    if (!activeState) return;

    renderRadarChart();
    renderBarsChart();
    renderTimelineChart();
  }

  // 3.1 Gráfico Radar: 9 Domínios com Camadas Sobrepostas
  function renderRadarChart() {
    const canvas = document.getElementById("chart-longitudinal-radar");
    if (!canvas) return;

    if (chartRadar) {
      chartRadar.destroy();
      chartRadar = null;
    }

    const domainLabels = VB_MAPP_DOMAINS.map(d => d.abbr);
    const domainNames = VB_MAPP_DOMAINS.map(d => d.name);

    const datasets = [];

    activeState.assessments.forEach((assess, i) => {
      if (!visibleEvals.includes(i)) return;

      const color = assess.color || DEFAULT_COLORS[i];

      const data = VB_MAPP_DOMAINS.map(d => {
        const milestones = getMilestonesByDomain(d.key);
        let sum = 0;
        milestones.forEach(m => {
          const s = assess.scores ? assess.scores[m.id] : 0;
          if (typeof s === "number") sum += s;
        });
        return sum;
      });

      datasets.push({
        label: EVAL_NAMES[i],
        data,
        backgroundColor: color + "33", // 20% alpha
        borderColor: color,
        borderWidth: 2.5,
        pointBackgroundColor: color,
        pointBorderColor: "#fff",
        pointBorderWidth: 1.5,
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true
      });
    });

    const textColor = getTextColor();
    const gridColor = getGridColor();

    chartRadar = new Chart(canvas.getContext("2d"), {
      type: "radar",
      data: { labels: domainLabels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { color: textColor, font: { family: "Inter", size: 11, weight: "600" }, padding: 14 }
          },
          tooltip: {
            backgroundColor: isDarkMode() ? "#1e293b" : "#0f172a",
            titleColor: "#f1f5f9",
            bodyColor: "#cbd5e1",
            callbacks: {
              title: (items) => domainNames[items[0].dataIndex] || items[0].label,
              label: (item) => `${item.dataset.label}: ${item.raw.toFixed(1)} / 5.0 pts`
            }
          }
        },
        scales: {
          r: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, color: textColor, font: { family: "Inter", size: 10 }, backdropColor: "transparent" },
            grid: { color: gridColor },
            angleLines: { color: gridColor },
            pointLabels: { color: textColor, font: { family: "Inter", size: 11, weight: "700" } }
          }
        }
      }
    });
  }

  // 3.2 Gráfico de Barras Agrupadas: Domínio a Domínio
  function renderBarsChart() {
    const canvas = document.getElementById("chart-longitudinal-bars");
    if (!canvas) return;

    if (chartBars) {
      chartBars.destroy();
      chartBars = null;
    }

    const domainNames = VB_MAPP_DOMAINS.map(d => d.name);

    const datasets = [];

    activeState.assessments.forEach((assess, i) => {
      if (!visibleEvals.includes(i)) return;

      const color = assess.color || DEFAULT_COLORS[i];

      const data = VB_MAPP_DOMAINS.map(d => {
        const milestones = getMilestonesByDomain(d.key);
        let sum = 0;
        milestones.forEach(m => {
          const s = assess.scores ? assess.scores[m.id] : 0;
          if (typeof s === "number") sum += s;
        });
        return sum;
      });

      datasets.push({
        label: EVAL_NAMES[i],
        data,
        backgroundColor: color + "dd",
        borderColor: color,
        borderWidth: 1.5,
        borderRadius: 4
      });
    });

    const textColor = getTextColor();
    const gridColor = getGridColor();

    chartBars = new Chart(canvas.getContext("2d"), {
      type: "bar",
      data: { labels: domainNames, datasets },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { color: textColor, font: { family: "Inter", size: 11, weight: "600" }, padding: 14 }
          },
          tooltip: {
            backgroundColor: isDarkMode() ? "#1e293b" : "#0f172a",
            titleColor: "#f1f5f9",
            bodyColor: "#cbd5e1",
            callbacks: {
              label: (item) => `${item.dataset.label}: ${item.raw.toFixed(1)} / 5.0 pts`
            }
          }
        },
        scales: {
          x: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, color: textColor, font: { family: "Inter", size: 10 } },
            grid: { color: gridColor },
            title: { display: true, text: "Pontos (0–5)", color: textColor, font: { family: "Inter", size: 11, weight: "600" } }
          },
          y: {
            ticks: { color: textColor, font: { family: "Inter", size: 11, weight: "500" } },
            grid: { display: false }
          }
        }
      }
    });
  }

  // 3.3 Gráfico de Linha: Curva de Aquisição Temporal (0 a 45 pontos)
  function renderTimelineChart() {
    const canvas = document.getElementById("chart-longitudinal-timeline");
    if (!canvas) return;

    if (chartTimeline) {
      chartTimeline.destroy();
      chartTimeline = null;
    }

    const labels = [];
    const dataPoints = [];
    const pointColors = [];

    activeState.assessments.forEach((assess, i) => {
      if (!visibleEvals.includes(i)) return;

      const datePart = assess.date ? ` (${assess.date})` : "";
      labels.push(`${EVAL_NAMES[i]}${datePart}`);

      const score = calcTotalScore(assess);
      dataPoints.push(score);
      pointColors.push(assess.color || DEFAULT_COLORS[i]);
    });

    const textColor = getTextColor();
    const gridColor = getGridColor();

    chartTimeline = new Chart(canvas.getContext("2d"), {
      type: "line",
      data: {
        labels,
        datasets: [{
          label: "Escore Total Acumulado",
          data: dataPoints,
          borderColor: "#6366f1",
          borderWidth: 3,
          backgroundColor: "rgba(99, 102, 241, 0.12)",
          fill: true,
          tension: 0.3,
          pointBackgroundColor: pointColors,
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDarkMode() ? "#1e293b" : "#0f172a",
            titleColor: "#f1f5f9",
            bodyColor: "#cbd5e1",
            callbacks: {
              label: (item) => {
                const pct = ((item.raw / 45) * 100).toFixed(1);
                return `Escore: ${item.raw.toFixed(1)} / 45.0 pts (${pct}%)`;
              }
            }
          }
        },
        scales: {
          y: {
            min: 0,
            max: 170,
            ticks: { stepSize: 5, color: textColor, font: { family: "Inter", size: 10 } },
            grid: { color: gridColor },
            title: { display: true, text: "Pontuação Global (0 a 45)", color: textColor, font: { family: "Inter", size: 11, weight: "600" } }
          },
          x: {
            ticks: { color: textColor, font: { family: "Inter", size: 11, weight: "600" } },
            grid: { color: gridColor }
          }
        }
      }
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 4. BINDING DE EVENTOS
  // ═══════════════════════════════════════════════════════════
  let isEventsBound = false;

  function bindEvents() {
    if (isEventsBound) return;
    isEventsBound = true;

    // ── Checkboxes de Filtro ──
    const filterCheckboxes = document.querySelectorAll(".eval-filter");
    filterCheckboxes.forEach(cb => {
      cb.addEventListener("change", () => {
        const evalIndex = parseInt(cb.dataset.eval, 10);
        if (cb.checked) {
          if (!visibleEvals.includes(evalIndex)) visibleEvals.push(evalIndex);
        } else {
          visibleEvals = visibleEvals.filter(idx => idx !== evalIndex);
        }
        visibleEvals.sort((a, b) => a - b);

        renderSummaryCards();
        renderMatrix();
        renderCharts();
      });
    });

    // ── Botões de Modo Visual da Matriz ──
    const btnDiagonal = document.getElementById("btn-mode-diagonal");
    const btnRecent = document.getElementById("btn-mode-recent");

    if (btnDiagonal && btnRecent) {
      btnDiagonal.addEventListener("click", () => {
        matrixMode = "protocol";
        btnDiagonal.classList.add("active");
        btnRecent.classList.remove("active");
        renderMatrix();
      });

      btnRecent.addEventListener("click", () => {
        matrixMode = "recent";
        btnRecent.classList.add("active");
        btnDiagonal.classList.remove("active");
        renderMatrix();
      });
    }
  }

  // ═══════════════════════════════════════════════════════════
  // API PÚBLICA DO MÓDULO
  // ═══════════════════════════════════════════════════════════
  function update(state) {
    if (state) activeState = state;
    bindEvents();
    renderSummaryCards();
    renderMatrix();
    renderCharts();
  }

  return {
    init: update,
    update: update
  };
})();
