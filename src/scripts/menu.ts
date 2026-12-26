const menu = document.querySelector<HTMLElement>('[data-menu]');
const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');

function setMenuOpen(isOpen: boolean) {
  menu?.classList.toggle('is-open', isOpen);
  button?.setAttribute('aria-expanded', String(isOpen));
}

button?.addEventListener('click', () => {
  setMenuOpen(button.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || button?.getAttribute('aria-expanded') !== 'true') return;
  setMenuOpen(false);
  button.focus();
});
