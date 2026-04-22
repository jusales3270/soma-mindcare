/**
 * SOMA MINDCARE — Patient: Diário de Pensamentos (Interactive)
 * Full CRUD for diary entries, expandable timeline, live thought map
 */

import { showToast } from '../toast.js';

// ── Persistent State (localStorage) ──
const STORAGE_KEY = 'soma_diary_entries';

function loadEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getDefaultEntries();
  } catch { return getDefaultEntries(); }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function getDefaultEntries() {
  return [
    { id: 1, date: '22 Abr 2026', time: '08:15', text: 'Estou com medo de não conseguir entregar o projeto no prazo.', emotion: 'Ansiedade', trigger: 'Trabalho', intensity: 8, insight: 'Percebo que estou catastrofizando. O prazo é apertado, mas já passei por situações similares.', expanded: false },
    { id: 2, date: '21 Abr 2026', time: '22:30', text: 'Ninguém realmente se importa comigo.', emotion: 'Tristeza', trigger: 'Solidão', intensity: 7, insight: 'Pensamento absoluto. Na verdade, recebi 3 mensagens hoje que não respondi.', expanded: false },
    { id: 3, date: '20 Abr 2026', time: '14:00', text: 'Me senti mais leve depois da caminhada no parque.', emotion: 'Alívio', trigger: 'Exercício', intensity: 4, insight: 'A atividade física muda meu estado. Preciso lembrar disso nos dias difíceis.', expanded: false },
    { id: 4, date: '19 Abr 2026', time: '07:45', text: 'Eu nunca faço nada certo.', emotion: 'Frustração', trigger: 'Autocrítica', intensity: 9, insight: '"Nunca" é absoluto. Ontem terminei duas tarefas importantes com qualidade.', expanded: false },
  ];
}

const EMOTIONS = [
  { name: 'Ansiedade', color: '#D4878F', icon: '😰' },
  { name: 'Tristeza', color: '#7BA7C2', icon: '😢' },
  { name: 'Frustração', color: '#C1664A', icon: '😤' },
  { name: 'Alívio', color: '#A3B18A', icon: '😌' },
  { name: 'Alegria', color: '#F0D98C', icon: '😊' },
  { name: 'Medo', color: '#B8A0C8', icon: '😨' },
  { name: 'Raiva', color: '#D4878F', icon: '😡' },
  { name: 'Calma', color: '#B5C9A8', icon: '🧘' },
];

function getEmotionColor(name) {
  return EMOTIONS.find(e => e.name === name)?.color || '#B5C9A8';
}

let entries = [];
let formOpen = false;

export function renderDiaryPage(container) {
  entries = loadEntries();
  formOpen = false;
  container.innerHTML = buildPageHTML();
  bindEvents();
}

