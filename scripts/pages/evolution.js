/**
 * SOMA MINDCARE — Patient: Evolução (Interactive Progress Tracking)
 * Mood Map with switchable states, period selector with data changes,
 * animated bar chart, interactive milestones
 */

import { MoodMapAurora } from '../mood-map.js';
import { showToast } from '../toast.js';

// ── Period-specific data ──
const PERIOD_DATA = {
  week: {
    days: [
      { day: 'Seg', clarity: 72, stability: 68, mood: 'stress' },
      { day: 'Ter', clarity: 75, stability: 71, mood: 'warm' },
      { day: 'Qua', clarity: 80, stability: 76, mood: 'calm' },
      { day: 'Qui', clarity: 74, stability: 70, mood: 'sadness' },
      { day: 'Sex', clarity: 82, stability: 80, mood: 'calm' },
      { day: 'Sáb', clarity: 88, stability: 85, mood: 'joy' },
      { day: 'Dom', clarity: 88, stability: 87, mood: 'peace' },
    ],
    clarityScore: 88, stabilityScore: 85,
    clarityDelta: '+4% vs semana anterior', stabilityDelta: '+7% vs semana anterior',
    moodWeights: { warm: 0.5, calm: 0.7, stress: 0.3, sadness: 0.2, joy: 0.6 },
  },
  month: {
    days: [
      { day: 'Sem 1', clarity: 65, stability: 58, mood: 'stress' },
      { day: 'Sem 2', clarity: 70, stability: 64, mood: 'warm' },
      { day: 'Sem 3', clarity: 78, stability: 72, mood: 'calm' },
      { day: 'Sem 4', clarity: 88, stability: 85, mood: 'joy' },
    ],
    clarityScore: 75, stabilityScore: 70,
    clarityDelta: '+12% vs mês anterior', stabilityDelta: '+15% vs mês anterior',
    moodWeights: { warm: 0.4, calm: 0.5, stress: 0.4, sadness: 0.3, joy: 0.5 },
  },
  all: {
    days: [
      { day: 'Jan', clarity: 50, stability: 42, mood: 'stress' },
      { day: 'Fev', clarity: 58, stability: 52, mood: 'sadness' },
      { day: 'Mar', clarity: 65, stability: 60, mood: 'warm' },
      { day: 'Abr', clarity: 88, stability: 85, mood: 'joy' },
    ],
    clarityScore: 65, stabilityScore: 60,
    clarityDelta: '+38% desde o início', stabilityDelta: '+43% desde o início',
    moodWeights: { warm: 0.4, calm: 0.4, stress: 0.5, sadness: 0.4, joy: 0.4 },
  },
};

const MOOD_STATES = [
  { label: 'Atual', weights: { warm: 0.5, calm: 0.7, stress: 0.3, sadness: 0.2, joy: 0.6 } },
  { label: 'Calmo', weights: { warm: 0.3, calm: 0.9, stress: 0.1, sadness: 0.1, joy: 0.7 } },
  { label: 'Estresse', weights: { warm: 0.2, calm: 0.2, stress: 0.8, sadness: 0.4, joy: 0.1 } },
  { label: 'Tristeza', weights: { warm: 0.3, calm: 0.3, stress: 0.3, sadness: 0.8, joy: 0.1 } },
];

const milestones = [
  { icon: '🎯', title: '7 dias consecutivos', desc: 'Você registrou pensamentos por 7 dias seguidos!', date: '20 Abr', done: true },
  { icon: '🧘', title: '5 respirações guiadas', desc: 'Completou 5 sessões de respiração guiada.', date: '18 Abr', done: true },
  { icon: '💬', title: '10 diálogos com Sara', desc: 'Você conversou com a Sara 10 vezes.', date: '15 Abr', done: true },
  { icon: '📈', title: 'Clareza acima de 85%', desc: 'Sua clareza cognitiva superou 85% por 3 dias.', date: 'Em progresso', done: false },
];

function getMoodColor(mood) {
  const map = {
    stress: '#D4878F', warm: '#E8D5C4', calm: '#B5C9A8',
    sadness: '#7BA7C2', joy: '#F0D98C', peace: '#A8C8B8',
  };
  return map[mood] || '#B5C9A8';
}

let moodMapInstance = null;
let currentPeriod = 'week';

export function renderEvolutionPage(container) {
  currentPeriod = 'week';

  container.innerHTML = buildPage(PERIOD_DATA.week);

  // Init mood map
  initMoodMap(PERIOD_DATA.week.moodWeights);

  // Bind period selector
  bindPeriodSelector();

  // Bind mood dots
  bindMoodDots();
}

