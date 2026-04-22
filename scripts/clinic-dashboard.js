/**
 * SOMA MINDCARE — Clinic Dashboard Renderer
 * Renders the professional/clinic-facing dashboard
 * (No Dra. Sara here — she is patient-facing only)
 */

import { MoodMapAurora } from './mood-map.js';

// Mock patient data
const patients = [
  {
    name: 'Mariana S.',
    avatar: '/images/mariana.png',
    quote: 'Hoje me senti mais leve após a caminhada.',
    stability: 88,
    trend: '+3%',
    lastSession: 'Há 2 dias',
    riskLevel: 'low',
  },
  {
    name: 'João P.',
    avatar: '/images/joao.png',
    quote: 'Senti alívio após o diálogo sobre o controle.',
    stability: 75,
    trend: '+7%',
    lastSession: 'Há 1 dia',
    riskLevel: 'medium',
  },
  {
    name: 'Ana K.',
    avatar: '/images/ana.png',
    quote: 'Dificuldade para dormir, autocrítica recorrente.',
    stability: 62,
    trend: '-2%',
    lastSession: 'Há 4 dias',
    riskLevel: 'high',
  },
];

export function renderClinicDashboard(container) {
  container.innerHTML = `
    <div class="clinic-dashboard">
      <!-- ═══ LEFT COLUMN ═══ -->
      <div class="clinic-left">

        <!-- Clinic Overview Card (replaces Sara — she is patient-only) -->
        <div class="card" id="clinic-overview-card" style="padding: var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
            <div class="icon-circle icon-circle-sage" style="width:52px;height:52px;min-width:52px;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div>
              <h2 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);">Painel da Clínica</h2>
              <p class="subtitle">Visão geral dos seus pacientes</p>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);">
            <div style="background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);padding:var(--space-md);text-align:center;">
              <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-sage);">3</span>
              <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:4px;">Pacientes Ativos</p>
            </div>
            <div style="background:var(--accent-bronze-bg);border-radius:var(--card-radius-xs);padding:var(--space-md);text-align:center;">
              <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-bronze);">12</span>
              <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:4px;">Sessões (Semana)</p>
            </div>
          </div>

          <div class="divider"></div>

          <div style="display:flex;flex-direction:column;gap:var(--space-xs);">
            <p style="font-size:var(--fs-sm);color:var(--text-body);">
              <span style="color:var(--alert-terracotta);font-weight:var(--fw-semibold);">1</span> alerta ativo de crise
            </p>
            <p style="font-size:var(--fs-sm);color:var(--text-body);">
              <span style="color:var(--accent-sage);font-weight:var(--fw-semibold);">2</span> pacientes em progresso positivo
            </p>
          </div>
        </div>

        <!-- Abordagens Terapêuticas da IA -->
        <div class="card specialties-card" id="specialties-card">
          <h3 class="specialties-title">Abordagens da IA Sara</h3>
          <p class="subtitle" style="margin-bottom:var(--space-md);">Técnicas utilizadas com os pacientes</p>
          <div class="specialty-list">
            <div class="specialty-item">Reestruturação Cognitiva (TCC)</div>
            <div class="specialty-item">Clareza e Propósito (Estoicismo/Logoterapia)</div>
            <div class="specialty-item">Gestão de Crise e Ansiedade</div>
            <div class="specialty-item">Acompanhamento Silencioso<br/><span style="color:var(--text-muted);font-size:var(--fs-xs);">(A ponte com o terapeuta)</span></div>
          </div>
        </div>

        <!-- Stability Score (Aggregate) -->
        <div class="card stability-card" id="stability-card">
          <p class="subtitle" style="margin-bottom:var(--space-sm);">Média geral dos pacientes</p>
          <div class="stability-score">
            <span class="stability-number">92%</span>
            <div class="stability-meta">
              <span class="stability-label">Índice de<br/>Estabilidade Emocional</span>
              <span class="badge badge-improvement">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 12l2 2 4-4"/>
                </svg>
                +5% MELHORA
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══ CENTER COLUMN ═══ -->
      <div class="clinic-center">

        <!-- Mood Map Aggregated -->
        <div class="card mood-map-card" id="mood-map-card">
          <div class="mood-map-card-header">
            <div>
              <h2 class="h2">Mood Map</h2>
              <p class="subtitle">Evolução with selected patient</p>
            </div>
            <div class="dropdown">
              <button class="dropdown-trigger" id="patient-selector">
                <span>6x selected patient</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
            </div>
          </div>
          <p class="subtitle" style="margin-bottom: var(--space-sm);">Atmosfera Emocional (Semana)</p>
          <div class="mood-map-container" style="height: 280px; border-radius: var(--card-radius-sm);">
            <canvas id="mood-map-clinic" class="mood-map-canvas"></canvas>
          </div>
          <div class="mood-map-dots" style="margin-top: var(--space-sm);">
            <div class="mood-map-dot active"></div>
            <div class="mood-map-dot"></div>
            <div class="mood-map-dot"></div>
            <div class="mood-map-dot"></div>
          </div>
        </div>

      </div>

      <!-- ═══ RIGHT COLUMN ═══ -->
      <div class="clinic-right">
        <h3 class="patients-section-title">Patient Cards</h3>
        <div class="patient-cards-list" id="patient-cards-list">
          ${patients.map(p => renderPatientCard(p)).join('')}
        </div>
      </div>

      <!-- ═══ BOTTOM ROW ═══ -->
      <div class="clinic-bottom">

        <!-- Insights Panel -->
        <div class="card insights-card" id="insights-card">
          <h3 class="insights-title">Insights Panel</h3>
          <div class="insights-grid">
            <div class="insight-item">
              <div class="icon-circle icon-circle-sage insight-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
                </svg>
              </div>
              <h4 class="insight-title">Narrativas</h4>
              <p class="insight-desc">(Temas principais e nuvem de conceitos suaves)</p>
            </div>
            <div class="insight-item">
              <div class="icon-circle icon-circle-bronze insight-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                  <path d="M2 12h20"/>
                </svg>
              </div>
              <h4 class="insight-title">Padrões</h4>
              <p class="insight-desc">(Tendências e gatilhos cognitivos)</p>
            </div>
            <div class="insight-item">
              <div class="icon-circle icon-circle-sage insight-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
              </div>
              <h4 class="insight-title">Ação Recomendada</h4>
              <p class="insight-desc">(Sugestões para intervenção)</p>
            </div>
          </div>
        </div>

        <!-- Crisis Brief -->
        <div class="crisis-brief" id="crisis-brief">
          <div class="crisis-brief-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m5 12 7-7 7 7"/>
              <path d="M12 19V5"/>
            </svg>
          </div>
          <div>
            <div class="crisis-brief-title">Observação prioritária</div>
            <p class="crisis-brief-text">Padrão de insônia e autocrítica detectado. Revisar áudio de crise de quinta-feira.</p>
          </div>
        </div>

      </div>
    </div>
  `;

  // Initialize Mood Map
  const moodCanvas = document.getElementById('mood-map-clinic');
  if (moodCanvas) {
    const moodMap = new MoodMapAurora(moodCanvas, {
      colors: [
        { r: 232, g: 213, b: 196, a: 0.6 },
        { r: 181, g: 201, b: 168, a: 0.55 },
        { r: 212, g: 135, b: 143, a: 0.5 },
        { r: 123, g: 167, b: 194, a: 0.5 },
        { r: 168, g: 200, b: 184, a: 0.4 },
      ]
    });
    // Different mood emphasis for the clinic view
    moodMap.setMoodWeights({ warm: 0.5, calm: 0.6, stress: 0.5, sadness: 0.4, joy: 0.5 });
  }

  // Patient card interactions
  document.querySelectorAll('.patient-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.patient-card').forEach(c => c.style.borderColor = '');
      card.style.borderColor = 'var(--accent-sage)';
    });
  });

  // Mood map dot interactions
  document.querySelectorAll('.mood-map-dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.mood-map-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });
}

function renderPatientCard(patient) {
  return `
    <div class="patient-card" data-patient="${patient.name}">
      <img src="${patient.avatar}" alt="${patient.name}" class="avatar avatar-lg" />
      <div class="patient-card-info">
        <div class="patient-card-name">${patient.name}</div>
        <div class="patient-card-quote">"${patient.quote}"</div>
      </div>
      <div class="patient-card-actions">
        <button class="btn-icon" aria-label="Editar notas" title="Editar notas">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
          </svg>
        </button>
        <button class="btn-icon" aria-label="Ligar" title="Ligar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </button>
        <button class="btn-icon" aria-label="Grupo" title="Grupo">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </button>
      </div>
    </div>
  `;
}
