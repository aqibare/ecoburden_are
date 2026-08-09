import React, { useState } from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { DataConfidenceBadge } from './DataConfidenceBadge';
import { 
  MapPin, 
  Filter, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Layers, 
  Waves, 
  Wind, 
  ShieldCheck, 
  Activity,
  CheckCircle2,
  Info
} from 'lucide-react';

interface ResilienceMapProps {
  kelurahanList: KelurahanData[];
  computedCERIList: ComputedCERI[];
  selectedKelurahanId: string;
  onSelectKelurahan: (id: string) => void;
}

export type ThematicLayer = 'ALL' | 'FLOOD_ROB' | 'AIR_QUALITY' | 'KTB_PREPAREDNESS';

export const ResilienceMap: React.FC<ResilienceMapProps> = ({
  kelurahanList,
  computedCERIList,
  selectedKelurahanId,
  onSelectKelurahan
}) => {
  const [selectedKecamatanFilter, setSelectedKecamatanFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeThematicLayer, setActiveThematicLayer] = useState<ThematicLayer>('ALL');

  const kecamatans = Array.from(new Set(kelurahanList.map(k => k.kecamatan)));

  const filteredList = kelurahanList.filter(k => {
    const matchesKec = selectedKecamatanFilter === 'ALL' || k.kecamatan === selectedKecamatanFilter;
    const matchesSearch = k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          k.kecamatan.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesKec && matchesSearch;
  });

  const getCERIBadgeStyle = (score: number | null) => {
    if (score === null) return 'bg-rose-100 text-rose-800 border-rose-200';
    if (score >= 70) return 'bg-[#E8EFE6] text-[#2D4526] border-[#C5D6C1]';
    if (score >= 50) return 'bg-amber-100 text-amber-900 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

  // Helper for Flood & Rob Layer formatting
  const getFloodRobStatus = (val: number | null) => {
    if (val === null) return { label: 'DATA GAP', color: 'bg-rose-100 text-rose-800 border-rose-200', desc: 'Tidak Ada Bukti' };
    if (val >= 70) return { label: `${val} cm (Sangat Tinggi)`, color: 'bg-rose-100 text-rose-800 border-rose-300 font-bold', desc: 'Risiko Genangan Parah' };
    if (val >= 40) return { label: `${val} cm (Sedang)`, color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold', desc: 'Genangan Musiman' };
    return { label: `${val} cm (Rendah)`, color: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold', desc: 'Relatif Aman' };
  };

  // Helper for ISPU Air Quality Layer formatting
  const getAirQualityStatus = (val: number | null) => {
    if (val === null) return { label: 'DATA GAP', color: 'bg-rose-100 text-rose-800 border-rose-200', desc: 'Tidak Ada Sensor' };
    if (val > 100) return { label: `ISPU ${val} (Tidak Sehat)`, color: 'bg-rose-100 text-rose-800 border-rose-300 font-bold', desc: 'Perlu Masker & Peringatan' };
    if (val > 50) return { label: `ISPU ${val} (Sedang)`, color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold', desc: 'Kategori Sedang' };
    return { label: `ISPU ${val} (Baik)`, color: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold', desc: 'Udara Bersih' };
  };

  // Helper for KTB Preparedness Layer formatting
  const getKTBStatus = (val: number | null) => {
    if (val === null) return { label: 'DATA GAP', color: 'bg-rose-100 text-rose-800 border-rose-200', desc: 'Belum Terdata BPBD' };
    if (val >= 75) return { label: `Skor ${val}/100 (Siaga Mandiri)`, color: 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold', desc: 'KTB Aktif Tangguh' };
    if (val >= 50) return { label: `Skor ${val}/100 (Cukup)`, color: 'bg-amber-100 text-amber-900 border-amber-300 font-bold', desc: 'KTB Pratama' };
    return { label: `Skor ${val}/100 (Perlu Penguatan)`, color: 'bg-rose-100 text-rose-800 border-rose-300 font-bold', desc: 'Kesiapsiagaan Rendah' };
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm space-y-5">
      
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#4A6741]" />
            <h3 className="text-lg font-extrabold text-slate-900">Peta Spasial Ketahanan Lingkungan Semarang</h3>
          </div>
          <p className="text-xs text-stone-500 font-medium mt-0.5">
            Navigasi tingkat Kelurahan di 16 Kecamatan Kota Semarang dengan pemetaan layer tematik spasial
          </p>
        </div>

        {/* Search & Kecamatan Filters */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari kelurahan/kecamatan..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-stone-400 focus:outline-none focus:border-[#4A6741]"
            />
          </div>

          <div className="flex items-center space-x-1.5 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-stone-500 shrink-0" />
            <select
              value={selectedKecamatanFilter}
              onChange={e => setSelectedKecamatanFilter(e.target.value)}
              className="bg-stone-50 border border-stone-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-[#4A6741] cursor-pointer"
            >
              <option value="ALL">Semua Kecamatan ({kecamatans.length})</option>
              {kecamatans.map(kec => (
                <option key={kec} value={kec}>
                  Kec. {kec}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* FILTER LAYER TEMATIK BAR */}
      <div className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-200">
              Filter Layer Tematik Spasial
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Pilih layer untuk mengubah sorotan visual & fokus indikator pada peta
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Option 1: ALL / CERI */}
          <button
            onClick={() => setActiveThematicLayer('ALL')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              activeThematicLayer === 'ALL'
                ? 'bg-emerald-600 text-white border-emerald-400 shadow-md ring-2 ring-emerald-500/30'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-emerald-300" />
            <span>Semua Indikator (Ringkasan CERI)</span>
          </button>

          {/* Option 2: Banjir & Rob */}
          <button
            onClick={() => setActiveThematicLayer('FLOOD_ROB')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              activeThematicLayer === 'FLOOD_ROB'
                ? 'bg-cyan-600 text-white border-cyan-400 shadow-md ring-2 ring-cyan-500/30'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            <Waves className="w-3.5 h-3.5 text-cyan-300" />
            <span>Layer Banjir & Rob</span>
          </button>

          {/* Option 3: Polusi Udara ISPU */}
          <button
            onClick={() => setActiveThematicLayer('AIR_QUALITY')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              activeThematicLayer === 'AIR_QUALITY'
                ? 'bg-amber-600 text-white border-amber-400 shadow-md ring-2 ring-amber-500/30'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            <Wind className="w-3.5 h-3.5 text-amber-300" />
            <span>Layer Polusi Udara (ISPU)</span>
          </button>

          {/* Option 4: Kesiapsiagaan KTB */}
          <button
            onClick={() => setActiveThematicLayer('KTB_PREPAREDNESS')}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
              activeThematicLayer === 'KTB_PREPAREDNESS'
                ? 'bg-indigo-600 text-white border-indigo-400 shadow-md ring-2 ring-indigo-500/30'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-300" />
            <span>Layer Kesiapsiagaan KTB</span>
          </button>
        </div>

        {/* LAYER LEGEND BANNER */}
        <div className="pt-2 text-[11px] text-slate-300 flex items-center justify-between border-t border-slate-800/80">
          {activeThematicLayer === 'ALL' && (
            <div className="flex items-center space-x-2">
              <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span><strong>Skor Ketahanan (CERI):</strong> <span className="text-emerald-300">≥70 Tinggi</span> | <span className="text-amber-300">50-69 Sedang</span> | <span className="text-rose-300">&lt;50 Rendah / Data Gap</span></span>
            </div>
          )}

          {activeThematicLayer === 'FLOOD_ROB' && (
            <div className="flex items-center space-x-2">
              <Waves className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span><strong>Skala Layer Banjir & Rob:</strong> <span className="text-rose-300">≥70cm Genangan Tinggi</span> | <span className="text-amber-300">40-69cm Sedang</span> | <span className="text-emerald-300">&lt;40cm Rendah</span></span>
            </div>
          )}

          {activeThematicLayer === 'AIR_QUALITY' && (
            <div className="flex items-center space-x-2">
              <Wind className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span><strong>Skala Layer ISPU Udara:</strong> <span className="text-rose-300">&gt;100 Tidak Sehat</span> | <span className="text-amber-300">51-100 Sedang</span> | <span className="text-emerald-300">≤50 Baik</span></span>
            </div>
          )}

          {activeThematicLayer === 'KTB_PREPAREDNESS' && (
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span><strong>Skala Layer Kesiapsiagaan KTB BPBD:</strong> <span className="text-emerald-300">≥75 Siaga Mandiri</span> | <span className="text-amber-300">50-74 Cukup</span> | <span className="text-rose-300">&lt;50 Perlu Penguatan</span></span>
            </div>
          )}

          <span className="hidden md:inline font-mono text-[10px] text-slate-400">
            Peta Spasial Live 16 Kecamatan
          </span>
        </div>
      </div>

      {/* Spatial Grid of Kelurahan Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredList.map(item => {
          const ceri = computedCERIList.find(c => c.kelurahanId === item.id);
          const isSelected = item.id === selectedKelurahanId;
          const isGap = ceri?.ceriScore === null;

          // Layer specific values
          const floodVal = item.pressure.floodRobRisk;
          const airVal = item.pressure.airQualityISPU;
          const ktbVal = item.recovery.ktbPreparednessScore;

          const floodStatus = getFloodRobStatus(floodVal);
          const airStatus = getAirQualityStatus(airVal);
          const ktbStatus = getKTBStatus(ktbVal);

          return (
            <div
              key={item.id}
              onClick={() => onSelectKelurahan(item.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                isSelected
                  ? 'bg-[#E8EFE6]/80 border-[#4A6741] ring-2 ring-[#4A6741]/20 shadow-xs'
                  : 'bg-stone-50/70 border-stone-200 hover:border-stone-300 hover:bg-stone-100/80'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 flex items-center space-x-1">
                    <span>{item.name}</span>
                  </h4>
                  <span className="text-[11px] text-stone-500 font-medium">Kec. {item.kecamatan}</span>
                </div>

                <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-md border ${getCERIBadgeStyle(ceri?.ceriScore ?? null)}`}>
                  {ceri?.ceriScore !== null ? `CERI ${ceri?.ceriScore}` : 'DATA GAP'}
                </span>
              </div>

              {/* DYNAMIC LAYER DISPLAY BASED ON ACTIVE THEMATIC LAYER */}
              {activeThematicLayer === 'FLOOD_ROB' ? (
                <div className="p-3 rounded-xl bg-cyan-50/90 border border-cyan-200 text-xs space-y-1 my-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-900 flex items-center gap-1">
                      <Waves className="w-3.5 h-3.5 text-cyan-700" /> Layer Genangan Rob:
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${floodStatus.color}`}>
                      {floodStatus.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-cyan-800 font-medium">
                    Status: {floodStatus.desc}
                  </p>
                </div>
              ) : activeThematicLayer === 'AIR_QUALITY' ? (
                <div className="p-3 rounded-xl bg-amber-50/90 border border-amber-200 text-xs space-y-1 my-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-900 flex items-center gap-1">
                      <Wind className="w-3.5 h-3.5 text-amber-700" /> Layer Polusi ISPU:
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${airStatus.color}`}>
                      {airStatus.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-800 font-medium">
                    Status: {airStatus.desc}
                  </p>
                </div>
              ) : activeThematicLayer === 'KTB_PREPAREDNESS' ? (
                <div className="p-3 rounded-xl bg-indigo-50/90 border border-indigo-200 text-xs space-y-1 my-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-900 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-indigo-700" /> Kesiapsiagaan KTB:
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${ktbStatus.color}`}>
                      {ktbStatus.label}
                    </span>
                  </div>
                  <p className="text-[11px] text-indigo-800 font-medium">
                    Status BPBD: {ktbStatus.desc}
                  </p>
                </div>
              ) : (
                /* DEFAULT ALL / CERI VIEW */
                isGap ? (
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-[11px] text-rose-800 flex items-center space-x-1.5 my-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span className="font-bold">{ceri?.dataGapCount} Data Gap (Bukti tidak cukup)</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 my-2 text-xs">
                    <div className="p-2 rounded-lg bg-white border border-stone-200">
                      <span className="text-[10px] text-stone-500 font-medium flex items-center space-x-1">
                        <ArrowUpRight className="w-3 h-3 text-orange-600" />
                        <span>EPI Tekanan</span>
                      </span>
                      <span className="font-mono font-bold text-orange-700">{ceri?.epiScore}/100</span>
                    </div>

                    <div className="p-2 rounded-lg bg-white border border-stone-200">
                      <span className="text-[10px] text-stone-500 font-medium flex items-center space-x-1">
                        <ArrowDownRight className="w-3 h-3 text-[#4A6741]" />
                        <span>RCI Pemulihan</span>
                      </span>
                      <span className="font-mono font-bold text-[#2D4526]">{ceri?.rciScore}/100</span>
                    </div>
                  </div>
                )
              )}

              <div className="mt-3 pt-2.5 border-t border-stone-200 flex items-center justify-between text-[11px] text-stone-600">
                <span>Populasi: {item.population.toLocaleString()} jiwa</span>
                {ceri && <DataConfidenceBadge confidence={ceri.confidence} showText={false} gapCount={ceri.dataGapCount} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

