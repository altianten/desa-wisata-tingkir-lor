type Theme = 'light' | 'dark';

const STORAGE_KEY = 'tingkirlor:theme';
const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const currentTheme = (): Theme => (root.dataset.theme === 'dark' ? 'dark' : 'light');

function applyTheme(theme: Theme) {
  root.dataset.theme = theme;
  toggle?.setAttribute('aria-checked', String(theme === 'dark'));
}

/** Lingkaran pembuka tema berpusat di tombol dan menjangkau sudut layar terjauh. */
function setRevealOrigin(button: HTMLElement) {
  const { left, top, width, height } = button.getBoundingClientRect();
  const x = left + width / 2;
  const y = top + height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  root.style.setProperty('--reveal-x', `${x}px`);
  root.style.setProperty('--reveal-y', `${y}px`);
  root.style.setProperty('--reveal-radius', `${radius}px`);
}

async function switchTheme(button: HTMLElement) {
  const nextTheme: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem(STORAGE_KEY, nextTheme);

  if (!document.startViewTransition || prefersReducedMotion.matches) {
    applyTheme(nextTheme);
    return;
  }

  setRevealOrigin(button);
  root.classList.add('is-changing-theme');
  const transition = document.startViewTransition(() => applyTheme(nextTheme));
  // Transisi yang disela klik berikutnya akan ditolak; itu wajar, jadi cukup dirapikan.
  await transition.finished.catch(() => undefined);
  root.classList.remove('is-changing-theme');
}

applyTheme(currentTheme());
toggle?.addEventListener('click', () => switchTheme(toggle));
