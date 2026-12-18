export type RegionalPriceList = {
  id: string;
  label: string;
  title: string;
  locationText: string;
  pdfUrl: string;
  pdfFileName: string;
};

export type AgeGroupRow = {
  duration: string;
  indoor: string;
  outdoor: string;
};

export type AgeGroupPrice = {
  id: string;
  name: string;
  ageRange: string;
  note: string;
  rows: AgeGroupRow[];
};

export const babyChildRegions: RegionalPriceList[] = [
  {
    id: 'solo',
    label: 'Solo',
    title: 'Solo (Surakarta)',
    locationText: 'Solo (Surakarta)',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Solo__1__d09b875d.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Solo.pdf',
  },
  {
    id: 'karanganyar',
    label: 'Karanganyar',
    title: 'Karanganyar',
    locationText: 'Karanganyar',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Karanganyar__1__6589f372.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Karanganyar.pdf',
  },
  {
    id: 'sukoharjo',
    label: 'Sukoharjo',
    title: 'Sukoharjo',
    locationText: 'Sukoharjo',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Sukoharjo__1__fb01449b.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Sukoharjo.pdf',
  },
  {
    id: 'boyolali',
    label: 'Boyolali',
    title: 'Boyolali',
    locationText: 'Boyolali',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Boyolali__1__dff9dc84.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Boyolali.pdf',
  },
  {
    id: 'sragen',
    label: 'Sragen',
    title: 'Sragen',
    locationText: 'Sragen',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Sragen__1__aacedfb0.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Sragen.pdf',
  },
  {
    id: 'klaten',
    label: 'Klaten',
    title: 'Klaten',
    locationText: 'Klaten',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Klaten__1__d275932a.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Klaten.pdf',
  },
  {
    id: 'jogja',
    label: 'Jogja',
    title: 'Jogja (Yogyakarta)',
    locationText: 'Jogja (Yogyakarta)',
    pdfUrl: '/assets/aistudio/Price_List_Dampingcare_Jogja__1__a066988d.pdf',
    pdfFileName: 'Price-List-Jaga-Bayi-Anak-Jogja.pdf',
  },
];

