/**
 * Menyusun petak sawah di beranda sebagai kain perca dalam perspektif.
 *
 * Tiap baris petak dibatasi dua garis kontur yang sedikit bergelombang, lalu
 * dipotong menjadi petak-petak yang garis sampingnya mengarah ke satu titik hilang.
 * Hasilnya selalu sama karena acaknya memakai benih tetap.
 */
export const SCENE_WIDTH = 1600;
export const SCENE_HEIGHT = 900;

const HORIZON = 566;
const VANISHING_POINT = { x: 930, y: 470 };
const ROW_COUNT = 8;
/** Mulai baris ini petaknya cukup besar untuk diberi jahitan dan bibit padi. */
const FIRST_DETAILED_ROW = 3;
const POINTS_PER_EDGE = 6;
const RANDOM_SEED = 23;

/** Baris yang disisakan untuk jalan tempat pesepeda lewat. */
export const ROAD = { top: 752, height: 26 };

export type FieldKind =
  | 'young'
  | 'green'
  | 'deep'
  | 'ripe'
  | 'water'
  | 'cloth-nila'
  | 'cloth-langit';

export interface FieldPatch {
  kind: FieldKind;
  outline: string;
  /** Petak yang jauh terlalu kecil untuk dijahit. */
  stitch: string | null;
  hasSeedlings: boolean;
}

interface Point {
  x: number;
  y: number;
}

/** Semakin sering muncul di daftar, semakin banyak petaknya. */
const FIELD_MIX: FieldKind[] = [
  'young', 'green', 'deep', 'young', 'green', 'ripe', 'young', 'deep', 'green',
  'cloth-langit', 'young', 'green', 'water', 'ripe', 'deep', 'young', 'cloth-nila',
];

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

/** Kedalaman 0 berada di cakrawala, kedalaman 1 di tepi bawah gambar. */
const rowBaseline = (row: number) =>
  HORIZON + (SCENE_HEIGHT + 30 - HORIZON) * (row / ROW_COUNT) ** 1.75;

const contourY = (row: number, x: number) => {
  const amplitude = row === 0 ? 0 : 1.5 + row * 1.5;
  return rowBaseline(row) + Math.sin(x / (170 + row * 34) + row * 1.9) * amplitude;
};

/** Posisi x pada garis yang mengarah ke titik hilang, saat berada di ketinggian y. */
const projectX = (bottomX: number, y: number) => {
  const depth = (y - VANISHING_POINT.y) / (SCENE_HEIGHT - VANISHING_POINT.y);
  return VANISHING_POINT.x + (bottomX - VANISHING_POINT.x) * depth;
};

const toPath = (points: Point[]) =>
  `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;

function patchPoints(row: number, left: number, right: number, inset: number): Point[] {
  const edge = (edgeRow: number, offset: number) =>
    Array.from({ length: POINTS_PER_EDGE }, (_, index) => {
      const progress = index / (POINTS_PER_EDGE - 1);
      const bottomX = left + inset * 2 + (right - left - inset * 4) * progress;
      const x = projectX(bottomX, rowBaseline(edgeRow) + offset);
      return { x, y: contourY(edgeRow, x) + offset };
    });

  return [...edge(row, inset), ...edge(row + 1, -inset).reverse()];
}

export function createFieldPatches(): FieldPatch[] {
  const random = createRandom(RANDOM_SEED);
  const patches: FieldPatch[] = [];

  for (let row = 0; row < ROW_COUNT; row += 1) {
    const spread = SCENE_WIDTH / ((rowBaseline(row) - VANISHING_POINT.y) / 430);
    let left = VANISHING_POINT.x - spread - random() * 200;

    while (left < VANISHING_POINT.x + spread) {
      const right = left + 230 + random() * 260;
      const kind = FIELD_MIX[Math.floor(random() * FIELD_MIX.length)];
      const isDetailed = row >= FIRST_DETAILED_ROW;

      patches.push({
        kind,
        outline: toPath(patchPoints(row, left, right, 0)),
        stitch: isDetailed ? toPath(patchPoints(row, left, right, 1.5 + row)) : null,
        hasSeedlings: isDetailed && (kind === 'young' || kind === 'water'),
      });
      left = right;
    }
  }

  return patches;
}

export interface Star extends Point {
  radius: number;
}

export function createStars(count: number): Star[] {
  const random = createRandom(RANDOM_SEED);
  return Array.from({ length: count }, () => ({
    x: Math.round(random() * SCENE_WIDTH),
    y: Math.round(random() ** 1.4 * (HORIZON - 60)),
    radius: Number((0.7 + random() ** 3 * 1.6).toFixed(2)),
  }));
}
