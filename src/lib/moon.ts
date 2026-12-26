/** Fase bulan, dihitung dari tanggal tanpa layanan luar. */

const DAY = 24 * 60 * 60 * 1000;
/** Awal hitungan standar astronomi: 1 Januari 2000, pukul 12.00 UTC. */
const EPOCH = Date.UTC(2000, 0, 1, 12);
const RADIUS = 50;

/** Sabit muda, dipakai saat suasana langsung dimatikan. */
export const CRESCENT_ANGLE = 55;

const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);

/**
 * Sudut bulan dari matahari dilihat dari bumi:
 * 0 bulan baru, 90 separuh awal, 180 purnama, 270 separuh akhir.
 * Memakai suku-suku terbesar dari rumus Meeus; selisihnya di bawah satu derajat.
 */
export function getMoonAngle(date: Date): number {
  const days = (date.getTime() - EPOCH) / DAY;
  const sunAnomaly = 357.529 + 0.9856003 * days;
  const moonAnomaly = 134.963 + 13.064993 * days;
  const elongation = 297.85 + 12.190749 * days;

  const sunShift = 1.915 * sin(sunAnomaly) + 0.02 * sin(2 * sunAnomaly);
  const moonShift =
    6.289 * sin(moonAnomaly) +
    1.274 * sin(2 * elongation - moonAnomaly) +
    0.658 * sin(2 * elongation) +
    0.214 * sin(2 * moonAnomaly) -
    0.186 * sin(sunAnomaly);

  return (((elongation + moonShift - sunShift) % 360) + 360) % 360;
}

/** Bagian bulan yang terang, sebagai path SVG berpusat di 0,0 dengan jari-jari 50. */
export function getMoonPath(angle: number): string {
  const isWaxing = angle < 180;
  const isCrescent = cos(angle) > 0;
  const shadowWidth = (RADIUS * Math.abs(cos(angle))).toFixed(2);
  // Bulan muda terang di kanan, bulan tua di kiri.
  const edge = isWaxing ? 1 : 0;
  const shadowEdge = isCrescent ? 1 - edge : edge;

  return `M0-${RADIUS}A${RADIUS} ${RADIUS} 0 0 ${edge} 0 ${RADIUS}A${shadowWidth} ${RADIUS} 0 0 ${shadowEdge} 0-${RADIUS}z`;
}
