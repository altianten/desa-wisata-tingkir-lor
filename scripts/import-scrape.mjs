/**
 * Mengubah hasil scraping mentah (data/scrape) menjadi data siap pakai (src/data/generated).
 *
 *   npm run import
 *
 * Skrip ini aman dijalankan berulang kali: foto yang sudah ada tidak diunduh lagi.
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { newsCatalog } from '../data/news-catalog.mjs';

const SCRAPE_DIR = 'data/scrape';
const OUTPUT_DIR = 'src/data/generated';
const PHOTO_DIR = 'public/news';
const PHOTO_WIDTH = 1200;
const MAX_PHOTOS_PER_ARTICLE = 4;
const PARALLEL_DOWNLOADS = 8;

/** Nomor tabel pada halaman "Potensi Wilayah" dan kategori usaha yang diwakilinya. */
const BUSINESS_TABLES = {
  7: 'production',
  8: 'craft',
  9: 'other',
  10: 'snack',
  11: 'grocery',
  12: 'eatery',
  13: 'garment',
  14: 'repair',
  15: 'beauty',
  16: 'other',
};

const HAMLET_BY_RW = {
  1: 'sanggrahan',
  2: 'dukuh',
  3: 'ngentak',
  4: 'kriyan',
  5: 'krajan',
  6: 'kradenan',
  7: 'cinderejo',
  8: 'tingkir-indah',
};

const TYPO_FIXES = [
  [/Pruduksi/g, 'Produksi'],
  [/Perajian Kedelai/g, 'Perajin Kedelai'],
  [/Kripik/g, 'Keripik'],
  [/Bad Cover/gi, 'Bed Cover'],
  [/pepeda/g, 'sepeda'],
  [/Krriyan/g, 'Kriyan'],
  [/Kolletion|Colextion/g, 'Collection'],
  [/Sambel/g, 'Sambal'],
  [/\s+,/g, ','],
  [/”/g, "'"],
];

const readJson = async (file) => JSON.parse(await readFile(path.join(SCRAPE_DIR, file), 'utf8'));
const writeJson = (file, value) =>
  writeFile(path.join(OUTPUT_DIR, file), `${JSON.stringify(value, null, 2)}\n`);
const fixTypos = (text) =>
  TYPO_FIXES.reduce((result, [pattern, fixed]) => result.replace(pattern, fixed), text).trim();
const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const fileExists = (file) => access(file).then(() => true, () => false);

function parseCsv(text) {
  const rows = [];
  for (const line of text.replace(/^\uFEFF/, '').trim().split(/\r?\n/)) {
    const cells = [...line.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)];
    rows.push(cells.map(([, quoted, plain]) => (quoted ?? plain ?? '').trim()));
  }
  return rows;
}

async function importBusinesses() {
  const businesses = [];

  for (const [tableNumber, category] of Object.entries(BUSINESS_TABLES)) {
    const csv = await readFile(`${SCRAPE_DIR}/tabel/potensi-wilayah-${tableNumber}.csv`, 'utf8');
    for (const [, name, address, owner, product] of parseCsv(csv).slice(1)) {
      const rw = Number(address.match(/RW\.?\s*0?(\d)/i)?.[1]);
      const rt = Number(address.match(/RT\.?\s*0?(\d)/i)?.[1]);
      businesses.push({
        name: fixTypos(name),
        owner: owner.replace('Ni”am', "Ni'am"),
        product: fixTypos(product),
        category,
        hamlet: HAMLET_BY_RW[rw],
        rt,
        rw,
      });
    }
  }

  await writeJson('businesses.json', businesses);
  return businesses.length;
}

