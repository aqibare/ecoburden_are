import { ComputedCERI, KelurahanData } from '../types';
import { calculateEPI } from './environmentalPressure';
import { calculateRCI } from './recoveryCapacity';
import { evaluateDataConfidence } from './confidence';
import { getModelWeights } from './modelConfig';

export function computeKelurahanCERI(data: KelurahanData): ComputedCERI {
  const epiResult = calculateEPI(data.pressure);
  const rciResult = calculateRCI(data.recovery);
  const confidenceEval = evaluateDataConfidence(data.pressure, data.recovery);

  const weights = getModelWeights().overallWeights;

  let ceriScore: number | null = null;
  let resilienceGap: number | null = null;

  if (epiResult.score !== null && rciResult.score !== null) {
    // Formula: CERI = 0.55 * (100 - EPI) + 0.45 * RCI
    const invertedPressure = 100 - epiResult.score;
    ceriScore = Math.round(
      (weights.pressureFactor * invertedPressure + weights.recoveryFactor * rciResult.score) * 10
    ) / 10;

    // Resilience Gap = EPI - RCI (High EPI & Low RCI => High Gap)
    resilienceGap = Math.round((epiResult.score - rciResult.score) * 10) / 10;
  }

  return {
    kelurahanId: data.id,
    kelurahanName: data.name,
    kecamatan: data.kecamatan,
    epiScore: epiResult.score,
    rciScore: rciResult.score,
    ceriScore,
    resilienceGap,
    confidence: confidenceEval.confidence,
    dominantPressure: epiResult.dominantFactor,
    recoveryBottleneck: rciResult.recoveryBottleneck,
    dataGapCount: confidenceEval.gapCount,
    pressureBreakdown: epiResult.indicatorScores,
    recoveryBreakdown: rciResult.indicatorScores
  };
}

export function computeAllKelurahanCERI(kelurahanList: KelurahanData[]): ComputedCERI[] {
  return kelurahanList.map(computeKelurahanCERI);
}
