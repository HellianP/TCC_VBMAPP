/**
 * VB-MAPP Nível 1 — Módulo de Gráficos (Chart.js)
 * Radar e Barras com atualização em tempo real
 */

const ChartModule = (() => {
  let chartInstance = null;
  let currentType = "radar"; // "radar" | "bar"
  let currentLevelView = 0;   // 0 = Todos, 1 = Nível 1, 2 = Nível 2, 3 = Nível 3

  // ── Helpers de Domínios Ativos ─────────────────────
  function getActiveDomains() {
    if (currentLevelView === 0) return VB_MAPP_DOMAINS;
    return getDomainsForLevel(currentLevelView);
  }

  // ── Helpers ──────────────────────────
  function getComputedThemeColor(varName, fallback) {
    if (typeof getComputedStyle !== "undefined") {
      const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
      if (val) return val;
    }
    return fallback;
  }

  function isDarkMode() {
    const theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") return true;
    if (theme === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function getGridColor() {
    return isDarkMode() ? "rgba(148,163,184,.2)" : "rgba(148,163,184,.15)";
  }

  function getTextColor() {
    return isDarkMode() ? "#cbd5e1" : "#475569";
  }

  // ── Dados para o gráfico ──────────────────────────
  function buildDatasets(scores, evalColor) {
    const activeDomains = getActiveDomains();
    const domainColors = activeDomains.map(d => d.color);
    const domainLabels = activeDomains.map(d => d.abbr);
    const domainNames = activeDomains.map(d => d.name);

    const domainScores = activeDomains.map(d => {
      const milestones = getMilestonesByDomain(d.key).filter(m =>
        currentLevelView === 0 || m.level === currentLevelView
      );
      let total = 0;
      milestones.forEach(m => {
        const s = scores[m.id];
        if (s !== undefined && s !== null) total += s;
      });
      return total;
    });

    return {
      labels: currentType === "bar" ? domainNames : domainLabels,
      datasets: [{
        label: "Escore por Domínio",
        data: domainScores,
        backgroundColor: currentType === "radar"
          ? evalColor + "40"
          : domainColors.map(c => c + "cc"),
        borderColor: currentType === "radar"
          ? evalColor
          : domainColors,
        borderWidth: currentType === "radar" ? 2.5 : 2,
        pointBackgroundColor: evalColor,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        fill: true
      }]
    };
  }

  // ── Opções do gráfico ──────────────────────────
  function buildOptions() {
    const gridColor = getGridColor();
    const textColor = getTextColor();
    const activeDomains = getActiveDomains();
    const domainNames = activeDomains.map(d => d.name);
    const maxScale = currentLevelView === 0 ? 15 : 5;
    const step = currentLevelView === 0 ? 3 : 1;

    const common = {
      responsive: true,
      maintainAspectRatio: true,
      animation: {
        duration: 400,
        easing: "easeOutCubic"
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDarkMode() ? "#1e293b" : "#0f172a",
          titleColor: "#f1f5f9",
          bodyColor: "#cbd5e1",
          titleFont: { family: "Inter", weight: "600", size: 13 },
          bodyFont: { family: "Inter", size: 12 },
          padding: 12,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            title: (items) => {
              const i = items[0].dataIndex;
              return domainNames[i] || "";
            },
            label: (item) => {
              const d = activeDomains[item.dataIndex];
              const milestones = getMilestonesByDomain(d.key).filter(m =>
                currentLevelView === 0 || m.level === currentLevelView
              );
              const maxPts = milestones.length;
              return `Escore: ${item.raw.toFixed(1)} / ${maxPts}.0`;
            }
          }
        }
      }
    };

    if (currentType === "radar") {
      return {
        ...common,
        scales: {
          r: {
            beginAtZero: true,
            min: 0,
            max: maxScale,
            ticks: {
              stepSize: step,
              color: textColor,
              font: { family: "Inter", size: 10 },
              backdropColor: "transparent"
            },
            grid: {
              color: gridColor,
              lineWidth: 1
            },
            angleLines: {
              color: gridColor,
              lineWidth: 1
            },
            pointLabels: {
              color: textColor,
              font: { family: "Inter", size: 11, weight: "600" },
              padding: 8
            }
          }
        }
      };
    }

    // Bar options
    return {
      ...common,
      indexAxis: "y",
      scales: {
        x: {
          beginAtZero: true,
          max: maxScale,
          ticks: {
            stepSize: step,
            color: textColor,
            font: { family: "Inter", size: 10 }
          },
          grid: {
            color: gridColor,
            lineWidth: 1
          },
          title: {
            display: true,
            text: currentLevelView === 0 ? "Pontos (0–15)" : "Pontos (0–5)",
            color: textColor,
            font: { family: "Inter", size: 11, weight: "500" }
          }
        },
        y: {
          ticks: {
            color: textColor,
            font: { family: "Inter", size: 11, weight: "500" }
          },
          grid: { display: false }
        }
      }
    };
  }

  // ── Criar / Recriar gráfico ──────────────────────────
  function createChart(scores, evalColor) {
    const canvas = document.getElementById("vbmappChart");
    if (!canvas) return;

    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }

    const ctx = canvas.getContext("2d");
    const data = buildDatasets(scores, evalColor);
    const options = buildOptions();

    chartInstance = new Chart(ctx, {
      type: currentType,
      data,
      options
    });
  }

  // ── Atualizar dados sem recriar ──────────────────────────
  function updateChart(scores, evalColor) {
    if (!chartInstance) {
      createChart(scores, evalColor);
      return;
    }

    const data = buildDatasets(scores, evalColor);
    chartInstance.data = data;
    chartInstance.update("none"); // update sem animação para fluidez
  }

  // ── Trocar tipo (radar ↔ bar) ──────────────────────────
  function setType(type, scores, evalColor) {
    currentType = type;
    createChart(scores, evalColor);
  }

  // ── Gerar imagens de ambos os gráficos para PDF (Off-Screen) ──
  function generateBothChartsImages(scores, evalColor) {
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = 600;
    tempCanvas.height = 420;
    const ctx = tempCanvas.getContext("2d");

    const domainScores = VB_MAPP_DOMAINS.map(d => {
      const milestones = getMilestonesByDomain(d.key);
      let total = 0;
      milestones.forEach(m => {
        const s = scores[m.id];
        if (s !== undefined && s !== null) total += s;
      });
      return total;
    });

    // 1. Renderizar Radar
    const radarData = {
      labels: domainLabels,
      datasets: [{
        label: "Escore por Domínio",
        data: domainScores,
        backgroundColor: evalColor + "33",
        borderColor: evalColor,
        borderWidth: 2.5,
        pointBackgroundColor: evalColor,
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        fill: true
      }]
    };

    const radarOptions = {
      responsive: false,
      animation: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0,
          max: 5,
          ticks: { stepSize: 1, color: "#475569", backdropColor: "transparent" },
          grid: { color: "rgba(148,163,184,.3)" },
          angleLines: { color: "rgba(148,163,184,.3)" },
          pointLabels: { color: "#1e293b", font: { family: "Inter", size: 12, weight: "700" } }
        }
      }
    };

    let tempChart = new Chart(ctx, { type: "radar", data: radarData, options: radarOptions });
    const radarImage = tempCanvas.toDataURL("image/png", 1.0);
    tempChart.destroy();

    // 2. Renderizar Barras
    const barData = {
      labels: domainNames,
      datasets: [{
        label: "Pontos",
        data: domainScores,
        backgroundColor: domainColors.map(c => c + "dd"),
        borderColor: domainColors,
        borderWidth: 1.5,
        borderRadius: 4
      }]
    };

    const barOptions = {
      responsive: false,
      animation: false,
      indexAxis: "y",
      plugins: { legend: { display: false } },
      scales: {
        x: {
          min: 0,
          max: 5,
          ticks: { stepSize: 1, color: "#475569" },
          grid: { color: "rgba(148,163,184,.2)" }
        },
        y: {
          ticks: { color: "#1e293b", font: { family: "Inter", size: 11, weight: "600" } },
          grid: { display: false }
        }
      }
    };

    tempChart = new Chart(ctx, { type: "bar", data: barData, options: barOptions });
    const barImage = tempCanvas.toDataURL("image/png", 1.0);
    tempChart.destroy();

    return { radarImage, barImage };
  }

  // ── Gerar imagens dos 3 gráficos longitudinais para PDF (Off-Screen) ──
  function generateLongitudinalChartsImages(state) {
    if (!state || !state.assessments) return { radarImg: "", barsImg: "", timelineImg: "" };

    const EVAL_NAMES = ["1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação"];
    const DEFAULT_COLORS = ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"];

    // 1. Radar Multicamada (600x420)
    const radarCanvas = document.createElement("canvas");
    radarCanvas.width = 600;
    radarCanvas.height = 420;
    const radarCtx = radarCanvas.getContext("2d");
    radarCtx.fillStyle = "#ffffff";
    radarCtx.fillRect(0, 0, 600, 420);

    const radarDatasets = [];
    state.assessments.forEach((assess, i) => {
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

      radarDatasets.push({
        label: EVAL_NAMES[i],
        data,
        backgroundColor: color + "33",
        borderColor: color,
        borderWidth: 2.5,
        pointBackgroundColor: color,
        pointBorderColor: "#fff",
        pointBorderWidth: 1.5,
        pointRadius: 4,
        fill: true
      });
    });

    const radarChart = new Chart(radarCtx, {
      type: "radar",
      data: { labels: domainLabels, datasets: radarDatasets },
      options: {
        responsive: false,
        animation: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { color: "#1e293b", font: { family: "Inter", size: 11, weight: "700" }, padding: 12 }
          }
        },
        scales: {
          r: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, color: "#475569", backdropColor: "#fff" },
            grid: { color: "rgba(148,163,184,.3)" },
            angleLines: { color: "rgba(148,163,184,.3)" },
            pointLabels: { color: "#1e293b", font: { family: "Inter", size: 12, weight: "700" } }
          }
        }
      }
    });
    const radarImg = radarCanvas.toDataURL("image/png", 1.0);
    radarChart.destroy();

    // 2. Barras Agrupadas (600x420)
    const barsCanvas = document.createElement("canvas");
    barsCanvas.width = 600;
    barsCanvas.height = 420;
    const barsCtx = barsCanvas.getContext("2d");
    barsCtx.fillStyle = "#ffffff";
    barsCtx.fillRect(0, 0, 600, 420);

    const barDatasets = [];
    state.assessments.forEach((assess, i) => {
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

      barDatasets.push({
        label: EVAL_NAMES[i],
        data,
        backgroundColor: color + "ee",
        borderColor: color,
        borderWidth: 1.5,
        borderRadius: 4
      });
    });

    const barsChart = new Chart(barsCtx, {
      type: "bar",
      data: { labels: domainNames, datasets: barDatasets },
      options: {
        indexAxis: "y",
        responsive: false,
        animation: false,
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: { color: "#1e293b", font: { family: "Inter", size: 11, weight: "700" }, padding: 12 }
          }
        },
        scales: {
          x: {
            min: 0,
            max: 5,
            ticks: { stepSize: 1, color: "#475569" },
            grid: { color: "rgba(148,163,184,.2)" }
          },
          y: {
            ticks: { color: "#1e293b", font: { family: "Inter", size: 11, weight: "600" } },
            grid: { display: false }
          }
        }
      }
    });
    const barsImg = barsCanvas.toDataURL("image/png", 1.0);
    barsChart.destroy();

    // 3. Linha Temporal (900x320)
    const timeCanvas = document.createElement("canvas");
    timeCanvas.width = 900;
    timeCanvas.height = 320;
    const timeCtx = timeCanvas.getContext("2d");
    timeCtx.fillStyle = "#ffffff";
    timeCtx.fillRect(0, 0, 900, 320);

    const timeLabels = [];
    const timePoints = [];
    const timeColors = [];

    state.assessments.forEach((assess, i) => {
      const datePart = assess.date ? ` (${assess.date})` : "";
      timeLabels.push(`${EVAL_NAMES[i]}${datePart}`);

      const scores = Object.values(assess.scores || {});
      const total = scores.reduce((sum, v) => sum + (typeof v === "number" ? v : 0), 0);
      timePoints.push(total);
      timeColors.push(assess.color || DEFAULT_COLORS[i]);
    });

    const timeChart = new Chart(timeCtx, {
      type: "line",
      data: {
        labels: timeLabels,
        datasets: [{
          label: "Escore Total Acumulado",
          data: timePoints,
          borderColor: "#6366f1",
          borderWidth: 3.5,
          backgroundColor: "rgba(99, 102, 241, 0.15)",
          fill: true,
          tension: 0.3,
          pointBackgroundColor: timeColors,
          pointBorderColor: "#fff",
          pointBorderWidth: 2,
          pointRadius: 7
        }]
      },
      options: {
        responsive: false,
        animation: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            min: 0,
            max: 170,
            ticks: { stepSize: 20, color: "#475569", font: { family: "Inter", size: 12 } },
            grid: { color: "rgba(148,163,184,.2)" }
          },
          x: {
            ticks: { color: "#1e293b", font: { family: "Inter", size: 12, weight: "700" } },
            grid: { color: "rgba(148,163,184,.2)" }
          }
        }
      }
    });
    const timelineImg = timeCanvas.toDataURL("image/png", 1.0);
    timeChart.destroy();

    return { radarImg, barsImg, timelineImg };
  }

  // ── Alterar filtro de nível ───────────────
  function setLevel(lvl, scores, evalColor) {
    currentLevelView = lvl;
    if (scores && evalColor) {
      createChart(scores, evalColor);
    }
  }

  // ── API pública ──────────────────────────
  return {
    init: createChart,
    update: updateChart,
    setType,
    setLevel,
    getType: () => currentType,
    getLevel: () => currentLevelView,
    getChartInstance: () => chartInstance,
    generateBothChartsImages,
    generateLongitudinalChartsImages
  };
})();
