import {
  SAMPLE_DEMO_SPEECH,
  SPEAKING_PROMPTS,
  analyzeLocally,
  analyzeWithGemini,
} from './analyzer.js';
import {
  clearAllSessions,
  deleteSession,
  getAllSessions,
  saveSession,
} from './db.js';

const state = {
  mode: 'off-the-cuff',
  promptIndex: 0,
  isRecording: false,
  elapsedSeconds: 0,
  transcript: '',
  interimTranscript: '',
  wordTimings: [],
  audioUrl: undefined,
  audioBlob: undefined,
  activeTab: 'overview',
  currentReport: null,
  history: [],
  geminiKey: localStorage.getItem('unprompted_gemini_key') || '',
};

let mediaRecorder = null;
let recognition = null;
let audioChunks = [];
let stream = null;
let timerId = null;
let rafId = null;
let audioCtx = null;
let autoAnalyzeAfterStop = false;

// Elements
const els = {
  modePills: document.querySelectorAll('.mode-pill'),
  promptPresetView: document.getElementById('prompt-preset-view'),
  promptCustomView: document.getElementById('prompt-custom-view'),
  promptCategory: document.getElementById('prompt-category'),
  promptTitle: document.getElementById('prompt-title'),
  promptDesc: document.getElementById('prompt-desc'),
  promptTips: document.getElementById('prompt-tips'),
  customTopicInput: document.getElementById('custom-topic-input'),
  btnSpin: document.getElementById('btn-spin'),
  categoryFilter: document.getElementById('category-filter'),
  prepDuration: document.getElementById('prep-duration'),
  speakDuration: document.getElementById('speak-duration'),
  btnPrepTimer: document.getElementById('btn-prep-timer'),
  prepCountdown: document.getElementById('prep-countdown'),
  audioUpload: document.getElementById('audio-upload'),
  btnRecord: document.getElementById('btn-record'),
  btnStop: document.getElementById('btn-stop'),
  btnReset: document.getElementById('btn-reset'),
  btnAnalyze: document.getElementById('btn-analyze'),
  btnSample: document.getElementById('btn-sample'),
  btnSettings: document.getElementById('btn-settings'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  btnSaveSettings: document.getElementById('btn-save-settings'),
  settingsModal: document.getElementById('settings-modal'),
  geminiKeyInput: document.getElementById('gemini-key-input'),
  timerDisplay: document.getElementById('timer-display'),
  timerTarget: document.getElementById('timer-target'),
  visBars: document.querySelectorAll('.vis-bar'),
  speechWarning: document.getElementById('speech-warning'),
  errorBanner: document.getElementById('error-banner'),
  transcriptInput: document.getElementById('transcript-input'),
  wordCountLabel: document.getElementById('word-count-label'),
  inlineAudioWrap: document.getElementById('inline-audio-wrap'),
  inlineAudio: document.getElementById('inline-audio'),
  dashboard: document.getElementById('dashboard'),
  progressSection: document.getElementById('progress-section'),
  progressKpis: document.getElementById('progress-kpis'),
  progressChart: document.getElementById('progress-chart'),
  historyTableBody: document.getElementById('history-table-body'),
  btnClearDb: document.getElementById('btn-clear-db'),
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function showError(msg) {
  if (!msg) {
    els.errorBanner.classList.add('hidden');
    els.errorBanner.textContent = '';
    return;
  }
  els.errorBanner.textContent = msg;
  els.errorBanner.classList.remove('hidden');
}

function updatePromptUI() {
  const prompt = SPEAKING_PROMPTS[state.promptIndex];
  if (state.mode === 'free-speak') {
    els.promptPresetView.classList.add('hidden');
    els.promptCustomView.classList.remove('hidden');
    els.timerTarget.classList.add('hidden');
  } else {
    els.promptPresetView.classList.remove('hidden');
    els.promptCustomView.classList.add('hidden');
    els.timerTarget.classList.remove('hidden');
    els.promptCategory.textContent = prompt.category;
    els.promptTitle.textContent = prompt.title;
    els.promptDesc.textContent = prompt.prompt;
    els.promptTips.innerHTML = prompt.tips
      .map((t) => `<span class="tip-chip">• ${escapeHtml(t)}</span>`)
      .join('');
    const targetSec = Number(els.speakDuration?.value || prompt.suggestedSeconds);
    els.timerTarget.textContent = `/ ${formatTime(targetSec)}`;
  }
}

function updateTranscriptUI() {
  const full = state.interimTranscript
    ? `${state.transcript} ${state.interimTranscript}`.trim()
    : state.transcript;
  els.transcriptInput.value = full;
  const words = full.trim() ? full.trim().split(/\s+/).length : 0;
  els.wordCountLabel.textContent = `${words} words`;
  els.btnAnalyze.disabled = state.isRecording || !full.trim();
}

function setVisualizerLevel(level) {
  const thresholds = [18, 36, 54, 72, 90, 65, 42, 24];
  els.visBars.forEach((bar, idx) => {
    if (!state.isRecording) {
      bar.style.height = '20%';
      bar.style.opacity = '0.35';
    } else {
      const h = Math.max(
        20,
        Math.min(100, level * (1 + (idx % 3) * 0.25) - thresholds[idx] * 0.2)
      );
      bar.style.height = `${h}%`;
      bar.style.opacity = '1';
    }
  });
}

function stopRecording(shouldAutoAnalyze = false) {
  autoAnalyzeAfterStop = Boolean(shouldAutoAnalyze);
  state.isRecording = false;
  if (state.interimTranscript.trim()) {
    state.transcript = `${state.transcript} ${state.interimTranscript}`.trim();
  }
  state.interimTranscript = '';
  els.btnRecord.classList.remove('hidden');
  els.btnStop.classList.add('hidden');
  els.btnSpin.disabled = false;
  setVisualizerLevel(0);

  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (recognition) {
    try {
      recognition.stop();
    } catch {}
    recognition = null;
  }
  const hasActiveRecorder = mediaRecorder && mediaRecorder.state !== 'inactive';
  if (hasActiveRecorder) {
    mediaRecorder.stop();
  }
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  updateTranscriptUI();

  if (!hasActiveRecorder && autoAnalyzeAfterStop) {
    autoAnalyzeAfterStop = false;
    if (state.transcript.trim()) runAnalysis();
  }
}

async function startRecording() {
  showError(null);
  state.transcript = '';
  state.interimTranscript = '';
  state.wordTimings = [];
  state.elapsedSeconds = 0;
  els.timerDisplay.textContent = '0:00';
  if (state.audioUrl) {
    URL.revokeObjectURL(state.audioUrl);
    state.audioUrl = undefined;
  }
  state.audioBlob = undefined;
  els.inlineAudioWrap.classList.add('hidden');

  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const updateLevel = () => {
      if (!state.isRecording) return;
      analyser.getByteFrequencyData(dataArray);
      const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
      setVisualizerLevel(Math.min(100, Math.round((avg / 128) * 100)));
      rafId = requestAnimationFrame(updateLevel);
    };

    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunks.push(e.data);
    };
    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
      state.audioBlob = blob;
      state.audioUrl = URL.createObjectURL(blob);
      els.inlineAudio.src = state.audioUrl;
      els.inlineAudioWrap.classList.remove('hidden');

      if (autoAnalyzeAfterStop) {
        autoAnalyzeAfterStop = false;
        setTimeout(() => {
          if (state.transcript.trim() || (state.geminiKey.trim() && state.audioBlob)) {
            runAnalysis();
          } else {
            showError(
              'Voice recorded and ready! Type or paste what you spoke below (or add a Gemini API key in AI Settings for automatic audio transcription), then click Analyze Speech.'
            );
            els.transcriptInput.focus();
          }
        }, 180);
      }
    };
    mediaRecorder.start(250);

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      recognition = new SpeechRec();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event) => {
        let interim = '';
        let finalAdditions = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0].transcript;
          const conf = res[0].confidence ?? 0.85;
          if (res.isFinal) {
            finalAdditions += `${text} `;
            for (const w of text.trim().split(/\s+/)) {
              if (w) state.wordTimings.push({ word: w, confidence: conf });
            }
          } else {
            interim += text;
          }
        }
        if (finalAdditions) {
          state.transcript = `${state.transcript} ${finalAdditions}`.trim();
        }
        state.interimTranscript = interim;
        updateTranscriptUI();
      };

      recognition.onerror = (ev) => {
        if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
          showError(`Speech recognition warning: ${ev.error}. Audio is still recording.`);
        }
      };

      recognition.onend = () => {
        if (state.isRecording && recognition) {
          try {
            recognition.start();
          } catch {}
        }
      };

      recognition.start();
    }

    state.isRecording = true;
    els.btnRecord.classList.add('hidden');
    els.btnStop.classList.remove('hidden');
    els.btnSpin.disabled = true;
    els.btnAnalyze.disabled = true;
    updateLevel();

    timerId = setInterval(() => {
      state.elapsedSeconds += 1;
      els.timerDisplay.textContent = formatTime(state.elapsedSeconds);
    }, 1000);
  } catch (err) {
    showError(`Microphone access failed: ${err.message || 'Check browser permissions.'}`);
    stopRecording();
  }
}

