import { RecoveryIndicator } from '../types';
import { getModelWeights } from './modelConfig';
import {
  normalizeHealthcareAccess,
  normalizeGreenSpace,
  normalizeEmergencyResponse,
  clamp
} from './normalization';

export interface CalculatedRCI {
  score: number | null;
  recoveryBottleneck: string;
  indicatorScores: Record<string, { raw: any; score: number | null; weight: number; isGap: boolean }>;
  dataGapCount: number;
}

export function calculateRCI(recovery: RecoveryIndicator): CalculatedRCI {
  const weights = getModelWeights().recoveryWeights;

  const healthScore = normalizeHealthcareAccess(recovery.healthcareAccessRadius);
  const ktbScore = recovery.ktbPreparednessScore !== null ? clamp(recovery.ktbPreparednessScore) : null;
  const emergencyScore = normalizeEmergencyResponse(recovery.emergencyResponseTimeMinutes);
  const greenScore = normalizeGreenSpace(recovery.greenSpaceRatio);
  const infraScore = recovery.infrastructureReadiness !== null ? clamp(recovery.infrastructureReadiness) : null;

  const indicators = [
    { key: 'healthcareAccess', name: 'Akses Puskesmas/Kesehatan', score: healthScore, raw: recovery.healthcareAccessRadius, weight: weights.healthcareAccess },
    { key: 'ktbPreparedness', name: 'Kesiapsiagaan KTB / BPBD', score: ktbScore, raw: recovery.ktbPreparednessScore, weight: weights.ktbPreparedness },
    { key: 'emergencyResponse', name: 'Respon Darurat Ambulans 112', score: emergencyScore, raw: recovery.emergencyResponseTimeMinutes, weight: weights.emergencyResponse },
    { key: 'greenSpace', name: 'RTH & Resapan Air', score: greenScore, raw: recovery.greenSpaceRatio, weight: weights.greenSpace },
    { key: 'infrastructureReadiness', name: 'Kesiapan Ketinggian/Pompa Drainase', score: infraScore, raw: recovery.infrastructureReadiness, weight: weights.infrastructureReadiness }
  ];

  const validIndicators = indicators.filter(i => i.score !== null);
  const dataGapCount = indicators.length - validIndicators.length;

  if (validIndicators.length < 3) {
    return {
      score: null,
      recoveryBottleneck: 'DATA GAP - Akses & Layanan Tidak Cukup Data',
      indicatorScores: Object.fromEntries(
        indicators.map(i => [i.key, { raw: i.raw, score: i.score, weight: i.weight, isGap: i.score === null }])
      ),
      dataGapCount
    };
  }

  const totalActiveWeight = validIndicators.reduce((acc, curr) => acc + curr.weight, 0);
  let totalWeightedScore = 0;
  let lowestScore = 999;
  let recoveryBottleneck = 'N/A';

  validIndicators.forEach(i => {
    const adjustedWeight = i.weight / totalActiveWeight;
    const contribution = (i.score as number) * adjustedWeight;
    totalWeightedScore += contribution;

    if ((i.score as number) < lowestScore) {
      lowestScore = i.score as number;
      recoveryBottleneck = i.name;
    }
  });

  return {
    score: Math.round(totalWeightedScore * 10) / 10,
    recoveryBottleneck,
    indicatorScores: Object.fromEntries(
      indicators.map(i => [i.key, { raw: i.raw, score: i.score, weight: i.weight, isGap: i.score === null }])
    ),
    dataGapCount
  };
}
