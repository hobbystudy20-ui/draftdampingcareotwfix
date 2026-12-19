export type RajalRegion = {
  id: string;
  label: string;
  title: string;
  handle: string;
  pdfUrl: string;
  pdfFileName: string;
};

export type RajalRateRow = {
  duration: string;
  price: string;
};

export type RajalTier = {
  id: string;
  name: string;
  subtitle: string;
  note: string;
  rows: RajalRateRow[];
};

export const rajalRegions: RajalRegion[] = [
  {
    id: 'solo',
    label: 'Solo',
    title: 'Solo (Surakarta)',
    handle: '@dampingcare.solo',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Solo_d2742dc3.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Solo.pdf',
  },
  {
    id: 'karanganyar',
    label: 'Karanganyar',
    title: 'Karanganyar',
    handle: '@dampingcare.karanganyar',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Karanganyar_ec266448.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Karanganyar.pdf',
  },
  {
    id: 'sukoharjo',
    label: 'Sukoharjo',
    title: 'Sukoharjo',
    handle: '@dampingcare.sukoharjo',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Sukoharjo_a4b2c2a2.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Sukoharjo.pdf',
  },
  {
    id: 'boyolali',
    label: 'Boyolali',
    title: 'Boyolali',
    handle: '@dampingcare.boyolali',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Boyolali_79607af6.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Boyolali.pdf',
  },
  {
    id: 'sragen',
    label: 'Sragen',
    title: 'Sragen',
    handle: '@dampingcare.sragen',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Sragen_4a7054e0.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Sragen.pdf',
  },
  {
    id: 'klaten',
    label: 'Klaten',
    title: 'Klaten',
    handle: '@dampingcare.klaten',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Klaten_0fb7685b.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Klaten.pdf',
  },
  {
    id: 'jogja',
    label: 'Jogja',
    title: 'Jogja (Yogyakarta)',
    handle: '@dampingcare.jogja',
    pdfUrl: '/assets/aistudio/Rajal_Dampingcare_Jogja__1__b23ac804.pdf',
    pdfFileName: 'Price-List-Pendampingan-Rajal-Jogja.pdf',
  },
];

export const rajalTiers: RajalTier[] = [
  {
    id: 'berjalan',
    name: 'Pasien Bisa Berjalan',
    subtitle: 'Rajal / Temani Kontrol',
    note: 'Tergantung kondisi pasien. Tarif belum termasuk transportasi dan uang makan.',
    rows: [
      { duration: '1 jam', price: 'Rp30 rb' },
      { duration: '2 jam', price: 'Rp50 rb' },
      { duration: '3 jam', price: 'Rp70 rb' },
      { duration: '4 jam', price: 'Rp100 rb' },
      { duration: '5 jam', price: 'Rp120 rb' },
      { duration: '6 jam', price: 'Rp150 rb' },
      { duration: 'dst. (bisa request jam)', price: '' },
    ],
  },
  {
    id: 'kursi-roda',
    name: 'Pasien Pakai Kursi Roda',
    subtitle: 'Rajal / Temani Kontrol',
    note: 'Tergantung kondisi pasien. Tarif belum termasuk transportasi dan uang makan.',
    rows: [
      { duration: '1 jam', price: 'Rp40 rb' },
      { duration: '2 jam', price: 'Rp70 rb' },
      { duration: '3 jam', price: 'Rp100 rb' },
      { duration: '4 jam', price: 'Rp130 rb' },
      { duration: '5 jam', price: 'Rp150 rb' },
      { duration: '6 jam', price: 'Rp170 rb' },
      { duration: 'dst. (bisa request jam)', price: '' },
    ],
  },
  {
    id: 'bed',
    name: 'Ke Poli Pakai Bed',
    subtitle: 'Rajal / Temani Kontrol',
    note: 'Tergantung kondisi pasien. Tarif belum termasuk transportasi dan uang makan.',
    rows: [
      { duration: '1 jam', price: 'Rp45 rb' },
      { duration: '2 jam', price: 'Rp75 rb' },
      { duration: '3 jam', price: 'Rp105 rb' },
      { duration: '4 jam', price: 'Rp135 rb' },
      { duration: '5 jam', price: 'Rp155 rb' },
      { duration: '6 jam', price: 'Rp175 rb' },
      { duration: 'dst. (bisa request jam)', price: '' },
    ],
  },
];

export const rajalServiceTerms = [
  ['Hanya ke 1 Poli', 'Jika beda poli: +Rp30 rb.'],
  ['Antri Obat', 'Obat tidak pakai kurir: +Rp40 rb / jam.'],
  ['Antri Bed / Kursi Roda', 'Tambahan: +Rp20 rb / jam.'],
  ['Transportasi', 'Rp2.000 per 1 km.'],
  ['Bisa Deal To Pay', 'Kesepakatan selain price list ini.'],
] as const;

export const rajalStaffNote =
  'Pelaksana lulusan SMK Keperawatan, Amd.Kep, S.Tr.Kep/S.Kep (Keperawatan) + Ners (Profesi Ners) hingga Kebidanan.';
