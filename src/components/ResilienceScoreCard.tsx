import React from 'react';
import { ComputedCERI } from '../types';
import { DataConfidenceBadge } from './DataConfidenceBadge';
import { AlertTriangle, ShieldCheck, ArrowUpRight, ArrowDownRight, Info, Printer, Scale, UploadCloud } from 'lucide-react';

interface ResilienceScoreCardProps {
  ceriData: ComputedCERI;
  simulatedCERI?: ComputedCERI | null;
  isSimulationActive?: boolean;
  onOpenEvidenceTrace: (indicatorName: string) => void;
  onOpenSimulator: () => void;
  onOpenPolicyBrief?: () => void;
  onOpenComparison?: () => void;
  onOpenPublicValidation?: () => void;
  onResetSimulation?: () => void;
}

export const ResilienceScoreCard: React.FC<ResilienceScoreCardProps> = ({
  ceriData,
  simulatedCERI,
  isSimulationActive = false,
  onOpenEvidenceTrace,
  onOpenSimulator,
  onOpenPolicyBrief,
  onOpenComparison,
  onOpenPublicValidation,
  onResetSimulation
}) => {
  const isScoreAvailable = ceriData.ceriScore !== null;
  const activeCERI = (isSimulationActive && simulatedCERI) ? simulatedCERI : ceriData;
  const ceriDelta = (isSimulationActive && simulatedCERI && ceriData.ceriScore !== null && simulatedCERI.ceriScore !== null)
    ? Math.round((simulatedCERI.ceriScore - ceriData.ceriScore) * 10) / 10
    : 0;

  // Score badge coloring
  const getScoreColor = (score: number | null) => {
    if (score === null) return 'text-stone-500 bg-stone-100 border-stone-200';
    if (score >= 70) return 'text-[#2D4526] bg-[#E8EFE6] border-[#C5D6C1]';
    if (score >= 50) return 'text-amber-800 bg-amber-50 border-amber-200';
    return 'text-rose-800 bg-rose-50 border-rose-200';
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm relative overflow-hidden text-slate-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4 mb-5">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-extrabold text-slate-900">{ceriData.kelurahanName}</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 font-medium border border-stone-200">
              Kec. {ceriData.kecamatan}
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1 font-medium">
            Sistem Intelijen Ketahanan Lingkungan (CERI) Kota Semarang
          </p>
        </div>

        <div>
          <DataConfidenceBadge confidence={ceriData.confidence} gapCount={ceriData.dataGapCount} />
        </div>
      </div>

      {/* Main Score Grid */}
      {!isScoreAvailable ? (
        <div className="p-5 rounded-xl bg-rose-50 border border-rose-200 my-4 text-slate-800">
          <div className="flex items-center space-x-2 text-rose-800 font-bold text-base mb-2">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <span>CERI Belum Dapat Dikalkulasi Secara Andal</span>
          </div>
          <p className="text-xs text-stone-700 leading-relaxed mb-3">
            Terdapat <strong className="text-rose-900 font-bold">{ceriData.dataGapCount} indikator utama yang belum memiliki data publik resmi</strong> untuk wilayah ini. Sesuai prinsip kejujuran bukti ECOBURDEN, nilai ketahanan tidak direkayasa secara fiktif.
          </p>
          <button
            onClick={() => onOpenEvidenceTrace('All')}
            className="text-xs font-bold text-rose-700 hover:text-rose-900 underline cursor-pointer"
          >
            Lihat Rincian Bukti & Data Gap →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {/* Composite CERI */}
          <div className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
            isSimulationActive ? 'bg-emerald-50/50 border-emerald-300 ring-2 ring-emerald-500/20' : 'bg-stone-50 border-stone-200'
          }`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-600 flex items-center space-x-1">
                <span>Skor Ketahanan (CERI)</span>
                {isSimulationActive && (
                  <span className="text-[10px] bg-[#2D4526] text-white px-2 py-0.5 rounded-md font-mono font-bold animate-pulse">
                    LIVE SIMULASI
                  </span>
                )}
              </span>
              <button
                onClick={() => onOpenEvidenceTrace('CERI Formula')}
                className="text-stone-400 hover:text-[#4A6741] p-1 cursor-pointer"
                title="Lihat Formula & Jejak Bukti CERI"
              >
                <Info className="w-4 h-4" />
              </button>
            </div>

            <div className="my-3 flex items-baseline space-x-2">
              <span className={`text-4xl sm:text-5xl font-extrabold font-mono px-3.5 py-1 rounded-xl border ${getScoreColor(activeCERI.ceriScore)}`}>
                {activeCERI.ceriScore}
              </span>
              <span className="text-sm font-semibold text-stone-500">/ 100</span>

              {isSimulationActive && ceriDelta !== 0 && (
                <span className="text-xs font-mono font-extrabold text-[#2D4526] bg-[#E8EFE6] px-2 py-1 rounded-md border border-[#C5D6C1]">
                  +{ceriDelta} Poin
                </span>
              )}
            </div>

            {isSimulationActive ? (
              <p className="text-xs font-semibold text-emerald-900">
                ⚡ Skor Hasil Simulasi Intervensi Kebijakan (Baseline: {ceriData.ceriScore})
              </p>
            ) : (
              <p className="text-xs font-semibold text-stone-600">
                {ceriData.ceriScore! >= 70
                  ? '🟢 Komunitas Relatif Tangguh'
                  : ceriData.ceriScore! >= 50
                  ? '🟡 Ketahanan Sedang (Memerlukan Pemantauan)'
                  : '🔴 Komunitas Rawan & Rentan Lingkungan'}
              </p>
            )}
          </div>

          {/* Environmental Pressure (EPI) */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-700 flex items-center space-x-1">
                <ArrowUpRight className="w-4 h-4 text-orange-600" />
                <span>Tekanan Lingkungan (EPI)</span>
              </span>
              <div className="flex items-center space-x-1">
                {isSimulationActive && ceriData.epiScore !== activeCERI.epiScore && (
                  <span className="text-[10px] text-stone-400 font-mono line-through">
                    {ceriData.epiScore}
                  </span>
                )}
                <span className="text-xs font-mono font-bold text-orange-800 bg-orange-100 px-2 py-0.5 rounded-md border border-orange-200">
                  {activeCERI.epiScore}/100
                </span>
              </div>
            </div>

            <div className="my-2">
              <p className="text-xs text-stone-500 mb-1">Faktor Tekanan Dominan:</p>
              <p className="text-sm font-bold text-orange-950 bg-orange-50/80 p-2 rounded-lg border border-orange-200/80">
                {activeCERI.dominantPressure}
              </p>
            </div>

            <button
              onClick={() => onOpenEvidenceTrace(activeCERI.dominantPressure)}
              className="text-xs font-semibold text-stone-600 hover:text-slate-900 underline text-left cursor-pointer"
            >
              Lacak Bukti Tekanan →
            </button>
          </div>

          {/* Recovery Capacity (RCI) */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#364d2f] flex items-center space-x-1">
                <ArrowDownRight className="w-4 h-4 text-[#4A6741]" />
                <span>Kapasitas Pemulihan (RCI)</span>
              </span>
              <div className="flex items-center space-x-1">
                {isSimulationActive && ceriData.rciScore !== activeCERI.rciScore && (
                  <span className="text-[10px] text-stone-400 font-mono line-through">
                    {ceriData.rciScore}
                  </span>
                )}
                <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2 py-0.5 rounded-md border border-[#C5D6C1]">
                  {activeCERI.rciScore}/100
                </span>
              </div>
            </div>

            <div className="my-2">
              <p className="text-xs text-stone-500 mb-1">Hambatan Pemulihan Utama:</p>
              <p className="text-sm font-bold text-amber-950 bg-amber-50 p-2 rounded-lg border border-amber-200">
                {ceriData.recoveryBottleneck}
              </p>
            </div>

            <button
              onClick={() => onOpenEvidenceTrace(ceriData.recoveryBottleneck)}
              className="text-xs font-semibold text-stone-600 hover:text-slate-900 underline text-left cursor-pointer"
            >
              Lacak Bukti Pemulihan →
            </button>
          </div>
        </div>
      )}

      {/* Bottom Resilience Gap & Action bar */}
      <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-700">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-stone-600">Resilience Gap (EPI - RCI):</span>
          <span className={`font-mono font-bold px-2 py-0.5 rounded-md ${
            (ceriData.resilienceGap ?? 0) > 30
              ? 'bg-rose-100 text-rose-800 border border-rose-200'
              : 'bg-stone-100 text-stone-800 border border-stone-200'
          }`}>
            {ceriData.resilienceGap !== null ? `${ceriData.resilienceGap} poin` : 'N/A'}
          </span>
          <span className="text-stone-500 font-medium hidden sm:inline">
            {(ceriData.resilienceGap ?? 0) > 30 ? '(Kesenjangan Tinggi - Tekanan jauh melampaui daya pulih)' : '(Kesenjangan Terkendali)'}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
          {onOpenPublicValidation && (
            <button
              onClick={onOpenPublicValidation}
              className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs border border-emerald-600"
              title="Laporkan Validasi Lapangan untuk Mengisi Data Gap & Tingkatkan Confidence"
            >
              <UploadCloud className="w-4 h-4 text-emerald-200" />
              <span>Partisipasi Publik / Laporkan Validasi</span>
            </button>
          )}

          {onOpenComparison && (
            <button
              onClick={onOpenComparison}
              className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs border border-slate-700"
            >
              <Scale className="w-4 h-4 text-amber-400" />
              <span>Komparasi Side-by-Side</span>
            </button>
          )}

          {onOpenPolicyBrief && (
            <button
              onClick={onOpenPolicyBrief}
              className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold transition-all border border-stone-300 flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#4A6741]" />
              <span>Policy Brief (PDF)</span>
            </button>
          )}

          <button
            onClick={onOpenSimulator}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#4A6741] hover:bg-[#3d5635] text-white font-bold transition-all shadow-xs cursor-pointer"
          >
            Simulasikan Intervensi Wilayah Ini →
          </button>
        </div>
      </div>
    </div>
  );
};
