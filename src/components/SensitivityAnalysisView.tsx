import React from 'react';
import { KelurahanData } from '../types';
import { runSensitivityAnalysis } from '../engine/sensitivity';
import { Activity, HelpCircle } from 'lucide-react';

interface SensitivityAnalysisViewProps {
  kelurahan: KelurahanData;
}

export const SensitivityAnalysisView: React.FC<SensitivityAnalysisViewProps> = ({ kelurahan }) => {
  const sensitivityItems = runSensitivityAnalysis(kelurahan);

  const getSensitivityBadge = (level: 'HIGH' | 'MEDIUM' | 'LOW') => {
    switch (level) {
      case 'HIGH':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'MEDIUM':
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case 'LOW':
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-stone-200 pb-3">
        <div className="flex items-center space-x-2">
          <Activity className="w-5 h-5 text-[#4A6741]" />
          <h3 className="font-extrabold text-slate-900 text-base">Analisis Sensitivitas Model (±10% Shift)</h3>
        </div>
        <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-0.5 rounded-md border border-[#C5D6C1]">
          Uji Kebiasan Variabel
        </span>
      </div>

      <p className="text-xs text-stone-600 font-medium leading-relaxed">
        Analisis sensitivitas menguji seberapa besar skor CERI berubah jika suatu variabel mengalami pergeseran ±10%.
        <strong className="text-slate-900 font-bold"> Sensitivitas tinggi</strong> menunjukkan model sangat bergantung pada ketersediaan data variabel tersebut.
      </p>

      <div className="space-y-3">
        {sensitivityItems.map(item => (
          <div
            key={item.indicator}
            className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between text-xs gap-3"
          >
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900">{item.indicator}</span>
                <span className="text-[10px] text-stone-500 uppercase font-bold">({item.category})</span>
              </div>
              <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                Baseline CERI: {item.baselineCERI} | -10%: {item.minus10CERI} | +10%: {item.plus10CERI}
              </p>
            </div>

            <div className="flex items-center space-x-3 shrink-0 font-mono">
              <span className="text-slate-900 font-bold">Delta ±{item.deltaAbsolute} Poin</span>
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${getSensitivityBadge(item.sensitivityLevel)}`}>
                {item.sensitivityLevel}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
