import { PressureIndicator } from '../types';
import { getModelWeights } from './modelConfig';
import {
  normalizeFloodRob,
  normalizeRainfall,
  normalizeAirQuality,
  normalizeWastePollution,
  normalizePopulationDensity
} from './normalization';

export interface CalculatedEPI {
  score: number | null;
  dominantFactor: string;
  indicatorScores: Record<string, { raw: any; score: number | null; weight: number; isGap: boolean }>;
  dataGapCount: number;
}

export function calculateEPI(pressure: PressureIndicator): CalculatedEPI {
  const weights = getModelWeights().pressureWeights;

  const floodScore = normalizeFloodRob(pressure.floodRobRisk);
  const rainScore = normalizeRainfall(pressure.extremeRainfall);
  const airScore = normalizeAirQuality(pressure.airQualityISPU);
  const wasteScore = normalizeWastePollution(pressure.wastePollutionScore);
  const popScore = normalizePopulationDensity(pressure.populationExposureDensity);

  const indicators = [
    { key: 'floodRob', name: 'Banjir & Genangan Rob', score: floodScore, raw: pressure.floodRobRisk, weight: weights.floodRob },
    { key: 'rainfall', name: 'Curah Hujan Ekstrem', score: rainScore, raw: pressure.extremeRainfall, weight: weights.rainfall },
    { key: 'airQuality', name: 'Kualitas Udara (ISPU)', score: airScore, raw: pressure.airQualityISPU, weight: weights.airQuality },
    { key: 'wastePollution', name: 'Beban Sampah & Lingkungan', score: wasteScore, raw: pressure.wastePollutionScore, weight: weights.wastePollution },
    { key: 'populationExposure', name: 'Kepadatan Paparan Penduduk', score: popScore, raw: pressure.populationExposureDensity, weight: weights.populationExposure }
  ];

  const validIndicators = indicators.filter(i => i.score !== null);
  const dataGapCount = indicators.length - validIndicators.length;

  // If too many gaps (> 2 missing in pressure), score cannot be computed reliably
  if (validIndicators.length < 3) {
    return {
      score: null,
      dominantFactor: 'DATA GAP - Tidak Cukup Bukti',
      indicatorScores: Object.fromEntries(
        indicators.map(i => [i.key, { raw: i.raw, score: i.score, weight: i.weight, isGap: i.score === null }])
      ),
      dataGapCount
    };
  }

  // Re-normalize active weights so sum equals 1.0
  const totalActiveWeight = validIndicators.reduce((acc, curr) => acc + curr.weight, 0);
  let totalWeightedScore = 0;
  let highestContribution = -1;
  let dominantFactor = 'N/A';

  validIndicators.forEach(i => {
    const adjustedWeight = i.weight / totalActiveWeight;
    const contribution = (i.score as number) * adjustedWeight;
    totalWeightedScore += contribution;

    if (contribution > highestContribution) {
      highestContribution = contribution;
      dominantFactor = i.name;
    }
  });

  return {
    score: Math.round(totalWeightedScore * 10) / 10,
    dominantFactor,
    indicatorScores: Object.fromEntries(
      indicators.map(i => [i.key, { raw: i.raw, score: i.score, weight: i.weight, isGap: i.score === null }])
    ),
    dataGapCount
  };
}
