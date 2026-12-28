# Desa Wisata Tingkir Lor

Situs dwibahasa (Indonesia dan Inggris) untuk Desa Wisata Tingkir Lor, Salatiga. Isinya berasal dari hasil scraping [situs resmi kelurahan](https://tingkirlor.salatiga.go.id/), dibangun dengan [Astro](https://astro.build) sebagai halaman statis.

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru.

| Perintah          | Kegunaan                                             |
| ----------------- | ---------------------------------------------------- |
| `npm install`     | Memasang dependensi                                  |
| `npm run dev`     | Server pengembangan di `localhost:4321`              |
| `npm run check`   | Memeriksa tipe TypeScript dan Astro                  |
| `npm run build`   | Membuat situs siap unggah di `dist/`                 |
| `npm run preview` | Melihat hasil build                                  |
| `npm run import`  | Membuat ulang data UMKM dan kabar dari `data/scrape` |

## Menerbitkan

Setiap perubahan di cabang `main` diterbitkan ke GitHub Pages oleh `.github/workflows/deploy.yml`. Untuk hosting lain, isi `SITE_URL` dengan alamat lengkapnya sebelum `npm run build`. Alamatnya boleh berisi subfolder, misalnya `https://nama.github.io/web-desa/`.

Tautan dan gambar dari `public/` harus melewati `localePath` atau `withBase` (`src/lib/url.ts`) supaya tetap benar di subfolder.

`data/scrape` dan `design-backup` tidak ikut ke GitHub; `npm run import` hanya bisa dijalankan di komputer yang menyimpan `data/scrape`.

## Susunan folder

```
data/
  scrape/             hasil scraping, tidak diubah
  news-catalog.mjs    judul dwibahasa dan topik tiap berita
scripts/              skrip impor data
public/news/          foto berita (dibuat oleh npm run import)
src/
  assets/photos/      foto pilihan untuk halaman utama dan wisata
  components/
    home/             bagian-bagian beranda
    layout/           header, footer, tombol tema
    scene/            ilustrasi pemandangan beranda dan warnanya
    ui/               komponen yang dipakai di banyak halaman
    village/          peta dan jumlah wisatawan di Profil desa
  data/               isi situs: UMKM, layanan, dusun, wisata, profil
    generated/        dibuat oleh npm run import, jangan disunting manual
  i18n/               semua teks antarmuka: id.ts dan en.ts
  pages/[...locale]/  halaman; / untuk Indonesia, /en/ untuk Inggris
  scripts/            interaksi di peramban
  styles/             tokens.css (warna, huruf, jarak) dan base.css
```

## Mengubah isi

- **Teks antarmuka**: `src/i18n/id.ts` dan `en.ts`. Kalau satu bahasa terlewat, `npm run check` akan memberi tahu.
- **Kontak, layanan, paket wisata**: berkas dengan nama yang sama di `src/data/`.
- **Warna**: `src/styles/tokens.css`. Mode terang dan gelap memakai nama variabel yang sama, jadi ubah keduanya.
- **Berita baru**: tambahkan datanya ke `data/scrape`, daftarkan judul dan topiknya di `data/news-catalog.mjs`, lalu jalankan `npm run import`.

## Suasana beranda

Pemandangan di beranda mengikuti jam (WIB), cuaca, dan fase bulan di Tingkir Lor. Pengunjung bisa mematikannya; setelah itu pemandangannya tetap, siang di mode terang dan malam di mode gelap.

- Aturan waktu dan cuaca: `src/lib/scene.ts`. Warnanya: `src/components/scene/palette.css`.
- Cuaca diambil dari [Open-Meteo](https://open-meteo.com/) oleh peramban pengunjung (`src/scripts/weather.ts`) dan disimpan 15 menit. Kalau gagal, pemandangan hanya mengikuti jam. Layanan gratisnya khusus pemakaian nonkomersial.
- Fase bulan dihitung dari tanggal di `src/lib/moon.ts`, tanpa layanan luar. Tambahkan `&tanggal=2026-12-31` untuk melihat bulan di tanggal lain.
- Untuk mencoba suasana lain, buka misalnya `/?jam=22:00&cuaca=rain`. Pilihan cuaca: `clear`, `partly`, `cloudy`, `fog`, `rain`, `storm`.

## Tema Ramadan dan Lebaran

Selama bulan puasa, tema Ramadan menyala sendiri di semua halaman: bidang nila menjadi hijau tua dan kelim kaki halaman bergambar bulan sabit dan ketupat. Di beranda muncul masjid, lentera, ketupat, ucapan, dan hitung mundur magrib. Setelah puasa selesai, ucapannya berganti menjadi Idulfitri sampai 8 Syawal.

- Tanggal mulai dan berakhirnya ada di `src/data/ramadan.ts` dan masih perkiraan. Sesuaikan setelah sidang isbat.
- Waktu magrib dihitung dari matahari terbenam di Tingkir Lor ditambah tiga menit, jadi sifatnya perkiraan, bukan jadwal salat resmi.
- Untuk melihatnya di luar Ramadan, buka `/?tanggal=2027-02-15&jam=17:45`, atau `/?tanggal=2027-03-10` untuk Lebaran.

## Rancangan

Tiga warna: biru nila (`--ink`, bidang `.section--band`) untuk teks dan bidang gelap, hijau padi (`--accent-text`, `--bar`) untuk tautan, garis rute, dan data, serta kuning kunyit (`--accent`, `--highlight`) sebagai aksen tombol dan angka penting. Kuning tidak dipakai untuk teks di latar terang. Latarnya gading. Oranye dan merah tidak dipakai. Semua token ada di `src/styles/tokens.css`; di dalam `.section--band` tokennya diganti, jadi komponen apa pun langsung menyesuaikan.

Judul memakai Anek Latin yang sedikit dirapatkan, teks memakai Plus Jakarta Sans. Keduanya ikut terpasang di situs.

Kain perca muncul di tiga tempat saja: sawah di beranda, gambar kecil di kepala halaman, dan peta dusun. Jangan menambah jahitan atau garis putus-putus di tombol, kotak, dan pemisah.

Animasi gulir (garis rute, batang grafik, foto) ditulis dengan CSS murni. Tulis `animation-name` dan kawan-kawannya terpisah dari `animation-timeline`, karena pemampat CSS merusak bentuk singkatnya.

Rancangan lain yang pernah dicoba tersimpan di `design-backup/`.

## Peta dan jumlah wisatawan

- Peta di Profil desa adalah sematan Google Maps (`src/components/village/LocationMap.astro`). Peta baru dimuat saat digulir ke dekatnya, dan saat itu peramban pengunjung terhubung ke Google.
- Jumlah wisatawan ada di `src/data/visitors.ts`. Tambahkan satu baris per tahun; grafik, total, dan persentasenya menyesuaikan sendiri.

## Foto dari luar

Enam foto berasal dari Wikimedia Commons dengan lisensi CC BY-SA 4.0 atau CC BY 2.0. Nama fotografer dan tautannya ada di `src/data/photo-credits.ts` dan wajib tetap tampil di situs.

## Catatan data

- Data penduduk, lahan, dan UMKM berasal dari tahun 2018, sesuai yang tersedia di situs resmi.
- Jumlah wisatawan berasal dari jurnal Universitas Diponegoro (2019). Data yang tersedia hanya sampai 2017.
- 142 kiriman ditampilkan. 17 kiriman tidak didaftarkan di katalog: agenda bulanan, kiriman tanpa teks, pengumuman yang sudah lewat, dan satu kiriman tentang warga perorangan.
- Isi berita tetap dalam bahasa Indonesia di versi Inggris. Judulnya diterjemahkan, dan sebagian berita punya ringkasan.
- Harga paket dan jam kunjungan berasal dari liputan media, bukan dari pengelola. Sumbernya tertulis di halaman terkait.