function buildPage(data) {
  return `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="margin-bottom:var(--space-xl);">
        <h1 class="h1" style="margin-bottom:4px;">Minha Evolução</h1>
        <p class="subtitle">Acompanhe o seu progresso emocional e cognitivo ao longo do tempo.</p>
      </div>

      <!-- Period Selector -->
      <div style="display:flex;gap:var(--space-xs);margin-bottom:var(--space-xl);">
        <button class="btn btn-sm ${currentPeriod === 'week' ? 'btn-sage' : 'btn-outline'} period-btn" data-period="week">Esta Semana</button>
        <button class="btn btn-sm ${currentPeriod === 'month' ? 'btn-sage' : 'btn-outline'} period-btn" data-period="month">Este Mês</button>
        <button class="btn btn-sm ${currentPeriod === 'all' ? 'btn-sage' : 'btn-outline'} period-btn" data-period="all">Tudo</button>
      </div>

      <!-- Top Row: Mood Map + Score -->
      <div style="display:grid;grid-template-columns:1fr 340px;gap:var(--space-lg);margin-bottom:var(--space-xl);">

        <!-- Large Mood Map -->
        <div class="card" style="padding:var(--space-lg);">
          <h2 class="h2" style="margin-bottom:4px;">Mood Map — Atmosfera Emocional</h2>
          <p class="subtitle" style="margin-bottom:var(--space-md);">Visualização do seu estado emocional ao longo da semana</p>
          <div class="mood-map-container" style="height:280px;border-radius:var(--card-radius-sm);">
            <canvas id="evolution-mood-map" class="mood-map-canvas"></canvas>
          </div>
          <div class="mood-map-dots" style="margin-top:var(--space-sm);display:flex;align-items:center;justify-content:center;gap:var(--space-sm);">
            ${MOOD_STATES.map((s, i) => `
              <button class="mood-dot-btn ${i === 0 ? 'active' : ''}" data-mood-idx="${i}" 
                style="padding:4px 14px;border-radius:999px;font-size:var(--fs-xs);cursor:pointer;
                  border:1.5px solid var(--card-border);
                  background:${i === 0 ? 'var(--accent-sage-bg)' : 'transparent'};
                  color:${i === 0 ? 'var(--accent-sage)' : 'var(--text-muted)'};
                  font-family:var(--font-heading);font-weight:var(--fw-semibold);
                  transition:all var(--transition-fast);">
                ${s.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Score Cards -->
        <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
          <div class="card" style="padding:var(--space-lg);text-align:center;">
            <p class="subtitle" style="margin-bottom:var(--space-sm);">Clareza Cognitiva</p>
            <span id="clarity-score" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:4rem;color:var(--text-dark);line-height:1;letter-spacing:-0.02em;">${data.clarityScore}%</span>
            <div style="margin-top:var(--space-sm);">
              <span class="badge badge-improvement" id="clarity-delta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4"/></svg>
                ${data.clarityDelta}
              </span>
            </div>
          </div>
          <div class="card" style="padding:var(--space-lg);text-align:center;">
            <p class="subtitle" style="margin-bottom:var(--space-sm);">Estabilidade Emocional</p>
            <span id="stability-score" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:4rem;color:var(--text-dark);line-height:1;letter-spacing:-0.02em;">${data.stabilityScore}%</span>
            <div style="margin-top:var(--space-sm);">
              <span class="badge badge-improvement" id="stability-delta">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4"/></svg>
                ${data.stabilityDelta}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bar Chart -->
      <div class="card" style="padding:var(--space-lg);margin-bottom:var(--space-xl);">
        <h3 class="h3" style="margin-bottom:var(--space-lg);">Clareza Cognitiva — Dia a Dia</h3>
        <div id="bar-chart" style="display:flex;align-items:flex-end;gap:var(--space-md);height:200px;">
          ${renderBars(data.days)}
        </div>
      </div>

      <!-- Bottom Row: Milestones + Insights -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);">
        
        <!-- Milestones -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">🏆 Conquistas</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${milestones.map((m, i) => `
              <div class="milestone-item" data-idx="${i}" style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm);border-radius:var(--card-radius-xs);background:${m.done ? 'var(--accent-sage-bg)' : 'var(--bg-champagne)'};opacity:${m.done ? '1' : '0.7'};cursor:pointer;transition:all var(--transition-base);"
                onmouseenter="this.style.transform='translateX(4px)'" onmouseleave="this.style.transform='translateX(0)'">
                <span style="font-size:1.5rem;">${m.icon}</span>
                <div style="flex:1;">
                  <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);${m.done ? '' : 'opacity:0.7;'}">${m.title}</p>
                  <p style="font-size:var(--fs-xs);color:var(--text-muted);">${m.desc}</p>
                </div>
                <span style="font-size:var(--fs-xs);color:${m.done ? 'var(--accent-sage)' : 'var(--text-light)'};font-weight:var(--fw-semibold);">${m.date}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Weekly Insights -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">🧠 Insights da Semana</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-md);">
            
            <div style="padding:var(--space-md);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--accent-sage);">
              <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--accent-sage);margin-bottom:4px;">Padrão Positivo</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">Sua clareza aumenta nos dias em que você pratica atividade física. As entradas de sábado e domingo mostraram os maiores ganhos.</p>
            </div>

            <div style="padding:var(--space-md);background:var(--alert-terracotta-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--alert-terracotta);">
              <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--alert-terracotta);margin-bottom:4px;">Ponto de Atenção</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">Pensamentos absolutos ("nunca", "sempre") apareceram em 50% das entradas. O Agente Stoic está preparando exercícios de reestruturação.</p>
            </div>

            <div style="padding:var(--space-md);background:var(--accent-bronze-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--accent-bronze);">
              <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--accent-bronze-dark);margin-bottom:4px;">Sugestão do STOIC</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">"Concentre-se naquilo que depende de você. O resto é paisagem." — Exercício: liste 3 ações sob seu controle hoje.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBars(days) {
  return days.map(d => `
    <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:var(--space-xs);height:100%;">
      <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:var(--text-dark);">${d.clarity}%</span>
      <div style="width:100%;flex:1;display:flex;align-items:flex-end;">
        <div class="bar-fill" style="width:100%;height:0;background:linear-gradient(180deg, ${getMoodColor(d.mood)}, ${getMoodColor(d.mood)}88);border-radius:12px 12px 4px 4px;transition:height 0.8s cubic-bezier(0.34,1.56,0.64,1);min-height:20px;"
          data-target-height="${d.clarity}%"></div>
      </div>
      <span style="font-family:var(--font-heading);font-weight:var(--fw-medium);font-size:var(--fs-xs);color:var(--text-muted);">${d.day}</span>
    </div>
  `).join('');
}

