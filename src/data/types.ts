import type { Locale } from '@/i18n';

/** Teks yang tersedia dalam setiap bahasa situs. */
export type Localized<T = string> = Record<Locale, T>;

export type HamletId =
  | 'sanggrahan'
  | 'dukuh'
  | 'ngentak'
  | 'kriyan'
  | 'krajan'
  | 'kradenan'
  | 'cinderejo'
  | 'tingkir-indah';

export type BusinessCategory =
  | 'garment'
  | 'production'
  | 'snack'
  | 'eatery'
  | 'craft'
  | 'grocery'
  | 'repair'
  | 'beauty'
  | 'other';

export interface Business {
  name: string;
  owner: string;
  product: string;
  category: BusinessCategory;
  hamlet: HamletId;
  rt: number;
  rw: number;
}

export type NewsTopic = 'tourism' | 'economy' | 'community' | 'health' | 'aid';

export interface NewsPhoto {
  src: string;
  width: number;
  height: number;
}

export interface NewsArticle {
  slug: string;
  date: string;
  topic: NewsTopic;
  title: Localized;
  excerpt: string;
  summaryEn: string | null;
  body: string[];
  photos: NewsPhoto[];
  sourceUrl: string;
}
