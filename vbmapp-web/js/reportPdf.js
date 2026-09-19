/**
 * VB-MAPP 3 Níveis — Relatório Clínico em PDF (jsPDF)
 * Gera documento PDF determinístico com gráfico embutido,
 * quadro resumo, listas de habilidades e criptografia opcional.
 */

const ReportPdfModule = (() => {
  "use strict";

  // ═══════════════════════════════════════════════════════════
  //  CONSTANTES
  // ═══════════════════════════════════════════════════════════
  const PAGE_WIDTH = 210; // A4 mm
  const PAGE_HEIGHT = 297;
  const MARGIN_LEFT = 18;
  const MARGIN_RIGHT = 18;
  const MARGIN_TOP = 18;
  const MARGIN_BOTTOM = 20;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;
  const LINE_HEIGHT = 5.5;
  const FONT_NORMAL = 9;
  const FONT_SMALL = 7.5;
  const FONT_TINY = 6.5;
  const FONT_TITLE = 14;
  const FONT_SUBTITLE = 11;
  const FONT_SECTION = 10;

  const COLOR_PRIMARY = [15, 23, 42];     // #0f172a
  const COLOR_SECONDARY = [71, 85, 105];   // #475569
  const COLOR_ACCENT = [99, 102, 241];     // #6366f1
  const COLOR_SUCCESS = [16, 185, 129];    // #10b981
  const COLOR_GREEN = [16, 185, 129];      // #10b981
  const COLOR_WARNING = [245, 158, 11];    // #f59e0b
  const COLOR_DANGER = [239, 68, 68];      // #ef4444
  const COLOR_RED = [239, 68, 68];         // #ef4444
  const COLOR_LIGHT = [241, 245, 249];     // #f1f5f9
  const COLOR_BORDER = [226, 232, 240];    // #e2e8f0
  const COLOR_WHITE = [255, 255, 255];

  const FOOTER_TEXT = "Este documento apresenta a consolidação descritiva objetiva dos marcos avaliados segundo o protocolo VB-MAPP (Sundberg, 2014) e tem caráter estritamente documental, não substituindo o laudo ou julgamento clínico do profissional responsável.";

  // ═══════════════════════════════════════════════════════════
  //  HELPERS
  // ═══════════════════════════════════════════════════════════
  function calcAge(birthDate) {
    if (!birthDate) return "—";
    const birth = new Date(birthDate);
    const now = new Date();
    if (isNaN(birth.getTime())) return "—";
    let months = (now.getFullYear() - birth.getFullYear()) * 12 +
                 (now.getMonth() - birth.getMonth());
    if (now.getDate() < birth.getDate()) months--;
    if (months < 0) months = 0;
    const years = Math.floor(months / 12);
    const rem = months % 12;
    if (years > 0) return `${years}a ${rem}m`;
    return `${months}m`;
  }

  function formatDateTime() {
    const now = new Date();
    return now.toLocaleString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit"
    });
  }

  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? [
      parseInt(result[1], 16),
      parseInt(result[2], 16),
      parseInt(result[3], 16)
    ] : [0, 0, 0];
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DE UMA AVALIAÇÃO INDIVIDUAL NO PDF
  // ═══════════════════════════════════════════════════════════
  function renderSingleEvaluation(doc, state, evalIndex, isFirstEval, timerData = {}) {
    const assess = state.assessments[evalIndex];
    const evalLabels = ["1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação"];

    // ── Página de separação para avaliações após a primeira ──
    if (!isFirstEval) {
      addFooterNote(doc);
      doc.addPage();
    }

    let y = MARGIN_TOP;

    // ── CABEÇALHO ──────────────────────────────────
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, PAGE_WIDTH, 42, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TITLE);
    doc.setTextColor(...COLOR_WHITE);
    doc.text("Relatório de Acompanhamento do Desenvolvimento", PAGE_WIDTH / 2, 14, { align: "center" });

    doc.setFontSize(FONT_SUBTITLE);
    doc.setTextColor(...COLOR_LIGHT);
    doc.text("VB-MAPP — 3 Níveis (0–48 meses)", PAGE_WIDTH / 2, 22, { align: "center" });

    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(200, 210, 225);
    const metaLine = `${evalLabels[evalIndex]} | Emitido em: ${formatDateTime()}`;
    doc.text(metaLine, PAGE_WIDTH / 2, 30, { align: "center" });

    const accentColor = hexToRgb(assess.color);
    doc.setFillColor(...accentColor);
    doc.rect(0, 38, PAGE_WIDTH, 4, "F");

    y = 50;

    // ── DADOS DO PACIENTE ──────────────────────────
    doc.setFillColor(...COLOR_LIGHT);
    doc.roundedRect(MARGIN_LEFT, y, CONTENT_WIDTH, 26, 2, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(...COLOR_SECONDARY);

    const patient = state.patient || {};
    const col1 = MARGIN_LEFT + 4;
    const col2 = MARGIN_LEFT + CONTENT_WIDTH / 2 + 4;

    doc.text("Criança / Código:", col1, y + 7);
    doc.text("Data de Nascimento:", col1, y + 14);
    doc.text("Data da Avaliação:", col2, y + 7);
    doc.text("Aplicador(a):", col2, y + 14);
    doc.text("Idade:", col1, y + 21);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(patient.code || "—", col1 + 38, y + 7);
    doc.text(patient.birthDate || "—", col1 + 42, y + 14);
    doc.text(assess.date || "—", col2 + 38, y + 7);
    doc.text(assess.evaluator || "—", col2 + 28, y + 14);
    doc.text(calcAge(patient.birthDate), col1 + 15, y + 21);

    y += 32;

    // ── GRÁFICOS EMBUTIDOS (RADAR & BARRAS LADO A LADO) ──
    try {
      const { radarImage, barImage } = ChartModule.generateBothChartsImages(assess.scores, assess.color);
      const halfWidth = (CONTENT_WIDTH - 6) / 2;
      const chartBoxHeight = 64;

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.3);

      doc.roundedRect(MARGIN_LEFT, y, halfWidth, chartBoxHeight, 2, 2, "S");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_TINY);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text("Radar de Habilidades (Equilíbrio de Repertório)", MARGIN_LEFT + 4, y + 5);

      if (radarImage) {
        doc.addImage(radarImage, "PNG", MARGIN_LEFT + 2, y + 7, halfWidth - 4, chartBoxHeight - 9);
      }

      const xCol2 = MARGIN_LEFT + halfWidth + 6;
      doc.roundedRect(xCol2, y, halfWidth, chartBoxHeight, 2, 2, "S");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_TINY);
      doc.setTextColor(...COLOR_ACCENT);
      doc.text("Escore por Domínio (0 a 5 Pontos)", xCol2 + 4, y + 5);

      if (barImage) {
        doc.addImage(barImage, "PNG", xCol2 + 2, y + 7, halfWidth - 4, chartBoxHeight - 9);
      }

      y += chartBoxHeight + 6;
    } catch (e) {
      console.warn("Erro ao gerar imagens dos gráficos para o PDF:", e);
      try {
        const chartInstance = ChartModule.getChartInstance();
        if (chartInstance) {
          const chartImage = chartInstance.toBase64Image("image/png", 1.0);
          if (chartImage) {
            doc.roundedRect(MARGIN_LEFT, y, CONTENT_WIDTH, 65, 2, 2, "S");
            doc.addImage(chartImage, "PNG", MARGIN_LEFT + 15, y + 6, CONTENT_WIDTH - 30, 52);
            y += 70;
          }
        }
      } catch (err) { /* ignore */ }
    }

    // ── QUADRO RESUMO DE PONTUAÇÃO ──────────────────
    y = checkPageBreak(doc, y, 50);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SECTION);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text("Quadro Resumo de Pontuação", MARGIN_LEFT, y);
    y += 3;

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(...COLOR_WHITE);

    const colWidths = [40, 22, 22, 22, 22, 22, 24];
    const colHeaders = ["Domínio", "1M", "2M", "3M", "4M", "5M", "Total"];
    let cx = MARGIN_LEFT + 2;
    colHeaders.forEach((h, i) => {
      doc.text(h, cx + (i === 0 ? 0 : colWidths[i] / 2), y + 5, { align: i === 0 ? "left" : "center" });
      cx += colWidths[i];
    });
    y += 7;

    let globalTotal = 0;
    VB_MAPP_DOMAINS.forEach((domain, di) => {
      const isEven = di % 2 === 0;
      if (isEven) {
        doc.setFillColor(248, 250, 252);
        doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6.5, "F");
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_SMALL);
      const domColor = hexToRgb(domain.color);
      doc.setTextColor(...domColor);
      let rx = MARGIN_LEFT + 2;
      doc.text(domain.name, rx, y + 4.5);
      rx += colWidths[0];

      doc.setFont("helvetica", "normal");
      doc.setTextColor(...COLOR_PRIMARY);
      let domainTotal = 0;

      for (let m = 1; m <= 5; m++) {
        const mid = `${domain.key}_${m}m`;
        const score = assess.scores[mid];
        const scoreText = (score !== undefined && score !== null) ? score.toFixed(1) : "—";
        if (score !== undefined && score !== null) domainTotal += score;
        doc.text(scoreText, rx + colWidths[m] / 2, y + 4.5, { align: "center" });
        rx += colWidths[m];
      }

      globalTotal += domainTotal;
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...COLOR_ACCENT);
      doc.text(domainTotal.toFixed(1), rx + colWidths[6] / 2, y + 4.5, { align: "center" });

      y += 6.5;
    });

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_NORMAL);
    doc.setTextColor(...COLOR_WHITE);
    doc.text("ESCORE GLOBAL", MARGIN_LEFT + 2, y + 5);
    doc.text(`${globalTotal.toFixed(1)} / 170.0`, MARGIN_LEFT + CONTENT_WIDTH - 4, y + 5, { align: "right" });

    y += 14;

    // ── HABILIDADES POR NÍVEL ──────────────────────
    const acquired = [];
    const emerging = [];
    const unacquired = [];

    VBMAPP_ALL_MILESTONES.forEach(milestone => {
      const score = assess.scores[milestone.id];
      const domain = getDomainMeta(milestone.domain);
      const entry = { milestone, domain, score };

      if (score === 1) acquired.push(entry);
      else if (score === 0.5) emerging.push(entry);
      else unacquired.push(entry);
    });

    y = checkPageBreak(doc, y, 20);
    y = renderSkillSection(doc, y, "Marcos Plenamente Adquiridos (1.0 pt)", acquired, "acquired", COLOR_SUCCESS);

    y = checkPageBreak(doc, y, 20);
    y = renderSkillSection(doc, y, "Marcos Emergentes (0.5 pt)", emerging, "emerging", COLOR_WARNING);

    y = checkPageBreak(doc, y, 20);
    y = renderSkillSection(doc, y, "Marcos em Fase de Aquisição (0.0 pt)", unacquired, "unacquired", COLOR_DANGER);

    // ── OBSERVAÇÕES CLÍNICAS ──────────────────────
    const notesEntries = [];
    VBMAPP_ALL_MILESTONES.forEach(milestone => {
      const note = assess.notes[milestone.id];
      if (note && note.trim()) {
        const domain = getDomainMeta(milestone.domain);
        notesEntries.push({ milestone, domain, note: note.trim() });
      }
    });

    if (notesEntries.length > 0) {
      y = checkPageBreak(doc, y, 20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_SECTION);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text("Observações Clínicas e Exemplares", MARGIN_LEFT, y);
      y += 2;

      doc.setDrawColor(...COLOR_ACCENT);
      doc.setLineWidth(0.5);
      doc.line(MARGIN_LEFT, y, MARGIN_LEFT + 60, y);
      y += 5;

      notesEntries.forEach(entry => {
        y = checkPageBreak(doc, y, 14);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(FONT_SMALL);
        const domColor = hexToRgb(entry.domain.color);
        doc.setTextColor(...domColor);
        doc.text(`${entry.domain.abbr} ${entry.milestone.number}M`, MARGIN_LEFT + 2, y);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(...COLOR_PRIMARY);
        doc.text(`— ${entry.milestone.title}`, MARGIN_LEFT + 20, y);
        y += 4.5;

        doc.setFont("helvetica", "italic");
        doc.setFontSize(FONT_SMALL);
        doc.setTextColor(...COLOR_SECONDARY);
        const noteLines = doc.splitTextToSize(entry.note, CONTENT_WIDTH - 6);
        noteLines.forEach(line => {
          y = checkPageBreak(doc, y, 6);
          doc.text(line, MARGIN_LEFT + 4, y);
          y += 4;
        });
        y += 2;
      });
    }

    // ── REGISTROS DE OBSERVAÇÃO CRONOMETRADA (TIMERS) ───────────
    const timedEntries = [];
    VBMAPP_ALL_MILESTONES.forEach(milestone => {
      if (milestone.toTime) {
        const t = (timerData && timerData[milestone.id]) ? timerData[milestone.id] : null;
        const elapsed = t ? Math.max(0, t.elapsed || 0) : 0;
        const remaining = t ? Math.max(0, t.remaining || 0) : null;
        const score = assess.scores[milestone.id];
        timedEntries.push({
          milestone,
          domain: getDomainMeta(milestone.domain),
          toTime: milestone.toTime,
          elapsed,
          remaining,
          total: t ? t.total : 0,
          score,
          wasTimed: elapsed > 0
        });
      }
    });

    if (timedEntries.length > 0) {
      y = checkPageBreak(doc, y, 25);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_SECTION);
      doc.setTextColor(...COLOR_PRIMARY);
      doc.text("Registros de Observação Cronometrada", MARGIN_LEFT, y);
      y += 2;

      doc.setDrawColor(...COLOR_ACCENT);
      doc.setLineWidth(0.5);
      doc.line(MARGIN_LEFT, y, MARGIN_LEFT + 60, y);
      y += 5;

      // Cabeçalho da Tabela
      y = checkPageBreak(doc, y, 14);
      const colMarcoW = 28;
      const colHabW = 62;
      const colPrevistoW = 26;
      const colRegW = 28;
      const colStatusW = 30;

      doc.setFillColor(...COLOR_LIGHT);
      doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6.5, "F");
      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.2);
      doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6.5, "S");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_TINY);
      doc.setTextColor(...COLOR_PRIMARY);

      let hx = MARGIN_LEFT + 2;
      doc.text("MARCO", hx, y + 4.5);
      hx += colMarcoW;
      doc.text("HABILIDADE / CRITÉRIO", hx, y + 4.5);
      hx += colHabW;
      doc.text("PREVISTO", hx + colPrevistoW / 2, y + 4.5, { align: "center" });
      hx += colPrevistoW;
      doc.text("REGISTRADO", hx + colRegW / 2, y + 4.5, { align: "center" });
      hx += colRegW;
      doc.text("STATUS", hx + colStatusW / 2, y + 4.5, { align: "center" });

      y += 6.5;

      timedEntries.forEach(entry => {
        let regTimeStr = "—";
        let statusStr = "Não acionado";
        let statusRgb = COLOR_SECONDARY;

        if (entry.wasTimed) {
          const m = Math.floor(entry.elapsed / 60);
          const s = Math.floor(entry.elapsed % 60);
          regTimeStr = s === 0 ? `${m} min` : `${m}m ${s.toString().padStart(2, "0")}s`;

          if (entry.remaining !== null && entry.remaining <= 0) {
            statusStr = "✓ Concluído";
            statusRgb = COLOR_SUCCESS;
          } else {
            statusStr = "⏱ Parcial";
            statusRgb = COLOR_WARNING;
          }
        }

        const titleLines = doc.splitTextToSize(entry.milestone.title, colHabW - 4);
        const rowHeight = Math.max(7, titleLines.length * 3.8 + 2.5);

        y = checkPageBreak(doc, y, rowHeight + 2);

        // Fundo com destaque suave se o cronômetro foi acionado no navegador
        if (entry.wasTimed) {
          doc.setFillColor(245, 247, 255);
          doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, rowHeight, "F");
        }

        doc.setDrawColor(...COLOR_BORDER);
        doc.setLineWidth(0.15);
        doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, rowHeight, "S");

        // Marco e Domínio
        let rx = MARGIN_LEFT + 2;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(FONT_TINY);
        const domColor = hexToRgb(entry.domain.color);
        doc.setTextColor(...domColor);
        doc.text(`${entry.domain.abbr} ${entry.milestone.number}M`, rx, y + 4.2);

        // Título / Habilidade
        rx += colMarcoW;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...COLOR_PRIMARY);
        titleLines.forEach((tLine, idx) => {
          doc.text(tLine, rx, y + 4.2 + (idx * 3.8));
        });

        // Tempo Previsto
        rx += colHabW;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...COLOR_SECONDARY);
        doc.text(entry.toTime, rx + colPrevistoW / 2, y + 4.2, { align: "center" });

        // Tempo Registrado no Navegador
        rx += colPrevistoW;
        if (entry.wasTimed) {
          doc.setFont("helvetica", "bold");
          doc.setTextColor(...COLOR_PRIMARY);
        } else {
          doc.setFont("helvetica", "normal");
          doc.setTextColor(...COLOR_SECONDARY);
        }
        doc.text(regTimeStr, rx + colRegW / 2, y + 4.2, { align: "center" });

        // Status
        rx += colRegW;
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...statusRgb);
        doc.text(statusStr, rx + colStatusW / 2, y + 4.2, { align: "center" });

        y += rowHeight;
      });
      y += 4;
    }

    return y;
  }

  // ═══════════════════════════════════════════════════════════
  //  PDF BUILDER (suporta múltiplas avaliações)
  // ═══════════════════════════════════════════════════════════
  function generatePdfReport(state, options = {}) {
    // Suporta tanto evalIndex (legado) quanto evalIndices (novo)
    let evalIndices;
    if (Array.isArray(options.evalIndices) && options.evalIndices.length > 0) {
      evalIndices = options.evalIndices;
    } else {
      const idx = options.evalIndex !== undefined ? options.evalIndex : 0;
      evalIndices = [idx];
    }

    const { password = "", timerData = {} } = options;

    // Create jsPDF instance with optional encryption
    const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!jsPDFClass) {
      throw new Error("Biblioteca jsPDF não carregada. Verifique sua conexão com a internet.");
    }

    const pdfOptions = {
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    };

    if (password) {
      pdfOptions.encryption = {
        userPassword: password,
        ownerPassword: password,
        userPermissions: ["print"]
      };
    }

    const doc = new jsPDFClass(pdfOptions);

    // Gerar seção para cada avaliação selecionada
    evalIndices.forEach((evalIdx, i) => {
      renderSingleEvaluation(doc, state, evalIdx, i === 0, timerData);
    });

    // ── NOTA DE RODAPÉ (última página) ──────────────────────────
    addFooterNote(doc);

    // ── SALVAR ──────────────────────────
    const patient = state.patient || {};
    const patientCode = patient.code || "vbmapp";
    const dateStr = new Date().toISOString().slice(0, 10);
    const evalSuffix = evalIndices.length === 1
      ? `_Aval${evalIndices[0] + 1}`
      : `_Aval${evalIndices.map(i => i + 1).join("-")}`;
    const filename = `Relatorio_VBMAPP_${patientCode}${evalSuffix}_${dateStr}.pdf`;
    doc.save(filename);

    return filename;
  }

  // ═══════════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DE SEÇÃO DE HABILIDADES
  // ═══════════════════════════════════════════════════════════
  function renderSkillSection(doc, y, title, entries, type, color) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SECTION);
    doc.setTextColor(...color);
    doc.text(title, MARGIN_LEFT, y);
    y += 2;

    doc.setDrawColor(...color);
    doc.setLineWidth(0.5);
    doc.line(MARGIN_LEFT, y, MARGIN_LEFT + 60, y);
    y += 5;

    if (entries.length === 0) {
      doc.setFont("helvetica", "italic");
      doc.setFontSize(FONT_SMALL);
      doc.setTextColor(...COLOR_SECONDARY);
      doc.text("Nenhum marco neste nível.", MARGIN_LEFT + 4, y);
      y += 8;
      return y;
    }

    entries.forEach(entry => {
      y = checkPageBreak(doc, y, 12);

      // Bullet
      doc.setFillColor(...color);
      doc.circle(MARGIN_LEFT + 3, y - 1.2, 1, "F");

      // Domain + Marco
      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_SMALL);
      const domColor = hexToRgb(entry.domain.color);
      doc.setTextColor(...domColor);
      doc.text(`${entry.domain.abbr} ${entry.milestone.number}M`, MARGIN_LEFT + 6, y);

      // Report text
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...COLOR_PRIMARY);
      const reportText = entry.milestone.reportText[type] || entry.milestone.title;
      const lines = doc.splitTextToSize(reportText, CONTENT_WIDTH - 30);
      doc.text(lines[0], MARGIN_LEFT + 24, y);
      y += 4;

      for (let i = 1; i < lines.length; i++) {
        y = checkPageBreak(doc, y, 5);
        doc.text(lines[i], MARGIN_LEFT + 24, y);
        y += 4;
      }
      y += 1.5;
    });

    y += 3;
    return y;
  }

  // ═══════════════════════════════════════════════════════════
  //  PAGE BREAK CHECK
  // ═══════════════════════════════════════════════════════════
  function checkPageBreak(doc, y, needed) {
    if (y + needed > PAGE_HEIGHT - MARGIN_BOTTOM) {
      addFooterNote(doc);
      doc.addPage();
      y = MARGIN_TOP;
    }
    return y;
  }

  // ═══════════════════════════════════════════════════════════
  //  RELATÓRIO CLÍNICO LONGITUDINAL EM PDF
  // ═══════════════════════════════════════════════════════════
  function generateLongitudinalPdfReport(state, options = {}) {
    const { password = "" } = options;

    const jsPDFClass = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!jsPDFClass) {
      throw new Error("Biblioteca jsPDF não carregada. Verifique sua conexão com a internet.");
    }

    const pdfOptions = {
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    };

    if (password) {
      pdfOptions.encryption = {
        userPassword: password,
        ownerPassword: password,
        userPermissions: ["print"]
      };
    }

    const doc = new jsPDFClass(pdfOptions);
    let y = MARGIN_TOP;

    // ── CABEÇALHO PÁGINA 1 ──
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, PAGE_WIDTH, 42, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TITLE);
    doc.setTextColor(...COLOR_WHITE);
    doc.text("Relatório de Acompanhamento Longitudinal", PAGE_WIDTH / 2, 14, { align: "center" });

    doc.setFontSize(FONT_SUBTITLE);
    doc.setTextColor(...COLOR_LIGHT);
    doc.text("VB-MAPP — 3 Níveis (Evolução da 1ª à 4ª Avaliação)", PAGE_WIDTH / 2, 22, { align: "center" });

    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(200, 210, 225);
    doc.text(`Análise Comparativa Temporal | Emitido em: ${formatDateTime()}`, PAGE_WIDTH / 2, 30, { align: "center" });

    // Barra de cores das 4 avaliações
    const quarter = PAGE_WIDTH / 4;
    const evalColors = [
      hexToRgb(state.assessments[0]?.color || "#FACC15"),
      hexToRgb(state.assessments[1]?.color || "#38BDF8"),
      hexToRgb(state.assessments[2]?.color || "#FB923C"),
      hexToRgb(state.assessments[3]?.color || "#4ADE80")
    ];
    evalColors.forEach((col, ci) => {
      doc.setFillColor(...col);
      doc.rect(ci * quarter, 38, quarter, 4, "F");
    });

    y = 48;

    // ── DADOS DO PACIENTE ──
    doc.setFillColor(...COLOR_LIGHT);
    doc.roundedRect(MARGIN_LEFT, y, CONTENT_WIDTH, 18, 2, 2, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(...COLOR_SECONDARY);

    const patient = state.patient || {};
    const c1 = MARGIN_LEFT + 4;
    const c2 = MARGIN_LEFT + (CONTENT_WIDTH / 3) + 4;
    const c3 = MARGIN_LEFT + (2 * CONTENT_WIDTH / 3) + 4;

    doc.text("Criança / Código:", c1, y + 7);
    doc.text("Data de Nascimento:", c2, y + 7);
    doc.text("Idade Atual:", c3, y + 7);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text(patient.code || "—", c1 + 36, y + 7);
    doc.text(patient.birthDate || "—", c2 + 40, y + 7);
    doc.text(calcAge(patient.birthDate), c3 + 24, y + 7);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_SECONDARY);
    doc.text("Protocolo Verbal Behavior Milestones Assessment and Placement Program (Sundberg, 2014)", c1, y + 14);

    y += 24;

    // ── TABELA COMPARATIVA DE EVOLUÇÃO (CARDS/DELTAS) ──
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SECTION);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text("Resumo Evolutivo das Avaliações", MARGIN_LEFT, y);
    y += 3;

    // Header da tabela comparativa: soma exata de 174mm (CONTENT_WIDTH)
    const summaryCols = [30, 26, 38, 26, 24, 30];
    const summaryHeaders = ["Avaliação", "Data", "Aplicador(a)", "Escore Total", "% Total", "Ganho (Delta)"];
    const colX1 = [];
    let accX1 = MARGIN_LEFT;
    for (let i = 0; i < summaryCols.length; i++) {
      colX1.push(accX1);
      accX1 += summaryCols[i];
    }

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_WHITE);

    summaryHeaders.forEach((h, idx) => {
      if (idx <= 2) {
        doc.text(h, colX1[idx] + 2, y + 4.5);
      } else {
        doc.text(h, colX1[idx] + summaryCols[idx] / 2, y + 4.5, { align: "center" });
      }
    });
    y += 6.5;

    let prevScore = null;
    state.assessments.forEach((assess, ai) => {
      const evalScores = Object.values(assess.scores || {});
      const total = evalScores.reduce((sum, v) => sum + (typeof v === "number" ? v : 0), 0);
      const pct = ((total / 170) * 100).toFixed(1);
      const hasData = total > 0 || assess.date || assess.evaluator;

      let deltaText = "—";
      if (ai > 0 && prevScore !== null && hasData) {
        const delta = total - prevScore;
        const deltaPct = ((delta / 170) * 100).toFixed(1);
        deltaText = delta >= 0 ? `+${delta.toFixed(1)} pts (+${deltaPct}%)` : `${delta.toFixed(1)} pts (${deltaPct}%)`;
      } else if (ai === 0 && hasData) {
        deltaText = "Linha de Base";
      }

      if (hasData) prevScore = total;

      const rowH = 6;
      doc.setFillColor(ai % 2 === 0 ? 255 : 248, ai % 2 === 0 ? 255 : 250, ai % 2 === 0 ? 255 : 252);
      doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, rowH, "F");

      // Borda lateral com a cor da avaliação
      doc.setFillColor(...evalColors[ai]);
      doc.rect(MARGIN_LEFT, y, 2.5, rowH, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_TINY);
      doc.setTextColor(...COLOR_PRIMARY);

      // Coluna 0: Avaliação
      doc.text(`${ai + 1}ª Avaliação`, colX1[0] + 4, y + 4.2);

      // Coluna 1: Data
      doc.setFont("helvetica", "normal");
      doc.text(assess.date || "—", colX1[1] + 2, y + 4.2);

      // Coluna 2: Aplicador
      doc.text(assess.evaluator ? assess.evaluator.substring(0, 20) : "—", colX1[2] + 2, y + 4.2);

      // Coluna 3: Escore
      doc.setFont("helvetica", "bold");
      doc.text(`${total.toFixed(1)} / 170.0`, colX1[3] + summaryCols[3] / 2, y + 4.2, { align: "center" });

      // Coluna 4: %
      doc.text(`${pct}%`, colX1[4] + summaryCols[4] / 2, y + 4.2, { align: "center" });

      // Coluna 5: Delta
      if (deltaText.startsWith("+")) {
        doc.setTextColor(...COLOR_GREEN);
      } else if (deltaText.startsWith("-")) {
        doc.setTextColor(...COLOR_RED);
      } else {
        doc.setTextColor(...COLOR_PRIMARY);
      }
      doc.text(deltaText, colX1[5] + summaryCols[5] / 2, y + 4.2, { align: "center" });

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_LEFT, y + rowH, PAGE_WIDTH - MARGIN_RIGHT, y + rowH);

      y += rowH;
    });

    y += 8;

    // ── GRÁFICOS GERADOS OFF-SCREEN (PÁGINA 1: RADAR & BARRAS AGRUPADAS) ──
    const { radarImg, barsImg, timelineImg } = ChartModule.generateLongitudinalChartsImages(state);
    const halfWidth = (CONTENT_WIDTH - 6) / 2;
    const chartBoxHeight = 68;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);

    // Box 1: Radar Multicamada
    doc.roundedRect(MARGIN_LEFT, y, halfWidth, chartBoxHeight, 2, 2, "S");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text("Radar de Domínios (Equilíbrio de Repertório)", MARGIN_LEFT + 4, y + 5);

    if (radarImg) {
      doc.addImage(radarImg, "PNG", MARGIN_LEFT + 2, y + 7, halfWidth - 4, chartBoxHeight - 9);
    }

    // Box 2: Barras Agrupadas
    const xCol2 = MARGIN_LEFT + halfWidth + 6;
    doc.roundedRect(xCol2, y, halfWidth, chartBoxHeight, 2, 2, "S");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text("Evolução Comparativa por Domínio (0 a 5)", xCol2 + 4, y + 5);

    if (barsImg) {
      doc.addImage(barsImg, "PNG", xCol2 + 2, y + 7, halfWidth - 4, chartBoxHeight - 9);
    }

    addFooterNote(doc);

    // ═══════════════════════════════════════════════════════════
    // PÁGINA 2: TRAJETÓRIA TEMPORAL & TABELA POR DOMÍNIO
    // ═══════════════════════════════════════════════════════════
    doc.addPage();
    y = MARGIN_TOP;

    // Mini cabeçalho página 2
    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(0, 0, PAGE_WIDTH, 14, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(...COLOR_WHITE);
    doc.text("VB-MAPP — 3 Níveis — Curva de Aprendizagem & Desempenho por Domínio", MARGIN_LEFT, 9);
    doc.setFont("helvetica", "normal");
    doc.text(`Criança: ${patient.code || "—"}`, PAGE_WIDTH - MARGIN_RIGHT, 9, { align: "right" });

    y = 20;

    // Gráfico de Linha: Curva de Aquisição Temporal
    const timelineHeight = 58;

    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.roundedRect(MARGIN_LEFT, y, CONTENT_WIDTH, timelineHeight, 2, 2, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SMALL);
    doc.setTextColor(...COLOR_ACCENT);
    doc.text("Curva de Aprendizagem Acumulada (Trajetória dos 0 aos 45 Pontos)", MARGIN_LEFT + 4, y + 5.5);

    if (timelineImg) {
      doc.addImage(timelineImg, "PNG", MARGIN_LEFT + 4, y + 7, CONTENT_WIDTH - 8, timelineHeight - 9);
    }

    y += timelineHeight + 8;

    // ── TABELA DISCRIMINADA DE DOMÍNIOS AO LONGO DO TEMPO ──
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SECTION);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text("Evolução Discriminada por Domínio (0 a 5 Pontos)", MARGIN_LEFT, y);
    y += 3;

    // Tabela Header: soma exata de 174mm (CONTENT_WIDTH): 54 + 24*5 = 174mm
    const domainColWidths = [54, 24, 24, 24, 24, 24];
    const domainHeaders = ["Domínio", "1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação", "Ganho Total"];
    const colX2 = [];
    let accX2 = MARGIN_LEFT;
    for (let i = 0; i < domainColWidths.length; i++) {
      colX2.push(accX2);
      accX2 += domainColWidths[i];
    }

    doc.setFillColor(...COLOR_PRIMARY);
    doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6.5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_WHITE);

    domainHeaders.forEach((dh, di) => {
      if (di === 0) {
        doc.text(dh, colX2[di] + 2, y + 4.5);
      } else {
        doc.text(dh, colX2[di] + domainColWidths[di] / 2, y + 4.5, { align: "center" });
      }
    });
    y += 6.5;

    // Linhas dos 9 Domínios (SEM EMOJIS para não corromper fontes no PDF)
    VB_MAPP_DOMAINS.forEach((dom, di) => {
      const isEven = di % 2 === 0;
      doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 250, isEven ? 255 : 252);
      doc.rect(MARGIN_LEFT, y, CONTENT_WIDTH, 6, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(FONT_TINY);
      doc.setTextColor(...COLOR_PRIMARY);
      // Usamos a sigla oficial [MAN], [TAT], [IM], etc. em vez de emojis Unicode
      doc.text(`[${dom.abbr}] ${dom.name}`, colX2[0] + 2, y + 4.2);

      const domainScores = [];

      for (let ai = 0; ai < 4; ai++) {
        const milestones = getMilestonesByDomain(dom.key);
        let scoreSum = 0;
        milestones.forEach(m => {
          const s = state.assessments[ai]?.scores?.[m.id];
          if (typeof s === "number") scoreSum += s;
        });
        domainScores.push(scoreSum);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(...COLOR_PRIMARY);
        doc.text(scoreSum.toFixed(1), colX2[ai + 1] + domainColWidths[ai + 1] / 2, y + 4.2, { align: "center" });
      }

      // Ganho total no domínio
      const firstScore = domainScores[0];
      let lastValidScore = domainScores[0];
      for (let sIdx = 3; sIdx >= 0; sIdx--) {
        const totalAssess = Object.values(state.assessments[sIdx]?.scores || {}).reduce((a, b) => a + (typeof b === "number" ? b : 0), 0);
        if (totalAssess > 0) {
          lastValidScore = domainScores[sIdx];
          break;
        }
      }
      const domGain = lastValidScore - firstScore;

      doc.setFont("helvetica", "bold");
      if (domGain > 0) {
        doc.setTextColor(...COLOR_GREEN);
        doc.text(`+${domGain.toFixed(1)} pts`, colX2[5] + domainColWidths[5] / 2, y + 4.2, { align: "center" });
      } else if (domGain < 0) {
        doc.setTextColor(...COLOR_RED);
        doc.text(`${domGain.toFixed(1)} pts`, colX2[5] + domainColWidths[5] / 2, y + 4.2, { align: "center" });
      } else {
        doc.setTextColor(...COLOR_SECONDARY);
        doc.text(`0.0 pts`, colX2[5] + domainColWidths[5] / 2, y + 4.2, { align: "center" });
      }

      doc.setDrawColor(...COLOR_BORDER);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_LEFT, y + 6, PAGE_WIDTH - MARGIN_RIGHT, y + 6);

      y += 6;
    });

    y += 7;

    // Observações Clínicas Relevantes
    doc.setFont("helvetica", "bold");
    doc.setFontSize(FONT_SECTION);
    doc.setTextColor(...COLOR_PRIMARY);
    doc.text("Síntese Clínica da Trajetória de Desenvolvimento", MARGIN_LEFT, y);
    y += 4.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(FONT_TINY);
    doc.setTextColor(...COLOR_PRIMARY);
    const summaryNotice = "O acompanhamento longitudinal permite identificar a efetividade das intervenções analítico-comportamentais aplicadas, demonstrando a expansão da área comportamental da criança em repertórios fundamentais como mando, tato, imitação e respostas de ouvinte. Marcos adquiridos de forma consistente compõem a base para a transição pedagógica rumo ao Nível 2 do VB-MAPP.";
    const noticeLines = doc.splitTextToSize(summaryNotice, CONTENT_WIDTH);
    noticeLines.forEach(nl => {
      doc.text(nl, MARGIN_LEFT, y);
      y += 3.5;
    });

    addFooterNote(doc);

    // Salvar arquivo
    const patientCode = patient.code || "vbmapp";
    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = `VB-MAPP_Relatorio_Longitudinal_${patientCode}_${dateStr}.pdf`;
    doc.save(filename);

    return filename;
  }

  // ═══════════════════════════════════════════════════════════
  //  FOOTER
  // ═══════════════════════════════════════════════════════════
  function addFooterNote(doc) {
    const pageCount = doc.getNumberOfPages();
    doc.setPage(pageCount);

    // Footer line
    doc.setDrawColor(...COLOR_BORDER);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_LEFT, PAGE_HEIGHT - 18, PAGE_WIDTH - MARGIN_RIGHT, PAGE_HEIGHT - 18);

    // Footer text
    doc.setFont("helvetica", "italic");
    doc.setFontSize(6);
    doc.setTextColor(...COLOR_SECONDARY);
    const footerLines = doc.splitTextToSize(FOOTER_TEXT, CONTENT_WIDTH);
    footerLines.forEach((line, i) => {
      doc.text(line, MARGIN_LEFT, PAGE_HEIGHT - 15 + (i * 3));
    });

    // Page number
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_SECONDARY);
    doc.text(`Página ${pageCount}`, PAGE_WIDTH - MARGIN_RIGHT, PAGE_HEIGHT - 6, { align: "right" });
  }

  // ═══════════════════════════════════════════════════════════
  //  API PÚBLICA
  // ═══════════════════════════════════════════════════════════
  return {
    generatePdfReport,
    generateLongitudinalPdfReport
  };
})();

if (typeof window !== "undefined") {
  window.ReportPdfModule = ReportPdfModule;
}