export const babyChildAgeGroups: AgeGroupPrice[] = [
  {
    id: 'neonatus',
    name: 'Neonatus',
    ageRange: 'Usia 0–28 hari',
    note: 'Disesuaikan kompetensi pendamping & kondisi bayi. Outdoor tidak disarankan sebagai paket reguler.',
    rows: [
      { duration: '1 jam', indoor: 'Rp30–40 rb', outdoor: 'Rp35–45 rb' },
      { duration: '2 jam', indoor: 'Rp60–80 rb', outdoor: 'Rp70–90 rb' },
      { duration: '3 jam', indoor: 'Rp90–120 rb', outdoor: 'Rp105–135 rb' },
      { duration: '4 jam', indoor: 'Rp120–160 rb', outdoor: 'Rp140–180 rb' },
      { duration: '6 jam', indoor: 'Rp180–240 rb', outdoor: 'Rp210–270 rb' },
      { duration: '8 jam', indoor: 'Rp230–300 rb', outdoor: 'Rp260–340 rb' },
      { duration: '12 jam', indoor: 'Rp330–430 rb', outdoor: 'Rp400 rb' },
      { duration: '1×24 jam', indoor: 'Rp550–750 rb', outdoor: 'Tidak tersedia' },
    ],
  },
  {
    id: 'infant',
    name: 'Bayi (Infant)',
    ageRange: 'Usia 1–11 bulan',
    note: 'Outdoor menyesuaikan kondisi bayi, cuaca, keamanan, dan persetujuan keluarga.',
    rows: [
      { duration: '1 jam', indoor: 'Rp25–35 rb', outdoor: 'Rp30–40 rb' },
      { duration: '2 jam', indoor: 'Rp50–70 rb', outdoor: 'Rp60–80 rb' },
      { duration: '3 jam', indoor: 'Rp75–105 rb', outdoor: 'Rp90–120 rb' },
      { duration: '4 jam', indoor: 'Rp100–140 rb', outdoor: 'Rp120–160 rb' },
      { duration: '6 jam', indoor: 'Rp150–210 rb', outdoor: 'Rp180–240 rb' },
      { duration: '8 jam', indoor: 'Rp190–260 rb', outdoor: 'Rp220–290 rb' },
      { duration: '12 jam', indoor: 'Rp280–380 rb', outdoor: 'Rp350 rb' },
      { duration: '1×24 jam', indoor: 'Rp450–650 rb', outdoor: 'Tidak tersedia' },
    ],
  },
  {
    id: 'balita',
    name: 'Anak Balita',
    ageRange: 'Usia 1–4 tahun',
    note: 'Mencakup bermain, makan, istirahat, kebersihan diri, dan aktivitas sesuai usia.',
    rows: [
      { duration: '1 jam', indoor: 'Rp20–30 rb', outdoor: 'Rp25–35 rb' },
      { duration: '2 jam', indoor: 'Rp40–60 rb', outdoor: 'Rp50–70 rb' },
      { duration: '3 jam', indoor: 'Rp60–90 rb', outdoor: 'Rp75–105 rb' },
      { duration: '4 jam', indoor: 'Rp80–120 rb', outdoor: 'Rp100–140 rb' },
      { duration: '6 jam', indoor: 'Rp120–180 rb', outdoor: 'Rp150–210 rb' },
      { duration: '8 jam', indoor: 'Rp150–220 rb', outdoor: 'Rp180–260 rb' },
      { duration: '12 jam', indoor: 'Rp220–320 rb', outdoor: 'Rp300 rb' },
      { duration: '1×24 jam', indoor: 'Rp350–550 rb', outdoor: 'Tidak tersedia' },
    ],
  },
  {
    id: 'prasekolah',
    name: 'Anak Prasekolah',
    ageRange: 'Usia 5–6 tahun',
    note: 'Mencakup aktivitas kreatif, membaca, belajar sederhana, bermain, dan latihan kemandirian.',
    rows: [
      { duration: '1 jam', indoor: 'Rp20–30 rb', outdoor: 'Rp25–35 rb' },
      { duration: '2 jam', indoor: 'Rp40–60 rb', outdoor: 'Rp50–70 rb' },
      { duration: '3 jam', indoor: 'Rp60–90 rb', outdoor: 'Rp75–105 rb' },
      { duration: '4 jam', indoor: 'Rp80–120 rb', outdoor: 'Rp100–140 rb' },
      { duration: '6 jam', indoor: 'Rp120–180 rb', outdoor: 'Rp150–210 rb' },
      { duration: '8 jam', indoor: 'Rp150–220 rb', outdoor: 'Rp180–260 rb' },
      { duration: '12 jam', indoor: 'Rp220–320 rb', outdoor: 'Rp300 rb' },
      { duration: '1×24 jam', indoor: 'Rp350–550 rb', outdoor: 'Tidak tersedia' },
    ],
  },
  {
    id: 'sekolah',
    name: 'Anak Usia Sekolah',
    ageRange: 'Usia 7–9 tahun',
    note: 'Mencakup belajar, membaca, bermain, aktivitas harian, dan kegiatan luar rumah.',
    rows: [
      { duration: '1 jam', indoor: 'Rp20–30 rb', outdoor: 'Rp25–35 rb' },
      { duration: '2 jam', indoor: 'Rp40–60 rb', outdoor: 'Rp50–70 rb' },
      { duration: '3 jam', indoor: 'Rp60–90 rb', outdoor: 'Rp75–105 rb' },
      { duration: '4 jam', indoor: 'Rp80–120 rb', outdoor: 'Rp100–140 rb' },
      { duration: '6 jam', indoor: 'Rp120–180 rb', outdoor: 'Rp150–210 rb' },
      { duration: '8 jam', indoor: 'Rp150–220 rb', outdoor: 'Rp180–260 rb' },
      { duration: '12 jam', indoor: 'Rp220–320 rb', outdoor: 'Rp300 rb' },
      { duration: '1×24 jam', indoor: 'Rp350–550 rb', outdoor: 'Tidak tersedia' },
    ],
  },
];

export const babyChildPackages = [
  ['Paket Per Jam', '1–2 jam • kebutuhan pendampingan singkat'],
  ['Paket Beberapa Jam', '3–6 jam • rutinitas bermain, makan, istirahat, atau kegiatan anak'],
  ['Paket Seharian', '8 jam • mendampingi anak saat orang tua bekerja atau berkegiatan'],
  ['Paket Shift Panjang', '12 jam • dengan pengaturan jadwal dan waktu istirahat pendamping'],
  ['Paket Menginap', '1×24 jam • di rumah keluarga, sesuai kesepakatan jadwal, istirahat, dan kebutuhan anak'],
] as const;

export const babyChildExtras = (locationText: string) => [
  ['Uang Makan Pendamping', 'Di luar tarif jasa, besaran disepakati bersama.'],
  ['Transportasi', `Di luar tarif jasa, sesuai lokasi di ${locationText}.`],
  ['Kebutuhan Outdoor', 'Tiket, parkir, dan biaya aktivitas ditanggung keluarga.'],
  ['Paket Menginap', 'Pengaturan istirahat dan pergantian pendamping disepakati bersama keluarga.'],
  ['Kondisi Khusus', 'Kebutuhan khusus anak dapat memengaruhi tarif dan ketersediaan pendamping.'],
] as const;