function speakWord(word) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = 'en-US';
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}

function downloadReport(report) {
  const md = `# Unprompted AI — Communication Feedback Report
**Prompt / Topic:** ${report.promptTitle}
**Date:** ${new Date(report.createdAt).toLocaleString()}
**Duration:** ${report.durationSeconds}s | **Words:** ${report.wordCount} | **Pace:** ${report.wordsPerMinute} WPM
**Scores:** Overall ${report.overallScore}/100 | Pronunciation ${report.pronunciationScore}/100 | Grammar ${report.grammarScore}/100 | Clarity ${report.clarityScore}/100

## 1. What You Completely Gave (Verbatim Transcript)
${report.rawTranscript}

## 2. Grammar-Improved Version
${report.improvedTranscript}

## 3. Pronunciation Feedback
${
  report.pronunciationIssues.length === 0
    ? 'No pronunciation issues detected.'
    : report.pronunciationIssues
        .map((p) => `- **${p.word}** (${p.ipa} — *${p.correctPronunciation}*): ${p.reason}`)
        .join('\n')
}

## 4. Grammar Mistakes Identified
${
  report.grammarIssues.length === 0
    ? 'No grammar mistakes detected.'
    : report.grammarIssues
        .map((g) => `- "${g.original}" -> "${g.corrected}" (${g.rule}): ${g.explanation}`)
        .join('\n')
}

## 5. Topic Breakdown (What the Speaker Spoke About)
**Detected Topic:** ${report.topicBreakdown.detectedTopic}
**Summary:** ${report.topicBreakdown.executiveSummary}
**Key Points:**
${report.topicBreakdown.keyPointsCovered.map((k) => `- ${k}`).join('\n')}

## 6. Suggested Improvements for This Topic
${report.topicImprovements.map((imp) => `- **${imp.title}**: ${imp.description}`).join('\n')}
`;
  const blob = new Blob([md], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `unprompted-feedback-${report.id}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

function renderDashboard() {
  const report = state.currentReport;
  if (!report) {
    els.dashboard.classList.add('hidden');
    return;
  }
  els.dashboard.classList.remove('hidden');

  const scoreCard = (label, score, color) => `
    <div class="score-card">
      <div class="score-value" style="color: ${color}">${score}<span class="score-denom">/100</span></div>
      <div class="score-label">${label}</div>
      <div class="score-bar-track"><div class="score-bar-fill" style="width:${score}%;background:${color}"></div></div>
    </div>
  `;

  let tabContent = '';
  if (state.activeTab === 'overview') {
    tabContent = `
      <div class="tab-grid">
        <div class="card">
          <div class="card-title"><h3>💬 What the Speaker Spoke About</h3></div>
          <p class="topic-summary">${escapeHtml(report.topicBreakdown.executiveSummary)}</p>
          <div class="meta-row">
            <span class="meta-chip">Topic: ${escapeHtml(report.topicBreakdown.detectedTopic)}</span>
            <span class="meta-chip">Tone: ${escapeHtml(report.topicBreakdown.toneAndStyle)}</span>
          </div>
          <h4 class="subheading">Key Information &amp; Points Covered</h4>
          <ul class="clean-list">
            ${report.topicBreakdown.keyPointsCovered.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
          ${
            report.topicBreakdown.keywords.length
              ? `<h4 class="subheading">Core Keywords</h4>
                 <div class="keyword-row">${report.topicBreakdown.keywords
                   .map((k) => `<span class="keyword-tag">#${escapeHtml(k)}</span>`)
                   .join('')}</div>`
              : ''
          }
          <h4 class="subheading">What Worked Well</h4>
          <ul class="clean-list">
            ${report.topicBreakdown.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <div class="card-title"><h3>💡 Suggested Improvements for This Topic</h3></div>
          <div class="stack">
            ${report.topicImprovements
              .map(
                (imp) => `
              <div class="improvement-item">
                <h4>${escapeHtml(imp.title)}</h4>
                <p>${escapeHtml(imp.description)}</p>
                ${
                  imp.exampleRewrite
                    ? `<div class="example-box"><strong>Try saying:</strong> ${escapeHtml(
                        imp.exampleRewrite
                      )}</div>`
                    : ''
                }
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  } else if (state.activeTab === 'pronunciation') {
    tabContent = `
      <div class="card">
        <div class="card-title"><h3>🔊 Pronunciation Check &amp; Word-Level Feedback</h3></div>
        ${
          report.pronunciationIssues.length === 0
            ? `<div class="empty-good">Great articulation! No pronunciation issues were flagged.</div>`
            : `<div class="pron-grid">
                ${report.pronunciationIssues
                  .map(
                    (p) => `
                  <div class="pron-card severity-${p.severity}">
                    <div class="pron-top">
                      <div>
                        <span class="pron-word">${escapeHtml(p.word)}</span>
                        <span class="pron-ipa">${escapeHtml(p.ipa)}</span>
                      </div>
                      <button class="btn-icon listen-btn" data-word="${escapeHtml(p.word)}">🔊 Listen</button>
                    </div>
                    <div class="pron-guide">Say: <strong>${escapeHtml(p.correctPronunciation)}</strong></div>
                    <div class="pron-heard">${escapeHtml(p.heardAs)}</div>
                    <p class="pron-reason">${escapeHtml(p.reason)}</p>
                  </div>`
                  )
                  .join('')}
              </div>`
        }
      </div>
    `;
  } else if (state.activeTab === 'grammar') {
    tabContent = `
      <div class="tab-grid">
        <div class="card">
          <div class="card-title"><h3>✏️ Grammar Corrections (${report.grammarIssues.length})</h3></div>
          ${
            report.grammarIssues.length === 0
              ? `<div class="empty-good">Clean grammar! No grammatical errors were detected.</div>`
              : `<div class="stack">
                  ${report.grammarIssues
                    .map(
                      (g) => `
                    <div class="grammar-item">
                      <div class="grammar-rule">${escapeHtml(g.rule)}</div>
                      <div class="grammar-diff">
                        <span class="diff-bad">${escapeHtml(g.original)}</span>
                        <span>→</span>
                        <span class="diff-good">${escapeHtml(g.corrected)}</span>
                      </div>
                      <p class="muted">${escapeHtml(g.explanation)}</p>
                    </div>`
                    )
                    .join('')}
                </div>`
          }
          <h4 class="subheading">Improved Grammar Version</h4>
          <div class="improved-box">${escapeHtml(report.improvedTranscript)}</div>
        </div>
        <div class="card">
          <div class="card-title"><h3>⚠️ Delivery Mistakes &amp; Filler Words</h3></div>
          ${
            report.deliveryMistakes.length === 0
              ? `<div class="empty-good">Smooth delivery! No filler words or pacing issues detected.</div>`
              : `<div class="stack">
                  ${report.deliveryMistakes
                    .map(
                      (m) => `
                    <div class="mistake-item">
                      <div class="mistake-head">
                        <strong>${escapeHtml(m.label)}</strong>
                        <span class="mistake-count">${m.count}</span>
                      </div>
                      <div class="keyword-row">
                        ${m.examples
                          .map((ex) => `<span class="mistake-chip">${escapeHtml(ex)}</span>`)
                          .join('')}
                      </div>
                      <p class="muted">${escapeHtml(m.advice)}</p>
                    </div>`
                    )
                    .join('')}
                </div>`
          }
        </div>
      </div>
    `;
  } else {
    tabContent = `
      <div class="card">
        <div class="card-title"><h3>📄 Complete Customer Submission (Audio + Full Transcript)</h3></div>
        ${
          report.audioUrl
            ? `<div class="audio-player-wrap">
                 <label>Recorded Voice Playback</label>
                 <audio controls src="${report.audioUrl}" class="audio-player"></audio>
               </div>`
            : ''
        }
        <div class="compare-grid">
          <div>
            <h4 class="subheading">Exact Verbatim Transcript (What You Gave)</h4>
            <div class="transcript-box">${escapeHtml(report.rawTranscript)}</div>
          </div>
          <div>
            <h4 class="subheading">Polished &amp; Corrected Version</h4>
            <div class="improved-box">${escapeHtml(report.improvedTranscript)}</div>
          </div>
        </div>
      </div>
    `;
  }

  els.dashboard.innerHTML = `
    <div class="dashboard-header">
      <div>
        <span class="badge-pill">${
          report.analyzedBy === 'gemini-ai'
            ? '✨ Gemini AI Deep Audio Analysis'
            : '✅ Instant Communication Analysis'
        }</span>
        <h2>Communication Feedback Report</h2>
        <p class="muted">
          Topic: <strong>${escapeHtml(report.promptTitle)}</strong> • ${report.durationSeconds}s •
          ${report.wordCount} words • ${report.wordsPerMinute} WPM
        </p>
      </div>
      <button id="btn-export-report" class="btn btn-secondary">⬇ Export Full Report (.md)</button>
    </div>

    <div class="scores-grid">
      ${scoreCard('Overall Score', report.overallScore, '#7c3aed')}
      ${scoreCard('Pronunciation', report.pronunciationScore, '#06b6d4')}
      ${scoreCard('Grammar', report.grammarScore, '#10b981')}
      ${scoreCard('Clarity & Fluency', report.clarityScore, '#f59e0b')}
    </div>

    <div class="tabs">
      <button class="tab ${state.activeTab === 'overview' ? 'active' : ''}" data-tab="overview">
        📖 Topic &amp; Improvements
      </button>
      <button class="tab ${state.activeTab === 'pronunciation' ? 'active' : ''}" data-tab="pronunciation">
        🔊 Wrong Pronunciation (${report.pronunciationIssues.length})
      </button>
      <button class="tab ${state.activeTab === 'grammar' ? 'active' : ''}" data-tab="grammar">
        ⚠️ Grammar &amp; Mistakes (${report.grammarIssues.length + report.deliveryMistakes.length})
      </button>
      <button class="tab ${state.activeTab === 'complete' ? 'active' : ''}" data-tab="complete">
        📄 Complete Submission
      </button>
    </div>

    ${tabContent}
  `;

  document.getElementById('btn-export-report')?.addEventListener('click', () => downloadReport(report));
  els.dashboard.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      renderDashboard();
    });
  });
  els.dashboard.querySelectorAll('.listen-btn').forEach((btn) => {
    btn.addEventListener('click', () => speakWord(btn.dataset.word));
  });
}

