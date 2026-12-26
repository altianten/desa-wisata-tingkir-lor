import type { Localized } from '@/data/types';

interface RequirementGroup {
  title?: Localized;
  items: Localized<string[]>;
}

export interface Service {
  id: string;
  name: Localized;
  groups: RequirementGroup[];
  note?: Localized;
}

interface ServiceCategory {
  id: string;
  name: Localized;
  services: Service[];
}

const single = (idItems: string[], enItems: string[]): RequirementGroup[] => [
  { items: { id: idItems, en: enItems } },
];

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'identity',
    name: { id: 'KTP, KK, dan pindah alamat', en: 'ID cards, family cards and moving' },
    services: [
      {
        id: 'ktp',
        name: { id: 'Kartu Tanda Penduduk (KTP)', en: 'Identity card (KTP)' },
        groups: single(
          [
            'Surat pengantar RT/RW dan kelurahan',
            'Formulir permohonan KTP',
            'Pas foto berwarna 2 × 3, 2 lembar',
            'Fotokopi KK',
            'Fotokopi akta kelahiran dan ijazah untuk rekam biometrik',
            'KTP dan KK asli kalau ada perubahan data, beserta dokumen pendukungnya',
            'Surat kehilangan dari kepolisian dan surat pernyataan kalau KTP hilang',
          ],
          [
            'Cover letters from RT/RW and the village office',
            'KTP application form',
            'Two 2 × 3 colour photos',
            'Copy of your family card (KK)',
            'Copies of birth and school certificates for biometric registration',
            'Original KTP and KK if any details change, plus supporting documents',
            'Police loss report and a signed statement if the card was lost',
          ],
        ),
      },
      {
        id: 'kk',
        name: { id: 'Kartu Keluarga (KK)', en: 'Family card (KK)' },
        groups: single(
          [
            'Surat pengantar RT/RW dan kelurahan',
            'Formulir pendaftaran, formulir KTP, dan formulir biodata',
            'KK lama asli',
            'Fotokopi surat nikah, akta kelahiran, dan ijazah',
            'Surat pindah dari daerah asal, untuk pendatang',
            'Surat kelahiran, untuk menambah anggota anak',
            'Surat kehilangan dari kepolisian kalau KK hilang',
          ],
          [
            'Cover letters from RT/RW and the village office',
            'Registration, KTP and personal-data forms',
            'Original old family card',
            'Copies of marriage, birth and school certificates',
            'Transfer letter from your previous area, for newcomers',
            'Birth letter, when adding a child',
            'Police loss report if the card was lost',
          ],
        ),
      },
      {
        id: 'move-out',
        name: { id: 'Pindah keluar', en: 'Moving out' },
        groups: single(
          [
            'Surat pengantar pindah dan biodata penduduk',
            'KTP elektronik dan KK asli',
            'Fotokopi akta kelahiran atau ijazah',
            'Fotokopi akta perkawinan, perceraian, atau kematian sesuai keadaan',
            'Foto berwarna 4 × 6, 3 lembar',
            'Alamat tujuan lengkap',
            'Formulir pernyataan SKPWNI/SKDWNI',
          ],
          [
            'Transfer cover letter and resident data sheet',
            'Original electronic KTP and KK',
            'Copy of birth or school certificate',
            'Copy of marriage, divorce or death certificate, as applicable',
            'Three 4 × 6 colour photos',
            'Full destination address',
            'Signed SKPWNI/SKDWNI statement form',
          ],
        ),
      },
      {
        id: 'move-in',
        name: { id: 'Pindah datang', en: 'Moving in' },
        groups: single(
          [
            'Pengantar pindah dan biodata dari daerah asal yang sudah diverifikasi kelurahan',
            'KTP elektronik asli',
            'Fotokopi akta kelahiran atau ijazah',
            'Fotokopi akta perkawinan, perceraian, atau kematian sesuai keadaan',
            'KK yang akan ditumpangi, kalau menumpang atau berusia di bawah 18 tahun',
          ],
          [
            'Transfer letter and data sheet from your previous area, verified by the village office',
            'Original electronic KTP',
            'Copy of birth or school certificate',
            'Copy of marriage, divorce or death certificate, as applicable',
            'The host’s family card, if joining a household or under 18',
          ],
        ),
      },
      {
        id: 'sktt',
        name: {
          id: 'Surat Keterangan Tempat Tinggal (SKTT) untuk warga asing',
          en: 'Residence certificate (SKTT) for foreign nationals',
        },
        groups: single(
          [
            'Rekomendasi Kesbangpol',
            'Kartu izin tinggal terbatas (KITAS)',
            'Surat tanda melapor dari kepolisian',
            'Paspor',
            'Foto berwarna 3 × 4',
            'Formulir biodata',
          ],
          [
            'Recommendation from Kesbangpol, the city’s national-unity office',
            'Limited-stay permit (KITAS)',
            'Police registration letter',
            'Passport',
            'A 3 × 4 colour photo',
            'Personal-data form',
          ],
        ),
      },
    ],
  },
  {
    id: 'family',
    name: { id: 'Kelahiran, pernikahan, dan kematian', en: 'Births, marriages and deaths' },
    services: [
      {
        id: 'birth-certificate',
        name: { id: 'Akta kelahiran', en: 'Birth certificate' },
        note: {
          id: 'Layanan 3 in 1: akta, KK baru, dan Kartu Identitas Anak terbit sekaligus. Untuk kelahiran di rumah, gunakan formulir F-2.01.',
          en: 'A 3-in-1 service: the certificate, an updated KK and a child ID card come together. For home births, use form F-2.01.',
        },
        groups: [
          {
            title: { id: 'Bayi usia 0–60 hari', en: 'Babies up to 60 days old' },
            items: {
              id: [
                'Surat pengantar RT/RW dan formulir pelaporan',
                'Surat keterangan lahir asli dari dokter atau bidan, dan 2 fotokopi',
                'Lembar surat lahir di Buku KIA halaman 32/33 yang sudah ditandatangani, dan 2 fotokopi',
                'Fotokopi surat nikah dilegalisasi, 3 lembar',
                'Fotokopi KTP orang tua, masing-masing 4 lembar',
                'KK asli dan 3 fotokopi',
                'Fotokopi KTP 2 saksi, masing-masing 2 lembar',
                'Fotokopi akta kelahiran orang tua, kalau ada',
                'Formulir permohonan KIA',
                'Surat kuasa bermeterai Rp10.000 kalau diwakilkan',
              ],
              en: [
                'RT/RW cover letter and reporting form',
                'Original birth letter from the doctor or midwife, plus 2 copies',
                'Signed birth page (32/33) from the mother-and-child health book, plus 2 copies',
                'Three certified copies of the marriage certificate',
                'Four copies of each parent’s KTP',
                'Original KK plus 3 copies',
                'Two copies of the KTP of each of 2 witnesses',
                'Copies of the parents’ birth certificates, if they have them',
                'Child ID card form',
                'Power of attorney with a Rp10,000 duty stamp if someone reports for you',
              ],
            },
          },
          {
            title: { id: 'Terlambat, lebih dari 2 bulan', en: 'Late registration, over 2 months' },
            items: {
              id: [
                'Berkas pengantar, formulir, surat lahir, dan KTP saksi seperti di atas',
                'Surat pernyataan tanggung jawab mutlak (SPTJM) kalau surat lahir asli tidak ada',
                'Halaman 23 Buku KIA yang sudah ditandatangani, khusus kelahiran 2011 ke atas',
                'Fotokopi ijazah, kalau ada',
                'Fotokopi surat nikah atau akta cerai orang tua dilegalisasi, 3 lembar',
                'Fotokopi KTP dan KK orang tua, 3 lembar',
              ],
              en: [
                'Cover letter, form, birth letter and witness KTPs as above',
                'Statement of full responsibility (SPTJM) if the original birth letter is missing',
                'Signed page 23 of the health book, for births from 2011 onwards',
                'Copies of school certificates, if any',
                'Three certified copies of the parents’ marriage or divorce certificate',
                'Three copies of the parents’ KTP and KK',
              ],
            },
          },
        ],
      },
      {
        id: 'child-id',
        name: { id: 'Kartu Identitas Anak (KIA)', en: 'Child identity card (KIA)' },
        groups: single(
          [
            'Fotokopi akta kelahiran anak, 3 lembar',
            'Fotokopi KTP dan KK orang tua, 3 lembar',
            'Pas foto berwarna 2 × 3, 2 lembar, untuk anak 5 tahun ke atas',
            'Formulir permohonan KIA',
          ],
          [
            'Three copies of the child’s birth certificate',
            'Three copies of the parents’ KTP and KK',
            'Two 2 × 3 colour photos, for children aged 5 and over',
            'KIA application form',
          ],
        ),
      },
      {
        id: 'marriage-muslim',
        name: { id: 'Pernikahan Muslim', en: 'Muslim marriage' },
        groups: single(
          [
            'Surat pengantar RT/RW dan surat keterangan N1–N4',
            'Fotokopi KTP kedua calon, orang tua, dan wali',
            'Fotokopi KK dan akta kelahiran kedua calon',
            'Fotokopi akta nikah orang tua dan surat imunisasi calon istri',
            'Pas foto 2 × 3 (2 lembar), 3 × 4 (2 lembar), dan 4 × 6 (1 lembar)',
            'Rekomendasi KUA asal calon suami',
            'Surat pernyataan status perkawinan',
            'Formulir N5 untuk yang berusia di bawah 21 tahun',
            'Akta cerai atau surat kematian untuk duda dan janda, formulir N6 kalau cerai mati',
            'Izin atasan untuk anggota TNI dan Polri',
          ],
          [
            'RT/RW cover letter and forms N1–N4',
            'Copies of KTP for the couple, their parents and the wali',
            'Copies of KK and birth certificates for the couple',
            'Copy of the bride’s parents’ marriage certificate and her immunisation letter',
            'Photos: two 2 × 3, two 3 × 4 and one 4 × 6',
            'Recommendation from the groom’s religious affairs office (KUA)',
            'Signed marital-status statement',
            'Form N5 for anyone under 21',
            'Divorce or death certificate if previously married, with form N6 if widowed',
            'Permission from a superior for military and police',
          ],
        ),
      },
      {
        id: 'marriage-non-muslim',
        name: { id: 'Pencatatan perkawinan non-Muslim', en: 'Non-Muslim marriage registration' },
        groups: single(
          [
            'Surat pengantar RT/RW dan surat keterangan N1–N4',
            'Pernyataan status pernikahan bermeterai, diketahui RT dan RW',
            'Fotokopi KTP elektronik dan KK kedua mempelai dan orang tuanya',
            'Fotokopi akta kelahiran kedua calon',
            'Fotokopi akta kematian atau perceraian, kalau pernah menikah',
            'Pengantar Disdukcapil setempat kalau salah satu calon dari luar Salatiga',
            'Foto berdampingan berwarna 4 × 6, 5 lembar',
            'Formulir F-2.01',
          ],
          [
            'RT/RW cover letter and forms N1–N4',
            'Stamped marital-status statement, acknowledged by RT and RW',
            'Copies of electronic KTP and KK for the couple and their parents',
            'Copies of both birth certificates',
            'Copy of death or divorce certificate, if previously married',
            'Letter from the local civil registry if either partner is from outside Salatiga',
            'Five 4 × 6 colour photos of the couple together',
            'Form F-2.01',
          ],
        ),
      },
      {
        id: 'unmarried',
        name: { id: 'Surat keterangan belum menikah', en: 'Certificate of unmarried status' },
        groups: single(
          ['Surat pengantar RT/RW', 'Fotokopi KTP dan KK', 'Pernyataan belum menikah bermeterai'],
          ['RT/RW cover letter', 'Copies of KTP and KK', 'Stamped statement that you are unmarried'],
        ),
      },
      {
        id: 'divorce',
        name: { id: 'Surat pernyataan pengajuan cerai', en: 'Statement for a divorce filing' },
        groups: single(
          [
            'Fotokopi KK dan KTP, masing-masing 2 lembar',
            'Surat pernyataan bermeterai Rp10.000, diketahui RT, RW, dan Lurah',
            'Fotokopi surat nikah, 2 lembar',
          ],
          [
            'Two copies each of KK and KTP',
            'Statement with a Rp10,000 duty stamp, acknowledged by RT, RW and the village head',
            'Two copies of the marriage certificate',
          ],
        ),
      },
      {
        id: 'death-certificate',
        name: { id: 'Akta kematian', en: 'Death certificate' },
        note: {
          id: 'Dilaporkan dalam 30 hari. Layanan 3 in 1: akta, KK baru, dan KTP pasangan yang ditinggalkan. Kalau meninggal di rumah, gunakan formulir F-2.01.',
          en: 'Report within 30 days. A 3-in-1 service: the certificate, an updated KK and a new KTP for the surviving spouse. For deaths at home, use form F-2.01.',
        },
        groups: single(
          [
            'Surat pengantar RT/RW dan formulir pelaporan',
            'Surat kematian dari rumah sakit, 1 asli dan 3 fotokopi, kalau meninggal di rumah sakit',
            'Surat pernyataan kebenaran data almarhum',
            'KTP dan KK almarhum, asli dan 3 fotokopi',
            'Fotokopi KTP pelapor, 3 lembar',
            'Fotokopi KTP 2 saksi di luar keluarga, masing-masing 3 lembar',
            'KTP asli suami atau istri dan 3 fotokopi',
            'Surat kematian dari luar daerah kalau meninggal di luar domisili',
          ],
          [
            'RT/RW cover letter and reporting form',
            'Hospital death letter, original and 3 copies, if the death was in hospital',
            'Statement confirming the details of the deceased',
            'KTP and KK of the deceased, originals and 3 copies',
            'Three copies of the reporter’s KTP',
            'Three copies of the KTP of each of 2 witnesses outside the family',
            'The spouse’s original KTP and 3 copies',
            'Local death letter if the death was outside the home area',
          ],
        ),
      },
      {
        id: 'inheritance',
        name: { id: 'Surat keterangan ahli waris', en: 'Certificate of inheritance' },
        groups: single(
          [
            'Surat pengantar diketahui RT dan RW',
            'Surat keterangan dan pernyataan ahli waris, ditandatangani semua ahli waris, 2 saksi, RT, dan RW',
            'Fotokopi akta kematian, 3 lembar',
            'Fotokopi surat nikah almarhum, 3 lembar',
            'Fotokopi KTP dan KK semua ahli waris, 3 lembar',
            'Fotokopi KTP kedua saksi, 3 lembar',
            'Fotokopi dokumen pendukung seperti sertifikat atau buku tabungan, 3 lembar',
          ],
          [
            'Cover letter acknowledged by RT and RW',
            'Inheritance statement signed by all heirs, 2 witnesses, RT and RW',
            'Three copies of the death certificate',
            'Three copies of the deceased’s marriage certificate',
            'Three copies of KTP and KK for every heir',
            'Three copies of both witnesses’ KTP',
            'Three copies of supporting papers, such as land titles or bank books',
          ],
        ),
      },
    ],
  },
  {
    id: 'certificates',
    name: { id: 'Usaha, domisili, dan surat keterangan', en: 'Business, domicile and letters' },
    services: [
      {
        id: 'business',
        name: { id: 'Surat Keterangan Usaha (SKU)', en: 'Business certificate (SKU)' },
        groups: single(
          ['Surat pengantar RT/RW', 'Fotokopi KTP dan KK, masing-masing 2 lembar', 'Surat pernyataan mempunyai usaha'],
          ['RT/RW cover letter', 'Two copies each of KTP and KK', 'Statement that you own a business'],
        ),
      },
      {
        id: 'domicile',
        name: { id: 'Surat keterangan domisili', en: 'Domicile certificate' },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KK dan KTP, masing-masing 2 lembar',
            'Untuk domisili usaha: fotokopi KTP pemilik dan profil perusahaan, masing-masing 2 lembar',
          ],
          [
            'RT/RW cover letter',
            'Two copies each of KK and KTP',
            'For a business: two copies each of the owner’s KTP and the company profile',
          ],
        ),
      },
      {
        id: 'police-record',
        name: { id: 'Pengantar SKCK', en: 'Cover letter for a police record (SKCK)' },
        groups: single(
          [
            'Surat pengantar RT/RW dan kelurahan',
            'Fotokopi KTP dan KK',
            'Fotokopi akta kelahiran dan ijazah',
            'Pas foto 4 × 6 latar merah, 5 lembar',
          ],
          [
            'Cover letters from RT/RW and the village office',
            'Copies of KTP and KK',
            'Copies of birth and school certificates',
            'Five 4 × 6 photos on a red background',
          ],
        ),
      },
      {
        id: 'bank-loan',
        name: { id: 'Pengantar kredit bank', en: 'Cover letter for a bank loan' },
        groups: single(
          ['Surat pengantar kelurahan', 'Fotokopi KTP dan KK', 'Fotokopi agunan'],
          ['Village office cover letter', 'Copies of KTP and KK', 'Copy of the collateral documents'],
        ),
      },
      {
        id: 'same-name',
        name: { id: 'Surat pernyataan satu nama', en: 'One-and-the-same-name statement' },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KK, KTP, akta, atau dokumen pembanding lain, masing-masing 2 lembar',
          ],
          [
            'RT/RW cover letter',
            'Two copies each of KK, KTP, certificates or other documents for comparison',
          ],
        ),
      },
      {
        id: 'general',
        name: { id: 'Surat keterangan umum lainnya', en: 'Other general letters' },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KK dan KTP, masing-masing 2 lembar',
            'Fotokopi berkas pendukung sesuai keperluan, 2 lembar',
          ],
          [
            'RT/RW cover letter',
            'Two copies each of KK and KTP',
            'Two copies of any supporting documents',
          ],
        ),
      },
    ],
  },
  {
    id: 'assistance',
    name: { id: 'Bantuan sosial dan kesehatan', en: 'Social and health assistance' },
    services: [
      {
        id: 'sktm',
        name: { id: 'Surat Keterangan Tidak Mampu (SKTM)', en: 'Low-income certificate (SKTM)' },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KTP dan KK orang tua, masing-masing 2 lembar',
            'Fotokopi akta kelahiran anak, 2 lembar',
            'Pernyataan tidak mampu dan pernyataan penghasilan, bermeterai Rp10.000',
          ],
          [
            'RT/RW cover letter',
            'Two copies each of the parents’ KTP and KK',
            'Two copies of the child’s birth certificate',
            'Low-income and income statements, each with a Rp10,000 duty stamp',
          ],
        ),
      },
      {
        id: 'kip',
        name: { id: 'Pengantar Kartu Indonesia Pintar (KIP)', en: 'Cover letter for the KIP education card' },
        note: {
          id: 'Kalau sudah terdaftar di DTKS, cukup melampirkan SKTM.',
          en: 'If you’re already in the DTKS welfare register, an SKTM is enough.',
        },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KK dan KTP, masing-masing 3 lembar',
            'Formulir SKTM',
            'Pernyataan penghasilan orang tua bermeterai Rp10.000',
          ],
          [
            'RT/RW cover letter',
            'Three copies each of KK and KTP',
            'SKTM form',
            'Parents’ income statement with a Rp10,000 duty stamp',
          ],
        ),
      },
      {
        id: 'bsskm',
        name: { id: 'Bantuan Sosial Siswa Kurang Mampu (BSSKM)', en: 'Student assistance (BSSKM)' },
        groups: single(
          [
            'Surat pengantar RT/RW',
            'Fotokopi KK dan KTP orang tua, 2 lembar',
            'Fotokopi akta kelahiran anak, 2 lembar',
            'Formulir SKTM',
          ],
          [
            'RT/RW cover letter',
            'Two copies of the parents’ KK and KTP',
            'Two copies of the child’s birth certificate',
            'SKTM form',
          ],
        ),
      },
      {
        id: 'kis',
        name: { id: 'Pengantar KIS pemerintah', en: 'Cover letter for government health cover (KIS)' },
        groups: single(
          ['Surat pengantar RT/RW', 'Fotokopi KTP dan KK, masing-masing 3 lembar', 'Formulir SKTM'],
          ['RT/RW cover letter', 'Three copies each of KTP and KK', 'SKTM form'],
        ),
      },
      {
        id: 'kis-switch',
        name: { id: 'Pindah dari KIS mandiri ke KIS pemerintah', en: 'Switching from self-paid to government KIS' },
        groups: single(
          ['Surat pengantar RT/RW', 'Fotokopi KTP dan KK, masing-masing 3 lembar', 'Kartu KIS lama asli dan 3 fotokopi'],
          ['RT/RW cover letter', 'Three copies each of KTP and KK', 'Original old KIS card and 3 copies'],
        ),
      },
      {
        id: 'bskkm',
        name: { id: 'Santunan Kematian Keluarga Miskin (BSKKM)', en: 'Bereavement support for low-income families (BSKKM)' },
        groups: single(
          [
            'Formulir BSKKM',
            'Pernyataan tidak mampu, diketahui RT, RW, Lurah, dan Camat',
            'Fotokopi KK dan KTP ahli waris, 2 lembar, tunjukkan aslinya',
            'Fotokopi akta kematian, 2 lembar, tunjukkan aslinya',
          ],
          [
            'BSKKM form',
            'Low-income statement acknowledged by RT, RW, village and district heads',
            'Two copies of the heir’s KK and KTP, with originals to show',
            'Two copies of the death certificate, with the original to show',
          ],
        ),
      },
    ],
  },
];
