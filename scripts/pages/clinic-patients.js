/**
 * SOMA MINDCARE — Clinic: Pacientes (Full Patient Management)
 * Detailed patient list, individual profiles, session history, risk levels
 */

import { MoodMapAurora } from '../mood-map.js';
import { showToast } from '../toast.js';

const patients = [
  {
    id: 1, name: 'Mariana S.', avatar: '/images/mariana.png',
    age: 28, sessions: 14, firstSession: '12 Jan 2026', lastSession: 'Há 2 dias',
    stability: 88, trend: '+3%', riskLevel: 'low',
    quote: 'Hoje me senti mais leve após a caminhada.',
    diagnostics: ['Ansiedade Generalizada', 'Insônia Leve'],
    techniques: ['TCC', 'Mindfulness', 'Diário de Pensamentos'],
    weeklyMoods: [72, 75, 80, 82, 85, 88, 88],
    notes: 'Boa evolução nas últimas semanas. Padrão de autocrítica reduzindo. Mantém regularidade no diário.',
    nextSession: '24 Abr 2026 • 14:00',
  },
  {
    id: 2, name: 'João P.', avatar: '/images/joao.png',
    age: 35, sessions: 8, firstSession: '03 Mar 2026', lastSession: 'Há 1 dia',
    stability: 75, trend: '+7%', riskLevel: 'medium',
    quote: 'Senti alívio após o diálogo sobre o controle.',
    diagnostics: ['Estresse Ocupacional', 'Tendência ao Controle'],
    techniques: ['Logoterapia', 'Estoicismo Aplicado', 'Respiração'],
    weeklyMoods: [55, 60, 62, 68, 70, 73, 75],
    notes: 'Progresso significativo na aceitação do incerto. Ainda apresenta picos de estresse relacionados ao trabalho.',
    nextSession: '23 Abr 2026 • 10:00',
  },
  {
    id: 3, name: 'Ana K.', avatar: '/images/ana.png',
    age: 22, sessions: 5, firstSession: '01 Abr 2026', lastSession: 'Há 4 dias',
    stability: 62, trend: '-2%', riskLevel: 'high',
    quote: 'Dificuldade para dormir, autocrítica recorrente.',
    diagnostics: ['Autocrítica Severa', 'Insônia', 'Isolamento Social'],
    techniques: ['TCC', 'Reestruturação Cognitiva', 'Grounding'],
    weeklyMoods: [70, 65, 62, 58, 60, 63, 62],
    notes: 'Atenção: padrão de insônia persistente. Autocrítica intensificou após evento social. Considerar ajuste de abordagem.',
    nextSession: '22 Abr 2026 • 16:00',
  },
];

function getRiskStyles(level) {
  const map = {
    low: { bg: 'var(--accent-sage-bg)', color: 'var(--accent-sage)', label: 'Baixo' },
    medium: { bg: 'var(--accent-bronze-bg)', color: 'var(--accent-bronze)', label: 'Moderado' },
    high: { bg: 'var(--alert-terracotta-bg)', color: 'var(--alert-terracotta)', label: 'Elevado' },
  };
  return map[level] || map.low;
}