function buildPageHTML() {
  const stats = getStats();
  return `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:var(--space-xl);">
        <div>
          <h1 class="h1" style="margin-bottom:4px;">Meu Diário de Pensamentos</h1>
          <p class="subtitle">Registre, observe e transforme seus pensamentos através da escrita consciente.</p>
        </div>
        <button class="btn btn-primary" id="btn-new-entry">✦ Nova Entrada</button>
      </div>

      <!-- New Entry Form (hidden by default) -->
      <div id="entry-form-wrapper" style="max-height:0;overflow:hidden;transition:max-height 0.5s cubic-bezier(0.16,1,0.3,1),opacity 0.3s ease;opacity:0;margin-bottom:0;">
        <div class="card" style="padding:var(--space-lg);margin-bottom:var(--space-lg);border:2px solid var(--accent-sage-bg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">Nova Entrada</h3>
          
          <div style="margin-bottom:var(--space-md);">
            <label style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);display:block;margin-bottom:6px;">O que está pensando?</label>
            <textarea id="entry-text" rows="3" placeholder="Escreva seu pensamento aqui..." 
              style="width:100%;padding:var(--space-sm) var(--space-md);border:1.5px solid var(--card-border);border-radius:var(--card-radius-xs);background:var(--card-white);font-size:var(--fs-sm);resize:vertical;line-height:1.6;transition:border-color var(--transition-base);"
              onfocus="this.style.borderColor='var(--accent-sage)'" onblur="this.style.borderColor='var(--card-border)'"></textarea>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:var(--space-md);margin-bottom:var(--space-md);">
            <!-- Emotion Selector -->
            <div>
              <label style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);display:block;margin-bottom:6px;">Emoção</label>
              <div id="emotion-selector" style="display:flex;flex-wrap:wrap;gap:6px;">
                ${EMOTIONS.map(e => `
                  <button class="emotion-btn" data-emotion="${e.name}" 
                    style="padding:4px 12px;border-radius:999px;font-size:var(--fs-xs);font-family:var(--font-heading);font-weight:var(--fw-semibold);border:1.5px solid ${e.color}33;background:${e.color}11;color:${e.color};cursor:pointer;transition:all var(--transition-fast);">
                    ${e.icon} ${e.name}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Trigger -->
            <div>
              <label style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);display:block;margin-bottom:6px;">Gatilho</label>
              <input type="text" id="entry-trigger" placeholder="Ex: Trabalho, Solidão..." 
                style="width:100%;padding:10px 14px;border:1.5px solid var(--card-border);border-radius:var(--card-radius-xs);font-size:var(--fs-sm);transition:border-color var(--transition-base);"
                onfocus="this.style.borderColor='var(--accent-sage)'" onblur="this.style.borderColor='var(--card-border)'" />
            </div>

            <!-- Intensity -->
            <div>
              <label style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);display:block;margin-bottom:6px;">
                Intensidade: <span id="intensity-value" style="color:var(--accent-bronze);">5</span>/10
              </label>
              <input type="range" id="entry-intensity" min="1" max="10" value="5" 
                style="width:100%;accent-color:var(--accent-bronze);margin-top:8px;" />
            </div>
          </div>

          <div style="margin-bottom:var(--space-md);">
            <label style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);display:block;margin-bottom:6px;">Insight / Reestruturação (opcional)</label>
            <textarea id="entry-insight" rows="2" placeholder="Ao olhar com mais calma, o que percebo?" 
              style="width:100%;padding:var(--space-sm) var(--space-md);border:1.5px solid var(--card-border);border-radius:var(--card-radius-xs);background:var(--card-white);font-size:var(--fs-sm);resize:vertical;line-height:1.6;transition:border-color var(--transition-base);"
              onfocus="this.style.borderColor='var(--accent-sage)'" onblur="this.style.borderColor='var(--card-border)'"></textarea>
          </div>

          <div style="display:flex;gap:var(--space-sm);justify-content:flex-end;">
            <button class="btn btn-ghost" id="btn-cancel-entry">Cancelar</button>
            <button class="btn btn-sage" id="btn-save-entry">Salvar</button>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div style="display:grid;grid-template-columns:1fr 380px;gap:var(--space-lg);">
        
        <!-- Timeline -->
        <div>
          <h2 class="h2" style="margin-bottom:var(--space-lg);">Histórico de Entradas</h2>
          <div id="entries-timeline" style="display:flex;flex-direction:column;gap:var(--space-sm);">
            ${entries.map((e, i) => renderEntryCard(e, i)).join('')}
          </div>
          <div id="empty-state" style="display:${entries.length === 0 ? 'block' : 'none'};text-align:center;padding:var(--space-3xl);color:var(--text-muted);">
            <p style="font-size:2rem;margin-bottom:var(--space-sm);">📝</p>
            <p class="subtitle">Nenhuma entrada ainda. Comece registrando um pensamento.</p>
          </div>
        </div>

        <!-- Sidebar -->
        <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
          
          <!-- Thought Map -->
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:4px;">Mapa de Pensamentos</h3>
            <p class="subtitle" style="margin-bottom:var(--space-md);">Conexões entre seus registros</p>
            <div id="thought-map" style="position:relative;height:280px;border-radius:var(--card-radius-sm);overflow:hidden;background:var(--bg-champagne);">
              ${renderThoughtMap()}
            </div>
          </div>

          <!-- Weekly Summary -->
          <div class="card" style="padding:var(--space-lg);">
            <h3 class="h3" style="margin-bottom:var(--space-lg);">Resumo da Semana</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);margin-bottom:var(--space-md);">
              <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
                <span id="stat-count" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-sage);">${stats.count}</span>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">Entradas</p>
              </div>
              <div style="text-align:center;padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
                <span id="stat-intensity" style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-2xl);color:var(--accent-bronze);">${stats.avgIntensity}</span>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">Intensidade Média</p>
              </div>
            </div>
            <p style="font-size:var(--fs-xs);color:var(--accent-sage);font-weight:var(--fw-semibold);" id="stat-emotion">Emoção predominante: ${stats.topEmotion}</p>
            <p style="font-size:var(--fs-xs);color:var(--accent-bronze);font-weight:var(--fw-semibold);margin-top:4px;" id="stat-trigger">Gatilho mais frequente: ${stats.topTrigger}</p>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--space-sm);line-height:1.4;font-style:italic;" id="stat-pattern">
              💡 ${stats.pattern}
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderEntryCard(entry, index) {
  const color = getEmotionColor(entry.emotion);
  const dots = Array.from({ length: 10 }, (_, i) =>
    `<span style="width:6px;height:6px;border-radius:50%;background:${i < entry.intensity ? color : '#ddd'};display:inline-block;"></span>`
  ).join('');

  return `
    <div class="card entry-card" data-index="${index}" 
      style="padding:var(--space-md) var(--space-lg);cursor:pointer;border-left:4px solid ${color};transition:all var(--transition-base);"
      onmouseenter="this.style.transform='translateX(4px)'" onmouseleave="this.style.transform='translateX(0)'">
      
      <!-- Summary Row -->
      <div style="display:flex;align-items:center;gap:var(--space-md);">
        <span style="width:10px;height:10px;border-radius:50%;background:${color};flex-shrink:0;"></span>
        <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);min-width:100px;">${entry.date}</span>
        <span style="font-size:var(--fs-xs);color:var(--text-muted);min-width:40px;">${entry.time}</span>
        <span style="flex:1;font-size:var(--fs-sm);color:var(--text-body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${entry.text}</span>
        <span style="font-size:var(--fs-xs);color:${color};font-weight:var(--fw-semibold);min-width:70px;text-align:right;">${entry.emotion}</span>
        <div style="display:flex;gap:2px;min-width:80px;">${dots}</div>
        <svg class="entry-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" style="transition:transform 0.3s ease;flex-shrink:0;${entry.expanded ? 'transform:rotate(180deg);' : ''}">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </div>

      <!-- Expanded Detail -->
      <div class="entry-detail" style="max-height:${entry.expanded ? '400px' : '0'};overflow:hidden;transition:max-height 0.4s cubic-bezier(0.16,1,0.3,1),opacity 0.3s ease;opacity:${entry.expanded ? '1' : '0'};">
        <div style="padding-top:var(--space-md);margin-top:var(--space-md);border-top:1px solid var(--card-border);">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);margin-bottom:var(--space-md);">
            <div style="padding:var(--space-sm) var(--space-md);background:${color}11;border-radius:var(--card-radius-xs);border-left:3px solid ${color};">
              <p style="font-size:var(--fs-xs);color:${color};font-weight:var(--fw-semibold);margin-bottom:4px;">Pensamento</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">${entry.text}</p>
            </div>
            <div style="padding:var(--space-sm) var(--space-md);background:var(--accent-bronze-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--accent-bronze);">
              <p style="font-size:var(--fs-xs);color:var(--accent-bronze-dark);font-weight:var(--fw-semibold);margin-bottom:4px;">Gatilho</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">${entry.trigger || 'Não identificado'}</p>
            </div>
          </div>
          ${entry.insight ? `
            <div style="padding:var(--space-sm) var(--space-md);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--accent-sage);margin-bottom:var(--space-sm);">
              <p style="font-size:var(--fs-xs);color:var(--accent-sage);font-weight:var(--fw-semibold);margin-bottom:4px;">💡 Insight / Reestruturação</p>
              <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">${entry.insight}</p>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:flex-end;gap:var(--space-xs);margin-top:var(--space-sm);">
            <button class="btn btn-ghost btn-sm btn-delete-entry" data-index="${index}">🗑 Excluir</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderThoughtMap() {
  if (entries.length === 0) return '<p style="text-align:center;color:var(--text-muted);padding-top:120px;">Sem dados ainda</p>';

  const emotions = [...new Set(entries.map(e => e.emotion))];
  const triggers = [...new Set(entries.map(e => e.trigger).filter(Boolean))];
  const nodes = [];

  // Center node
  nodes.push({ label: 'Eu', x: 50, y: 50, size: 44, color: 'var(--bg-champagne-dark)', textColor: 'var(--text-dark)' });

  // Emotion nodes
  const angleStep = 360 / Math.max(emotions.length, 1);
  emotions.forEach((em, i) => {
    const angle = (angleStep * i - 90) * Math.PI / 180;
    const r = 35;
    nodes.push({
      label: em,
      x: 50 + Math.cos(angle) * r,
      y: 50 + Math.sin(angle) * r,
      size: 36,
      color: getEmotionColor(em) + '33',
      textColor: getEmotionColor(em),
    });
  });

  return `
    <svg width="100%" height="100%" viewBox="0 0 100 100" style="position:absolute;top:0;left:0;">
      <!-- Lines -->
      ${nodes.slice(1).map(n => `
        <line x1="50" y1="50" x2="${n.x}" y2="${n.y}" stroke="${n.textColor}" stroke-width="0.4" opacity="0.4"/>
      `).join('')}
      <!-- Nodes -->
      ${nodes.map(n => `
        <g style="cursor:default;">
          <circle cx="${n.x}" cy="${n.y}" r="${n.size / 6}" fill="${n.color}" stroke="${n.textColor}" stroke-width="0.3" opacity="0.9"/>
          <text x="${n.x}" y="${n.y + 0.5}" text-anchor="middle" dominant-baseline="middle" 
            fill="${n.textColor}" font-size="2.8" font-family="var(--font-heading)" font-weight="600">${n.label}</text>
        </g>
      `).join('')}
    </svg>
  `;
}

function getStats() {
  if (entries.length === 0) return { count: 0, avgIntensity: '—', topEmotion: '—', topTrigger: '—', pattern: 'Registre seus pensamentos para ver padrões.' };

  const count = entries.length;
  const avgIntensity = (entries.reduce((s, e) => s + e.intensity, 0) / count).toFixed(1);

  const emotionCount = {};
  const triggerCount = {};
  entries.forEach(e => {
    emotionCount[e.emotion] = (emotionCount[e.emotion] || 0) + 1;
    if (e.trigger) triggerCount[e.trigger] = (triggerCount[e.trigger] || 0) + 1;
  });

  const topEmotion = Object.entries(emotionCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
  const topTrigger = Object.entries(triggerCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

  const hasAbsolute = entries.some(e => /nunca|sempre|ninguém|tudo|nada/i.test(e.text));
  const pattern = hasAbsolute
    ? 'Pensamentos absolutos ("nunca", "sempre") apareceram em suas entradas. Observe esses padrões.'
    : 'Continue registrando para identificar padrões em seus pensamentos.';

  return { count, avgIntensity, topEmotion, topTrigger, pattern };
}

// ── Event Binding ──
function bindEvents() {
  // Toggle form
  document.getElementById('btn-new-entry')?.addEventListener('click', toggleForm);
  document.getElementById('btn-cancel-entry')?.addEventListener('click', toggleForm);

  // Save entry
  document.getElementById('btn-save-entry')?.addEventListener('click', saveNewEntry);

  // Intensity slider
  document.getElementById('entry-intensity')?.addEventListener('input', (e) => {
    document.getElementById('intensity-value').textContent = e.target.value;
  });

  // Emotion selector
  let selectedEmotion = '';
  document.querySelectorAll('.emotion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.emotion-btn').forEach(b => {
        const em = EMOTIONS.find(e => e.name === b.dataset.emotion);
        b.style.background = em.color + '11';
        b.style.transform = 'scale(1)';
      });
      btn.style.background = getEmotionColor(btn.dataset.emotion) + '44';
      btn.style.transform = 'scale(1.05)';
      selectedEmotion = btn.dataset.emotion;
    });
  });

  // Entry expand/collapse
  document.querySelectorAll('.entry-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-delete-entry')) return;
      const idx = parseInt(card.dataset.index);
      entries[idx].expanded = !entries[idx].expanded;
      const detail = card.querySelector('.entry-detail');
      const chevron = card.querySelector('.entry-chevron');
      if (entries[idx].expanded) {
        detail.style.maxHeight = '400px';
        detail.style.opacity = '1';
        chevron.style.transform = 'rotate(180deg)';
      } else {
        detail.style.maxHeight = '0';
        detail.style.opacity = '0';
        chevron.style.transform = 'rotate(0)';
      }
    });
  });

  // Delete entry
  document.querySelectorAll('.btn-delete-entry').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.index);
      entries.splice(idx, 1);
      saveEntries(entries);
      refreshTimeline();
      refreshStats();
      refreshThoughtMap();
      showToast('Entrada removida', 'info');
    });
  });

  // Save entry handler via closure
  window._somaDiarySelectedEmotion = () => selectedEmotion;
}

