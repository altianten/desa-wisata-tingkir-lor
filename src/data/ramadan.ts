interface RamadanPeriod {
  hijriYear: number;
  /** Hari pertama dan terakhir puasa, tanggal WIB. */
  start: string;
  end: string;
}

/**
 * Jadwal tema Ramadan. Semua tanggal ini masih perkiraan kalender: 1448 H mengikuti kalender
 * Kemenag, tahun berikutnya kalender Umm al-Qura. Ubah bila hasil sidang isbat berbeda.
 */
export const ramadanPeriods: RamadanPeriod[] = [
  { hijriYear: 1448, start: '2027-02-08', end: '2027-03-09' },
  { hijriYear: 1449, start: '2028-01-28', end: '2028-02-25' },
  { hijriYear: 1450, start: '2029-01-16', end: '2029-02-13' },
  { hijriYear: 1451, start: '2030-01-05', end: '2030-02-03' },
  { hijriYear: 1452, start: '2030-12-26', end: '2031-01-23' },
];
