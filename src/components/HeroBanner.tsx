import React from 'react';
import { ArrowRight, Shield, Database, CheckCircle2, Calculator, Grid, Compass } from 'lucide-react';

interface HeroBannerProps {
  onExploreClick: () => void;
  onMethodologyClick: () => void;
  onOptimizerClick?: () => void;
  onClusteringClick?: () => void;
  verifiedSourcesCount: number;
  totalKelurahanCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onMethodologyClick,
  onOptimizerClick,
  onClusteringClick,
  verifiedSourcesCount,
  totalKelurahanCount
}) => {
  return (
    <div className="bg-[#F4F6F2] border-b border-[#DFE3DC] text-[#1C1F1B] relative overflow-hidden py-9 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E5ECE2] border border-[#CAD6C6] text-[#1E2E1A] text-xs font-semibold mb-4">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2D4526]" />
            <span>Platform Intelijen Ketahanan Lingkungan Mikro — Kota Semarang</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#141716] leading-[1.18] mb-3.5">
            Seberapa tangguh Kota Semarang menghadapi tekanan lingkungan &amp; krisis iklim?
          </h1>

          <p className="text-[#4C534A] text-base sm:text-lg leading-relaxed mb-6">
            ECOBURDEN mengintegrasikan <strong className="text-[#141716] font-semibold">Tekanan Lingkungan (EPI)</strong>,{' '}
            <strong className="text-[#141716] font-semibold">Kapasitas Pemulihan (RCI)</strong>, dan{' '}
            <strong className="text-[#141716] font-semibold">Integritas Bukti (Data Confidence)</strong> ke dalam 67 profil kelurahan untuk memandu alokasi kebijakan secara preskriptif dan berkeadilan.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center space-x-2 px-4.5 py-2.5 rounded-lg bg-[#1E2E1A] hover:bg-[#2A3F24] text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-2xs"
            >
              <span>Jelajahi Peta Wilayah</span>
              <ArrowRight className="w-4 h-4 text-emerald-300" />
            </button>

            {onOptimizerClick && (
              <button
                onClick={onOptimizerClick}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F0F4ED] text-[#1E2E1A] font-bold text-xs sm:text-sm transition-all border border-[#CCD7C8] cursor-pointer shadow-2xs"
              >
                <Calculator className="w-4 h-4 text-[#2D4526]" />
                <span>Optimasi Alokasi Anggaran</span>
              </button>
            )}

            {onClusteringClick && (
              <button
                onClick={onClusteringClick}
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F0F4ED] text-[#1E2E1A] font-bold text-xs sm:text-sm transition-all border border-[#CCD7C8] cursor-pointer shadow-2xs"
              >
                <Grid className="w-4 h-4 text-[#2D4526]" />
                <span>Klaster Spasial IPCC</span>
              </button>
            )}

            <button
              onClick={onMethodologyClick}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-white hover:bg-[#F0F4ED] text-[#4C534A] hover:text-[#141716] font-semibold text-xs sm:text-sm transition-all border border-[#D5DCD2] cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#737C70]" />
              <span>Transparansi Rumus</span>
            </button>
          </div>
        </div>

        {/* Quick Provenance Badges */}
        <div className="mt-7 pt-5 border-t border-[#DFE3DC] grid grid-cols-2 sm:grid-cols-4 gap-4 text-[#5A6258] text-xs">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#2D4526] shrink-0" />
            <span><strong className="text-[#141716] font-semibold">{verifiedSourcesCount} Instansi Resmi</strong> (SIGAB, DLH, BPBD, BMKG, Dinkes, BPS)</span>
          </div>
          <div className="flex items-center space-x-2">
            <Database className="w-4 h-4 text-[#2D4526] shrink-0" />
            <span><strong className="text-[#141716] font-semibold">{totalKelurahanCount} Kelurahan</strong> Terpetakan Spasial</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-[#2D4526] shrink-0" />
            <span><strong className="text-[#141716] font-semibold">Kejujuran Bukti:</strong> Data Gap Tercatat Terbuka</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#2D4526] shrink-0" />
            <span><strong className="text-[#141716] font-semibold">Model Deterministik:</strong> Audit Matematis Terbuka</span>
          </div>
        </div>
      </div>
    </div>
  );
};
