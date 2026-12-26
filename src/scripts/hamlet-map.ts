const container = document.querySelector<HTMLElement>('[data-hamlet-map]');

function selectHamlet(hamletId: string) {
  container?.querySelectorAll<HTMLButtonElement>('button[data-hamlet]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.hamlet === hamletId));
  });

  container?.querySelectorAll<SVGGElement>('g[data-hamlet]').forEach((patch) => {
    const isSelected = patch.dataset.hamlet === hamletId;
    patch.classList.toggle('is-selected', isSelected);
    // SVG tidak punya z-index; potongan terpilih dipindah ke akhir agar tampil di atas.
    if (isSelected) patch.parentNode?.append(patch);
  });

  container?.querySelectorAll<HTMLElement>('[data-hamlet-details]').forEach((details) => {
    details.hidden = details.dataset.hamletDetails !== hamletId;
  });
}

container?.addEventListener('click', (event) => {
  const target = (event.target as Element).closest<HTMLElement | SVGGElement>('[data-hamlet]');
  if (target?.dataset.hamlet) selectHamlet(target.dataset.hamlet);
});

const initialButton = container?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
if (initialButton?.dataset.hamlet) selectHamlet(initialButton.dataset.hamlet);
