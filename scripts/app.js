/**
 * SOMA MINDCARE — Main Application Router
 * Handles hash-based routing between Patient and Clinic dashboards + sub-pages
 */

import { renderPatientDashboard } from './patient-dashboard.js';
import { renderClinicDashboard } from './clinic-dashboard.js';
import { renderDiaryPage } from './pages/diary.js';
import { renderEvolutionPage } from './pages/evolution.js';
import { renderSaraPage } from './pages/sara.js';
import { renderSecurityPage } from './pages/security.js';
import { renderPatientsPage } from './pages/clinic-patients.js';
import { renderInsightsPage } from './pages/clinic-insights.js';
import { renderTermsPage } from './pages/clinic-terms.js';
import { renderPrivacyPage } from './pages/clinic-privacy.js';

// ── Navigation Configs ──
const NAV_PATIENT = [
  { label: 'Início', hash: '#paciente' },
  { label: 'Diário', hash: '#paciente/diario' },
  { label: 'Evolução', hash: '#paciente/evolucao' },
  { label: 'Dra. Sara', hash: '#paciente/sara' },
  { label: 'Segurança', hash: '#paciente/seguranca' },
];

const NAV_CLINIC = [
  { label: 'Início', hash: '#clinica' },
  { label: 'Pacientes', hash: '#clinica/pacientes' },
  { label: 'Insights', hash: '#clinica/insights' },
  { label: 'Termos', hash: '#clinica/termos' },
  { label: 'Privacidade', hash: '#clinica/privacidade' },
];

// ── Page Renderers Map ──
const PAGE_RENDERERS = {
  '#paciente': renderPatientDashboard,
  '#paciente/diario': renderDiaryPage,
  '#paciente/evolucao': renderEvolutionPage,
  '#paciente/sara': renderSaraPage,
  '#paciente/seguranca': renderSecurityPage,
  '#clinica': renderClinicDashboard,
  '#clinica/pacientes': renderPatientsPage,
  '#clinica/insights': renderInsightsPage,
  '#clinica/termos': renderTermsPage,
  '#clinica/privacidade': renderPrivacyPage,
};

// ── State ──
let currentHash = null;

// ── Router ──
function route() {
  const hash = window.location.hash || '#paciente';
  const main = document.getElementById('app-main');
  const headerNav = document.getElementById('header-nav');

  // Determine side (patient vs clinic)
  const isClinic = hash.startsWith('#clinica');
  const navItems = isClinic ? NAV_CLINIC : NAV_PATIENT;

  // Update nav with active state
  headerNav.innerHTML = navItems
    .map(item => `
      <a href="${item.hash}" class="nav-link ${hash === item.hash ? 'active' : ''}">
        ${item.label}
      </a>
    `)
    .join('');

  // Only re-render if hash actually changed
  if (currentHash === hash) return;
  currentHash = hash;

  // Find renderer
  const renderer = PAGE_RENDERERS[hash];

  // Fade out → render → fade in
  main.style.opacity = '0';
  main.style.transform = 'translateY(12px)';
  main.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  setTimeout(() => {
    if (renderer) {
      renderer(main);
    } else {
      // Fallback for unimplemented pages
      main.innerHTML = `
        <div style="max-width:var(--max-width);margin:0 auto;padding:var(--space-3xl) var(--space-xl);text-align:center;animation:fadeIn 0.6s ease forwards;">
          <div style="font-size:3rem;margin-bottom:var(--space-lg);">🚧</div>
          <h2 class="h2" style="margin-bottom:var(--space-sm);">Página em Construção</h2>
          <p class="subtitle">Esta funcionalidade estará disponível em breve.</p>
          <a href="${isClinic ? '#clinica' : '#paciente'}" class="btn btn-outline" style="margin-top:var(--space-xl);">← Voltar ao Início</a>
        </div>
      `;
    }

    // Fade in
    requestAnimationFrame(() => {
      main.style.opacity = '1';
      main.style.transform = 'translateY(0)';
    });
  }, 300);

  // Update switcher button states
  const switchPatient = document.getElementById('switch-patient');
  const switchClinic = document.getElementById('switch-clinic');
  if (switchPatient && switchClinic) {
    const isPatient = !isClinic;
    switchPatient.style.background = isPatient ? 'var(--accent-sage-bg)' : '';
    switchPatient.style.borderColor = isPatient ? 'var(--accent-sage)' : '';
    switchPatient.style.color = isPatient ? 'var(--accent-sage)' : '';
    switchClinic.style.background = isClinic ? 'var(--accent-sage-bg)' : '';
    switchClinic.style.borderColor = isClinic ? 'var(--accent-sage)' : '';
    switchClinic.style.color = isClinic ? 'var(--accent-sage)' : '';
  }
}

// ── Init ──
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.location.hash = '#paciente';
  }
  route();
});