function animateBars() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      bar.style.height = bar.dataset.targetHeight;
    });
  });
}

function initMoodMap(weights) {
  const canvas = document.getElementById('evolution-mood-map');
  if (canvas) {
    moodMapInstance = new MoodMapAurora(canvas);
    moodMapInstance.setMoodWeights(weights);
  }
}

function bindPeriodSelector() {
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const period = btn.dataset.period;
      if (period === currentPeriod) return;
      currentPeriod = period;

      // Update button styles
      document.querySelectorAll('.period-btn').forEach(b => {
        b.classList.remove('btn-sage');
        b.classList.add('btn-outline');
      });
      btn.classList.remove('btn-outline');
      btn.classList.add('btn-sage');

      // Update data
      const data = PERIOD_DATA[period];
      
      // Animate scores
      animateScore('clarity-score', data.clarityScore);
      animateScore('stability-score', data.stabilityScore);
      
      // Update deltas
      document.getElementById('clarity-delta').innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4"/></svg>
        ${data.clarityDelta}
      `;
      document.getElementById('stability-delta').innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 12l2 2 4-4"/></svg>
        ${data.stabilityDelta}
      `;

      // Update bar chart with animation
      const chart = document.getElementById('bar-chart');
      if (chart) {
        // First collapse bars
        chart.querySelectorAll('.bar-fill').forEach(bar => bar.style.height = '0');
        
        setTimeout(() => {
          chart.innerHTML = renderBars(data.days);
          setTimeout(animateBars, 50);
        }, 400);
      }

      // Update mood map
      if (moodMapInstance) {
        moodMapInstance.setMoodWeights(data.moodWeights);
      }

      const labels = { week: 'Esta Semana', month: 'Este Mês', all: 'Todo o Período' };
      showToast(`Exibindo: ${labels[period]}`, 'info', 2000);
    });
  });

  // Initial bar animation
  setTimeout(animateBars, 300);
}

function bindMoodDots() {
  document.querySelectorAll('.mood-dot-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.moodIdx);
      
      // Update button styles
      document.querySelectorAll('.mood-dot-btn').forEach(b => {
        b.style.background = 'transparent';
        b.style.color = 'var(--text-muted)';
        b.style.borderColor = 'var(--card-border)';
      });
      btn.style.background = 'var(--accent-sage-bg)';
      btn.style.color = 'var(--accent-sage)';
      btn.style.borderColor = 'var(--accent-sage)';

      // Update mood map
      if (moodMapInstance) {
        moodMapInstance.setMoodWeights(MOOD_STATES[idx].weights);
      }
    });
  });
}

function animateScore(elementId, targetValue) {
  const el = document.getElementById(elementId);
  if (!el) return;
  
  const currentValue = parseInt(el.textContent);
  const diff = targetValue - currentValue;
  const steps = 30;
  const stepDuration = 600 / steps;
  let step = 0;

  const interval = setInterval(() => {
    step++;
    const progress = step / steps;
    // Ease out
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(currentValue + diff * eased);
    el.textContent = `${value}%`;
    
    if (step >= steps) {
      clearInterval(interval);
      el.textContent = `${targetValue}%`;
    }
  }, stepDuration);
}
