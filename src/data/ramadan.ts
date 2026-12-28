interface RamadanPeriod {
  hijriYear: number;
  /** Hari pertama dan terakhir puasa, tanggal WIB. */
  start: string;
  end: string;
}

/**
 * Jadwal tema Ramadan. Tema Lebaran menyusul sehari setelah puasa terakhir. Semua tanggal ini masih perkiraan kalender: 1448 H mengikuti kalender
 * Kemenag, tahun berikutnya kalender Umm al-Qura. Ubah bila hasil sidang isbat berbeda.
 */
const periods: RamadanPeriod[] = [
  { hijriYear: 1448, start: '2027-02-08', end: '2027-03-09' },
  { hijriYear: 1449, start: '2028-01-28', end: '2028-02-25' },
  { hijriYear: 1450, start: '2029-01-16', end: '2029-02-13' },
  { hijriYear: 1451, start: '2030-01-05', end: '2030-02-03' },
  { hijriYear: 1452, start: '2030-12-26', end: '2031-01-23' },
];

/** Tema Lebaran berlangsung sampai Lebaran Ketupat, 8 Syawal. */
const LEBARAN_DAYS = 8;

const addDays = (date: string, days: number) =>
  new Date(Date.parse(date) + days * 86_400_000).toISOString().slice(0, 10);

export const ramadanPeriods = periods.map((period) => ({
  ...period,
  lebaranEnd: addDays(period.end, LEBARAN_DAYS),
}));
