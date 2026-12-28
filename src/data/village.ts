import type { Localized } from '@/data/types';

/** Semua angka berasal dari situs Kelurahan Tingkir Lor, data tahun 2018. */

export interface LabelledValue {
  label: Localized;
  value: number;
}

export const landUse: LabelledValue[] = [
  { label: { id: 'Sawah irigasi', en: 'Irrigated rice' }, value: 72.712 },
  { label: { id: 'Sawah tadah hujan', en: 'Rain-fed rice' }, value: 3.28 },
  { label: { id: 'Tegalan', en: 'Dry fields' }, value: 45.365 },
  { label: { id: 'Permukiman dan lainnya', en: 'Housing and other' }, value: 55.943 },
];

export const education: LabelledValue[] = [
  { label: { id: 'Tidak atau belum sekolah', en: 'Not in school yet, or never' }, value: 864 },
  { label: { id: 'Belum tamat SD', en: 'Primary, not completed' }, value: 601 },
  { label: { id: 'Tamat SD', en: 'Primary' }, value: 935 },
  { label: { id: 'SLTP', en: 'Lower secondary' }, value: 707 },
  { label: { id: 'SLTA', en: 'Upper secondary' }, value: 1260 },
  { label: { id: 'Diploma I–III', en: 'Diploma I–III' }, value: 189 },
  { label: { id: 'Diploma IV atau S1', en: 'Bachelor’s or Diploma IV' }, value: 325 },
  { label: { id: 'S2 dan S3', en: 'Master’s and doctorate' }, value: 30 },
];

export const religion: LabelledValue[] = [
  { label: { id: 'Islam', en: 'Islam' }, value: 4671 },
  { label: { id: 'Kristen', en: 'Protestant' }, value: 159 },
  { label: { id: 'Katolik', en: 'Catholic' }, value: 81 },
];

export const communityGroups = [
  { name: 'Kelompok Tani Joko Tingkir\u00a0I', address: 'RT 2 RW 2', members: 30 },
  { name: 'Kelompok Tani Joko Tingkir\u00a0II', address: 'RT 2 RW 5', members: 14 },
  { name: 'Kelompok Tani Suko Laras', address: 'RT 2 RW 3', members: 19 },
  { name: 'Kelompok Tani Sri Mulih', address: 'RT 1 RW 6', members: 30 },
  { name: 'Kelompok Tani Maju Makmur', address: 'RT 1 RW 1', members: 17 },
  { name: 'Kelompok Ternak Sri Mulih', address: 'RT 1 RW 6', members: 15 },
  { name: 'Pembudidaya Ikan Mina Berkah', address: 'RT 2 RW 2', members: 17 },
  { name: 'KWT Arto Dadi', address: 'RT 2 RW 5', members: 30 },
  { name: 'KWT Sumber Rejeki', address: 'RT 3 RW 3', members: 12 },
  { name: 'Koperasi Family', address: 'RT 1 RW 2', members: null },
  { name: 'BKM Amanah', address: 'RT 2 RW 1', members: null },
];

export const institutions: { name: Localized; role: Localized }[] = [
  {
    name: { id: 'LPMK', en: 'LPMK, community empowerment board' },
    role: {
      id: 'Menyusun rencana pembangunan bersama warga, menggerakkan gotong royong, dan mengawal pelaksanaannya.',
      en: 'Plans development with residents, organises shared work and sees projects through.',
    },
  },
  {
    name: { id: 'PKK', en: 'PKK, family welfare movement' },
    role: {
      id: 'Menggerakkan peran warga, khususnya perempuan, untuk kesejahteraan keluarga.',
      en: 'Brings residents together, women especially, around family wellbeing.',
    },
  },
  {
    name: { id: 'Lembaga Komunikasi Masyarakat', en: 'Community Communication Forum' },
    role: {
      id: 'Menjembatani informasi dan aspirasi antara warga dan pemerintah.',
      en: 'Carries information and concerns between residents and government.',
    },
  },
  {
    name: { id: 'Kelurahan Siaga', en: 'Alert Village team' },
    role: {
      id: 'Menyiapkan warga menghadapi masalah kesehatan, bencana, dan keadaan darurat.',
      en: 'Prepares residents for health problems, disasters and emergencies.',
    },
  },
  {
    name: { id: 'Pokja Siaga HIV/AIDS', en: 'HIV/AIDS working group' },
    role: {
      id: 'Merencanakan dan menjalankan pencegahan HIV/AIDS bersama Kelurahan Siaga.',
      en: 'Plans and runs HIV/AIDS prevention with the Alert Village team.',
    },
  },
];

