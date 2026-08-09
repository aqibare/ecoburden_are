export interface LineageStep {
  step: number;
  stageName: string;
  description: string;
  example: string;
}

export const DATA_LINEAGE_STEPS: LineageStep[] = [
  {
    step: 1,
    stageName: '1. Source Extraction (Pencatatan Sumber Resmi)',
    description: 'Mencatat data mentah dari instansi resmi (SIGAB, DLH, BPBD, BMKG, Dinkes, BPS).',
    example: 'Raw: Kedalaman Genangan Rob = 65 cm (Tanjung Mas), ISPU PM2.5 = 78 (DLH).'
  },
  {
    step: 2,
    stageName: '2. Data Quality Audit & Gap Identification',
    description: 'Memeriksa keabsahan, resolusi spasial, dan menandai DATA GAP jika variabel tidak ada.',
    example: 'Audit Score: SIGAB = 95/100 (Verified). Kualitas air sungai mikro = MISSING (DATA GAP).'
  },
  {
    step: 3,
    stageName: '3. Spatial Matching & Normalization',
    description: 'Transformasi nilai mentah ke skala standar 0–100 menggunakan fungsi min-max atau kriteria threshold lingkungan.',
    example: 'Genangan 65 cm → Skor Normalisasi Tekanan = 82/100.'
  },
  {
    step: 4,
    stageName: '4. Index Component Aggregation',
    description: 'Menggabungkan skor indikator berbobot untuk membentuk Environmental Pressure Index (EPI) & Recovery Capacity Index (RCI).',
    example: 'EPI = 0.35(Banjir) + 0.20(Hujan) + 0.20(Udara) + 0.15(Sampah) + 0.10(Kepadatan) = 76.4'
  },
  {
    step: 5,
    stageName: '5. Deterministic Composite CERI Calculation',
    description: 'Kalkulasi akhir CERI = 0.55 × (100 - EPI) + 0.45 × RCI beserta pengelompokan Tingkat Kepercayaan Bukti (Data Confidence).',
    example: 'CERI = 0.55 × (100 - 76.4) + 0.45 × (42.0) = 31.88 (Ketahanan Rendah, Bukti SANGAT TINGGI)'
  }
];
