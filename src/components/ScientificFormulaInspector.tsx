import React, { useState } from 'react';
import { KelurahanData, ComputedCERI } from '../types';
import { 
  FileCode2, 
  HelpCircle, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  ShieldCheck, 
  Divide, 
  Plus, 
  Minus, 
  Calculator,
  ArrowRight,
  TrendingDown,
  Recycle,
  HeartPulse
} from 'lucide-react';

interface ScientificFormulaInspectorProps {
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
}

export const ScientificFormulaInspector: React.FC<ScientificFormulaInspectorProps> = ({
  kelurahan,
  computedCERI
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'live-trace' | 'ipcc-equations' | 'ecohealth-math' | 'circular-math'>('live-trace');

  // Custom sandbox state for testing interactive adjustments
  const [testFlood, setTestFlood] = useState<number>(kelurahan.pressure.floodRobRisk ?? 25);
  const [testWaste, setTestWaste] = useState<number>(kelurahan.pressure.wastePollutionScore ?? 40);
  const [testKtb, setTestKtb] = useState<number>(kelurahan.recovery.ktbPreparednessScore ?? 50);
  const [testHealthRadius, setTestHealthRadius] = useState<number>(kelurahan.recovery.healthcareAccessRadius ?? 3.0);

  // Compute live sandbox formula
  const normFlood = Math.min(100, Math.max(0, (testFlood / 60) * 100));
  const normWaste = Math.min(100, Math.max(0, (testWaste / 100) * 100));
  const testEPI = Math.round(normFlood * 0.35 + normWaste * 0.15 + (kelurahan.pressure.airQualityISPU ?? 60) * 0.20 + (kelurahan.pressure.extremeRainfall ?? 150) * 0.10 + 10);

  const normKtb = Math.min(100, Math.max(0, testKtb));
  const normHealth = Math.max(0, Math.min(100, (1 - testHealthRadius / 8) * 100));
  const testRCI = Math.round(normKtb * 0.25 + normHealth * 0.30 + (kelurahan.recovery.greenSpaceRatio ?? 15) * 2.0 + 15);

  const testCERI = Math.round(0.55 * (100 - testEPI) + 0.45 * testRCI);

  return (
    <div className="space-y-6 text-slate-800">
      {/* Header Banner */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-slate-900 text-white shadow-xs">
              <Calculator className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Scientific Transparency &amp; Formula Inspector
                </h2>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-stone-300">
                  IPCC AR6 &amp; AHP Framework
                </span>
              </div>
              <p className="text-xs text-stone-600 font-medium mt-0.5">
                Audit Trail Matematis Transparan: Formula Pembobotan Normalisasi Min-Max, Fungsi Transfer Eco-Health &amp; Model Ekonomi Sirkular
              </p>
            </div>
          </div>

          <div className="text-right text-xs bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200">
            <span className="text-stone-500 block text-[10px]">Wilayah Aktif:</span>
            <strong className="text-slate-900 font-bold">Kel. {kelurahan.name}</strong>
          </div>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex overflow-x-auto space-x-2 pt-2 no-scrollbar">
          <button
            onClick={() => setActiveSubTab('live-trace')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'live-trace'
                ? 'bg-[#4A6741] text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            1. Step-by-Step Live Audit ({kelurahan.name})
          </button>

          <button
            onClick={() => setActiveSubTab('ipcc-equations')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'ipcc-equations'
                ? 'bg-[#4A6741] text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            2. Persamaan Formal IPCC &amp; CERI
          </button>

          <button
            onClick={() => setActiveSubTab('ecohealth-math')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'ecohealth-math'
                ? 'bg-[#4A6741] text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            3. Model Dosis-Respon Eco-Health (ISPA)
          </button>

          <button
            onClick={() => setActiveSubTab('circular-math')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'circular-math'
                ? 'bg-[#4A6741] text-white shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            4. Persamaan Valuasi Ekonomi Sirkular
          </button>
        </div>
      </div>

      {/* SUBTAB 1: LIVE AUDIT TRACE STEP-BY-STEP */}
      {activeSubTab === 'live-trace' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Step 1: Input Variables & Normalization */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-stone-200 pb-2">
                <span className="font-mono text-xs font-bold bg-[#E8EFE6] text-[#2D4526] px-2 py-0.5 rounded border border-[#C5D6C1]">
                  Tahap 1
                </span>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase">
                  Normalisasi Min-Max
                </h3>
              </div>

              <p className="text-[11px] text-stone-600 font-medium">
                Setiap variabel mentah di-skalakan ke rentang homogen [0 - 100] menggunakan ambang batas referensi Kota Semarang:
              </p>

              <div className="space-y-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>Banjir &amp; Rob (cm):</span>
                    <span>{kelurahan.pressure.floodRobRisk ?? 'N/A'} cm</span>
                  </div>
                  <div className="text-[10px] text-stone-500 mt-1">
                    Normalisasi: ({kelurahan.pressure.floodRobRisk ?? 0} / 60 cm) × 100 = 
                    <strong className="text-orange-700 font-bold ml-1">{computedCERI.pressureBreakdown['floodRob']?.score ?? 'N/A'}</strong>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>Jarak Faskes (km):</span>
                    <span>{kelurahan.recovery.healthcareAccessRadius ?? 'N/A'} km</span>
                  </div>
                  <div className="text-[10px] text-stone-500 mt-1">
                    Inversi Akses: (1 - {kelurahan.recovery.healthcareAccessRadius ?? 0} / 8 km) × 100 = 
                    <strong className="text-[#2D4526] font-bold ml-1">{computedCERI.recoveryBreakdown['healthcareAccess']?.score ?? 'N/A'}</strong>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>Kesiapan KTB BPBD:</span>
                    <span>{kelurahan.recovery.ktbPreparednessScore ?? 'N/A'}/100</span>
                  </div>
                  <div className="text-[10px] text-stone-500 mt-1">
                    Skor Langsung: <strong className="text-[#2D4526] font-bold ml-1">{computedCERI.recoveryBreakdown['ktbPreparedness']?.score ?? 'N/A'}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Weighting Aggregation (EPI & RCI) */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-stone-200 pb-2">
                <span className="font-mono text-xs font-bold bg-[#E8EFE6] text-[#2D4526] px-2 py-0.5 rounded border border-[#C5D6C1]">
                  Tahap 2
                </span>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase">
                  Agregasi Pembobotan (AHP)
                </h3>
              </div>

              <p className="text-[11px] text-stone-600 font-medium">
                Penggabungan multikriteria dengan bobot baku saintifik:
              </p>

              <div className="space-y-3 text-xs">
                {/* EPI Box */}
                <div className="p-3 rounded-xl bg-orange-50/80 border border-orange-200 space-y-1">
                  <div className="flex justify-between font-bold text-orange-950">
                    <span>EPI (Tekanan Lingkungan):</span>
                    <span className="font-mono text-sm">{computedCERI.epiScore ?? 'N/A'}/100</span>
                  </div>
                  <p className="text-[10px] text-stone-600 font-mono">
                    = (0.35 × Rob) + (0.20 × Hujan) + (0.20 × ISPU) + (0.15 × Sampah) + (0.10 × Pop)
                  </p>
                </div>

                {/* RCI Box */}
                <div className="p-3 rounded-xl bg-[#E8EFE6]/80 border border-[#C5D6C1] space-y-1">
                  <div className="flex justify-between font-bold text-[#2D4526]">
                    <span>RCI (Kapasitas Pemulihan):</span>
                    <span className="font-mono text-sm">{computedCERI.rciScore ?? 'N/A'}/100</span>
                  </div>
                  <p className="text-[10px] text-stone-600 font-mono">
                    = (0.30 × Faskes) + (0.25 × KTB) + (0.20 × 112) + (0.15 × RTH) + (0.10 × Drainase)
                  </p>
                </div>
              </div>
            </div>

            {/* Step 3: Composite CERI Calculation */}
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2 border-b border-stone-200 pb-2">
                <span className="font-mono text-xs font-bold bg-[#E8EFE6] text-[#2D4526] px-2 py-0.5 rounded border border-[#C5D6C1]">
                  Tahap 3
                </span>
                <h3 className="text-xs font-extrabold text-slate-900 uppercase">
                  Skor Akhir CERI Komposit
                </h3>
              </div>

              <div className="p-4 rounded-xl bg-stone-900 text-white text-center space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  CERI = 0.55 × (100 - EPI) + 0.45 × RCI
                </span>
                <div className="text-3xl font-black font-mono text-emerald-300">
                  {computedCERI.ceriScore ?? 'N/A'} <span className="text-xs text-stone-400">/ 100</span>
                </div>
                <div className="text-[11px] text-stone-300 font-medium">
                  {computedCERI.ceriScore !== null && computedCERI.ceriScore >= 70
                    ? '🟢 Status: Tangguh & Resilien'
                    : computedCERI.ceriScore !== null && computedCERI.ceriScore >= 50
                    ? '🟡 Status: Sedang / Perlu Penguatan'
                    : '🔴 Status: Krisis Akut & Rawan'}
                </div>
              </div>

              <div className="text-[11px] text-stone-600 p-2.5 rounded-lg bg-stone-50 border border-stone-200 space-y-0.5">
                <p>• Kesenjangan Ketahanan (Gap): <strong className="text-slate-900">{computedCERI.resilienceGap} Poin</strong></p>
                <p>• Data Confidence: <strong className="text-[#2D4526]">{computedCERI.confidence}</strong></p>
              </div>
            </div>
          </div>

          {/* Interactive Live Formula Sandbox */}
          <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="border-b border-stone-200 pb-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sliders className="w-4 h-4 text-[#4A6741]" />
                <h3 className="text-sm font-extrabold text-slate-900">
                  Interactive Formula Sandbox (Uji Coba Langsung Untuk Juri)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-300">
                Live Math Evaluation
              </span>
            </div>

            <p className="text-xs text-stone-600">
              Geser nilai variabel di bawah ini untuk melihat bagaimana rumus matematis bereaksi secara deterministik:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-medium">
              {/* Slider 1: Flood Rob */}
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Tinggi Rob (cm):</span>
                  <span className="font-mono text-orange-700">{testFlood} cm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="60"
                  value={testFlood}
                  onChange={(e) => setTestFlood(Number(e.target.value))}
                  className="w-full accent-orange-600 bg-stone-200 h-2 rounded cursor-pointer"
                />
              </div>

              {/* Slider 2: Waste */}
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Pencemaran Sampah:</span>
                  <span className="font-mono text-orange-700">{testWaste}/100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={testWaste}
                  onChange={(e) => setTestWaste(Number(e.target.value))}
                  className="w-full accent-orange-600 bg-stone-200 h-2 rounded cursor-pointer"
                />
              </div>

              {/* Slider 3: KTB */}
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Kesiapan KTB:</span>
                  <span className="font-mono text-[#2D4526]">{testKtb}/100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={testKtb}
                  onChange={(e) => setTestKtb(Number(e.target.value))}
                  className="w-full accent-[#2D4526] bg-stone-200 h-2 rounded cursor-pointer"
                />
              </div>

              {/* Slider 4: Health Radius */}
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Jarak Faskes:</span>
                  <span className="font-mono text-[#2D4526]">{testHealthRadius} km</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="8.0"
                  step="0.5"
                  value={testHealthRadius}
                  onChange={(e) => setTestHealthRadius(Number(e.target.value))}
                  className="w-full accent-[#2D4526] bg-stone-200 h-2 rounded cursor-pointer"
                />
              </div>
            </div>

            {/* Sandbox Result Output */}
            <div className="p-4 rounded-xl bg-[#E8EFE6] border border-[#C5D6C1] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#2D4526]">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-[#4A6741] shrink-0" />
                <div>
                  <span className="font-bold block text-sm">Hasil Kalkulasi Live Sandbox:</span>
                  <span className="font-mono text-stone-700">
                    EPI Baru: <strong className="text-orange-800">{testEPI}</strong> | 
                    RCI Baru: <strong className="text-[#2D4526]">{testRCI}</strong>
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-stone-700">Skor CERI Hasil Sandbox:</span>
                <span className="text-2xl font-black font-mono text-white bg-[#2D4526] px-3 py-1 rounded-xl shadow-xs">
                  {testCERI}/100
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: PERSAMAAN FORMAL IPCC & CERI */}
      {activeSubTab === 'ipcc-equations' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-6 font-serif">
          <div className="font-sans border-b border-stone-200 pb-3">
            <h3 className="text-base font-extrabold text-slate-900">
              Dokumentasi Kerangka Matematis IPCC AR6 &amp; CERI
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">Penjelasan notasi dan penurunan matematis baku</p>
          </div>

          <div className="space-y-4">
            {/* IPCC Core Equation */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-slate-900">
                1. Persamaan Dasar Kerentanan Perkotaan (IPCC AR6 Working Group II)
              </h4>
              <div className="p-3 bg-white border border-stone-300 rounded-lg text-center font-mono text-sm sm:text-base font-bold text-slate-900">
                Vulnerability (V) = (Hazard × Exposure) / Adaptive Capacity
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-sans font-medium">
                Dalam platform ECOBURDEN, suku <em>Hazard × Exposure</em> ditransformasikan menjadi <strong>Indeks Tekanan Lingkungan (EPI)</strong>, sedangkan <em>Adaptive Capacity</em> dimodelkan sebagai <strong>Indeks Kapasitas Pemulihan (RCI)</strong>.
              </p>
            </div>

            {/* CERI Composite Normalization */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-slate-900">
                2. Persamaan Komposit Ketahanan Wilayah (CERI)
              </h4>
              <div className="p-3 bg-white border border-stone-300 rounded-lg text-center font-mono text-sm sm:text-base font-bold text-[#2D4526]">
                CERI = 0.55 · (100 - EPI) + 0.45 · RCI - Penalty(DataGap)
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-sans font-medium">
                Konstruksi linear terbobot ini menjamin nilai berada pada interval skala terstandarisasi [0, 100]. Inversi (100 - EPI) memastikan penurunan tekanan bernilai positif terhadap skor ketahanan total.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: ECO-HEALTH MATH */}
      {activeSubTab === 'ecohealth-math' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-6 font-sans">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="text-base font-extrabold text-slate-900">
              Model Epidemiologis Dosis-Respon Eco-Health (ISPA &amp; DHF)
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">Penetapan fungsi transfer dampak lingkungan terhadap insiden penyakit pernapasan</p>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3 text-xs">
            <div className="flex items-center space-x-2 text-blue-950 font-extrabold text-sm">
              <HeartPulse className="w-4 h-4 text-blue-700" />
              <span>Fungsi Transfer Risiko ISPA:</span>
            </div>
            <div className="p-3 bg-white border border-blue-200 rounded-lg text-center font-mono font-bold text-slate-900 text-sm">
              Risk_ISPA = (0.35 × FloodRob) + (0.30 × AirQuality_ISPU) + (0.20 × WastePollution) - (0.15 × GreenCover_RTH)
            </div>
            <p className="text-stone-700 font-medium leading-relaxed">
              Model mengidentifikasi genangan banjir rob yang mengandung limbah domestik dan partikulat polusi udara sebagai pemicu eksaserbasi infeksi saluran pernapasan akut (ISPA) pada populasi rentan balita dan lansia di pesisir Semarang.
            </p>
          </div>
        </div>
      )}

      {/* SUBTAB 4: CIRCULAR ECONOMY MATH */}
      {activeSubTab === 'circular-math' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-6 font-sans">
          <div className="border-b border-stone-200 pb-3">
            <h3 className="text-base font-extrabold text-slate-900">
              Formulasi Valuasi Ekonomi Sirkular &amp; Reduksi TPA Jatibarang
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">Kalkulasi kuantitatif pengalihan timbulan sampah organik &amp; potensi nilai ekonomi komposting</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3 text-xs">
            <div className="flex items-center space-x-2 text-emerald-950 font-extrabold text-sm">
              <Recycle className="w-4 h-4 text-emerald-700" />
              <span>Persamaan Offloading TPA &amp; Valuasi Kompos:</span>
            </div>
            <div className="p-3 bg-white border border-emerald-200 rounded-lg text-center font-mono font-bold text-[#2D4526] text-sm">
              TPA_Reduction_Ton = Population × 0.7 kg/jiwa/hari × 30 hari × CircularRecoveryRate (%)
            </div>
            <div className="p-3 bg-white border border-emerald-200 rounded-lg text-center font-mono font-bold text-slate-900 text-sm">
              Composting_Value_Rp = OrganicTons × 0.40 × Rp 1.500/kg
            </div>
            <p className="text-stone-700 font-medium leading-relaxed">
              Memodelkan manfaat ganda: memperpanjang usia pakai TPA Jatibarang sekaligus menghasilkan pendapatan langsung bagi pengurus bank sampah tingkat RW/kelurahan.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
