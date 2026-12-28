/** Mengisi ucapan Ramadan dan Lebaran serta hitung mundur magrib di beranda. */
import { formatTime, type SunTimes } from '@/lib/scene';

/** Jeda pengaman yang lazim dipakai jadwal salat setelah matahari terbenam. */
const MAGHRIB_MARGIN = 3;
/** Subuh di Jawa kira-kira 75 menit sebelum matahari terbit. */
const DAWN_PRAYER_MARGIN = 75;
const SUHOOR_START = 60;

const notice = document.querySelector<HTMLElement>('[data-ramadan]');

export function renderRamadan(now: number, { sunrise, sunset }: SunTimes) {
  const { season, hijriYear } = document.documentElement.dataset;
  if (!notice || !season) return;

  const labels: Record<string, string> = JSON.parse(notice.dataset.labels!);
  const greetingText = notice.querySelector('[data-ramadan-greeting]')!;
  const timeText = notice.querySelector('[data-ramadan-time]')!;

  if (season === 'lebaran') {
    greetingText.textContent = labels.lebaran.replace('{year}', hijriYear!);
    timeText.textContent = labels.lebaranWish;
    return;
  }

  const maghrib = Math.round(sunset) + MAGHRIB_MARGIN;
  const isFasting = now >= sunrise - DAWN_PRAYER_MARGIN && now < maghrib;
  const isSuhoor = now >= SUHOOR_START && now < sunrise - DAWN_PRAYER_MARGIN;
  const greeting = isFasting ? labels.fasting : isSuhoor ? labels.suhoor : labels.iftar;
  const remaining = maghrib - now;
  const countdown = [
    remaining >= 60 && labels.hours.replace('#', String(Math.floor(remaining / 60))),
    remaining % 60 > 0 && labels.minutes.replace('#', String(remaining % 60)),
  ]
    .filter(Boolean)
    .join(' ');

  greetingText.textContent = greeting;
  timeText.textContent = isFasting
    ? labels.countdown.replace('{time}', formatTime(maghrib)).replace('{remaining}', countdown)
    : '';
}
