/** Pencarian layanan warga: cocokkan namanya dulu, baru isi persyaratannya. */
const container = document.querySelector<HTMLElement>('[data-services]');

if (container) {
  const searchInput = container.querySelector<HTMLInputElement>('[data-search]')!;
  const emptyMessage = container.querySelector<HTMLElement>('[data-empty]')!;
  const categories = [...container.querySelectorAll<HTMLElement>('[data-service-category]')];
  const services = [...container.querySelectorAll<HTMLElement>('[data-service]')];

  const findMatches = (query: string) => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const includesQuery = (text = '') => words.every((word) => text.includes(word));
    const nameMatches = services.filter(({ dataset }) => includesQuery(dataset.name));

    return nameMatches.length > 0
      ? nameMatches
      : services.filter(({ dataset }) => includesQuery(dataset.requirements));
  };

  searchInput.addEventListener('input', () => {
    const matches = new Set(findMatches(searchInput.value));

    services.forEach((service) => (service.hidden = !matches.has(service)));
    categories.forEach((category) => {
      category.hidden = !category.querySelector('[data-service]:not([hidden])');
    });
    emptyMessage.hidden = matches.size > 0;
  });
}
