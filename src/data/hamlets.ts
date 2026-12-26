import type { HamletId } from '@/data/types';

interface Hamlet {
  id: HamletId;
  name: string;
  rw: number;
  /** Jumlah penduduk per RW, Semester 1 tahun 2018. */
  population: { male: number; female: number };
  /** Titik label pada peta. */
  label: { x: number; y: number };
  /** Dijiplak dari peta wilayah RW milik kelurahan. */
  outline: string;
}

export const mapViewBox = '-6 6 502 394';

export const hamlets: Hamlet[] = [
  {
    id: 'sanggrahan',
    name: 'Sanggrahan',
    rw: 1,
    population: { male: 314, female: 344 },
    label: { x: 409, y: 335 },
    outline:
      'M445 291L414 291L405 299L386 305L375 386L383 386L387 368L420 364L426 359L433 359L434 352L441 344L436 329L436 315L443 304Z',
  },
  {
    id: 'dukuh',
    name: 'Dukuh',
    rw: 2,
    population: { male: 313, female: 330 },
    label: { x: 454, y: 207 },
    outline:
      'M475 149L470 149L455 159L454 172L446 187L433 187L433 212L427 221L423 265L416 286L437 286L443 274L452 272L455 264L461 264L483 182L488 175L484 157Z',
  },
  {
    id: 'ngentak',
    name: 'Ngentak',
    rw: 3,
    population: { male: 280, female: 251 },
    label: { x: 415, y: 193 },
    outline:
      'M433 164L413 163L403 183L373 182L373 192L368 194L366 228L361 229L361 259L391 258L390 216L395 210L430 208Z',
  },
  {
    id: 'kriyan',
    name: 'Kriyan',
    rw: 4,
    population: { male: 235, female: 250 },
    label: { x: 387, y: 280 },
    outline:
      'M425 214L396 215L395 261L367 263L367 283L379 300L387 300L410 290L411 279L416 273L420 236L425 235Z',
  },
  {
    id: 'krajan',
    name: 'Krajan',
    rw: 5,
    population: { male: 280, female: 285 },
    label: { x: 271, y: 211 },
    outline:
      'M217 191L203 243L245 251L255 256L267 256L274 244L288 244L294 249L309 249L310 263L328 267L329 280L362 279L362 213L352 212L351 194L243 172L242 194Z',
  },
  {
    id: 'kradenan',
    name: 'Kradenan',
    rw: 6,
    population: { male: 319, female: 331 },
    label: { x: 290, y: 114 },
    outline:
      'M217 20L220 62L239 70L239 82L224 120L221 142L243 148L243 168L350 189L353 164L350 158L349 99L323 46L309 40L279 19L227 15Z',
  },
  {
    id: 'cinderejo',
    name: 'Cinderejo',
    rw: 7,
    population: { male: 389, female: 392 },
    label: { x: 125, y: 200 },
    outline:
      'M17 157L16 198L48 198L49 208L117 244L146 254L153 232L169 231L201 240L216 178L206 177L204 183L176 179L174 174L167 173L158 166L151 166L109 147L106 156L93 156L73 150L58 190L45 191L35 177L32 163Z',
  },
  {
    id: 'tingkir-indah',
    name: 'Tingkir Indah',
    rw: 8,
    population: { male: 292, female: 306 },
    label: { x: 141, y: 117 },
    outline:
      'M200 64L162 48L152 71L140 85L111 82L103 98L91 98L74 92L59 98L34 94L28 114L19 119L15 128L15 138L25 154L38 164L40 177L47 189L53 189L55 177L62 171L68 147L80 147L102 154L107 142L119 142L146 157L155 158L165 140L185 120Z',
  },
];
