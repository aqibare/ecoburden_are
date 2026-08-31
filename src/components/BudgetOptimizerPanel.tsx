import React, { useState, useMemo } from 'react';
import { KelurahanData, SimulationParams } from '../types';
import { solveOptimalBudgetAllocation, OptimizationTarget } from '../engine/budgetOptimizer';
import { 
  Calculator, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  Sliders, 
  DollarSign, 
  ShieldCheck, 
  Recycle, 
  HeartPulse, 
  ArrowRight,
  PieChart,
  Activity,
  Layers,
  Zap,
  Info
} from 'lucide-react';

interface BudgetOptimizerPanelProps {
  kelurahan: KelurahanData;
  allKelurahan: KelurahanData[];
  onSelectKelurahan: (id: string) => void;
  onApplyOptimalParams: (params: SimulationParams) => void;
  onNavigateToSimulator: () => void;
  onOpenPolicyBrief: () => void;
}

export const BudgetOptimizerPanel: React.FC<BudgetOptimizerPanelProps> = ({
  kelurahan,
  allKelurahan,
  onSelectKelurahan,
  onApplyOptimalParams,
  onNavigateToSimulator,
  onOpenPolicyBrief
}) => {
  const [budgetMiliar, setBudgetMiliar] = useState<number>(10);
  const [target, setTarget] = useState<OptimizationTarget>('BALANCED_OPTIMAL');
  const [appliedToast, setAppliedToast] = useState<boolean>(false);

  const optimizationResult = useMemo(() => {
    return solveOptimalBudgetAllocation(kelurahan, budgetMiliar, target);
  }, [kelurahan, budgetMiliar, target]);

  const handleApplyToSimulation = () => {
    onApplyOptimalParams(optimizationResult.optimalSimulationParams);
    setAppliedToast(true);
    setTimeout(() => {
      setAppliedToast(false);
    }, 4000);
  };

  const presetBudgets = [3, 5, 10, 15, 25];

  const targetOptions: { id: OptimizationTarget; label: string; icon: any; desc: string; color: string }[] = [
    {
      id: 'BALANCED_OPTIMAL',
      label: 'Optimal Seimbang (Pareto Multi-Objektif)',
      icon: Sparkles,
      desc: 'Kombinasi merata antara mitigasi fisik rob, resapan hijau, dan ekonomi sirkular.',
      color: 'border-[#4A6741] text-[#2D4526] bg-[#E8EFE6]'
    },
    {
      id: 'MAX_CERI',
      label: 'Maksimalisasi Skor Ketahanan (CERI)',
      icon: TrendingUp,
      desc: 'Menutup kesenjangan kerentanan terbesar untuk mendongkrak indeks ketahanan secepat mungkin.',
      color: 'border-emerald-600 text-emerald-900 bg-emerald-50'
    },
    {
      id: 'MAX_HEALTH_RISK_REDUCTION',
      label: 'Prioritas Proteksi Eco-Health & ISPA/DHF',
      icon: HeartPulse,
      desc: 'Fokus pada penyedotan genangan, kualitas udara, sanitasi dan perluasan jangkauan faskes.',
      color: 'border-blue-600 text-blue-900 bg-blue-50'
    },
    {
      id: 'MAX_CIRCULAR_WASTE',
      label: 'Prioritas Daur Ulang & Reduksi TPA',
      icon: Recycle,
      desc: 'Fokus pada penguatan bank sampah RW, komposter komunal, dan valuasi ekonomi sampah.',
      color: 'border-teal-600 text-teal-900 bg-teal-50'
    }
  ];

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-stone-900 to-[#1f301b] text-white rounded-2xl p-6 shadow-md border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-emerald-400 uppercase">
                Prescriptive Decision Engine
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Algorithmic Policy & Budget Optimizer
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-normal leading-relaxed">
              Kalkulator optimasi preskriptif berbasis *Operations Research* &amp; *Marginal Return on Resilience*. Menghitung pembagian rupiah intervensi paling efisien per sektor untuk memaksimalisasi perolehan ketahanan wilayah.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
            <div className="bg-white/10 backdrop-blur-xs px-3 py-1.5 rounded-xl border border-white/20 text-xs">
              <span className="text-stone-300 block text-[10px]">Wilayah Analisis:</span>
              <strong className="text-emerald-300 text-sm font-bold">Kel. {kelurahan.name}</strong>
            </div>
            <span className="text-[10px] font-mono text-stone-400 bg-black/30 px-2 py-1 rounded">
              Kec. {kelurahan.kecamatan}
            </span>
          </div>
        </div>
      </div>

      {/* Control Sandbox: Target & Budget Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Configuration Controls */}
        <div className="lg:col-span-1 bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-5">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-[#4A6741]" />
              <span>1. Pengaturan Pagu & Target Kebijakan</span>
            </h3>
            <p className="text-[11px] text-stone-500 mt-0.5">Tentukan batas pagu anggaran dan objektif prioritas</p>
          </div>

          {/* Quick Kelurahan Switcher */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">Pilih Kelurahan Sasaran:</label>
            <select
              value={kelurahan.id}
              onChange={(e) => onSelectKelurahan(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-xl border border-stone-300 bg-stone-50 text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-[#4A6741] cursor-pointer"
            >
              {allKelurahan.map(k => (
                <option key={k.id} value={k.id}>
                  {k.name} ({k.kecamatan}) - CERI {k.pressure.floodRobRisk !== null ? 'Terverifikasi' : 'Data Gap'}
                </option>
              ))}
            </select>
          </div>

          {/* Budget Input & Presets */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700">Total Pagu Anggaran Intervensi:</label>
              <span className="text-base font-black font-mono text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded-lg border border-[#C5D6C1]">
                Rp {budgetMiliar} Miliar
              </span>
            </div>

            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={budgetMiliar}
              onChange={(e) => setBudgetMiliar(Number(e.target.value))}
              className="w-full accent-[#2D4526] bg-stone-200 h-2.5 rounded-lg cursor-pointer"
            />

            <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono">
              <span>Rp 1 Miliar (Mikro)</span>
              <span>Rp 25 Miliar</span>
              <span>Rp 50 Miliar (Makro)</span>
            </div>

            {/* Presets */}
            <div className="flex items-center gap-1.5 pt-1">
              <span className="text-[10px] font-bold text-stone-500">Preset Cepat:</span>
              {presetBudgets.map(p => (
                <button
                  key={p}
                  onClick={() => setBudgetMiliar(p)}
                  className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    budgetMiliar === p
                      ? 'bg-[#2D4526] text-white shadow-xs'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
                  }`}
                >
                  {p}M
                </button>
              ))}
            </div>
          </div>

          {/* Strategic Objective Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block">Objektif Strategis (Objective Function):</label>
            <div className="space-y-2">
              {targetOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = target === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setTarget(opt.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start space-x-2.5 ${
                      isSelected
                        ? `${opt.color} shadow-xs font-bold ring-2 ring-emerald-600/30`
                        : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-700'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${isSelected ? 'text-[#2D4526]' : 'text-stone-400'}`} />
                    <div className="space-y-0.5">
                      <span className="text-xs font-extrabold block text-slate-900 leading-tight">
                        {opt.label}
                      </span>
                      <p className="text-[10px] text-stone-600 font-normal leading-normal">
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button: Apply to Live Simulator */}
          <div className="pt-3 border-t border-stone-200 space-y-2">
            <button
              onClick={handleApplyToSimulation}
              className="w-full py-3 px-4 rounded-xl bg-[#2D4526] hover:bg-[#20321b] text-white font-extrabold text-xs transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Terapkan Otomatis ke Simulator Live</span>
            </button>

            {appliedToast && (
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center space-x-2 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Parameter optimal berhasil dimasukkan ke Live Simulator!</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Columns: Prescriptive Solved Distribution & Impact KPI */}
        <div className="lg:col-span-2 space-y-6">
          {/* Top KPI Cards: Projected Returns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Projected CERI */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-500 block">
                Proyeksi Skor CERI
              </span>
              <div className="flex items-baseline space-x-1.5">
                <span className="text-2xl sm:text-3xl font-black font-mono text-[#2D4526]">
                  {optimizationResult.projectedCERISimulated}
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded font-mono">
                  +{optimizationResult.ceriGain}
                </span>
              </div>
              <span className="text-[10px] text-stone-500 block">Baseline: {optimizationResult.projectedCERIBaseline}/100</span>
            </div>

            {/* Return on Resilience (RoR) */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-stone-500 block">
                Return on Resilience (RoR)
              </span>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-slate-900">
                  {optimizationResult.returnOnResilienceScore}
                </span>
                <span className="text-[11px] font-bold text-stone-600">Poin / Miliar</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold block">Efisiensi Biaya Tinggi</span>
            </div>

            {/* Reduksi Beban TPA */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-800 block">
                Reduksi Beban TPA
              </span>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-950">
                  {optimizationResult.projectedTpaReductionTonsMonth}
                </span>
                <span className="text-[11px] font-bold text-emerald-800">Ton/Bln</span>
              </div>
              <span className="text-[10px] text-stone-500 block">Jatibarang Offloading</span>
            </div>

            {/* Penurunan Kasus ISPA/DHF */}
            <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-blue-800 block">
                Proyeksi Turun ISPA
              </span>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl sm:text-3xl font-black font-mono text-blue-950">
                  {optimizationResult.projectedIspaReductionPercent}%
                </span>
                <span className="text-[11px] font-bold text-blue-800">Kasus</span>
              </div>
              <span className="text-[10px] text-stone-500 block">Eco-Health Shield</span>
            </div>
          </div>

          {/* Prescriptive Budget Breakdown Table */}
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center space-x-2">
                <PieChart className="w-4 h-4 text-[#4A6741]" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Rekomendasi Distribusi Anggaran Per Sektor Intervensi
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded-md border border-[#C5D6C1]">
                Total: Rp {budgetMiliar} Miliar (100%)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-100/80 text-stone-700 font-bold border-b border-stone-200 text-[10px] uppercase">
                    <th className="p-2.5 rounded-l-lg">Program Intervensi Sektoral</th>
                    <th className="p-2.5">Kategori</th>
                    <th className="p-2.5 text-right">Alokasi Anggaran</th>
                    <th className="p-2.5 text-center">Porsi (%)</th>
                    <th className="p-2.5 text-center">Lever Boost</th>
                    <th className="p-2.5 rounded-r-lg">Manfaat Marginal Terhitung</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {optimizationResult.allocations.map((alloc) => (
                    <tr key={alloc.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-2.5">
                        <strong className="text-slate-900 font-bold block">{alloc.name}</strong>
                        <span className="text-[10px] text-stone-500">{alloc.targetMetricName}</span>
                      </td>
                      <td className="p-2.5">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                          alloc.category === 'Pressure Reduction'
                            ? 'bg-orange-50 text-orange-800 border border-orange-200'
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {alloc.category === 'Pressure Reduction' ? 'Reduksi Risiko' : 'Kapasitas Pulih'}
                        </span>
                      </td>
                      <td className="p-2.5 text-right font-mono font-black text-slate-900">
                        Rp {alloc.allocatedBudgetMiliar} M
                      </td>
                      <td className="p-2.5 text-center font-mono font-bold text-stone-700">
                        {alloc.percentageOfTotal}%
                      </td>
                      <td className="p-2.5 text-center">
                        <span className="font-mono font-extrabold text-[#2D4526] bg-[#E8EFE6] px-2 py-0.5 rounded border border-[#C5D6C1]">
                          +{alloc.expectedLeverBoostPercent}%
                        </span>
                      </td>
                      <td className="p-2.5 text-[11px] text-stone-600 font-medium">
                        {alloc.marginalGainDescription}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Executive Rationale Box */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-1 text-xs">
              <div className="flex items-center space-x-1.5 text-slate-900 font-bold">
                <Info className="w-3.5 h-3.5 text-[#4A6741]" />
                <span>Rasional Eksekutif Alokasi Algoritmik:</span>
              </div>
              <p className="text-stone-700 font-medium leading-relaxed pl-5">
                {optimizationResult.executiveRationale}
              </p>
            </div>

            {/* Footer Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                onClick={onOpenPolicyBrief}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs transition-all border border-stone-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Unduh Nota Policy Brief Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onNavigateToSimulator}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#4A6741] hover:bg-[#385131] text-white font-extrabold text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
              >
                <span>Lanjut ke Simulator Intervensi Manual</span>
                <Sliders className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
