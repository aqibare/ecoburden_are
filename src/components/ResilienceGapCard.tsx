import React from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { AlertTriangle, TrendingUp, Zap, Shield, HelpCircle } from 'lucide-react';

interface ResilienceGapCardProps {
  computedCERIList: ComputedCERI[];
  kelurahanList: KelurahanData[];
  onSelectKelurahan: (id: string) => void;
}

export const ResilienceGapCard: React.FC<ResilienceGapCardProps> = ({
  computedCERIList,
  kelurahanList,
  onSelectKelurahan
}) => {
  // Sort by highest Resilience Gap (High EPI & Low RCI)
  const sortedGaps = [...computedCERIList]
    .filter(c => c.resilienceGap !== null)
    .sort((a, b) => (b.resilienceGap ?? 0) - (a.resilienceGap ?? 0));

  const topGapAreas = sortedGaps.slice(0, 5);

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Resilience Gap (Kesenjangan Ketahanan)</h3>
            <p className="text-xs text-stone-500 font-medium">
              Perbandingan Tekanan Lingkungan (EPI) vs Kapasitas Pemulihan (RCI) per Kelurahan
            </p>
          </div>
        </div>

        <span className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
          Prioritas Investigasi
        </span>
      </div>

      <p className="text-xs text-stone-600 leading-relaxed mb-4">
        <strong className="text-slate-900 font-bold">Resilience Gap tinggi</strong> terjadi apabila wilayah memiliki tekanan lingkungan masif (seperti banjir rob & ISPU) namun tidak diimbangi kapasitas pemulihan (seperti Puskesmas & kesiapsiagaan KTB) yang cukup.
      </p>

      <div className="space-y-3">
        {topGapAreas.map((item, index) => {
          return (
            <div
              key={item.kelurahanId}
              onClick={() => onSelectKelurahan(item.kelurahanId)}
              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:bg-amber-50/40 transition-all cursor-pointer flex items-center justify-between gap-3"
            >
              <div className="flex items-center space-x-3">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs flex items-center justify-center shrink-0 border border-amber-200">
                  #{index + 1}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{item.kelurahanName}</h4>
                  <span className="text-[11px] text-stone-500 font-medium">Kec. {item.kecamatan}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-xs font-mono">
                <div className="text-right">
                  <span className="text-orange-700 font-extrabold">EPI {item.epiScore}</span>
                  <span className="text-stone-500 block text-[10px] font-medium">Tekanan</span>
                </div>

                <span className="text-stone-400 font-bold">vs</span>

                <div className="text-right">
                  <span className="text-[#2D4526] font-extrabold">RCI {item.rciScore}</span>
                  <span className="text-stone-500 block text-[10px] font-medium">Pemulihan</span>
                </div>

                <div className="p-2 rounded-lg bg-amber-100/80 border border-amber-200 text-right min-w-[80px]">
                  <span className="text-amber-900 font-extrabold">Gap +{item.resilienceGap}</span>
                  <span className="text-[9px] text-amber-800 font-bold block uppercase">Kesenjangan</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
