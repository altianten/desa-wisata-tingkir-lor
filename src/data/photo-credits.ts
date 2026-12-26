interface PhotoLicense {
  name: string;
  href: string;
}

export interface PhotoCredit {
  author: string;
  /** Halaman foto aslinya. */
  href: string;
  license: PhotoLicense;
}

const ccBySa4: PhotoLicense = {
  name: 'CC BY-SA 4.0',
  href: 'https://creativecommons.org/licenses/by-sa/4.0/',
};
const ccBy2: PhotoLicense = {
  name: 'CC BY 2.0',
  href: 'https://creativecommons.org/licenses/by/2.0/',
};

const commonsFile = (fileName: string) => `https://commons.wikimedia.org/wiki/File:${fileName}`;

/** Foto dari Wikimedia Commons. Nama fotografer dan lisensinya wajib dicantumkan. */
export const photoCredits = {
  merbabuRiceMist: {
    author: 'Fandy Aprianto Rohman',
    href: commonsFile('Pemandangan_Merbabu_dari_Kota_Salatiga_(4).jpg'),
    license: ccBySa4,
  },
  drumblekPlayers: {
    author: 'Fandy Aprianto Rohman',
    href: commonsFile('Drumblek_(5).jpg'),
    license: ccBySa4,
  },
  tailor: {
    author: 'Randy Novian R',
    href: commonsFile('Penjahit_Pakaian.jpg'),
    license: ccBySa4,
  },
  gamelanPlayer: {
    author: 'Candra Firmansyah',
    href: commonsFile('Memainkan_gamelan.jpg'),
    license: ccBySa4,
  },
  chocolateNuts: {
    author: 'Steven Depolo',
    href: commonsFile('Chocolate_Mendiants_12-20-09_--_20091220_0312jpg_(4201735363).jpg'),
    license: ccBy2,
  },
  riceFieldHut: {
    author: 'Vbox77',
    href: commonsFile('Senandung_Alam_Kesamben.jpg'),
    license: ccBySa4,
  },
} satisfies Record<string, PhotoCredit>;