function toggleForm() {
  formOpen = !formOpen;
  const wrapper = document.getElementById('entry-form-wrapper');
  if (formOpen) {
    wrapper.style.maxHeight = '600px';
    wrapper.style.opacity = '1';
    wrapper.style.marginBottom = 'var(--space-lg)';
    document.getElementById('entry-text')?.focus();
  } else {
    wrapper.style.maxHeight = '0';
    wrapper.style.opacity = '0';
    wrapper.style.marginBottom = '0';
  }
}

function saveNewEntry() {
  const text = document.getElementById('entry-text')?.value.trim();
  const emotion = window._somaDiarySelectedEmotion?.() || '';
  const trigger = document.getElementById('entry-trigger')?.value.trim();
  const intensity = parseInt(document.getElementById('entry-intensity')?.value || '5');
  const insight = document.getElementById('entry-insight')?.value.trim();

  if (!text) {
    showToast('Escreva um pensamento antes de salvar.', 'warning');
    document.getElementById('entry-text')?.focus();
    return;
  }
  if (!emotion) {
    showToast('Selecione uma emoção.', 'warning');
    return;
  }

  const now = new Date();
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const newEntry = {
    id: Date.now(),
    date: `${now.getDate().toString().padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`,
    time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
    text, emotion, trigger, intensity, insight,
    expanded: false,
  };

  entries.unshift(newEntry);
  saveEntries(entries);

  // Reset form
  document.getElementById('entry-text').value = '';
  document.getElementById('entry-trigger').value = '';
  document.getElementById('entry-insight').value = '';
  document.getElementById('entry-intensity').value = '5';
  document.getElementById('intensity-value').textContent = '5';
  document.querySelectorAll('.emotion-btn').forEach(b => {
    const em = EMOTIONS.find(e => e.name === b.dataset.emotion);
    b.style.background = em.color + '11';
    b.style.transform = 'scale(1)';
  });

  toggleForm();
  refreshTimeline();
  refreshStats();
  refreshThoughtMap();
  showToast('Pensamento registrado com sucesso!', 'success');
}

