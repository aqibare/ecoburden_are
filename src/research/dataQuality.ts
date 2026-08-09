import { DataQualityAudit } from '../types';

export const DATA_QUALITY_AUDITS: DataQualityAudit[] = [
  {
    id: 'AUD-SIGAB-01',
    datasetId: 'SRC-SIGAB-01',
    authorityScore: 25,
    recencyScore: 14,
    geographicResolutionScore: 15,
    temporalResolutionScore: 9,
    completenessScore: 9,
    methodologyTransparencyScore: 9,
    accessibilityScore: 5,
    reproducibilityScore: 9,
    totalQualityScore: 95,
    auditNotes: 'Sangat tinggi. Pemantauan genangan banjir rob oleh DPU Kota Semarang dilakukan secara berkala dan titik koordinat tervalidasi.'
  },
  {
    id: 'AUD-DLH-01',
    datasetId: 'SRC-DLH-01',
    authorityScore: 25,
    recencyScore: 13,
    geographicResolutionScore: 10, // Stasiun terbatas di 3 lokasi
    temporalResolutionScore: 9,
    completenessScore: 8,
    methodologyTransparencyScore: 8,
    accessibilityScore: 5,
    reproducibilityScore: 8,
    totalQualityScore: 86,
    auditNotes: 'Tinggi untuk kualitas udara pusat kota, namun resolusi spasial kelurahan pinggiran menggunakan bobot pemetaan jarak stasiun.'
  },
  {
    id: 'AUD-BPBD-01',
    datasetId: 'SRC-BPBD-01',
    authorityScore: 25,
    recencyScore: 12,
    geographicResolutionScore: 14,
    temporalResolutionScore: 7,
    completenessScore: 8,
    methodologyTransparencyScore: 8,
    accessibilityScore: 5,
    reproducibilityScore: 8,
    totalQualityScore: 87,
    auditNotes: 'Tinggi. Data KTB BPBD mencakup status kesiapsiagaan kelurahan resmi.'
  },
  {
    id: 'AUD-BMKG-01',
    datasetId: 'SRC-BMKG-01',
    authorityScore: 25,
    recencyScore: 14,
    geographicResolutionScore: 9, // Grid stasiun tingkat kota
    temporalResolutionScore: 8,
    completenessScore: 9,
    methodologyTransparencyScore: 9,
    accessibilityScore: 5,
    reproducibilityScore: 9,
    totalQualityScore: 88,
    auditNotes: 'Sangat akurat tingkat kota, namun variasi mikro-klimat antar-kelurahan merupakan interpolasi.'
  },
  {
    id: 'AUD-DINKES-01',
    datasetId: 'SRC-DINKES-01',
    authorityScore: 25,
    recencyScore: 12,
    geographicResolutionScore: 14,
    temporalResolutionScore: 7,
    completenessScore: 9,
    methodologyTransparencyScore: 8,
    accessibilityScore: 5,
    reproducibilityScore: 8,
    totalQualityScore: 88,
    auditNotes: 'Terverifikasi penuh untuk posisi Puskesmas dan jejaring kesehatan darurat.'
  },
  {
    id: 'AUD-BPS-01',
    datasetId: 'SRC-BPS-01',
    authorityScore: 25,
    recencyScore: 13,
    geographicResolutionScore: 15,
    temporalResolutionScore: 7,
    completenessScore: 10,
    methodologyTransparencyScore: 9,
    accessibilityScore: 5,
    reproducibilityScore: 9,
    totalQualityScore: 93,
    auditNotes: 'Standard baku BPS untuk populasi dan struktur demografi kelurahan.'
  },
  {
    id: 'AUD-PERKIM-01',
    datasetId: 'SRC-PERKIM-01',
    authorityScore: 22,
    recencyScore: 9,
    geographicResolutionScore: 8, // Tingkat kecamatan saja
    temporalResolutionScore: 5,
    completenessScore: 6,
    methodologyTransparencyScore: 6,
    accessibilityScore: 4,
    reproducibilityScore: 6,
    totalQualityScore: 66,
    auditNotes: 'Sebagian (PARTIAL DATA). Luas RTH publik terdaftar per kecamatan, namun RTH privat tidak terpantau.'
  }
];
