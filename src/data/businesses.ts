import type { Business, BusinessCategory, HamletId, Localized } from '@/data/types';
import records from '@/data/generated/businesses.json';

export const businesses = records as Business[];

export const businessCategories: Record<BusinessCategory, Localized> = {
  garment: { id: 'Konveksi dan jahit', en: 'Garments and tailoring' },
  production: { id: 'Tempe, krecek, dan olahan', en: 'Tempeh, crackers and home production' },
  snack: { id: 'Jajanan dan camilan', en: 'Snacks and street food' },
  eatery: { id: 'Warung makan', en: 'Places to eat' },
  craft: { id: 'Mebel dan kerajinan', en: 'Furniture and craft' },
  grocery: { id: 'Warung kelontong', en: 'Corner shops' },
  repair: { id: 'Bengkel dan servis', en: 'Repairs' },
  beauty: { id: 'Salon dan rias', en: 'Salons and make-up' },
  other: { id: 'Usaha lainnya', en: 'Everything else' },
};

export const categoryIds = Object.keys(businessCategories) as BusinessCategory[];

export const countByCategory = (category: BusinessCategory) =>
  businesses.filter((business) => business.category === category).length;

export const businessesInHamlet = (hamlet: HamletId) =>
  businesses.filter((business) => business.hamlet === hamlet);
