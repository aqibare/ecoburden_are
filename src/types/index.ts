/**
 * ECOBURDEN TypeScript Interfaces & Definitions
 * Focused on Semarang Environmental Resilience Intelligence
 */

export type AuthorityLevel = 'PRIMARY_OFFICIAL' | 'SECONDARY_OFFICIAL' | 'ACADEMIC' | 'OTHER';

export type DataStatus = 'VERIFIED' | 'PARTIAL' | 'STALE' | 'MISSING' | 'UNUSABLE';

export type ConfidenceLevel = 'VERY_HIGH' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INSUFFICIENT';

export interface SourceRecord {
  id: string;
  sourceName: string;
  organization: string;
  officialUrl: string;
  datasetName: string;
  variable: string;
  geographicCoverage: string;
  temporalCoverage: string;
  unit: string;
  frequency: string;
  lastVerified: string;
  sourceType: string;
  authorityLevel: AuthorityLevel;
  dataStatus: DataStatus;
  accessibility: string;
  notes?: string;
}

export interface DataQualityAudit {
  id: string;
  datasetId: string;
  authorityScore: number; // 0-25
  recencyScore: number; // 0-15
  geographicResolutionScore: number; // 0-15
  temporalResolutionScore: number; // 0-10
  completenessScore: number; // 0-10
  methodologyTransparencyScore: number; // 0-10
  accessibilityScore: number; // 0-5
  reproducibilityScore: number; // 0-10
  totalQualityScore: number; // 0-100
  auditNotes: string;
}

export interface CircularEconomyIndicator {
  bankSampahCapacity: number | null; // Kapasitas Bank Sampah Aktif (ton/bulan)
  organicRecyclingRate: number | null; // Rasio Daur Ulang Organik (%)
  compostingEconomicValue: number | null; // Nilai Ekonomi Komposting Kelurahan (Juta Rp/bulan)
  tpaWasteReductionTon: number | null; // Reduksi Beban TPA (ton/bulan)
}

export interface EcoHealthIndicator {
  airQualityISPU: number | null; // Indeks ISPU Air Quality
  ispaDhfRiskScore: number | null; // Tingkat Risiko ISPA/DHF akibat genangan (0-100)
  greenSpaceHealthAccess: number | null; // Akses Ruang Terbuka Hijau (RTH) Kesehatan (%)
  ispaReductionPotentialPercent: number | null; // Potensi Penurunan Kasus ISPA/DHF (%)
}

export interface PressureIndicator {
  floodRobRisk: number | null; // 0-100 or null if gap
  extremeRainfall: number | null; // mm/month or normalized 0-100
  airQualityISPU: number | null; // ISPU value
  wastePollutionScore: number | null; // 0-100
  populationExposureDensity: number | null; // jiwa/km²
  ispaDhfRiskScore?: number | null; // Tingkat Risiko ISPA/DHF akibat genangan
}

export interface RecoveryIndicator {
  healthcareAccessRadius: number | null; // km to nearest Puskesmas/hospital
  ktbPreparednessScore: number | null; // 0-100
  emergencyResponseTimeMinutes: number | null; // minutes
  greenSpaceRatio: number | null; // % area
  infrastructureReadiness: number | null; // 0-100
  povertyVulnerabilityRate: number | null; // % vulnerable population
  bankSampahCapacity?: number | null; // Kapasitas Bank Sampah Aktif (ton/bulan)
  organicRecyclingRate?: number | null; // Rasio Daur Ulang Organik (%)
  compostingEconomicValue?: number | null; // Nilai Ekonomi Komposting (Juta Rp/bulan)
}

export interface KelurahanData {
  id: string; // e.g. "3374-tanjuing-mas"
  name: string; // e.g. "Tanjung Mas"
  kecamatan: string; // e.g. "Semarang Utara"
  coordinates: [number, number]; // [lat, lng]
  population: number;
  areaKm2: number;
  
  // Raw & Indicator values
  pressure: PressureIndicator;
  recovery: RecoveryIndicator;

  // Explicit Circular Economy & Eco-Health Indicators
  circularEconomy?: CircularEconomyIndicator;
  ecoHealth?: EcoHealthIndicator;
  
  // Provenance & Metadata
  confidence: ConfidenceLevel;
  dataGaps: string[]; // List of indicator names marked as DATA GAP
  primarySourceIds: string[];
}

export interface IndicatorTrace {
  indicatorName: string;
  rawValue: string;
  normalizedScore: number | string;
  sourceName: string;
  organization: string;
  officialUrl: string;
  period: string;
  spatialResolution: string;
  transformationMethod: string;
  modelWeight: number;
  dataQualityScore: number;
  confidence: ConfidenceLevel;
  isGap: boolean;
}

export interface ModelWeights {
  pressureWeights: {
    floodRob: number;
    rainfall: number;
    airQuality: number;
    wastePollution: number;
    populationExposure: number;
  };
  recoveryWeights: {
    healthcareAccess: number;
    ktbPreparedness: number;
    emergencyResponse: number;
    greenSpace: number;
    infrastructureReadiness: number;
    socialVulnerability: number;
  };
  overallWeights: {
    pressureFactor: number; // default 0.55
    recoveryFactor: number; // default 0.45
  };
}

export interface ComputedCERI {
  kelurahanId: string;
  kelurahanName: string;
  kecamatan: string;
  
  // Scores
  epiScore: number | null; // Environmental Pressure Index 0-100
  rciScore: number | null; // Recovery Capacity Index 0-100
  ceriScore: number | null; // Community Environmental Resilience Index 0-100
  
  resilienceGap: number | null; // EPI - RCI (higher positive = high vulnerability gap)
  confidence: ConfidenceLevel;
  
  dominantPressure: string;
  recoveryBottleneck: string;
  dataGapCount: number;
  
  // Indicator Breakdown
  pressureBreakdown: Record<string, { raw: any; score: number | null; weight?: number; isGap: boolean }>;
  recoveryBreakdown: Record<string, { raw: any; score: number | null; weight?: number; isGap: boolean }>;
}

export interface SimulationParams {
  floodMitigationBoost: number; // 0 to 50 % reduction in flood impact
  greenInfrastructureBoost: number; // 0 to 30 % increase in green space & drainage
  airQualityImprovement: number; // 0 to 40 % improvement in ISPU
  ktbPreparednessUpgrade: number; // 0 to 50 % boost in KTB preparedness
  healthcareFacilityExpansion: number; // 0 to 50 % boost in access
  infrastructureFortification: number; // 0 to 40 % boost
  wasteRecyclingBoost?: number; // 0 to 50 % boost in Circular Economy & Bank Sampah
  budgetAllocationBillions?: number; // 0 to 100 Miliar Rupiah
}

export interface InterventionPriorityItem {
  id: string;
  title: string;
  category: 'FLOOD' | 'GREEN' | 'AIR' | 'PREPAREDNESS' | 'HEALTHCARE';
  targetKecamatan: string;
  expectedCERIDelta: number;
  affectedPopulation: number;
  feasibility: 'HIGH' | 'MEDIUM' | 'LOW';
  estimatedEffort: 'LOW' | 'MEDIUM' | 'HIGH'; // Prototype assumptions
  priorityScore: number; // Calculated priority index
  recommendation: string;
}

export interface SensitivityItem {
  indicator: string;
  category: 'PRESSURE' | 'RECOVERY';
  baselineCERI: number;
  plus10CERI: number;
  minus10CERI: number;
  deltaAbsolute: number;
  sensitivityLevel: 'HIGH' | 'MEDIUM' | 'LOW';
}