function renderProgressChart(chronoSessions) {
  const width = 620;
  const height = 210;
  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yFor = (val) => padT + plotH - (Math.max(0, Math.min(100, val)) / 100) * plotH;
  const xFor = (idx) =>
    chronoSessions.length <= 1
      ? padL + plotW / 2
      : padL + (idx / (chronoSessions.length - 1)) * plotW;

  const buildLine = (key, color) => {
    const pts = chronoSessions.map((s, i) => `${xFor(i).toFixed(1)},${yFor(s[key]).toFixed(1)}`);
    const circles = chronoSessions
      .map(
        (s, i) =>
          `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(s[key]).toFixed(1)}" r="4" fill="${color}">
             <title>#${i + 1} ${escapeHtml(s.promptTitle)}: ${s[key]}%</title>
           </circle>`
      )
      .join('');
    return `
      <polyline fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.join(' ')}" />
      ${circles}
    `;
  };

  const gridLines = [0, 25, 50, 75, 100]
    .map((v) => {
      const y = yFor(v).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#283044" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#94a3b8" font-size="11">${v}%</text>
      `;
    })
    .join('');

  const xLabels = chronoSessions
    .map(
      (s, i) =>
        `<text x="${xFor(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" fill="#94a3b8" font-size="11">#${
          i + 1
        }</text>`
    )
    .join('');

  els.progressChart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Communication Accuracy Trend Chart">
      ${gridLines}
      ${buildLine('overallScore', '#7c3aed')}
      ${buildLine('pronunciationScore', '#06b6d4')}
      ${buildLine('grammarScore', '#10b981')}
      ${buildLine('clarityScore', '#f59e0b')}
      ${xLabels}
    </svg>
  `;
}

function renderHistory() {
  if (state.history.length === 0) {
    els.progressSection.classList.add('hidden');
    return;
  }
  els.progressSection.classList.remove('hidden');

  const latest = state.history[0];
  const chrono = [...state.history].reverse();
  const first = chrono[0];
  const avgOverall = Math.round(
    state.history.reduce((sum, s) => sum + s.overallScore, 0) / state.history.length
  );
  const delta = latest.overallScore - first.overallScore;
  const deltaText = delta > 0 ? `+${delta}%` : `${delta}%`;
  const deltaColor = delta >= 0 ? '#10b981' : '#ef4444';

  els.progressKpis.innerHTML = `
    <div class="score-card">
      <div class="score-value" style="color:#a78bfa">${state.history.length}</div>
      <div class="score-label">Sessions Saved in DB</div>
    </div>
    <div class="score-card">
      <div class="score-value" style="color:#06b6d4">${latest.overallScore}<span class="score-denom">%</span></div>
      <div class="score-label">Latest Accuracy</div>
    </div>
    <div class="score-card">
      <div class="score-value" style="color:#f59e0b">${avgOverall}<span class="score-denom">%</span></div>
      <div class="score-label">Average Accuracy</div>
    </div>
    <div class="score-card">
      <div class="score-value" style="color:${deltaColor}">${deltaText}</div>
      <div class="score-label">Improvement vs. First</div>
    </div>
  `;

  renderProgressChart(chrono);

  els.historyTableBody.innerHTML = state.history
    .map(
      (item) => `
      <tr class="${state.currentReport?.id === item.id ? 'active-row' : ''}">
        <td>${new Date(item.createdAt).toLocaleDateString()} ${new Date(
        item.createdAt
      ).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
        <td><strong>${escapeHtml(item.promptTitle)}</strong></td>
        <td><span class="score-pill">${item.overallScore}%</span></td>
        <td>${item.pronunciationScore}%</td>
        <td>${item.grammarScore}%</td>
        <td>${item.clarityScore}%</td>
        <td>${item.wordsPerMinute} WPM</td>
        <td>${
          item.audioUrl
            ? `<audio controls src="${item.audioUrl}" style="height:28px;width:150px"></audio>`
            : '<span class="muted">Text only</span>'
        }</td>
        <td>
          <div class="table-actions">
            <button class="btn-icon view-session-btn" data-id="${item.id}">View</button>
            <button class="btn-icon delete-session-btn" data-id="${item.id}">🗑</button>
          </div>
        </td>
      </tr>`
    )
    .join('');

  els.historyTableBody.querySelectorAll('.view-session-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = state.history.find((h) => h.id === btn.dataset.id);
      if (found) {
        state.currentReport = found;
        renderDashboard();
        renderHistory();
        els.dashboard.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  els.historyTableBody.querySelectorAll('.delete-session-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.id;
      await deleteSession(id);
      state.history = state.history.filter((h) => h.id !== id);
      if (state.currentReport?.id === id) {
        state.currentReport = state.history[0] || null;
        renderDashboard();
      }
      renderHistory();
    });
  });
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function runAnalysis(overrideText, overrideDuration, overrideTitle) {
  const textToAnalyze = (overrideText ?? state.transcript).trim();
  if (!textToAnalyze) {
    showError('Please record your voice or enter a transcript before analyzing.');
    return;
  }

  showError(null);
  els.btnAnalyze.disabled = true;
  els.btnAnalyze.textContent = 'Analyzing...';

  const duration =
    overrideDuration ??
    Math.max(state.elapsedSeconds, Math.ceil(textToAnalyze.split(/\s+/).length / 2.2));
  const title =
    overrideTitle ??
    (state.mode === 'free-speak'
      ? els.customTopicInput.value.trim() || 'Free Speak'
      : SPEAKING_PROMPTS[state.promptIndex].title);

  try {
    let report;
    if (state.geminiKey.trim() && !overrideText) {
      const audioBase64 = state.audioBlob ? await blobToBase64(state.audioBlob) : undefined;
      report = await analyzeWithGemini({
        apiKey: state.geminiKey.trim(),
        transcript: textToAnalyze,
        audioBase64,
        audioMimeType: state.audioBlob?.type || 'audio/webm',
        durationSeconds: duration,
        mode: state.mode,
        promptTitle: title,
        audioUrl: state.audioUrl,
      });
    } else {
      report = analyzeLocally({
        transcript: textToAnalyze,
        wordTimings: state.wordTimings,
        durationSeconds: duration,
        mode: state.mode,
        promptTitle: title,
        audioUrl: overrideText ? undefined : state.audioUrl,
      });
    }
    state.currentReport = report;
    const savedBlob = overrideText ? null : state.audioBlob;
    try {
      await saveSession(report, savedBlob);
    } catch (dbErr) {
      console.warn('IndexedDB save warning:', dbErr);
    }
    state.history = [report, ...state.history];
    renderDashboard();
    renderHistory();
  } catch (err) {
    showError(`${err.message}. Falling back to local analysis.`);
    const fallback = analyzeLocally({
      transcript: textToAnalyze,
      wordTimings: state.wordTimings,
      durationSeconds: duration,
      mode: state.mode,
      promptTitle: title,
      audioUrl: overrideText ? undefined : state.audioUrl,
    });
    state.currentReport = fallback;
    try {
      await saveSession(fallback, overrideText ? null : state.audioBlob);
      state.history = [fallback, ...state.history];
    } catch {}
    renderDashboard();
    renderHistory();
  } finally {
    els.btnAnalyze.textContent = '✨ Analyze Speech';
    els.btnAnalyze.disabled = !els.transcriptInput.value.trim();
  }
}

// Event Listeners
els.modePills.forEach((pill) => {
  pill.addEventListener('click', () => {
    state.mode = pill.dataset.mode;
    els.modePills.forEach((p) => p.classList.toggle('active', p === pill));
    updatePromptUI();
  });
});

els.btnSpin.addEventListener('click', () => {
  const cat = els.categoryFilter.value;
  const pool = SPEAKING_PROMPTS.map((p, idx) => ({ p, idx })).filter(
    ({ p }) => cat === 'all' || p.category === cat
  );
  if (pool.length > 0) {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    state.promptIndex = pick.idx;
  }
  els.promptTitle.classList.remove('spinning');
  void els.promptTitle.offsetWidth;
  els.promptTitle.classList.add('spinning');
  updatePromptUI();
});

let prepInterval = null;
let prepRemaining = 15;

els.prepDuration.addEventListener('change', () => {
  if (prepInterval) {
    clearInterval(prepInterval);
    prepInterval = null;
    els.btnPrepTimer.textContent = '▶ Start Prep';
  }
  prepRemaining = Number(els.prepDuration.value);
  els.prepCountdown.textContent = formatTime(prepRemaining);
});

els.btnPrepTimer.addEventListener('click', () => {
  if (prepInterval) {
    clearInterval(prepInterval);
    prepInterval = null;
    els.btnPrepTimer.textContent = '▶ Start Prep';
    return;
  }
  prepRemaining = Number(els.prepDuration.value);
  if (prepRemaining <= 0) return;
  els.prepCountdown.textContent = formatTime(prepRemaining);
  els.btnPrepTimer.textContent = '⏸ Pause Prep';
  prepInterval = setInterval(() => {
    prepRemaining -= 1;
    els.prepCountdown.textContent = formatTime(Math.max(0, prepRemaining));
    if (prepRemaining <= 0) {
      clearInterval(prepInterval);
      prepInterval = null;
      els.btnPrepTimer.textContent = '✓ Ready to Speak!';
    }
  }, 1000);
});

els.speakDuration.addEventListener('change', updatePromptUI);

els.audioUpload.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (state.audioUrl) URL.revokeObjectURL(state.audioUrl);
  state.audioBlob = file;
  state.audioUrl = URL.createObjectURL(file);
  els.inlineAudio.src = state.audioUrl;
  els.inlineAudioWrap.classList.remove('hidden');
  showError(
    'Audio file loaded! Add/edit your spoken transcript below or connect Gemini AI in Settings to analyze the audio directly.'
  );
  updateTranscriptUI();
});

