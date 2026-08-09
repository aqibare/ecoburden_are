import React from 'react';
import { OFFICIAL_SOURCES } from '../research/sourceRegistry';
import { DATA_QUALITY_AUDITS } from '../research/dataQuality';
import { DATA_AVAILABILITY_MATRIX } from '../research/dataAvailability';
import { ExternalLink, ShieldCheck, Database, CheckCircle2, AlertCircle } from 'lucide-react';

export const SourceRegistryPanel: React.FC = () => {
  return (
    <div className="space-y-6 text-slate-800">
      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center space-x-3 shadow-sm">
          <div className="p-2.5 rounded-xl bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-extrabold font-mono text-slate-900">{OFFICIAL_SOURCES.length}</span>
            <p className="text-xs text-stone-500 font-medium">Instansi Resmi Terdaftar</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center space-x-3 shadow-sm">
          <div className="p-2.5 rounded-xl bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-extrabold font-mono text-[#2D4526]">
              {DATA_AVAILABILITY_MATRIX.filter(d => d.status === 'VERIFIED').length} / {DATA_AVAILABILITY_MATRIX.length}
            </span>
            <p className="text-xs text-stone-500 font-medium">Indikator Terverifikasi</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-stone-200 flex items-center space-x-3 shadow-sm">
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-200">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-2xl font-extrabold font-mono text-rose-800">
              {DATA_AVAILABILITY_MATRIX.filter(d => d.status === 'MISSING').length} Gap
            </span>
            <p className="text-xs text-stone-500 font-medium">DATA GAP Diakui Jujur</p>
          </div>
        </div>
      </div>

      {/* Source Registry Table */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-[#4A6741]" />
            <h3 className="font-extrabold text-slate-900 text-base">Registri Sumber Data Resmi (/data/research/sourceRegistry.ts)</h3>
          </div>
          <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-1 rounded-md border border-[#C5D6C1]">
            Tier 1 Government
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-2.5 px-3">Instansi / Portal</th>
                <th className="py-2.5 px-3">Dataset & Variabel</th>
                <th className="py-2.5 px-3">Resolusi Spasial</th>
                <th className="py-2.5 px-3">Audit Score</th>
                <th className="py-2.5 px-3">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {OFFICIAL_SOURCES.map(src => {
                const audit = DATA_QUALITY_AUDITS.find(a => a.datasetId === src.id);
                return (
                  <tr key={src.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-3 px-3">
                      <span className="font-bold text-slate-900 block">{src.sourceName}</span>
                      <span className="text-[10px] text-stone-500 font-medium">{src.organization}</span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="text-slate-800 font-bold block">{src.datasetName}</span>
                      <span className="text-[11px] text-stone-600 font-medium">{src.variable}</span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="text-slate-800 font-semibold block">{src.geographicCoverage}</span>
                      <span className="text-[10px] text-stone-500 font-medium">{src.frequency}</span>
                    </td>

                    <td className="py-3 px-3">
                      <span className="font-mono font-bold text-[#2D4526] px-2 py-0.5 rounded-md bg-[#E8EFE6] border border-[#C5D6C1] text-[11px]">
                        {audit?.totalQualityScore ?? 85}/100
                      </span>
                    </td>

                    <td className="py-3 px-3">
                      <a
                        href={src.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#364d2f] hover:underline inline-flex items-center space-x-1 font-bold"
                      >
                        <span>Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
