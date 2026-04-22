/**
 * SOMA MINDCARE — Clinic: Insights (Interactive Analytics)
 * Aggregated patterns, narratives, triggers, word cloud, recommendations
 */

import { showToast } from '../toast.js';

const DATA = {
  week: {
    kpis: [
      { v: '27', l: 'Sessões', c: 'var(--accent-sage)' },
      { v: '4.2', l: 'Entradas/Dia', c: 'var(--accent-bronze)' },
      { v: '75%', l: 'Estabilidade', c: 'var(--text-dark)' },
      { v: '6.1', l: 'Intensidade Média', c: 'var(--alert-terracotta)' },
      { v: '12', l: 'Insights Gerados', c: 'var(--accent-sage)' }
    ],
    narratives: [
      { t: 'Controle e Perfeccionismo', d: 'Presente em 67% dos pacientes. Pensamentos do tipo "preciso controlar tudo" e "se não for perfeito, falhou".', p: 67, c: 'var(--accent-bronze)' },
      { t: 'Autocrítica e Autodesvalorização', d: 'Presente em 50% dos pacientes. Padrão "nunca faço nada certo".', p: 50, c: 'var(--alert-terracotta)' },
      { t: 'Busca por Conexão', d: 'Presente em 33% dos pacientes. Narrativas sobre solidão apesar de rodeado por pessoas.', p: 33, c: 'var(--mood-sadness)' }
    ],
    triggers: [
      { l: 'Cobranças no Trabalho', p: 42, c: 'var(--alert-terracotta)' },
      { l: 'Conflitos Interpessoais', p: 28, c: 'var(--accent-bronze)' },
      { l: 'Insônia e Cansaço', p: 18, c: 'var(--mood-sadness)' },
      { l: 'Comparação Social', p: 8, c: 'var(--text-muted)' },
      { l: 'Solidão/Isolamento', p: 4, c: 'var(--text-light)' }
    ],
    emotions: [
      { l: 'Ansiedade', p: 35, c: 'var(--mood-stress)' },
      { l: 'Frustração', p: 22, c: 'var(--alert-terracotta)' },
      { l: 'Alívio', p: 18, c: 'var(--accent-sage)' },
      { l: 'Tristeza', p: 15, c: 'var(--mood-sadness)' },
      { l: 'Alegria', p: 10, c: 'var(--mood-joy)' }
    ]
  },
  month: {
    kpis: [
      { v: '112', l: 'Sessões', c: 'var(--accent-sage)' },
      { v: '3.8', l: 'Entradas/Dia', c: 'var(--accent-bronze)' },
      { v: '68%', l: 'Estabilidade', c: 'var(--text-dark)' },
      { v: '6.5', l: 'Intensidade Média', c: 'var(--alert-terracotta)' },
      { v: '45', l: 'Insights Gerados', c: 'var(--accent-sage)' }
    ],
    narratives: [
      { t: 'Controle e Perfeccionismo', d: 'Padrão consolidado neste mês. Presente em 72% dos diários analisados.', p: 72, c: 'var(--accent-bronze)' },
      { t: 'Insônia Crônica', d: 'Aumento significativo reportado por 48% dos pacientes. Foco primário sugerido.', p: 48, c: 'var(--mood-sadness)' },
      { t: 'Autocrítica e Autodesvalorização', d: 'Presente em 45% das interações. Discreto declínio em relação ao mês anterior.', p: 45, c: 'var(--alert-terracotta)' }
    ],
    triggers: [
      { l: 'Cobranças no Trabalho', p: 55, c: 'var(--alert-terracotta)' },
      { l: 'Insônia e Cansaço', p: 25, c: 'var(--mood-sadness)' },
      { l: 'Conflitos Interpessoais', p: 10, c: 'var(--accent-bronze)' },
      { l: 'Preocupações Financeiras', p: 6, c: 'var(--text-muted)' },
      { l: 'Outros', p: 4, c: 'var(--text-light)' }
    ],
    emotions: [
      { l: 'Ansiedade', p: 42, c: 'var(--mood-stress)' },
      { l: 'Tristeza', p: 28, c: 'var(--mood-sadness)' },
      { l: 'Frustração', p: 15, c: 'var(--alert-terracotta)' },
      { l: 'Alívio', p: 10, c: 'var(--accent-sage)' },
      { l: 'Alegria', p: 5, c: 'var(--mood-joy)' }
    ]
  }
};

