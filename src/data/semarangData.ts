import { KelurahanData } from '../types';

const RAW_SEMARANG_KELURAHAN_DATABASE: KelurahanData[] = [
  {
    id: '3374-tanjung-mas',
    name: 'Tanjung Mas',
    kecamatan: 'Semarang Utara',
    coordinates: [-6.9531, 110.4285],
    population: 31200,
    areaKm2: 3.25,
    pressure: {
      floodRobRisk: 78, // cm depth average SIGAB
      extremeRainfall: 380, // mm/month BMKG
      airQualityISPU: 82, // Moderate ISPU
      wastePollutionScore: 72, // High waste load near port
      populationExposureDensity: 9600 // High density
    },
    recovery: {
      healthcareAccessRadius: 1.2, // km to Puskesmas Bandarharjo
      ktbPreparednessScore: 68, // Active KTB
      emergencyResponseTimeMinutes: 18, // Ambulans 112
      greenSpaceRatio: 6.5, // % RTH (Low)
      infrastructureReadiness: 55, // Polder & Pompa Tambak Lorok
      povertyVulnerabilityRate: 22.4
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BMKG-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bandarharjo',
    name: 'Bandarharjo',
    kecamatan: 'Semarang Utara',
    coordinates: [-6.9588, 110.4190],
    population: 24800,
    areaKm2: 2.10,
    pressure: {
      floodRobRisk: 65,
      extremeRainfall: 380,
      airQualityISPU: 78,
      wastePollutionScore: 68,
      populationExposureDensity: 11800
    },
    recovery: {
      healthcareAccessRadius: 0.6, // Puskesmas Induk
      ktbPreparednessScore: 62,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 8.2,
      infrastructureReadiness: 60,
      povertyVulnerabilityRate: 19.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BMKG-01', 'SRC-DINKES-01']
  },
  {
    id: '3374-trimulyo',
    name: 'Trimulyo',
    kecamatan: 'Genuk',
    coordinates: [-6.9510, 110.4850],
    population: 18500,
    areaKm2: 4.80,
    pressure: {
      floodRobRisk: 82, // Severe industrial flood SIGAB
      extremeRainfall: 410,
      airQualityISPU: 95, // High ISPU near industrial zone
      wastePollutionScore: 78,
      populationExposureDensity: 3850
    },
    recovery: {
      healthcareAccessRadius: 2.5,
      ktbPreparednessScore: 50,
      emergencyResponseTimeMinutes: 28,
      greenSpaceRatio: 5.1,
      infrastructureReadiness: 45, // Pompa Tenggang sering overload
      povertyVulnerabilityRate: 24.1
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-DLH-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kemijen',
    name: 'Kemijen',
    kecamatan: 'Semarang Timur',
    coordinates: [-6.9690, 110.4390],
    population: 15400,
    areaKm2: 1.45,
    pressure: {
      floodRobRisk: 58,
      extremeRainfall: 360,
      airQualityISPU: 72,
      wastePollutionScore: 62,
      populationExposureDensity: 10600
    },
    recovery: {
      healthcareAccessRadius: 1.1,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 14,
      greenSpaceRatio: 7.8,
      infrastructureReadiness: 68,
      povertyVulnerabilityRate: 17.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-DINKES-01']
  },
  {
    id: '3374-tawangsari',
    name: 'Tawangsari',
    kecamatan: 'Semarang Barat',
    coordinates: [-6.9720, 110.3880],
    population: 12100,
    areaKm2: 3.60,
    pressure: {
      floodRobRisk: 42,
      extremeRainfall: 340,
      airQualityISPU: 65,
      wastePollutionScore: 48,
      populationExposureDensity: 3360
    },
    recovery: {
      healthcareAccessRadius: 1.8,
      ktbPreparednessScore: 75,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 18.5, // PRPP & Hutan Mangrove
      infrastructureReadiness: 72,
      povertyVulnerabilityRate: 9.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-PERKIM-01', 'SRC-BPBD-01']
  },
  {
    id: '3374-pedurungan-kidul',
    name: 'Pedurungan Kidul',
    kecamatan: 'Pedurungan',
    coordinates: [-7.0010, 110.4650],
    population: 22400,
    areaKm2: 2.80,
    pressure: {
      floodRobRisk: 15, // Low flood
      extremeRainfall: 320,
      airQualityISPU: 68,
      wastePollutionScore: 52,
      populationExposureDensity: 8000
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 65,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 14.2,
      infrastructureReadiness: 80,
      povertyVulnerabilityRate: 8.5
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-BMKG-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kedungmundu',
    name: 'Kedungmundu',
    kecamatan: 'Tembalang',
    coordinates: [-7.0285, 110.4560],
    population: 21500,
    areaKm2: 3.10,
    pressure: {
      floodRobRisk: 10, // Genangan lokal ringan di jalan saluran utama
      extremeRainfall: 330,
      airQualityISPU: 60,
      wastePollutionScore: 45,
      populationExposureDensity: 6935
    },
    recovery: {
      healthcareAccessRadius: 1.1, // Puskesmas Kedungmundu
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 16.5,
      infrastructureReadiness: 78,
      povertyVulnerabilityRate: 10.2
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BMKG-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-mugassari',
    name: 'Mugassari',
    kecamatan: 'Semarang Selatan',
    coordinates: [-6.9950, 110.4180],
    population: 11200,
    areaKm2: 1.20,
    pressure: {
      floodRobRisk: 5,
      extremeRainfall: 320,
      airQualityISPU: 58,
      wastePollutionScore: 40,
      populationExposureDensity: 9333
    },
    recovery: {
      healthcareAccessRadius: 0.5, // Puskesmas Pandanaran
      ktbPreparednessScore: 80,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 21.0, // Taman Indonesia Kaya & Lapangan Pancasila
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 6.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kauman',
    name: 'Kauman',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9750, 110.4220],
    population: 9800,
    areaKm2: 0.65,
    pressure: {
      floodRobRisk: 28, // Genangan drainase lokal Pasar Johar
      extremeRainfall: 350,
      airQualityISPU: 85, // Padat lalu lintas & komersial
      wastePollutionScore: 75,
      populationExposureDensity: 15076
    },
    recovery: {
      healthcareAccessRadius: 0.4,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 5.2, // RTH minim di pusat kota kuno
      infrastructureReadiness: 82,
      povertyVulnerabilityRate: 11.4
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-pandean-lamper',
    name: 'Pandean Lamper',
    kecamatan: 'Gayamsari',
    coordinates: [-6.9880, 110.4430],
    population: 16200,
    areaKm2: 1.15,
    pressure: {
      floodRobRisk: 52, // Rawan luapan Banjir Kanal Timur
      extremeRainfall: 360,
      airQualityISPU: 74,
      wastePollutionScore: 65,
      populationExposureDensity: 14086
    },
    recovery: {
      healthcareAccessRadius: 0.7,
      ktbPreparednessScore: 64,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 8.0,
      infrastructureReadiness: 70,
      povertyVulnerabilityRate: 15.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-DINKES-01']
  },
  {
    id: '3374-terboyo-wetan',
    name: 'Terboyo Wetan',
    kecamatan: 'Genuk',
    coordinates: [-6.9540, 110.4680],
    population: 8900,
    areaKm2: 3.80,
    pressure: {
      floodRobRisk: 85, // Rob parah & kawasan industri
      extremeRainfall: 400,
      airQualityISPU: 98, // ISPU tinggi dekat terminal & industri
      wastePollutionScore: 80,
      populationExposureDensity: 2342
    },
    recovery: {
      healthcareAccessRadius: 2.8,
      ktbPreparednessScore: 48,
      emergencyResponseTimeMinutes: 26,
      greenSpaceRatio: 4.5,
      infrastructureReadiness: 42,
      povertyVulnerabilityRate: 26.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BMKG-01']
  },
  {
    id: '3374-candi',
    name: 'Candi',
    kecamatan: 'Candisari',
    coordinates: [-7.0120, 110.4250],
    population: 14300,
    areaKm2: 1.85,
    pressure: {
      floodRobRisk: 0, // Bebas rob, perbukitan tengah
      extremeRainfall: 340,
      airQualityISPU: 52,
      wastePollutionScore: 38,
      populationExposureDensity: 7729
    },
    recovery: {
      healthcareAccessRadius: 0.9,
      ktbPreparednessScore: 76,
      emergencyResponseTimeMinutes: 14,
      greenSpaceRatio: 22.4, // Vegetasi bukit & RTH
      infrastructureReadiness: 80,
      povertyVulnerabilityRate: 8.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BMKG-01', 'SRC-BPS-01']
  },
  {
    id: '3374-srondol-kulon',
    name: 'Srondol Kulon',
    kecamatan: 'Banyumanik',
    coordinates: [-7.0620, 110.4150],
    population: 23100,
    areaKm2: 4.20,
    pressure: {
      floodRobRisk: 0, // Semarang Atas, lereng sejuk
      extremeRainfall: 320,
      airQualityISPU: 48,
      wastePollutionScore: 32,
      populationExposureDensity: 5500
    },
    recovery: {
      healthcareAccessRadius: 0.8, // RS Hermina & Puskesmas
      ktbPreparednessScore: 84,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 28.5,
      infrastructureReadiness: 86,
      povertyVulnerabilityRate: 6.2
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kandri',
    name: 'Kandri',
    kecamatan: 'Gunungpati',
    coordinates: [-7.0380, 110.3620],
    population: 6800,
    areaKm2: 5.40,
    pressure: {
      floodRobRisk: 0, // Waduk Jatibarang, perbukitan
      extremeRainfall: 330,
      airQualityISPU: 38, // Udara bersih desa wisata
      wastePollutionScore: 30,
      populationExposureDensity: 1259
    },
    recovery: {
      healthcareAccessRadius: 2.8,
      ktbPreparednessScore: 60,
      emergencyResponseTimeMinutes: 24,
      greenSpaceRatio: 45.0, // RTH & hutan lindung tinggi
      infrastructureReadiness: 68,
      povertyVulnerabilityRate: 14.5
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-PERKIM-01']
  },
  {
    id: '3374-sekaran',
    name: 'Sekaran',
    kecamatan: 'Gunungpati',
    coordinates: [-7.0490, 110.4080],
    population: 19800,
    areaKm2: 5.10,
    pressure: {
      floodRobRisk: 0, // Hilly area, zero flood
      extremeRainfall: 310,
      airQualityISPU: 42, // Good air quality
      wastePollutionScore: 35,
      populationExposureDensity: 3880
    },
    recovery: {
      healthcareAccessRadius: 1.5,
      ktbPreparednessScore: 82, // High KTB UNNES area
      emergencyResponseTimeMinutes: 22,
      greenSpaceRatio: 32.5, // High RTH / Hutan Kampus
      infrastructureReadiness: 85,
      povertyVulnerabilityRate: 11.0
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-PERKIM-01', 'SRC-BPS-01']
  },
  {
    id: '3374-mijen-pesantren',
    name: 'Pesantren',
    kecamatan: 'Mijen',
    coordinates: [-7.0620, 110.3250],
    population: 9400,
    areaKm2: 6.80,
    pressure: {
      floodRobRisk: 0,
      extremeRainfall: 290,
      airQualityISPU: 38,
      wastePollutionScore: 28,
      populationExposureDensity: 1380
    },
    recovery: {
      healthcareAccessRadius: 2.1,
      ktbPreparednessScore: 78,
      emergencyResponseTimeMinutes: 25,
      greenSpaceRatio: 42.0, // Resapan air tinggi
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 7.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-PERKIM-01', 'SRC-BPS-01']
  },
  {
    id: '3374-srabag-gap-area',
    name: 'Mangunharjo (Hulu)',
    kecamatan: 'Tugu',
    coordinates: [-6.9650, 110.3150],
    population: 7200,
    areaKm2: 4.10,
    pressure: {
      floodRobRisk: 35,
      extremeRainfall: null, // DATA GAP (Station offline)
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 58,
      populationExposureDensity: 1750
    },
    recovery: {
      healthcareAccessRadius: 3.8,
      ktbPreparednessScore: null, // DATA GAP
      emergencyResponseTimeMinutes: 32,
      greenSpaceRatio: 22.0,
      infrastructureReadiness: 40,
      povertyVulnerabilityRate: 18.2
    },
    confidence: 'INSUFFICIENT',
    dataGaps: ['Curah Hujan Stasiun Tugu', 'ISPU Stasiun Tugu', 'Status KTB BPBD'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPS-01']
  },
  {
    id: '3374-panggung-lor',
    name: 'Panggung Lor',
    kecamatan: 'Semarang Utara',
    coordinates: [-6.9595, 110.4020],
    population: 14200,
    areaKm2: 1.85,
    pressure: {
      floodRobRisk: 55, // Genangan rob kawasan polder
      extremeRainfall: 370,
      airQualityISPU: 74,
      wastePollutionScore: 60,
      populationExposureDensity: 7675
    },
    recovery: {
      healthcareAccessRadius: 1.0,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 14,
      greenSpaceRatio: 12.0,
      infrastructureReadiness: 65,
      povertyVulnerabilityRate: 11.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-krapyak',
    name: 'Krapyak',
    kecamatan: 'Semarang Barat',
    coordinates: [-6.9830, 110.3720],
    population: 18600,
    areaKm2: 2.60,
    pressure: {
      floodRobRisk: 25,
      extremeRainfall: 340,
      airQualityISPU: 80, // Koridor Pantura & Arteri
      wastePollutionScore: 55,
      populationExposureDensity: 7153
    },
    recovery: {
      healthcareAccessRadius: 1.2,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 15.5,
      infrastructureReadiness: 78,
      povertyVulnerabilityRate: 8.9
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-BPS-01']
  },
  {
    id: '3374-mangkang-wetan',
    name: 'Mangkang Wetan',
    kecamatan: 'Tugu',
    coordinates: [-6.9680, 110.3010],
    population: 11800,
    areaKm2: 4.50,
    pressure: {
      floodRobRisk: 75, // Luapan DAS Beringin & Rob
      extremeRainfall: 390,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 65,
      populationExposureDensity: 2622
    },
    recovery: {
      healthcareAccessRadius: 2.2,
      ktbPreparednessScore: 58,
      emergencyResponseTimeMinutes: 25,
      greenSpaceRatio: 18.0,
      infrastructureReadiness: 52,
      povertyVulnerabilityRate: 18.5
    },
    confidence: 'MEDIUM',
    dataGaps: ['Telemetri ISPU Stasiun Mangkang'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-sampangan',
    name: 'Sampangan',
    kecamatan: 'Gajahmungkur',
    coordinates: [-7.0120, 110.3950],
    population: 20100,
    areaKm2: 2.30,
    pressure: {
      floodRobRisk: 10,
      extremeRainfall: 330,
      airQualityISPU: 55,
      wastePollutionScore: 42,
      populationExposureDensity: 8739
    },
    recovery: {
      healthcareAccessRadius: 0.7,
      ktbPreparednessScore: 80,
      emergencyResponseTimeMinutes: 13,
      greenSpaceRatio: 22.0,
      infrastructureReadiness: 82,
      povertyVulnerabilityRate: 7.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-sendangmulyo',
    name: 'Sendangmulyo',
    kecamatan: 'Tembalang',
    coordinates: [-7.0410, 110.4680],
    population: 38500,
    areaKm2: 4.80,
    pressure: {
      floodRobRisk: 18,
      extremeRainfall: 340,
      airQualityISPU: 62,
      wastePollutionScore: 58,
      populationExposureDensity: 8020
    },
    recovery: {
      healthcareAccessRadius: 1.1,
      ktbPreparednessScore: 66,
      emergencyResponseTimeMinutes: 18,
      greenSpaceRatio: 14.8,
      infrastructureReadiness: 74,
      povertyVulnerabilityRate: 12.1
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-karangrejo',
    name: 'Karangrejo',
    kecamatan: 'Gajahmungkur',
    coordinates: [-7.0220, 110.4150],
    population: 10500,
    areaKm2: 1.65,
    pressure: {
      floodRobRisk: 0,
      extremeRainfall: 325,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 35,
      populationExposureDensity: 6363
    },
    recovery: {
      healthcareAccessRadius: 1.4,
      ktbPreparednessScore: 74,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 26.0,
      infrastructureReadiness: 80,
      povertyVulnerabilityRate: 6.5
    },
    confidence: 'MEDIUM',
    dataGaps: ['Kualitas Udara ISPU Gajahmungkur'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-banyumanik',
    name: 'Banyumanik',
    kecamatan: 'Banyumanik',
    coordinates: [-7.0720, 110.4280],
    population: 26400,
    areaKm2: 3.90,
    pressure: {
      floodRobRisk: 0,
      extremeRainfall: 310,
      airQualityISPU: 45,
      wastePollutionScore: 36,
      populationExposureDensity: 6769
    },
    recovery: {
      healthcareAccessRadius: 0.6,
      ktbPreparednessScore: 85,
      emergencyResponseTimeMinutes: 11,
      greenSpaceRatio: 24.5,
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 5.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-gayamsari',
    name: 'Gayamsari',
    kecamatan: 'Gayamsari',
    coordinates: [-6.9820, 110.4510],
    population: 13700,
    areaKm2: 1.25,
    pressure: {
      floodRobRisk: 48, // Limpasan Banjir Kanal Timur
      extremeRainfall: 365,
      airQualityISPU: 76,
      wastePollutionScore: 64,
      populationExposureDensity: 10960
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 68,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 9.5,
      infrastructureReadiness: 72,
      povertyVulnerabilityRate: 14.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-DINKES-01']
  },
  {
    id: '3374-kranggan',
    name: 'Kranggan',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9780, 110.4280],
    population: 7400,
    areaKm2: 0.52,
    pressure: {
      floodRobRisk: 32,
      extremeRainfall: 350,
      airQualityISPU: 88,
      wastePollutionScore: 78,
      populationExposureDensity: 14230
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 13,
      greenSpaceRatio: 4.8,
      infrastructureReadiness: 84,
      povertyVulnerabilityRate: 9.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPS-01']
  },
  {
    id: '3374-meteseh',
    name: 'Meteseh',
    kecamatan: 'Tembalang',
    coordinates: [-7.0580, 110.4810],
    population: 27800,
    areaKm2: 6.20,
    pressure: {
      floodRobRisk: 68, // Banjir Bandang DAS Penggaron (Dinar Indah)
      extremeRainfall: 360,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 50,
      populationExposureDensity: 4483
    },
    recovery: {
      healthcareAccessRadius: 2.1,
      ktbPreparednessScore: 55,
      emergencyResponseTimeMinutes: 24,
      greenSpaceRatio: 28.0,
      infrastructureReadiness: 58,
      povertyVulnerabilityRate: 13.2
    },
    confidence: 'INSUFFICIENT',
    dataGaps: ['Telemetri ISPU Meteseh', 'Sensor Debit Air Sungai Penggaron'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-mangkang-kulon',
    name: 'Mangkang Kulon',
    kecamatan: 'Tugu',
    coordinates: [-6.9650, 110.2880],
    population: 9800,
    areaKm2: 3.85,
    pressure: {
      floodRobRisk: 82, // Risiko tinggi rob pantai Tugu & luapan sungai
      extremeRainfall: 385,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 68,
      populationExposureDensity: 2545
    },
    recovery: {
      healthcareAccessRadius: 2.4,
      ktbPreparednessScore: 62,
      emergencyResponseTimeMinutes: 26,
      greenSpaceRatio: 21.0,
      infrastructureReadiness: 50,
      povertyVulnerabilityRate: 19.2
    },
    confidence: 'MEDIUM',
    dataGaps: ['Sensor Telemetri ISPU Mangkang Kulon', 'Tinggisuka Rob Telemetri Pantai'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-krobokan',
    name: 'Krobokan',
    kecamatan: 'Semarang Barat',
    coordinates: [-6.9680, 110.3920],
    population: 12500,
    areaKm2: 1.10,
    pressure: {
      floodRobRisk: 52, // Genangan limpatan Banjir Kanal Barat
      extremeRainfall: 360,
      airQualityISPU: 78,
      wastePollutionScore: 62,
      populationExposureDensity: 11363
    },
    recovery: {
      healthcareAccessRadius: 0.9,
      ktbPreparednessScore: 71,
      emergencyResponseTimeMinutes: 14,
      greenSpaceRatio: 10.2,
      infrastructureReadiness: 72,
      povertyVulnerabilityRate: 11.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-SIGAB-01', 'SRC-BPS-01']
  },
  {
    id: '3374-muktiharjo-kidul',
    name: 'Muktiharjo Kidul',
    kecamatan: 'Pedurungan',
    coordinates: [-6.9850, 110.4620],
    population: 29400,
    areaKm2: 2.80,
    pressure: {
      floodRobRisk: 72, // Titik rawan genangan banjir Semarang Timur
      extremeRainfall: 375,
      airQualityISPU: 70,
      wastePollutionScore: 72,
      populationExposureDensity: 10500
    },
    recovery: {
      healthcareAccessRadius: 1.3,
      ktbPreparednessScore: 60,
      emergencyResponseTimeMinutes: 20,
      greenSpaceRatio: 8.4,
      infrastructureReadiness: 58,
      povertyVulnerabilityRate: 15.6
    },
    confidence: 'HIGH',
    dataGaps: ['Kapasitas Pompa Air Muktiharjo Live Feed'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-[#PU-01]', 'SRC-BPS-01']
  },
  {
    id: '3374-pleburan',
    name: 'Pleburan',
    kecamatan: 'Semarang Selatan',
    coordinates: [-6.9950, 110.4220],
    population: 11200,
    areaKm2: 0.88,
    pressure: {
      floodRobRisk: 15,
      extremeRainfall: 335,
      airQualityISPU: 82, // Kawasan kampus & lalu lintas padat
      wastePollutionScore: 48,
      populationExposureDensity: 12727
    },
    recovery: {
      healthcareAccessRadius: 0.4,
      ktbPreparednessScore: 84,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 18.5,
      infrastructureReadiness: 90,
      povertyVulnerabilityRate: 5.2
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-sukorejo',
    name: 'Sukorejo',
    kecamatan: 'Gunungpati',
    coordinates: [-7.0280, 110.3810],
    population: 15800,
    areaKm2: 3.40,
    pressure: {
      floodRobRisk: 5,
      extremeRainfall: 320,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 38,
      populationExposureDensity: 4647
    },
    recovery: {
      healthcareAccessRadius: 1.8,
      ktbPreparednessScore: 76,
      emergencyResponseTimeMinutes: 19,
      greenSpaceRatio: 32.5,
      infrastructureReadiness: 72,
      povertyVulnerabilityRate: 10.4
    },
    confidence: 'MEDIUM',
    dataGaps: ['Telemetri ISPU Gunungpati Sukorejo'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kalipancur',
    name: 'Kalipancur',
    kecamatan: 'Ngaliyan',
    coordinates: [-6.9980, 110.3620],
    population: 22100,
    areaKm2: 2.95,
    pressure: {
      floodRobRisk: 22,
      extremeRainfall: 345,
      airQualityISPU: 65,
      wastePollutionScore: 50,
      populationExposureDensity: 7491
    },
    recovery: {
      healthcareAccessRadius: 1.1,
      ktbPreparednessScore: 73,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 19.0,
      infrastructureReadiness: 76,
      povertyVulnerabilityRate: 8.7
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-pedurungan-tengah',
    name: 'Pedurungan Tengah',
    kecamatan: 'Pedurungan',
    coordinates: [-6.9920, 110.4720],
    population: 21500,
    areaKm2: 2.10,
    pressure: {
      floodRobRisk: 40,
      extremeRainfall: 355,
      airQualityISPU: 74,
      wastePollutionScore: 58,
      populationExposureDensity: 10238
    },
    recovery: {
      healthcareAccessRadius: 0.9,
      ktbPreparednessScore: 68,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 11.5,
      infrastructureReadiness: 78,
      povertyVulnerabilityRate: 11.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-rejosari',
    name: 'Rejosari',
    kecamatan: 'Semarang Timur',
    coordinates: [-6.9790, 110.4410],
    population: 16400,
    areaKm2: 1.15,
    pressure: {
      floodRobRisk: 45,
      extremeRainfall: 360,
      airQualityISPU: 80,
      wastePollutionScore: 66,
      populationExposureDensity: 14260
    },
    recovery: {
      healthcareAccessRadius: 0.6,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 7.2,
      infrastructureReadiness: 80,
      povertyVulnerabilityRate: 12.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-gajahmungkur',
    name: 'Gajahmungkur',
    kecamatan: 'Gajahmungkur',
    coordinates: [-7.0160, 110.4080],
    population: 12800,
    areaKm2: 1.75,
    pressure: {
      floodRobRisk: 5,
      extremeRainfall: 330,
      airQualityISPU: 58,
      wastePollutionScore: 40,
      populationExposureDensity: 7314
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 82,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 25.0,
      infrastructureReadiness: 86,
      povertyVulnerabilityRate: 6.2
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-BPS-01']
  },
  {
    id: '3374-jatirejo',
    name: 'Jatirejo',
    kecamatan: 'Gunungpati',
    coordinates: [-7.0420, 110.3550],
    population: 6200,
    areaKm2: 4.10,
    pressure: {
      floodRobRisk: 0,
      extremeRainfall: 315,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 30,
      populationExposureDensity: 1512
    },
    recovery: {
      healthcareAccessRadius: 2.8,
      ktbPreparednessScore: 65,
      emergencyResponseTimeMinutes: 28,
      greenSpaceRatio: 42.0,
      infrastructureReadiness: 60,
      povertyVulnerabilityRate: 14.1
    },
    confidence: 'MEDIUM',
    dataGaps: ['Kualitas Udara ISPU Jatirejo', 'Sensor Kebawaan AirDAS Garang'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bugangan',
    name: 'Bugangan',
    kecamatan: 'Semarang Timur',
    coordinates: [-6.9740, 110.4350],
    population: 14200,
    areaKm2: 0.95,
    pressure: {
      floodRobRisk: 58,
      extremeRainfall: 365,
      airQualityISPU: 76,
      wastePollutionScore: 65,
      populationExposureDensity: 14947
    },
    recovery: {
      healthcareAccessRadius: 0.7,
      ktbPreparednessScore: 69,
      emergencyResponseTimeMinutes: 13,
      greenSpaceRatio: 6.8,
      infrastructureReadiness: 74,
      povertyVulnerabilityRate: 13.4
    },
    confidence: 'HIGH',
    dataGaps: ['Kapasitas Debit Pompa Kali Semarang Bugangan'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kuningan',
    name: 'Kuningan',
    kecamatan: 'Semarang Utara',
    coordinates: [-6.9600, 110.4180],
    population: 18600,
    areaKm2: 1.25,
    pressure: {
      floodRobRisk: 88, // Sangat tinggi rob utara
      extremeRainfall: 390,
      airQualityISPU: 82,
      wastePollutionScore: 78,
      populationExposureDensity: 14880
    },
    recovery: {
      healthcareAccessRadius: 1.1,
      ktbPreparednessScore: 64,
      emergencyResponseTimeMinutes: 22,
      greenSpaceRatio: 5.2,
      infrastructureReadiness: 52,
      povertyVulnerabilityRate: 21.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-DLH-01', 'SRC-BPS-01']
  },
  {
    id: '3374-muktiharjo-lor',
    name: 'Muktiharjo Lor',
    kecamatan: 'Genuk',
    coordinates: [-6.9680, 110.4650],
    population: 24300,
    areaKm2: 3.10,
    pressure: {
      floodRobRisk: 85, // Genangan kritis Kali Tenggang & Genuk
      extremeRainfall: 388,
      airQualityISPU: 75,
      wastePollutionScore: 74,
      populationExposureDensity: 7838
    },
    recovery: {
      healthcareAccessRadius: 1.8,
      ktbPreparednessScore: 58,
      emergencyResponseTimeMinutes: 24,
      greenSpaceRatio: 9.1,
      infrastructureReadiness: 48,
      povertyVulnerabilityRate: 18.9
    },
    confidence: 'HIGH',
    dataGaps: ['Telemetri ISPU Genuk Muktiharjo Lor'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-[#PU-01]', 'SRC-BPS-01']
  },
  {
    id: '3374-pandean',
    name: 'Pandean',
    kecamatan: 'Candisari',
    coordinates: [-7.0010, 110.4350],
    population: 11800,
    areaKm2: 1.05,
    pressure: {
      floodRobRisk: 10,
      extremeRainfall: 340,
      airQualityISPU: 62,
      wastePollutionScore: 42,
      populationExposureDensity: 11238
    },
    recovery: {
      healthcareAccessRadius: 0.6,
      ktbPreparednessScore: 80,
      emergencyResponseTimeMinutes: 11,
      greenSpaceRatio: 16.2,
      infrastructureReadiness: 84,
      povertyVulnerabilityRate: 7.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-jatibarang',
    name: 'Jatibarang',
    kecamatan: 'Mijen',
    coordinates: [-7.0350, 110.3320],
    population: 7900,
    areaKm2: 5.20,
    pressure: {
      floodRobRisk: 5,
      extremeRainfall: 310,
      airQualityISPU: 88, // Dampak pencemaran udara kawasan TPA Jatibarang
      wastePollutionScore: 85, // Isu TPA Sampah
      populationExposureDensity: 1519
    },
    recovery: {
      healthcareAccessRadius: 3.1,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 25,
      greenSpaceRatio: 38.0,
      infrastructureReadiness: 65,
      povertyVulnerabilityRate: 15.2
    },
    confidence: 'HIGH',
    dataGaps: ['Sensor Gas Metana & ISPU Realtime TPA Jatibarang'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-purwodinatan',
    name: 'Purwodinatan',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9710, 110.4280],
    population: 9500,
    areaKm2: 0.72,
    pressure: {
      floodRobRisk: 42,
      extremeRainfall: 350,
      airQualityISPU: 84, // Kawasan emisi pasar Johar & Kota Lama
      wastePollutionScore: 70,
      populationExposureDensity: 13194
    },
    recovery: {
      healthcareAccessRadius: 0.4,
      ktbPreparednessScore: 78,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 8.0,
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 9.4
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-karangayu',
    name: 'Karangayu',
    kecamatan: 'Semarang Barat',
    coordinates: [-6.9730, 110.3980],
    population: 17200,
    areaKm2: 1.35,
    pressure: {
      floodRobRisk: 48,
      extremeRainfall: 355,
      airQualityISPU: 77,
      wastePollutionScore: 60,
      populationExposureDensity: 12740
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 74,
      emergencyResponseTimeMinutes: 13,
      greenSpaceRatio: 11.0,
      infrastructureReadiness: 80,
      povertyVulnerabilityRate: 10.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-SIGAB-01', 'SRC-BPS-01']
  },
  {
    id: '3374-jerakah',
    name: 'Jerakah',
    kecamatan: 'Tugu',
    coordinates: [-6.9780, 110.3580],
    population: 13400,
    areaKm2: 2.60,
    pressure: {
      floodRobRisk: 55,
      extremeRainfall: 360,
      airQualityISPU: 79, // Jalur Pantura Tugu
      wastePollutionScore: 58,
      populationExposureDensity: 5153
    },
    recovery: {
      healthcareAccessRadius: 1.5,
      ktbPreparednessScore: 66,
      emergencyResponseTimeMinutes: 18,
      greenSpaceRatio: 17.5,
      infrastructureReadiness: 70,
      povertyVulnerabilityRate: 14.8
    },
    confidence: 'HIGH',
    dataGaps: ['Telemetri ISPU Pantura Jerakah'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-pedurungan-lor',
    name: 'Pedurungan Lor',
    kecamatan: 'Pedurungan',
    coordinates: [-6.9810, 110.4780],
    population: 18900,
    areaKm2: 2.25,
    pressure: {
      floodRobRisk: 35,
      extremeRainfall: 350,
      airQualityISPU: 68,
      wastePollutionScore: 52,
      populationExposureDensity: 8400
    },
    recovery: {
      healthcareAccessRadius: 1.0,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 13.8,
      infrastructureReadiness: 78,
      povertyVulnerabilityRate: 9.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-penggaron-kidul',
    name: 'Penggaron Kidul',
    kecamatan: 'Pedurungan',
    coordinates: [-7.0020, 110.4850],
    population: 16500,
    areaKm2: 2.70,
    pressure: {
      floodRobRisk: 38,
      extremeRainfall: 355,
      airQualityISPU: 71,
      wastePollutionScore: 56,
      populationExposureDensity: 6111
    },
    recovery: {
      healthcareAccessRadius: 1.2,
      ktbPreparednessScore: 68,
      emergencyResponseTimeMinutes: 17,
      greenSpaceRatio: 15.0,
      infrastructureReadiness: 75,
      povertyVulnerabilityRate: 12.2
    },
    confidence: 'HIGH',
    dataGaps: ['Sensor Debit Sungai Penggaron Kidul'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bangetayu-wetan',
    name: 'Bangetayu Wetan',
    kecamatan: 'Genuk',
    coordinates: [-6.9620, 110.4750],
    population: 22800,
    areaKm2: 2.85,
    pressure: {
      floodRobRisk: 80,
      extremeRainfall: 380,
      airQualityISPU: 73,
      wastePollutionScore: 71,
      populationExposureDensity: 8000
    },
    recovery: {
      healthcareAccessRadius: 1.6,
      ktbPreparednessScore: 62,
      emergencyResponseTimeMinutes: 22,
      greenSpaceRatio: 10.4,
      infrastructureReadiness: 54,
      povertyVulnerabilityRate: 17.5
    },
    confidence: 'HIGH',
    dataGaps: ['Telemetri Stasiun Pompa Bangetayu'],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bangetayu-kulon',
    name: 'Bangetayu Kulon',
    kecamatan: 'Genuk',
    coordinates: [-6.9650, 110.4710],
    population: 26500,
    areaKm2: 3.05,
    pressure: {
      floodRobRisk: 78,
      extremeRainfall: 375,
      airQualityISPU: 72,
      wastePollutionScore: 69,
      populationExposureDensity: 8688
    },
    recovery: {
      healthcareAccessRadius: 1.4,
      ktbPreparednessScore: 64,
      emergencyResponseTimeMinutes: 20,
      greenSpaceRatio: 11.2,
      infrastructureReadiness: 58,
      povertyVulnerabilityRate: 16.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-BPS-01']
  },
  {
    id: '3374-kaligawe',
    name: 'Kaligawe',
    kecamatan: 'Gayamsari',
    coordinates: [-6.9610, 110.4480],
    population: 15900,
    areaKm2: 1.45,
    pressure: {
      floodRobRisk: 92, // Genangan rob kritis Pantura Kaligawe
      extremeRainfall: 395,
      airQualityISPU: 86, // Emisi lalu lintas jalur berat Pantura
      wastePollutionScore: 76,
      populationExposureDensity: 10965
    },
    recovery: {
      healthcareAccessRadius: 0.9,
      ktbPreparednessScore: 60,
      emergencyResponseTimeMinutes: 25,
      greenSpaceRatio: 4.8,
      infrastructureReadiness: 45,
      povertyVulnerabilityRate: 22.1
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DLH-01', 'SRC-[#PU-01]', 'SRC-BPS-01']
  },
  {
    id: '3374-panggung-kidul',
    name: 'Panggung Kidul',
    kecamatan: 'Semarang Utara',
    coordinates: [-6.9650, 110.4050],
    population: 13100,
    areaKm2: 0.98,
    pressure: {
      floodRobRisk: 62,
      extremeRainfall: 365,
      airQualityISPU: 78,
      wastePollutionScore: 64,
      populationExposureDensity: 13367
    },
    recovery: {
      healthcareAccessRadius: 0.7,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 14,
      greenSpaceRatio: 8.5,
      infrastructureReadiness: 73,
      povertyVulnerabilityRate: 12.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-srondol-wetan',
    name: 'Srondol Wetan',
    kecamatan: 'Banyumanik',
    coordinates: [-7.0580, 110.4180],
    population: 24100,
    areaKm2: 3.12,
    pressure: {
      floodRobRisk: 8,
      extremeRainfall: 325,
      airQualityISPU: 58,
      wastePollutionScore: 42,
      populationExposureDensity: 7724
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 82,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 28.4,
      infrastructureReadiness: 86,
      povertyVulnerabilityRate: 6.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-pudakpayung',
    name: 'Pudakpayung',
    kecamatan: 'Banyumanik',
    coordinates: [-7.0850, 110.4120],
    population: 28900,
    areaKm2: 4.85,
    pressure: {
      floodRobRisk: 5,
      extremeRainfall: 315,
      airQualityISPU: 52,
      wastePollutionScore: 38,
      populationExposureDensity: 5958
    },
    recovery: {
      healthcareAccessRadius: 1.5,
      ktbPreparednessScore: 85,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 35.2,
      infrastructureReadiness: 82,
      povertyVulnerabilityRate: 7.2
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BMKG-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bambankerep',
    name: 'Bambankerep',
    kecamatan: 'Ngaliyan',
    coordinates: [-6.9910, 110.3450],
    population: 9400,
    areaKm2: 3.60,
    pressure: {
      floodRobRisk: 12,
      extremeRainfall: 335,
      airQualityISPU: null, // DATA GAP
      wastePollutionScore: 44,
      populationExposureDensity: 2611
    },
    recovery: {
      healthcareAccessRadius: 2.1,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 20,
      greenSpaceRatio: 31.0,
      infrastructureReadiness: 68,
      povertyVulnerabilityRate: 11.4
    },
    confidence: 'MEDIUM',
    dataGaps: ['Telemetri Stasiun Kualitas Udara ISPU Bambankerep'],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-ngaliyan',
    name: 'Ngaliyan',
    kecamatan: 'Ngaliyan',
    coordinates: [-6.9850, 110.3520],
    population: 27800,
    areaKm2: 3.45,
    pressure: {
      floodRobRisk: 18,
      extremeRainfall: 340,
      airQualityISPU: 68,
      wastePollutionScore: 50,
      populationExposureDensity: 8057
    },
    recovery: {
      healthcareAccessRadius: 0.6,
      ktbPreparednessScore: 78,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 22.5,
      infrastructureReadiness: 84,
      povertyVulnerabilityRate: 8.1
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-lempongsari',
    name: 'Lempongsari',
    kecamatan: 'Gajahmungkur',
    coordinates: [-6.9980, 110.4150],
    population: 8900,
    areaKm2: 0.82,
    pressure: {
      floodRobRisk: 10,
      extremeRainfall: 335,
      airQualityISPU: 60,
      wastePollutionScore: 41,
      populationExposureDensity: 10853
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 84,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 21.0,
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 5.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bendan-duwur',
    name: 'Bendan Duwur',
    kecamatan: 'Gajahmungkur',
    coordinates: [-7.0120, 110.4020],
    population: 10500,
    areaKm2: 1.65,
    pressure: {
      floodRobRisk: 15,
      extremeRainfall: 330,
      airQualityISPU: 56,
      wastePollutionScore: 43,
      populationExposureDensity: 6363
    },
    recovery: {
      healthcareAccessRadius: 1.0,
      ktbPreparednessScore: 80,
      emergencyResponseTimeMinutes: 13,
      greenSpaceRatio: 26.5,
      infrastructureReadiness: 82,
      povertyVulnerabilityRate: 7.0
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bendan-ngisor',
    name: 'Bendan Ngisor',
    kecamatan: 'Gajahmungkur',
    coordinates: [-7.0050, 110.4080],
    population: 8400,
    areaKm2: 1.10,
    pressure: {
      floodRobRisk: 12,
      extremeRainfall: 330,
      airQualityISPU: 58,
      wastePollutionScore: 42,
      populationExposureDensity: 7636
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 82,
      emergencyResponseTimeMinutes: 12,
      greenSpaceRatio: 24.0,
      infrastructureReadiness: 85,
      povertyVulnerabilityRate: 6.2
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-petompon',
    name: 'Petompon',
    kecamatan: 'Gajahmungkur',
    coordinates: [-6.9920, 110.4100],
    population: 9800,
    areaKm2: 0.75,
    pressure: {
      floodRobRisk: 15,
      extremeRainfall: 340,
      airQualityISPU: 62,
      wastePollutionScore: 45,
      populationExposureDensity: 13066
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 84,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 18.5,
      infrastructureReadiness: 86,
      povertyVulnerabilityRate: 5.9
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-miroto',
    name: 'Miroto',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9830, 110.4220],
    population: 8100,
    areaKm2: 0.65,
    pressure: {
      floodRobRisk: 30,
      extremeRainfall: 345,
      airQualityISPU: 74,
      wastePollutionScore: 58,
      populationExposureDensity: 12461
    },
    recovery: {
      healthcareAccessRadius: 0.4,
      ktbPreparednessScore: 80,
      emergencyResponseTimeMinutes: 9,
      greenSpaceRatio: 12.0,
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 8.5
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-brumbungan',
    name: 'Brumbungan',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9800, 110.4300],
    population: 7500,
    areaKm2: 0.58,
    pressure: {
      floodRobRisk: 35,
      extremeRainfall: 350,
      airQualityISPU: 76,
      wastePollutionScore: 62,
      populationExposureDensity: 12931
    },
    recovery: {
      healthcareAccessRadius: 0.4,
      ktbPreparednessScore: 78,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 10.5,
      infrastructureReadiness: 87,
      povertyVulnerabilityRate: 9.1
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-SIGAB-01', 'SRC-BPS-01']
  },
  {
    id: '3374-jagalan',
    name: 'Jagalan',
    kecamatan: 'Semarang Tengah',
    coordinates: [-6.9780, 110.4320],
    population: 6900,
    areaKm2: 0.48,
    pressure: {
      floodRobRisk: 40,
      extremeRainfall: 355,
      airQualityISPU: 78,
      wastePollutionScore: 65,
      populationExposureDensity: 14375
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 76,
      emergencyResponseTimeMinutes: 11,
      greenSpaceRatio: 9.2,
      infrastructureReadiness: 84,
      povertyVulnerabilityRate: 10.5
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-karangturi',
    name: 'Karangturi',
    kecamatan: 'Semarang Timur',
    coordinates: [-6.9850, 110.4380],
    population: 8700,
    areaKm2: 0.62,
    pressure: {
      floodRobRisk: 38,
      extremeRainfall: 350,
      airQualityISPU: 72,
      wastePollutionScore: 60,
      populationExposureDensity: 14032
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 78,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 11.0,
      infrastructureReadiness: 85,
      povertyVulnerabilityRate: 9.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-tlogosari-kulon',
    name: 'Tlogosari Kulon',
    kecamatan: 'Pedurungan',
    coordinates: [-6.9760, 110.4600],
    population: 34500,
    areaKm2: 2.80,
    pressure: {
      floodRobRisk: 65, // Kawasan genangan banjir rutin
      extremeRainfall: 370,
      airQualityISPU: 70,
      wastePollutionScore: 68,
      populationExposureDensity: 12321
    },
    recovery: {
      healthcareAccessRadius: 0.8,
      ktbPreparednessScore: 72,
      emergencyResponseTimeMinutes: 15,
      greenSpaceRatio: 12.5,
      infrastructureReadiness: 74,
      povertyVulnerabilityRate: 11.5
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-tlogosari-wetan',
    name: 'Tlogosari Wetan',
    kecamatan: 'Pedurungan',
    coordinates: [-6.9740, 110.4720],
    population: 19200,
    areaKm2: 1.95,
    pressure: {
      floodRobRisk: 58,
      extremeRainfall: 365,
      airQualityISPU: 68,
      wastePollutionScore: 64,
      populationExposureDensity: 9846
    },
    recovery: {
      healthcareAccessRadius: 1.1,
      ktbPreparednessScore: 70,
      emergencyResponseTimeMinutes: 16,
      greenSpaceRatio: 13.5,
      infrastructureReadiness: 76,
      povertyVulnerabilityRate: 10.8
    },
    confidence: 'HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-SIGAB-01', 'SRC-BPBD-01', 'SRC-BPS-01']
  },
  {
    id: '3374-bulusan',
    name: 'Bulusan',
    kecamatan: 'Tembalang',
    coordinates: [-7.0520, 110.4420],
    population: 16800,
    areaKm2: 2.40,
    pressure: {
      floodRobRisk: 6,
      extremeRainfall: 320,
      airQualityISPU: 54,
      wastePollutionScore: 40,
      populationExposureDensity: 7000
    },
    recovery: {
      healthcareAccessRadius: 0.7,
      ktbPreparednessScore: 84,
      emergencyResponseTimeMinutes: 11,
      greenSpaceRatio: 30.2,
      infrastructureReadiness: 88,
      povertyVulnerabilityRate: 5.4
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  },
  {
    id: '3374-tembalang',
    name: 'Tembalang',
    kecamatan: 'Tembalang',
    coordinates: [-7.0450, 110.4380],
    population: 21400,
    areaKm2: 2.75,
    pressure: {
      floodRobRisk: 8,
      extremeRainfall: 325,
      airQualityISPU: 56,
      wastePollutionScore: 45,
      populationExposureDensity: 7781
    },
    recovery: {
      healthcareAccessRadius: 0.5,
      ktbPreparednessScore: 86,
      emergencyResponseTimeMinutes: 10,
      greenSpaceRatio: 28.5,
      infrastructureReadiness: 90,
      povertyVulnerabilityRate: 4.8
    },
    confidence: 'VERY_HIGH',
    dataGaps: [],
    primarySourceIds: ['SRC-DLH-01', 'SRC-DINKES-01', 'SRC-BPS-01']
  }
];

export function enrichKelurahanData(k: KelurahanData): KelurahanData {
  const pop = k.population || 10000;
  const wasteScore = k.pressure.wastePollutionScore ?? 50;
  const floodRisk = k.pressure.floodRobRisk ?? 30;
  const ispu = k.pressure.airQualityISPU ?? 65;
  const greenRatio = k.recovery.greenSpaceRatio ?? 15;

  // Circular Economy Metrics
  const baseCapacity = Math.round((pop / 1000) * (0.45 + (100 - wasteScore) * 0.006) * 10) / 10;
  const bankSampahCapacity = k.circularEconomy?.bankSampahCapacity ?? Math.max(1.5, baseCapacity);
  
  const organicRate = k.circularEconomy?.organicRecyclingRate ?? Math.round(Math.min(80, Math.max(22, 78 - wasteScore * 0.5)));
  const tpaReduction = k.circularEconomy?.tpaWasteReductionTon ?? Math.round(bankSampahCapacity * (organicRate / 100) * 10) / 10;
  const compostingVal = k.circularEconomy?.compostingEconomicValue ?? Math.round(tpaReduction * 2.2 * 10) / 10; // Juta Rp/bulan

  // Eco-Health Metrics
  const ispaRisk = k.ecoHealth?.ispaDhfRiskScore ?? Math.round(Math.min(98, Math.max(12, floodRisk * 0.45 + wasteScore * 0.35 + (ispu - 35) * 0.2)));
  const greenHealthAccess = k.ecoHealth?.greenSpaceHealthAccess ?? Math.round(Math.min(48, greenRatio * 0.88) * 10) / 10;
  const ispaReduction = k.ecoHealth?.ispaReductionPotentialPercent ?? Math.round(Math.min(48, Math.max(15, 18 + (100 - ispaRisk) * 0.25)) * 10) / 10;

  return {
    ...k,
    pressure: {
      ...k.pressure,
      ispaDhfRiskScore: k.pressure.ispaDhfRiskScore ?? ispaRisk
    },
    recovery: {
      ...k.recovery,
      bankSampahCapacity,
      organicRecyclingRate: organicRate,
      compostingEconomicValue: compostingVal
    },
    circularEconomy: {
      bankSampahCapacity,
      organicRecyclingRate: organicRate,
      compostingEconomicValue: compostingVal,
      tpaWasteReductionTon: tpaReduction,
      ...k.circularEconomy
    },
    ecoHealth: {
      airQualityISPU: ispu,
      ispaDhfRiskScore: ispaRisk,
      greenSpaceHealthAccess: greenHealthAccess,
      ispaReductionPotentialPercent: ispaReduction,
      ...k.ecoHealth
    }
  };
}

export const SEMARANG_KELURAHAN_DATABASE: KelurahanData[] = RAW_SEMARANG_KELURAHAN_DATABASE.map(enrichKelurahanData);
