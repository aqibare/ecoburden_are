import React from 'react';
import { KelurahanData } from '../types';
import { Recycle, HeartPulse, Sparkles, TrendingUp, DollarSign, Leaf, ShieldCheck, Activity, Info } from 'lucide-react';

interface EcoHealthSummaryCardProps {
  kelurahan: KelurahanData;
  simulatedKelurahan?: KelurahanData | null;
  isSimulationActive?: boolean;
  onOpenEvidenceTrace: (indicatorName: string) => void;
}

export const EcoHealthSummaryCard: React.FC<EcoHealthSummaryCardProps> = ({
  kelurahan,
  simulatedKelurahan,
  isSimulationActive = false,
  onOpenEvidenceTrace
}) => {
  const activeData = (isSimulationActive && simulatedKelurahan) ? simulatedKelurahan : kelurahan;
  const ce = activeData.circularEconomy || {
    bankSampahCapacity: 12.5,
    organicRecyclingRate: 48,
    compostingEconomicValue: 18.2,
    tpaWasteReductionTon: 6.0
  };

  const baselineCe = kelurahan.circularEconomy || ce;

  const eh = activeData.ecoHealth || {
    airQualityISPU: activeData.pressure.airQualityISPU || 65,
    ispaDhfRiskScore: 55,
    greenSpaceHealthAccess: 12.5,
    ispaReductionPotentialPercent: 25.0
  };

  const baselineEh = kelurahan.ecoHealth || eh;

  const tpaDelta = isSimulationActive && ce.tpaWasteReductionTon && baselineCe.tpaWasteReductionTon
    ? Math.round((ce.tpaWasteReductionTon - baselineCe.tpaWasteReductionTon) * 10) / 10
    : 0;

  const ispaDelta = isSimulationActive && eh.ispaReductionPotentialPercent && baselineEh.ispaReductionPotentialPercent
    ? Math.round((eh.ispaReductionPotentialPercent - baselineEh.ispaReductionPotentialPercent) * 10) / 10
    : 0;

  return (
    <div className="bg-gradient-to-br from-white via-stone-50 to-[#E8EFE6]/30 border border-stone-200 rounded-2xl p-6 shadow-xs text-slate-800">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4 mb-5">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-[#2D4526] text-white shadow-xs">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                Penyelamatan Lingkungan & Eco-Health
              </h3>
              <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
                Indikator Sirkular & Kesehatan
              </span>
            </div>
            <p className="text-xs text-stone-600 font-medium mt-0.5">
              Dampak Ekonomi Sirkular dan Pengurangan Risiko Kesehatan di Kelurahan {kelurahan.name}
            </p>
          </div>
        </div>

        {isSimulationActive && (
          <span className="text-xs font-mono font-extrabold text-[#2D4526] bg-[#E8EFE6] px-3 py-1 rounded-lg border border-[#C5D6C1] animate-pulse self-start sm:self-auto">
            ⚡ HASIL SIMULASI DILAPORKAN
          </span>
        )}
      </div>

      {/* Main Highlights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* PANEL 1: CIRCULAR ECONOMY & REDUKSI TPA */}
        <div className="p-5 rounded-xl bg-white border border-emerald-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-28 h-28 bg-emerald-50 rounded-full blur-xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Recycle className="w-5 h-5 text-emerald-700" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                  Ekonomi Sirkular & Sampah
                </span>
              </div>
              <button
                onClick={() => onOpenEvidenceTrace('Beban Sampah & Sanitasi')}
                className="text-stone-400 hover:text-emerald-700 p-1 cursor-pointer"
                title="Lacak Bukti Mentah Sampah"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>

            {/* Hero Metric: Reduksi Beban TPA */}
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                Reduksi Beban TPA Jatibarang
              </div>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-950">
                  {ce.tpaWasteReductionTon}
                </span>
                <span className="text-sm font-bold text-emerald-800">Ton / Bulan</span>

                {tpaDelta > 0 && (
                  <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300">
                    +{tpaDelta} Ton/Bln
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-700 mt-1 font-medium">
                Estimasi volume limbah organik & daur ulang yang berhasil dialihkan dari Tempat Pemrosesan Akhir.
              </p>
            </div>

            {/* Breakdown Sub-Indicators */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Kapasitas Bank Sampah Aktif:</span>
                </span>
                <strong className="text-slate-900 font-mono font-bold">
                  {ce.bankSampahCapacity} ton/bulan
                </strong>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Rasio Daur Ulang Organik:</span>
                </span>
                <strong className="text-slate-900 font-mono font-bold">
                  {ce.organicRecyclingRate}%
                </strong>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-amber-600" />
                  <span>Nilai Ekonomi Komposting Kelurahan:</span>
                </span>
                <strong className="text-amber-900 font-mono font-bold">
                  Rp {ce.compostingEconomicValue} Juta / bulan
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2: ECO-HEALTH & PROTEKSI KESEHATAN */}
        <div className="p-5 rounded-xl bg-white border border-blue-200/80 shadow-2xs relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 translate-x-4 -translate-y-4 w-28 h-28 bg-blue-50 rounded-full blur-xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <HeartPulse className="w-5 h-5 text-blue-700" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                  Eco-Health & Proteksi Publik
                </span>
              </div>
              <button
                onClick={() => onOpenEvidenceTrace('Kualitas Udara (ISPU)')}
                className="text-stone-400 hover:text-blue-700 p-1 cursor-pointer"
                title="Lacak Bukti Mentah Kesehatan"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>

            {/* Hero Metric: Potensi Penurunan Kasus ISPA/DHF */}
            <div className="mb-4 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200">
              <div className="text-[11px] font-bold uppercase tracking-wide text-blue-800">
                Potensi Penurunan Kasus ISPA & DHF
              </div>
              <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-blue-950">
                  {eh.ispaReductionPotentialPercent}%
                </span>
                <span className="text-sm font-bold text-blue-800">Proyeksi Penurunan</span>

                {ispaDelta > 0 && (
                  <span className="text-xs font-mono font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md border border-blue-300">
                    +{ispaDelta}% Ekstra
                  </span>
                )}
              </div>
              <p className="text-[11px] text-blue-700 mt-1 font-medium">
                Proyeksi penurunan ISPA/DHF melalui perbaikan drainase genangan, reduksi emisi, dan vegetasi RTH.
              </p>
            </div>

            {/* Breakdown Sub-Indicators */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <Activity className="w-3.5 h-3.5 text-blue-600" />
                  <span>Indeks ISPU Air Quality:</span>
                </span>
                <strong className="text-slate-900 font-mono font-bold">
                  {eh.airQualityISPU !== null ? `ISPU ${eh.airQualityISPU}` : 'DATA GAP'}
                </strong>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
                  <span>Tingkat Risiko ISPA/DHF akibat Genangan:</span>
                </span>
                <strong className={`font-mono font-bold ${
                  (eh.ispaDhfRiskScore ?? 0) > 65 ? 'text-rose-700' : 'text-slate-900'
                }`}>
                  {eh.ispaDhfRiskScore !== null ? `${eh.ispaDhfRiskScore}/100` : 'N/A'}
                </strong>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-stone-50 border border-stone-200/80">
                <span className="text-stone-700 font-medium flex items-center space-x-1.5">
                  <Leaf className="w-3.5 h-3.5 text-[#4A6741]" />
                  <span>Akses RTH Kesehatan Publik:</span>
                </span>
                <strong className="text-slate-900 font-mono font-bold">
                  {eh.greenSpaceHealthAccess}% Luas
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
