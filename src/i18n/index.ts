import { en } from '@/i18n/en';
import { id } from '@/i18n/id';
import { stripBase, withBase } from '@/lib/url';

export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'id';

const copyByLocale = { id, en };
const languageTags: Record<Locale, string> = { id: 'id-ID', en: 'en-GB' };

export const getCopy = (locale: Locale) => copyByLocale[locale];

export const toLocale = (param: string | undefined): Locale =>
  param === 'en' ? 'en' : defaultLocale;

/** Dipakai getStaticPaths: bahasa Indonesia di "/", bahasa Inggris di "/en/". */
export const localeStaticPaths = () =>
  locales.map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
  }));

/** Membuat tautan internal sesuai bahasa. `path` selalu ditulis tanpa awalan bahasa. */
export const localePath = (locale: Locale, path: string) =>
  withBase(locale === defaultLocale ? path : `/${locale}${path}`);

/** Kebalikan dari `localePath`. */
export const stripLocale = (pathname: string) => stripBase(pathname).replace(/^\/en(?=\/)/, '');

export const formatNumber = (locale: Locale, value: number, fractionDigits = 0) =>
  value.toLocaleString(languageTags[locale], {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });

export const formatDate = (locale: Locale, isoDate: string) =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(languageTags[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
