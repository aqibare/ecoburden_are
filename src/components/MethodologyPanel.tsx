import React from 'react';
import { DATA_LINEAGE_STEPS } from '../research/dataLineage';
import { DATA_AVAILABILITY_MATRIX } from '../research/dataAvailability';
import { SourceRegistryPanel } from './SourceRegistryPanel';
import { SensitivityAnalysisView } from './SensitivityAnalysisView';
import { ScientificFormulaInspector } from './ScientificFormulaInspector';
import { computeKelurahanCERI } from '../engine/ceri';
import { KelurahanData } from '../types';
import { FileText, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface MethodologyPanelProps {
  kelurahan: KelurahanData;
}

export const MethodologyPanel: React.FC<MethodologyPanelProps> = ({ kelurahan }) => {
  const computedCERI = computeKelurahanCERI(kelurahan);

  return (
    <div className="space-y-8 text-slate-800">
      {/* Interactive Scientific Formula Inspector */}
      <ScientificFormulaInspector kelurahan={kelurahan} computedCERI={computedCERI} />

      {/* Header */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900 mb-2">Metodologi &amp; Fondasi Data ECOBURDEN</h2>
        <p className="text-xs text-stone-600 font-medium leading-relaxed max-w-3xl">
          ECOBURDEN mengimplementasikan pemodelan deterministik yang transparan. Setiap skor berbasis bukti ilmiah dan dapat dilacak jejaknya secara langsung ke sumber pemerintah resmi Kota Semarang (SIGAB, DLH, BPBD, BMKG, Dinkes, BPS).
        </p>
      </div>

      {/* Formula & Weighting Breakdown */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base border-b border-stone-200 pb-3">
          1. Formula Utama & Bobot Komponen
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <span className="text-[#2D4526] font-extrabold block text-sm">CERI Composite Formula</span>
            <p className="text-slate-900 text-base font-extrabold">0.55 × (100 - EPI) + 0.45 × RCI</p>
            <p className="text-[11px] text-stone-600 font-sans font-medium">CERI menggabungkan inversi tekanan lingkungan dan kapasitas pemulihan komunitas.</p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <span className="text-orange-700 font-extrabold block text-sm">EPI (Tekanan Lingkungan)</span>
            <ul className="text-[11px] text-stone-700 font-sans font-medium space-y-1">
              <li>• Banjir & Rob (SIGAB): 35%</li>
              <li>• Hujan Ekstrem (BMKG): 20%</li>
              <li>• Kualitas Udara (DLH): 20%</li>
              <li>• Sampah/Sanitasi (DLH): 15%</li>
              <li>• Kepadatan (BPS): 10%</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
            <span className="text-[#2D4526] font-extrabold block text-sm">RCI (Kapasitas Pemulihan)</span>
            <ul className="text-[11px] text-stone-700 font-sans font-medium space-y-1">
              <li>• Puskesmas (Dinkes): 30%</li>
              <li>• KTB BPBD (BPBD): 25%</li>
              <li>• Respon 112 (Dinkes): 20%</li>
              <li>• RTH Resapan (Perkim): 15%</li>
              <li>• Drainase/Pompa (DPU): 10%</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Data Lineage Chain (Section 31) */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-extrabold text-slate-900 text-base border-b border-stone-200 pb-3">
          2. Rantai Provenansi Data (Data Lineage Chain)
        </h3>

        <div className="space-y-3">
          {DATA_LINEAGE_STEPS.map(step => (
            <div
              key={step.step}
              className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-1"
            >
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2 py-0.5 rounded-md border border-[#C5D6C1]">
                  Langkah #{step.step}
                </span>
                <h4 className="font-bold text-slate-900 text-sm">{step.stageName}</h4>
              </div>
              <p className="text-stone-700 pl-1 font-medium">{step.description}</p>
              <p className="text-stone-500 text-[11px] font-mono italic pl-1">
                Contoh: {step.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sensitivity Analysis View */}
      <SensitivityAnalysisView kelurahan={kelurahan} />

      {/* Source Registry Table */}
      <SourceRegistryPanel />
    </div>
  );
};
