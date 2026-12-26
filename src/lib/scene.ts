/** Aturan suasana beranda: jam dan cuaca di Tingkir Lor diubah menjadi pilihan pemandangan. */

export type Period = 'dawn' | 'day' | 'dusk' | 'night';
export type Weather = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'storm';

/** Semua waktu di berkas ini dihitung dalam menit sejak pukul 00.00 WIB. */
export interface SunTimes {
  sunrise: number;
  sunset: number;
}

export interface CurrentWeather extends SunTimes {
  weather: Weather;
}

const MINUTES_PER_DAY = 24 * 60;
const WIB_OFFSET_MINUTES = 7 * 60;

/** Dipakai bila data cuaca tidak tersedia. Sepanjang tahun selisihnya hanya belasan menit. */
export const TYPICAL_SUN_TIMES: SunTimes = { sunrise: 5 * 60 + 35, sunset: 17 * 60 + 45 };

export const minutesInWib = (date: Date) =>
  (date.getUTCHours() * 60 + date.getUTCMinutes() + WIB_OFFSET_MINUTES) % MINUTES_PER_DAY;

export const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export const formatTime = (minutes: number) =>
  [Math.floor(minutes / 60), minutes % 60].map((part) => String(part).padStart(2, '0')).join('.');

export function getPeriod(now: number, { sunrise, sunset }: SunTimes): Period {
  if (now >= sunrise - 30 && now < sunrise + 45) return 'dawn';
  if (now >= sunrise + 45 && now < sunset - 45) return 'day';
  if (now >= sunset - 45 && now < sunset + 30) return 'dusk';
  return 'night';
}

/** Posisi matahari atau bulan di lintasannya: 0 saat terbit, 1 saat terbenam. */
export function getOrbProgress(now: number, { sunrise, sunset }: SunTimes, period: Period) {
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  if (period !== 'night') return clamp((now - sunrise) / (sunset - sunrise));

  const nightLength = MINUTES_PER_DAY - (sunset - sunrise);
  return clamp(((now - sunset + MINUTES_PER_DAY) % MINUTES_PER_DAY) / nightLength);
}

/** Kode cuaca WMO, daftar lengkapnya ada di https://open-meteo.com/en/docs */
export function toWeather(code: number): Weather {
  if (code <= 1) return 'clear';
  if (code === 2) return 'partly';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 95) return 'storm';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  return 'cloudy';
}
