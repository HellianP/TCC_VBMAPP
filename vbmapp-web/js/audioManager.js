/**
 * VB-MAPP — Módulo de Áudio e Transcrição (audioManager.js)
 * ============================================================
 * Fornece dois recursos complementares:
 *  1. Ditado por Voz (Web Speech API): transcreve fala → texto no campo de notas,
 *     SEM salvar nenhum arquivo de áudio. Instantâneo, leve e gratuito.
 *  2. Gravação de Áudio Real (MediaRecorder API + IndexedDB): grava evidências
 *     em audio/webm, salva localmente no navegador, exibe mini-player.
 *
 * API pública (window.AudioManager):
 *   .init()
 *   .startDictation(milestoneId, assessmentIdx, textarea)
 *   .stopDictation()
 *   .startRecording(milestoneId, assessmentIdx, onStop)
 *   .stopRecording()
 *   .renderPlayerForCard(milestoneId, assessmentIdx)
 *   .deleteAudio(milestoneId, assessmentIdx)
 *   .startSessionDictation(textarea)
 *   .stopSessionDictation()
 *   .startSessionRecording(onStop)
 *   .stopSessionRecording()
 *   .renderSessionAudios(assessmentIdx, container)
 */

window.AudioManager = (() => {
  "use strict";

  // ─── IndexedDB ─────────────────────────────────────────────
  const DB_NAME    = "vbmapp_audio_db";
  const DB_VERSION = 1;
  const STORE_NAME = "audio_clips";
  let db = null;

  function openDB() {
    return new Promise((resolve, reject) => {
      if (db) { resolve(db); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = e => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(STORE_NAME)) {
          d.createObjectStore(STORE_NAME); // key-by-path
        }
      };
      req.onsuccess  = e => { db = e.target.result; resolve(db); };
      req.onerror    = e => reject(e.target.error);
    });
  }

  /** Gera chave única para identificar o clipe: marco+avaliação ou "session-N" */
  function makeKey(milestoneId, assessmentIdx) {
    return `${milestoneId}__eval${assessmentIdx}`;
  }

  async function saveAudio(key, blob, durationSec) {
    const d = await openDB();
    return new Promise((resolve, reject) => {
      const tx   = d.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const record = {
        blob,
        duration: durationSec,
        savedAt: Date.now()
      };
      const req = store.put(record, key);
      req.onsuccess = () => resolve();
      req.onerror   = e => reject(e.target.error);
    });
  }

  async function getAudio(key) {
    const d = await openDB();
    return new Promise((resolve, reject) => {
      const tx    = d.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req   = store.get(key);
      req.onsuccess = e => resolve(e.target.result || null);
      req.onerror   = e => reject(e.target.error);
    });
  }

  async function deleteAudioFromDB(key) {
    const d = await openDB();
    return new Promise((resolve, reject) => {
      const tx    = d.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req   = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror   = e => reject(e.target.error);
    });
  }

  async function listKeysForAssessment(assessmentIdx) {
    const d = await openDB();
    return new Promise((resolve, reject) => {
      const tx      = d.transaction(STORE_NAME, "readonly");
      const store   = tx.objectStore(STORE_NAME);
      const req     = store.getAllKeys();
      req.onsuccess = e => {
        const suffix = `__eval${assessmentIdx}`;
        resolve(e.target.result.filter(k => k.endsWith(suffix)));
      };
      req.onerror = e => reject(e.target.error);
    });
  }

  // ─── MediaRecorder (Gravação de Áudio) ──────────────────────
  let mediaStream      = null;
  let mediaRecorder    = null;
  let recordingChunks  = [];
  let recordingTimerEl = null;
  let recordingSecElapsed = 0;
  let recordingInterval   = null;
  let currentRecordKey    = null;

  async function requestMic() {
    if (mediaStream) return mediaStream;
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      return mediaStream;
    } catch (err) {
      console.error("[AudioManager] Permissão de microfone negada:", err);
      throw new Error("Permissão de microfone negada. Verifique as configurações do navegador.");
    }
  }

  /**
   * Inicia gravação de áudio para um marco específico.
   * @param {string} key           — chave de armazenamento (makeKey ou "session-N")
   * @param {HTMLElement} timerEl  — elemento <span> onde exibir o contador
   * @param {function} onStop      — callback(url, durationSec) quando parar
   */
  async function startRecordingByKey(key, timerEl, onStop) {
    // Para gravação anterior se existir
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }

    const stream = await requestMic();
    recordingChunks      = [];
    currentRecordKey     = key;
    recordingSecElapsed  = 0;
    recordingTimerEl     = timerEl;

    // Timer visual
    if (recordingTimerEl) recordingTimerEl.textContent = "00:00";
    recordingInterval = setInterval(() => {
      recordingSecElapsed++;
      if (recordingTimerEl) {
        const m = String(Math.floor(recordingSecElapsed / 60)).padStart(2, "0");
        const s = String(recordingSecElapsed % 60).padStart(2, "0");
        recordingTimerEl.textContent = `${m}:${s}`;
      }
    }, 1000);

    // Codec preferido
    const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
      ? "audio/webm;codecs=opus"
      : "audio/webm";

    mediaRecorder = new MediaRecorder(stream, { mimeType });
    mediaRecorder.ondataavailable = e => {
      if (e.data && e.data.size > 0) recordingChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      clearInterval(recordingInterval);
      const duration = recordingSecElapsed;
      const blob = new Blob(recordingChunks, { type: mimeType });

      try {
        await saveAudio(key, blob, duration);
        const url = URL.createObjectURL(blob);
        if (onStop) onStop(url, duration);
      } catch (err) {
        console.error("[AudioManager] Erro ao salvar áudio:", err);
      }
    };

    mediaRecorder.start();
  }

  function stopCurrentRecording() {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
    }
    clearInterval(recordingInterval);
  }

  // ─── SpeechRecognition (Ditado / Transcrição) ───────────────
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition      = null;
  let dictationTarget  = null;   // <textarea> onde o texto será inserido
  let interimText      = "";

  function isSpeechSupported() {
    return !!SpeechRec;
  }

  function startDictationToTextarea(textarea) {
    if (!isSpeechSupported()) {
      alert("Seu navegador não suporta reconhecimento de voz nativo.\nUse Google Chrome, Microsoft Edge ou Safari para usar o Ditado.");
      return;
    }
    if (recognition) {
      recognition.stop();
    }

    dictationTarget = textarea;
    interimText = "";

    recognition = new SpeechRec();
    recognition.lang              = "pt-BR";
    recognition.continuous        = true;
    recognition.interimResults    = true;
    recognition.maxAlternatives   = 1;

    // Texto base antes de iniciar (preserva o que já estava escrito)
    const baseText = (textarea.value || "").trim();

    recognition.onresult = e => {
      let interim = "";
      let finalText = baseText;

      for (let i = 0; i < e.results.length; i++) {
        const result = e.results[i];
        if (result.isFinal) {
          finalText += (finalText ? " " : "") + result[0].transcript.trim();
        } else {
          interim += result[0].transcript;
        }
      }

      // Atualiza textarea: texto final confirmado + prévia em tempo real
      const combined = interim
        ? finalText + (finalText ? " " : "") + "[" + interim + "…]"
        : finalText;

      textarea.value = combined;
      textarea.style.height = "auto";
      textarea.style.height = textarea.scrollHeight + "px";
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
    };

    recognition.onerror = e => {
      if (e.error !== "no-speech" && e.error !== "aborted") {
        console.warn("[AudioManager] Erro na transcrição:", e.error);
      }
    };

    recognition.onend = () => {
      // Remove os colchetes de prévia ao finalizar
      if (dictationTarget) {
        const val = dictationTarget.value;
        // Remove padrão "[...…]" de prévia
        const cleaned = val.replace(/\s*\[[^\]]*…\]/g, "").trim();
        dictationTarget.value = cleaned;
        dictationTarget.dispatchEvent(new Event("input", { bubbles: true }));
      }
    };

    recognition.start();
  }

  function stopDictation() {
    if (recognition) {
      recognition.stop();
      recognition = null;
    }
    dictationTarget = null;
  }

  // ─── Helpers de UI ──────────────────────────────────────────
  function formatDuration(sec) {
    if (!sec && sec !== 0) return "—";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m}m${String(s).padStart(2, "0")}s` : `${s}s`;
  }

  /**
   * Cria e retorna o HTML do mini-player para um áudio já salvo.
   * @param {string} url         — Object URL do Blob
   * @param {number} duration    — duração em segundos
   * @param {string} key         — chave IDB (para deletar)
   * @param {string} filename    — sugestão de nome para download
   */
  function buildPlayerHTML(url, duration, key, filename) {
    return `
    <div class="audio-player-card" data-audio-key="${key}">
      <div class="audio-player-info">
        <span class="audio-player-icon">🎵</span>
        <span class="audio-player-dur">${formatDuration(duration)}</span>
      </div>
      <audio class="audio-player-el" src="${url}" preload="metadata"></audio>
      <div class="audio-player-controls">
        <button class="audio-ctrl-btn audio-play-btn" title="Reproduzir / Pausar">▶</button>
        <div class="audio-progress-wrap">
          <div class="audio-progress-bar"><div class="audio-progress-fill"></div></div>
        </div>
        <a class="audio-ctrl-btn audio-download-btn" href="${url}" download="${filename}" title="Baixar Áudio">⬇</a>
        <button class="audio-ctrl-btn audio-delete-btn" data-key="${key}" title="Excluir Gravação">🗑</button>
      </div>
    </div>`;
  }

  /** Vincula os eventos do player recém-inserido no DOM */
  function bindPlayerEvents(container, key, onDelete) {
    const card       = container.querySelector(`.audio-player-card[data-audio-key="${key}"]`);
    if (!card) return;
    const audio      = card.querySelector(".audio-player-el");
    const playBtn    = card.querySelector(".audio-play-btn");
    const fill       = card.querySelector(".audio-progress-fill");
    const deleteBtn  = card.querySelector(".audio-delete-btn");

    if (playBtn && audio) {
      playBtn.addEventListener("click", () => {
        if (audio.paused) {
          audio.play();
          playBtn.textContent = "⏸";
        } else {
          audio.pause();
          playBtn.textContent = "▶";
        }
      });
      audio.addEventListener("ended", () => {
        playBtn.textContent = "▶";
        if (fill) fill.style.width = "0%";
      });
      audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        if (fill) fill.style.width = pct + "%";
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener("click", async () => {
        if (!confirm("Excluir esta gravação de áudio? Esta ação não pode ser desfeita.")) return;
        audio.pause();
        URL.revokeObjectURL(audio.src);
        await deleteAudioFromDB(key);
        card.remove();
        if (onDelete) onDelete(key);
      });
    }
  }

  // ─── API Pública ─────────────────────────────────────────────

  /**
   * Inicializa o módulo: abre o IndexedDB.
   */
  async function init() {
    try {
      await openDB();
      console.log("[AudioManager] IndexedDB pronto.");
    } catch (err) {
      console.warn("[AudioManager] Falha ao abrir IndexedDB:", err);
    }
  }

  /**
   * Inicia ditado de voz para o campo de notas de um marco.
   * Não grava nenhum arquivo — só transcreve texto.
   */
  function startDictation(milestoneId, assessmentIdx, textarea) {
    startDictationToTextarea(textarea);
  }

  /**
   * Para o ditado de voz ativo.
   */
  function stopDictationPublic() {
    stopDictation();
  }

  /**
   * Inicia gravação de áudio para um marco.
   * @param {string} milestoneId
   * @param {number} assessmentIdx
   * @param {HTMLElement} timerEl   — span onde exibir contagem
   * @param {function} onStop       — callback(playerHTML, key)
   */
  async function startRecording(milestoneId, assessmentIdx, timerEl, onStop) {
    const key = makeKey(milestoneId, assessmentIdx);
    await startRecordingByKey(key, timerEl, async (url, duration) => {
      const filename = `vbmapp_${milestoneId}_eval${assessmentIdx + 1}.webm`;
      const html = buildPlayerHTML(url, duration, key, filename);
      if (onStop) onStop(html, key, url, duration);
    });
  }

  /**
   * Para gravação ativa.
   */
  function stopRecording() {
    stopCurrentRecording();
  }

  /**
   * Carrega e renderiza o player para um marco, se houver áudio salvo.
   * @param {string} milestoneId
   * @param {number} assessmentIdx
   * @returns {string|null} HTML do player ou null
   */
  async function renderPlayerForCard(milestoneId, assessmentIdx) {
    const key    = makeKey(milestoneId, assessmentIdx);
    const record = await getAudio(key);
    if (!record) return null;
    const url      = URL.createObjectURL(record.blob);
    const filename = `vbmapp_${milestoneId}_eval${assessmentIdx + 1}.webm`;
    return { html: buildPlayerHTML(url, record.duration, key, filename), key };
  }

  /**
   * Deleta o áudio de um marco.
   */
  async function deleteAudio(milestoneId, assessmentIdx) {
    const key = makeKey(milestoneId, assessmentIdx);
    await deleteAudioFromDB(key);
  }

  // ─── Sessão Geral ─────────────────────────────────────────────
  let sessionRecordKey = null;

  async function startSessionRecording(assessmentIdx, timerEl, onStop) {
    const key = `session__eval${assessmentIdx}__${Date.now()}`;
    sessionRecordKey = key;
    await startRecordingByKey(key, timerEl, async (url, duration) => {
      const filename = `vbmapp_sessao_eval${assessmentIdx + 1}.webm`;
      const html = buildPlayerHTML(url, duration, key, filename);
      if (onStop) onStop(html, key, url, duration);
    });
  }

  function stopSessionRecording() {
    stopCurrentRecording();
  }

  function startSessionDictation(textarea) {
    startDictationToTextarea(textarea);
  }

  function stopSessionDictation() {
    stopDictation();
  }

  /**
   * Renderiza todos os áudios da sessão (não-marco) para uma avaliação.
   * Retorna array de { html, key }.
   */
  async function renderSessionAudios(assessmentIdx) {
    const keys = await listKeysForAssessment(assessmentIdx);
    const sessionKeys = keys.filter(k => k.startsWith("session__"));
    const results = [];
    for (const key of sessionKeys) {
      const record = await getAudio(key);
      if (!record) continue;
      const url      = URL.createObjectURL(record.blob);
      const filename = `${key}.webm`;
      results.push({ html: buildPlayerHTML(url, record.duration, key, filename), key });
    }
    return results;
  }

  /** Vincula eventos do player após inserção no DOM */
  function bindPlayer(container, key, onDelete) {
    bindPlayerEvents(container, key, onDelete);
  }

  return {
    init,
    isSpeechSupported,
    startDictation,
    stopDictation: stopDictationPublic,
    startRecording,
    stopRecording,
    renderPlayerForCard,
    deleteAudio,
    bindPlayer,
    startSessionDictation,
    stopSessionDictation,
    startSessionRecording,
    stopSessionRecording,
    renderSessionAudios,
  };
})();
