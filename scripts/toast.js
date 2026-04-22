/**
 * SOMA MINDCARE — Toast Notification System
 * Shared toast/feedback notifications for all pages
 */

let toastContainer = null;

function ensureContainer() {
  if (toastContainer && document.body.contains(toastContainer)) return;
  toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  toastContainer.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:9999;
    display:flex;flex-direction:column-reverse;gap:8px;
    pointer-events:none;
  `;
  document.body.appendChild(toastContainer);
}

/**
 * Show a toast notification
 * @param {string} message 
 * @param {'success'|'info'|'warning'|'error'} type 
 * @param {number} duration ms
 */
export function showToast(message, type = 'success', duration = 3000) {
  ensureContainer();

  const icons = {
    success: '✓',
    info: 'ℹ',
    warning: '⚠',
    error: '✕',
  };
  const colors = {
    success: { bg: 'var(--accent-sage)', text: '#fff' },
    info: { bg: 'var(--accent-bronze)', text: '#fff' },
    warning: { bg: '#E8C547', text: 'var(--text-dark)' },
    error: { bg: 'var(--alert-terracotta)', text: '#fff' },
  };

  const c = colors[type] || colors.success;
  const toast = document.createElement('div');
  toast.style.cssText = `
    display:flex;align-items:center;gap:10px;
    padding:12px 20px;border-radius:12px;
    background:${c.bg};color:${c.text};
    font-family:var(--font-heading);font-weight:600;font-size:0.85rem;
    box-shadow:0 8px 32px rgba(0,0,0,0.18);
    pointer-events:auto;cursor:pointer;
    transform:translateX(120%);opacity:0;
    transition:all 0.35s cubic-bezier(0.34,1.56,0.64,1);
    max-width:360px;
  `;
  toast.innerHTML = `
    <span style="width:24px;height:24px;min-width:24px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:0.75rem;">${icons[type]}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
    toast.style.opacity = '1';
  });

  // Click to dismiss
  toast.addEventListener('click', () => dismissToast(toast));

  // Auto dismiss
  setTimeout(() => dismissToast(toast), duration);
}

function dismissToast(toast) {
  if (!toast.parentNode) return;
  toast.style.transform = 'translateX(120%)';
  toast.style.opacity = '0';
  setTimeout(() => toast.remove(), 350);
}