function refreshTimeline() {
  const timeline = document.getElementById('entries-timeline');
  const emptyState = document.getElementById('empty-state');
  if (timeline) {
    timeline.innerHTML = entries.map((e, i) => renderEntryCard(e, i)).join('');
    // Rebind expand/collapse and delete
    timeline.querySelectorAll('.entry-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-delete-entry')) return;
        const idx = parseInt(card.dataset.index);
        entries[idx].expanded = !entries[idx].expanded;
        const detail = card.querySelector('.entry-detail');
        const chevron = card.querySelector('.entry-chevron');
        if (entries[idx].expanded) {
          detail.style.maxHeight = '400px';
          detail.style.opacity = '1';
          chevron.style.transform = 'rotate(180deg)';
        } else {
          detail.style.maxHeight = '0';
          detail.style.opacity = '0';
          chevron.style.transform = 'rotate(0)';
        }
      });
    });
    timeline.querySelectorAll('.btn-delete-entry').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.index);
        entries.splice(idx, 1);
        saveEntries(entries);
        refreshTimeline();
        refreshStats();
        refreshThoughtMap();
        showToast('Entrada removida', 'info');
      });
    });
  }
  if (emptyState) emptyState.style.display = entries.length === 0 ? 'block' : 'none';
}

function refreshStats() {
  const stats = getStats();
  const el = (id) => document.getElementById(id);
  if (el('stat-count')) el('stat-count').textContent = stats.count;
  if (el('stat-intensity')) el('stat-intensity').textContent = stats.avgIntensity;
  if (el('stat-emotion')) el('stat-emotion').textContent = `Emoção predominante: ${stats.topEmotion}`;
  if (el('stat-trigger')) el('stat-trigger').textContent = `Gatilho mais frequente: ${stats.topTrigger}`;
  if (el('stat-pattern')) el('stat-pattern').textContent = `💡 ${stats.pattern}`;
}

function refreshThoughtMap() {
  const map = document.getElementById('thought-map');
  if (map) map.innerHTML = renderThoughtMap();
}
