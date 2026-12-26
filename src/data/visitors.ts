/**
 * Jumlah wisatawan per tahun, dari Nur Chasanah dan Herbasuki Nurcahyanto,
 * "Analisis Pengelolaan Desa Wisata Tingkir Lor Kota Salatiga" (Undip, 2019).
 * Untuk menambah tahun baru, cukup tambahkan satu baris di akhir daftar.
 */
export interface VisitorYear {
  year: number;
  domestic: number;
  foreign: number;
}

export const villageVisitors: VisitorYear[] = [
  { year: 2016, domestic: 2570, foreign: 6 },
  { year: 2017, domestic: 2885, foreign: 103 },
];

/** Seluruh objek wisata di Kota Salatiga (Dinas Pariwisata Kota Salatiga, 2018). */
export const cityVisitors: VisitorYear[] = [
  { year: 2013, domestic: 335841, foreign: 400 },
  { year: 2014, domestic: 366947, foreign: 409 },
  { year: 2015, domestic: 403865, foreign: 463 },
  { year: 2016, domestic: 465138, foreign: 502 },
  { year: 2017, domestic: 467279, foreign: 536 },
];

export const countVisitors = ({ domestic, foreign }: VisitorYear) => domestic + foreign;
