import React, { useState, useMemo } from 'react';
import { KelurahanData, ComputedCERI } from '../types';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine,
  Cell
} from 'recharts';
import { 
  Grid, 
  AlertOctagon, 
  ShieldCheck, 
  AlertTriangle, 
  Sparkles, 
  MapPin, 
  Filter, 
  Search, 
  Activity, 
  TrendingUp,
  Layers,
  ArrowUpRight
} from 'lucide-react';

export type IPCCQuadrantType = 'CRITICAL_ACUTE' | 'ADAPTED_VULNERABLE' | 'STABLE_RESILIENT' | 'LATENT_RISK';

interface SpatialClusteringPanelProps {
  kelurahanList: KelurahanData[];
  computedCERIList: ComputedCERI[];
  selectedKelurahanId: string;
  onSelectKelurahan: (id: string) => void;
  onNavigateToOptimizer: () => void;
}

export const SpatialClusteringPanel: React.FC<SpatialClusteringPanelProps> = ({
  kelurahanList,
  computedCERIList,
  selectedKelurahanId,
  onSelectKelurahan,
  onNavigateToOptimizer
}) => {
  const [selectedQuadrantFilter, setSelectedQuadrantFilter] = useState<IPCCQuadrantType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Merge kelurahan data with computed CERI
  const clusteredData = useMemo(() => {
    return computedCERIList.map((c) => {
      const kel = kelurahanList.find(k => k.id === c.kelurahanId);
      const epi = c.epiScore ?? 50;
      const rci = c.rciScore ?? 50;
      const pop = kel?.population || 10000;

      let quadrant: IPCCQuadrantType;
      let quadrantLabel: string;
      let quadrantBadgeColor: string;
      let nodeColor: string;

      if (epi >= 50 && rci < 50) {
        quadrant = 'CRITICAL_ACUTE';
        quadrantLabel = 'Zona Krisis Akut (High Risk, Low Recovery)';
        quadrantBadgeColor = 'bg-rose-100 text-rose-800 border-rose-300';
        nodeColor = '#e11d48'; // Rose
      } else if (epi >= 50 && rci >= 50) {
        quadrant = 'ADAPTED_VULNERABLE';
        quadrantLabel = 'Zona Rentan Teradaptasi (High Risk, High Recovery)';
        quadrantBadgeColor = 'bg-amber-100 text-amber-800 border-amber-300';
        nodeColor = '#d97706'; // Amber
      } else if (epi < 50 && rci >= 50) {
        quadrant = 'STABLE_RESILIENT';
        quadrantLabel = 'Zona Stabil Mandiri (Low Risk, High Recovery)';
        quadrantBadgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-300';
        nodeColor = '#16a34a'; // Emerald
      } else {
        quadrant = 'LATENT_RISK';
        quadrantLabel = 'Zona Bahaya Tersembunyi (Low Risk, Low Recovery)';
        quadrantBadgeColor = 'bg-indigo-100 text-indigo-800 border-indigo-300';
        nodeColor = '#6366f1'; // Indigo
      }

      return {
        id: c.kelurahanId,
        name: c.kelurahanName,
        kecamatan: c.kecamatan,
        epi,
        rci,
        ceri: c.ceriScore ?? 0,
        gap: c.resilienceGap ?? 0,
        population: pop,
        quadrant,
        quadrantLabel,
        quadrantBadgeColor,
        nodeColor,
        ispaRisk: kel?.ecoHealth?.ispaDhfRiskScore ?? 45,
        tpaReduction: kel?.circularEconomy?.tpaWasteReductionTon ?? 5,
        isSelected: c.kelurahanId === selectedKelurahanId
      };
    });
  }, [computedCERIList, kelurahanList, selectedKelurahanId]);

  // Aggregate statistics per quadrant
  const stats = useMemo(() => {
    const critical = clusteredData.filter(d => d.quadrant === 'CRITICAL_ACUTE');
    const adapted = clusteredData.filter(d => d.quadrant === 'ADAPTED_VULNERABLE');
    const stable = clusteredData.filter(d => d.quadrant === 'STABLE_RESILIENT');
    const latent = clusteredData.filter(d => d.quadrant === 'LATENT_RISK');

    const totalPopCritical = critical.reduce((acc, curr) => acc + curr.population, 0);

    return {
      criticalCount: critical.length,
      adaptedCount: adapted.length,
      stableCount: stable.length,
      latentCount: latent.length,
      totalPopCritical
    };
  }, [clusteredData]);

  // Filtered dataset for table & chart highlighting
  const filteredData = useMemo(() => {
    return clusteredData.filter(d => {
      const matchesQuadrant = selectedQuadrantFilter === 'ALL' || d.quadrant === selectedQuadrantFilter;
      const matchesSearch = searchQuery.trim() === '' || 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        d.kecamatan.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesQuadrant && matchesSearch;
    });
  }, [clusteredData, selectedQuadrantFilter, searchQuery]);

  const CustomScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="p-3.5 rounded-xl bg-white border border-stone-200 shadow-xl text-xs space-y-1.5 max-w-xs text-slate-800">
          <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-1.5">
            <div>
              <p className="font-black text-sm text-slate-900 leading-tight">{data.name}</p>
              <p className="text-[10px] text-stone-500 font-medium">Kecamatan {data.kecamatan}</p>
            </div>
            <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded border ${data.quadrantBadgeColor}`}>
              {data.quadrant === 'CRITICAL_ACUTE' ? 'Kritis Akut' :
               data.quadrant === 'ADAPTED_VULNERABLE' ? 'Rentan Teradaptasi' :
               data.quadrant === 'STABLE_RESILIENT' ? 'Stabil Mandiri' : 'Bahaya Laten'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
            <div className="bg-stone-50 p-1.5 rounded-lg border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Skor CERI:</span>
              <strong className="text-slate-900 font-bold font-mono text-sm">{data.ceri}/100</strong>
            </div>
            <div className="bg-stone-50 p-1.5 rounded-lg border border-stone-200">
              <span className="text-[10px] text-stone-500 block">Resilience Gap:</span>
              <strong className={`font-bold font-mono text-sm ${data.gap > 20 ? 'text-rose-700' : 'text-slate-900'}`}>
                {data.gap} Poin
              </strong>
            </div>
          </div>

          <div className="text-[10px] text-stone-600 space-y-0.5 pt-1">
            <p>• Tekanan Lingkungan (EPI): <strong className="text-orange-800">{data.epi}/100</strong></p>
            <p>• Kapasitas Pemulihan (RCI): <strong className="text-[#2D4526]">{data.rci}/100</strong></p>
            <p>• Populasi Terpapar: <strong className="text-slate-900 font-mono">{data.population.toLocaleString('id-ID')} jiwa</strong></p>
          </div>

          <div className="pt-1 border-t border-stone-100 text-center">
            <span className="text-[10px] text-emerald-800 font-bold">Klik untuk memilih kelurahan ini ➔</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top Banner Header */}
      <div className="bg-white border border-[#DFE3DC] rounded-2xl p-6 shadow-xs space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E7E2] pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-[#1E2E1A] text-white shadow-2xs">
              <Grid className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#141716]">
                  Spatial Vulnerability Clustering (IPCC AR6 Matrix)
                </h2>
                <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full bg-[#EBF0E9] text-[#1E2E1A] border border-[#D0DCD0]">
                  Analisis 4 Kuadran
                </span>
              </div>
              <p className="text-xs text-[#5A6258] font-medium mt-0.5">
                Pengelompokan Spasial 67 Kelurahan Kota Semarang Berdasarkan Matriks Kerentanan IPCC AR6 (Tekanan EPI vs Kapasitas Pemulihan RCI)
              </p>
            </div>
          </div>

          <button
            onClick={onNavigateToOptimizer}
            className="px-3.5 py-2 rounded-lg bg-[#1E2E1A] hover:bg-[#2A3F24] text-white font-bold text-xs transition-all flex items-center space-x-2 cursor-pointer shadow-2xs shrink-0 self-start sm:self-auto"
          >
            <span>Optimasi Anggaran Spasial</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-300" />
          </button>
        </div>

        {/* 4 Quadrant Statistical Summary Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {/* 1. Critical Acute */}
          <button
            onClick={() => setSelectedQuadrantFilter(selectedQuadrantFilter === 'CRITICAL_ACUTE' ? 'ALL' : 'CRITICAL_ACUTE')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedQuadrantFilter === 'CRITICAL_ACUTE'
                ? 'bg-rose-50/80 border-rose-400 ring-2 ring-rose-500/20 shadow-2xs'
                : 'bg-white hover:bg-[#F9FAF8] border-[#DFE3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800 flex items-center space-x-1">
                <AlertOctagon className="w-3.5 h-3.5 text-rose-600" />
                <span>1. Krisis Akut</span>
              </span>
              <span className="text-xs font-mono font-bold text-rose-900 bg-rose-100/70 px-2 py-0.5 rounded-full border border-rose-300">
                {stats.criticalCount} Kelurahan
              </span>
            </div>
            <p className="text-lg font-black text-rose-950 mt-1 font-mono">
              {stats.totalPopCritical.toLocaleString('id-ID')}
            </p>
            <p className="text-[10px] text-[#6E756B] font-medium">Jiwa dalam risiko tinggi tanpa buffer memadai</p>
          </button>

          {/* 2. Adapted Vulnerable */}
          <button
            onClick={() => setSelectedQuadrantFilter(selectedQuadrantFilter === 'ADAPTED_VULNERABLE' ? 'ALL' : 'ADAPTED_VULNERABLE')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedQuadrantFilter === 'ADAPTED_VULNERABLE'
                ? 'bg-amber-50/80 border-amber-400 ring-2 ring-amber-500/20 shadow-2xs'
                : 'bg-white hover:bg-[#F9FAF8] border-[#DFE3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                <span>2. Rentan Teradaptasi</span>
              </span>
              <span className="text-xs font-mono font-bold text-amber-900 bg-amber-100/70 px-2 py-0.5 rounded-full border border-amber-300">
                {stats.adaptedCount} Kelurahan
              </span>
            </div>
            <p className="text-lg font-black text-amber-950 mt-1 font-mono">EPI ≥50 &amp; RCI ≥50</p>
            <p className="text-[10px] text-[#6E756B] font-medium">Bahaya alam tinggi didukung modal pompa/KTB</p>
          </button>

          {/* 3. Stable Resilient */}
          <button
            onClick={() => setSelectedQuadrantFilter(selectedQuadrantFilter === 'STABLE_RESILIENT' ? 'ALL' : 'STABLE_RESILIENT')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedQuadrantFilter === 'STABLE_RESILIENT'
                ? 'bg-emerald-50/80 border-emerald-400 ring-2 ring-emerald-500/20 shadow-2xs'
                : 'bg-white hover:bg-[#F9FAF8] border-[#DFE3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>3. Stabil Mandiri</span>
              </span>
              <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-100/70 px-2 py-0.5 rounded-full border border-emerald-300">
                {stats.stableCount} Kelurahan
              </span>
            </div>
            <p className="text-lg font-black text-emerald-950 mt-1 font-mono">EPI &lt;50 &amp; RCI ≥50</p>
            <p className="text-[10px] text-[#6E756B] font-medium">Tekanan rendah dengan modal sosial KTB kuat</p>
          </button>

          {/* 4. Latent Risk */}
          <button
            onClick={() => setSelectedQuadrantFilter(selectedQuadrantFilter === 'LATENT_RISK' ? 'ALL' : 'LATENT_RISK')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              selectedQuadrantFilter === 'LATENT_RISK'
                ? 'bg-indigo-50/80 border-indigo-400 ring-2 ring-indigo-500/20 shadow-2xs'
                : 'bg-white hover:bg-[#F9FAF8] border-[#DFE3DC]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-800 flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>4. Bahaya Laten</span>
              </span>
              <span className="text-xs font-mono font-bold text-indigo-900 bg-indigo-100/70 px-2 py-0.5 rounded-full border border-indigo-300">
                {stats.latentCount} Kelurahan
              </span>
            </div>
            <p className="text-lg font-black text-indigo-950 mt-1 font-mono">EPI &lt;50 &amp; RCI &lt;50</p>
            <p className="text-[10px] text-[#6E756B] font-medium">Bencana minim namun kapasitas faskes rentan rapuh</p>
          </button>
        </div>
      </div>

      {/* Main 2D Scatter Plot & Visual Quadrant */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Interactive IPCC 2D Quadrant Scatter Plot */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Visualisasi Matriks Sebaran 2D (EPI vs RCI)
              </h3>
              <p className="text-[11px] text-stone-500">Klik titik mana pun pada grafik untuk memilih kelurahan dan menganalisis profilnya.</p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold text-stone-500">Tampilkan Filter:</span>
              <select
                value={selectedQuadrantFilter}
                onChange={(e) => setSelectedQuadrantFilter(e.target.value as any)}
                className="text-xs font-bold px-2.5 py-1 rounded-lg border border-stone-300 bg-stone-50 text-slate-800 focus:outline-hidden cursor-pointer"
              >
                <option value="ALL">Semua 4 Kuadran (67 Kel.)</option>
                <option value="CRITICAL_ACUTE">Kuadran 1: Krisis Akut</option>
                <option value="ADAPTED_VULNERABLE">Kuadran 2: Rentan Teradaptasi</option>
                <option value="STABLE_RESILIENT">Kuadran 3: Stabil Mandiri</option>
                <option value="LATENT_RISK">Kuadran 4: Bahaya Laten</option>
              </select>
            </div>
          </div>

          {/* Interactive Chart Container */}
          <div className="h-80 w-full relative">
            {/* Background Quadrant Area Overlays */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-30 text-[10px] font-black uppercase p-8 tracking-wider">
              {/* Top-Left: Low Pressure, High Recovery (Stable Resilient) */}
              <div className="bg-emerald-50/50 border-r border-b border-stone-300 p-2 text-emerald-800">
                🟢 Kuadran 3: Stabil Mandiri
              </div>
              {/* Top-Right: High Pressure, High Recovery (Adapted Vulnerable) */}
              <div className="bg-amber-50/50 border-b border-stone-300 p-2 text-right text-amber-800">
                🟡 Kuadran 2: Rentan Teradaptasi
              </div>
              {/* Bottom-Left: Low Pressure, Low Recovery (Latent Risk) */}
              <div className="bg-indigo-50/50 border-r border-stone-300 p-2 text-indigo-800 flex items-end">
                🟣 Kuadran 4: Bahaya Laten
              </div>
              {/* Bottom-Right: High Pressure, Low Recovery (Critical Acute) */}
              <div className="bg-rose-50/50 p-2 text-right text-rose-800 flex items-end justify-end">
                🔴 Kuadran 1: Krisis Akut
              </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 15, right: 15, bottom: 20, left: 15 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis
                  type="number"
                  dataKey="epi"
                  name="Tekanan Lingkungan (EPI)"
                  domain={[0, 100]}
                  stroke="#78716c"
                  fontSize={11}
                  label={{ value: 'Tekanan Lingkungan (EPI) →', position: 'insideBottomRight', offset: -10, fill: '#c2410c', fontSize: 11, fontWeight: 'bold' }}
                />
                <YAxis
                  type="number"
                  dataKey="rci"
                  name="Kapasitas Pemulihan (RCI)"
                  domain={[0, 100]}
                  stroke="#78716c"
                  fontSize={11}
                  label={{ value: 'Kapasitas Pemulihan (RCI) ↑', angle: -90, position: 'insideLeft', fill: '#2D4526', fontSize: 11, fontWeight: 'bold' }}
                />
                <Tooltip content={<CustomScatterTooltip />} />

                {/* Reference Lines splitting at 50,50 */}
                <ReferenceLine x={50} stroke="#78716c" strokeWidth={1.5} strokeDasharray="4 4" />
                <ReferenceLine y={50} stroke="#78716c" strokeWidth={1.5} strokeDasharray="4 4" />

                <Scatter
                  name="Kelurahan Semarang"
                  data={filteredData}
                  onClick={(e: any) => e && e.id && onSelectKelurahan(e.id)}
                  className="cursor-pointer"
                >
                  {filteredData.map((entry) => (
                    <Cell 
                      key={entry.id} 
                      fill={entry.id === selectedKelurahanId ? '#0f172a' : entry.nodeColor} 
                      stroke={entry.id === selectedKelurahanId ? '#ffffff' : entry.nodeColor}
                      strokeWidth={entry.id === selectedKelurahanId ? 3 : 1}
                      r={entry.id === selectedKelurahanId ? 8 : 6}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium pt-2 border-t border-stone-100">
            <span>Titik hitam besar melambangkan kelurahan yang saat ini aktif dipilih.</span>
            <span>Total Tampil: {filteredData.length} Kelurahan</span>
          </div>
        </div>

        {/* Right Column: Search & Quick Cluster Table */}
        <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="border-b border-stone-200 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
                <Search className="w-4 h-4 text-[#4A6741]" />
                <span>Pencarian &amp; Prioritas Klaster</span>
              </h3>
              <p className="text-[11px] text-stone-500 mt-0.5">Daftar wilayah terurut berdasarkan keparahan kesenjangan resiliensi</p>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Cari nama kelurahan atau kecamatan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs p-2.5 pl-8 rounded-xl border border-stone-300 bg-stone-50 text-slate-800 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#4A6741]"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-3" />
            </div>

            {/* Scrollable Kelurahan List */}
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1 divide-y divide-stone-100">
              {filteredData.slice(0, 15).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectKelurahan(item.id)}
                  className={`p-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    item.id === selectedKelurahanId
                      ? 'bg-[#2D4526] text-white shadow-xs font-bold'
                      : 'hover:bg-stone-50 bg-white border border-stone-200/80 text-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-extrabold text-xs">{item.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                        item.id === selectedKelurahanId ? 'bg-white/20 text-white' : item.quadrantBadgeColor
                      }`}>
                        {item.quadrant === 'CRITICAL_ACUTE' ? 'Krisis' :
                         item.quadrant === 'ADAPTED_VULNERABLE' ? 'Rentan' :
                         item.quadrant === 'STABLE_RESILIENT' ? 'Stabil' : 'Laten'}
                      </span>
                    </div>
                    <p className={`text-[10px] ${item.id === selectedKelurahanId ? 'text-emerald-200' : 'text-stone-500'}`}>
                      Kec. {item.kecamatan} • Pop: {item.population.toLocaleString('id-ID')}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-xs font-black font-mono block ${
                      item.id === selectedKelurahanId ? 'text-white' : 'text-slate-900'
                    }`}>
                      CERI {item.ceri}
                    </span>
                    <span className={`text-[10px] font-mono ${
                      item.gap > 20
                        ? item.id === selectedKelurahanId ? 'text-rose-200 font-bold' : 'text-rose-700 font-bold'
                        : item.id === selectedKelurahanId ? 'text-stone-300' : 'text-stone-500'
                    }`}>
                      Gap: {item.gap}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-stone-200 text-center">
            <span className="text-[11px] text-stone-500 font-medium">
              Menampilkan {Math.min(15, filteredData.length)} dari {filteredData.length} kelurahan terfilter.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
