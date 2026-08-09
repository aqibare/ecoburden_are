import React, { useState } from 'react';
import { ComputedCERI, KelurahanData, SimulationParams } from '../types';
import { runInterventionSimulation, generateInterventionPriorityMatrix } from '../engine/simulation';
import { saveSimulationToSupabase, isSupabaseConfigured } from '../lib/supabase';
import { Sliders, RefreshCw, Zap, ArrowRight, DollarSign, Layers, Sparkles, Info, Database, Check } from 'lucide-react';

interface InterventionSimulatorProps {
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
  allKelurahan: KelurahanData[];
  params: SimulationParams;
  onParamsChange: (newParams: SimulationParams) => void;
  onResetParams: () => void;
  onSelectKelurahan: (id: string) => void;
}

export const InterventionSimulator: React.FC<InterventionSimulatorProps> = ({
  kelurahan,
  computedCERI,
  allKelurahan,
  params,
  onParamsChange,
  onResetParams,
  onSelectKelurahan
}) => {
  const simulationResult = runInterventionSimulation(kelurahan, params);
  const priorityMatrix = generateInterventionPriorityMatrix(allKelurahan);

  const [isSavingSimulation, setIsSavingSimulation] = useState<boolean>(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  const handleSaveSimulationToDb = async () => {
    setIsSavingSimulation(true);
    setSaveSuccessMessage(null);

    const success = await saveSimulationToSupabase({
      kelurahan_id: kelurahan.id,
      kelurahan_name: kelurahan.name,
      params,
      baseline_ceri: simulationResult.baseline.ceriScore,
      simulated_ceri: simulationResult.simulated.ceriScore,
      ceri_delta: simulationResult.ceriDelta,
      estimated_budget_miliar: simulationResult.estimatedBudgetMiliar
    });

    setIsSavingSimulation(false);
    if (success) {
      setSaveSuccessMessage('Skenario simulasi berhasil disimpan ke Supabase DB!');
    } else {
      setSaveSuccessMessage('Simulasi dicatat secara lokal (Supabase belum terkonfigurasi URL/Key).');
    }

    setTimeout(() => {
      setSaveSuccessMessage(null);
    }, 4000);
  };

  // Calculate master budget slider value from current params
  const currentBudgetBillions = simulationResult.estimatedBudgetMiliar;

  // Handle master budget slider change
  const handleBudgetSliderChange = (budgetVal: number) => {
    if (budgetVal === 0) {
      onResetParams();
      return;
    }
    // Proportionally map budget to individual sliders
    const ratio = Math.min(1, budgetVal / 30); // 30 Miliar is full reference
    onParamsChange({
      floodMitigationBoost: Math.min(50, Math.round(50 * ratio)),
      ktbPreparednessUpgrade: Math.min(50, Math.round(45 * ratio)),
      greenInfrastructureBoost: Math.min(30, Math.round(25 * ratio)),
      airQualityImprovement: Math.min(40, Math.round(30 * ratio)),
      healthcareFacilityExpansion: Math.min(50, Math.round(40 * ratio)),
      infrastructureFortification: Math.min(40, Math.round(35 * ratio)),
      budgetAllocationBillions: budgetVal
    });
  };

  // Preset scenarios
  const applyPreset = (presetName: string) => {
    if (presetName === 'coastal') {
      onParamsChange({
        floodMitigationBoost: 45,
        ktbPreparednessUpgrade: 35,
        infrastructureFortification: 30,
        healthcareFacilityExpansion: 20,
        greenInfrastructureBoost: 10,
        airQualityImprovement: 10
      });
    } else if (presetName === 'ktb') {
      onParamsChange({
        ktbPreparednessUpgrade: 50,
        healthcareFacilityExpansion: 35,
        infrastructureFortification: 25,
        floodMitigationBoost: 15,
        greenInfrastructureBoost: 15,
        airQualityImprovement: 10
      });
    } else if (presetName === 'green') {
      onParamsChange({
        greenInfrastructureBoost: 30,
        airQualityImprovement: 35,
        infrastructureFortification: 20,
        floodMitigationBoost: 15,
        ktbPreparednessUpgrade: 20,
        healthcareFacilityExpansion: 15
      });
    } else if (presetName === 'max') {
      onParamsChange({
        floodMitigationBoost: 50,
        ktbPreparednessUpgrade: 50,
        greenInfrastructureBoost: 30,
        airQualityImprovement: 40,
        healthcareFacilityExpansion: 50,
        infrastructureFortification: 40
      });
    }
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Disclaimer Banner */}
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center space-x-2">
          <Info className="w-5 h-5 text-amber-700 shrink-0" />
          <div>
            <strong className="font-bold text-amber-900">Simulasi Intervensi Real-Time (Scenario Analysis Engine):</strong>
            <p className="text-stone-700 mt-0.5 font-medium">
              Geser slider parameter intervensi di bawah ini. Skor <strong className="text-amber-900 font-semibold">CERI, EPI, dan RCI</strong> di seluruh kartu analisis dan grafik visualisasi aplikasi akan langsung diperbarui secara <strong className="text-[#2D4526] font-bold">real-time</strong>.
            </p>
          </div>
        </div>

        <button
          onClick={onResetParams}
          className="px-3 py-1.5 rounded-lg bg-white hover:bg-stone-100 text-stone-800 font-bold text-xs flex items-center space-x-1 shrink-0 border border-stone-300 shadow-2xs cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-stone-600" />
          <span>Reset Skenario</span>
        </button>
      </div>

      {/* Quick Scenario Presets */}
      <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2">
        <div className="flex items-center space-x-2 text-xs font-extrabold text-slate-800">
          <Sparkles className="w-4 h-4 text-[#4A6741]" />
          <span>Skenario Preset Kebijakan Publik Cepat:</span>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => applyPreset('coastal')}
            className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 font-bold transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <span>🌊 Skenario Pesisir & Rob (Polder + Tanggul)</span>
          </button>
          <button
            onClick={() => applyPreset('ktb')}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <span>🛡️ Skenario Komunitas Tangguh Bencana (KTB)</span>
          </button>
          <button
            onClick={() => applyPreset('green')}
            className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 font-bold transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <span>🌿 Skenario RTH & Kualitas Udara</span>
          </button>
          <button
            onClick={() => applyPreset('max')}
            className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 font-bold transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <span>🚀 Skenario Intervensi Komprehensif APBD</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Controls + Before/After Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div className="flex items-center space-x-2">
              <Sliders className="w-5 h-5 text-[#4A6741]" />
              <h3 className="font-extrabold text-slate-900 text-base">Slider Parameter Intervensi Real-Time</h3>
            </div>
            <span className="text-xs font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded-md border border-[#C5D6C1]">
              Kel. {kelurahan.name}
            </span>
          </div>

          {/* Master Budget Slider */}
          <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <div className="flex items-center space-x-1.5 text-emerald-900">
                <DollarSign className="w-4 h-4 text-emerald-700" />
                <span>Total Estimasi Alokasi Anggaran APBD (Rp Miliar):</span>
              </div>
              <span className="text-emerald-900 font-mono font-extrabold text-sm">
                Rp {currentBudgetBillions} Miliar
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="0.5"
              value={currentBudgetBillions}
              onChange={e => handleBudgetSliderChange(Number(e.target.value))}
              className="w-full accent-[#2D4526] bg-emerald-200 h-2.5 rounded-lg cursor-pointer"
            />
            <p className="text-[10px] text-emerald-800 font-medium">
              Menggeser slider anggaran akan secara otomatis mengalokasikan persentase peningkatan ke indikator banjir, KTB, RTH, dan infrastruktur.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Slider 1: Flood Mitigation */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">1. Pengurangan Dampak Banjir & Rob:</span>
                <span className="text-[#2D4526] font-mono font-extrabold">-{params.floodMitigationBoost}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={params.floodMitigationBoost}
                onChange={e => onParamsChange({ ...params, floodMitigationBoost: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Pembangunan & rehabilitasi stasiun pompa polder serta peninggian tanggul rob laut.
              </p>
            </div>

            {/* Slider 2: KTB Preparedness */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">2. Peningkatan Kesiapsiagaan KTB / BPBD:</span>
                <span className="text-[#2D4526] font-mono font-extrabold">+{params.ktbPreparednessUpgrade} poin</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={params.ktbPreparednessUpgrade}
                onChange={e => onParamsChange({ ...params, ktbPreparednessUpgrade: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Pelatihan evakuasi mandiri, posko logistik darurat, dan relawan tanggap kebencanaan tingkat RW.
              </p>
            </div>

            {/* Slider 3: Green Infrastructure */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">3. Ekspansi Ruang Terbuka Hijau (RTH):</span>
                <span className="text-[#2D4526] font-mono font-extrabold">+{params.greenInfrastructureBoost}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={params.greenInfrastructureBoost}
                onChange={e => onParamsChange({ ...params, greenInfrastructureBoost: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Pembangunan taman resapan publik, biopori komunal, dan penghijauan kawasan padat.
              </p>
            </div>

            {/* Slider 4: Infrastructure Fortification */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">4. Perkuatan Drainase Mikro & Sub-Struktur:</span>
                <span className="text-[#2D4526] font-mono font-extrabold">+{params.infrastructureFortification}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={params.infrastructureFortification}
                onChange={e => onParamsChange({ ...params, infrastructureFortification: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Normalisasi saluran drainase permukiman dan penataan akses evakuasi darurat.
              </p>
            </div>

            {/* Slider 5: Air Quality */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">5. Pengendalian Polusi Udara (ISPU):</span>
                <span className="text-[#2D4526] font-mono font-extrabold">-{params.airQualityImprovement}% ISPU</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={params.airQualityImprovement}
                onChange={e => onParamsChange({ ...params, airQualityImprovement: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Penyaringan zona industri, pembatasan emisi kendaraan lokal, dan zona bebas asap.
              </p>
            </div>

            {/* Slider 6: Circular Economy & Bank Sampah */}
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-emerald-950 font-extrabold">6. Ekspansi Bank Sampah & Daur Ulang Organik (Sirkular):</span>
                <span className="text-emerald-900 font-mono font-extrabold">+{params.wasteRecyclingBoost || 0}% Boost</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={params.wasteRecyclingBoost || 0}
                onChange={e => onParamsChange({ ...params, wasteRecyclingBoost: Number(e.target.value) })}
                className="w-full accent-emerald-700 bg-emerald-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-emerald-800 font-medium">
                Pemberdayaan unit bank sampah RW, mesin komposting organik, dan reduksi langsung beban TPA Jatibarang.
              </p>
            </div>

            {/* Slider 7: Healthcare Access */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
              <div className="flex justify-between font-bold">
                <span className="text-slate-900">7. Perluasan Akses Puskesmas & Ambulans 112:</span>
                <span className="text-[#2D4526] font-mono font-extrabold">+{params.healthcareFacilityExpansion}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={params.healthcareFacilityExpansion}
                onChange={e => onParamsChange({ ...params, healthcareFacilityExpansion: Number(e.target.value) })}
                className="w-full accent-[#4A6741] bg-stone-200 h-2 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-stone-500 font-medium">
                Penambahan pos Puskesmas pembantu dan percepatan response time darurat medis 112.
              </p>
            </div>
          </div>
        </div>

        {/* Before / After Impact Comparison Column */}
        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="font-extrabold text-slate-900 text-base">Hasil Skenario Intervensi Real-Time</h3>
              <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded-md border border-[#C5D6C1]">
                REAL-TIME CERI
              </span>
            </div>

            <div className="space-y-3">
              {/* CERI Score Delta */}
              <div className="p-4 rounded-xl bg-[#E8EFE6]/60 border border-[#C5D6C1] flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-stone-600 uppercase font-extrabold tracking-wider block">
                    Indeks Ketahanan (CERI)
                  </span>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-stone-400 font-mono text-xl line-through">
                      {simulationResult.baseline.ceriScore ?? 'N/A'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#4A6741]" />
                    <span className="text-3xl font-extrabold font-mono text-[#2D4526]">
                      {simulationResult.simulated.ceriScore ?? 'N/A'}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-lg font-extrabold font-mono text-[#2D4526] bg-white px-3 py-1 rounded-lg border border-[#C5D6C1] shadow-2xs">
                    +{simulationResult.ceriDelta} Poin
                  </span>
                  <span className="text-[10px] text-stone-600 block mt-1 font-semibold">Peningkatan Skala</span>
                </div>
              </div>

              {/* EPI Pressure Delta */}
              <div className="p-3.5 rounded-xl bg-orange-50/60 border border-orange-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-stone-700 font-semibold block">Indeks Tekanan (EPI):</span>
                  <span className="text-slate-800 font-mono font-bold">
                    {simulationResult.baseline.epiScore} → <strong className="text-orange-700">{simulationResult.simulated.epiScore}</strong>
                  </span>
                </div>
                <span className="font-mono font-extrabold text-orange-800 bg-white px-2.5 py-1 rounded-md border border-orange-200">
                  {simulationResult.epiDelta} Poin
                </span>
              </div>

              {/* RCI Recovery Delta */}
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-stone-700 font-semibold block">Kapasitas Pemulihan (RCI):</span>
                  <span className="text-slate-800 font-mono font-bold">
                    {simulationResult.baseline.rciScore} → <strong className="text-[#2D4526]">{simulationResult.simulated.rciScore}</strong>
                  </span>
                </div>
                <span className="font-mono font-extrabold text-[#2D4526] bg-white px-2.5 py-1 rounded-md border border-[#C5D6C1]">
                  +{simulationResult.rciDelta} Poin
                </span>
              </div>

              {/* Cost & Efficiency Card */}
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-amber-900">Estimasi Anggaran APBD:</span>
                  <span className="font-mono font-bold text-amber-900">Rp {simulationResult.estimatedBudgetMiliar} Miliar</span>
                </div>
                <div className="flex justify-between items-center text-[11px] text-stone-600">
                  <span>Rasio Efisiensi Biaya:</span>
                  <span className="font-mono font-semibold text-slate-800">
                    {simulationResult.costPerCERIPoint > 0 ? `Rp ${simulationResult.costPerCERIPoint} Miliar / +1 Poin CERI` : 'N/A'}
                  </span>
                </div>
              </div>

              {/* Supabase Save Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveSimulationToDb}
                  disabled={isSavingSimulation}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#2D4526] hover:bg-[#23371e] text-white font-extrabold text-xs transition-all shadow-sm flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  <Database className="w-4 h-4 text-emerald-300" />
                  <span>{isSavingSimulation ? 'Menyimpan Skenario...' : 'Simpan Hasil Simulasi ke Supabase DB'}</span>
                </button>
                {saveSuccessMessage && (
                  <p className="text-[11px] font-bold text-emerald-800 mt-1.5 text-center animate-fade-in flex items-center justify-center space-x-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{saveSuccessMessage}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200 text-[11px] text-stone-600 font-medium leading-relaxed">
            <p>
              💡 <strong className="text-slate-900 font-bold">Analisis Efisiensi Kebijakan:</strong> Hasil simulasi ini berlaku secara instan di seluruh kartu analisis utama, matriks kuadran, dan peta ketahanan Kota Semarang.
            </p>
          </div>
        </div>
      </div>

      {/* Intervention Priority Matrix */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center space-x-2.5">
            <Zap className="w-5 h-5 text-amber-700" />
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Matriks Prioritas Intervensi Wilayah</h3>
              <p className="text-xs text-stone-500 font-medium">Dihitung berdasarkan (Ekspektasi Peningkatan CERI × Jumlah Penduduk Terdampak × Kelayakan)</p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
            Urutan Keputusan
          </span>
        </div>

        <div className="space-y-3">
          {priorityMatrix.map((item, index) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-stone-50/80 border border-stone-200 hover:border-amber-400 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-amber-900 font-mono bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200 text-[10px]">
                    PRIORITAS #{index + 1}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                  <span className="text-[10px] text-stone-600 px-2 py-0.5 bg-stone-200 rounded-md font-medium">
                    Kec. {item.targetKecamatan}
                  </span>
                </div>
                <p className="text-stone-600 text-xs leading-relaxed font-medium">{item.recommendation}</p>
              </div>

              <div className="flex items-center space-x-4 shrink-0 font-mono">
                <div className="text-right">
                  <span className="text-[#2D4526] font-extrabold block">+{item.expectedCERIDelta} CERI</span>
                  <span className="text-[10px] text-stone-500 font-medium">Ekspektasi Delta</span>
                </div>

                <div className="text-right">
                  <span className="text-slate-900 font-extrabold block">{item.affectedPopulation.toLocaleString()} Jiwa</span>
                  <span className="text-[10px] text-stone-500 font-medium">Penduduk Terdampak</span>
                </div>

                <div className="p-2 rounded-lg bg-white border border-stone-200 text-right">
                  <span className="text-amber-900 font-extrabold block text-[11px]">Effort: {item.estimatedEffort}</span>
                  <span className="text-[9px] text-stone-500 uppercase font-medium block">Asumsi Usaha</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
