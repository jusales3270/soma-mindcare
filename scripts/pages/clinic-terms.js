/**
 * SOMA MINDCARE — Clinic: Termos de Uso
 * Professional terms of service for the clinic platform
 */

export function renderTermsPage(container) {
  const sections = [
    {
      title: '1. Definições e Escopo',
      content: `
        <p>A plataforma <strong>SomaVerso</strong> é uma ferramenta de apoio à saúde mental que utiliza Inteligência Artificial empática (Agente "Dra. Sara") para auxiliar pacientes em processos de autoconhecimento, reestruturação cognitiva e acompanhamento emocional.</p>
        <p style="margin-top:var(--space-sm);"><strong>Importante:</strong> A SomaVerso <em>não substitui</em> o acompanhamento profissional humano. A Dra. Sara é uma IA auxiliar que atua como ponte entre o paciente e o terapeuta.</p>
      `,
    },
    {
      title: '2. Responsabilidades do Profissional',
      content: `
        <ul style="display:flex;flex-direction:column;gap:var(--space-xs);">
          <li>Manter a confidencialidade dos dados compartilhados pelos pacientes através da plataforma.</li>
          <li>Utilizar os insights gerados pela IA como <em>apoio complementar</em>, não como diagnóstico definitivo.</li>
          <li>Revisar regularmente os alertas do sistema <strong>Crisis Brief</strong> e tomar as providências clínicas cabíveis.</li>
          <li>Respeitar o consentimento dinâmico do paciente — se o paciente revogar o compartilhamento, os dados deixam de ser acessíveis imediatamente.</li>
          <li>Reportar qualquer falha ou comportamento inesperado da IA ao suporte técnico da SomaVerso.</li>
        </ul>
      `,
    },
    {
      title: '3. Uso da Inteligência Artificial',
      content: `
        <p>A IA Sara utiliza modelos de linguagem avançados (Gemini 3 Live Flash) e processamento de sinais biométricos (rPPG) para:</p>
        <ul style="display:flex;flex-direction:column;gap:var(--space-xs);margin-top:var(--space-sm);">
          <li><strong>Escuta ativa:</strong> Conversas por voz em tempo real com resposta empática.</li>
          <li><strong>Análise cognitiva:</strong> Identificação de distorções cognitivas (STOIC Agent) e sugestão de reestruturação.</li>
          <li><strong>Biofeedback:</strong> Leitura de frequência cardíaca via câmera (rPPG) para detecção de estados de estresse.</li>
          <li><strong>Sensor Fusion:</strong> Cruzamento de dados de texto, voz, video e biometria para gerar o <em>Crisis_Brief()</em> quando necessário.</li>
        </ul>
        <div style="margin-top:var(--space-md);padding:var(--space-md);background:var(--alert-terracotta-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--alert-terracotta);">
          <p style="font-size:var(--fs-sm);color:var(--alert-terracotta);font-weight:var(--fw-semibold);margin-bottom:4px;">⚠️ Limitação</p>
          <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">A IA pode cometer erros de interpretação. O profissional humano é o responsável final por qualquer decisão clínica.</p>
        </div>
      `,
    },
    {
      title: '4. Compartilhamento e Anonimato',
      content: `
        <p>O paciente controla integralmente o que é compartilhado com a clínica:</p>
        <ul style="display:flex;flex-direction:column;gap:var(--space-xs);margin-top:var(--space-sm);">
          <li><strong>Modo Anônimo:</strong> O paciente pode ativar o modo anônimo total, onde nenhum dado é enviado à clínica.</li>
          <li><strong>Compartilhamento Seletivo:</strong> O paciente escolhe quais dados compartilhar (Mood Map, diário, biofeedback).</li>
          <li><strong>Resumo Semanal:</strong> O paciente pode gerar um resumo anonimizado e enviá-lo manualmente.</li>
          <li><strong>Revogação Instantânea:</strong> A qualquer momento, o paciente pode revogar permissões sem necessidade de justificativa.</li>
        </ul>
      `,
    },
    {
      title: '5. Crisis Brief e Protocolo de Emergência',
      content: `
        <p>O sistema <strong>Crisis Brief</strong> é ativado automaticamente quando o <em>Sensor Fusion</em> detecta uma combinação de indicadores de risco:</p>
        <ul style="display:flex;flex-direction:column;gap:var(--space-xs);margin-top:var(--space-sm);">
          <li>Elevação significativa da frequência cardíaca (rPPG)</li>
          <li>Linguagem de risco detectada na análise textual</li>
          <li>Padrão vocal indicativo de crise (análise prosódica)</li>
          <li>Interrupção abrupta de sessão</li>
        </ul>
        <div style="margin-top:var(--space-md);padding:var(--space-md);background:var(--accent-sage-bg);border-radius:var(--card-radius-xs);border-left:3px solid var(--accent-sage);">
          <p style="font-size:var(--fs-sm);color:var(--accent-sage);font-weight:var(--fw-semibold);margin-bottom:4px;">Protocolo</p>
          <p style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.5;">Quando ativado, o Crisis Brief notifica o profissional responsável em tempo real via push notification. O profissional deve revisar o alerta e tomar as medidas necessárias dentro de 30 minutos.</p>
        </div>
      `,
    },
    {
      title: '6. Vigência e Atualizações',
      content: `
        <p>Estes termos entram em vigor na data de aceite e permanecem válidos enquanto o profissional utilizar a plataforma. A SomaVerso reserva-se o direito de atualizar estes termos, notificando com 30 dias de antecedência.</p>
        <p style="margin-top:var(--space-sm);color:var(--text-muted);font-size:var(--fs-xs);">Última atualização: 22 de Abril de 2026 • Versão 1.0</p>
      `,
    },
  ];

  container.innerHTML = `
    <div style="max-width:860px;margin:0 auto;padding:var(--space-xl);animation:fadeIn 0.6s ease forwards;">

      <!-- Header -->
      <div style="text-align:center;margin-bottom:var(--space-2xl);">
        <h1 class="h1" style="margin-bottom:var(--space-sm);">Termos de Uso Profissional</h1>
        <p class="subtitle">Diretrizes para o uso ético e responsável da plataforma SomaVerso no contexto clínico.</p>
      </div>

      <!-- Terms Sections -->
      <div style="display:flex;flex-direction:column;gap:var(--space-lg);">
        ${sections.map(s => `
          <div class="card" style="padding:var(--space-lg);">
            <h2 style="font-family:var(--font-heading);font-weight:var(--fw-bold);font-size:var(--fs-lg);color:var(--text-dark);margin-bottom:var(--space-md);">${s.title}</h2>
            <div style="font-size:var(--fs-sm);color:var(--text-body);line-height:1.7;">
              ${s.content}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Acceptance -->
      <div class="card" style="padding:var(--space-lg);margin-top:var(--space-xl);text-align:center;border:2px solid var(--accent-sage-bg);">
        <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-sm);margin-bottom:var(--space-md);">
          <input type="checkbox" id="terms-accept" style="width:18px;height:18px;accent-color:var(--accent-sage);cursor:pointer;" />
          <label for="terms-accept" style="font-family:var(--font-heading);font-weight:var(--fw-semibold);font-size:var(--fs-sm);color:var(--text-dark);cursor:pointer;">
            Li e concordo com os Termos de Uso Profissional
          </label>
        </div>
        <button class="btn btn-sage" id="btn-accept-terms" style="opacity:0.5;pointer-events:none;">
          Aceitar e Continuar
        </button>
      </div>
    </div>
  `;

  // Enable accept button only after checkbox
  document.getElementById('terms-accept')?.addEventListener('change', (e) => {
    const btn = document.getElementById('btn-accept-terms');
    if (e.target.checked) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0.5';
      btn.style.pointerEvents = 'none';
    }
  });

  document.getElementById('btn-accept-terms')?.addEventListener('click', () => {
    const btn = document.getElementById('btn-accept-terms');
    btn.innerHTML = '✓ Termos Aceitos';
    btn.style.background = 'var(--accent-sage)';
  });
}
