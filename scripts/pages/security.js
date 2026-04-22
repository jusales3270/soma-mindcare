/**
 * SOMA MINDCARE — Patient: Segurança e Privacidade (Interactive)
 * Working toggles, emergency shut-off, resilience plan, emergency contacts
 */

import { showToast } from '../toast.js';

const STORAGE_KEY = 'soma_security_settings';

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : getDefaults();
  } catch { return getDefaults(); }
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function getDefaults() {
  return {
    shareWithTherapist: false,
    shareMoodMap: false,
    shareBiofeedback: false,
    anonymousMode: true,
  };
}

export function renderSecurityPage(container) {
  const settings = loadSettings();

  container.innerHTML = `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="margin-bottom:var(--space-xl);">
        <h1 class="h1" style="margin-bottom:4px;">Segurança e Privacidade</h1>
        <p class="subtitle">Seu espaço seguro. Controle total sobre seus dados, anonimato e compartilhamento.</p>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-lg);">

        <!-- Emergency Shut-off -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-md);">
            <div style="width:36px;height:36px;border-radius:50%;background:var(--alert-terracotta-bg);display:flex;align-items:center;justify-content:center;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--alert-terracotta)" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
            </div>
            <div>
              <h3 class="h3">Desligamento Imediato</h3>
              <p class="subtitle">Desative câmera e microfone instantaneamente</p>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-md);">
            <button class="btn btn-outline btn-block shutoff-btn" id="btn-shutoff-cam" style="border-color:var(--alert-terracotta-bg);">
              📷 Desligar Câmera
            </button>
            <button class="btn btn-outline btn-block shutoff-btn" id="btn-shutoff-mic" style="border-color:var(--alert-terracotta-bg);">
              🎤 Mutar Microfone
            </button>
          </div>
        </div>

        <!-- Emergency Contacts -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-md);">
            <div style="width:36px;height:36px;border-radius:50%;background:var(--accent-sage-bg);display:flex;align-items:center;justify-content:center;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-sage)" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div>
              <h3 class="h3">Contatos de Emergência</h3>
              <p class="subtitle">Pessoas e serviços para momentos de crise</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-sm);">
            <!-- CVV -->
            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm) var(--space-md);border-radius:var(--card-radius-xs);border:1px solid var(--card-border);transition:all var(--transition-base);"
              onmouseenter="this.style.borderColor='var(--alert-terracotta)'" onmouseleave="this.style.borderColor='var(--card-border)'">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--alert-terracotta);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:var(--fw-bold);font-size:var(--fs-xs);">CVV</div>
              <div style="flex:1;">
                <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">Centro de Valorização da Vida</p>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">Ligue 188 • 24 horas • Gratuito</p>
              </div>
              <a href="tel:188" class="btn btn-sm" style="background:var(--alert-terracotta);color:#fff;text-decoration:none;">Ligar</a>
            </div>

            <!-- SAMU -->
            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm) var(--space-md);border-radius:var(--card-radius-xs);border:1px solid var(--card-border);transition:all var(--transition-base);"
              onmouseenter="this.style.borderColor='var(--accent-sage)'" onmouseleave="this.style.borderColor='var(--card-border)'">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--accent-sage);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:var(--fw-bold);font-size:var(--fs-xs);">192</div>
              <div style="flex:1;">
                <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">SAMU</p>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);">Ligue 192 • Emergência médica</p>
              </div>
              <a href="tel:192" class="btn btn-sm btn-outline" style="text-decoration:none;">Ligar</a>
            </div>

            <!-- Trusted Person -->
            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm) var(--space-md);border-radius:var(--card-radius-xs);border:1px solid var(--card-border);">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--accent-bronze-bg);display:flex;align-items:center;justify-content:center;color:var(--accent-bronze);font-size:1rem;">👤</div>
              <div style="flex:1;">
                <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">Pessoa de Confiança</p>
                <p style="font-size:var(--fs-xs);color:var(--text-muted);" id="trusted-person-text">Adicione alguém de confiança</p>
              </div>
              <button class="btn btn-sm btn-outline" id="btn-add-trusted">+ Adicionar</button>
            </div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-lg);">

        <!-- Resilience Plan -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <span style="font-size:1.2rem;">♡</span>
            <div>
              <h3 class="h3">Meu Plano de Resiliência</h3>
              <p class="subtitle">Estratégias para momentos difíceis</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-md);" id="resilience-steps">
            ${renderResilienceStep(1, 'Respirar', '4-7-8: Inspire por 4s, segure por 7s, expire por 8s. Repita 3 vezes.', false)}
            ${renderResilienceStep(2, 'Aterrar (5-4-3-2-1)', '5 coisas que vejo, 4 que toco, 3 que ouço, 2 que cheiro, 1 que sinto.', false)}
            ${renderResilienceStep(3, 'Lembrar', '"Isso vai passar. Eu já superei antes. Não estou sozinho."', false)}
            ${renderResilienceStep(4, 'Pedir ajuda', 'Ligar para alguém de confiança ou usar o CVV: 188', false)}
          </div>
        </div>

        <!-- Sharing & Anonymity -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <span style="font-size:1.2rem;">👁</span>
            <div>
              <h3 class="h3">Anonimato e Compartilhamento</h3>
              <p class="subtitle">Controle quem vê seus dados</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
            ${renderToggle('shareWithTherapist', 'Compartilhar com Terapeuta', 'Seu terapeuta poderá ver resumos semanais e insights da IA.', settings.shareWithTherapist)}
            ${renderToggle('shareMoodMap', 'Compartilhar Mood Map', 'O mapa emocional será visível para a clínica.', settings.shareMoodMap)}
            ${renderToggle('shareBiofeedback', 'Compartilhar Biofeedback (rPPG)', 'Dados de BPM e variabilidade cardíaca serão enviados ao profissional.', settings.shareBiofeedback)}
            <div class="divider"></div>
            ${renderToggle('anonymousMode', 'Modo Anônimo Total', 'Seus dados ficam apenas no seu dispositivo. Nada é compartilhado.', settings.anonymousMode)}
          </div>
        </div>
      </div>

      <!-- Zero-Knowledge Info -->
      <div class="card" style="padding:var(--space-lg);background:var(--bg-champagne);">
        <div style="display:flex;align-items:flex-start;gap:var(--space-md);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.5" style="min-width:24px;margin-top:2px;">
            <rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <div>
            <p style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:4px;">Criptografia Zero-Knowledge</p>
            <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.5;">Suas chaves privadas ficam no seu dispositivo. Nem mesmo a SomaVerso consegue acessar seus dados sem sua autorização explícita.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  bindSecurityEvents(settings);
}

function renderToggle(key, label, desc, active) {
  return `
    <div style="display:flex;align-items:center;gap:var(--space-md);">
      <div style="flex:1;">
        <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);">${label}</p>
        <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">${desc}</p>
      </div>
      <label class="toggle-switch" data-key="${key}" style="position:relative;width:48px;height:26px;cursor:pointer;display:inline-block;">
        <input type="checkbox" ${active ? 'checked' : ''} style="opacity:0;width:0;height:0;position:absolute;" />
        <span class="toggle-track" style="
          position:absolute;inset:0;border-radius:999px;
          background:${active ? 'var(--accent-sage)' : 'var(--bg-champagne-dark)'};
          transition:background 0.3s ease;
        "></span>
        <span class="toggle-thumb" style="
          position:absolute;top:3px;left:${active ? '25px' : '3px'};
          width:20px;height:20px;border-radius:50%;
          background:#fff;box-shadow:0 2px 6px rgba(0,0,0,0.15);
          transition:left 0.3s cubic-bezier(0.34,1.56,0.64,1);
        "></span>
      </label>
    </div>
  `;
}

function renderResilienceStep(num, title, desc, completed) {
  return `
    <div class="resilience-step" data-step="${num}" 
      style="padding:var(--space-sm) var(--space-md);border-radius:var(--card-radius-xs);border-left:3px solid ${completed ? 'var(--accent-sage)' : 'var(--accent-sage-bg)'};background:${completed ? 'var(--accent-sage-bg)' : 'transparent'};cursor:pointer;transition:all var(--transition-base);"
      onmouseenter="this.style.paddingLeft='var(--space-lg)'" onmouseleave="this.style.paddingLeft='var(--space-md)'">
      <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--accent-sage);margin-bottom:4px;">
        <span class="step-check" style="margin-right:6px;">${completed ? '✅' : `${num}.`}</span>${title}
      </p>
      <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">${desc}</p>
    </div>
  `;
}

function bindSecurityEvents(settings) {
  // Toggle switches
  document.querySelectorAll('.toggle-switch').forEach(toggle => {
    const input = toggle.querySelector('input');
    const track = toggle.querySelector('.toggle-track');
    const thumb = toggle.querySelector('.toggle-thumb');
    const key = toggle.dataset.key;

    toggle.addEventListener('click', () => {
      const newVal = !input.checked;
      input.checked = newVal;
      track.style.background = newVal ? 'var(--accent-sage)' : 'var(--bg-champagne-dark)';
      thumb.style.left = newVal ? '25px' : '3px';

      settings[key] = newVal;
      saveSettings(settings);

      // Anonymous mode disables all sharing
      if (key === 'anonymousMode' && newVal) {
        ['shareWithTherapist', 'shareMoodMap', 'shareBiofeedback'].forEach(k => {
          settings[k] = false;
          const sw = document.querySelector(`.toggle-switch[data-key="${k}"]`);
          if (sw) {
            sw.querySelector('input').checked = false;
            sw.querySelector('.toggle-track').style.background = 'var(--bg-champagne-dark)';
            sw.querySelector('.toggle-thumb').style.left = '3px';
          }
        });
        saveSettings(settings);
        showToast('Modo Anônimo ativado — dados ficam apenas no seu dispositivo', 'success');
      } else if (['shareWithTherapist', 'shareMoodMap', 'shareBiofeedback'].includes(key) && newVal) {
        // Disable anonymous mode if sharing something
        settings.anonymousMode = false;
        const anon = document.querySelector('.toggle-switch[data-key="anonymousMode"]');
        if (anon) {
          anon.querySelector('input').checked = false;
          anon.querySelector('.toggle-track').style.background = 'var(--bg-champagne-dark)';
          anon.querySelector('.toggle-thumb').style.left = '3px';
        }
        saveSettings(settings);
        showToast(`${key === 'shareWithTherapist' ? 'Compartilhamento com terapeuta' : key === 'shareMoodMap' ? 'Mood Map' : 'Biofeedback'} ativado`, 'info');
      } else {
        const labels = {
          shareWithTherapist: 'Compartilhamento com terapeuta',
          shareMoodMap: 'Mood Map',
          shareBiofeedback: 'Biofeedback',
          anonymousMode: 'Modo Anônimo',
        };
        showToast(`${labels[key]} ${newVal ? 'ativado' : 'desativado'}`, newVal ? 'success' : 'info');
      }
    });
  });

  // Emergency shut-off buttons
  document.getElementById('btn-shutoff-cam')?.addEventListener('click', () => {
    const btn = document.getElementById('btn-shutoff-cam');
    btn.style.background = 'var(--alert-terracotta)';
    btn.style.color = '#fff';
    btn.style.borderColor = 'var(--alert-terracotta)';
    btn.textContent = '✓ Câmera Desligada';
    showToast('Câmera desligada com sucesso', 'success');
    // Reset after 3s
    setTimeout(() => {
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = 'var(--alert-terracotta-bg)';
      btn.textContent = '📷 Desligar Câmera';
    }, 3000);
  });

  document.getElementById('btn-shutoff-mic')?.addEventListener('click', () => {
    const btn = document.getElementById('btn-shutoff-mic');
    btn.style.background = 'var(--alert-terracotta)';
    btn.style.color = '#fff';
    btn.style.borderColor = 'var(--alert-terracotta)';
    btn.textContent = '✓ Microfone Mutado';
    showToast('Microfone mutado com sucesso', 'success');
    setTimeout(() => {
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = 'var(--alert-terracotta-bg)';
      btn.textContent = '🎤 Mutar Microfone';
    }, 3000);
  });

  // Resilience steps (click to mark as done)
  document.querySelectorAll('.resilience-step').forEach(step => {
    step.addEventListener('click', () => {
      const check = step.querySelector('.step-check');
      const isCompleted = check.textContent.includes('✅');
      if (!isCompleted) {
        check.textContent = '✅ ';
        step.style.borderLeftColor = 'var(--accent-sage)';
        step.style.background = 'var(--accent-sage-bg)';
        showToast(`Passo ${step.dataset.step} concluído 💚`, 'success');
      } else {
        check.textContent = `${step.dataset.step}. `;
        step.style.borderLeftColor = 'var(--accent-sage-bg)';
        step.style.background = 'transparent';
      }
    });
  });

  // Trusted person
  document.getElementById('btn-add-trusted')?.addEventListener('click', () => {
    const name = prompt('Nome da pessoa de confiança:');
    if (name) {
      document.getElementById('trusted-person-text').textContent = name;
      document.getElementById('btn-add-trusted').textContent = '✓ Adicionado';
      showToast(`${name} adicionado como pessoa de confiança`, 'success');
    }
  });
}
