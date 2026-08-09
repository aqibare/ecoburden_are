import React from 'react';
import { AlertCircle, HelpCircle, UploadCloud } from 'lucide-react';

interface DataGapIndicatorProps {
  indicatorName: string;
  reason?: string;
  compact?: boolean;
  onOpenPublicValidation?: () => void;
}

export const DataGapIndicator: React.FC<DataGapIndicatorProps> = ({
  indicatorName,
  reason,
  compact = false,
  onOpenPublicValidation
}) => {
  if (compact) {
    return (
      <button
        onClick={onOpenPublicValidation}
        className="inline-flex items-center space-x-1 text-rose-800 hover:text-rose-900 font-mono text-xs font-extrabold px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 hover:border-rose-300 transition-all cursor-pointer"
        title="Laporkan Validasi Lapangan untuk Mengisi Data Gap Ini"
      >
        <AlertCircle className="w-3 h-3 text-rose-600" />
        <span>DATA GAP</span>
      </button>
    );
  }

  return (
    <div className="p-3 rounded-xl bg-rose-50/90 border border-rose-200 text-stone-700 text-xs my-1 space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="font-extrabold text-rose-900 flex items-center space-x-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
          <span>DATA GAP — {indicatorName}</span>
        </span>
        <span className="font-mono text-[10px] uppercase font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-md border border-rose-200 self-start sm:self-auto">
          TIDAK ADA DATA FAKTA
        </span>
      </div>
      <p className="text-stone-600 font-medium leading-relaxed">
        {reason ||
          'Data publik terpercaya tidak ditemukan pada resolusi spasial/temporal yang dipersyaratkan. Angka tidak direkayasa secara fiktif demi menjaga integritas pembuktian.'}
      </p>

      {onOpenPublicValidation && (
        <div className="pt-1.5 border-t border-rose-200/80 flex items-center justify-between">
          <span className="text-[10px] text-rose-800 font-medium">Bantu lengkapi data wilayah ini:</span>
          <button
            onClick={onOpenPublicValidation}
            className="px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-[11px] transition-all flex items-center space-x-1 cursor-pointer shadow-2xs"
          >
            <UploadCloud className="w-3 h-3" />
            <span>Laporkan Validasi Lapangan</span>
          </button>
        </div>
      )}
    </div>
  );
};

