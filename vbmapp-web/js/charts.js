/**
 * VB-MAPP Nível 1 — Módulo de Gráficos (Chart.js)
 * Radar e Barras com atualização em tempo real
 */

const ChartModule = (() => {
  let chartInstance = null;
  let currentType = "radar"; // "radar" | "bar"

  // ── Configuração de cores ──────────────────────────
  const domainColors = VB_MAPP_DOMAINS.map(d => d.color);
  const domainLabels = VB_MAPP_DOMAINS.map(d => d.abbr);
  const domainNames = VB_MAPP_DOMAINS.map(d => d.name);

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
    const domainScores = VB_MAPP_DOMAINS.map(d => {
      const milestones = getMilestonesByDomain(d.key);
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
              return domainNames[i];
            },
            label: (item) => `Escore: ${item.raw.toFixed(1)} / 5.0`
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
            max: 5,
            ticks: {
              stepSize: 1,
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
          max: 5,
          ticks: {
            stepSize: 1,
            color: textColor,
            font: { family: "Inter", size: 10 }
          },
          grid: {
            color: gridColor,
            lineWidth: 1
          },
          title: {
            display: true,
            text: "Pontos (0–5)",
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

  // ── API pública ──────────────────────────
  return {
    init: createChart,
    update: updateChart,
    setType,
    getType: () => currentType
  };
})();
