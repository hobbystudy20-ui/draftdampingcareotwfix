export type RanapRegion = {
  id: string;
  label: string;
  title: string;
  handle: string;
  pdfUrl: string;
  pdfFileName: string;
};

export type RanapRateRow = {
  duration: string;
  price: string;
};

export type RanapCareTier = {
  id: string;
  name: string;
  subtitle: string;
  note: string;
  rows: RanapRateRow[];
};

export const ranapRegions: RanapRegion[] = [
  {
    id: 'solo',
    label: 'Solo',
    title: 'Solo (Surakarta)',
    handle: '@dampingcare.solo',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Solo_294cb9ad.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Solo.pdf',
  },
  {
    id: 'karanganyar',
    label: 'Karanganyar',
    title: 'Karanganyar',
    handle: '@dampingcare.karanganyar',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Karanganyar_723cdb71.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Karanganyar.pdf',
  },
  {
    id: 'sukoharjo',
    label: 'Sukoharjo',
    title: 'Sukoharjo',
    handle: '@dampingcare.sukoharjo',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Sukoharjo_632f196f.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Sukoharjo.pdf',
  },
  {
    id: 'boyolali',
    label: 'Boyolali',
    title: 'Boyolali',
    handle: '@dampingcare.boyolali',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Boyolali_618291e1.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Boyolali.pdf',
  },
  {
    id: 'sragen',
    label: 'Sragen',
    title: 'Sragen',
    handle: '@dampingcare.sragen',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Sragen_4fc0a07a.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Sragen.pdf',
  },
  {
    id: 'klaten',
    label: 'Klaten',
    title: 'Klaten',
    handle: '@dampingcare.klaten',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Klaten_bade7035.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Klaten.pdf',
  },
  {
    id: 'jogja',
    label: 'Jogja',
    title: 'Jogja (Yogyakarta)',
    handle: '@dampingcare.jogja',
    pdfUrl: '/assets/aistudio/Ranap_Dampingcare_Jogja_b25d15df.pdf',
    pdfFileName: 'Price-List-Jaga-Pasien-RS-Ranap-Jogja.pdf',
  },
];

export const ranapCareTiers: RanapCareTier[] = [
  {
    id: 'minimal',
    name: 'Minimal Care',
    subtitle: 'Harian (Daily)',
    note: 'Belum termasuk tarif transportasi dan uang makan.',
    rows: [
      { duration: '4 jam', price: 'Rp70 rb' },
      { duration: '6 jam', price: 'Rp95 rb' },
      { duration: '8 jam', price: 'Rp120 rb' },
      { duration: '10 jam', price: 'Rp145 rb' },
      { duration: '12 jam', price: 'Rp170 rb' },
      { duration: '24 jam', price: 'Rp300 rb' },
      { duration: '2×24 jam', price: 'Rp570 rb' },
      { duration: '3×24 jam', price: 'Rp860 rb' },
    ],
  },
  {
    id: 'partial',
    name: 'Partial Care',
    subtitle: 'Harian (Daily)',
    note: 'Belum termasuk tarif transportasi dan uang makan.',
    rows: [
      { duration: '4 jam', price: 'Rp85 rb' },
      { duration: '6 jam', price: 'Rp115 rb' },
      { duration: '8 jam', price: 'Rp140 rb' },
      { duration: '10 jam', price: 'Rp160 rb' },
      { duration: '12 jam', price: 'Rp200 rb' },
      { duration: '24 jam', price: 'Rp350 rb' },
      { duration: '2×24 jam', price: 'Rp650 rb' },
      { duration: '3×24 jam', price: 'Rp1,05 jt' },
    ],
  },
  {
    id: 'total',
    name: 'Total Care',
    subtitle: 'Harian (Daily)',
    note: 'Belum termasuk tarif transportasi dan uang makan.',
    rows: [
      { duration: '4 jam', price: 'Rp100 rb' },
      { duration: '6 jam', price: 'Rp135 rb' },
      { duration: '8 jam', price: 'Rp160 rb' },
      { duration: '10 jam', price: 'Rp195 rb' },
      { duration: '12 jam', price: 'Rp230 rb' },
      { duration: '24 jam', price: 'Rp400 rb' },
      { duration: '2×24 jam', price: 'Rp780 rb' },
      { duration: '3×24 jam', price: 'Rp1,15 jt' },
    ],
  },
];

export const ranapHourlyRates = [
  ['Minimal Care', 'Rp15–20 rb / jam'],
  ['Partial Care', 'Rp20–25 rb / jam'],
  ['Total Care', 'Rp20–30 rb / jam'],
] as const;

export const ranapWeeklyRates = [
  ['Minimal Care', 'Rp1,65 jt'],
  ['Partial Care', 'Rp1,75 jt'],
  ['Total Care', 'Rp2,3 jt'],
] as const;

export const ranapBookingTerms = [
  ['Booking H-1', 'Booking fix H-1 dikenakan tarif normal.'],
  ['Booking Hari H', 'Untuk durasi 10–12 jam: +Rp30 rb.'],
  ['Dadakan', '1/2/3/4 jam sebelum jadwal: +Rp50–150 rb.'],
  ['Bisa Deal To Pay', 'Untuk kebutuhan di luar price list ini.'],
  ['Biaya Lain', 'Belum termasuk transportasi dan uang makan.'],
] as const;
