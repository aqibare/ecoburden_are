import React from 'react';
import { ArrowRight, Shield, Database, CheckCircle2 } from 'lucide-react';

interface HeroBannerProps {
  onExploreClick: () => void;
  onMethodologyClick: () => void;
  verifiedSourcesCount: number;
  totalKelurahanCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onMethodologyClick,
  verifiedSourcesCount,
  totalKelurahanCount
}) => {
  return (
    <div className="bg-[#EFECE6] border-b border-stone-200 text-slate-800 relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#4A6741]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E8EFE6] border border-[#C5D6C1] text-[#2D4526] text-xs font-bold mb-4 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A6741]" />
            <span>Intelijen Ketahanan Lingkungan Berbasis Bukti — Kota Semarang</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight mb-4">
            Seberapa tangguh Kota Semarang terhadap tekanan lingkungan?
          </h1>

          <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-8">
            ECOBURDEN menggabungkan <strong className="text-slate-900 font-bold">tekanan lingkungan (EPI)</strong>,{' '}
            <strong className="text-slate-900 font-bold">kapasitas pemulihan (RCI)</strong>, dan{' '}
            <strong className="text-slate-900 font-bold">kualitas bukti data (Data Confidence)</strong> untuk mengungkap wilayah mana yang paling rentan — serta di mana ketahanan dapat ditingkatkan secara presisi.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#4A6741] hover:bg-[#3d5635] text-white font-bold text-sm transition-all shadow-sm cursor-pointer"
            >
              <span>Jelajahi Semarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onMethodologyClick}
              className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-white hover:bg-stone-50 text-slate-800 font-semibold text-sm transition-all border border-stone-300 shadow-2xs cursor-pointer"
            >
              <Database className="w-4 h-4 text-[#4A6741]" />
              <span>Lihat Metodologi Data</span>
            </button>
          </div>
        </div>

        {/* Quick Provenance Badges */}
        <div className="mt-8 pt-6 border-t border-stone-300/70 grid grid-cols-2 sm:grid-cols-4 gap-4 text-stone-600 text-xs">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#4A6741] shrink-0" />
            <span><strong className="text-slate-800">{verifiedSourcesCount} Instansi Resmi</strong> (SIGAB, DLH, BPBD, BMKG, Dinkes, BPS)</span>
          </div>
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-[#4A6741] shrink-0" />
            <span><strong className="text-slate-800">{totalKelurahanCount} Kelurahan</strong> Pemetaan Spasial Semarang</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-[#4A6741] shrink-0" />
            <span><strong className="text-slate-800">Prinsip Kejujuran Bukti:</strong> DATA GAP Ditampilkan Terbuka</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#4A6741] shrink-0" />
            <span><strong className="text-slate-800">Model Deterministik:</strong> Tidak Menggunakan Angka Fiktif</span>
          </div>
        </div>
      </div>
    </div>
  );
};