els.btnRecord.addEventListener('click', startRecording);
els.btnStop.addEventListener('click', () => stopRecording(true));

els.btnReset.addEventListener('click', () => {
  stopRecording();
  state.transcript = '';
  state.interimTranscript = '';
  state.wordTimings = [];
  state.elapsedSeconds = 0;
  state.currentReport = null;
  if (state.audioUrl) {
    URL.revokeObjectURL(state.audioUrl);
    state.audioUrl = undefined;
  }
  state.audioBlob = undefined;
  els.timerDisplay.textContent = '0:00';
  els.inlineAudioWrap.classList.add('hidden');
  showError(null);
  updateTranscriptUI();
  renderDashboard();
});

els.transcriptInput.addEventListener('input', (e) => {
  state.transcript = e.target.value;
  updateTranscriptUI();
});

els.btnAnalyze.addEventListener('click', () => runAnalysis());

els.btnSample.addEventListener('click', () => {
  stopRecording();
  state.transcript = SAMPLE_DEMO_SPEECH.transcript;
  state.elapsedSeconds = SAMPLE_DEMO_SPEECH.durationSeconds;
  els.timerDisplay.textContent = formatTime(SAMPLE_DEMO_SPEECH.durationSeconds);
  updateTranscriptUI();
  runAnalysis(
    SAMPLE_DEMO_SPEECH.transcript,
    SAMPLE_DEMO_SPEECH.durationSeconds,
    SAMPLE_DEMO_SPEECH.promptTitle
  );
});

els.btnSettings.addEventListener('click', () => {
  els.geminiKeyInput.value = state.geminiKey;
  els.settingsModal.classList.remove('hidden');
});

els.btnCloseSettings.addEventListener('click', () => {
  els.settingsModal.classList.add('hidden');
});

els.btnSaveSettings.addEventListener('click', () => {
  state.geminiKey = els.geminiKeyInput.value.trim();
  localStorage.setItem('unprompted_gemini_key', state.geminiKey);
  els.settingsModal.classList.add('hidden');
  els.btnSettings.textContent = state.geminiKey ? '⚙ Gemini AI Connected' : '⚙ AI Settings';
});

els.btnClearDb.addEventListener('click', async () => {
  await clearAllSessions();
  state.history = [];
  state.currentReport = null;
  renderDashboard();
  renderHistory();
});

// Init
if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
  els.speechWarning.classList.remove('hidden');
}
if (state.geminiKey) {
  els.btnSettings.textContent = '⚙ Gemini AI Connected';
}
updatePromptUI();
updateTranscriptUI();
getAllSessions()
  .then((saved) => {
    state.history = saved;
    renderHistory();
  })
  .catch(() => {});
