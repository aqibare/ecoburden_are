import { ConfidenceLevel, PressureIndicator, RecoveryIndicator } from '../types';

export function evaluateDataConfidence(
  pressure: PressureIndicator,
  recovery: RecoveryIndicator
): { confidence: ConfidenceLevel; gapCount: number; reason: string } {
  const pressureValues = [
    pressure.floodRobRisk,
    pressure.extremeRainfall,
    pressure.airQualityISPU,
    pressure.wastePollutionScore,
    pressure.populationExposureDensity
  ];

  const recoveryValues = [
    recovery.healthcareAccessRadius,
    recovery.ktbPreparednessScore,
    recovery.emergencyResponseTimeMinutes,
    recovery.greenSpaceRatio,
    recovery.infrastructureReadiness
  ];

  const totalIndicators = pressureValues.length + recoveryValues.length;
  const missingPressure = pressureValues.filter(v => v === null).length;
  const missingRecovery = recoveryValues.filter(v => v === null).length;
  const totalGaps = missingPressure + missingRecovery;

  if (totalGaps === 0) {
    return {
      confidence: 'VERY_HIGH',
      gapCount: 0,
      reason: '🟢 Bukti Lengkap (100% indikator didukung data resmi terverifikasi SIGAB, DLH, BPBD, BMKG, Dinkes, BPS).'
    };
  } else if (totalGaps <= 2) {
    return {
      confidence: 'HIGH',
      gapCount: totalGaps,
      reason: `🟢 Bukti Kuat (${totalIndicators - totalGaps}/${totalIndicators} indikator resmi tersedia. 1-2 indikator sekunder/parsial).`
    };
  } else if (totalGaps <= 4) {
    return {
      confidence: 'MEDIUM',
      gapCount: totalGaps,
      reason: `🟡 Bukti Sedang (${totalIndicators - totalGaps}/${totalIndicators} indikator tersedia. Beberapa variabel merupakan interpolasi).`
    };
  } else if (totalGaps <= 6) {
    return {
      confidence: 'LOW',
      gapCount: totalGaps,
      reason: `🟠 Bukti Lemah (${totalGaps} data gap ditemukan. Diperlukan survei lapangan tambahan).`
    };
  } else {
    return {
      confidence: 'INSUFFICIENT',
      gapCount: totalGaps,
      reason: '🔴 Bukti Tidak Cukup (Mayoritas indikator merupakan DATA GAP. Skor CERI ditangguhkan).'
    };
  }
}
