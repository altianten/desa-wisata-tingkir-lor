import type { Localized, NewsArticle, NewsTopic } from '@/data/types';
import records from '@/data/generated/news.json';
import { withBase } from '@/lib/url';

/** Urut dari yang terbaru. */
export const newsArticles = (records as NewsArticle[])
  .map((article) => ({
    ...article,
    photos: article.photos.map((photo) => ({ ...photo, src: withBase(photo.src) })),
  }))
  .toSorted((a, b) => b.date.localeCompare(a.date));

export const newsTopics: Record<NewsTopic, Localized> = {
  tourism: { id: 'Wisata dan budaya', en: 'Tourism and culture' },
  economy: { id: 'Usaha dan pertanian', en: 'Business and farming' },
  community: { id: 'Kegiatan warga', en: 'Community' },
  health: { id: 'Kesehatan', en: 'Health' },
  aid: { id: 'Bantuan sosial', en: 'Social assistance' },
};

export const newsTopicIds = Object.keys(newsTopics) as NewsTopic[];

export const latestByTopic = (topic: NewsTopic, limit: number) =>
  newsArticles.filter((article) => article.topic === topic).slice(0, limit);
