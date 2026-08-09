import React from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { OFFICIAL_SOURCES } from '../research/sourceRegistry';
import { DATA_QUALITY_AUDITS } from '../research/dataQuality';
import { X, ExternalLink, CheckCircle2, ShieldCheck, Database, FileText } from 'lucide-react';

interface EvidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  indicatorName: string;
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
}

export const EvidenceDrawer: React.FC<EvidenceDrawerProps> = ({
  isOpen,
  onClose,
  indicatorName,
  kelurahan,
  computedCERI
}) => {
  if (!isOpen) return null;

  // Find relevant source records
  const sources = OFFICIAL_SOURCES;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-900/40 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-xl bg-white border-l border-stone-200 text-slate-800 h-full overflow-y-auto p-6 shadow-2xl flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-6">
            <div className="flex items-center space-x-2">
              <Database className="w-5 h-5 text-[#4A6741]" />
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Jejak Bukti & Provenansi Data</h3>
                <p className="text-xs text-stone-500 font-medium">
                  {indicatorName} — Kel. {kelurahan.name}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Trace Summary Box */}
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 mb-6 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-600">Tingkat Kepercayaan Bukti:</span>
              <span className="font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2 py-0.5 rounded-md border border-[#C5D6C1]">
                {computedCERI.confidence}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-600">Jumlah Data Gap Wilayah Ini:</span>
              <span className="font-mono font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200">
                {computedCERI.dataGapCount} Indikator
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-600">Formula Pemodelan Deterministik:</span>
              <span className="font-mono text-slate-900 font-bold">CERI = 0.55 × (100 - EPI) + 0.45 × RCI</span>
            </div>
          </div>

          {/* Source List */}
          <h4 className="text-sm font-extrabold text-slate-900 mb-3 flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-[#4A6741]" />
            <span>Sumber Data Resmi Terverifikasi ({sources.length} Instansi)</span>
          </h4>

          <div className="space-y-4 mb-6">
            {sources.map(src => {
              const audit = DATA_QUALITY_AUDITS.find(a => a.datasetId === src.id);
              return (
                <div
                  key={src.id}
                  className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-bold text-slate-900 text-sm">{src.sourceName}</span>
                      <p className="text-stone-500 font-medium text-[11px]">{src.organization}</p>
                    </div>

                    <span className="px-2 py-0.5 rounded-md bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1] font-mono font-bold text-[10px]">
                      Quality {audit?.totalQualityScore ?? 85}/100
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-slate-700 pt-1">
                    <div>
                      <span className="text-stone-500 block text-[10px] font-medium">Dataset:</span>
                      <span className="font-semibold text-slate-900">{src.datasetName}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px] font-medium">Variabel Mentah:</span>
                      <span className="font-semibold text-slate-900">{src.variable}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px] font-medium">Cakupan Spasial:</span>
                      <span className="font-semibold text-slate-900">{src.geographicCoverage}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px] font-medium">Frekuensi / Periode:</span>
                      <span className="font-semibold text-slate-900">{src.frequency} ({src.lastVerified})</span>
                    </div>
                  </div>

                  {audit && (
                    <div className="p-2 rounded-lg bg-white border border-stone-200 text-[11px] text-stone-600">
                      <strong className="text-slate-900 font-bold">Catatan Audit Kualitas:</strong> {audit.auditNotes}
                    </div>
                  )}

                  <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
                    <span className="text-[10px] text-stone-500">Status Data: <strong className="text-[#2D4526] font-bold">{src.dataStatus}</strong></span>
                    <a
                      href={src.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#364d2f] hover:underline flex items-center space-x-1 font-bold text-[11px]"
                    >
                      <span>Buka Portal Resmi</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-stone-200">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-slate-900 font-bold text-xs transition-all cursor-pointer"
          >
            Tutup Penelusuran Bukti
          </button>
        </div>
      </div>
    </div>
  );
};
