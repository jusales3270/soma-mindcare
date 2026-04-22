/**
 * SOMA MINDCARE — Clinic: Privacidade
 * Data protection, LGPD compliance, encryption, consent management
 */

export function renderPrivacyPage(container) {
  container.innerHTML = `
    <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="text-align:center;margin-bottom:var(--space-2xl);">
        <h1 class="h1" style="margin-bottom:var(--space-sm);">Privacidade & Proteção de Dados</h1>
        <p class="subtitle">Como a SomaVerso protege os dados dos seus pacientes com criptografia de ponta.</p>
      </div>

      <!-- Security Overview Banner -->
      <div class="card" style="padding:var(--space-xl);margin-bottom:var(--space-xl);background:linear-gradient(135deg, var(--accent-sage-bg) 0%, var(--bg-champagne) 100%);border:1px solid rgba(163,177,138,0.2);">
        <div style="display:flex;align-items:center;gap:var(--space-xl);">
          <div style="flex-shrink:0;">
            <div style="width:80px;height:80px;border-radius:50%;background:var(--accent-sage);display:flex;align-items:center;justify-content:center;">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>
          </div>
          <div>
            <h2 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-xl);color:var(--text-dark);margin-bottom:8px;">Criptografia Zero-Knowledge</h2>
            <p style="font-size:var(--fs-base);color:var(--text-body);line-height:1.6;">As chaves de criptografia ficam exclusivamente no dispositivo do paciente. Nem a SomaVerso, nem a clínica, nem terceiros conseguem acessar dados sem o consentimento explícito e ativo do paciente.</p>
          </div>
        </div>
      </div>

      <!-- Main Grid -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-xl);">

        <!-- LGPD Compliance -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <div class="icon-circle icon-circle-sage" style="width:48px;height:48px;min-width:48px;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <div>
              <h3 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);">Conformidade LGPD</h3>
              <p class="subtitle">Lei Geral de Proteção de Dados</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${renderComplianceItem('✅', 'Base Legal', 'Consentimento explícito do paciente para cada tipo de dado coletado.')}
            ${renderComplianceItem('✅', 'Finalidade', 'Dados são usados exclusivamente para suporte terapêutico e insights clínicos.')}
            ${renderComplianceItem('✅', 'Minimização', 'Coletamos apenas os dados estritamente necessários para o funcionamento da plataforma.')}
            ${renderComplianceItem('✅', 'Portabilidade', 'O paciente pode exportar todos os seus dados a qualquer momento em formato aberto.')}
            ${renderComplianceItem('✅', 'Eliminação', 'O paciente pode solicitar a exclusão total de seus dados (direito ao esquecimento).')}
          </div>
        </div>

        <!-- How Data Flows -->
        <div class="card" style="padding:var(--space-lg);">
          <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-lg);">
            <div class="icon-circle icon-circle-bronze" style="width:48px;height:48px;min-width:48px;">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4"/></svg>
            </div>
            <div>
              <h3 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);">Fluxo de Dados</h3>
              <p class="subtitle">Como os dados circulam na plataforma</p>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:var(--space-sm);">
            ${renderFlowStep(1, 'Paciente registra', 'Dados são criptografados no dispositivo antes de sair.', 'var(--accent-sage)')}
            ${renderFlowStep(2, 'Armazenamento seguro', 'Supabase com RLS (Row Level Security) por paciente.', 'var(--accent-bronze)')}
            ${renderFlowStep(3, 'IA Sara processa', 'Processamento em memória efêmera — dados não são armazenados pela IA.', 'var(--accent-sage)')}
            ${renderFlowStep(4, 'Insights gerados', 'Apenas resumos anonimizados são visíveis para a clínica.', 'var(--accent-bronze)')}
            ${renderFlowStep(5, 'Consentimento ativo', 'O paciente autoriza cada dado compartilhado individualmente.', 'var(--accent-sage)')}
          </div>
        </div>
      </div>

      <!-- Data Retention & Consent Management -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-lg);margin-bottom:var(--space-xl);">

        <!-- Retention Policy -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">📦 Política de Retenção</h3>
          <div style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${renderRetentionRow('Conversas de Voz', 'Processadas em tempo real, descartadas após a sessão', '0 dias')}
            ${renderRetentionRow('Dados de rPPG (BPM)', 'Apenas médias armazenadas, stream descartado', '30 dias')}
            ${renderRetentionRow('Diário de Pensamentos', 'Criptografado no dispositivo do paciente', 'Indefinido*')}
            ${renderRetentionRow('Mood Map', 'Dados agregados, sem identificação individual', '90 dias')}
            ${renderRetentionRow('Insights da IA', 'Resumos anonimizados para o profissional', '60 dias')}
          </div>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:var(--space-md);font-style:italic;">* Controlado pelo paciente — pode excluir a qualquer momento.</p>
        </div>

        <!-- Active Consent Status -->
        <div class="card" style="padding:var(--space-lg);">
          <h3 class="h3" style="margin-bottom:var(--space-lg);">🔐 Gestão de Consentimentos</h3>
          <p class="subtitle" style="margin-bottom:var(--space-md);">Status atual dos consentimentos dos seus pacientes</p>
          
          <div style="display:flex;flex-direction:column;gap:var(--space-md);">
            ${renderConsentRow('Mariana S.', [
              { label: 'Diário', active: true },
              { label: 'Mood Map', active: true },
              { label: 'rPPG', active: false },
              { label: 'Voz', active: true },
            ])}
            ${renderConsentRow('João P.', [
              { label: 'Diário', active: true },
              { label: 'Mood Map', active: true },
              { label: 'rPPG', active: true },
              { label: 'Voz', active: true },
            ])}
            ${renderConsentRow('Ana K.', [
              { label: 'Diário', active: false },
              { label: 'Mood Map', active: false },
              { label: 'rPPG', active: false },
              { label: 'Voz', active: true },
            ])}
          </div>

          <div style="margin-top:var(--space-lg);padding:var(--space-md);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);">
            <p style="font-size:var(--fs-xs);color:var(--accent-sage);line-height:1.5;">
              <strong>Nota:</strong> Estes consentimentos são controlados exclusivamente pelos pacientes. A clínica não pode alterar ou solicitar acesso sem o opt-in ativo do paciente.
            </p>
          </div>
        </div>
      </div>

      <!-- Security Certifications -->
      <div class="card" style="padding:var(--space-lg);text-align:center;">
        <h3 class="h3" style="margin-bottom:var(--space-lg);">🏆 Certificações e Conformidade</h3>
        <div style="display:flex;justify-content:center;gap:var(--space-2xl);flex-wrap:wrap;">
          ${renderCert('LGPD', 'Brasil')}
          ${renderCert('GDPR', 'Europa')}
          ${renderCert('HIPAA', 'EUA')}
          ${renderCert('SOC 2', 'Global')}
          ${renderCert('ISO 27001', 'Global')}
        </div>
      </div>
    </div>
  `;
}

