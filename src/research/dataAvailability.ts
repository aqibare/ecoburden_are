import { DataStatus } from '../types';

export interface AvailabilityItem {
  indicator: string;
  category: 'PRESSURE' | 'RECOVERY';
  sourceName: string;
  spatialResolution: string;
  temporalResolution: string;
  status: DataStatus;
  qualityScore: number;
  gapReason?: string;
}

export const DATA_AVAILABILITY_MATRIX: AvailabilityItem[] = [
  {
    indicator: 'Genangan & Banjir Rob (Flood/Rob)',
    category: 'PRESSURE',
    sourceName: 'SIGAB DPU Kota Semarang',
    spatialResolution: 'Kelurahan / Koordinat Titik',
    temporalResolution: 'Realtime / Event 2024-2025',
    status: 'VERIFIED',
    qualityScore: 95
  },
  {
    indicator: 'Curah Hujan Ekstrem (Rainfall)',
    category: 'PRESSURE',
    sourceName: 'BMKG Stasiun Ahmad Yani',
    spatialResolution: 'Grid Kota / Stasiun',
    temporalResolution: 'Bulanan 2024-2025',
    status: 'VERIFIED',
    qualityScore: 88
  },
  {
    indicator: 'Kualitas Udara / ISPU (Air Quality)',
    category: 'PRESSURE',
    sourceName: 'DLH / KLHK Stasiun ISPU',
    spatialResolution: '3 Stasiun Utama (Interpolasi)',
    temporalResolution: 'Harian 2025',
    status: 'VERIFIED',
    qualityScore: 86
  },
  {
    indicator: 'Kualitas Air Mikro Sungai Dalam Kota',
    category: 'PRESSURE',
    sourceName: 'DLH Kota Semarang',
    spatialResolution: 'Muara Banjir Kanal',
    temporalResolution: 'Periodik 6 Bulanan',
    status: 'MISSING',
    qualityScore: 0,
    gapReason: 'Data mikro tingkat kelurahan non-aliran utama tidak tersedia publik (DATA GAP).'
  },
  {
    indicator: 'Beban Timbulan Sampah & TPS',
    category: 'PRESSURE',
    sourceName: 'DLH / Portal Semarang Satu Data',
    spatialResolution: 'Kecamatan / TPS',
    temporalResolution: 'Tahunan 2024',
    status: 'VERIFIED',
    qualityScore: 82
  },
  {
    indicator: 'Paparan & Kepadatan Penduduk',
    category: 'PRESSURE',
    sourceName: 'BPS Kota Semarang',
    spatialResolution: 'Kelurahan',
    temporalResolution: 'Tahunan 2024',
    status: 'VERIFIED',
    qualityScore: 93
  },
  {
    indicator: 'Akses Fasilitas Kesehatan (Puskesmas)',
    category: 'RECOVERY',
    sourceName: 'Dinkes Kota Semarang',
    spatialResolution: 'Koordinat Puskesmas / Kelurahan',
    temporalResolution: 'Tahunan 2024',
    status: 'VERIFIED',
    qualityScore: 88
  },
  {
    indicator: 'Kelurahan Tangguh Bencana (KTB)',
    category: 'RECOVERY',
    sourceName: 'BPBD Kota Semarang / SEMARisk',
    spatialResolution: 'Kelurahan',
    temporalResolution: 'Tahunan 2024',
    status: 'VERIFIED',
    qualityScore: 87
  },
  {
    indicator: 'Waktu Tanggap Darurat / Ambulans 112',
    category: 'RECOVERY',
    sourceName: 'Dinkes / Diskominfo Kota Semarang',
    spatialResolution: 'Kecamatan',
    temporalResolution: 'Tahunan 2024',
    status: 'PARTIAL',
    qualityScore: 78
  },
  {
    indicator: 'Proporsi Ruang Terbuka Hijau (RTH)',
    category: 'RECOVERY',
    sourceName: 'Dinas Perkim Kota Semarang',
    spatialResolution: 'Kecamatan',
    temporalResolution: 'Periodik 2024',
    status: 'PARTIAL',
    qualityScore: 66,
    gapReason: 'Hanya RTH publik; RTH privat individual tidak terdata.'
  },
  {
    indicator: 'Sensus RTH Privat / Pekarangan Warga',
    category: 'RECOVERY',
    sourceName: 'Tidak Ada Sumber Resmi',
    spatialResolution: 'RT/RW',
    temporalResolution: 'N/A',
    status: 'MISSING',
    qualityScore: 0,
    gapReason: 'Belum ada sensus atau data satelit tingkat mikro individual (DATA GAP).'
  }
];
