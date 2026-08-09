import React from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { DataGapIndicator } from './DataGapIndicator';
import { Activity, ExternalLink, Info } from 'lucide-react';

interface RecoveryCapacityCardProps {
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
  onOpenEvidenceTrace: (indicatorName: string) => void;
  onOpenPublicValidation?: (indicatorName: string) => void;
}

export const RecoveryCapacityCard: React.FC<RecoveryCapacityCardProps> = ({
  kelurahan,
  computedCERI,
  onOpenEvidenceTrace,
  onOpenPublicValidation
}) => {
  const recoveryBreakdown = [
    {
      key: 'healthcareAccessRadius',
      name: 'Akses Puskesmas & Layanan Kesehatan',
      raw: kelurahan.recovery.healthcareAccessRadius !== null ? `${kelurahan.recovery.healthcareAccessRadius} km` : null,
      score: computedCERI.recoveryBreakdown.healthcareAccess?.score,
      source: 'Dinkes Kota Semarang / Satu Data',
      sourceUrl: 'https://data.semarangkota.go.id',
      weight: '30%'
    },
    {
      key: 'ktbPreparednessScore',
      name: 'Kelurahan Tangguh Bencana (KTB)',
      raw: kelurahan.recovery.ktbPreparednessScore !== null ? `Skor Kesiapsiagaan ${kelurahan.recovery.ktbPreparednessScore}/100` : null,
      score: computedCERI.recoveryBreakdown.ktbPreparedness?.score,
      source: 'BPBD Kota Semarang (SEMARisk)',
      sourceUrl: 'https://bpbd.semarangkota.go.id',
      weight: '25%'
    },
    {
      key: 'emergencyResponseTimeMinutes',
      name: 'Respon Ambulans Darurat 112',
      raw: kelurahan.recovery.emergencyResponseTimeMinutes !== null ? `${kelurahan.recovery.emergencyResponseTimeMinutes} menit` : null,
      score: computedCERI.recoveryBreakdown.emergencyResponse?.score,
      source: 'Dinkes / Call Center 112',
      sourceUrl: 'https://data.semarangkota.go.id',
      weight: '20%'
    },
    {
      key: 'bankSampahCapacity',
      name: 'Bank Sampah & Daur Ulang (Sirkular)',
      raw: kelurahan.circularEconomy?.bankSampahCapacity !== undefined && kelurahan.circularEconomy?.bankSampahCapacity !== null
        ? `${kelurahan.circularEconomy.bankSampahCapacity} ton/bln (${kelurahan.circularEconomy.organicRecyclingRate}% Organik, Rp ${kelurahan.circularEconomy.compostingEconomicValue}M/bln)`
        : kelurahan.recovery.bankSampahCapacity !== undefined && kelurahan.recovery.bankSampahCapacity !== null
        ? `${kelurahan.recovery.bankSampahCapacity} ton/bln`
        : null,
      score: kelurahan.circularEconomy?.organicRecyclingRate ?? 60,
      source: 'DLH Kota Semarang / Bank Sampah',
      sourceUrl: 'https://dlh.semarangkota.go.id',
      weight: 'Sirkular'
    },
    {
      key: 'greenSpaceRatio',
      name: 'Ruang Terbuka Hijau (RTH) & Resapan',
      raw: kelurahan.recovery.greenSpaceRatio !== null ? `${kelurahan.recovery.greenSpaceRatio}% Luas Wilayah` : null,
      score: computedCERI.recoveryBreakdown.greenSpace?.score,
      source: 'Dinas Perkim Kota Semarang',
      sourceUrl: 'https://data.semarangkota.go.id',
      weight: '15%'
    },
    {
      key: 'infrastructureReadiness',
      name: 'Kesiapan Ketinggian/Pompa Drainase',
      raw: kelurahan.recovery.infrastructureReadiness !== null ? `Skor Kesiapan ${kelurahan.recovery.infrastructureReadiness}/100` : null,
      score: computedCERI.recoveryBreakdown.infrastructureReadiness?.score,
      source: 'Dinas Pekerjaan Umum Kota Semarang',
      sourceUrl: 'https://sigab.semarangkota.go.id',
      weight: '10%'
    }
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Indeks Kapasitas Pemulihan (RCI)</h3>
            <p className="text-xs text-stone-500 font-medium">Rincian Kesiapsiagaan & Fasilitas di {kelurahan.name}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-2xl font-extrabold font-mono text-[#2D4526]">
            {computedCERI.rciScore !== null ? `${computedCERI.rciScore}/100` : 'DATA GAP'}
          </span>
          <p className="text-[10px] uppercase font-bold text-stone-500">Total Indeks RCI</p>
        </div>
      </div>

      <div className="space-y-4">
        {recoveryBreakdown.map(item => {
          const isGap = item.raw === null;
          return (
            <div
              key={item.key}
              className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-stone-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-bold text-slate-900">{item.name}</span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-stone-200/70 text-stone-700 border border-stone-300/80">
                    Bobot {item.weight}
                  </span>
                </div>

                {isGap ? (
                  <DataGapIndicator 
                    indicatorName={item.name} 
                    onOpenPublicValidation={onOpenPublicValidation ? () => onOpenPublicValidation(item.name) : undefined}
                  />
                ) : (
                  <div className="flex items-center space-x-3 text-xs text-stone-600">
                    <span>Data Mentah: <strong className="text-slate-900 font-bold">{item.raw}</strong></span>
                    <span>•</span>
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#364d2f] font-semibold hover:underline flex items-center space-x-1"
                    >
                      <span>{item.source}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              {!isGap && (
                <div className="flex items-center space-x-3 shrink-0">
                  <div className="text-right">
                    <span className={`text-base font-extrabold font-mono ${
                      (item.score ?? 0) >= 70 ? 'text-[#2D4526]' : (item.score ?? 0) >= 40 ? 'text-amber-700' : 'text-rose-700'
                    }`}>
                      {item.score}/100
                    </span>
                    <p className="text-[10px] text-stone-500 font-medium">Skor Kapasitas</p>
                  </div>

                  <button
                    onClick={() => onOpenEvidenceTrace(item.name)}
                    className="p-2 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-stone-700 transition-all cursor-pointer shadow-2xs"
                    title="Lacak Bukti Mentah & Metodologi"
                  >
                    <Info className="w-4 h-4 text-stone-600" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
