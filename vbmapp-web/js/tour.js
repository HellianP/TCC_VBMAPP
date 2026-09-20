/**
 * VB-MAPP — Tour Interativo (Guia de Uso)
 * Walk-through step-by-step com spotlight e popups explicativos
 */
const TourModule = (() => {
  "use strict";

  // ═══════════════════════════════════════════════════════════
  //  PASSOS DO TOUR
  // ═══════════════════════════════════════════════════════════
  const STEPS = [
    {
      target: "#themeToggleBtn",
      title: "🌙 Tema Claro / Escuro",
      text: "Alterne entre o modo claro e escuro para melhor conforto visual durante a aplicação.",
      position: "bottom-right"
    },
    {
      target: ".patient-info",
      title: "👤 Dados do Paciente",
      text: "Insira o <strong>código ou iniciais</strong> do paciente e a <strong>data de nascimento</strong>. A idade cronológica será calculada automaticamente. Esses dados são salvos localmente no navegador.",
      position: "bottom-left"
    },
    {
      target: "#saveIndicator",
      title: "💾 Indicador de Salvamento",
      text: "Este indicador mostra o status do salvamento automático. Todos os dados são armazenados no <strong>localStorage</strong> do seu navegador — nada é enviado para a internet.",
      position: "bottom-left"
    },
    {
      target: "#assessmentTabs",
      title: "📑 Abas de Avaliação (1ª a 4ª)",
      text: "Alterne entre as <strong>4 avaliações</strong> disponíveis. Cada uma possui sua própria cor, data, aplicador(a) e conjunto de escores independentes.",
      position: "bottom"
    },
    {
      target: ".assessment-meta",
      title: "📅 Metadados da Avaliação",
      text: "Registre a <strong>data da avaliação</strong>, o nome do(a) <strong>aplicador(a)</strong> e personalize a <strong>cor</strong> que representa esta avaliação na matriz e nos gráficos.",
      position: "bottom"
    },
    {
      target: "#master-tabs",
      title: "📋 Navegação Principal",
      text: "As 4 áreas principais do sistema:<br>• <strong>Avaliação Ativa</strong> — preenchimento dos marcos<br>• <strong>Visão Longitudinal</strong> — comparação entre avaliações<br>• <strong>Áudio</strong> — ditado por voz e gravador de sessão<br>• <strong>Exportar / Importar</strong> — gerar PDF, Excel ou importar dados",
      position: "bottom"
    },
    {
      target: ".mode-toggle",
      title: "⚡ Modo de Preenchimento",
      text: "<strong>Pontuação Rápida</strong> — botões 0, ½ e 1 para preenchimento ágil.<br><strong>Checklist Guiado</strong> — exibe a pergunta completa e critérios detalhados de cada marco, ideal para quem está aprendendo o protocolo.",
      position: "right",
      prepareStep: () => {
        // Ensure we're on the assessment tab
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Matriz VB-MAPP — Nível 1",
      text: "Visualização em grade dos <strong>9 domínios × 5 marcos</strong>. As células se colorem conforme a pontuação. Alterne entre:<br>• <strong>Recente</strong> — cor da avaliação mais recente<br>• <strong>Protocolo</strong> — Mostra as marcações de todas as avaliações",
      position: "left"
    },
    {
      target: ".chart-container",
      title: "📊 Gráfico de Desempenho",
      text: "Veja o escore por domínio em formato <strong>Radar</strong> (polígono) ou <strong>Barras</strong>. Atualiza em tempo real conforme você preenche os marcos.",
      position: "left"
    },
    {
      target: "#score-card",
      title: "🏆 Escore Total",
      text: "Mostra a pontuação acumulada da avaliação ativa, de <strong>0 a 45 pontos</strong> (9 domínios × 5 marcos × 1 ponto cada).",
      position: "left"
    },
    {
      target: '.master-tab[data-tab="1"]',
      title: "📈 Visão Longitudinal",
      text: "Acesse esta aba para comparar o progresso entre as <strong>4 avaliações</strong> com gráficos de radar sobrepostos, barras agrupadas, curva de aprendizagem e uma matriz consolidada com evolução temporal.",
      position: "bottom"
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "🎤 Áudio da Sessão — Novo!",
      text: "Funcionalidade exclusiva da v4.0:<br>• <strong>Ditado por Voz</strong> — transcreve sua fala diretamente nas observações, sem salvar arquivo de áudio<br>• <strong>Gravador de Sessão</strong> — grava amostras de áudio como evidência clínica<br>• Nos cards de cada marco, também há botões individuais de <strong>Ditar</strong> e <strong>Gravar</strong>",
      position: "bottom"
    },
    {
      target: '.master-tab[data-tab="3"]',
      title: "📤 Exportar / Importar",
      text: "Gere relatórios profissionais:<br>• <strong>Planilha Excel</strong> — com abas selecionáveis e senha opcional<br>• <strong>Relatório Clínico PDF</strong> — análise descritiva da avaliação ativa<br>• <strong>Relatório Longitudinal PDF</strong> — evolução temporal com gráficos<br>• <strong>Importar</strong> — carregue dados de um Excel anterior",
      position: "bottom"
    }
  ];

  // ═══════════════════════════════════════════════════════════
  //  ESTADO
  // ═══════════════════════════════════════════════════════════
  let currentStep = -1;
  let overlay = null;
  let tooltip = null;
  let spotlightHole = null;
  let isActive = false;

  // ═══════════════════════════════════════════════════════════
  //  CRIAÇÃO DO OVERLAY
  // ═══════════════════════════════════════════════════════════
  function createOverlay() {
    // Backdrop SVG overlay (com "buraco" transparente)
    overlay = document.createElement("div");
    overlay.className = "tour-overlay";
    overlay.id = "tourOverlay";
    overlay.innerHTML = `
      <svg class="tour-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="tour-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white"/>
            <rect id="tour-hole" x="0" y="0" width="0" height="0" rx="12" fill="black"/>
          </mask>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="rgba(15,23,42,0.72)" mask="url(#tour-mask)"/>
      </svg>
    `;

    // Tooltip container
    tooltip = document.createElement("div");
    tooltip.className = "tour-tooltip";
    tooltip.id = "tourTooltip";
    tooltip.innerHTML = `
      <div class="tour-tooltip-header">
        <span class="tour-step-badge" id="tourStepBadge"></span>
        <button class="tour-close-btn" id="tourCloseBtn" title="Fechar guia" aria-label="Fechar guia">&times;</button>
      </div>
      <h3 class="tour-tooltip-title" id="tourTitle"></h3>
      <p class="tour-tooltip-text" id="tourText"></p>
      <div class="tour-tooltip-footer">
        <div class="tour-progress" id="tourProgress"></div>
        <div class="tour-nav">
          <button class="tour-nav-btn tour-prev-btn" id="tourPrevBtn">← Anterior</button>
          <button class="tour-nav-btn tour-next-btn" id="tourNextBtn">Próximo →</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(tooltip);

    // Event listeners
    document.getElementById("tourCloseBtn").addEventListener("click", stop);
    document.getElementById("tourPrevBtn").addEventListener("click", prevStep);
    document.getElementById("tourNextBtn").addEventListener("click", nextStep);
    overlay.addEventListener("click", stop);

    // ESC to close
    document.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    if (!isActive) return;
    if (e.key === "Escape") stop();
    if (e.key === "ArrowRight" || e.key === "Enter") nextStep();
    if (e.key === "ArrowLeft") prevStep();
  }

  // ═══════════════════════════════════════════════════════════
  //  POSICIONAMENTO DO SPOTLIGHT E TOOLTIP
  // ═══════════════════════════════════════════════════════════
  function positionSpotlight(targetEl) {
    const hole = document.getElementById("tour-hole");
    if (!hole || !targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const padding = 8;

    hole.setAttribute("x", rect.left - padding + window.scrollX);
    hole.setAttribute("y", rect.top - padding + window.scrollY);
    hole.setAttribute("width", rect.width + padding * 2);
    hole.setAttribute("height", rect.height + padding * 2);
  }

  function positionTooltip(targetEl, position) {
    if (!tooltip || !targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const gap = 16;
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;

    let top, left;

    switch (position) {
      case "bottom":
        top = rect.bottom + gap;
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        break;
      case "bottom-right":
        top = rect.bottom + gap;
        left = rect.left;
        break;
      case "bottom-left":
        top = rect.bottom + gap;
        left = rect.right - tooltipRect.width;
        break;
      case "top":
        top = rect.top - tooltipRect.height - gap;
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
        break;
      case "left":
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        left = rect.left - tooltipRect.width - gap;
        break;
      case "right":
        top = rect.top + rect.height / 2 - tooltipRect.height / 2;
        left = rect.right + gap;
        break;
      default:
        top = rect.bottom + gap;
        left = rect.left + rect.width / 2 - tooltipRect.width / 2;
    }

    // Constrain to viewport
    if (left < 12) left = 12;
    if (left + tooltipRect.width > viewW - 12) left = viewW - tooltipRect.width - 12;
    if (top < 12) top = 12;
    if (top + tooltipRect.height > viewH - 12) {
      // flip to top
      top = rect.top - tooltipRect.height - gap;
      if (top < 12) top = 12;
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DO PASSO
  // ═══════════════════════════════════════════════════════════
  function renderStep(index) {
    const step = STEPS[index];
    if (!step) return;

    // Prepare step (e.g., navigate to correct tab)
    if (step.prepareStep) step.prepareStep();

    const targetEl = document.querySelector(step.target);
    if (!targetEl) {
      // Se o elemento não existir, pular para o próximo
      if (index < STEPS.length - 1) {
        currentStep++;
        renderStep(currentStep);
      } else {
        stop();
      }
      return;
    }

    // Scroll target into view
    targetEl.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

    // Wait for scroll to settle
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        positionSpotlight(targetEl);

        // Update tooltip content
        document.getElementById("tourStepBadge").textContent = `${index + 1} / ${STEPS.length}`;
        document.getElementById("tourTitle").textContent = step.title;
        document.getElementById("tourText").innerHTML = step.text;

        // Progress dots
        const progressEl = document.getElementById("tourProgress");
        progressEl.innerHTML = STEPS.map((_, i) =>
          `<span class="tour-dot ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}"></span>`
        ).join("");

        // Button states
        const prevBtn = document.getElementById("tourPrevBtn");
        const nextBtn = document.getElementById("tourNextBtn");
        prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
        nextBtn.textContent = index === STEPS.length - 1 ? "Concluir ✓" : "Próximo →";

        // Position and animate tooltip
        tooltip.classList.remove("tour-tooltip-enter");
        void tooltip.offsetWidth; // force reflow
        tooltip.classList.add("tour-tooltip-enter");
        positionTooltip(targetEl, step.position);
      });
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  CONTROLES DE NAVEGAÇÃO
  // ═══════════════════════════════════════════════════════════
  function nextStep() {
    if (currentStep < STEPS.length - 1) {
      currentStep++;
      renderStep(currentStep);
    } else {
      stop();
    }
  }

  function prevStep() {
    if (currentStep > 0) {
      currentStep--;
      renderStep(currentStep);
    }
  }

  // ═══════════════════════════════════════════════════════════
  //  START / STOP
  // ═══════════════════════════════════════════════════════════
  function start() {
    if (isActive) return;
    isActive = true;
    currentStep = 0;

    // Ensure we're on the assessment tab for the first steps
    const assessTab = document.querySelector('.master-tab[data-tab="0"]');
    if (assessTab && !assessTab.classList.contains("active")) {
      assessTab.click();
    }

    createOverlay();
    document.body.classList.add("tour-active");

    // Small delay to allow CSS transitions
    requestAnimationFrame(() => {
      overlay.classList.add("tour-overlay-visible");
      tooltip.classList.add("tour-tooltip-visible");
      renderStep(currentStep);
    });
  }

  function stop() {
    if (!isActive) return;
    isActive = false;
    currentStep = -1;

    document.body.classList.remove("tour-active");
    document.removeEventListener("keydown", handleKeydown);

    // Animate out
    if (overlay) overlay.classList.remove("tour-overlay-visible");
    if (tooltip) tooltip.classList.remove("tour-tooltip-visible");

    setTimeout(() => {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (tooltip && tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      overlay = null;
      tooltip = null;
    }, 300);

    // Mark tour as seen
    try {
      localStorage.setItem("vbmapp_tour_seen", "true");
    } catch (e) { /* ignore */ }
  }

  // ═══════════════════════════════════════════════════════════
  //  AUTO-SHOW ON FIRST VISIT
  // ═══════════════════════════════════════════════════════════
  function autoShowIfFirstVisit() {
    try {
      if (!localStorage.getItem("vbmapp_tour_seen")) {
        // Delay to let the page render first
        setTimeout(start, 1200);
      }
    } catch (e) { /* ignore */ }
  }

  // ═══════════════════════════════════════════════════════════
  //  RESIZE HANDLER
  // ═══════════════════════════════════════════════════════════
  let resizeTimeout;
  window.addEventListener("resize", () => {
    if (!isActive || currentStep < 0) return;
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => renderStep(currentStep), 150);
  });

  // ═══════════════════════════════════════════════════════════
  //  PUBLIC API
  // ═══════════════════════════════════════════════════════════
  return { start, stop, autoShowIfFirstVisit };
})();
