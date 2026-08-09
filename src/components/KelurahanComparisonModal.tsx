import React, { useState } from 'react';
import { KelurahanData } from '../types';
import { computeKelurahanCERI } from '../engine/ceri';
import { 
  X, 
  ArrowLeftRight, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Building2, 
  Scale, 
  Printer, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  MapPin, 
  Sliders, 
  ChevronRight 
} from 'lucide-react';

interface KelurahanComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  allKelurahan: KelurahanData[];
  defaultKelurahanA: KelurahanData;
  defaultKelurahanB?: KelurahanData;
  onSelectKelurahan: (k: KelurahanData) => void;
}

export const KelurahanComparisonModal: React.FC<KelurahanComparisonModalProps> = ({
  isOpen,
  onClose,
  allKelurahan,
  defaultKelurahanA,
  defaultKelurahanB,
  onSelectKelurahan
}) => {
  // Find a sensible default B if not provided or same as A
  const initialB = defaultKelurahanB && defaultKelurahanB.id !== defaultKelurahanA.id
    ? defaultKelurahanB
    : allKelurahan.find(k => k.id !== defaultKelurahanA.id) || allKelurahan[1] || defaultKelurahanA;

  const [kelurahanA, setKelurahanA] = useState<KelurahanData>(defaultKelurahanA);
  const [kelurahanB, setKelurahanB] = useState<KelurahanData>(initialB);

  if (!isOpen) return null;

  // Compute CERI for both
  const ceriA = computeKelurahanCERI(kelurahanA);
  const ceriB = computeKelurahanCERI(kelurahanB);

  // Swap A and B
  const handleSwap = () => {
    const temp = kelurahanA;
    setKelurahanA(kelurahanB);
    setKelurahanB(temp);
  };

  // Presets
  const applyPreset = (idA: string, idB: string) => {
    const foundA = allKelurahan.find(k => k.id === idA);
    const foundB = allKelurahan.find(k => k.id === idB);
    if (foundA) setKelurahanA(foundA);
    if (foundB) setKelurahanB(foundB);
  };

  // Delta helpers
  const ceriDelta = (ceriA.ceriScore ?? 0) - (ceriB.ceriScore ?? 0);
  const epiDelta = (ceriA.epiScore ?? 0) - (ceriB.epiScore ?? 0);
  const rciDelta = (ceriA.rciScore ?? 0) - (ceriB.rciScore ?? 0);
  const gapDelta = (ceriA.resilienceGap ?? 0) - (ceriB.resilienceGap ?? 0);

  const getStatusBadge = (score: number | null) => {
    if (score === null) return 'bg-stone-100 text-stone-600 border-stone-200';
    if (score >= 70) return 'bg-[#E8EFE6] text-[#2D4526] border-[#C5D6C1]';
    if (score >= 50) return 'bg-amber-50 text-amber-900 border-amber-200';
    return 'bg-rose-50 text-rose-800 border-rose-200';
  };

  const getStatusText = (score: number | null) => {
    if (score === null) return 'Data Belum Lengkap';
    if (score >= 70) return '🟢 Tangguh';
    if (score >= 50) return '🟡 Sedang';
    return '🔴 Rawan & Rentan';
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto print-modal-container">
      <div className="bg-white text-slate-800 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[94vh] flex flex-col overflow-hidden border border-stone-300 print-paper">
        {/* Top Control Bar */}
        <div className="no-print bg-stone-900 text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 border-b border-stone-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-[#4A6741] text-white">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">Komparasi Kelurahan Side-by-Side</h2>
              <p className="text-xs text-stone-300 font-medium">
                Evaluasi Perbandingan Langsung Indeks CERI, EPI, RCI &amp; Data Gap Matriks
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-bold text-xs transition-all flex items-center space-x-1.5 cursor-pointer border border-stone-700"
            >
              <Printer className="w-4 h-4 text-[#C5D6C1]" />
              <span>Cetak Hasil Komparasi</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-all cursor-pointer"
              title="Tutup Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MAIN MODAL CONTENT */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-6 bg-stone-50/50">
          {/* SELECTORS & SWAP BAR */}
          <div className="no-print bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
              {/* Select Kelurahan A */}
              <div className="md:col-span-5 space-y-1">
                <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4A6741]" />
                  <span>Wilayah A (Acuan Utama)</span>
                </label>
                <select
                  value={kelurahanA.id}
                  onChange={(e) => {
                    const found = allKelurahan.find(k => k.id === e.target.value);
                    if (found) setKelurahanA(found);
                  }}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4A6741]"
                >
                  {allKelurahan.map(k => (
                    <option key={`a-${k.id}`} value={k.id}>
                      {k.name} — Kec. {k.kecamatan} ({k.confidence === 'VERY_HIGH' ? '🟢 Full Data' : '🔴 Data Gap'})
                    </option>
                  ))}
                </select>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center py-1">
                <button
                  onClick={handleSwap}
                  className="p-3 rounded-xl bg-stone-100 hover:bg-[#E8EFE6] text-slate-800 hover:text-[#2D4526] border border-stone-300 transition-all cursor-pointer shadow-2xs"
                  title="Tukar Posisi Wilayah A dan B"
                >
                  <ArrowLeftRight className="w-5 h-5" />
                </button>
              </div>

              {/* Select Kelurahan B */}
              <div className="md:col-span-5 space-y-1">
                <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                  <span>Wilayah B (Pembanding)</span>
                </label>
                <select
                  value={kelurahanB.id}
                  onChange={(e) => {
                    const found = allKelurahan.find(k => k.id === e.target.value);
                    if (found) setKelurahanB(found);
                  }}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {allKelurahan.map(k => (
                    <option key={`b-${k.id}`} value={k.id}>
                      {k.name} — Kec. {k.kecamatan} ({k.confidence === 'VERY_HIGH' ? '🟢 Full Data' : '🔴 Data Gap'})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-stone-500 font-bold text-[11px] uppercase tracking-wider mr-1">
                Skenario Presets:
              </span>
              <button
                onClick={() => applyPreset('3374-tanjung-mas', '3374-bandarharjo')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-[11px] transition-all border border-stone-200 cursor-pointer"
              >
                Pesisir: Tanjung Mas vs Bandarharjo
              </button>
              <button
                onClick={() => applyPreset('3374-tanjung-mas', '3374-sekaran')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-[11px] transition-all border border-stone-200 cursor-pointer"
              >
                Pesisir vs Pegunungan: Tanjung Mas vs Sekaran
              </button>
              <button
                onClick={() => applyPreset('3374-trimulyo', '3374-muktiharjo-lor')}
                className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-[11px] transition-all border border-stone-200 cursor-pointer"
              >
                Kawasan Genuk: Trimulyo vs Muktiharjo Lor
              </button>
            </div>
          </div>

          {/* EXECUTIVE SUMMARY SIDE-BY-SIDE METRIC CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card A */}
            <div className="bg-white p-5 rounded-2xl border-2 border-[#4A6741] shadow-sm space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-[#4A6741] text-white text-[10px] font-extrabold uppercase rounded-bl-xl">
                WILAYAH A
              </div>

              <div>
                <span className="text-[10px] font-extrabold text-[#2D4526] uppercase tracking-wider block">
                  Kec. {kelurahanA.kecamatan}
                </span>
                <h3 className="text-xl font-black text-slate-900">{kelurahanA.name}</h3>
              </div>

              <div className="pt-2 border-t border-stone-100 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-stone-500">Skor CERI Composite:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-mono text-[#2D4526]">
                      {ceriA.ceriScore !== null ? ceriA.ceriScore : 'N/A'}
                    </span>
                    <span className="text-[10px] font-bold block text-stone-500">/ 100 Poin</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className={`px-2.5 py-0.5 rounded-md font-bold text-[11px] border ${getStatusBadge(ceriA.ceriScore)}`}>
                    {getStatusText(ceriA.ceriScore)}
                  </span>
                  <span className="font-bold text-stone-600 text-[11px]">
                    Bukti: {ceriA.confidence}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs border-t border-stone-100">
                <div className="p-2 rounded-xl bg-orange-50/70 border border-orange-100">
                  <span className="text-[9px] font-bold text-orange-800 uppercase block">EPI (Tekanan)</span>
                  <span className="font-mono font-extrabold text-orange-900 text-sm">{ceriA.epiScore ?? 'N/A'}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#E8EFE6]/70 border border-[#C5D6C1]">
                  <span className="text-[9px] font-bold text-[#2D4526] uppercase block">RCI (Pemulihan)</span>
                  <span className="font-mono font-extrabold text-[#2D4526] text-sm">{ceriA.rciScore ?? 'N/A'}</span>
                </div>
                <div className="p-2 rounded-xl bg-stone-100 border border-stone-200">
                  <span className="text-[9px] font-bold text-slate-700 uppercase block">Resilience Gap</span>
                  <span className="font-mono font-extrabold text-slate-900 text-sm">{ceriA.resilienceGap ?? 'N/A'}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onSelectKelurahan(kelurahanA);
                  onClose();
                }}
                className="w-full py-2 rounded-xl bg-[#E8EFE6] hover:bg-[#d8e5d5] text-[#2D4526] font-bold text-xs transition-all border border-[#C5D6C1] cursor-pointer flex items-center justify-center space-x-1"
              >
                <span>Pilih {kelurahanA.name} di Dashboard Utama</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Middle Delta Difference Card */}
            <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center space-x-2 text-amber-400 mb-1">
                  <Scale className="w-4 h-4" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    Analisis Selisih Komparatif (Δ A vs B)
                  </span>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed font-sans">
                  Nilai CERI yang lebih tinggi menunjukkan ketahanan lingkungan yang lebih tangguh.
                </p>
              </div>

              <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-bold">Delta Skor CERI:</span>
                  <div className="flex items-center space-x-1.5 font-bold">
                    {ceriDelta > 0 ? (
                      <span className="text-emerald-400 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1" /> +{ceriDelta.toFixed(1)} poin (A &gt; B)
                      </span>
                    ) : ceriDelta < 0 ? (
                      <span className="text-rose-400 flex items-center">
                        <TrendingDown className="w-4 h-4 mr-1" /> {ceriDelta.toFixed(1)} poin (A &lt; B)
                      </span>
                    ) : (
                      <span className="text-stone-300 flex items-center">
                        <Minus className="w-4 h-4 mr-1" /> Seimbang (0.0)
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800">
                  <span className="text-slate-400">Selisih Tekanan (EPI):</span>
                  <span className={epiDelta < 0 ? 'text-emerald-400 font-bold' : epiDelta > 0 ? 'text-rose-400 font-bold' : 'text-stone-300'}>
                    {epiDelta > 0 ? `+${epiDelta.toFixed(1)} (A lebih berat)` : `${epiDelta.toFixed(1)} (A lebih ringan)`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Selisih Pemulihan (RCI):</span>
                  <span className={rciDelta > 0 ? 'text-emerald-400 font-bold' : rciDelta < 0 ? 'text-rose-400 font-bold' : 'text-stone-300'}>
                    {rciDelta > 0 ? `+${rciDelta.toFixed(1)} (A lebih siap)` : `${rciDelta.toFixed(1)} (A kurang siap)`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Selisih Resilience Gap:</span>
                  <span className={gapDelta < 0 ? 'text-emerald-400 font-bold' : gapDelta > 0 ? 'text-amber-400 font-bold' : 'text-stone-300'}>
                    {gapDelta > 0 ? `+${gapDelta.toFixed(1)} (A gap lebih besar)` : `${gapDelta.toFixed(1)} (A gap lebih kecil)`}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-800/80 border border-stone-700 text-[11px] text-stone-300">
                <strong className="text-white block font-bold mb-0.5">Kesimpulan Ringkas:</strong>
                {ceriDelta > 0 ? (
                  <span>
                    <strong>Kel. {kelurahanA.name}</strong> secara keseluruhan lebih tangguh (+{ceriDelta.toFixed(1)} poin CERI) dibanding <strong>Kel. {kelurahanB.name}</strong>.
                  </span>
                ) : ceriDelta < 0 ? (
                  <span>
                    <strong>Kel. {kelurahanB.name}</strong> memiliki ketahanan lingkungan yang lebih tinggi (+{Math.abs(ceriDelta).toFixed(1)} poin CERI) dibanding <strong>Kel. {kelurahanA.name}</strong>.
                  </span>
                ) : (
                  <span>Kedua kelurahan memiliki tingkat ketahanan komposit yang setara.</span>
                )}
              </div>
            </div>

            {/* Card B */}
            <div className="bg-white p-5 rounded-2xl border-2 border-indigo-600 shadow-sm space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 px-3 py-1 bg-indigo-600 text-white text-[10px] font-extrabold uppercase rounded-bl-xl">
                WILAYAH B
              </div>

              <div>
                <span className="text-[10px] font-extrabold text-indigo-700 uppercase tracking-wider block">
                  Kec. {kelurahanB.kecamatan}
                </span>
                <h3 className="text-xl font-black text-slate-900">{kelurahanB.name}</h3>
              </div>

              <div className="pt-2 border-t border-stone-100 space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold text-stone-500">Skor CERI Composite:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black font-mono text-indigo-700">
                      {ceriB.ceriScore !== null ? ceriB.ceriScore : 'N/A'}
                    </span>
                    <span className="text-[10px] font-bold block text-stone-500">/ 100 Poin</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className={`px-2.5 py-0.5 rounded-md font-bold text-[11px] border ${getStatusBadge(ceriB.ceriScore)}`}>
                    {getStatusText(ceriB.ceriScore)}
                  </span>
                  <span className="font-bold text-stone-600 text-[11px]">
                    Bukti: {ceriB.confidence}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs border-t border-stone-100">
                <div className="p-2 rounded-xl bg-orange-50/70 border border-orange-100">
                  <span className="text-[9px] font-bold text-orange-800 uppercase block">EPI (Tekanan)</span>
                  <span className="font-mono font-extrabold text-orange-900 text-sm">{ceriB.epiScore ?? 'N/A'}</span>
                </div>
                <div className="p-2 rounded-xl bg-[#E8EFE6]/70 border border-[#C5D6C1]">
                  <span className="text-[9px] font-bold text-[#2D4526] uppercase block">RCI (Pemulihan)</span>
                  <span className="font-mono font-extrabold text-[#2D4526] text-sm">{ceriB.rciScore ?? 'N/A'}</span>
                </div>
                <div className="p-2 rounded-xl bg-stone-100 border border-stone-200">
                  <span className="text-[9px] font-bold text-slate-700 uppercase block">Resilience Gap</span>
                  <span className="font-mono font-extrabold text-slate-900 text-sm">{ceriB.resilienceGap ?? 'N/A'}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onSelectKelurahan(kelurahanB);
                  onClose();
                }}
                className="w-full py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 font-bold text-xs transition-all border border-indigo-200 cursor-pointer flex items-center justify-center space-x-1"
              >
                <span>Pilih {kelurahanB.name} di Dashboard Utama</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* DETAILED COMPARISON TABLE */}
          <div className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center space-x-2">
                <Building2 className="w-5 h-5 text-[#4A6741]" />
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Matriks Perbandingan Indikator Lengkap Side-by-Side
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-1 rounded-md border border-[#C5D6C1]">
                11 Indikator Spasial
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-100 border-b border-stone-300 text-slate-800 font-bold text-[11px] uppercase">
                    <th className="py-3 px-3">Variabel Indikator</th>
                    <th className="py-3 px-3 text-left bg-[#E8EFE6]/50 text-[#2D4526]">
                      Kel. {kelurahanA.name} (A)
                    </th>
                    <th className="py-3 px-3 text-left bg-indigo-50/50 text-indigo-900">
                      Kel. {kelurahanB.name} (B)
                    </th>
                    <th className="py-3 px-3 text-left">Selisih / Perbandingan (A vs B)</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-stone-200 text-slate-800">
                  {/* CATEGORY 1: PROFIL & DEMOGRAFI */}
                  <tr className="bg-stone-100/80 font-extrabold text-slate-900 text-[11px]">
                    <td colSpan={4} className="py-2 px-3 tracking-wider uppercase text-stone-700">
                      I. PROFIL SPASIAL &amp; KEPADATAN WILAYAH
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">Kecamatan</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{kelurahanA.kecamatan}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{kelurahanB.kecamatan}</td>
                    <td className="py-2.5 px-3 text-stone-500 font-mono text-[11px]">
                      {kelurahanA.kecamatan === kelurahanB.kecamatan ? 'Kecamatan Sama' : 'Kecamatan Berbeda'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">Jumlah Penduduk</td>
                    <td className="py-2.5 px-3 font-mono">{kelurahanA.population?.toLocaleString('id-ID')} jiwa</td>
                    <td className="py-2.5 px-3 font-mono">{kelurahanB.population?.toLocaleString('id-ID')} jiwa</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-700">
                      {((kelurahanA.population ?? 0) - (kelurahanB.population ?? 0)).toLocaleString('id-ID')} jiwa
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">Luas Wilayah (km²)</td>
                    <td className="py-2.5 px-3 font-mono">{kelurahanA.areaKm2} km²</td>
                    <td className="py-2.5 px-3 font-mono">{kelurahanB.areaKm2} km²</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-700">
                      {((kelurahanA.areaKm2 ?? 0) - (kelurahanB.areaKm2 ?? 0)).toFixed(2)} km²
                    </td>
                  </tr>

                  {/* CATEGORY 2: TEKANAN LINGKUNGAN (EPI) */}
                  <tr className="bg-orange-50 font-extrabold text-orange-900 text-[11px]">
                    <td colSpan={4} className="py-2 px-3 tracking-wider uppercase">
                      II. INDIKATOR TEKANAN LINGKUNGAN (EPI - BOBOT OVERALL 55%)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Banjir &amp; Genangan Rob (cm) <span className="text-[10px] text-stone-500 font-normal">(Bobot 35%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {kelurahanA.pressure.floodRobRisk !== null ? `${kelurahanA.pressure.floodRobRisk} cm` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {kelurahanB.pressure.floodRobRisk !== null ? `${kelurahanB.pressure.floodRobRisk} cm` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.pressure.floodRobRisk !== null && kelurahanB.pressure.floodRobRisk !== null ? (
                        <span className={kelurahanA.pressure.floodRobRisk < kelurahanB.pressure.floodRobRisk ? 'text-emerald-700 font-bold' : kelurahanA.pressure.floodRobRisk > kelurahanB.pressure.floodRobRisk ? 'text-rose-700 font-bold' : 'text-stone-600'}>
                          {kelurahanA.pressure.floodRobRisk - kelurahanB.pressure.floodRobRisk > 0 ? `+${kelurahanA.pressure.floodRobRisk - kelurahanB.pressure.floodRobRisk} cm (A lebih dalam)` : `${kelurahanA.pressure.floodRobRisk - kelurahanB.pressure.floodRobRisk} cm (A lebih dangkal)`}
                        </span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Curah Hujan Ekstrem (mm/bln) <span className="text-[10px] text-stone-500 font-normal">(Bobot 20%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.pressure.extremeRainfall !== null ? `${kelurahanA.pressure.extremeRainfall} mm` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.pressure.extremeRainfall !== null ? `${kelurahanB.pressure.extremeRainfall} mm` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.pressure.extremeRainfall !== null && kelurahanB.pressure.extremeRainfall !== null ? (
                        <span>{kelurahanA.pressure.extremeRainfall - kelurahanB.pressure.extremeRainfall} mm</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Kualitas Udara (ISPU) <span className="text-[10px] text-stone-500 font-normal">(Bobot 20%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.pressure.airQualityISPU !== null ? `ISPU ${kelurahanA.pressure.airQualityISPU}` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.pressure.airQualityISPU !== null ? `ISPU ${kelurahanB.pressure.airQualityISPU}` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.pressure.airQualityISPU !== null && kelurahanB.pressure.airQualityISPU !== null ? (
                        <span className={kelurahanA.pressure.airQualityISPU < kelurahanB.pressure.airQualityISPU ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                          Δ {kelurahanA.pressure.airQualityISPU - kelurahanB.pressure.airQualityISPU} ISPU
                        </span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Pencemaran Sampah (/100) <span className="text-[10px] text-stone-500 font-normal">(Bobot 15%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.pressure.wastePollutionScore !== null ? `${kelurahanA.pressure.wastePollutionScore}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.pressure.wastePollutionScore !== null ? `${kelurahanB.pressure.wastePollutionScore}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.pressure.wastePollutionScore !== null && kelurahanB.pressure.wastePollutionScore !== null ? (
                        <span>Δ {kelurahanA.pressure.wastePollutionScore - kelurahanB.pressure.wastePollutionScore} poin</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Kepadatan Terpapar (jiwa/km²) <span className="text-[10px] text-stone-500 font-normal">(Bobot 10%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.pressure.populationExposureDensity !== null ? `${kelurahanA.pressure.populationExposureDensity.toLocaleString('id-ID')}` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.pressure.populationExposureDensity !== null ? `${kelurahanB.pressure.populationExposureDensity.toLocaleString('id-ID')}` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.pressure.populationExposureDensity !== null && kelurahanB.pressure.populationExposureDensity !== null ? (
                        <span>Δ {(kelurahanA.pressure.populationExposureDensity - kelurahanB.pressure.populationExposureDensity).toLocaleString('id-ID')} jiwa/km²</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>

                  {/* CATEGORY 3: KAPASITAS PEMULIHAN (RCI) */}
                  <tr className="bg-[#E8EFE6] font-extrabold text-[#2D4526] text-[11px]">
                    <td colSpan={4} className="py-2 px-3 tracking-wider uppercase">
                      III. INDIKATOR KAPASITAS PEMULIHAN (RCI - BOBOT OVERALL 45%)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Jarak Layanan Kesehatan (km) <span className="text-[10px] text-stone-500 font-normal">(Bobot 30%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {kelurahanA.recovery.healthcareAccessRadius !== null ? `${kelurahanA.recovery.healthcareAccessRadius} km` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {kelurahanB.recovery.healthcareAccessRadius !== null ? `${kelurahanB.recovery.healthcareAccessRadius} km` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.recovery.healthcareAccessRadius !== null && kelurahanB.recovery.healthcareAccessRadius !== null ? (
                        <span className={kelurahanA.recovery.healthcareAccessRadius < kelurahanB.recovery.healthcareAccessRadius ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                          {kelurahanA.recovery.healthcareAccessRadius < kelurahanB.recovery.healthcareAccessRadius ? 'A lebih dekat puskesmas' : 'B lebih dekat puskesmas'}
                        </span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Kesiapsiagaan KTB (/100) <span className="text-[10px] text-stone-500 font-normal">(Bobot 25%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.recovery.ktbPreparednessScore !== null ? `${kelurahanA.recovery.ktbPreparednessScore}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.recovery.ktbPreparednessScore !== null ? `${kelurahanB.recovery.ktbPreparednessScore}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.recovery.ktbPreparednessScore !== null && kelurahanB.recovery.ktbPreparednessScore !== null ? (
                        <span>Δ {kelurahanA.recovery.ktbPreparednessScore - kelurahanB.recovery.ktbPreparednessScore} poin</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Respon Darurat 112 (menit) <span className="text-[10px] text-stone-500 font-normal">(Bobot 20%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.recovery.emergencyResponseTimeMinutes !== null ? `${kelurahanA.recovery.emergencyResponseTimeMinutes} menit` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.recovery.emergencyResponseTimeMinutes !== null ? `${kelurahanB.recovery.emergencyResponseTimeMinutes} menit` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.recovery.emergencyResponseTimeMinutes !== null && kelurahanB.recovery.emergencyResponseTimeMinutes !== null ? (
                        <span className={kelurahanA.recovery.emergencyResponseTimeMinutes < kelurahanB.recovery.emergencyResponseTimeMinutes ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                          {kelurahanA.recovery.emergencyResponseTimeMinutes < kelurahanB.recovery.emergencyResponseTimeMinutes ? 'A lebih cepat 112' : 'B lebih cepat 112'}
                        </span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Rasio RTH (%) <span className="text-[10px] text-stone-500 font-normal">(Bobot 15%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.recovery.greenSpaceRatio !== null ? `${kelurahanA.recovery.greenSpaceRatio}%` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.recovery.greenSpaceRatio !== null ? `${kelurahanB.recovery.greenSpaceRatio}%` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.recovery.greenSpaceRatio !== null && kelurahanB.recovery.greenSpaceRatio !== null ? (
                        <span>Δ {(kelurahanA.recovery.greenSpaceRatio - kelurahanB.recovery.greenSpaceRatio).toFixed(1)}%</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">
                      Kesiapan Infrastruktur (/100) <span className="text-[10px] text-stone-500 font-normal">(Bobot 10%)</span>
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanA.recovery.infrastructureReadiness !== null ? `${kelurahanA.recovery.infrastructureReadiness}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono">
                      {kelurahanB.recovery.infrastructureReadiness !== null ? `${kelurahanB.recovery.infrastructureReadiness}/100` : '🔴 DATA GAP'}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {kelurahanA.recovery.infrastructureReadiness !== null && kelurahanB.recovery.infrastructureReadiness !== null ? (
                        <span>Δ {kelurahanA.recovery.infrastructureReadiness - kelurahanB.recovery.infrastructureReadiness} poin</span>
                      ) : 'Tidak Dapat Dibandingkan'}
                    </td>
                  </tr>

                  {/* CATEGORY 4: DATA GAP & PROVENANCE */}
                  <tr className="bg-stone-100 font-extrabold text-slate-900 text-[11px]">
                    <td colSpan={4} className="py-2 px-3 tracking-wider uppercase">
                      IV. STATUS DATA GAP &amp; TINGKAT KEPERCAYAAAN BUKTI
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">Jumlah Data Gap</td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {ceriA.dataGapCount === 0 ? '🟢 0 Gap (Lengkap)' : `🔴 ${ceriA.dataGapCount} Indikator Gap`}
                    </td>
                    <td className="py-2.5 px-3 font-mono font-bold">
                      {ceriB.dataGapCount === 0 ? '🟢 0 Gap (Lengkap)' : `🔴 ${ceriB.dataGapCount} Indikator Gap`}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {ceriA.dataGapCount === ceriB.dataGapCount
                        ? 'Kelengkapan Setara'
                        : ceriA.dataGapCount < ceriB.dataGapCount
                        ? 'A lebih lengkap data'
                        : 'B lebih lengkap data'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FOOTER ACTION BAR */}
        <div className="no-print bg-stone-100 px-6 py-4 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-stone-600 font-medium">
            <span>Perbandingan ini dihasilkan secara terukur dari sistem kalkulasi deterministik ECOBURDEN.</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-slate-900 font-bold text-xs transition-all cursor-pointer"
            >
              Tutup Komparasi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
