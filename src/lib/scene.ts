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

const LATITUDE = -7.355;
const LONGITUDE = 110.525;
const RADIAN = Math.PI / 180;

/** Waktu terbit dan terbenam di Tingkir Lor dari rumus NOAA; selisihnya sekitar satu menit. */
export function getSunTimes(date: Date): SunTimes {
  const dayOfYear = (date.getTime() - Date.UTC(date.getUTCFullYear(), 0, 1)) / 86_400_000;
  const angle = (2 * Math.PI * dayOfYear) / 365;
  const equationOfTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(angle) -
      0.032077 * Math.sin(angle) -
      0.014615 * Math.cos(2 * angle) -
      0.040849 * Math.sin(2 * angle));
  const declination =
    0.006918 -
    0.399912 * Math.cos(angle) +
    0.070257 * Math.sin(angle) -
    0.006758 * Math.cos(2 * angle) +
    0.000907 * Math.sin(2 * angle);
  const latitude = LATITUDE * RADIAN;
  const halfDay =
    Math.acos(
      Math.cos(90.833 * RADIAN) / (Math.cos(latitude) * Math.cos(declination)) -
        Math.tan(latitude) * Math.tan(declination),
    ) / RADIAN;
  const noon = 720 - 4 * LONGITUDE - equationOfTime + WIB_OFFSET_MINUTES;

  return { sunrise: Math.round(noon - 4 * halfDay), sunset: Math.round(noon + 4 * halfDay) };
}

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
