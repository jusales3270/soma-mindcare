/**
 * SOMA MINDCARE — Patient: Dra. Sara Session (Fully Interactive)
 * Voice/video sessions, waveform animation, timer, simulated chat, rPPG biofeedback
 */

import { showToast } from '../toast.js';

let sessionActive = false;
let sessionMode = null; // 'voice' or 'video'
let sessionTimer = null;
let sessionSeconds = 0;
let waveformAnim = null;
let bpmInterval = null;
let pulseCanvasAnim = null;
let webcamStream = null;
let chatMessages = [];

const SARA_RESPONSES = [
  'Obrigada por compartilhar isso comigo. Como esse sentimento se manifesta no seu corpo?',
  'Percebo que isso é importante para você. Vamos explorar um pouco mais?',
  'Entendo. E quando foi a primeira vez que você sentiu algo parecido?',
  'Isso faz muito sentido. O que você acha que poderia te ajudar nesse momento?',
  'Você está indo muito bem. Lembre-se: não há respostas erradas aqui.',
  'Que bom que você consegue articular isso. Já é um grande passo de autoconsciência.',
  'Vamos fazer uma pausa? Às vezes um momento de silêncio ajuda a sedimentar o que sentimos.',
  'Eu percebo padrão semelhante em outros momentos que você compartilhou. Você nota isso também?',
];

