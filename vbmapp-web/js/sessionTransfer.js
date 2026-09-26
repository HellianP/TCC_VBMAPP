/**
 * VB-MAPP — Módulo de Transferência de Sessão (sessionTransfer.js)
 * Trabalho de Conclusão de Curso (TCC)
 * Copyright (c) 2026 Hellian Peixinho. Todos os direitos reservados.
 * Protegido pelas Leis nº 9.609/98 e nº 9.610/98.
 */

const SessionTransferModule = (() => {
  "use strict";

  const PREFIX = "VBMAPP-V1:";
  let qrCodeInstance = null;
  let html5QrScanner = null;

  // ═══════════════════════════════════════════════════════
  //  HELPERS DOM
  // ═══════════════════════════════════════════════════════
  function $(sel) { return document.querySelector(sel); }

  function showToast(message, type = "success", duration = 4500) {
    const container = document.getElementById("toastContainer");
    if (!container) { alert(message); return; }
    const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || "ℹ️"}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("toast-exit");
      setTimeout(() => toast.remove(), 350);
    }, duration);
  }

  // ═══════════════════════════════════════════════════════
  //  EXPORTAÇÃO — Comprime o estado em payload Base64
  // ═══════════════════════════════════════════════════════
  function exportSessionToPayload() {
    try {
      const state = window.__vbmapp_getState ? window.__vbmapp_getState() : null;
      if (!state) {
        showToast("Erro: estado da aplicação não disponível.", "error");
        return null;
      }

      const payload = {
        patient: state.patient,
        assessments: state.assessments.map(a => ({
          date: a.date,
          evaluator: a.evaluator,
          color: a.color,
          scores: a.scores,
          notes: a.notes
        }))
      };

      const json = JSON.stringify(payload);
      const compressed = LZString.compressToBase64(json);
      return PREFIX + compressed;
    } catch (err) {
      console.error("[SessionTransfer] Erro ao exportar:", err);
      showToast("Erro ao gerar código: " + (err.message || "Falha desconhecida"), "error");
      return null;
    }
  }

  // ═══════════════════════════════════════════════════════
  //  RENDERIZAÇÃO DO QR CODE
  // ═══════════════════════════════════════════════════════
  function renderQRCode(payload) {
    const container = document.getElementById("qrcode-display");
    if (!container) return;

    container.innerHTML = "";
    qrCodeInstance = null;

    if (!payload) return;

    try {
      qrCodeInstance = new QRCode(container, {
        text: payload,
        width: 250,
        height: 250,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.L
      });
    } catch (err) {
      container.innerHTML = `
        <div class="qr-overflow-msg">
          <span class="qr-overflow-icon">⚠️</span>
          <p>Volume de dados extenso para QR Code.<br>
          Utilize o <strong>código textual</strong> abaixo para transferir.</p>
        </div>`;
      console.warn("[SessionTransfer] QR Code overflow:", err);
    }
  }

  // ═══════════════════════════════════════════════════════
  //  IMPORTAÇÃO — Descomprime e restaura o estado
  // ═══════════════════════════════════════════════════════
  function importSessionFromPayload(payloadText) {
    if (!payloadText || typeof payloadText !== "string") {
      showToast("Código inválido ou vazio.", "error");
      return false;
    }

    const trimmed = payloadText.trim();
    if (!trimmed.startsWith(PREFIX)) {
      showToast(`Código inválido. Deve começar com "${PREFIX}"`, "error", 5000);
      return false;
    }

    try {
      const compressed = trimmed.slice(PREFIX.length);
      const json = LZString.decompressFromBase64(compressed);

      if (!json) {
        showToast("Erro ao descomprimir. Verifique se o código foi copiado completamente.", "error", 5000);
        return false;
      }

      const parsed = JSON.parse(json);

      if (!parsed.patient || !Array.isArray(parsed.assessments)) {
        showToast("Estrutura inválida. Arquivo corrompido ou incompatível.", "error", 5000);
        return false;
      }

      if (typeof window.__vbmapp_applyState !== "function") {
        showToast("Erro interno: função de restauração não disponível.", "error");
        return false;
      }

      window.__vbmapp_applyState(parsed);
      return true;
    } catch (err) {
      console.error("[SessionTransfer] Erro ao importar:", err);
      showToast("Erro ao processar código: " + (err.message || "Formato inválido"), "error", 5000);
      return false;
    }
  }

  // ═══════════════════════════════════════════════════════
  //  RESET DE SESSÃO
  // ═══════════════════════════════════════════════════════
  function resetSession() {
    if (typeof window.__vbmapp_resetState !== "function") {
      showToast("Erro interno: função de reset não disponível.", "error");
      return;
    }
    window.__vbmapp_resetState();
    closeResetModal();
    showToast("Sessão resetada com sucesso. Pronto para novo paciente! 🆕", "success", 5000);
  }

  // ═══════════════════════════════════════════════════════
  //  CÂMERA — Html5QrcodeScanner
  // ═══════════════════════════════════════════════════════
  function startCameraScanner() {
    const readerEl = document.getElementById("qr-reader");
    if (!readerEl) return;

    if (typeof Html5QrcodeScanner === "undefined") {
      showToast("Biblioteca de leitura QR não carregou. Verifique sua conexão.", "error");
      return;
    }

    stopCameraScanner();
    readerEl.innerHTML = "";

    html5QrScanner = new Html5QrcodeScanner("qr-reader", {
      fps: 10,
      qrbox: { width: 240, height: 240 },
      rememberLastUsedCamera: true,
      showTorchButtonIfSupported: true,
      aspectRatio: 1.0
    }, false);

    html5QrScanner.render(
      (decodedText) => {
        const success = importSessionFromPayload(decodedText);
        if (success) {
          stopCameraScanner();
          closeImportModal();
          showToast("Sessão importada via QR Code com sucesso! 🎉", "success", 5000);
        }
      },
      (_error) => { /* frames ignorados */ }
    );

    const btnStart = document.getElementById("btn-camera-start");
    const btnStop = document.getElementById("btn-camera-stop");
    if (btnStart) btnStart.style.display = "none";
    if (btnStop) btnStop.style.display = "inline-flex";
  }

  function stopCameraScanner() {
    if (html5QrScanner) {
      try { html5QrScanner.clear(); } catch (e) { /* ignorar */ }
      html5QrScanner = null;
    }
    const readerEl = document.getElementById("qr-reader");
    if (readerEl) readerEl.innerHTML = "";

    const btnStart = document.getElementById("btn-camera-start");
    const btnStop = document.getElementById("btn-camera-stop");
    if (btnStart) btnStart.style.display = "inline-flex";
    if (btnStop) btnStop.style.display = "none";
  }

  // ═══════════════════════════════════════════════════════
  //  CONTROLE DOS MODAIS
  // ═══════════════════════════════════════════════════════
  function openExportModal() {
    const payload = exportSessionToPayload();
    if (!payload) return;

    const textarea = document.getElementById("txt-transfer-code");
    if (textarea) textarea.value = payload;

    renderQRCode(payload);

    const modal = document.getElementById("modal-export-transfer");
    if (modal) {
      modal.style.display = "flex";
      requestAnimationFrame(() => modal.classList.add("visible"));
    }
  }

  function closeExportModal() {
    const modal = document.getElementById("modal-export-transfer");
    if (modal) {
      modal.classList.remove("visible");
      setTimeout(() => { modal.style.display = "none"; }, 350);
    }
    const container = document.getElementById("qrcode-display");
    if (container) container.innerHTML = "";
    qrCodeInstance = null;
  }

  function openImportModal() {
    switchImportTab("paste");
    const modal = document.getElementById("modal-import-transfer");
    if (modal) {
      modal.style.display = "flex";
      requestAnimationFrame(() => modal.classList.add("visible"));
    }
    setTimeout(() => {
      const ta = document.getElementById("txt-import-code");
      if (ta) ta.focus();
    }, 150);
  }

  function closeImportModal() {
    stopCameraScanner();
    const modal = document.getElementById("modal-import-transfer");
    if (modal) {
      modal.classList.remove("visible");
      setTimeout(() => { modal.style.display = "none"; }, 350);
    }
    const ta = document.getElementById("txt-import-code");
    if (ta) ta.value = "";
  }

  function openResetModal() {
    const modal = document.getElementById("modal-reset-session");
    if (modal) {
      modal.style.display = "flex";
      requestAnimationFrame(() => modal.classList.add("visible"));
    }
  }

  function closeResetModal() {
    const modal = document.getElementById("modal-reset-session");
    if (modal) {
      modal.classList.remove("visible");
      setTimeout(() => { modal.style.display = "none"; }, 350);
    }
  }

  // ═══════════════════════════════════════════════════════
  //  ABAS DO MODAL DE IMPORTAÇÃO
  // ═══════════════════════════════════════════════════════
  function switchImportTab(tab) {
    const pastPanel = document.getElementById("import-tab-paste");
    const cameraPanel = document.getElementById("import-tab-camera");
    const pastBtn = document.getElementById("import-tab-btn-paste");
    const cameraBtn = document.getElementById("import-tab-btn-camera");

    if (tab === "paste") {
      stopCameraScanner();
      if (pastPanel) pastPanel.classList.add("active");
      if (cameraPanel) cameraPanel.classList.remove("active");
      if (pastBtn) pastBtn.classList.add("active");
      if (cameraBtn) cameraBtn.classList.remove("active");
    } else {
      if (pastPanel) pastPanel.classList.remove("active");
      if (cameraPanel) cameraPanel.classList.add("active");
      if (pastBtn) pastBtn.classList.remove("active");
      if (cameraBtn) cameraBtn.classList.add("active");
    }
  }

  // ═══════════════════════════════════════════════════════
  //  INICIALIZAÇÃO — Bind de todos os eventos
  // ═══════════════════════════════════════════════════════
  function init() {
    // Botões do header
    const btnOpenExport = document.getElementById("btn-open-export-code");
    if (btnOpenExport) btnOpenExport.addEventListener("click", openExportModal);

    const btnOpenImport = document.getElementById("btn-open-import-code");
    if (btnOpenImport) btnOpenImport.addEventListener("click", openImportModal);

    const btnOpenReset = document.getElementById("btn-open-reset-session");
    if (btnOpenReset) btnOpenReset.addEventListener("click", openResetModal);

    // Modal exportação
    bindOverlayClose("modal-export-transfer", closeExportModal);

    const btnCloseExport = document.getElementById("btn-close-export-modal");
    if (btnCloseExport) btnCloseExport.addEventListener("click", closeExportModal);

    const btnCopy = document.getElementById("btn-copy-transfer-code");
    if (btnCopy) {
      btnCopy.addEventListener("click", async () => {
        const textarea = document.getElementById("txt-transfer-code");
        if (!textarea || !textarea.value) return;
        try {
          await navigator.clipboard.writeText(textarea.value);
        } catch (_) {
          textarea.select();
          document.execCommand("copy");
        }
        btnCopy.textContent = "✅ Copiado!";
        btnCopy.classList.add("copied");
        setTimeout(() => {
          btnCopy.textContent = "📋 Copiar Código";
          btnCopy.classList.remove("copied");
        }, 2500);
      });
    }

    const btnSelectAll = document.getElementById("btn-select-all-code");
    if (btnSelectAll) {
      btnSelectAll.addEventListener("click", () => {
        const ta = document.getElementById("txt-transfer-code");
        if (ta) { ta.focus(); ta.select(); ta.setSelectionRange(0, 99999); }
      });
    }

    // Modal importação
    bindOverlayClose("modal-import-transfer", closeImportModal);

    const btnCloseImport = document.getElementById("btn-close-import-modal");
    if (btnCloseImport) btnCloseImport.addEventListener("click", closeImportModal);

    const btnTabPaste = document.getElementById("import-tab-btn-paste");
    if (btnTabPaste) btnTabPaste.addEventListener("click", () => switchImportTab("paste"));

    const btnTabCamera = document.getElementById("import-tab-btn-camera");
    if (btnTabCamera) btnTabCamera.addEventListener("click", () => switchImportTab("camera"));

    const btnRestore = document.getElementById("btn-restore-session");
    if (btnRestore) {
      btnRestore.addEventListener("click", () => {
        const ta = document.getElementById("txt-import-code");
        const code = ta ? ta.value.trim() : "";
        if (!code) {
          showToast("Cole um código de transferência no campo acima.", "warning");
          return;
        }
        const success = importSessionFromPayload(code);
        if (success) {
          closeImportModal();
          showToast("Sessão importada e sincronizada com sucesso! 🎉", "success", 5000);
        }
      });
    }

    const btnCameraStart = document.getElementById("btn-camera-start");
    if (btnCameraStart) btnCameraStart.addEventListener("click", startCameraScanner);

    const btnCameraStop = document.getElementById("btn-camera-stop");
    if (btnCameraStop) btnCameraStop.addEventListener("click", stopCameraScanner);

    // Modal reset
    bindOverlayClose("modal-reset-session", closeResetModal);

    const btnCloseReset = document.getElementById("btn-close-reset-modal");
    if (btnCloseReset) btnCloseReset.addEventListener("click", closeResetModal);

    const btnCancelReset = document.getElementById("btn-cancel-reset");
    if (btnCancelReset) btnCancelReset.addEventListener("click", closeResetModal);

    const btnConfirmReset = document.getElementById("btn-confirm-reset");
    if (btnConfirmReset) btnConfirmReset.addEventListener("click", resetSession);

    // Tecla Escape fecha todos os modais
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (document.getElementById("modal-export-transfer")?.classList.contains("visible")) closeExportModal();
      if (document.getElementById("modal-import-transfer")?.classList.contains("visible")) closeImportModal();
      if (document.getElementById("modal-reset-session")?.classList.contains("visible")) closeResetModal();
    });
  }

  function bindOverlayClose(modalId, closeFn) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeFn();
    });
  }

  function boot() {
    if (typeof LZString === "undefined") {
      console.error("[SessionTransfer] ERRO: LZString não carregou. Verifique o CDN no <head>.");
      return;
    }
    init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  return {
    openExportModal,
    openImportModal,
    openResetModal,
    exportSessionToPayload,
    importSessionFromPayload,
    resetSession
  };
})();
