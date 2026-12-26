/** Pencarian, filter, dan tombol "tampilkan lebih banyak" di direktori UMKM. Pilihannya disimpan di alamat halaman agar bisa dibagikan. */
const directory = document.querySelector<HTMLElement>('[data-directory]');

if (directory) {
  const find = <T extends Element>(selector: string) => directory.querySelector<T>(selector)!;

  const form = find<HTMLFormElement>('[data-filters]');
  const searchInput = find<HTMLInputElement>('[data-search]');
  const categorySelect = find<HTMLSelectElement>('#business-category');
  const hamletSelect = find<HTMLSelectElement>('#business-hamlet');
  const table = find<HTMLTableElement>('table');
  const count = find<HTMLElement>('[data-count]');
  const emptyMessage = find<HTMLElement>('[data-empty]');
  const resetButton = find<HTMLButtonElement>('[data-reset]');
  const loadMoreButton = find<HTMLButtonElement>('[data-load-more]');
  const pageSize = Number(directory.dataset.pageSize);
  const rows = [...directory.querySelectorAll<HTMLTableRowElement>('tbody tr')];

  let visibleLimit = pageSize;

  const updateUrl = () => {
    const params = new URLSearchParams();
    if (searchInput.value.trim()) params.set('cari', searchInput.value.trim());
    if (categorySelect.value) params.set('jenis', categorySelect.value);
    if (hamletSelect.value) params.set('dusun', hamletSelect.value);
    const query = params.toString();
    history.replaceState(null, '', query ? `?${query}` : location.pathname);
  };

  const render = () => {
    const words = searchInput.value.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = rows.filter((row) => {
      const { category, hamlet, keywords = '' } = row.dataset;
      return (
        (!categorySelect.value || category === categorySelect.value) &&
        (!hamletSelect.value || hamlet === hamletSelect.value) &&
        words.every((word) => keywords.includes(word))
      );
    });
    const visibleRows = new Set(matches.slice(0, visibleLimit));
    rows.forEach((row) => (row.hidden = !visibleRows.has(row)));

    count.textContent = String(matches.length);
    table.hidden = matches.length === 0;
    emptyMessage.hidden = matches.length > 0;
    loadMoreButton.hidden = matches.length <= visibleLimit;
    resetButton.hidden = !words.length && !categorySelect.value && !hamletSelect.value;
  };

  /** Setiap filter berubah, daftar kembali ke halaman pertama. */
  const applyFilters = () => {
    visibleLimit = pageSize;
    render();
  };

  /** Pilihan yang tidak dikenal, misalnya dari tautan lama, kembali ke "semua". */
  const selectOption = (select: HTMLSelectElement, value: string | null) => {
    select.value = value ?? '';
    if (select.selectedIndex === -1) select.value = '';
  };

  const params = new URLSearchParams(location.search);
  searchInput.value = params.get('cari') ?? '';
  selectOption(categorySelect, params.get('jenis'));
  selectOption(hamletSelect, params.get('dusun'));
  applyFilters();

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', () => {
    applyFilters();
    updateUrl();
  });
  loadMoreButton.addEventListener('click', () => {
    visibleLimit += pageSize;
    render();
  });
  resetButton.addEventListener('click', () => {
    form.reset();
    applyFilters();
    updateUrl();
    searchInput.focus();
  });
}