const embankment = { id: 'Pembangunan talud', en: 'Retaining wall' };
const newRoad = { id: 'Pembangunan jalan', en: 'New road' };
const roadUpgrade = { id: 'Peningkatan jalan', en: 'Road upgrade' };
const farmRoad = { id: 'Jalan usaha tani', en: 'Farm road' };
const homeRepair = { id: 'Rehab rumah tidak layak huni', en: 'Home repair' };

export const developmentProjects: { activity: Localized; location: string; funding: string }[] = [
  { activity: embankment, location: 'Cinderejo RT 2 RW 7', funding: 'APBD II' },
  { activity: embankment, location: 'Krajan RT 1 RW 5', funding: 'APBD II' },
  { activity: newRoad, location: 'Krajan RT 2 RW 5', funding: 'APBD II' },
  { activity: newRoad, location: 'Kradenan RT 1 RW 6', funding: 'APBD II' },
  { activity: newRoad, location: 'Kradenan RT 2 RW 6', funding: 'APBD II' },
  { activity: { id: 'Betonisasi', en: 'Concrete paving' }, location: 'Kradenan RT 2 RW 6', funding: 'APBD II' },
  { activity: roadUpgrade, location: 'Tingkir Indah RT 3 RW 8', funding: 'APBD II' },
  { activity: roadUpgrade, location: 'Tingkir Indah RT 4 RW 8', funding: 'APBD II' },
  { activity: roadUpgrade, location: 'Jl. Tritis Rejo', funding: 'APBD II' },
  { activity: farmRoad, location: 'Ngentak RT 2 RW 3', funding: 'APBN' },
  { activity: farmRoad, location: 'Dukuh RT 2 RW 2', funding: 'APBN' },
  { activity: { id: 'IPAL komunal', en: 'Shared wastewater plant' }, location: 'Kriyan RT 3 RW 4', funding: 'APBD II' },
  { activity: { id: 'Jaringan irigasi Cengek', en: 'Cengek irrigation network' }, location: 'Ngentak RT 2 RW 3', funding: 'APBD II' },
  { activity: homeRepair, location: 'Dukuh RT 2 RW 2', funding: 'APBD II' },
  { activity: homeRepair, location: 'Kradenan RT 2 RW 6', funding: 'APBD II' },
];

const uploads = 'https://tingkirlor.salatiga.go.id/wp-content/uploads/2025/08';

export const publicDocuments: { name: Localized; href: string }[] = [
  { name: { id: 'Profil kelurahan', en: 'Village profile' }, href: `${uploads}/PROFIL-2019.pdf` },
  {
    name: { id: 'Struktur organisasi 2025', en: 'Organisation chart 2025' },
    href: `${uploads}/STRUKTUR-ORGANISASI-KELURAHAN-TINGKIR-LOR-TH.-2025.pdf`,
  },
  {
    name: { id: 'Perjanjian kinerja Lurah 2025', en: 'Performance agreement 2025' },
    href: `${uploads}/9.-Tapkin-lurah-tingkir-lor-20251.pdf`,
  },
  { name: { id: 'Rencana anggaran 2025', en: 'Budget plan 2025' }, href: `${uploads}/RAB_2025.pdf` },
  {
    name: { id: 'Daftar lembaga kemasyarakatan', en: 'List of community institutions' },
    href: `${uploads}/DAFTAR-LEMBAGA-KEMASYARAKATAN.pdf`,
  },
  {
    name: { id: 'Alur permohonan informasi', en: 'How to request information' },
    href: `${uploads}/ALUR-PERMOHONAN-INFO.pdf.pdf`,
  },
  {
    name: { id: 'Alur pengajuan keberatan', en: 'How to file an objection' },
    href: `${uploads}/ALUR-PENGAJUAN-KEBERATAN.pdf`,
  },
  { name: { id: 'Tata cara aduan', en: 'How to make a complaint' }, href: `${uploads}/TATA-CARA-ADUAN.pdf` },
];