function miniChart(data) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 120, h = 40;
  const step = w / (data.length - 1);
  let path = `M0,${h - ((data[0] - min) / range) * h}`;
  data.forEach((v, i) => {
    if (i === 0) return;
    path += ` L${i * step},${h - ((v - min) / range) * h}`;
  });
  const trend = data[data.length - 1] >= data[0];
  const color = trend ? 'var(--accent-sage)' : 'var(--alert-terracotta)';
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none"><path d="${path}" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function renderPatientsPage(container) {
  container.innerHTML = `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:var(--space-xl);">
        <div>
          <h1 class="h1" style="margin-bottom:4px;">Gestão de Pacientes</h1>
          <p class="subtitle">Acompanhamento detalhado de cada paciente da sua clínica.</p>
        </div>
        <div style="display:flex;gap:var(--space-sm);">
          <div style="position:relative;">
            <input type="text" id="patient-search" placeholder="Buscar paciente..."
              style="padding:10px 16px 10px 40px;border:1.5px solid var(--card-border);border-radius:999px;font-size:var(--fs-sm);background:var(--card-white);width:240px;transition:border-color var(--transition-base);" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" style="position:absolute;left:14px;top:50%;transform:translateY(-50%);">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Summary Cards -->
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-md);margin-bottom:var(--space-xl);">
        <div class="card card-sm" style="text-align:center;">
          <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-sage);">3</span>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Pacientes Ativos</p>
        </div>
        <div class="card card-sm" style="text-align:center;">
          <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-bronze);">27</span>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Sessões Totais</p>
        </div>
        <div class="card card-sm" style="text-align:center;">
          <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--text-dark);">75%</span>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Estabilidade Média</p>
        </div>
        <div class="card card-sm" style="text-align:center;">
          <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--alert-terracotta);">1</span>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Risco Elevado</p>
        </div>
      </div>

      <!-- Patient List + Detail Panel -->
      <div style="display:grid;grid-template-columns:420px 1fr;gap:var(--space-lg);align-items:start;">
        
        <!-- Patient List -->
        <div style="display:flex;flex-direction:column;gap:var(--space-sm);" id="patient-list">
          ${patients.map((p, i) => renderPatientListItem(p, i === 0)).join('')}
        </div>

        <!-- Detail Panel -->
        <div id="patient-detail">
          ${renderPatientDetail(patients[0])}
        </div>
      </div>
    </div>
  `;

  // Patient selection
  document.querySelectorAll('.clinic-patient-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.clinic-patient-item').forEach(i => {
        i.style.borderColor = '';
        i.style.background = '';
      });
      item.style.borderColor = 'var(--accent-sage)';
      item.style.background = 'var(--accent-sage-bg)';

      const idx = parseInt(item.dataset.index);
      const detail = document.getElementById('patient-detail');
      detail.style.opacity = '0';
      detail.style.transform = 'translateY(8px)';
      setTimeout(() => {
        detail.innerHTML = renderPatientDetail(patients[idx]);
        initDetailMoodMap(patients[idx]);
        bindDetailButtons(patients[idx]);
        detail.style.opacity = '1';
        detail.style.transform = 'translateY(0)';
      }, 250);
    });
  });

  // Search
  document.getElementById('patient-search')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.clinic-patient-item').forEach(item => {
      const name = item.dataset.name.toLowerCase();
      item.style.display = name.includes(q) ? '' : 'none';
    });
  });

  // Init first patient mood map
  initDetailMoodMap(patients[0]);
  bindDetailButtons(patients[0]);

  // Set first item as selected
  const first = document.querySelector('.clinic-patient-item');
  if (first) {
    first.style.borderColor = 'var(--accent-sage)';
    first.style.background = 'var(--accent-sage-bg)';
  }
}

function initDetailMoodMap(patient) {
  const canvas = document.getElementById('detail-mood-map');
  if (canvas) {
    const weights = {
      low: { warm: 0.6, calm: 0.8, stress: 0.2, sadness: 0.1, joy: 0.7 },
      medium: { warm: 0.5, calm: 0.5, stress: 0.5, sadness: 0.3, joy: 0.4 },
      high: { warm: 0.3, calm: 0.2, stress: 0.7, sadness: 0.6, joy: 0.2 },
    };
    const moodMap = new MoodMapAurora(canvas);
    moodMap.setMoodWeights(weights[patient.riskLevel] || weights.low);
  }
}

function renderPatientListItem(p, selected) {
  const risk = getRiskStyles(p.riskLevel);
  return `
    <div class="card card-sm clinic-patient-item" data-index="${patients.indexOf(p)}" data-name="${p.name}"
      style="cursor:pointer;transition:all var(--transition-base);display:flex;align-items:center;gap:var(--space-md);${selected ? 'border-color:var(--accent-sage);background:var(--accent-sage-bg);' : ''}">
      <img src="${p.avatar}" alt="${p.name}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--bg-champagne-dark);" />
      <div style="flex:1;min-width:0;">
        <div style="display:flex;align-items:center;gap:var(--space-xs);margin-bottom:2px;">
          <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-base);color:var(--text-dark);">${p.name}</span>
          <span class="badge" style="background:${risk.bg};color:${risk.color};font-size:10px;padding:2px 8px;">${risk.label}</span>
        </div>
        <p style="font-size:var(--fs-xs);color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">"${p.quote}"</p>
      </div>
      <div style="text-align:right;min-width:60px;">
        <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);">${p.stability}%</span>
        <p style="font-size:10px;color:${p.trend.startsWith('+') ? 'var(--accent-sage)' : 'var(--alert-terracotta)'};font-weight:var(--fw-semibold);">${p.trend}</p>
      </div>
    </div>
  `;
}

