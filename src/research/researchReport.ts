import { OFFICIAL_SOURCES } from './sourceRegistry';
import { DATA_QUALITY_AUDITS } from './dataQuality';
import { DATA_AVAILABILITY_MATRIX } from './dataAvailability';

export function generateResearchReportSummary() {
  const verifiedCount = DATA_AVAILABILITY_MATRIX.filter(d => d.status === 'VERIFIED').length;
  const partialCount = DATA_AVAILABILITY_MATRIX.filter(d => d.status === 'PARTIAL').length;
  const gapCount = DATA_AVAILABILITY_MATRIX.filter(d => d.status === 'MISSING').length;

  return {
    title: 'ECOBURDEN Data Foundation Report (Semarang)',
    verifiedDatasets: verifiedCount,
    partialDatasets: partialCount,
    dataGapsIdentified: gapCount,
    primarySourcesCount: OFFICIAL_SOURCES.length,
    averageQualityScore: Math.round(
      DATA_QUALITY_AUDITS.reduce((acc, curr) => acc + curr.totalQualityScore, 0) / DATA_QUALITY_AUDITS.length
    ),
    keyTakeaway: 'Model ketahanan lingkungan Kota Semarang dibangun di atas data resmi SIGAB, DLH, BPBD, BMKG, Dinkes, dan BPS. Indikator tanpa data resmi (seperti Kualitas Air Mikro Inland & RTH Privat) ditandai secara jujur sebagai DATA GAP.'
  };
}
