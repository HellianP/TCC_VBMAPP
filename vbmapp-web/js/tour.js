/**
 * VB-MAPP — Tour Interativo & Roteiro Experimental do TCC
 * Suporta dois modos:
 * 1. Guia Geral de Uso ('guide'): Explica a interface e os componentes de forma panorâmica.
 * 2. Tour TCC ('tcc'): Roteiro estruturado de atividades práticas para o protocolo de validação SUS.
 */
const TourModule = (() => {
  "use strict";

  // ═══════════════════════════════════════════════════════════
  //  PASSOS: GUIA GERAL DE USO ('guide')
  // ═══════════════════════════════════════════════════════════
  const STEPS_GUIDE = [
    {
      target: "#themeToggleBtn",
      title: "🌙 Tema Claro / Escuro",
      text: "Alterne entre o modo claro e escuro para melhor conforto visual durante a aplicação clínica.",
      position: "bottom-right"
    },
    {
      target: ".patient-info",
      title: "👤 Dados da Criança",
      text: "Insira o <strong>código ou iniciais</strong> e a <strong>data de nascimento</strong>. A idade cronológica será calculada automaticamente. Todos os dados permanecem salvos estritamente no seu computador.",
      position: "bottom-left"
    },
    {
      target: "#saveIndicator",
      title: "💾 Indicador de Salvamento",
      text: "Este indicador confirma o salvamento automático. As informações são preservadas no <strong>localStorage</strong> do seu navegador — nada é enviado para servidores externos (em conformidade com a LGPD).",
      position: "bottom-left"
    },
    {
      target: "#assessmentTabs",
      title: "📑 Abas de Avaliação (1ª a 4ª)",
      text: "Alterne entre as <strong>4 avaliações</strong> do protocolo. Cada uma possui sua própria cor oficial, data, aplicador(a) e conjunto de escores independentes.",
      position: "bottom"
    },
    {
      target: ".assessment-meta",
      title: "📅 Metadados da Avaliação",
      text: "Registre a <strong>data da sessão</strong>, o nome do(a) <strong>aplicador(a)</strong> e customize a <strong>cor</strong> de identificação da avaliação na matriz e nos relatórios.",
      position: "bottom"
    },
    {
      target: "#master-tabs",
      title: "📋 Navegação Principal",
      text: "As 3 áreas centrais do sistema:<br>• <strong>Avaliação Ativa</strong> — preenchimento dos 45 marcos<br>• <strong>Visão Longitudinal</strong> — análise comparativa entre aplicações<br>• <strong>Exportar / Importar</strong> — planilhas Excel (.xlsx) e relatórios em PDF",
      position: "bottom"
    },
    {
      target: ".mode-toggle",
      title: "⚡ Modo de Preenchimento",
      text: "<strong>Pontuação Rápida:</strong> botões ágeis 0, ½ e 1.<br><strong>Checklist Guiado:</strong> exibe a pergunta completa e critérios detalhados de cada marco oficial.",
      position: "right",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Matriz Oficial — Nível 1",
      text: "Visualização em grade dos <strong>9 domínios × 5 marcos</strong>. As células se colorem dinamicamente. Alterne entre:<br>• <strong>Recente</strong> — cor da última aplicação<br>• <strong>Protocolo</strong> — marcação histórica combinada",
      position: "left"
    },
    {
      target: ".chart-container",
      title: "📊 Gráficos de Desempenho",
      text: "Visualize o escore consolidado em tempo real nos formatos <strong>Radar</strong> (visão global dos domínios) ou <strong>Barras</strong>.",
      position: "left"
    },
    {
      target: "#score-card",
      title: "🏆 Escore Total do Nível 1",
      text: "Pontuação acumulada instantânea, de <strong>0 a 45 pontos</strong> (9 domínios × 5 marcos de até 1.0 ponto cada).",
      position: "left"
    },
    {
      target: '.master-tab[data-tab="1"]',
      title: "📈 Visão Longitudinal",
      text: "Acesse para comparar até 4 avaliações sucessivas com radares sobrepostos, gráficos de evolução e matriz histórica.",
      position: "bottom"
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "📤 Exportação e Relatórios",
      text: "Gere pastas de trabalho em <strong>Excel (.xlsx)</strong> e emita <strong>Relatórios Clínicos em PDF</strong> formatados sem retrabalho manual.",
      position: "bottom"
    }
  ];

  // ═══════════════════════════════════════════════════════════
  //  PASSOS: ROTEIRO EXPERIMENTAL DO TCC ('tcc')
  // ═══════════════════════════════════════════════════════════
  const STEPS_TCC = [
    {
      target: ".patient-info",
      title: "🎯 Atividade 1: Identificação Anonimizada",
      text: "<strong>Roteiro TCC:</strong> Seja bem-vindo(a) ao teste prático!<br><br><strong>Sua Tarefa:</strong><br>1. Digite um código ou iniciais fictícias no campo (ex: <code>CRIANCA-01</code>).<br>2. Selecione uma data de nascimento.<br><br><em>Observe que a idade cronológica em meses é calculada imediatamente. Nenhum dado de prontuário sai do seu dispositivo (LGPD).</em>",
      position: "bottom-left",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".domain-section:first-child",
      title: "⚡ Atividade 2: Pontuação Rápida (Mando)",
      text: "<strong>Roteiro TCC:</strong> Teste o modo de registro ágil na sessão.<br><br><strong>Sua Tarefa:</strong><br>1. No domínio <strong>Mando</strong>, clique nos botões <strong>0, ½ ou 1</strong> nos primeiros marcos (1M a 5M).<br><br><em>Observe como o somatório do domínio e a pontuação total do Nível 1 são recalculados instantaneamente sem erros manuais!</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        const quickBtn = document.getElementById("modeQuick");
        if (quickBtn && !quickBtn.classList.contains("active")) quickBtn.click();
        const firstSec = document.querySelector('.domain-section');
        if (firstSec && !firstSec.classList.contains("open")) {
          firstSec.querySelector('.domain-header')?.click();
        }
      }
    },
    {
      target: ".domain-section[data-domain='play']",
      title: "⏱️ Atividade 3: Cronômetro de Observação",
      text: "<strong>Roteiro TCC:</strong> Marcos com tempo observacional possuem cronômetro integrado.<br><br><strong>Sua Tarefa:</strong><br>1. Localize o contador embutido no domínio <strong>Brincar Independente</strong> (ou Comportamento Social).<br>2. Clique em <strong>▶ Iniciar</strong> para ver o tempo rodando.<br><br><em>Isso elimina a necessidade de usar o cronômetro do celular ou relógios externos durante o atendimento.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        const playSec = document.querySelector('.domain-section[data-domain="play"]');
        if (playSec && !playSec.classList.contains("open")) {
          playSec.querySelector('.domain-header')?.click();
        }
      }
    },
    {
      target: ".mode-toggle",
      title: "📖 Atividade 4: Modo Checklist Guiado",
      text: "<strong>Roteiro TCC:</strong> Conheça o suporte à decisão clínica.<br><br><strong>Sua Tarefa:</strong><br>1. Clique no botão <strong>📖 Checklist Guiado</strong>.<br>2. Abra o domínio <strong>Pareamento Visual (VP-MTS)</strong>.<br><br><em>Veja como o sistema detalha a pergunta completa e os critérios de pontuação oficiais (1.0, 0.5 e 0.0) para embasar sua decisão.</em>",
      position: "right",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        const vpmtsSec = document.querySelector('.domain-section[data-domain="vpmts"]');
        if (vpmtsSec && !vpmtsSec.classList.contains("open")) {
          vpmtsSec.querySelector('.domain-header')?.click();
        }
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Atividade 5: Grade Oficial de 45 Marcos",
      text: "<strong>Roteiro TCC:</strong> Visualização direta da folha de registro de Sundberg.<br><br><strong>Sua Tarefa:</strong><br>1. Veja como as células da matriz são coloridas de acordo com as notas atribuídas.<br>2. Alterne entre os botões <strong>Recente</strong> e <strong>Protocolo</strong> no topo da grade.<br><br><em>A matriz preserva a identidade visual clássica do protocolo físico para garantir familiaridade aos psicólogos.</em>",
      position: "left",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".chart-container",
      title: "📊 Atividade 6: Gráficos em Tempo Real",
      text: "<strong>Roteiro TCC:</strong> Análise visual imediata do repertório verbal da criança.<br><br><strong>Sua Tarefa:</strong><br>1. Inspecione o gráfico de <strong>Radar</strong> com os 9 domínios.<br>2. Alterne para o formato em <strong>Barras</strong>.<br><br><em>Gera diagnósticos rápidos para reuniões de equipe e devolutivas aos responsáveis sem necessidade de exportação prévia.</em>",
      position: "left",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: "#assessmentTabs",
      title: "📑 Atividade 7: Reavaliação (2ª Aplicação)",
      text: "<strong>Roteiro TCC:</strong> Acompanhamento do desenvolvimento da criança ao longo do tempo.<br><br><strong>Sua Tarefa:</strong><br>1. Clique na aba da <strong>2ª Avaliação</strong> (cor azul).<br>2. Insira algumas pontuações simuladas.<br><br><em>O sistema suporta até 4 avaliações sucessivas, permitindo comparar visualmente a evolução com cores distintas.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: '.master-tab[data-tab="1"]',
      title: "📈 Atividade 8: Painel Longitudinal Comparativo",
      text: "<strong>Roteiro TCC:</strong> Análise comparativa profunda entre aplicações.<br><br><strong>Sua Tarefa:</strong><br>1. Clique na aba superior <strong>Visão Longitudinal</strong>.<br>2. Role a página para conferir os radares sobrepostos e a evolução de ganhos.<br><br><em>Demonstra com clareza matemática a eficácia das intervenções comportamentais aplicadas.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="1"]');
        if (tab) tab.click();
      }
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "📤 Atividade 9: Exportação Excel (.xlsx) e PDF",
      text: "<strong>Roteiro TCC:</strong> Extinção total de digitação duplicada.<br><br><strong>Sua Tarefa:</strong><br>1. Na aba <strong>Exportar / Importar</strong>, clique em <strong>Exportar Excel (.xlsx)</strong>.<br>2. Experimente também o botão <strong>Relatório Clínico (PDF)</strong>.<br><br><em>Gera relatórios prontos para anexar ao prontuário ou enviar à família em segundos.</em>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="2"]');
        if (tab) tab.click();
      }
    },
    {
      target: ".session-transfer-btns",
      title: "📲 Atividade 10: Portabilidade e Privacidade",
      text: "<strong>Roteiro TCC:</strong> Transferência direta entre computador e tablet.<br><br><strong>Sua Tarefa:</strong><br>1. Veja os botões <strong>Gerar QR</strong> e <strong>Importar</strong>.<br><br><em>Permite migrar a avaliação entre dispositivos de forma instantânea sem criar contas, logins ou sincronização em servidores externos.</em>",
      position: "bottom-left",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: "#tourTccStartBtn",
      title: "🎉 Roteiro de Testes Concluído!",
      text: `<div class="tour-tcc-success-box">
              <strong>Excelente trabalho!</strong> Você experimentou todas as funcionalidades avaliadas neste projeto acadêmico da UNIVASF.
             </div>
             <p>Agora você está pronto(a) para responder às 10 perguntas da <strong>Escala de Usabilidade do Sistema (SUS)</strong> no Google Forms:</p>
             <div style="text-align:center; margin-top:14px;">
               <button id="tourOpenSusFormsBtn" class="tour-btn-open-sus">
                 📋 Responder Avaliação SUS no Google Forms
               </button>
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
  let currentMode = "guide"; // 'guide' ou 'tcc'
  let currentStep = -1;
  let activeSteps = STEPS_GUIDE;
  let overlay = null;
  let tooltip = null;
  let isActive = false;
  let highlightedEl = null;

  // ═══════════════════════════════════════════════════════════
  //  CRIAÇÃO DO OVERLAY E TOOLTIP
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
    tooltip.className = `tour-tooltip ${currentMode === "tcc" ? "tour-theme-tcc" : ""}`;
    tooltip.id = "tourTooltip";
    tooltip.innerHTML = `
      <div class="tour-tooltip-header">
        <span class="tour-step-badge" id="tourStepBadge"></span>
        <button class="tour-close-btn" id="tourCloseBtn" title="Fechar roteiro" aria-label="Fechar roteiro">&times;</button>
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

    document.body.appendChild(overlay);
    document.body.appendChild(tooltip);

    // Event listeners
    document.getElementById("tourCloseBtn").addEventListener("click", stop);
    document.getElementById("tourPrevBtn").addEventListener("click", prevStep);
    document.getElementById("tourNextBtn").addEventListener("click", nextStep);

    // No modo TCC, cliques no fundo não fecham o roteiro para não atrapalhar o preenchimento interativo
    overlay.addEventListener("click", (e) => {
      if (currentMode !== "tcc") {
        stop();
      }
    });

    // Atalhos do teclado
    document.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    if (!isActive) return;
    if (e.key === "Escape") stop();
    if (e.key === "ArrowRight" || (e.key === "Enter" && !e.target.matches("input, textarea, button"))) {
      nextStep();
    }
    if (e.key === "ArrowLeft") prevStep();
  }

  // ═══════════════════════════════════════════════════════════
  //  POSICIONAMENTO DO SPOTLIGHT E TOOLTIP
  // ═══════════════════════════════════════════════════════════
  function positionSpotlight(targetEl) {
    const hole = document.getElementById("tour-hole");
    if (!hole || !targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const padding = 10;

    hole.setAttribute("x", rect.left - padding + window.scrollX);
    hole.setAttribute("y", rect.top - padding + window.scrollY);
    hole.setAttribute("width", rect.width + padding * 2);
    hole.setAttribute("height", rect.height + padding * 2);

    // Destaque ativo para permitir clique/interação
    if (highlightedEl && highlightedEl !== targetEl) {
      highlightedEl.classList.remove("tour-active-highlight");
    }
    highlightedEl = targetEl;
    highlightedEl.classList.add("tour-active-highlight");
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

    // Ajusta aos limites da tela
    if (left < 12) left = 12;
    if (left + tooltipRect.width > viewW - 12) left = viewW - tooltipRect.width - 12;
    if (top < 12) top = 12;
    if (top + tooltipRect.height > viewH - 12) {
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
    const step = activeSteps[index];
    if (!step) return;

    // Executa preparação da interface (ex: mudar de aba, abrir accordion)
    if (step.prepareStep) {
      try {
        step.prepareStep();
      } catch (err) {
        console.warn("Erro ao preparar passo do tour:", err);
      }
    }

    const targetEl = document.querySelector(step.target);
    if (!targetEl) {
      // Se o elemento não for encontrado nesta tela, avança para o próximo
      if (index < activeSteps.length - 1) {
        currentStep++;
        renderStep(currentStep);
      } else {
        stop();
      }
      return;
    }

    // Rolagem suave até o elemento
    targetEl.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        positionSpotlight(targetEl);

        // Atualiza textos
        const badgeLabel = currentMode === "tcc" ? `ROTEIRO TCC • ${index + 1} / ${activeSteps.length}` : `${index + 1} / ${activeSteps.length}`;
        document.getElementById("tourStepBadge").textContent = badgeLabel;
        document.getElementById("tourTitle").textContent = step.title;
        document.getElementById("tourText").innerHTML = step.text;

        // Progress dots
        const progressEl = document.getElementById("tourProgress");
        progressEl.innerHTML = activeSteps.map((_, i) =>
          `<span class="tour-dot ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}"></span>`
        ).join("");

        // Botões de navegação
        const prevBtn = document.getElementById("tourPrevBtn");
        const nextBtn = document.getElementById("tourNextBtn");
        prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
        nextBtn.textContent = index === activeSteps.length - 1 ? "Concluir ✓" : "Próximo →";

        // Trata o botão do formulário SUS se for o último passo do Tour TCC
        const susBtn = document.getElementById("tourOpenSusFormsBtn");
        if (susBtn) {
          susBtn.addEventListener("click", handleOpenSusForms);
        }

        // Posiciona o tooltip
        tooltip.classList.remove("tour-tooltip-enter");
        void tooltip.offsetWidth; // force reflow
        tooltip.classList.add("tour-tooltip-enter");
        positionTooltip(targetEl, step.position);
      });
    });
  }

  function handleOpenSusForms(e) {
    if (e) e.preventDefault();
    const storedUrl = localStorage.getItem("vbmapp_sus_forms_url");
    if (storedUrl && storedUrl.startsWith("http")) {
      window.open(storedUrl, "_blank");
      return;
    }

    const userInput = prompt(
      "Cole abaixo o link do Google Forms para responder a avaliação de usabilidade (SUS):",
      "https://docs.google.com/forms/"
    );

    if (userInput && userInput.trim().startsWith("http")) {
      localStorage.setItem("vbmapp_sus_forms_url", userInput.trim());
      window.open(userInput.trim(), "_blank");
    }
  }

  // ═══════════════════════════════════════════════════════════
  //  CONTROLES DE NAVEGAÇÃO
  // ═══════════════════════════════════════════════════════════
  function nextStep() {
    if (currentStep < activeSteps.length - 1) {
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
  function start(mode = "guide") {
    if (isActive) stop();

    currentMode = mode === "tcc" ? "tcc" : "guide";
    activeSteps = currentMode === "tcc" ? STEPS_TCC : STEPS_GUIDE;
    isActive = true;
    currentStep = 0;

    // Garante retorno à aba de Avaliação Ativa
    const assessTab = document.querySelector('.master-tab[data-tab="0"]');
    if (assessTab && !assessTab.classList.contains("active")) {
      assessTab.click();
    }

    createOverlay();
    document.body.classList.add("tour-active");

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

    if (highlightedEl) {
      highlightedEl.classList.remove("tour-active-highlight");
      highlightedEl = null;
    }

    document.body.classList.remove("tour-active");
    document.removeEventListener("keydown", handleKeydown);

    if (overlay) overlay.classList.remove("tour-overlay-visible");
    if (tooltip) tooltip.classList.remove("tour-tooltip-visible");

    setTimeout(() => {
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (tooltip && tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      overlay = null;
      tooltip = null;
    }, 300);

    try {
      if (currentMode === "guide") {
        localStorage.setItem("vbmapp_tour_seen", "true");
      } else {
        localStorage.setItem("vbmapp_tcc_tour_seen", "true");
      }
    } catch (e) { /* ignore */ }
  }

  // ═══════════════════════════════════════════════════════════
  //  AUTO-INÍCIO POR URL OU PRIMEIRA VISITA
  // ═══════════════════════════════════════════════════════════
  function checkAutoStart() {
    try {
      const urlParams = new URLSearchParams(window.location.search);

      // Salva link do Google Forms se enviado via query string: ?sus=https://...
      if (urlParams.has("sus")) {
        const susUrl = urlParams.get("sus");
        if (susUrl) localStorage.setItem("vbmapp_sus_forms_url", susUrl);
      }

      // Início automático se solicitado na URL: ?tour=tcc ou ?tcc=1
      if (urlParams.get("tour") === "tcc" || urlParams.has("tcc")) {
        setTimeout(() => start("tcc"), 800);
        return;
      }

      if (urlParams.get("tour") === "guide") {
        setTimeout(() => start("guide"), 800);
        return;
      }

      // Guia na primeira visita
      if (!localStorage.getItem("vbmapp_tour_seen") && !localStorage.getItem("vbmapp_tcc_tour_seen")) {
        setTimeout(() => start("guide"), 1200);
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
  //  MÉTODOS PÚBLICOS
  // ═══════════════════════════════════════════════════════════
  return {
    start,
    startGuide: () => start("guide"),
    startTcc: () => start("tcc"),
    stop,
    checkAutoStart,
    autoShowIfFirstVisit: checkAutoStart
  };
})();