export function renderSaraPage(container) {
  // Cleanup previous session
  cleanup();
  
  chatMessages = [
    { from: 'sara', text: 'Olá! É bom ter você aqui. Como você está se sentindo hoje?', time: 'Agora' },
  ];

  container.innerHTML = `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="margin-bottom:var(--space-xl);">
        <h1 class="h1" style="margin-bottom:4px;">Dra. Sara — Sua Terapeuta IA</h1>
        <p class="subtitle">Acolhimento empático 24 horas. Escolha voz ou vídeo para começar.</p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 360px;gap:var(--space-lg);">

        <!-- Main Session Area -->
        <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
          
          <!-- Session Card -->
          <div class="card" style="padding:var(--space-xl);text-align:center;position:relative;overflow:hidden;" id="session-card">
            
            <!-- Idle State -->
            <div id="session-idle">
              <img src="/images/sara.png" alt="Dra. Sara" 
                style="width:120px;height:120px;border-radius:50%;object-fit:cover;border:3px solid var(--accent-sage-bg);margin:0 auto var(--space-md);display:block;" />
              <h2 class="h2" style="margin-bottom:8px;">Sara está aqui para você</h2>
              <p class="subtitle" style="margin-bottom:var(--space-lg);">Quando estiver pronto, escolha como deseja conversar. Sem pressa, sem julgamento.</p>
            </div>

            <!-- Active Session State -->
            <div id="session-active" style="display:none;">
              <div style="position:relative;display:inline-block;margin-bottom:var(--space-md);">
                <img src="/images/sara.png" alt="Dra. Sara" 
                  style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:3px solid var(--accent-sage);" />
                <div id="session-pulse" style="position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--accent-sage);opacity:0;animation:pulse-ring 2s ease-out infinite;"></div>
              </div>
              <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-md);margin-bottom:var(--space-sm);">
                <span id="session-status" style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-base);color:var(--accent-sage);">Sessão em andamento</span>
                <span id="session-timer" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);">00:00</span>
              </div>

              <!-- Waveform -->
              <canvas id="waveform-canvas" width="600" height="60" style="width:100%;height:60px;border-radius:8px;margin-bottom:var(--space-md);"></canvas>

              <!-- Webcam Preview (video mode) -->
              <div id="webcam-wrapper" style="display:none;margin-bottom:var(--space-md);position:relative;border-radius:var(--card-radius-sm);overflow:hidden;max-width:320px;margin-left:auto;margin-right:auto;">
                <video id="webcam-feed" autoplay playsinline muted style="width:100%;height:180px;object-fit:cover;border-radius:var(--card-radius-sm);background:#000;"></video>
                <div style="position:absolute;top:8px;right:8px;padding:4px 10px;background:rgba(0,0,0,0.5);border-radius:999px;color:#fff;font-size:var(--fs-xs);font-weight:var(--fw-semibold);">
                  🔴 AO VIVO
                </div>
                <div id="rppg-overlay" style="position:absolute;bottom:8px;left:8px;padding:4px 10px;background:rgba(163,177,138,0.85);border-radius:999px;color:#fff;font-size:var(--fs-xs);font-weight:var(--fw-semibold);">
                  ♥ <span id="rppg-bpm-overlay">--</span> BPM
                </div>
              </div>
            </div>
          </div>

          <!-- Session Buttons -->
          <div style="display:flex;gap:var(--space-md);" id="session-buttons">
            <button class="btn btn-lg btn-block" id="btn-voice" 
              style="background:var(--accent-sage);color:#fff;flex:1;gap:var(--space-sm);">
              🎙 Conversa por Voz
            </button>
            <button class="btn btn-lg btn-block" id="btn-video" 
              style="background:var(--accent-bronze);color:#fff;flex:1;gap:var(--space-sm);">
              📹 Consulta com Vídeo
            </button>
          </div>

          <!-- End Session Button (hidden initially) -->
          <div id="end-session-wrapper" style="display:none;">
            <button class="btn btn-lg btn-block" id="btn-end-session" 
              style="background:var(--alert-terracotta);color:#fff;">
              ⏹ Encerrar Sessão
            </button>
          </div>

          <!-- Consent Bar -->
          <div class="card card-sm" style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm) var(--space-lg);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2">
              <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <span style="flex:1;font-size:var(--fs-xs);color:var(--text-muted);">Consentimento dinâmico: câmera e voz podem ser desligadas a qualquer momento.</span>
            <button class="btn btn-ghost btn-sm" id="btn-toggle-cam" style="font-size:var(--fs-xs);">📹 Câmera</button>
            <button class="btn btn-ghost btn-sm" id="btn-toggle-mic" style="font-size:var(--fs-xs);">🎙 Mic</button>
          </div>
        </div>

        <!-- Sidebar -->
        <div style="display:flex;flex-direction:column;gap:var(--space-lg);">

          <!-- Biofeedback Card -->
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:var(--space-md);">📊 Biofeedback (rPPG)</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);margin-bottom:var(--space-md);">
              <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
                <span id="bpm-display" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--text-dark);">--</span>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">BPM Atual</p>
              </div>
              <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
                <span id="bpm-status" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-muted);">—</span>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">Estado</p>
              </div>
            </div>
            <canvas id="pulse-wave" width="300" height="60" style="width:100%;height:60px;border-radius:8px;background:var(--bg-champagne);"></canvas>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--space-xs);text-align:center;">Gráfico de onda de pulso — requer sessão ativa</p>
          </div>

          <!-- Chat Log -->
          <div class="card" style="padding:var(--space-lg);display:flex;flex-direction:column;max-height:400px;">
            <h3 class="h3" style="margin-bottom:var(--space-md);">💬 Conversa</h3>
            <div id="chat-log" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:var(--space-sm);padding-right:var(--space-xs);min-height:150px;">
              ${renderChatMessages()}
            </div>
            <div style="margin-top:var(--space-md);display:flex;gap:var(--space-xs);">
              <input type="text" id="chat-input" placeholder="Escreva uma mensagem..."
                style="flex:1;padding:8px 14px;border:1.5px solid var(--card-border);border-radius:999px;font-size:var(--fs-sm);transition:border-color var(--transition-base);"
                onfocus="this.style.borderColor='var(--accent-sage)'" onblur="this.style.borderColor='var(--card-border)'" />
              <button class="btn btn-sage btn-sm" id="btn-send-chat" style="border-radius:999px;padding:8px 16px;">Enviar</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      @keyframes pulse-ring {
        0% { transform: scale(1); opacity: 0.6; }
        100% { transform: scale(1.3); opacity: 0; }
      }
    </style>
  `;

  bindSaraEvents();
}

function renderChatMessages() {
  return chatMessages.map(m => {
    const isSara = m.from === 'sara';
    return `
      <div style="display:flex;gap:var(--space-xs);${isSara ? '' : 'flex-direction:row-reverse;'}">
        <div style="width:28px;height:28px;min-width:28px;border-radius:50%;overflow:hidden;${isSara ? '' : 'background:var(--accent-bronze-bg);display:flex;align-items:center;justify-content:center;'}">
          ${isSara ? '<img src="/images/sara.png" style="width:100%;height:100%;object-fit:cover;" />' : '<span style="font-size:12px;">👤</span>'}
        </div>
        <div style="padding:8px 14px;border-radius:16px;${isSara 
          ? 'background:var(--bg-champagne);border-bottom-left-radius:4px;' 
          : 'background:var(--accent-sage-bg);border-bottom-right-radius:4px;'}max-width:85%;">
          <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">${m.text}</p>
        </div>
      </div>
    `;
  }).join('');
}

