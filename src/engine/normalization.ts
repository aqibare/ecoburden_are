/**
 * Normalization helper functions
 * Converts raw domain metrics to normalized 0-100 scores.
 */

// Min-Max clamp
export function clamp(val: number, min: number = 0, max: number = 100): number {
  return Math.min(Math.max(val, min), max);
}

// Normalization for Flood/Rob Risk (cm depth & frequency)
export function normalizeFloodRob(cmDepth: number | null): number | null {
  if (cmDepth === null) return null;
  // 0cm -> 0 pressure, 100cm+ -> 100 pressure
  return clamp((cmDepth / 80) * 100);
}

// Normalization for Extreme Rainfall (mm/month)
export function normalizeRainfall(mmMonthly: number | null): number | null {
  if (mmMonthly === null) return null;
  // Baseline Semarang monthly avg ~200mm. 400mm+ is extreme rain
  if (mmMonthly <= 100) return 10;
  if (mmMonthly <= 250) return 40;
  if (mmMonthly <= 400) return 75;
  return 100;
}

// Normalization for ISPU Air Quality (0-500 scale)
export function normalizeAirQuality(ispu: number | null): number | null {
  if (ispu === null) return null;
  // ISPU 0-50 Baik, 51-100 Sedang, 101-200 Tidak Sehat, 201-300 Sangat Tidak Sehat, >300 Berbahaya
  if (ispu <= 50) return clamp((ispu / 50) * 25);
  if (ispu <= 100) return clamp(25 + ((ispu - 50) / 50) * 25);
  if (ispu <= 200) return clamp(50 + ((ispu - 100) / 100) * 30);
  return clamp(80 + ((ispu - 200) / 100) * 20);
}

// Normalization for Waste & Sanitation Score
export function normalizeWastePollution(wasteScore: number | null): number | null {
  if (wasteScore === null) return null;
  return clamp(wasteScore);
}

// Normalization for Population Density (jiwa/km²)
export function normalizePopulationDensity(density: number | null): number | null {
  if (density === null) return null;
  // Semarang density ranges from ~1,500 (Mijen) to ~18,000 (Semarang Timur)
  return clamp(((density - 1000) / 15000) * 100);
}

// Normalization for Healthcare Access (Radius in km to Puskesmas)
export function normalizeHealthcareAccess(radiusKm: number | null): number | null {
  if (radiusKm === null) return null;
  // Inverse: <= 0.5 km = 100 capacity, >= 5 km = 10 capacity
  if (radiusKm <= 0.5) return 100;
  if (radiusKm >= 5.0) return 10;
  return clamp(100 - ((radiusKm - 0.5) / 4.5) * 90);
}

// Normalization for Green Space Ratio (% of area)
export function normalizeGreenSpace(ratioPercent: number | null): number | null {
  if (ratioPercent === null) return null;
  // Standard target is 30% area RTH. 30%+ = 100 capacity
  return clamp((ratioPercent / 30) * 100);
}

// Normalization for Emergency Response Time (minutes)
export function normalizeEmergencyResponse(minutes: number | null): number | null {
  if (minutes === null) return null;
  // <= 10 mins = 100 capacity, >= 45 mins = 10 capacity
  if (minutes <= 10) return 100;
  if (minutes >= 45) return 10;
  return clamp(100 - ((minutes - 10) / 35) * 90);
}
