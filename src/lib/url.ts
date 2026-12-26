/** Folder tempat situs dipasang: "/" di domain sendiri, atau misalnya "/web-desa/" di GitHub Pages. */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** `path` selalu diawali garis miring. */
export const withBase = (path: string) => `${BASE}${path}`;

/** Kebalikan dari `withBase`. */
export const stripBase = (pathname: string) =>
  pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname;