function renderPatientDetail(p) {
  const risk = getRiskStyles(p.riskLevel);
  return `
    <div style="display:flex;flex-direction:column;gap:var(--space-lg);transition:all 0.3s ease;">

      <!-- Patient Header -->
      <div class="card" style="padding:var(--space-lg);">
        <div style="display:flex;align-items:center;gap:var(--space-lg);margin-bottom:var(--space-lg);">
          <img src="${p.avatar}" alt="${p.name}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid ${risk.color};" />
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:4px;">
              <h2 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-xl);color:var(--text-dark);">${p.name}</h2>
              <span class="badge" style="background:${risk.bg};color:${risk.color};">Risco: ${risk.label}</span>
            </div>
            <p style="font-size:var(--fs-sm);color:var(--text-muted);">${p.age} anos • ${p.sessions} sessões • Desde ${p.firstSession}</p>
          </div>
          <div style="display:flex;gap:var(--space-xs);">
            <button class="btn btn-outline btn-sm">📝 Notas</button>
            <button class="btn btn-outline btn-sm">📞 Contato</button>
            <button class="btn btn-sage btn-sm">📅 Agendar</button>
          </div>
        </div>

        <!-- Quick Stats -->
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-md);">
          <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
            <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-xl);color:var(--text-dark);">${p.stability}%</span>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Estabilidade</p>
          </div>
          <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
            <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-xl);color:${p.trend.startsWith('+') ? 'var(--accent-sage)' : 'var(--alert-terracotta)'};">${p.trend}</span>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Tendência</p>
          </div>
          <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
            <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-xl);color:var(--text-dark);">${p.sessions}</span>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Sessões</p>
          </div>
          <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
            <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">${p.lastSession}</span>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:2px;">Última Sessão</p>
          </div>
        </div>
      </div>

      <!-- Two Columns: Mood Map + Info -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);">

        <!-- Mood Map -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:4px;">Mood Map</h3>
          <p class="subtitle" style="margin-bottom:var(--space-md);">Atmosfera emocional de ${p.name}</p>
          <div class="mood-map-container" style="height:200px;border-radius:var(--card-radius-sm);">
            <canvas id="detail-mood-map" class="mood-map-canvas"></canvas>
          </div>
          <div style="display:flex;justify-content:center;gap:2px;margin-top:var(--space-sm);">
            ${miniChart(p.weeklyMoods)}
          </div>
          <p class="subtitle" style="text-align:center;margin-top:var(--space-xs);">Tendência semanal</p>
        </div>

        <!-- Diagnósticos & Técnicas -->
        <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:var(--space-md);">Diagnósticos</h3>
            <div style="display:flex;flex-wrap:wrap;gap:var(--space-xs);">
              ${p.diagnostics.map(d => `<span class="badge badge-bronze">${d}</span>`).join('')}
            </div>
          </div>
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:var(--space-md);">Técnicas Aplicadas</h3>
            <div style="display:flex;flex-wrap:wrap;gap:var(--space-xs);">
              ${p.techniques.map(t => `<span class="badge badge-sage">${t}</span>`).join('')}
            </div>
          </div>
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:4px;">Próxima Sessão</h3>
            <p style="font-family:var(--font-data);font-weight:var(--fw-semibold);font-size:var(--fs-base);color:var(--accent-bronze);margin-top:8px;">📅 ${p.nextSession}</p>
          </div>
        </div>
      </div>

      <!-- Clinical Notes -->
      <div class="card" style="padding:var(--space-lg);">
        <h3 class="h3" style="margin-bottom:var(--space-md);">📋 Observações Clínicas</h3>
        <div style="padding:var(--space-md);background:var(--bg-champagne);border-radius:var(--card-radius-xs);border-left:3px solid ${risk.color};">
          <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.6;">${p.notes}</p>
        </div>
        <textarea placeholder="Adicionar nova observação..." rows="3"
          style="width:100%;margin-top:var(--space-md);padding:var(--space-sm) var(--space-md);border:1.5px solid var(--card-border);border-radius:var(--card-radius-xs);background:var(--card-white);font-size:var(--fs-sm);resize:vertical;line-height:1.6;"></textarea>
        <div style="display:flex;justify-content:flex-end;margin-top:var(--space-sm);">
          <button class="btn btn-primary btn-sm" id="btn-save-note">Salvar Observação</button>
        </div>
      </div>
    </div>
  `;
}

function bindDetailButtons(patient) {
  // Save note
  document.getElementById('btn-save-note')?.addEventListener('click', () => {
    const textarea = document.querySelector('#patient-detail textarea');
    const text = textarea?.value.trim();
    if (!text) {
      showToast('Escreva uma observação antes de salvar.', 'warning');
      return;
    }
    textarea.value = '';
    showToast(`Observação salva para ${patient.name}`, 'success');
  });

  // Action buttons in header
  const buttons = document.querySelectorAll('#patient-detail .btn-outline, #patient-detail .btn-sage');
  buttons.forEach(btn => {
    const text = btn.textContent.trim();
    btn.addEventListener('click', () => {
      if (text.includes('Notas')) {
        document.querySelector('#patient-detail textarea')?.focus();
      } else if (text.includes('Contato')) {
        showToast(`Abrindo contato de ${patient.name}...`, 'info');
      } else if (text.includes('Agendar')) {
        showToast(`Agendamento para ${patient.name} — próxima: ${patient.nextSession}`, 'success');
      }
    });
  });
}
