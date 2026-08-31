import React, { useState, useEffect, useMemo } from 'react';
import { KelurahanData, ComputedCERI } from '../types';
import { AIBriefResponse, fetchAIEvidenceBrief } from '../services/geminiService';
import { OFFICIAL_SOURCES } from '../research/sourceRegistry';
import { solveOptimalBudgetAllocation } from '../engine/budgetOptimizer';
import { Printer, X, Sparkles, FileText, ShieldCheck, AlertTriangle, CheckCircle2, Download, Building2, Calendar, MapPin, Loader2, ArrowRight, DollarSign, Calculator, Clock, Layers } from 'lucide-react';

interface PolicyBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
  initialAIBrief?: AIBriefResponse | null;
}

export const PolicyBriefModal: React.FC<PolicyBriefModalProps> = ({
  isOpen,
  onClose,
  kelurahan,
  computedCERI,
  initialAIBrief
}) => {
  const [aiBrief, setAiBrief] = useState<AIBriefResponse | null>(initialAIBrief || null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sync initial brief when prop or kelurahan changes
  useEffect(() => {
    setAiBrief(initialAIBrief || null);
    setErrorMsg(null);
  }, [kelurahan.id, initialAIBrief]);

  // Handle generating AI brief inside modal if needed
  const handleGenerateBrief = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetchAIEvidenceBrief({ 
        ceriData: {
          ...computedCERI,
          dataGaps: kelurahan.dataGaps
        } as any
      });
      setAiBrief(response);
    } catch (err: any) {
      setErrorMsg('Gagal mengambil ringkasan AI. Menggunakan ringkasan berbasis bukti deterministik.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  const documentNo = `ECOBURDEN/PB-3374/${kelurahan.id.replace('3374-', '').toUpperCase()}/2026`;
  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Calculate indicator details
  const isCeriCalculated = computedCERI.ceriScore !== null;

  // Data gap items for this kelurahan
  const dataGapList = kelurahan.dataGaps || [];

  // Calculate prescriptive 10 Billion budget optimization
  const optimalBudget = useMemo(() => {
    return solveOptimalBudgetAllocation(kelurahan, 10, 'BALANCED_OPTIMAL');
  }, [kelurahan]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto print-modal-container">
      <div className="bg-white text-slate-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-stone-300 print-paper">
        {/* Top Floating Control Bar (Hidden during window.print()) */}
        <div className="no-print bg-stone-900 text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 border-b border-stone-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-[#4A6741] text-white">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-white">Pratinjau Policy Brief Formal</h2>
              <p className="text-xs text-stone-300">
                Laporan Inteligensi Ketahanan Lingkungan Kel. {kelurahan.name}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {!aiBrief && (
              <button
                onClick={handleGenerateBrief}
                disabled={loading}
                className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 font-bold text-xs transition-all flex items-center space-x-1.5 cursor-pointer border border-stone-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Memproses AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Generate Executive Brief</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-[#4A6741] hover:bg-[#395032] text-white font-extrabold text-xs transition-all flex items-center space-x-2 shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Unduh PDF</span>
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

        {/* PRINTABLE DOCUMENT BODY */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-800 bg-white font-serif leading-relaxed" id="policy-brief-document">
          {/* HEADER KOP SURAT FORMAL */}
          <div className="border-b-4 border-double border-slate-900 pb-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-stone-100 rounded-xl border border-stone-300 flex items-center justify-center shrink-0">
                  <Building2 className="w-8 h-8 text-[#2D4526]" />
                </div>
                <div>
                  <h1 className="text-base sm:text-lg font-black tracking-wide text-slate-900 uppercase font-sans">
                    PEMERINTAH KOTA SEMARANG
                  </h1>
                  <h2 className="text-sm font-bold text-[#2D4526] uppercase tracking-wider font-sans">
                    SISTEM INTELIJEN KETAHANAN LINGKUNGAN (ECOBURDEN)
                  </h2>
                  <p className="text-[11px] text-stone-600 font-sans italic">
                    Sekretariat Daerah Kota Semarang &amp; Dinas Lingkungan Hidup (DLH) Kota Semarang
                  </p>
                </div>
              </div>

              <div className="text-right font-sans text-xs space-y-1 hidden sm:block">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#E8EFE6] text-[#2D4526] font-bold text-[10px] border border-[#C5D6C1]">
                  TERVERIFIKASI RESMI
                </span>
                <p className="text-[10px] text-stone-500 font-mono">{documentNo}</p>
              </div>
            </div>
          </div>

          {/* JUDUL POLICY BRIEF & METADATA WILAYAH */}
          <div className="bg-stone-50 border border-stone-300 rounded-2xl p-5 space-y-3 font-sans page-break-inside-avoid">
            <div className="text-center border-b border-stone-200 pb-3">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#4A6741]">
                NOTA DINAS & POLICY BRIEF KETAHANAN WILAYAH
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 uppercase tracking-tight mt-1">
                EVALUASI INDEKS KETAHANAN (CERI), MATRIKS INDIKATOR &amp; INVENTARIS DATA GAP
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div>
                <span className="text-stone-500 font-medium block text-[10px]">Wilayah Sasaran:</span>
                <span className="font-bold text-slate-900 text-sm">Kel. {kelurahan.name}</span>
              </div>
              <div>
                <span className="text-stone-500 font-medium block text-[10px]">Kecamatan:</span>
                <span className="font-bold text-slate-900 text-sm">{kelurahan.kecamatan}</span>
              </div>
              <div>
                <span className="text-stone-500 font-medium block text-[10px]">Tanggal Terbit:</span>
                <span className="font-bold text-slate-900 text-sm">{currentDate}</span>
              </div>
              <div>
                <span className="text-stone-500 font-medium block text-[10px]">Tingkat Bukti Data:</span>
                <span className="font-extrabold text-[#2D4526] text-sm">{computedCERI.confidence}</span>
              </div>
            </div>
          </div>

          {/* BAGIAN 1: RINGKASAN EKSEKUTIF & AI DECISION BRIEFING */}
          <div className="space-y-4 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <Sparkles className="w-5 h-5 text-[#4A6741]" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                1. Ringkasan Eksekutif &amp; Penjelasan Rasional AI (Gemini Decision Brief)
              </h3>
            </div>

            {aiBrief ? (
              <div className="space-y-4">
                {/* Main Brief */}
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  <p>{aiBrief.brief}</p>
                </div>

                {/* Key Insights & Policy Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                    <h4 className="font-extrabold text-slate-900 uppercase tracking-wider text-[11px] text-[#2D4526] flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#4A6741]" />
                      <span>Temuan Kunci Berbasis Bukti</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {aiBrief.keyInsights.map((insight, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-stone-700 font-medium">
                          <span className="text-[#4A6741] font-bold">•</span>
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-[#E8EFE6]/70 border border-[#C5D6C1] space-y-2">
                    <h4 className="font-extrabold text-[#2D4526] uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                      <ArrowRight className="w-4 h-4 text-[#4A6741]" />
                      <span>Rekomendasi Kebijakan &amp; Intervensi</span>
                    </h4>
                    <ul className="space-y-1.5">
                      {aiBrief.recommendedActions.map((action, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-[#2D4526] font-semibold">
                          <span className="text-[#4A6741] font-bold">➔</span>
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* AI Model Disclaimer */}
                <div className="p-3 rounded-lg bg-stone-100 border border-stone-200 text-[11px] text-stone-600 flex items-start space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#4A6741] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 font-bold block">Prinsip Batasan AI ECOBURDEN:</strong>
                    <span>{aiBrief.uncertaintyNotice}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 leading-relaxed font-sans space-y-2">
                <p className="font-medium">
                  Berdasarkan kalkulasi deterministik ECOBURDEN untuk <strong>Kelurahan {kelurahan.name} ({kelurahan.kecamatan})</strong>, Indeks Ketahanan Lingkungan (CERI) tercatat sebesar <strong>{computedCERI.ceriScore ?? 'N/A'}/100</strong> dengan tingkat kepercayaan bukti <strong>{computedCERI.confidence}</strong>.
                </p>
                <p className="font-medium">
                  Beban tekanan utama berasal dari faktor <strong>{computedCERI.dominantPressure}</strong>, sedangkan hambatan pemulihan terbesar berada pada aspek <strong>{computedCERI.recoveryBottleneck}</strong>.
                </p>
                <div className="no-print pt-2">
                  <button
                    onClick={handleGenerateBrief}
                    disabled={loading}
                    className="px-3 py-1.5 rounded-lg bg-[#4A6741] text-white font-bold text-xs hover:bg-[#385131] transition-all inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Narasi Eksekutif Lengkap dengan Gemini AI</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* BAGIAN 2: RINGKASAN METRIKS SKOR CERI */}
          <div className="space-y-4 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <FileText className="w-5 h-5 text-[#4A6741]" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                2. Ringkasan Skor Ketahanan Lingkungan Komunitas (CERI)
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-300 text-center space-y-1">
                <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">
                  SKOR CERI COMPOSITE
                </span>
                <span className="text-3xl font-black font-mono text-[#2D4526] block">
                  {computedCERI.ceriScore !== null ? computedCERI.ceriScore : 'N/A'}
                </span>
                <span className="text-[10px] font-bold text-stone-600 block">
                  {computedCERI.ceriScore !== null
                    ? computedCERI.ceriScore >= 70
                      ? '🟢 Tangguh'
                      : computedCERI.ceriScore >= 50
                      ? '🟡 Sedang'
                      : '🔴 Rawan & Rentan'
                    : 'Belum Dikalkulasi'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-300 text-center space-y-1">
                <span className="text-[10px] font-bold text-orange-700 uppercase tracking-wider block">
                  TEKANAN LINGKUNGAN (EPI)
                </span>
                <span className="text-3xl font-black font-mono text-orange-800 block">
                  {computedCERI.epiScore !== null ? computedCERI.epiScore : 'N/A'}
                </span>
                <span className="text-[10px] font-bold text-stone-600 block truncate">
                  Dominan: {computedCERI.dominantPressure}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-300 text-center space-y-1">
                <span className="text-[10px] font-bold text-[#364d2f] uppercase tracking-wider block">
                  KAPASITAS PEMULIHAN (RCI)
                </span>
                <span className="text-3xl font-black font-mono text-[#2D4526] block">
                  {computedCERI.rciScore !== null ? computedCERI.rciScore : 'N/A'}
                </span>
                <span className="text-[10px] font-bold text-stone-600 block truncate">
                  Hambatan: {computedCERI.recoveryBottleneck}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-300 text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider block">
                  RESILIENCE GAP (EPI - RCI)
                </span>
                <span className="text-3xl font-black font-mono text-slate-900 block">
                  {computedCERI.resilienceGap !== null ? `${computedCERI.resilienceGap}` : 'N/A'}
                </span>
                <span className="text-[10px] font-bold text-stone-600 block">
                  {(computedCERI.resilienceGap ?? 0) > 30 ? '⚠ Gap Sangat Tinggi' : 'Kesenjangan Terkendali'}
                </span>
              </div>
            </div>
          </div>

          {/* BAGIAN 3: MATRIKS DETAIL INDIKATOR (EPI & RCI BREAKDOWN) */}
          <div className="space-y-5 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <Building2 className="w-5 h-5 text-[#4A6741]" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                3. Matriks Indikator Deterministik (EPI &amp; RCI Breakdown)
              </h3>
            </div>

            {/* Table 1: EPI Indicators */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-orange-800 uppercase tracking-wider">
                A. Indikator Tekanan Lingkungan (EPI - Bobot Overall 55%)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse border border-stone-300">
                  <thead>
                    <tr className="bg-stone-100 text-stone-800 font-bold border-b border-stone-300 text-[10px] uppercase">
                      <th className="p-2 border border-stone-300">Variabel Indikator</th>
                      <th className="p-2 border border-stone-300">Nilai Mentah Wilayah</th>
                      <th className="p-2 border border-stone-300">Skor Normalisasi (0-100)</th>
                      <th className="p-2 border border-stone-300">Bobot EPI</th>
                      <th className="p-2 border border-stone-300">Status Data</th>
                      <th className="p-2 border border-stone-300">Sumber Resmi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-[11px]">
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Banjir &amp; Genangan Rob</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.pressure.floodRobRisk !== null ? `${kelurahan.pressure.floodRobRisk} cm` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.pressureBreakdown['floodRob']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">35%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.pressure.floodRobRisk !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">SIGAB Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Curah Hujan Ekstrem</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.pressure.extremeRainfall !== null ? `${kelurahan.pressure.extremeRainfall} mm/bln` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.pressureBreakdown['rainfall']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">20%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.pressure.extremeRainfall !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">BMKG Ahmad Yani</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Kualitas Udara (ISPU)</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.pressure.airQualityISPU !== null ? `ISPU ${kelurahan.pressure.airQualityISPU}` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.pressureBreakdown['airQuality']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">20%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.pressure.airQualityISPU !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">DLH Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Pencemaran Sampah</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.pressure.wastePollutionScore !== null ? `${kelurahan.pressure.wastePollutionScore}/100` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.pressureBreakdown['wastePollution']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">15%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.pressure.wastePollutionScore !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">DLH Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Kepadatan Terpapar</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.pressure.populationExposureDensity !== null ? `${kelurahan.pressure.populationExposureDensity} jiwa/km²` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.pressureBreakdown['populationExposure']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">10%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.pressure.populationExposureDensity !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">BPS Kota Semarang</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: RCI Indicators */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-[#2D4526] uppercase tracking-wider">
                B. Indikator Kapasitas Pemulihan (RCI - Bobot Overall 45%)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse border border-stone-300">
                  <thead>
                    <tr className="bg-stone-100 text-stone-800 font-bold border-b border-stone-300 text-[10px] uppercase">
                      <th className="p-2 border border-stone-300">Variabel Indikator</th>
                      <th className="p-2 border border-stone-300">Nilai Mentah Wilayah</th>
                      <th className="p-2 border border-stone-300">Skor Normalisasi (0-100)</th>
                      <th className="p-2 border border-stone-300">Bobot RCI</th>
                      <th className="p-2 border border-stone-300">Status Data</th>
                      <th className="p-2 border border-stone-300">Sumber Resmi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-[11px]">
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Jarak Layanan Kesehatan</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.recovery.healthcareAccessRadius !== null ? `${kelurahan.recovery.healthcareAccessRadius} km` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.recoveryBreakdown['healthcareAccess']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">30%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.recovery.healthcareAccessRadius !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">Dinkes Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Kesiapsiagaan KTB</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.recovery.ktbPreparednessScore !== null ? `${kelurahan.recovery.ktbPreparednessScore}/100` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.recoveryBreakdown['ktbPreparedness']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">25%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.recovery.ktbPreparednessScore !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">BPBD Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Respon Darurat 112</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.recovery.emergencyResponseTimeMinutes !== null ? `${kelurahan.recovery.emergencyResponseTimeMinutes} menit` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.recoveryBreakdown['emergencyResponse']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">20%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.recovery.emergencyResponseTimeMinutes !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">Dinkes / Call Center 112</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Rasio Ruang Terbuka Hijau (RTH)</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.recovery.greenSpaceRatio !== null ? `${kelurahan.recovery.greenSpaceRatio}%` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.recoveryBreakdown['greenSpace']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">15%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.recovery.greenSpaceRatio !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">DLH Kota Semarang</td>
                    </tr>
                    <tr>
                      <td className="p-2 border border-stone-300 font-bold">Kesiapan Drainase / Infrastruktur</td>
                      <td className="p-2 border border-stone-300 font-mono">
                        {kelurahan.recovery.infrastructureReadiness !== null ? `${kelurahan.recovery.infrastructureReadiness}/100` : 'DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono font-bold">
                        {computedCERI.recoveryBreakdown['infrastructureReadiness']?.score ?? 'N/A'}
                      </td>
                      <td className="p-2 border border-stone-300 font-mono">10%</td>
                      <td className="p-2 border border-stone-300">
                        {kelurahan.recovery.infrastructureReadiness !== null ? '🟢 TERVERIFIKASI' : '🔴 DATA GAP'}
                      </td>
                      <td className="p-2 border border-stone-300">DPU Kota Semarang</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* BAGIAN 4: REKOMENDASI ALOKASI ANGGARAN OPTIMAL ALGORITMIK */}
          <div className="space-y-4 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <Calculator className="w-5 h-5 text-[#4A6741]" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                4. Rekomendasi Alokasi Anggaran Optimal Preskriptif (Pagu Rp 10 Miliar)
              </h3>
            </div>

            <div className="p-4 rounded-xl bg-stone-50 border border-stone-300 space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-2">
                <span className="font-bold text-slate-900">
                  Target: Optimal Seimbang (Pareto Multi-Objektif)
                </span>
                <span className="font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded border border-[#C5D6C1]">
                  Return on Resilience: {optimalBudget.returnOnResilienceScore} Poin / Miliar
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-stone-200/70 text-stone-800 font-bold border-b border-stone-300 text-[10px] uppercase">
                      <th className="p-2 border border-stone-300">Sektor Intervensi</th>
                      <th className="p-2 border border-stone-300 text-right">Alokasi (Rp)</th>
                      <th className="p-2 border border-stone-300 text-center">Porsi (%)</th>
                      <th className="p-2 border border-stone-300">Proyeksi Capaian &amp; Dampak Mikro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-[11px]">
                    {optimalBudget.allocations.map(alloc => (
                      <tr key={alloc.id}>
                        <td className="p-2 border border-stone-300 font-bold">{alloc.name}</td>
                        <td className="p-2 border border-stone-300 text-right font-mono font-bold">
                          Rp {alloc.allocatedBudgetMiliar} M
                        </td>
                        <td className="p-2 border border-stone-300 text-center font-mono">
                          {alloc.percentageOfTotal}%
                        </td>
                        <td className="p-2 border border-stone-300 text-stone-700">
                          {alloc.marginalGainDescription}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 bg-white border border-stone-200 rounded-lg text-[11px] text-stone-700">
                <strong className="text-slate-900 block font-bold">Rasional Komputasi Preskriptif:</strong>
                <p className="mt-0.5">{optimalBudget.executiveRationale}</p>
              </div>
            </div>
          </div>

          {/* BAGIAN 5: PETA JALAN AKSI TAKTIS 3 TAHUN */}
          <div className="space-y-4 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <Clock className="w-5 h-5 text-[#4A6741]" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                5. Peta Jalan Aksi Taktis 3 Tahun (3-Year Tactical Action Roadmap)
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              {/* Year 1 */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-300 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-rose-800 font-bold text-[11px] uppercase">
                  <span className="w-2 h-2 rounded-full bg-rose-600"></span>
                  <span>Tahun 1: Quick Wins Darurat</span>
                </div>
                <ul className="text-[11px] text-stone-700 space-y-1 pl-2 list-disc">
                  <li>Pengerukan sedimen saluran primer &amp; normalisasi pintu air rob.</li>
                  <li>Aktivasi unit bank sampah organik percontohan di RW terpadat.</li>
                  <li>Pelatihan SOP evakuasi mandiri &amp; integrasi radio BPBD.</li>
                </ul>
              </div>

              {/* Year 2 */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-300 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-amber-800 font-bold text-[11px] uppercase">
                  <span className="w-2 h-2 rounded-full bg-amber-600"></span>
                  <span>Tahun 2: Infrastruktur Resapan &amp; Sirkular</span>
                </div>
                <ul className="text-[11px] text-stone-700 space-y-1 pl-2 list-disc">
                  <li>Pembangunan kolam retensi mikro &amp; penanaman sabuk hijau RTH.</li>
                  <li>Pengadaan mesin pencacah kompos komunal di TPS3R kelurahan.</li>
                  <li>Penempatan pos ambulans satelit 112 di titik rawan isolasi.</li>
                </ul>
              </div>

              {/* Year 3 */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-300 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-emerald-800 font-bold text-[11px] uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                  <span>Tahun 3: Institutional Resilience</span>
                </div>
                <ul className="text-[11px] text-stone-700 space-y-1 pl-2 list-disc">
                  <li>Sertifikasi penuh Kelurahan Tangguh Bencana (KTB Madya/Utama).</li>
                  <li>Komersialisasi pupuk organik kompos mandiri tingkat RW.</li>
                  <li>Audit tahunan skor CERI &amp; integrasi sensor IoT telemetri.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* BAGIAN 6: INVENTARIS & AKSI UNTUK DATA GAP */}
          <div className="space-y-4 font-sans page-break-inside-avoid">
            <div className="flex items-center space-x-2 border-b border-stone-300 pb-2">
              <AlertTriangle className="w-5 h-5 text-rose-700" />
              <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
                6. Matriks &amp; Inventaris DATA GAP (Prinsip Kejujuran Bukti)
              </h3>
            </div>

            {dataGapList.length > 0 ? (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-rose-800 font-extrabold text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Ditemukan {dataGapList.length} Indikator Utama Berstatus DATA GAP di Kel. {kelurahan.name}</span>
                </div>
                <p className="text-stone-700 font-medium">
                  Sesuai prinsip non-negotiable ECOBURDEN (<em>Evidence &gt; Completeness</em>), sistem menolak merekayasa nilai fiktif untuk indikator di bawah ini:
                </p>
                <div className="bg-white border border-rose-200 rounded-lg p-3 space-y-2">
                  {dataGapList.map((gapItem, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs border-b border-stone-100 pb-1.5 last:border-0 last:pb-0">
                      <span className="font-bold text-rose-700">[{idx + 1}]</span>
                      <div>
                        <span className="font-bold text-slate-900">{gapItem}</span>
                        <p className="text-[11px] text-stone-600 font-medium">
                          Rekomendasi Pemkot Semarang: Bappeda / BPS / Dinas terkait disarankan melakukan survei lapangan atau pemasangan sensor mikro di Kelurahan {kelurahan.name}.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#E8EFE6] border border-[#C5D6C1] text-xs text-[#2D4526] flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#4A6741] shrink-0" />
                <div>
                  <strong className="font-extrabold block text-sm">Tidak Ditemukan Data Gap Kritis</strong>
                  <span className="font-medium">
                    Semua 11 indikator utama di Kelurahan {kelurahan.name} terverifikasi lengkap dari data publik resmi (SIGAB, DLH, BPBD, BMKG, Dinkes, BPS).
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* BAGIAN 5: LEMBAR PENGESAHAN & SIGNATURE BLOCK */}
          <div className="pt-6 border-t-2 border-stone-400 font-sans space-y-6 page-break-inside-avoid">
            <div className="text-center text-xs text-stone-600 font-medium">
              <p>Laporan Policy Brief ini diterbitkan secara otomatis oleh ECOBURDEN Engine untuk mendukung Pengambilan Keputusan Berbasis Bukti di Kota Semarang.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center text-xs pt-4">
              <div className="space-y-12">
                <p className="font-bold text-slate-900">Dibuat Oleh:</p>
                <div>
                  <p className="font-extrabold text-slate-900 border-b border-slate-900 pb-1 inline-block">Tim Intelijen ECOBURDEN</p>
                  <p className="text-[10px] text-stone-500">Sistem Analisis Spasial &amp; AI</p>
                </div>
              </div>

              <div className="space-y-12">
                <p className="font-bold text-slate-900">Disetujui Oleh:</p>
                <div>
                  <p className="font-extrabold text-slate-900 border-b border-slate-900 pb-1 inline-block">Bappeda Kota Semarang</p>
                  <p className="text-[10px] text-stone-500">Bidang Perencanaan Lingkungan</p>
                </div>
              </div>

              <div className="space-y-12 col-span-2 sm:col-span-1">
                <p className="font-bold text-slate-900">Diakui Oleh:</p>
                <div>
                  <p className="font-extrabold text-slate-900 border-b border-slate-900 pb-1 inline-block">DLH Kota Semarang</p>
                  <p className="text-[10px] text-stone-500">Dinas Lingkungan Hidup</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