function bindSaraEvents() {
  document.getElementById('btn-voice')?.addEventListener('click', () => startSession('voice'));
  document.getElementById('btn-video')?.addEventListener('click', () => startSession('video'));
  document.getElementById('btn-end-session')?.addEventListener('click', endSession);
  
  document.getElementById('btn-send-chat')?.addEventListener('click', sendChatMessage);
  document.getElementById('chat-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendChatMessage();
  });

  document.getElementById('btn-toggle-cam')?.addEventListener('click', () => {
    if (webcamStream) {
      stopWebcam();
      showToast('Câmera desligada', 'info');
    } else {
      showToast('Câmera não está ativa', 'info');
    }
  });

  document.getElementById('btn-toggle-mic')?.addEventListener('click', () => {
    showToast(sessionActive ? 'Microfone mutado' : 'Inicie uma sessão primeiro', sessionActive ? 'info' : 'warning');
  });
}

async function startSession(mode) {
  sessionMode = mode;
  sessionActive = true;
  sessionSeconds = 0;

  // Switch UI states
  document.getElementById('session-idle').style.display = 'none';
  document.getElementById('session-active').style.display = 'block';
  document.getElementById('session-buttons').style.display = 'none';
  document.getElementById('end-session-wrapper').style.display = 'block';

  const statusText = mode === 'voice' ? '🎙 Sessão de Voz' : '📹 Consulta com Vídeo';
  document.getElementById('session-status').textContent = statusText;

  // Start timer
  sessionTimer = setInterval(() => {
    sessionSeconds++;
    const min = Math.floor(sessionSeconds / 60).toString().padStart(2, '0');
    const sec = (sessionSeconds % 60).toString().padStart(2, '0');
    const el = document.getElementById('session-timer');
    if (el) el.textContent = `${min}:${sec}`;
  }, 1000);

  // Start waveform animation
  startWaveform();

  // Start biofeedback simulation
  startBiofeedback();

  // Video mode: request webcam
  if (mode === 'video') {
    try {
      webcamStream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.getElementById('webcam-feed');
      if (video) {
        video.srcObject = webcamStream;
        document.getElementById('webcam-wrapper').style.display = 'block';
      }
      showToast('Câmera ativada — rPPG monitorando', 'success');
    } catch {
      showToast('Câmera não disponível. Continuando sem vídeo.', 'warning');
    }
  }

  showToast(`Sessão de ${mode === 'voice' ? 'voz' : 'vídeo'} iniciada`, 'success');
}

function endSession() {
  sessionActive = false;

  // Stop timer
  clearInterval(sessionTimer);
  sessionTimer = null;

  // Stop animations
  cancelAnimationFrame(waveformAnim);
  clearInterval(bpmInterval);
  cancelAnimationFrame(pulseCanvasAnim);

  // Stop webcam
  stopWebcam();

  // Switch UI
  document.getElementById('session-idle').style.display = 'block';
  document.getElementById('session-active').style.display = 'none';
  document.getElementById('session-buttons').style.display = 'flex';
  document.getElementById('end-session-wrapper').style.display = 'none';
  document.getElementById('webcam-wrapper').style.display = 'none';

  // Reset biofeedback
  const bpm = document.getElementById('bpm-display');
  const status = document.getElementById('bpm-status');
  if (bpm) bpm.textContent = '--';
  if (status) { status.textContent = '—'; status.style.color = 'var(--text-muted)'; }

  const duration = `${Math.floor(sessionSeconds / 60)}min ${sessionSeconds % 60}s`;
  showToast(`Sessão encerrada • Duração: ${duration}`, 'info');

  // Add session summary to chat
  chatMessages.push({
    from: 'sara',
    text: `Sessão encerrada. Duração: ${duration}. Foi ótimo conversar com você. Lembre-se: cada passo conta. 💚`,
  });
  refreshChat();
}

