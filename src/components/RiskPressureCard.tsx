import React from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { DataGapIndicator } from './DataGapIndicator';
import { ShieldAlert, ExternalLink, Info } from 'lucide-react';

interface RiskPressureCardProps {
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
  onOpenEvidenceTrace: (indicatorName: string) => void;
  onOpenPublicValidation?: (indicatorName: string) => void;
}

export const RiskPressureCard: React.FC<RiskPressureCardProps> = ({
  kelurahan,
  computedCERI,
  onOpenEvidenceTrace,
  onOpenPublicValidation
}) => {
  const pressureBreakdown = [
    {
      key: 'floodRobRisk',
      name: 'Banjir & Genangan Rob',
      raw: kelurahan.pressure.floodRobRisk !== null ? `${kelurahan.pressure.floodRobRisk} cm` : null,
      score: computedCERI.pressureBreakdown.floodRob?.score,
      source: 'SIGAB DPU Kota Semarang',
      sourceUrl: 'https://sigab.semarangkota.go.id',
      weight: '35%'
    },
    {
      key: 'extremeRainfall',
      name: 'Curah Hujan Ekstrem',
      raw: kelurahan.pressure.extremeRainfall !== null ? `${kelurahan.pressure.extremeRainfall} mm/bln` : null,
      score: computedCERI.pressureBreakdown.rainfall?.score,
      source: 'BMKG Stasiun Ahmad Yani',
      sourceUrl: 'https://www.bmkg.go.id',
      weight: '20%'
    },
    {
      key: 'airQualityISPU',
      name: 'Kualitas Udara (ISPU)',
      raw: kelurahan.pressure.airQualityISPU !== null ? `ISPU ${kelurahan.pressure.airQualityISPU}` : null,
      score: computedCERI.pressureBreakdown.airQuality?.score,
      source: 'DLH / KLHK Semarang',
      sourceUrl: 'https://dlh.semarangkota.go.id',
      weight: '20%'
    },
    {
      key: 'ispaDhfRiskScore',
      name: 'Risiko ISPA & DHF (Eco-Health)',
      raw: kelurahan.pressure.ispaDhfRiskScore !== undefined && kelurahan.pressure.ispaDhfRiskScore !== null
        ? `Skor Risiko ${kelurahan.pressure.ispaDhfRiskScore}/100`
        : kelurahan.ecoHealth?.ispaDhfRiskScore !== undefined && kelurahan.ecoHealth?.ispaDhfRiskScore !== null
        ? `Skor Risiko ${kelurahan.ecoHealth.ispaDhfRiskScore}/100`
        : null,
      score: kelurahan.ecoHealth?.ispaDhfRiskScore ?? kelurahan.pressure.ispaDhfRiskScore ?? null,
      source: 'Dinkes / DLH Kota Semarang',
      sourceUrl: 'https://data.semarangkota.go.id',
      weight: 'Eco-Health'
    },
    {
      key: 'wastePollutionScore',
      name: 'Beban Sampah & Sanitasi',
      raw: kelurahan.pressure.wastePollutionScore !== null ? `Skor ${kelurahan.pressure.wastePollutionScore}/100` : null,
      score: computedCERI.pressureBreakdown.wastePollution?.score,
      source: 'DLH / Satu Data',
      sourceUrl: 'https://data.semarangkota.go.id',
      weight: '15%'
    },
    {
      key: 'populationExposureDensity',
      name: 'Kepadatan Penduduk',
      raw: kelurahan.pressure.populationExposureDensity !== null ? `${kelurahan.pressure.populationExposureDensity.toLocaleString()} jiwa/km²` : null,
      score: computedCERI.pressureBreakdown.populationExposure?.score,
      source: 'BPS Kota Semarang',
      sourceUrl: 'https://semarangkota.bps.go.id',
      weight: '10%'
    }
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-orange-50 text-orange-700 border border-orange-200">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Indeks Tekanan Lingkungan (EPI)</h3>
            <p className="text-xs text-stone-500 font-medium">Rincian Bahaya & Paparan di {kelurahan.name}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-2xl font-extrabold font-mono text-orange-700">
            {computedCERI.epiScore !== null ? `${computedCERI.epiScore}/100` : 'DATA GAP'}
          </span>
          <p className="text-[10px] uppercase font-bold text-stone-500">Total Indeks EPI</p>
        </div>
      </div>

      <div className="space-y-4">
        {pressureBreakdown.map(item => {
          const isGap = item.raw === null;
          return (
            <div
              key={item.key}
              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-bold text-slate-900">{item.name}</span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-stone-200/70 text-stone-700 border border-stone-300/80">
                    Bobot {item.weight}
                  </span>
                </div>

                {isGap ? (
                  <DataGapIndicator 
                    indicatorName={item.name} 
                    onOpenPublicValidation={onOpenPublicValidation ? () => onOpenPublicValidation(item.name) : undefined}
                  />
                ) : (
                  <div className="flex items-center space-x-3 text-xs text-stone-600">
                    <span>Data Mentah: <strong className="text-slate-900 font-bold">{item.raw}</strong></span>
                    <span>•</span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#364d2f] font-semibold hover:underline flex items-center space-x-1"
                    >
                      <span>{item.source}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              {!isGap && (
                <div className="flex items-center space-x-3 shrink-0">
                  <div className="text-right">
                    <span className={`text-base font-extrabold font-mono ${
                      (item.score ?? 0) >= 70 ? 'text-rose-700' : (item.score ?? 0) >= 40 ? 'text-amber-700' : 'text-[#364d2f]'
                    }`}>
                      {item.score}/100
                    </span>
                    <p className="text-[10px] text-stone-500 font-medium">Skor Normalisasi</p>
                  </div>

                  <button
                    onClick={() => onOpenEvidenceTrace(item.name)}
                    className="p-2 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-stone-700 transition-all cursor-pointer shadow-2xs"
                    title="Lacak Bukti Mentah & Metodologi"
                  >
                    <Info className="w-4 h-4 text-stone-600" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
