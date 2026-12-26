import type { ImageMetadata } from 'astro';
import { photoCredits, type PhotoCredit } from '@/data/photo-credits';
import type { Localized } from '@/data/types';
import drumblekBandung from '@/assets/photos/drumblek-bandung.jpg';
import drumblekPlayers from '@/assets/photos/drumblek-players.jpg';
import garmentShelves from '@/assets/photos/garment-shelves.jpg';
import heritageSteps from '@/assets/photos/heritage-steps.jpg';
import historyMeeting from '@/assets/photos/history-meeting.jpg';
import riceFieldHut from '@/assets/photos/rice-field-hut.jpg';
import riceFieldMountain from '@/assets/photos/rice-field-mountain.jpg';
import tempehWorkshop from '@/assets/photos/tempeh-workshop.jpg';

interface AttractionPhoto {
  image: ImageMetadata;
  alt: Localized;
  caption?: Localized;
  credit?: PhotoCredit;
}

interface Attraction {
  id: 'nature' | 'culture' | 'heritage' | 'making';
  title: Localized;
  paragraphs: Localized<string[]>;
  places: Localized<string[]>;
  photos: [AttractionPhoto, AttractionPhoto];
}

export const attractions: Attraction[] = [
  {
    id: 'nature',
    title: { id: 'Sawah, sungai, dan dua gunung', en: 'Rice fields, a river and two mountains' },
    paragraphs: {
      id: [
        'Dari total 177 hektare wilayah desa, 76 hektarenya sawah. Datanglah saat matahari terbit: Merbabu dan Telomoyo muncul pelan-pelan dari balik kabut, dan air di petak sawah memantulkan langitnya.',
        'Kalau lapar, ada warung di tepi sawah yang menyajikan soto, teh, dan kopi panas.',
      ],
      en: [
        'Of the village’s 177 hectares, 76 are rice fields. Come at sunrise, when Merbabu and Telomoyo slowly appear through the mist and the flooded paddies mirror the sky.',
        'When hunger strikes, small stalls beside the fields serve soto, tea and hot coffee.',
      ],
    },
    places: {
      id: ['Terasering Kradenan', 'Sawah Walen', 'Sungai Cengek', 'Gazebo tepi sawah'],
      en: ['Kradenan terraces', 'Walen rice fields', 'Cengek river', 'Rice-field gazebo'],
    },
    photos: [
      {
        image: riceFieldMountain,
        alt: {
          id: 'Sawah yang baru ditanami dengan gunung di kejauhan',
          en: 'Newly planted rice with a mountain in the distance',
        },
      },
      {
        image: riceFieldHut,
        alt: {
          id: 'Gubuk beratap genteng di tengah sawah, berlatar kebun kelapa',
          en: 'A tile-roofed hut among rice fields, with palms behind it',
        },
        caption: { id: 'Gubuk sawah, foto ilustrasi.', en: 'Rice-field hut, illustrative photo.' },
        credit: photoCredits.riceFieldHut,
      },
    ],
  },
  {
    id: 'culture',
    title: { id: 'Gamelan dan drumblek', en: 'Gamelan and drumblek' },
    paragraphs: {
      id: [
        'Di rumah joglo, anak-anak muda berlatih karawitan dan dengan senang hati mengajari tamu. Kamu juga bisa bertemu rebana dan tari tradisional saat desa menggelar acara.',
        'Lalu ada drumblek: musik perkusi khas Salatiga dari tong dan barang bekas. Grup Drumblek Anak Cengek dari desa ini tampil di pembukaan peringatan Konferensi Asia Afrika di Bandung tahun 2019, di depan utusan 19 negara.',
      ],
      en: [
        'In a wooden joglo house, young musicians rehearse karawitan and are glad to teach visitors. During village events you may also catch rebana drumming and traditional dance.',
        'Then there’s drumblek, Salatiga’s own percussion style, played on barrels and salvaged junk. The village’s group, Drumblek Anak Cengek, opened the Asia Africa Conference commemoration in Bandung in 2019 before delegates from 19 countries.',
      ],
    },
    places: {
      id: ['Pendopo Karawitan', 'Drumblek Anak Cengek', 'Rebana', 'Tari tradisional'],
      en: ['Karawitan pavilion', 'Drumblek Anak Cengek', 'Rebana drumming', 'Traditional dance'],
    },
    photos: [
      {
        image: drumblekBandung,
        alt: {
          id: 'Barisan Drumblek Anak Cengek berkostum kuning di Bandung',
          en: 'Drumblek Anak Cengek marching in yellow costumes in Bandung',
        },
      },
      {
        image: drumblekPlayers,
        alt: {
          id: 'Pemain drumblek berkostum merah dan biru menabuh tong plastik',
          en: 'Drumblek players in red and blue costumes beating plastic barrels',
        },
        caption: { id: 'Drumblek, foto ilustrasi.', en: 'Drumblek, illustrative photo.' },
        credit: photoCredits.drumblekPlayers,
      },
    ],
  },
  {
    id: 'heritage',
    title: { id: 'Ziarah ke makam Simbah Abdul Wahid', en: 'The grave of Simbah Abdul Wahid' },
    paragraphs: {
      id: [
        'Simbah KH Abdul Wahid menyebarkan Islam di Salatiga dan sekitarnya. Beliau adalah kakek KH Hasyim Asy’ari, pendiri Nahdlatul Ulama, sekaligus leluhur Presiden Abdurrahman Wahid.',
        'Makamnya ada di kompleks Cungkup Krajan. Peziarah datang dari berbagai kota, sering kali malam hari. Jaga ketenangan dan berpakaianlah sopan.',
      ],
      en: [
        'KH Abdul Wahid spread Islam in and around Salatiga. He was the grandfather of KH Hasyim Asy’ari, who founded Nahdlatul Ulama, and an ancestor of President Abdurrahman Wahid.',
        'His grave lies in the Cungkup Krajan cemetery. Pilgrims travel from many cities, often arriving at night. Please keep quiet and dress modestly.',
      ],
    },
    places: {
      id: ['Makam Cungkup Krajan', 'Masjid Al Fudhola'],
      en: ['Cungkup Krajan cemetery', 'Al Fudhola mosque'],
    },
    photos: [
      {
        image: historyMeeting,
        alt: {
          id: 'Warga berkumpul membahas sejarah Kiai Abdul Wahid di Masjid Al Fudhola',
          en: 'Residents gathered at Al Fudhola mosque to discuss Kiai Abdul Wahid’s history',
        },
      },
      {
        image: heritageSteps,
        alt: {
          id: 'Peserta pelatihan desa wisata di tangga batu yang teduh',
          en: 'Tourism trainees on shaded stone steps',
        },
      },
    ],
  },
  {
    id: 'making',
    title: { id: 'Konveksi, tempe, dan camilan', en: 'Garments, tempeh and snacks' },
    paragraphs: {
      id: [
        'Usaha konveksi sudah menggerakkan desa ini sejak 1990-an. Banyak rumah merangkap toko, jadi kamu bisa membeli kaus, sprei, atau seragam langsung dari pembuatnya.',
        'Untuk perut, ada bakpia, krecek, keripik tempe, sambal kacang, dan sambal tumpang yang biasa disajikan untuk peserta tur sepeda. Kunjungan ke pabrik tempe perlu janji dulu supaya fermentasinya tidak terganggu.',
      ],
      en: [
        'Garment making has kept this village busy since the 1990s. Many homes double as shops, so you can buy T-shirts, bed sheets or uniforms from the people who made them.',
        'For the appetite there’s bakpia, beef-skin crackers, tempeh crisps, peanut sauce, and sambal tumpang, usually served to cycling guests. Tempeh workshops need an appointment so the fermentation isn’t disturbed.',
      ],
    },
    places: {
      id: ['Pusat Konveksi Ribel', 'Kembar Konveksi', 'Bakpia Nura', 'Cokelat Tempe Latte', 'Sambal Kacang Enak'],
      en: ['Ribel garments', 'Kembar Konveksi', 'Nura bakpia', 'Latte tempeh chocolate', 'Enak peanut sauce'],
    },
    photos: [
      {
        image: garmentShelves,
        alt: { id: 'Rak konveksi penuh pakaian terlipat', en: 'Garment shelves full of folded clothes' },
      },
      {
        image: tempehWorkshop,
        alt: {
          id: 'Pengunjung melihat pengolahan kedelai di pabrik tempe',
          en: 'Visitors watching soybeans being prepared in a tempeh workshop',
        },
      },
    ],
  },
];

interface TourPackage {
  name: string;
  description: Localized;
}

export const tourPackages: TourPackage[] = [
  {
    name: 'Gowes Ning Tingkir',
    description: {
      id: 'Bersepeda keliling desa, membuat cokelat tempe, permainan kelompok, belanja, dan main karawitan. Sambal tumpang jadi menu makannya.',
      en: 'A village bike loop with chocolate making, group games, shopping and gamelan. Sambal tumpang is on the menu.',
    },
  },
  {
    name: 'Edukasi Cokelat Tempe',
    description: {
      id: 'Belajar mengolah tempe jadi cokelat bersama pembuat Latte.',
      en: 'Turn tempeh into chocolate with the people behind Latte.',
    },
  },
  {
    name: 'Budaya Nabuh Gamelan',
    description: {
      id: 'Kenalan dengan alat musiknya, lalu main bersama di rumah joglo.',
      en: 'Meet the instruments, then play together in a joglo house.',
    },
  },
  {
    name: 'Religi Makam Mbah Abdul Wahid',
    description: {
      id: 'Ziarah sambil mendengar kisah beliau dan sejarah desa.',
      en: 'A visit to the grave, with stories of his life and the village.',
    },
  },
];