function renderComplianceItem(icon, title, desc) {
  return `
    <div style="display:flex;gap:var(--space-sm);align-items:flex-start;">
      <span style="font-size:1rem;min-width:20px;">${icon}</span>
      <div>
        <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:2px;">${title}</p>
        <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">${desc}</p>
      </div>
    </div>
  `;
}

function renderFlowStep(num, title, desc, color) {
  return `
    <div style="display:flex;gap:var(--space-md);align-items:flex-start;">
      <div style="width:28px;height:28px;min-width:28px;border-radius:50%;background:${color};display:flex;align-items:center;justify-content:center;">
        <span style="color:#fff;font-weight:var(--fw-bold);font-size:var(--fs-xs);">${num}</span>
      </div>
      <div>
        <p style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);margin-bottom:2px;">${title}</p>
        <p style="font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">${desc}</p>
      </div>
    </div>
  `;
}

function renderRetentionRow(dataType, desc, retention) {
  return `
    <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm) 0;border-bottom:1px solid var(--card-border);">
      <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);min-width:160px;">${dataType}</span>
      <p style="flex:1;font-size:var(--fs-xs);color:var(--text-muted);line-height:1.4;">${desc}</p>
      <span style="font-family:var(--font-data);font-weight:var(--fw-semibold);font-size:var(--fs-xs);color:var(--accent-sage);min-width:60px;text-align:right;">${retention}</span>
    </div>
  `;
}

function renderConsentRow(name, consents) {
  return `
    <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-sm);background:var(--bg-champagne);border-radius:var(--card-radius-xs);">
      <span style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);min-width:90px;">${name}</span>
      <div style="display:flex;gap:var(--space-xs);flex:1;flex-wrap:wrap;">
        ${consents.map(c => `
          <span class="badge" style="background:${c.active ? 'var(--accent-sage-bg)' : 'var(--bg-champagne-dark)'};color:${c.active ? 'var(--accent-sage)' : 'var(--text-light)'};font-size:10px;">
            ${c.active ? '✓' : '✗'} ${c.label}
          </span>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCert(name, region) {
  return `
    <div style="text-align:center;">
      <div style="width:64px;height:64px;border-radius:50%;border:2px solid var(--accent-sage);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xs);">
        <span style="font-family:var(--font-data);font-weight:var(--fw-bold);font-size:var(--fs-xs);color:var(--accent-sage);">${name}</span>
      </div>
      <p style="font-size:var(--fs-xs);color:var(--text-muted);">${region}</p>
    </div>
  `;
}
