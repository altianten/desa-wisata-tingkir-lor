/**
 * Menjalankan suasana beranda. Saat menyala, pemandangan mengikuti jam, cuaca, dan fase bulan.
 * Saat dimatikan, pemandangannya tetap: siang di mode terang, malam di mode gelap.
 *
 * Untuk pratinjau, tambahkan misalnya ?jam=22:00&cuaca=rain&tanggal=2026-12-31
 * di alamat beranda. Tanggal di bulan puasa ikut menyalakan tema Ramadan.
 */
import { CRESCENT_ANGLE, getMoonAngle, getMoonPath } from '@/lib/moon';
import {
  formatTime,
  getOrbProgress,
  getPeriod,
  getSunTimes,
  minutesInWib,
  toMinutes,
  type CurrentWeather,
  type Weather,
} from '@/lib/scene';
import { renderRamadan } from '@/scripts/ramadan';
import { loadWeather } from '@/scripts/weather';

const STORAGE_KEY = 'tingkirlor:scene';
const CLOCK_INTERVAL = 30 * 1000;
const FIXED_ORB_PROGRESS = 0.6;

const hero = document.querySelector<HTMLElement>('[data-scene]');

if (hero) {
  const root = document.documentElement;
  const toggle = hero.querySelector<HTMLButtonElement>('[data-scene-toggle]')!;
  const status = hero.querySelector<HTMLElement>('[data-scene-status]')!;
  const timeText = hero.querySelector<HTMLElement>('[data-scene-time]')!;
  const weatherText = hero.querySelector<HTMLElement>('[data-scene-weather]')!;
  const moon = hero.querySelector<SVGPathElement>('[data-moon]')!;
  const weatherLabels: Record<string, string> = JSON.parse(weatherText.dataset.labels!);

  const params = new URLSearchParams(location.search);
  const previewTime = /^\d{1,2}:\d{2}$/.test(params.get('jam') ?? '') ? params.get('jam') : null;
  const previewWeather = params.get('cuaca');
  const previewDate = new Date(`${params.get('tanggal')}T20:00+07:00`);
  const hasPreviewDate = !Number.isNaN(previewDate.getTime());

  let isLive = localStorage.getItem(STORAGE_KEY) !== 'off';
  let currentWeather: CurrentWeather | null = null;

  const show = (period: string, weather: Weather, orbProgress: number) => {
    hero.dataset.period = period;
    hero.dataset.weather = weather;
    hero.style.setProperty('--orb-progress', orbProgress.toFixed(3));
  };

  const render = () => {
    const today = hasPreviewDate ? previewDate : new Date();
    const now = previewTime ? toMinutes(previewTime) : minutesInWib(new Date());
    // Data cuaca hanya berisi jam matahari hari ini, jadi tanggal pratinjau dihitung sendiri.
    const sunTimes = (!hasPreviewDate && currentWeather) || getSunTimes(today);

    toggle.setAttribute('aria-checked', String(isLive));
    status.hidden = !isLive;
    renderRamadan(now, sunTimes);

    if (!isLive) {
      show(root.dataset.theme === 'dark' ? 'night' : 'day', 'partly', FIXED_ORB_PROGRESS);
      moon.setAttribute('d', getMoonPath(CRESCENT_ANGLE));
      return;
    }

    const weather =
      previewWeather && previewWeather in weatherLabels
        ? (previewWeather as Weather)
        : currentWeather?.weather;
    const period = getPeriod(now, sunTimes);

    show(period, weather ?? 'partly', getOrbProgress(now, sunTimes, period));
    moon.setAttribute('d', getMoonPath(getMoonAngle(today)));
    timeText.textContent = `${formatTime(now)} WIB`;
    weatherText.textContent = weather ? `, ${weatherLabels[weather]}` : '';
  };

  const refresh = async () => {
    if (!isLive || document.hidden) return;
    currentWeather = (await loadWeather()) ?? currentWeather;
    render();
  };

  toggle.addEventListener('click', () => {
    isLive = !isLive;
    localStorage.setItem(STORAGE_KEY, isLive ? 'on' : 'off');
    render();
    refresh();
  });

  new MutationObserver(render).observe(root, { attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, CLOCK_INTERVAL);
  render();
  refresh();
}
