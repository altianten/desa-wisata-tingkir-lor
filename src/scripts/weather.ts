import { toMinutes, toWeather, type CurrentWeather } from '@/lib/scene';

const CACHE_KEY = 'tingkir-lor-weather';
const CACHE_DURATION = 15 * 60 * 1000;
const REQUEST_TIMEOUT = 6000;

/** Koordinat tetap di Tingkir Lor. Lokasi pengunjung tidak diminta. */
const FORECAST_URL = `https://api.open-meteo.com/v1/forecast?${new URLSearchParams({
  latitude: '-7.355',
  longitude: '110.525',
  current: 'weather_code',
  daily: 'sunrise,sunset',
  timezone: 'Asia/Jakarta',
  forecast_days: '1',
})}`;

function readCache(): CurrentWeather | null {
  try {
    const { savedAt, value } = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? '{}');
    return Date.now() - savedAt < CACHE_DURATION ? value : null;
  } catch {
    return null;
  }
}

/** Mengembalikan null bila layanan cuaca tidak bisa dihubungi. */
export async function loadWeather(): Promise<CurrentWeather | null> {
  const cached = readCache();
  if (cached) return cached;

  try {
    const response = await fetch(FORECAST_URL, { signal: AbortSignal.timeout(REQUEST_TIMEOUT) });
    if (!response.ok) return null;

    const { current, daily } = await response.json();
    const timeOf = (dateTime: string) => toMinutes(dateTime.split('T')[1]);
    const value: CurrentWeather = {
      weather: toWeather(current.weather_code),
      sunrise: timeOf(daily.sunrise[0]),
      sunset: timeOf(daily.sunset[0]),
    };
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), value }));
    return value;
  } catch {
    return null;
  }
}