function cleanBody(rawText) {
  return rawText
    .replace(/Gallery by Supsystic.*$/gm, '')
    .replace(/^You need to add a widget.*$/gm, '')
    .replace(/[ \t\u00a0]+/g, ' ')
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

/** Buang penanda tempat dan tanggal ("Tingkir Lor, Rabu 12 Oktober 2022") dari awal ringkasan. */
function createExcerpt(paragraphs) {
  const text = paragraphs
    .join(' ')
    .replace(/^tingkir( lor)?\s*[,–-]\s*/i, '')
    .replace(/^(senin|selasa|rabu|kamis|jum.?at|sabtu|minggu)?,?\s*(tanggal\s*)?\d{1,2}\s\p{L}+\s\d{4}[\s.,–-]*/iu, '');
  const sentence = text.charAt(0).toUpperCase() + text.slice(1);
  if (sentence.length <= 170) return sentence;

  const words = sentence.slice(0, 168).replace(/\s\S*$/, '');
  // Jangan berhenti di tanda baca atau kata sambung ("dan…", "2026 –…").
  return `${words.replace(/(?:[\s.,;:“”"–-]+|\s(?:dan|atau|yang|di|ke|dari|untuk|dengan|pada))+$/iu, '')}…`;
}

/** Situs lama kadang menautkan foto yang sama dalam beberapa ukuran; simpan satu saja. */
function selectPhotoUrls(urls) {
  const seen = new Set();
  return urls
    .filter((url) => /\.(jpe?g|png)(\?|$)/i.test(url))
    .map((url) => url.replace(/^https:\/\/i\d\.wp\.com\//, 'https://').split('?')[0])
    .filter((url) => {
      const key = url.replace(/-\d+x\d+(?=\.\w+$)/, '');
      return seen.has(key) ? false : seen.add(key);
    })
    .slice(0, MAX_PHOTOS_PER_ARTICLE);
}

async function savePhoto(url, file) {
  const target = path.join(PHOTO_DIR, file);
  if (!(await fileExists(target))) {
    const response = await fetch(url, { signal: AbortSignal.timeout(45_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    await sharp(Buffer.from(await response.arrayBuffer()))
      .rotate()
      .resize({ width: PHOTO_WIDTH, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(target);
  }
  const { width, height } = await sharp(target).metadata();
  return { src: `/news/${file}`, width, height };
}

async function runInParallel(tasks, limit) {
  const queue = [...tasks];
  const worker = async () => {
    while (queue.length) await queue.shift()();
  };
  await Promise.all(Array.from({ length: limit }, worker));
}

async function importNews() {
  const posts = new Map((await readJson('berita.json')).map((post) => [Number(post.id), post]));
  const failures = [];
  const photoTasks = [];

  const articles = newsCatalog.map(([id, topic, titleId, titleEn, summaryEn = null]) => {
    const post = posts.get(id);
    if (!post) throw new Error(`Berita ${id} tidak ada di hasil scraping`);

    const body = cleanBody(post.isi);
    const photos = [];
    selectPhotoUrls(post.gambar).forEach((url, index) => {
      photoTasks.push(async () => {
        try {
          photos[index] = await savePhoto(url, `${id}-${index + 1}.webp`);
        } catch (error) {
          failures.push(`${url} (${error.message})`);
        }
      });
    });

    return {
      slug: slugify(titleId),
      date: post.tanggal.slice(0, 10),
      topic,
      title: { id: titleId, en: titleEn },
      excerpt: createExcerpt(body),
      summaryEn,
      body,
      photos,
      sourceUrl: post.url,
    };
  });

  await runInParallel(photoTasks, PARALLEL_DOWNLOADS);
  for (const article of articles) article.photos = article.photos.filter(Boolean);
  await writeJson('news.json', articles);
  return { count: articles.length, failures };
}

await mkdir(OUTPUT_DIR, { recursive: true });
await mkdir(PHOTO_DIR, { recursive: true });

const businessCount = await importBusinesses();
const news = await importNews();

console.log(`${businessCount} usaha dan ${news.count} berita diimpor.`);
if (news.failures.length) {
  console.warn(`${news.failures.length} foto gagal diunduh:\n${news.failures.join('\n')}`);
}
