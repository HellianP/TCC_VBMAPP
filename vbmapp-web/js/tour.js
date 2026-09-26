/**
 * VB-MAPP — Tour Interativo & Roteiro Experimental do TCC
 * v4 — Sem overlay no modo TCC. Apenas tooltip flutuante + borda de destaque.
 *      O fundo permanece totalmente interativo em todos os passos.
 *
 * Modos:
 * 'guide' → Overlay SVG escurecido (tutorial explicativo, sem interação)
 * 'tcc'   → Sem overlay. Tooltip fixo + borda pulsante no elemento alvo.
 */
const TourModule = (() => {
  "use strict";

  const SUS_FORMS_URL = "https://forms.gle/i5X2LPdkXpt9VnrW8";

  // ═══════════════════════════════════════════════════════════
  //  PASSOS: GUIA GERAL ('guide')
  // ═══════════════════════════════════════════════════════════
  const STEPS_GUIDE = [
    {
      target: "#themeToggleBtn",
      title: "🌙 Tema Claro / Escuro",
      text: "Alterne entre o modo claro e escuro para melhor conforto visual durante a aplicação.",
      position: "bottom-right"
    },
    {
      target: ".patient-info",
      title: "👤 Dados do Paciente",
      text: "Insira o <strong>código ou iniciais</strong> do paciente e a <strong>data de nascimento</strong>. A idade cronológica é calculada automaticamente. Os dados ficam salvos localmente no navegador.",
      position: "bottom-left"
    },
    {
      target: "#saveIndicator",
      title: "💾 Indicador de Salvamento",
      text: "Exibe o status do salvamento automático. Todos os dados ficam no <strong>localStorage</strong> do navegador — nada é enviado para a internet.",
      position: "bottom-left"
    },
    {
      target: "#assessmentTabs",
      title: "📑 Abas de Avaliação (1ª a 4ª)",
      text: "Alterne entre as <strong>4 avaliações</strong>. Cada uma tem cor, data, aplicador(a) e escores independentes.",
      position: "bottom"
    },
    {
      target: ".assessment-meta",
      title: "📅 Metadados da Avaliação",
      text: "Registre a <strong>data</strong>, o nome do(a) <strong>aplicador(a)</strong> e a <strong>cor</strong> de identificação desta avaliação.",
      position: "bottom"
    },
    {
      target: "#master-tabs",
      title: "📋 Navegação Principal",
      text: "As 3 áreas do sistema:<br>• <strong>Avaliação Ativa</strong><br>• <strong>Visão Longitudinal</strong><br>• <strong>Exportar / Importar</strong>",
      position: "bottom"
    },
    {
      target: ".mode-toggle",
      title: "⚡ Modo de Preenchimento",
      text: "<strong>Pontuação Rápida</strong> — botões 0, ½ e 1.<br><strong>Checklist Guiado</strong> — pergunta completa + critérios detalhados.",
      position: "right",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Matriz VB-MAPP — Nível 1",
      text: "Grade dos <strong>9 domínios × 5 marcos</strong>. As células se colorem conforme a pontuação.",
      position: "left"
    },
    {
      target: ".chart-container",
      title: "📊 Gráfico de Desempenho",
      text: "Escore por domínio em <strong>Radar</strong> ou <strong>Barras</strong>. Atualiza em tempo real.",
      position: "left"
    },
    {
      target: "#score-card",
      title: "🏆 Escore Total",
      text: "Pontuação acumulada da avaliação ativa, de <strong>0 a 45 pontos</strong>.",
      position: "left"
    },
    {
      target: '.master-tab[data-tab="1"]',
      title: "📈 Visão Longitudinal",
      text: "Compare o progresso entre as 4 avaliações com radares sobrepostos e matriz consolidada.",
      position: "bottom"
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "📤 Exportar / Importar",
      text: "Gere <strong>planilha Excel (.xlsx)</strong>, <strong>relatório PDF</strong> ou importe dados de sessão anterior.",
      position: "bottom"
    }
  ];

  // ═══════════════════════════════════════════════════════════
  //  PASSOS: ROTEIRO TCC ('tcc') — sem overlay, fundo livre
  // ═══════════════════════════════════════════════════════════
  const STEPS_TCC = [
    {
      target: ".patient-info",
      title: "🎯 Atividade 1 · Identificação da Criança",
      text: "👉 <strong>Faça agora:</strong> Digite um código fictício (ex: <code>CRIANCA-01</code>) e selecione uma data de nascimento.<br><br><em>A idade em meses é calculada automaticamente. Nenhum dado sai do seu dispositivo (LGPD).</em>",
      position: "bottom-left",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: '.domain-section[data-domain="mando"]',
      title: "⚡ Atividade 2 · Pontuação Rápida (Mando)",
      text: "👉 <strong>Faça agora:</strong> Clique nos botões <strong>0</strong>, <strong>½</strong> ou <strong>1</strong> para pontuar os marcos 1M a 5M no domínio Mando.<br><br><em>O somatório é atualizado instantaneamente, sem cálculos manuais.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        const quickBtn = document.getElementById("modeQuick");
        if (quickBtn && !quickBtn.classList.contains("active")) quickBtn.click();
        const sec = document.querySelector('.domain-section[data-domain="mando"]');
        if (sec && !sec.classList.contains("open")) {
          sec.querySelector(".domain-header")?.click();
        }
      }
    },
    {
      target: '.domain-section[data-domain="brincar"]',
      title: "⏱️ Atividade 3 · Cronômetro de Observação",
      text: "👉 <strong>Faça agora:</strong> Abra o domínio <strong>Brincar Independente</strong> e clique em <strong>▶ Iniciar</strong> no cronômetro integrado.<br><br><em>Elimina o uso de cronômetro externo durante o atendimento.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        const sec = document.querySelector('.domain-section[data-domain="brincar"]');
        if (sec && !sec.classList.contains("open")) {
          sec.querySelector(".domain-header")?.click();
        }
      }
    },
    {
      target: ".mode-toggle",
      title: "📖 Atividade 4 · Modo Checklist Guiado",
      text: "👉 <strong>Faça agora:</strong> Clique em <strong>📖 Checklist Guiado</strong> e depois abra o domínio <strong>VP / MTS</strong>.<br><br><em>Exibe a pergunta oficial e os critérios de pontuação (1.0 / 0.5 / 0.0) de cada marco.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Atividade 5 · Grade Oficial de 45 Marcos",
      text: "👉 <strong>Faça agora:</strong> Veja como as células refletem as notas. Alterne entre <strong>Recente (Atividade Atual)</strong> e <strong>Protocolo (Todas as Atividades) </strong>.<br><br><em>Pode clicar diretamente na pontuação se preferir.</em>",
      position: "top",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".chart-container",
      title: "📊 Atividade 6 · Gráficos em Tempo Real",
      text: "👉 <strong>Faça agora:</strong> Inspecione o gráfico de <strong>Radar</strong> e alterne para <strong>Barras</strong>.<br><br><em>Útil para devolutivas a responsáveis e reuniões de equipe.</em>",
      position: "top",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: "#assessmentTabs",
      title: "📑 Atividade 7 · Reavaliação (2ª Aplicação)",
      text: "👉 <strong>Faça agora:</strong> Clique na aba <strong>2ª Avaliação</strong> (azul) e insira algumas pontuações simuladas.<br><br><em>O sistema suporta até 4 aplicações com cores distintas.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: '.master-tab[data-tab="1"]',
      title: "📈 Atividade 8 · Visão Longitudinal",
      text: "👉 <strong>Faça agora:</strong> Clique na aba <strong>📊 Visão Longitudinal</strong> e role para ver os radares sobrepostos e gráficos de evolução.",
      position: "bottom",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "📤 Atividade 9 · Exportação Excel e PDF",
      text: "👉 <strong>Faça agora:</strong> Clique na aba <strong>📤 Exportar / Importar</strong> e experimente <strong>Exportar Excel (.xlsx)</strong> e o <strong>Relatório Clínico (PDF)</strong>.",
      position: "bottom",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: ".session-transfer-btns",
      title: "📲 Atividade 10 · Portabilidade e Privacidade",
      text: "👉 <strong>Observe:</strong> Os botões <strong>Gerar QR</strong>, <strong>Importar</strong> e <strong>Resetar</strong> permitem migrar avaliações entre dispositivos — sem conta, login ou nuvem (LGPD).",
      position: "bottom-left",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: "#tourTccStartBtn",
      title: "🎉 Roteiro Concluído!",
      text: `<div class="tour-tcc-success-box">
               <strong>Parabéns!</strong> Você concluiu o roteiro de atividades. Obrigado por testar a aplicação!
             </div>
             <p style="margin-bottom:14px">Agora, por favor, responda às <strong>10 perguntas da Escala SUS</strong> (leva apenas 3 minutos):</p>
             <div style="text-align:center;">
               <a href="${SUS_FORMS_URL}" target="_blank" rel="noopener noreferrer" class="tour-btn-open-sus">
                 📋 Responder Avaliação SUS
               </a>
             </div>`,
      position: "bottom",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  ];

  // ═══════════════════════════════════════════════════════════
  //  ESTADO
  // ═══════════════════════════════════════════════════════════
  let currentMode   = "guide";
  let currentStep   = -1;
  let activeSteps   = STEPS_GUIDE;
  let overlay       = null; // só usado no modo guide
  let tooltip       = null;
  let isActive      = false;
  let highlightedEl = null;
  let rafId         = null;

  // ═══════════════════════════════════════════════════════════
  //  CRIAÇÃO DO OVERLAY (apenas modo guide)
  // ═══════════════════════════════════════════════════════════
  function createGuideOverlay() {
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
    document.body.appendChild(overlay);
    overlay.addEventListener("click", stop);
  }

  // ═══════════════════════════════════════════════════════════
  //  CRIAÇÃO DO TOOLTIP
  // ═══════════════════════════════════════════════════════════
  function createTooltip() {
    tooltip = document.createElement("div");
    tooltip.className = `tour-tooltip ${currentMode === "tcc" ? "tour-theme-tcc" : ""}`;
    tooltip.id = "tourTooltip";
    tooltip.innerHTML = `
      <div class="tour-tooltip-header">
        <span class="tour-step-badge" id="tourStepBadge"></span>
        <button class="tour-close-btn" id="tourCloseBtn" title="Fechar" aria-label="Fechar">&times;</button>
      </div>
      <h3 class="tour-tooltip-title" id="tourTitle"></h3>
      <div class="tour-tooltip-text" id="tourText"></div>
      <div class="tour-tooltip-footer">
        <div class="tour-progress" id="tourProgress"></div>
        <div class="tour-nav">
          <button class="tour-nav-btn tour-prev-btn" id="tourPrevBtn">← Anterior</button>
          <button class="tour-nav-btn tour-next-btn" id="tourNextBtn">Próximo →</button>
        </div>
      </div>
    `;
    document.body.appendChild(tooltip);

    document.getElementById("tourCloseBtn").addEventListener("click", stop);
    document.getElementById("tourPrevBtn").addEventListener("click", prevStep);
    document.getElementById("tourNextBtn").addEventListener("click", nextStep);
    document.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    if (!isActive) return;
    if (e.key === "Escape") stop();
    if (e.key === "ArrowRight") nextStep();
    if (e.key === "ArrowLeft") prevStep();
  }

  // ═══════════════════════════════════════════════════════════
  //  SPOTLIGHT: guide usa SVG mask, tcc só borda de destaque
  // ═══════════════════════════════════════════════════════════
  function applySpotlight(targetEl) {
    if (!targetEl) return;

    if (currentMode === "guide" && overlay) {
      const hole = document.getElementById("tour-hole");
      if (!hole) return;
      const rect = targetEl.getBoundingClientRect();
      const pad  = 10;
      hole.setAttribute("x",      rect.left   - pad + window.scrollX);
      hole.setAttribute("y",      rect.top    - pad + window.scrollY);
      hole.setAttribute("width",  rect.width  + pad * 2);
      hole.setAttribute("height", rect.height + pad * 2);
    }
    // modo TCC: sem overlay, o destaque é só a classe CSS no elemento
  }

  // ═══════════════════════════════════════════════════════════
  //  POSICIONAMENTO DO TOOLTIP — testa candidatos, nunca sai da tela
  // ═══════════════════════════════════════════════════════════
  function applyTooltipPosition(targetEl, preferredPosition) {
    if (!tooltip || !targetEl) return;

    const rect  = targetEl.getBoundingClientRect();
    const tRect = tooltip.getBoundingClientRect();
    const gap   = 14;
    const vp    = window.visualViewport;
    const vw    = vp ? vp.width  : window.innerWidth;
    const vh    = vp ? vp.height : window.innerHeight;

    function calc(pos) {
      switch (pos) {
        case "bottom":      return { top: rect.bottom + gap, left: rect.left + rect.width / 2 - tRect.width / 2 };
        case "bottom-right":return { top: rect.bottom + gap, left: rect.left };
        case "bottom-left": return { top: rect.bottom + gap, left: rect.right - tRect.width };
        case "top":         return { top: rect.top - tRect.height - gap, left: rect.left + rect.width / 2 - tRect.width / 2 };
        case "left":        return { top: rect.top + rect.height / 2 - tRect.height / 2, left: rect.left - tRect.width - gap };
        case "right":       return { top: rect.top + rect.height / 2 - tRect.height / 2, left: rect.right + gap };
        default:            return { top: rect.bottom + gap, left: rect.left + rect.width / 2 - tRect.width / 2 };
      }
    }

    function fits(pos) {
      const { top, left } = calc(pos);
      const cl = Math.max(8, Math.min(left, vw - tRect.width - 8));
      return top >= 8 && top + tRect.height <= vh - 8 && cl === Math.max(8, Math.min(left, vw - tRect.width - 8));
    }

    const order = [preferredPosition, "bottom", "top", "right", "left", "bottom-left", "bottom-right"];
    const bestPos = order.find(fits) || preferredPosition;
    const { top, left } = calc(bestPos);

    tooltip.style.top  = `${Math.max(8, Math.min(top,  vh - tRect.height - 8))}px`;
    tooltip.style.left = `${Math.max(8, Math.min(left, vw - tRect.width  - 8))}px`;
  }

  // ═══════════════════════════════════════════════════════════
  //  RAF LOOP — reposiciona tooltip se o elemento mover
  // ═══════════════════════════════════════════════════════════
  function startTrackingLoop() {
    stopTrackingLoop();
    let lastTop = null, lastLeft = null;

    function tick() {
      if (!isActive || !highlightedEl || !tooltip) { rafId = null; return; }

      const rect = highlightedEl.getBoundingClientRect();
      if (rect.top !== lastTop || rect.left !== lastLeft) {
        applySpotlight(highlightedEl);
        const step = activeSteps[currentStep];
        if (step) applyTooltipPosition(highlightedEl, step.position);
        lastTop  = rect.top;
        lastLeft = rect.left;
      }

      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  function stopTrackingLoop() {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DO PASSO
  // ═══════════════════════════════════════════════════════════
  function renderStep(index) {
    const step = activeSteps[index];
    if (!step) return;

    stopTrackingLoop();

    // Remove destaque anterior
    if (highlightedEl) {
      highlightedEl.classList.remove("tour-active-highlight");
      highlightedEl = null;
    }

    // Prepara a interface (muda aba, abre accordion…)
    if (step.prepareStep) {
      try { step.prepareStep(); } catch (err) { console.warn("prepareStep:", err); }
    }

    // Aguarda DOM estabilizar
    setTimeout(() => {
      const targetEl = document.querySelector(step.target);
      if (!targetEl) {
        if (index < activeSteps.length - 1) { currentStep++; renderStep(currentStep); }
        else { stop(); }
        return;
      }

      // Destaca o elemento
      highlightedEl = targetEl;
      highlightedEl.classList.add("tour-active-highlight");

      // Rola até o elemento
      targetEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });

      // Aguarda scroll terminar, então posiciona
      setTimeout(() => {
        applySpotlight(targetEl);

        // Conteúdo do tooltip
        const badgeLabel = currentMode === "tcc"
          ? `ROTEIRO TCC • ${index + 1}/${activeSteps.length}`
          : `${index + 1} / ${activeSteps.length}`;
        document.getElementById("tourStepBadge").textContent = badgeLabel;
        document.getElementById("tourTitle").textContent     = step.title;
        document.getElementById("tourText").innerHTML        = step.text;

        const progressEl = document.getElementById("tourProgress");
        progressEl.innerHTML = activeSteps.map((_, i) =>
          `<span class="tour-dot ${i === index ? "active" : ""} ${i < index ? "done" : ""}"></span>`
        ).join("");

        document.getElementById("tourPrevBtn").style.visibility = index === 0 ? "hidden" : "visible";
        document.getElementById("tourNextBtn").textContent = index === activeSteps.length - 1 ? "Concluir ✓" : "Próximo →";

        tooltip.classList.remove("tour-tooltip-enter");
        void tooltip.offsetWidth;
        tooltip.classList.add("tour-tooltip-enter");
        applyTooltipPosition(targetEl, step.position);

        startTrackingLoop();
      }, 380);
    }, 120);
  }

  // ═══════════════════════════════════════════════════════════
  //  NAVEGAÇÃO
  // ═══════════════════════════════════════════════════════════
  function nextStep() {
    if (currentStep < activeSteps.length - 1) { currentStep++; renderStep(currentStep); }
    else stop();
  }

  function prevStep() {
    if (currentStep > 0) { currentStep--; renderStep(currentStep); }
  }

  // ═══════════════════════════════════════════════════════════
  //  START / STOP
  // ═══════════════════════════════════════════════════════════
  function start(mode) {
    if (isActive) stop();

    currentMode = mode === "tcc" ? "tcc" : "guide";
    activeSteps = currentMode === "tcc" ? STEPS_TCC : STEPS_GUIDE;
    isActive    = true;
    currentStep = 0;

    // Volta para aba de avaliação
    const tab = document.querySelector('.master-tab[data-tab="0"]');
    if (tab && !tab.classList.contains("active")) tab.click();

    // Cria overlay apenas no modo guide
    if (currentMode === "guide") {
      createGuideOverlay();
      document.body.classList.add("tour-active");
    }

    createTooltip();

    requestAnimationFrame(() => {
      if (overlay) overlay.classList.add("tour-overlay-visible");
      tooltip.classList.add("tour-tooltip-visible");
      renderStep(currentStep);
    });
  }

  function stop() {
    if (!isActive) return;

    stopTrackingLoop();
    isActive    = false;
    currentStep = -1;

    if (highlightedEl) {
      highlightedEl.classList.remove("tour-active-highlight");
      highlightedEl = null;
    }

    document.body.classList.remove("tour-active");
    document.removeEventListener("keydown", handleKeydown);

    if (overlay) overlay.classList.remove("tour-overlay-visible");
    if (tooltip) tooltip.classList.remove("tour-tooltip-visible");

    setTimeout(() => {
      overlay?.parentNode?.removeChild(overlay);
      tooltip?.parentNode?.removeChild(tooltip);
      overlay = null;
      tooltip = null;
    }, 300);

    try {
      if (currentMode === "guide") localStorage.setItem("vbmapp_tour_seen", "true");
    } catch (_) {}
  }

  // ═══════════════════════════════════════════════════════════
  //  AUTO-INÍCIO (URL params ou primeira visita)
  // ═══════════════════════════════════════════════════════════
  function checkAutoStart() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tour") === "tcc" || params.has("tcc")) { setTimeout(() => start("tcc"), 800); return; }
      if (params.get("tour") === "guide")                    { setTimeout(() => start("guide"), 800); return; }
      if (!localStorage.getItem("vbmapp_tour_seen"))          { setTimeout(() => start("guide"), 1200); }
    } catch (_) {}
  }

  // Reposiciona via visualViewport (zoom/pinch em mobile/tablet)
  if (window.visualViewport) {
    const onVPChange = () => {
      if (!isActive || !highlightedEl) return;
      applySpotlight(highlightedEl);
      const step = activeSteps[currentStep];
      if (step) applyTooltipPosition(highlightedEl, step.position);
    };
    window.visualViewport.addEventListener("resize", onVPChange);
    window.visualViewport.addEventListener("scroll", onVPChange);
  }

  return { start, stop, checkAutoStart, autoShowIfFirstVisit: checkAutoStart };
})();
