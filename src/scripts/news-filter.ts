/** Filter topik dan tombol "tampilkan lebih banyak" di halaman kabar. */
const news = document.querySelector<HTMLElement>('[data-news]');

if (news) {
  const pageSize = Number(news.dataset.pageSize);
  const items = [...news.querySelectorAll<HTMLElement>('li[data-topic]')];
  const topicButtons = [...news.querySelectorAll<HTMLButtonElement>('[data-topic-filter]')];
  const loadMoreButton = news.querySelector<HTMLButtonElement>('[data-load-more]')!;
  let activeTopic = '';
  let visibleLimit = pageSize;

  const matchingItems = () =>
    items.filter((item) => !activeTopic || item.dataset.topic === activeTopic);

  const render = () => {
    const matches = matchingItems();
    const visibleItems = new Set(matches.slice(0, visibleLimit));
    items.forEach((item) => (item.hidden = !visibleItems.has(item)));
    loadMoreButton.hidden = matches.length <= visibleLimit;
  };

  topicButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeTopic = button.dataset.topicFilter ?? '';
      visibleLimit = pageSize;
      topicButtons.forEach((other) =>
        other.setAttribute('aria-pressed', String(other === button)),
      );
      render();
    });
  });

  loadMoreButton.addEventListener('click', () => {
    const firstNewItem = matchingItems()[visibleLimit];
    visibleLimit += pageSize;
    render();
    // Pindahkan fokus supaya pengguna papan ketik melanjutkan dari berita berikutnya.
    firstNewItem?.querySelector('a')?.focus({ preventScroll: true });
  });

  render();
}
