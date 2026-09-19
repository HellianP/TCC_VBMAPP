/**
 * VB-MAPP 3 Níveis — Exportação e Importação Excel (ExcelJS)
 * Exporta planilha .xlsx com grade visual (170 marcos, 16 domínios), dados consolidados e avaliações individuais.
 * Importa planilha .xlsx para restaurar estado da aplicação.
 */

const ExcelModule = (() => {
  "use strict";

  // ═══════════════════════════════════════════════════════════
  //  CONSTANTES
  // ═══════════════════════════════════════════════════════════
  const EVAL_LABELS = ["1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação"];
  const HEADER_FILL = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0F172A" } };
  const HEADER_FONT = { name: "Calibri", bold: true, color: { argb: "FFF1F5F9" }, size: 11 };
  const SUBHEADER_FILL = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E293B" } };
  const SUBHEADER_FONT = { name: "Calibri", bold: true, color: { argb: "FFCBD5E1" }, size: 10 };
  const THIN_BORDER = {
    top: { style: "thin", color: { argb: "FFE2E8F0" } },
    left: { style: "thin", color: { argb: "FFE2E8F0" } },
    bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
    right: { style: "thin", color: { argb: "FFE2E8F0" } }
  };

  function hexToArgb(hex) {
    if (!hex) return "FFFFFFFF";
    let clean = hex.replace("#", "").toUpperCase();
    if (clean.length === 6) {
      return "FF" + clean;
    }
    if (clean.length === 8) {
      // If 8 characters RGBA, convert to ARGB (alpha first)
      return clean.slice(6, 8) + clean.slice(0, 6);
    }
    return "FF" + clean.padEnd(6, "0").slice(0, 6);
  }

  function getScoreLabel(score) {
    if (score === 1) return "1.0";
    if (score === 0.5) return "0.5";
    if (score === 0) return "0.0";
    return "—";
  }

  function getScoreText(score) {
    if (score === 1) return "Adquirido";
    if (score === 0.5) return "Emergente";
    if (score === 0) return "Não adquirido";
    return "Não avaliado";
  }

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

  function applyBorder(cell) {
    cell.border = THIN_BORDER;
  }

  function setHeaderStyle(cell) {
    cell.fill = HEADER_FILL;
    cell.font = HEADER_FONT;
    cell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(cell);
  }

  function setSubHeaderStyle(cell) {
    cell.fill = SUBHEADER_FILL;
    cell.font = SUBHEADER_FONT;
    cell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(cell);
  }

  // ═══════════════════════════════════════════════════════════
  //  ABA: GRADE VISUAL COLORIDA
  // ═══════════════════════════════════════════════════════════
  function buildVisualGrid(workbook, state) {
    const ws = workbook.addWorksheet("Grade Visual", {
      properties: { tabColor: { argb: "FF6366F1" } }
    });

    // Title
    ws.mergeCells("A1:J1");
    const titleCell = ws.getCell("A1");
    titleCell.value = "VB-MAPP 3 Níveis — Grade Visual Colorida (170 marcos)";
    titleCell.font = { name: "Calibri", bold: true, size: 14, color: { argb: "FF0F172A" } };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    ws.getRow(1).height = 30;

    // Patient info
    ws.mergeCells("A2:J2");
    const infoCell = ws.getCell("A2");
    const patient = state.patient || {};
    infoCell.value = `Criança: ${patient.code || "—"} | Data Nasc.: ${patient.birthDate || "—"} | Idade: ${calcAge(patient.birthDate)}`;
    infoCell.font = { name: "Calibri", size: 10, color: { argb: "FF475569" } };
    infoCell.alignment = { horizontal: "center" };

    // Column headers: Row Label + 16 domains
    const headerRow = ws.getRow(4);
    headerRow.height = 24;
    const headers = ["Marco", ...VB_MAPP_DOMAINS.map(d => d.abbr)];
    headers.forEach((h, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = h;
      setHeaderStyle(cell);
    });

    // Set column widths
    ws.getColumn(1).width = 8;
    for (let c = 2; c <= 10; c++) ws.getColumn(c).width = 12;

    // Grid rows: 15M → 1M (3 blocos)
    for (let row = 5; row >= 1; row--) {
      const wsRow = ws.getRow(4 + (5 - row) + 1); // rows 5,6,7,8,9
      wsRow.height = 28;

      // Row label
      const labelCell = wsRow.getCell(1);
      labelCell.value = `${row}M`;
      labelCell.font = { name: "Calibri", bold: true, size: 11 };
      labelCell.alignment = { horizontal: "center", vertical: "middle" };
      applyBorder(labelCell);

      // Domain cells
      VB_MAPP_DOMAINS.forEach((domain, di) => {
        const milestoneId = `${domain.key}_${row}m`;
        const cell = wsRow.getCell(di + 2);
        cell.alignment = { horizontal: "center", vertical: "middle" };
        applyBorder(cell);

        // Find the latest evaluation that scored this milestone
        let lastScoredEval = -1;
        let lastScore = null;
        state.assessments.forEach((assess, ei) => {
          const s = assess.scores[milestoneId];
          if (s !== undefined && s !== null) {
            lastScoredEval = ei;
            lastScore = s;
          }
        });

        if (lastScoredEval >= 0) {
          const color = state.assessments[lastScoredEval].color;
          if (lastScore === 1) {
            cell.value = "●";
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: hexToArgb(color) } };
            cell.font = { name: "Calibri", bold: true, size: 12, color: { argb: "FFFFFFFF" } };
          } else if (lastScore === 0.5) {
            cell.value = "◐";
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: hexToArgb(color + "60") } };
            cell.font = { name: "Calibri", bold: true, size: 12, color: { argb: hexToArgb(color) } };
          } else {
            cell.value = "○";
            cell.font = { name: "Calibri", size: 11, color: { argb: "FF94A3B8" } };
          }
        } else {
          cell.value = "—";
          cell.font = { name: "Calibri", size: 10, color: { argb: "FFCBD5E1" } };
        }
      });
    }

    // Summary table below
    const summaryStartRow = 11;
    ws.getRow(summaryStartRow).height = 8; // spacer

    const summaryHeaderRow = ws.getRow(summaryStartRow + 1);
    summaryHeaderRow.height = 24;
    ["Avaliação", "Data", "Aplicador(a)", "Escore Total"].forEach((h, i) => {
      const cell = summaryHeaderRow.getCell(i + 1);
      cell.value = h;
      setSubHeaderStyle(cell);
    });

    state.assessments.forEach((assess, ei) => {
      const r = ws.getRow(summaryStartRow + 2 + ei);
      r.height = 22;

      const labelCell = r.getCell(1);
      labelCell.value = EVAL_LABELS[ei];
      labelCell.font = { name: "Calibri", bold: true, size: 10 };
      labelCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: hexToArgb(assess.color) } };
      labelCell.font = { ...labelCell.font, color: { argb: "FF000000" } };
      applyBorder(labelCell);

      const dateCell = r.getCell(2);
      dateCell.value = assess.date || "—";
      dateCell.alignment = { horizontal: "center" };
      applyBorder(dateCell);

      const evalCell = r.getCell(3);
      evalCell.value = assess.evaluator || "—";
      evalCell.alignment = { horizontal: "center" };
      applyBorder(evalCell);

      // Calculate total
      let total = 0;
      VBMAPP_ALL_MILESTONES.forEach(m => {
        const s = assess.scores[m.id];
        if (s !== undefined && s !== null) total += s;
      });
      const scoreCell = r.getCell(4);
      scoreCell.value = total;
      scoreCell.numFmt = "0.0";
      scoreCell.alignment = { horizontal: "center" };
      scoreCell.font = { name: "Calibri", bold: true, size: 11 };
      applyBorder(scoreCell);
    });

    return ws;
  }

  // ═══════════════════════════════════════════════════════════
  //  ABA: TABELA DE DADOS CONSOLIDADOS
  // ═══════════════════════════════════════════════════════════
  function buildConsolidatedTable(workbook, state) {
    const ws = workbook.addWorksheet("Dados Consolidados", {
      properties: { tabColor: { argb: "FF8B5CF6" } }
    });

    // Headers
    const headers = [
      "Domínio", "Marco", "Descrição",
      "1ª Avaliação", "2ª Avaliação", "3ª Avaliação", "4ª Avaliação",
      "Evolução", "Exemplares & Notas Clínicas"
    ];

    const headerRow = ws.getRow(1);
    headerRow.height = 28;
    headers.forEach((h, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value = h;
      setHeaderStyle(cell);
    });

    // Column widths
    ws.getColumn(1).width = 18;
    ws.getColumn(2).width = 8;
    ws.getColumn(3).width = 45;
    for (let c = 4; c <= 7; c++) ws.getColumn(c).width = 14;
    ws.getColumn(8).width = 12;
    ws.getColumn(9).width = 50;

    // Data rows
    VBMAPP_ALL_MILESTONES.forEach((milestone, idx) => {
      const domain = getDomainMeta(milestone.domain);
      const r = ws.getRow(idx + 2);
      r.height = 24;

      // Domain
      const domCell = r.getCell(1);
      domCell.value = domain ? domain.name : milestone.domain;
      domCell.font = { name: "Calibri", size: 10, bold: true, color: { argb: hexToArgb(domain?.color) } };
      applyBorder(domCell);

      // Marco number
      const numCell = r.getCell(2);
      numCell.value = `${milestone.number}M`;
      numCell.alignment = { horizontal: "center", vertical: "middle" };
      numCell.font = { name: "Calibri", bold: true, size: 10 };
      applyBorder(numCell);

      // Description
      const descCell = r.getCell(3);
      descCell.value = milestone.title;
      descCell.alignment = { wrapText: true, vertical: "top" };
      descCell.font = { name: "Calibri", size: 10 };
      applyBorder(descCell);

      // Scores per evaluation
      let firstScore = null;
      let lastScore = null;

      state.assessments.forEach((assess, ei) => {
        const score = assess.scores[milestone.id];
        const cell = r.getCell(4 + ei);
        cell.value = getScoreLabel(score);
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.font = { name: "Calibri", size: 10 };
        applyBorder(cell);

        if (score !== undefined && score !== null) {
          if (firstScore === null) firstScore = score;
          lastScore = score;

          // Color coding
          if (score === 1) {
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD1FAE5" } };
          } else if (score === 0.5) {
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEF3C7" } };
          } else {
            cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEE2E2" } };
          }
        }
      });

      // Evolution
      const evoCell = r.getCell(8);
      if (firstScore !== null && lastScore !== null) {
        const diff = lastScore - firstScore;
        evoCell.value = diff > 0 ? `+${diff.toFixed(1)}` : diff === 0 ? "=" : diff.toFixed(1);
        evoCell.font = {
          name: "Calibri", bold: true, size: 10,
          color: { argb: diff > 0 ? "FF10B981" : diff < 0 ? "FFEF4444" : "FF94A3B8" }
        };
      } else {
        evoCell.value = "—";
        evoCell.font = { name: "Calibri", size: 10, color: { argb: "FF94A3B8" } };
      }
      evoCell.alignment = { horizontal: "center", vertical: "middle" };
      applyBorder(evoCell);

      // Notes (from all evaluations combined)
      const notesCell = r.getCell(9);
      const allNotes = state.assessments
        .map((a, i) => a.notes[milestone.id] ? `[${EVAL_LABELS[i]}] ${a.notes[milestone.id]}` : null)
        .filter(Boolean)
        .join("\n");
      notesCell.value = allNotes || "";
      notesCell.alignment = { wrapText: true, vertical: "top" };
      notesCell.font = { name: "Calibri", size: 9 };
      applyBorder(notesCell);
    });

    return ws;
  }

  // ═══════════════════════════════════════════════════════════
  //  ABAS INDIVIDUAIS (1ª a 4ª Avaliação)
  // ═══════════════════════════════════════════════════════════
  function buildEvaluationSheet(workbook, state, evalIndex) {
    const assess = state.assessments[evalIndex];
    const label = EVAL_LABELS[evalIndex];
    const ws = workbook.addWorksheet(label, {
      properties: { tabColor: { argb: hexToArgb(assess.color) } }
    });

    // Header metadata
    ws.mergeCells("A1:F1");
    const titleCell = ws.getCell("A1");
    titleCell.value = `VB-MAPP 3 Níveis — ${label}`;
    titleCell.font = { name: "Calibri", bold: true, size: 14, color: { argb: hexToArgb(assess.color) } };
    titleCell.alignment = { horizontal: "center" };
    ws.getRow(1).height = 30;

    // Metadata rows
    const metaData = [
      ["Criança / Código:", state.patient?.code || "—"],
      ["Data de Nascimento:", state.patient?.birthDate || "—"],
      ["Idade:", calcAge(state.patient?.birthDate)],
      ["Data da Avaliação:", assess.date || "—"],
      ["Aplicador(a):", assess.evaluator || "—"]
    ];

    metaData.forEach((pair, i) => {
      const r = ws.getRow(3 + i);
      const labelCell = r.getCell(1);
      labelCell.value = pair[0];
      labelCell.font = { name: "Calibri", bold: true, size: 10, color: { argb: "FF475569" } };
      const valCell = r.getCell(2);
      valCell.value = pair[1];
      valCell.font = { name: "Calibri", size: 10 };
    });

    ws.getColumn(1).width = 22;
    ws.getColumn(2).width = 30;

    // Scores table
    const tableStartRow = 10;
    const tableHeaders = ["Domínio", "Marco", "Descrição", "Escore", "Nível", "Notas Clínicas"];
    const thr = ws.getRow(tableStartRow);
    thr.height = 26;
    tableHeaders.forEach((h, i) => {
      const cell = thr.getCell(i + 1);
      cell.value = h;
      setHeaderStyle(cell);
    });

    ws.getColumn(3).width = 45;
    ws.getColumn(4).width = 10;
    ws.getColumn(5).width = 16;
    ws.getColumn(6).width = 50;

    // Total score
    let totalScore = 0;

    VBMAPP_ALL_MILESTONES.forEach((milestone, idx) => {
      const domain = getDomainMeta(milestone.domain);
      const score = assess.scores[milestone.id];
      const note = assess.notes[milestone.id] || "";
      const r = ws.getRow(tableStartRow + 1 + idx);
      r.height = 22;

      if (score !== undefined && score !== null) totalScore += score;

      // Domain
      const domCell = r.getCell(1);
      domCell.value = domain ? domain.name : milestone.domain;
      domCell.font = { name: "Calibri", size: 10, bold: true };
      applyBorder(domCell);

      // Marco
      const numCell = r.getCell(2);
      numCell.value = `${milestone.number}M`;
      numCell.alignment = { horizontal: "center" };
      numCell.font = { name: "Calibri", bold: true, size: 10 };
      applyBorder(numCell);

      // Description
      const descCell = r.getCell(3);
      descCell.value = milestone.title;
      descCell.alignment = { wrapText: true };
      descCell.font = { name: "Calibri", size: 10 };
      applyBorder(descCell);

      // Score
      const scoreCell = r.getCell(4);
      scoreCell.value = getScoreLabel(score);
      scoreCell.alignment = { horizontal: "center" };
      scoreCell.font = { name: "Calibri", bold: true, size: 11 };
      applyBorder(scoreCell);

      if (score === 1) {
        scoreCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD1FAE5" } };
      } else if (score === 0.5) {
        scoreCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEF3C7" } };
      } else if (score === 0) {
        scoreCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEE2E2" } };
      }

      // Level text
      const levelCell = r.getCell(5);
      levelCell.value = getScoreText(score);
      levelCell.alignment = { horizontal: "center" };
      levelCell.font = { name: "Calibri", size: 10 };
      applyBorder(levelCell);

      // Notes
      const noteCell = r.getCell(6);
      noteCell.value = note;
      noteCell.alignment = { wrapText: true };
      noteCell.font = { name: "Calibri", size: 9 };
      applyBorder(noteCell);
    });

    // Total row
    const totalRow = ws.getRow(tableStartRow + 1 + VBMAPP_ALL_MILESTONES.length + 1);
    totalRow.height = 28;
    ws.mergeCells(totalRow.number, 1, totalRow.number, 3);
    const totalLabelCell = totalRow.getCell(1);
    totalLabelCell.value = "ESCORE TOTAL";
    totalLabelCell.font = { name: "Calibri", bold: true, size: 12 };
    totalLabelCell.alignment = { horizontal: "right", vertical: "middle" };

    const totalValCell = totalRow.getCell(4);
    totalValCell.value = `${totalScore.toFixed(1)} / 170.0`;
    totalValCell.font = { name: "Calibri", bold: true, size: 12, color: { argb: hexToArgb(assess.color) } };
    totalValCell.alignment = { horizontal: "center", vertical: "middle" };
    applyBorder(totalValCell);

    return ws;
  }

  // ═══════════════════════════════════════════════════════════
  //  EXPORTAÇÃO PRINCIPAL
  // ═══════════════════════════════════════════════════════════
  async function exportToExcel(state, options = {}) {
    const {
      includeVisualGrid = true,
      includeConsolidated = true,
      includeEval = [true, true, true, true],
      password = ""
    } = options;

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "VB-MAPP 3 Níveis — Avaliação Digital";
    workbook.created = new Date();
    workbook.modified = new Date();

    // Build selected sheets
    if (includeVisualGrid) {
      buildVisualGrid(workbook, state);
    }

    if (includeConsolidated) {
      buildConsolidatedTable(workbook, state);
    }

    includeEval.forEach((include, i) => {
      if (include) {
        const ws = buildEvaluationSheet(workbook, state, i);
        // Apply password protection if provided
        if (password) {
          ws.protect(password, {
            selectLockedCells: true,
            selectUnlockedCells: true,
            formatCells: false,
            formatColumns: false,
            formatRows: false,
            insertColumns: false,
            insertRows: false,
            deleteColumns: false,
            deleteRows: false
          });
        }
      }
    });

    // Protect visual & consolidated sheets too
    if (password) {
      workbook.eachSheet(sheet => {
        if (!sheet.properties?.defaultColWidth) {
          // Protect sheets that aren't already protected
          try {
            sheet.protect(password, { selectLockedCells: true, selectUnlockedCells: true });
          } catch (e) { /* already protected */ }
        }
      });
    }

    // Generate buffer and trigger download
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    const patientCode = state.patient?.code || "vbmapp";
    const dateStr = new Date().toISOString().slice(0, 10);
    const filename = `VB-MAPP_Nivel1_${patientCode}_${dateStr}.xlsx`;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);

    return filename;
  }

  // ═══════════════════════════════════════════════════════════
  //  IMPORTAÇÃO
  // ═══════════════════════════════════════════════════════════
  async function importFromExcel(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const buffer = e.target.result;
          const workbook = new ExcelJS.Workbook();
          await workbook.xlsx.load(buffer);

          const result = {
            patient: { code: "", birthDate: "" },
            assessments: [],
            importedCount: 0
          };

          // Try to extract patient info from individual evaluation sheets
          const evalSheetNames = EVAL_LABELS;

          evalSheetNames.forEach((name, idx) => {
            const ws = workbook.getWorksheet(name);
            if (!ws) return;

            const assessment = {
              date: "",
              evaluator: "",
              color: ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"][idx],
              scores: {},
              notes: {}
            };

            // Extract metadata from header (rows 3-7)
            try {
              const codeRow = ws.getRow(3);
              const codeVal = codeRow.getCell(2).value;
              if (codeVal && !result.patient.code) {
                const cleanCode = String(codeVal).trim();
                if (cleanCode !== "—") result.patient.code = cleanCode;
              }

              const birthRow = ws.getRow(4);
              const birthVal = birthRow.getCell(2).value;
              if (birthVal && !result.patient.birthDate) {
                const cleanBirth = String(birthVal).trim();
                if (cleanBirth !== "—") result.patient.birthDate = cleanBirth;
              }

              const dateRow = ws.getRow(6);
              const dateVal = dateRow.getCell(2).value;
              if (dateVal) {
                const cleanDate = String(dateVal).trim();
                if (cleanDate !== "—") assessment.date = cleanDate;
              }

              const evalRow = ws.getRow(7);
              const evalVal = evalRow.getCell(2).value;
              if (evalVal) {
                const cleanEval = String(evalVal).trim();
                if (cleanEval !== "—") assessment.evaluator = cleanEval;
              }
            } catch (e) {
              console.warn(`Erro ao extrair metadados da ${name}:`, e);
            }

            // Extract scores from data table (starting at row 11)
            const tableStartRow = 11;
            VBMAPP_ALL_MILESTONES.forEach((milestone, mIdx) => {
              try {
                const row = ws.getRow(tableStartRow + mIdx);
                const scoreCell = row.getCell(4);
                const noteCell = row.getCell(6);

                let scoreVal = scoreCell.value;
                if (typeof scoreVal === "string") {
                  scoreVal = scoreVal.trim();
                  if (scoreVal === "1.0") assessment.scores[milestone.id] = 1;
                  else if (scoreVal === "0.5") assessment.scores[milestone.id] = 0.5;
                  else if (scoreVal === "0.0") assessment.scores[milestone.id] = 0;
                } else if (typeof scoreVal === "number") {
                  if (scoreVal === 1 || scoreVal === 0.5 || scoreVal === 0) {
                    assessment.scores[milestone.id] = scoreVal;
                  }
                }

                const noteVal = noteCell.value;
                if (noteVal && String(noteVal).trim()) {
                  assessment.notes[milestone.id] = String(noteVal).trim();
                }
              } catch (e) {
                // Skip unreadable rows
              }
            });

            result.assessments[idx] = assessment;
            result.importedCount++;
          });

          // Also try consolidated table if no individual sheets found
          if (result.importedCount === 0) {
            const consolidatedWs = workbook.getWorksheet("Dados Consolidados");
            if (consolidatedWs) {
              // Initialize 4 empty assessments
              for (let i = 0; i < 4; i++) {
                result.assessments[i] = {
                  date: "", evaluator: "",
                  color: ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"][i],
                  scores: {}, notes: {}
                };
              }

              VBMAPP_ALL_MILESTONES.forEach((milestone, mIdx) => {
                try {
                  const row = consolidatedWs.getRow(mIdx + 2);
                  for (let ei = 0; ei < 4; ei++) {
                    const scoreVal = row.getCell(4 + ei).value;
                    if (typeof scoreVal === "string") {
                      const sv = scoreVal.trim();
                      if (sv === "1.0") result.assessments[ei].scores[milestone.id] = 1;
                      else if (sv === "0.5") result.assessments[ei].scores[milestone.id] = 0.5;
                      else if (sv === "0.0") result.assessments[ei].scores[milestone.id] = 0;
                    } else if (typeof scoreVal === "number") {
                      if (scoreVal === 1 || scoreVal === 0.5 || scoreVal === 0) {
                        result.assessments[ei].scores[milestone.id] = scoreVal;
                      }
                    }
                  }

                  // Notes from column 9
                  const notesVal = row.getCell(9).value;
                  if (notesVal && String(notesVal).trim()) {
                    // Try to parse "[1ª Avaliação] note" format
                    const noteStr = String(notesVal);
                    EVAL_LABELS.forEach((label, ei) => {
                      const regex = new RegExp(`\\[${label}\\]\\s*(.+?)(?=\\[|$)`, "g");
                      const match = regex.exec(noteStr);
                      if (match) {
                        result.assessments[ei].notes[milestone.id] = match[1].trim();
                      }
                    });
                  }
                } catch (e) {
                  // Skip
                }
              });

              result.importedCount = result.assessments.filter(a =>
                Object.keys(a.scores).length > 0
              ).length;
            }
          }

          // Fill missing assessments
          while (result.assessments.length < 4) {
            result.assessments.push({
              date: "", evaluator: "",
              color: ["#FACC15", "#38BDF8", "#FB923C", "#4ADE80"][result.assessments.length],
              scores: {}, notes: {}
            });
          }

          resolve(result);
        } catch (error) {
          reject(new Error("Erro ao ler o arquivo Excel: " + error.message));
        }
      };
      reader.onerror = () => reject(new Error("Erro ao ler o arquivo."));
      reader.readAsArrayBuffer(file);
    });
  }

  // ═══════════════════════════════════════════════════════════
  //  API PÚBLICA
  // ═══════════════════════════════════════════════════════════
  return {
    exportToExcel,
    importFromExcel
  };
})();