function stopWebcam() {
  if (webcamStream) {
    webcamStream.getTracks().forEach(t => t.stop());
    webcamStream = null;
    const video = document.getElementById('webcam-feed');
    if (video) video.srcObject = null;
    document.getElementById('webcam-wrapper').style.display = 'none';
  }
}

function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const text = input?.value.trim();
  if (!text) return;

  chatMessages.push({ from: 'user', text });
  input.value = '';
  refreshChat();

  // Simulate Sara thinking...
  setTimeout(() => {
    const response = SARA_RESPONSES[Math.floor(Math.random() * SARA_RESPONSES.length)];
    chatMessages.push({ from: 'sara', text: response });
    refreshChat();
  }, 1200 + Math.random() * 1500);
}

function refreshChat() {
  const log = document.getElementById('chat-log');
  if (log) {
    log.innerHTML = renderChatMessages();
    log.scrollTop = log.scrollHeight;
  }
}

// ── Waveform Animation ──
function startWaveform() {
  const canvas = document.getElementById('waveform-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  let phase = 0;

  function draw() {
    if (!sessionActive) return;
    ctx.clearRect(0, 0, w, h);

    // Draw multiple sine waves
    const waves = [
      { freq: 0.02, amp: 0.6, speed: 0.04, color: 'rgba(163,177,138,0.6)' },
      { freq: 0.015, amp: 0.4, speed: 0.03, color: 'rgba(212,163,115,0.4)' },
      { freq: 0.025, amp: 0.3, speed: 0.05, color: 'rgba(163,177,138,0.3)' },
    ];

    waves.forEach(wave => {
      ctx.beginPath();
      ctx.strokeStyle = wave.color;
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x++) {
        const noise = Math.sin(x * 0.1 + phase * 3) * 2;
        const y = h / 2 + Math.sin(x * wave.freq + phase * wave.speed * 60) * (h * wave.amp / 2) + noise;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    });

    phase += 0.016;
    waveformAnim = requestAnimationFrame(draw);
  }

  draw();
}

// ── Biofeedback Simulation ──
function startBiofeedback() {
  let currentBpm = 72;

  bpmInterval = setInterval(() => {
    if (!sessionActive) return;
    // Simulate realistic BPM fluctuation
    currentBpm += (Math.random() - 0.5) * 4;
    currentBpm = Math.max(58, Math.min(110, currentBpm));
    const bpm = Math.round(currentBpm);

    const bpmEl = document.getElementById('bpm-display');
    const statusEl = document.getElementById('bpm-status');
    const overlayEl = document.getElementById('rppg-bpm-overlay');

    if (bpmEl) bpmEl.textContent = bpm;
    if (overlayEl) overlayEl.textContent = bpm;

    if (statusEl) {
      if (bpm < 65) {
        statusEl.textContent = 'Calmo';
        statusEl.style.color = 'var(--mood-calm)';
      } else if (bpm < 85) {
        statusEl.textContent = 'Normal';
        statusEl.style.color = 'var(--accent-sage)';
      } else if (bpm < 100) {
        statusEl.textContent = 'Elevado';
        statusEl.style.color = 'var(--accent-bronze)';
      } else {
        statusEl.textContent = 'Alerta';
        statusEl.style.color = 'var(--alert-terracotta)';
      }
    }
  }, 1500);

  // Pulse wave canvas
  startPulseWave();
}

function startPulseWave() {
  const canvas = document.getElementById('pulse-wave');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const data = new Array(w).fill(h / 2);
  let idx = 0;

  function draw() {
    if (!sessionActive) return;

    // Generate heartbeat-like signal
    const t = idx * 0.15;
    const heartbeat = Math.sin(t) * 8 + Math.sin(t * 2.5) * 4 + Math.sin(t * 0.7) * 3 + (Math.random() - 0.5) * 2;
    data.push(h / 2 - heartbeat);
    if (data.length > w) data.shift();

    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.strokeStyle = '#A3B18A';
    ctx.lineWidth = 1.5;
    data.forEach((y, x) => {
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    idx++;
    pulseCanvasAnim = requestAnimationFrame(draw);
  }

  draw();
}

function cleanup() {
  sessionActive = false;
  clearInterval(sessionTimer);
  clearInterval(bpmInterval);
  cancelAnimationFrame(waveformAnim);
  cancelAnimationFrame(pulseCanvasAnim);
  stopWebcam();
}
