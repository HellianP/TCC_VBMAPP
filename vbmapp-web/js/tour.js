/**
 * VB-MAPP — Tour Interativo & Roteiro Experimental do TCC
 * Suporta dois modos:
 * 1. Guia Geral ('guide'): Explica a interface com overlay SVG (visual, sem interação).
 * 2. Tour TCC ('tcc'): Roteiro com 4 painéis de overlay que permitem clicar nos elementos.
 */
const TourModule = (() => {
  "use strict";

  // ── Link direto do Google Forms SUS ──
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
      text: "As 3 áreas principais do sistema:<br>• <strong>Avaliação Ativa</strong> — preenchimento dos marcos<br>• <strong>Visão Longitudinal</strong> — comparação entre avaliações<br>• <strong>Exportar / Importar</strong> — gerar PDF, Excel ou importar dados",
      position: "bottom"
    },
    {
      target: ".mode-toggle",
      title: "⚡ Modo de Preenchimento",
      text: "<strong>Pontuação Rápida</strong> — botões 0, ½ e 1 para preenchimento ágil.<br><strong>Checklist Guiado</strong> — exibe a pergunta completa e critérios detalhados de cada marco, ideal para quem está aprendendo o protocolo.",
      position: "right",
      prepareStep: () => {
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
      title: "📤 Exportar / Importar",
      text: "Gere relatórios profissionais:<br>• <strong>Planilha Excel</strong> — com abas selecionáveis e senha opcional<br>• <strong>Relatório Clínico PDF</strong> — análise descritiva da avaliação ativa<br>• <strong>Relatório Longitudinal PDF</strong> — evolução temporal com gráficos<br>• <strong>Importar</strong> — carregue dados de um Excel anterior",
      position: "bottom"
    }
  ];

  // ═══════════════════════════════════════════════════════════
  //  PASSOS: ROTEIRO EXPERIMENTAL DO TCC ('tcc')
  // ═══════════════════════════════════════════════════════════
  const STEPS_TCC = [
    {
      target: ".patient-info",
      title: "🎯 Atividade 1 · Identificação da Criança",
      text: "Bem-vindo(a) ao roteiro de teste!<br><br>👉 <strong>Faça agora:</strong> Digite um código fictício (ex: <code>CRIANCA-01</code>) e selecione uma data de nascimento qualquer.<br><br><em>A idade cronológica em meses é calculada automaticamente. Nenhum dado sai do seu dispositivo.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom-left",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: '.domain-section[data-domain="mando"]',
      title: "⚡ Atividade 2 · Pontuação Rápida (Mando)",
      text: "👉 <strong>Faça agora:</strong> No domínio <strong>Mando</strong> aberto abaixo, clique nos botões <strong>0</strong>, <strong>½</strong> ou <strong>1</strong> para pontuar os marcos 1M a 5M.<br><br><em>Observe como o somatório do domínio e a pontuação total (canto direito) se atualizam instantaneamente!</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        // Garantir modo rápido
        const quickBtn = document.getElementById("modeQuick");
        if (quickBtn && !quickBtn.classList.contains("active")) quickBtn.click();
        // Abrir domínio Mando
        const sec = document.querySelector('.domain-section[data-domain="mando"]');
        if (sec && !sec.classList.contains("open")) {
          sec.querySelector(".domain-header")?.click();
        }
      }
    },
    {
      target: '.domain-section[data-domain="brincar"]',
      title: "⏱️ Atividade 3 · Cronômetro de Observação",
      text: "Marcos observacionais possuem cronômetro integrado.<br><br>👉 <strong>Faça agora:</strong> No domínio <strong>Brincar Independente</strong>, localize o cronômetro (⏱) e clique em <strong>▶ Iniciar</strong>.<br><br><em>Elimina a necessidade de cronômetro no celular durante o atendimento.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
        // Abrir domínio Brincar
        const sec = document.querySelector('.domain-section[data-domain="brincar"]');
        if (sec && !sec.classList.contains("open")) {
          sec.querySelector(".domain-header")?.click();
        }
      }
    },
    {
      target: ".mode-toggle",
      title: "📖 Atividade 4 · Modo Checklist Guiado",
      text: "👉 <strong>Faça agora:</strong><br>1. Clique no botão <strong>📖 Checklist Guiado</strong> acima.<br>2. Depois abra o domínio <strong>VP / MTS</strong> (Pareamento Visual).<br><br><em>Veja como o sistema detalha a pergunta oficial e os critérios de pontuação (1.0, 0.5 e 0.0) para embasar a decisão.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".matrix-container",
      title: "🧩 Atividade 5 · Grade Oficial de 45 Marcos",
      text: "👉 <strong>Faça agora:</strong><br>1. Role para baixo e veja como as células da matriz foram coloridas.<br>2. Alterne entre os botões <strong>Modo Oficial (Diagonal)</strong> e <strong>Modo Recente (Integral)</strong> no topo da grade.<br><br><em>A matriz preserva a identidade visual clássica do protocolo de Sundberg.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "top",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: ".chart-container",
      title: "📊 Atividade 6 · Gráficos em Tempo Real",
      text: "👉 <strong>Faça agora:</strong><br>1. Inspecione o gráfico de <strong>Radar</strong> com os 9 domínios.<br>2. Alterne para o formato <strong>Barras</strong>.<br><br><em>Útil para devolutivas aos responsáveis e reuniões de equipe multidisciplinar.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "top",
      prepareStep: () => {
        const tab = document.querySelector('.master-tab[data-tab="0"]');
        if (tab && !tab.classList.contains("active")) tab.click();
      }
    },
    {
      target: "#assessmentTabs",
      title: "📑 Atividade 7 · Reavaliação (2ª Aplicação)",
      text: "👉 <strong>Faça agora:</strong><br>1. Clique na aba <strong>2ª Avaliação</strong> (cor azul).<br>2. Insira algumas pontuações simuladas em qualquer domínio.<br><br><em>O sistema suporta até 4 aplicações sucessivas, com cores distintas para acompanhar a evolução.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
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
      text: "👉 <strong>Faça agora:</strong><br>1. Clique na aba <strong>📊 Visão Longitudinal</strong>.<br>2. Role a página para ver radares sobrepostos e gráficos de evolução.<br><br><em>Demonstra a eficácia das intervenções de forma visual e imediata.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: '.master-tab[data-tab="2"]',
      title: "📤 Atividade 9 · Exportação Excel e PDF",
      text: "👉 <strong>Faça agora:</strong><br>1. Clique na aba <strong>📤 Exportar / Importar</strong>.<br>2. Experimente o botão <strong>Exportar Excel (.xlsx)</strong>.<br>3. Experimente também o <strong>Relatório Clínico (PDF)</strong>.<br><br><em>Gera relatórios prontos sem redigitação manual.</em><br><br>Quando terminar, clique em <strong>Próximo →</strong>",
      position: "bottom",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: ".session-transfer-btns",
      title: "📲 Atividade 10 · Portabilidade e Privacidade",
      text: "👉 <strong>Observe:</strong> Os botões <strong>Gerar QR</strong>, <strong>Importar</strong> e <strong>Resetar</strong> permitem migrar avaliações entre dispositivos sem conta, login ou nuvem.<br><br><em>Tudo permanece no navegador do profissional, em total conformidade com a LGPD.</em><br><br>Clique em <strong>Próximo →</strong> para finalizar.",
      position: "bottom-left",
      prepareStep: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    {
      target: "#tourTccStartBtn",
      title: "🎉 Roteiro Concluído!",
      text: `<div class="tour-tcc-success-box">
              <strong>Parabéns!</strong> Você concluiu o roteiro de atividades! Obrigado por testar todas as funcionalidades da aplicação web VB-MAPP.
             </div>
             <p style="margin-bottom:14px">Agora, por favor, responda às <strong>10 perguntas da Escala SUS</strong> no formulário abaixo (leva apenas 3 minutos):</p>
             <div style="text-align:center;">
               <a href="${SUS_FORMS_URL}" target="_blank" rel="noopener noreferrer" class="tour-btn-open-sus" id="tourOpenSusFormsBtn">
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
  let currentMode = "guide";
  let currentStep = -1;
  let activeSteps = STEPS_GUIDE;
  let overlay = null;
  let tooltip = null;
  let isActive = false;
  let highlightedEl = null;

  // ═══════════════════════════════════════════════════════════
  //  CRIAÇÃO DO OVERLAY
  // ═══════════════════════════════════════════════════════════

  /**
   * Modo Guide: overlay SVG com máscara (visual, bloqueia cliques)
   * Modo TCC: 4 painéis div ao redor do elemento (deixa o buraco clicável)
   */
  function createOverlay() {
    if (currentMode === "tcc") {
      createPanelOverlay();
    } else {
      createSvgOverlay();
    }
    createTooltip();
    bindListeners();
  }

  function createSvgOverlay() {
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
  }

  function createPanelOverlay() {
    overlay = document.createElement("div");
    overlay.className = "tour-overlay-panels";
    overlay.id = "tourOverlay";
    // 4 painéis: top, right, bottom, left
    overlay.innerHTML = `
      <div class="tour-panel" id="tourPanelTop"></div>
      <div class="tour-panel" id="tourPanelRight"></div>
      <div class="tour-panel" id="tourPanelBottom"></div>
      <div class="tour-panel" id="tourPanelLeft"></div>
    `;
    document.body.appendChild(overlay);
  }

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
  }

  function bindListeners() {
    document.getElementById("tourCloseBtn").addEventListener("click", stop);
    document.getElementById("tourPrevBtn").addEventListener("click", prevStep);
    document.getElementById("tourNextBtn").addEventListener("click", nextStep);

    // No modo guide, clicar no fundo fecha o tour
    if (currentMode === "guide" && overlay) {
      overlay.addEventListener("click", stop);
    }

    document.addEventListener("keydown", handleKeydown);
  }

  function handleKeydown(e) {
    if (!isActive) return;
    if (e.key === "Escape") stop();
    if (e.key === "ArrowRight") nextStep();
    if (e.key === "ArrowLeft") prevStep();
  }

  // ═══════════════════════════════════════════════════════════
  //  POSICIONAMENTO
  // ═══════════════════════════════════════════════════════════

  function positionSpotlight(targetEl) {
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const pad = 10;

    if (currentMode === "tcc") {
      // 4 painéis ao redor: top, right, bottom, left
      const pTop    = document.getElementById("tourPanelTop");
      const pRight  = document.getElementById("tourPanelRight");
      const pBottom = document.getElementById("tourPanelBottom");
      const pLeft   = document.getElementById("tourPanelLeft");
      if (!pTop) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Top panel: borda superior até acima do elemento
      pTop.style.top      = "0";
      pTop.style.left     = "0";
      pTop.style.width    = vw + "px";
      pTop.style.height   = Math.max(0, rect.top - pad) + "px";

      // Bottom panel: abaixo do elemento até a borda inferior
      pBottom.style.top    = (rect.bottom + pad) + "px";
      pBottom.style.left   = "0";
      pBottom.style.width  = vw + "px";
      pBottom.style.height = Math.max(0, vh - rect.bottom - pad) + "px";

      // Left panel: entre top e bottom, à esquerda do elemento
      pLeft.style.top    = Math.max(0, rect.top - pad) + "px";
      pLeft.style.left   = "0";
      pLeft.style.width  = Math.max(0, rect.left - pad) + "px";
      pLeft.style.height = (rect.height + pad * 2) + "px";

      // Right panel: entre top e bottom, à direita do elemento
      pRight.style.top    = Math.max(0, rect.top - pad) + "px";
      pRight.style.left   = (rect.right + pad) + "px";
      pRight.style.width  = Math.max(0, vw - rect.right - pad) + "px";
      pRight.style.height = (rect.height + pad * 2) + "px";
    } else {
      // SVG mask hole
      const hole = document.getElementById("tour-hole");
      if (!hole) return;
      hole.setAttribute("x", rect.left - pad + window.scrollX);
      hole.setAttribute("y", rect.top - pad + window.scrollY);
      hole.setAttribute("width", rect.width + pad * 2);
      hole.setAttribute("height", rect.height + pad * 2);
    }

    // Adiciona destaque visual ao elemento
    if (highlightedEl && highlightedEl !== targetEl) {
      highlightedEl.classList.remove("tour-active-highlight");
    }
    highlightedEl = targetEl;
    if (currentMode === "tcc") {
      highlightedEl.classList.add("tour-active-highlight");
    }
  }

  function positionTooltip(targetEl, position) {
    if (!tooltip || !targetEl) return;

    const rect = targetEl.getBoundingClientRect();
    const tRect = tooltip.getBoundingClientRect();
    const gap = 16;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let top, left;

    switch (position) {
      case "bottom":
        top  = rect.bottom + gap;
        left = rect.left + rect.width / 2 - tRect.width / 2;
        break;
      case "bottom-right":
        top  = rect.bottom + gap;
        left = rect.left;
        break;
      case "bottom-left":
        top  = rect.bottom + gap;
        left = rect.right - tRect.width;
        break;
      case "top":
        top  = rect.top - tRect.height - gap;
        left = rect.left + rect.width / 2 - tRect.width / 2;
        break;
      case "left":
        top  = rect.top + rect.height / 2 - tRect.height / 2;
        left = rect.left - tRect.width - gap;
        break;
      case "right":
        top  = rect.top + rect.height / 2 - tRect.height / 2;
        left = rect.right + gap;
        break;
      default:
        top  = rect.bottom + gap;
        left = rect.left + rect.width / 2 - tRect.width / 2;
    }

    // Ajusta se sair da tela horizontalmente
    if (left < 12) left = 12;
    if (left + tRect.width > vw - 12) left = vw - tRect.width - 12;

    // Ajusta se sair da tela verticalmente
    if (top + tRect.height > vh - 12) {
      // Tenta posicionar acima do elemento
      top = rect.top - tRect.height - gap;
    }
    if (top < 12) top = 12;

    tooltip.style.top  = `${top}px`;
    tooltip.style.left = `${left}px`;
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DO PASSO
  // ═══════════════════════════════════════════════════════════
  function renderStep(index) {
    const step = activeSteps[index];
    if (!step) return;

    // Preparação: muda aba, abre accordion, etc.
    if (step.prepareStep) {
      try { step.prepareStep(); } catch (err) { console.warn("Tour prepareStep:", err); }
    }

    // Aguarda DOM se a prepareStep mudou conteúdo
    setTimeout(() => {
      const targetEl = document.querySelector(step.target);
      if (!targetEl) {
        // Elemento não encontrado — pula
        if (index < activeSteps.length - 1) {
          currentStep++;
          renderStep(currentStep);
        } else {
          stop();
        }
        return;
      }

      // Rola até o elemento
      targetEl.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

      // Aguarda scroll e renderização
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          positionSpotlight(targetEl);

          // Atualiza conteúdo do tooltip
          const badgeLabel = currentMode === "tcc"
            ? `ROTEIRO TCC • ${index + 1}/${activeSteps.length}`
            : `${index + 1} / ${activeSteps.length}`;
          document.getElementById("tourStepBadge").textContent = badgeLabel;
          document.getElementById("tourTitle").textContent = step.title;
          document.getElementById("tourText").innerHTML = step.text;

          // Progress dots
          const progressEl = document.getElementById("tourProgress");
          progressEl.innerHTML = activeSteps.map((_, i) =>
            `<span class="tour-dot ${i === index ? 'active' : ''} ${i < index ? 'done' : ''}"></span>`
          ).join("");

          // Botões
          const prevBtn = document.getElementById("tourPrevBtn");
          const nextBtn = document.getElementById("tourNextBtn");
          prevBtn.style.visibility = index === 0 ? "hidden" : "visible";
          nextBtn.textContent = index === activeSteps.length - 1 ? "Concluir ✓" : "Próximo →";

          // Animação de entrada do tooltip
          tooltip.classList.remove("tour-tooltip-enter");
          void tooltip.offsetWidth;
          tooltip.classList.add("tour-tooltip-enter");
          positionTooltip(targetEl, step.position);
        });
      });
    }, 120);
  }

  // ═══════════════════════════════════════════════════════════
  //  NAVEGAÇÃO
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

    currentMode  = mode === "tcc" ? "tcc" : "guide";
    activeSteps  = currentMode === "tcc" ? STEPS_TCC : STEPS_GUIDE;
    isActive     = true;
    currentStep  = 0;

    // Volta para aba de avaliação
    const assessTab = document.querySelector('.master-tab[data-tab="0"]');
    if (assessTab && !assessTab.classList.contains("active")) assessTab.click();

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
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (tooltip && tooltip.parentNode) tooltip.parentNode.removeChild(tooltip);
      overlay = null;
      tooltip = null;
    }, 300);

    try {
      if (currentMode === "guide") {
        localStorage.setItem("vbmapp_tour_seen", "true");
      }
    } catch (e) { /* ignore */ }
  }

  // ═══════════════════════════════════════════════════════════
  //  AUTO-INÍCIO
  // ═══════════════════════════════════════════════════════════
  function checkAutoStart() {
    try {
      const params = new URLSearchParams(window.location.search);

      if (params.get("tour") === "tcc" || params.has("tcc")) {
        setTimeout(() => start("tcc"), 800);
        return;
      }
      if (params.get("tour") === "guide") {
        setTimeout(() => start("guide"), 800);
        return;
      }

      // Primeira visita → guia geral
      if (!localStorage.getItem("vbmapp_tour_seen")) {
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
  //  API PÚBLICA
  // ═══════════════════════════════════════════════════════════
  return {
    start,
    stop,
    checkAutoStart,
    autoShowIfFirstVisit: checkAutoStart
  };
})();