let currentPeriod = 'week';

export function renderInsightsPage(container) {
  currentPeriod = 'week';
  container.innerHTML = buildPage(DATA.week);
  bindEvents();
  setTimeout(animateBars, 50);
}

function buildPage(data) {
  return `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:var(--space-xl);">
        <div>
          <h1 class="h1" style="margin-bottom:4px;">Insights & Análises</h1>
          <p class="subtitle">Padrões agregados, narrativas predominantes e recomendações da IA Sara.</p>
        </div>
        <div style="display:flex;gap:var(--space-sm);">
          <button class="btn btn-sm ${currentPeriod === 'week' ? 'btn-sage' : 'btn-outline'} period-btn" data-period="week">Esta Semana</button>
          <button class="btn btn-sm ${currentPeriod === 'month' ? 'btn-sage' : 'btn-outline'} period-btn" data-period="month">Este Mês</button>
          <button class="btn btn-sm btn-outline" id="btn-export-pdf">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:6px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Exportar PDF
          </button>
        </div>
      </div>

      <!-- Top KPIs -->
      <div id="kpi-container" style="display:grid;grid-template-columns:repeat(5,1fr);gap:var(--space-md);margin-bottom:var(--space-xl);">
        ${data.kpis.map(k => renderKPI(k.v, k.l, k.c)).join('')}
      </div>

      <!-- Main Grid -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-xl);">

        <!-- Narrativas Predominantes -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <div class="icon-circle icon-circle-sage">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
            </div>
            <h3 class="h3">Narrativas Predominantes</h3>
          </div>
          
          <div id="narratives-container" style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${data.narratives.map(n => renderNarrative(n.t, n.d, n.p, n.c)).join('')}
          </div>
        </div>

        <!-- Gatilhos Mais Frequentes -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <div class="icon-circle icon-circle-bronze">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <h3 class="h3">Gatilhos Mais Frequentes</h3>
          </div>

          <div id="triggers-container" style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${data.triggers.map(t => renderTrigger(t.l, t.p, t.c)).join('')}
          </div>
        </div>
      </div>

      <!-- Word Cloud + Emotional Trends -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-xl);">

        <!-- Word Cloud -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">☁️ Nuvem de Conceitos</h3>
          <div id="wordcloud-container" style="display:flex;flex-wrap:wrap;gap:var(--space-sm);justify-content:center;align-items:center;min-height:200px;padding:var(--space-md);">
            ${renderWordCloud([
              { word: 'controle', size: 2.2, color: 'var(--accent-bronze)' },
              { word: 'ansiedade', size: 1.8, color: 'var(--alert-terracotta)' },
              { word: 'nunca', size: 1.6, color: 'var(--mood-stress)' },
              { word: 'medo', size: 1.5, color: 'var(--alert-terracotta-light)' },
              { word: 'sempre', size: 1.4, color: 'var(--mood-stress)' },
              { word: 'trabalho', size: 1.3, color: 'var(--accent-bronze-dark)' },
              { word: 'alívio', size: 1.2, color: 'var(--accent-sage)' },
              { word: 'calma', size: 1.1, color: 'var(--mood-calm)' },
              { word: 'dormir', size: 1.3, color: 'var(--mood-sadness)' },
              { word: 'sozinho', size: 1.0, color: 'var(--text-muted)' },
              { word: 'caminhada', size: 0.9, color: 'var(--accent-sage)' },
              { word: 'leve', size: 1.0, color: 'var(--accent-sage-light)' },
              { word: 'perfeito', size: 1.1, color: 'var(--accent-bronze)' },
              { word: 'culpa', size: 1.2, color: 'var(--alert-terracotta)' },
              { word: 'respiração', size: 0.9, color: 'var(--mood-peace)' },
            ])}
          </div>
        </div>

        <!-- Emotional Distribution -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">📊 Distribuição Emocional (Agregada)</h3>
          <div id="emotions-container" style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${data.emotions.map(e => renderEmotionBar(e.l, e.p, e.c)).join('')}
          </div>
        </div>
      </div>

      <!-- Recommendations -->
      <div class="card" style="padding:var(--space-lg);">
        <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
          <div class="icon-circle icon-circle-sage">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h3 class="h3">Ações Recomendadas pela IA</h3>
        </div>
        
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-lg);">
          <div style="padding:var(--space-md);background:var(--alert-terracotta-bg);border-radius:var(--card-radius-xs);border-top:3px solid var(--alert-terracotta);">
            <p style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:var(--alert-terracotta);margin-bottom:var(--space-sm);">⚠️ Urgente</p>
            <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:4px;">Revisar caso Ana K.</p>
            <p style="font-size:var(--fs-xs);color:var(--text-body);line-height:1.5;">Insônia persistente + autocrítica intensificada. Considerar ajuste na abordagem terapêutica. Revisar áudio de crise de quinta-feira.</p>
          </div>
          <div style="padding:var(--space-md);background:var(--accent-bronze-bg);border-radius:var(--card-radius-xs);border-top:3px solid var(--accent-bronze);">
            <p style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:var(--accent-bronze-dark);margin-bottom:var(--space-sm);">📋 Sugestão</p>
            <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:4px;">Sessão em grupo: Controle</p>
            <p style="font-size:var(--fs-xs);color:var(--text-body);line-height:1.5;">67% dos pacientes apresentam narrativas de controle. Uma sessão de grupo sobre "soltar o controle" pode beneficiar Mariana e João simultaneamente.</p>
          </div>
          <div style="padding:var(--space-md);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);border-top:3px solid var(--accent-sage);">
            <p style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:var(--accent-sage);margin-bottom:var(--space-sm);">✅ Positivo</p>
            <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:4px;">Reforçar atividade física</p>
            <p style="font-size:var(--fs-xs);color:var(--text-body);line-height:1.5;">Pacientes que praticam atividade física mostram +12% de clareza cognitiva. Prescricionalmente, incorporar caminhadas na rotina de João e Ana.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindEvents() {
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const period = btn.dataset.period;
      if (period === currentPeriod) return;
      currentPeriod = period;

      // Update button visual state
      document.querySelectorAll('.period-btn').forEach(b => {
        b.classList.remove('btn-sage');
        b.classList.add('btn-outline');
      });
      btn.classList.remove('btn-outline');
      btn.classList.add('btn-sage');

      // Re-render blocks
      const data = DATA[period];
      document.getElementById('kpi-container').innerHTML = data.kpis.map(k => renderKPI(k.v, k.l, k.c)).join('');
      
      const narrativesHTML = data.narratives.map(n => renderNarrative(n.t, n.d, n.p, n.c)).join('');
      const triggersHTML = data.triggers.map(t => renderTrigger(t.l, t.p, t.c)).join('');
      const emotionsHTML = data.emotions.map(e => renderEmotionBar(e.l, e.p, e.c)).join('');

      document.getElementById('narratives-container').innerHTML = narrativesHTML;
      document.getElementById('triggers-container').innerHTML = triggersHTML;
      document.getElementById('emotions-container').innerHTML = emotionsHTML;

      // Cloud animation effect
      const cloud = document.getElementById('wordcloud-container');
      cloud.style.opacity = '0';
      setTimeout(() => {
        // Randomize word cloud sizes slightly to simulate new data
        cloud.querySelectorAll('span').forEach(span => {
          const size = parseFloat(span.style.fontSize) * (0.8 + Math.random() * 0.4);
          span.style.fontSize = Math.max(0.8, Math.min(2.5, size)) + 'rem';
        });
        cloud.style.opacity = '1';
        cloud.style.transition = 'opacity 0.5s ease';
      }, 300);

      // Re-trigger bar animations
      setTimeout(animateBars, 50);

      showToast(`Exibindo dados: ${period === 'week' ? 'Esta Semana' : 'Este Mês'}`, 'info');
    });
  });

  const exportBtn = document.getElementById('btn-export-pdf');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      showToast('Gerando PDF do relatório...', 'info', 2000);
      setTimeout(() => {
        showToast('Relatório exportado com sucesso.', 'success');
      }, 2000);
    });
  }
}

function animateBars() {
  requestAnimationFrame(() => {
    document.querySelectorAll('.insight-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.targetWidth;
    });
  });
}

function renderKPI(value, label, color) {
  return `
    <div class="card card-sm" style="text-align:center;transition:transform 0.2s ease;" onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform='translateY(0)'">
      <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:${color};">${value}</span>
      <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">${label}</p>
    </div>
  `;
}

function renderNarrative(title, desc, percent, color) {
  return `
    <div style="transition:transform 0.2s ease;padding:6px;border-radius:var(--card-radius-xs);" onmouseenter="this.style.background='var(--bg-champagne)'" onmouseleave="this.style.background='transparent'">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">${title}</p>
        <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:${color};">${percent}%</span>
      </div>
      <div style="height:6px;background:var(--bg-champagne-dark);border-radius:3px;overflow:hidden;margin-bottom:6px;">
        <div class="insight-bar-fill" style="height:100%;width:0%;background:${color};border-radius:3px;transition:width 0.8s cubic-bezier(0.34,1.56,0.64,1);" data-target-width="${percent}%"></div>
      </div>
      <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">${desc}</p>
    </div>
  `;
}

function renderTrigger(label, percent, color) {
  return `
    <div style="display:flex;align-items:center;gap:var(--space-md);transition:transform 0.2s ease;padding:4px;border-radius:var(--card-radius-xs);" onmouseenter="this.style.background='var(--bg-champagne)'" onmouseleave="this.style.background='transparent'">
      <div style="flex:1;">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-size:var(--fs-sm);color:var(--text-dark);">${label}</span>
          <span style="font-family:var(--font-data);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:${color};">${percent}%</span>
        </div>
        <div style="height:6px;background:var(--bg-champagne-dark);border-radius:3px;overflow:hidden;">
          <div class="insight-bar-fill" style="height:100%;width:0%;background:${color};border-radius:3px;transition:width 0.8s cubic-bezier(0.34,1.56,0.64,1);" data-target-width="${percent}%"></div>
        </div>
      </div>
    </div>
  `;
}

function renderWordCloud(words) {
  return words.map(w => `
    <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:${w.size}rem;color:${w.color};opacity:${0.5 + w.size * 0.2};padding:2px 6px;transition:all var(--transition-base);cursor:default;display:inline-block;" 
      onmouseenter="this.style.opacity='1';this.style.transform='scale(1.15)'"
      onmouseleave="this.style.opacity='${0.5 + w.size * 0.2}';this.style.transform='scale(1)'"
    >${w.word}</span>
  `).join('');
}

function renderEmotionBar(label, percent, color) {
  return `
    <div style="padding:4px;border-radius:var(--card-radius-xs);transition:background 0.2s ease;" onmouseenter="this.style.background='var(--bg-champagne)'" onmouseleave="this.style.background='transparent'">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
        <span style="font-size:var(--fs-sm);color:var(--text-dark);font-weight:var(--fw-medium);">${label}</span>
        <span style="font-family:var(--font-data);font-size:var(--fs-sm);color:${color};font-weight:var(--fw-bold);">${percent}%</span>
      </div>
      <div style="height:10px;background:var(--bg-champagne-dark);border-radius:5px;overflow:hidden;">
        <div class="insight-bar-fill" style="height:100%;width:0%;background:linear-gradient(90deg, ${color}, ${color}aa);border-radius:5px;transition:width 1s cubic-bezier(0.34,1.56,0.64,1);" data-target-width="${percent}%"></div>
      </div>
    </div>
  `;
}
