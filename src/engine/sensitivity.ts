import { KelurahanData, SensitivityItem } from '../types';
import { computeKelurahanCERI } from './ceri';

export function runSensitivityAnalysis(kelurahan: KelurahanData): SensitivityItem[] {
  const baseline = computeKelurahanCERI(kelurahan);
  const baselineCERI = baseline.ceriScore ?? 50;

  const testCases: { name: string; key: string; category: 'PRESSURE' | 'RECOVERY' }[] = [
    { name: 'Banjir & Genangan Rob', key: 'floodRobRisk', category: 'PRESSURE' },
    { name: 'Curah Hujan Ekstrem', key: 'extremeRainfall', category: 'PRESSURE' },
    { name: 'Kualitas Udara (ISPU)', key: 'airQualityISPU', category: 'PRESSURE' },
    { name: 'Kesiapsiagaan KTB', key: 'ktbPreparednessScore', category: 'RECOVERY' },
    { name: 'Akses Puskesmas', key: 'healthcareAccessRadius', category: 'RECOVERY' },
    { name: 'RTH & Resapan Air', key: 'greenSpaceRatio', category: 'RECOVERY' }
  ];

  return testCases.map(item => {
    // Clone for +10% shift
    const plus10Data: KelurahanData = JSON.parse(JSON.stringify(kelurahan));
    // Clone for -10% shift
    const minus10Data: KelurahanData = JSON.parse(JSON.stringify(kelurahan));

    if (item.category === 'PRESSURE') {
      const pKey = item.key as keyof typeof plus10Data.pressure;
      const currentVal = plus10Data.pressure[pKey];
      if (typeof currentVal === 'number') {
        plus10Data.pressure[pKey] = Math.min(currentVal * 1.10, 100) as any;
        minus10Data.pressure[pKey] = Math.max(currentVal * 0.90, 0) as any;
      }
    } else {
      const rKey = item.key as keyof typeof plus10Data.recovery;
      const currentVal = plus10Data.recovery[rKey];
      if (typeof currentVal === 'number') {
        plus10Data.recovery[rKey] = (currentVal * 1.10) as any;
        minus10Data.recovery[rKey] = (currentVal * 0.90) as any;
      }
    }

    const plus10CERI = computeKelurahanCERI(plus10Data).ceriScore ?? baselineCERI;
    const minus10CERI = computeKelurahanCERI(minus10Data).ceriScore ?? baselineCERI;
    const deltaAbsolute = Math.round(Math.abs(plus10CERI - minus10CERI) * 10) / 10;

    let sensitivityLevel: 'HIGH' | 'MEDIUM' | 'LOW' = 'LOW';
    if (deltaAbsolute >= 4.0) sensitivityLevel = 'HIGH';
    else if (deltaAbsolute >= 2.0) sensitivityLevel = 'MEDIUM';

    return {
      indicator: item.name,
      category: item.category,
      baselineCERI,
      plus10CERI,
      minus10CERI,
      deltaAbsolute,
      sensitivityLevel
    };
  });
}
