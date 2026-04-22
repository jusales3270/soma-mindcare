/**
 * SOMA MINDCARE — Patient Dashboard Renderer
 * Renders the complete patient-facing dashboard
 */

import { MoodMapAurora } from './mood-map.js';
import { ThoughtDiary } from './thought-diary.js';

export function renderPatientDashboard(container) {
  container.innerHTML = `
    <div class="patient-dashboard">
      <!-- ═══ LEFT COLUMN ═══ -->
      <div class="patient-left">

        <!-- Fale com a Sara -->
        <div class="card card-flush sara-card" id="sara-card">
          <img src="/images/sara.png" alt="Dra. Sara" class="sara-card-image" />
          <div class="sara-card-content">
            <h2 class="sara-card-title">Fale com a Sara - 24/7</h2>
            <p class="sara-card-subtitle">Dra. Sara está pronta para ouvir você.</p>
            
            <div style="display:flex;flex-direction:column;gap:var(--space-sm);">
              <!-- Voice Button -->
              <button class="btn btn-primary sara-btn" id="btn-start-voice">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" x2="12" y1="19" y2="22"/>
                </svg>
                Iniciar Conversa (Voz)
              </button>

              <!-- Video/Webcam Button -->
              <button class="btn btn-sage sara-btn" id="btn-start-video">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/>
                  <rect x="2" y="6" width="14" height="12" rx="2"/>
                </svg>
                Consulta com Vídeo (Webcam)
              </button>
            </div>

            <!-- Privacy note -->
            <div style="display:flex;align-items:flex-start;gap:var(--space-xs);margin-top:var(--space-md);padding:var(--space-sm);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-sage)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="min-width:16px;margin-top:2px;">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">
                A webcam é usada para leitura de bem-estar (rPPG). Você pode desligar a qualquer momento. Nenhuma imagem é armazenada.
              </p>
            </div>
          </div>
        </div>

        <!-- Micro-intervenções -->
        <div class="card interventions-card" id="interventions-card">
          <h3 class="interventions-title">Micro-intervenções Rápidas</h3>

          <div class="intervention-item" id="intervention-breathing">
            <div class="icon-circle icon-circle-sage">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6.081 20C2.572 20 .46 16.6 2.132 13.631A9.58 9.58 0 0 1 4.5 10.5"/>
                <path d="M17.919 20c3.509 0 5.621-3.4 3.949-6.369A9.58 9.58 0 0 0 19.5 10.5"/>
                <path d="M12 2C7.17 2 4.073 7.334 6.292 11.472"/>
                <path d="M12 2c4.83 0 7.927 5.334 5.708 9.472"/>
                <circle cx="12" cy="15" r="2"/>
              </svg>
            </div>
            <span class="intervention-item-text">Respiração Guiada</span>
          </div>

          <div class="intervention-item" id="intervention-grounding">
            <div class="icon-circle icon-circle-sage">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="5" r="3"/>
                <line x1="12" x2="12" y1="22" y2="8"/>
                <path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
              </svg>
            </div>
            <span class="intervention-item-text">Aterramento (Grounding)</span>
          </div>

          <div class="intervention-item" id="intervention-stoic">
            <div class="icon-circle icon-circle-sage">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <span class="intervention-item-text">Reflexão Estoica</span>
          </div>
        </div>
      </div>

      <!-- ═══ CENTER COLUMN ═══ -->
      <div class="patient-center">
        <div>
          <h2 class="diary-section-title">Meu Diário de Pensamentos</h2>
          <p class="diary-section-subtitle">Build o equilíbrio: cada bolha representa different thoughts</p>
        </div>
        <div class="card card-flush" style="padding: var(--space-md);">
          <div class="thought-diary" id="thought-diary-container"></div>
        </div>
      </div>

      <!-- ═══ RIGHT COLUMN ═══ -->
      <div class="patient-right">

        <!-- Mood Map -->
        <div class="card mood-section" id="mood-section">
          <h3 class="h3">Mood Map</h3>
          <p class="subtitle" style="margin-bottom: var(--space-sm);">Sua Atmosfera Emocional (A semana)</p>
          <div class="mood-map-container" style="height: 150px; border-radius: var(--card-radius-sm);">
            <canvas id="mood-map-patient" class="mood-map-canvas"></canvas>
          </div>
          <p class="subtitle" style="margin-top: var(--space-xs); text-align: center;">Visualização do seu progresso</p>
        </div>

        <!-- Clarity Score -->
        <div class="card" id="clarity-card">
          <div class="clarity-score">
            <span class="clarity-number">88%</span>
            <div class="clarity-meta">
              <span class="clarity-label">Índice de<br/>Clareza Cognitiva</span>
              <span class="badge badge-improvement">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                +4% MELHORA
              </span>
            </div>
          </div>
        </div>

        <!-- Refinamento do Pensamento -->
        <div class="card refinement-card" id="refinement-card">
          <h3 class="refinement-title">Refinamento do Pensamento</h3>
          <p class="refinement-subtitle">Simple insights based on meu was entradas anteriores.</p>
          <p class="refinement-item">• <strong>Padrão identificado:</strong> Pensamento "sempre"/"nunca".</p>
          <p class="refinement-item">• <em>Lembrete Estoico:</em> "Foque no que você controla".</p>
        </div>

        <!-- Compartilhar com Terapeuta -->
        <div class="card share-card" id="share-card">
          <h3 class="share-title">Compartilhar com seu Terapeuta</h3>
          <p class="share-text">Você decide quando enviar um resumo da sua semana para o seu profissional humano. Sempre anônimo até você compartilhar.</p>
          <button class="btn btn-outline btn-block" id="btn-share-summary">
            Gerar Resumo Semanal
          </button>
        </div>

      </div>
    </div>
  `;

  // Initialize Mood Map
  const moodCanvas = document.getElementById('mood-map-patient');
  if (moodCanvas) {
    const moodMap = new MoodMapAurora(moodCanvas, {
      colors: [
        { r: 232, g: 213, b: 196, a: 0.65 },
        { r: 181, g: 201, b: 168, a: 0.6 },
        { r: 212, g: 135, b: 143, a: 0.4 },
        { r: 123, g: 167, b: 194, a: 0.35 },
        { r: 240, g: 217, b: 140, a: 0.3 },
      ]
    });
    moodMap.setMoodWeights({ warm: 0.6, calm: 0.8, stress: 0.3, sadness: 0.2, joy: 0.7 });
  }

  // Initialize Thought Diary
  const diaryContainer = document.getElementById('thought-diary-container');
  if (diaryContainer) {
    new ThoughtDiary(diaryContainer);
  }

  // Button interactions — Voice
  document.getElementById('btn-start-voice')?.addEventListener('click', () => {
    const btn = document.getElementById('btn-start-voice');
    btn.innerHTML = `
      <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:#fff;animation:pulse 1.5s infinite;"></span>
      Ouvindo...
    `;
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-sage');
  });

  // Button interactions — Video/Webcam
  document.getElementById('btn-start-video')?.addEventListener('click', () => {
    const btn = document.getElementById('btn-start-video');
    
    // Phase 1: Requesting permission
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:pulse 1s infinite;">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
      Solicitando permissão...
    `;
    btn.style.opacity = '0.8';
    
    // Phase 2: Simulated camera active state
    setTimeout(() => {
      btn.innerHTML = `
        <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 8px rgba(255,255,255,0.6);animation:pulse 2s infinite;"></span>
        Câmera Ativa — rPPG Monitorando
      `;
      btn.style.opacity = '1';
      btn.style.background = 'var(--accent-sage)';

      // Add a small webcam indicator to the Sara card
      const saraCard = document.getElementById('sara-card');
      if (saraCard && !document.getElementById('webcam-indicator')) {
        const indicator = document.createElement('div');
        indicator.id = 'webcam-indicator';
        indicator.style.cssText = 'position:absolute;top:12px;right:12px;display:flex;align-items:center;gap:6px;background:rgba(0,0,0,0.6);color:#fff;padding:4px 10px;border-radius:999px;font-size:11px;font-family:var(--font-heading);backdrop-filter:blur(8px);z-index:5;';
        indicator.innerHTML = `
          <span style="width:8px;height:8px;border-radius:50%;background:#4ADE80;animation:pulse 2s infinite;"></span>
          LIVE
          <button onclick="this.parentElement.remove();document.getElementById('btn-start-video').innerHTML='<svg width=18 height=18 viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'2\\' stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\'><path d=\\'m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\\'/><rect x=\\'2\\' y=\\'6\\' width=\\'14\\' height=\\'12\\' rx=\\'2\\'/></svg>Consulta com Vídeo (Webcam)';document.getElementById('btn-start-video').style.background='';" style="background:none;border:none;color:#fff;cursor:pointer;font-size:16px;padding:0 0 0 4px;line-height:1;">✕</button>
        `;
        saraCard.style.position = 'relative';
        saraCard.appendChild(indicator);
      }
    }, 1500);
  });

  // Intervention hover effects
  document.querySelectorAll('.intervention-item').forEach(item => {
    item.addEventListener('click', () => {
      item.style.background = 'var(--accent-sage-bg)';
      item.style.paddingLeft = 'var(--space-md)';
      setTimeout(() => {
        item.style.background = '';
        item.style.paddingLeft = '';
      }, 1500);
    });
  });
}
