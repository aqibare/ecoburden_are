import React from 'react';
import { ComputedCERI } from '../types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Grid, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface RiskRecoveryQuadrantProps {
  computedCERIList: ComputedCERI[];
  selectedKelurahanId: string;
  onSelectKelurahan: (id: string) => void;
  isSimulationActive?: boolean;
  selectedSimulationResult?: {
    baseline: ComputedCERI;
    simulated: ComputedCERI;
    ceriDelta: number;
    epiDelta: number;
    rciDelta: number;
  } | null;
}

export const RiskRecoveryQuadrant: React.FC<RiskRecoveryQuadrantProps> = ({
  computedCERIList,
  selectedKelurahanId,
  onSelectKelurahan,
  isSimulationActive = false,
  selectedSimulationResult
}) => {
  const chartData = computedCERIList
    .filter(c => c.epiScore !== null && c.rciScore !== null)
    .map(c => {
      const isSelected = c.kelurahanId === selectedKelurahanId;
      return {
        id: c.kelurahanId,
        name: c.kelurahanName,
        kecamatan: c.kecamatan,
        x: c.epiScore, // Tekanan (EPI)
        y: c.rciScore, // Pemulihan (RCI)
        ceri: c.ceriScore,
        isSelected,
        type: 'baseline'
      };
    });

  // If simulation is active, create a simulated node for the selected kelurahan
  const simulatedNode = (isSimulationActive && selectedSimulationResult) ? {
    id: `${selectedSimulationResult.simulated.kelurahanId}-simulated`,
    name: `${selectedSimulationResult.simulated.kelurahanName} (Hasil Simulasi)`,
    kecamatan: selectedSimulationResult.simulated.kecamatan,
    x: selectedSimulationResult.simulated.epiScore,
    y: selectedSimulationResult.simulated.rciScore,
    ceri: selectedSimulationResult.simulated.ceriScore,
    isSelected: true,
    type: 'simulated'
  } : null;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const isSim = data.type === 'simulated';
      return (
        <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-md text-xs space-y-1 text-slate-800">
          <div className="flex items-center space-x-1">
            <p className="font-extrabold text-[#2D4526]">{data.name}</p>
            {isSim && (
              <span className="bg-[#2D4526] text-white text-[9px] px-1.5 py-0.5 rounded font-bold">
                SIMULASI LIVE
              </span>
            )}
          </div>
          <p className="text-stone-600">Skor CERI: <strong className="text-slate-900 font-bold">{data.ceri}/100</strong></p>
          <p className="text-orange-700 font-medium">Tekanan (EPI): <strong>{data.x}/100</strong></p>
          <p className="text-[#364d2f] font-medium">Kapasitas (RCI): <strong>{data.y}/100</strong></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
            <Grid className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Kuadran Pemetaan Risiko vs Pemulihan</h3>
            <p className="text-xs text-stone-500 font-medium">Distribusi Kelurahan Kota Semarang pada Sumbu Tekanan (EPI) & Pemulihan (RCI)</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isSimulationActive && (
            <span className="text-xs font-mono font-bold text-white bg-[#2D4526] px-2.5 py-1 rounded-md shadow-2xs animate-pulse">
              ⚡ Live Vektor Simulasi
            </span>
          )}
          <span className="text-xs font-mono font-bold text-[#2D4526] bg-[#E8EFE6] px-2.5 py-1 rounded-md border border-[#C5D6C1]">
            Analisis Kuadran
          </span>
        </div>
      </div>

      <div className="h-72 w-full my-3">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
            <XAxis
              type="number"
              dataKey="x"
              name="Tekanan Lingkungan (EPI)"
              unit=""
              domain={[0, 100]}
              stroke="#78716c"
              fontSize={11}
              label={{ value: 'Tekanan Lingkungan (EPI) →', position: 'insideBottomRight', offset: -10, fill: '#c2410c', fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="y"
              name="Kapasitas Pemulihan (RCI)"
              unit=""
              domain={[0, 100]}
              stroke="#78716c"
              fontSize={11}
              label={{ value: 'Kapasitas Pemulihan (RCI) ↑', angle: -90, position: 'insideLeft', fill: '#2D4526', fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {/* Quadrant dividing lines at x=50, y=50 */}
            <ReferenceLine x={50} stroke="#a8a29e" strokeDasharray="4 4" />
            <ReferenceLine y={50} stroke="#a8a29e" strokeDasharray="4 4" />

            <Scatter
              name="Kelurahan (Baseline)"
              data={chartData}
              fill="#4A6741"
              onClick={(e: any) => e && e.id && onSelectKelurahan(e.id)}
              className="cursor-pointer"
            />

            {simulatedNode && (
              <Scatter
                name="Hasil Simulasi Intervensi"
                data={[simulatedNode]}
                fill="#16a34a"
                shape="circle"
              />
            )}
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {isSimulationActive && selectedSimulationResult && (
        <div className="p-3 mb-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs flex items-center justify-between text-emerald-950 font-medium">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-[#2D4526]">⚡ Pergeseran Posisi Vektor Simulasi ({selectedSimulationResult.simulated.kelurahanName}):</span>
            <span className="font-mono">
              EPI: {selectedSimulationResult.baseline.epiScore} → <strong className="text-emerald-900">{selectedSimulationResult.simulated.epiScore}</strong> |
              RCI: {selectedSimulationResult.baseline.rciScore} → <strong className="text-emerald-900">{selectedSimulationResult.simulated.rciScore}</strong>
            </span>
          </div>
          <span className="font-mono font-extrabold text-[#2D4526] bg-white px-2 py-0.5 rounded border border-[#C5D6C1]">
            +{selectedSimulationResult.ceriDelta} Poin CERI
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-200 text-xs">
        <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-950">
          <span className="font-bold block mb-1">🔴 Kuadran Kritis (EPI Tinggi, RCI Rendah):</span>
          <p className="text-[11px] text-stone-600">Tekanan tinggi tanpa kesiapan pemulihan memadai. Memerlukan intervensi darurat.</p>
        </div>

        <div className="p-2.5 rounded-xl bg-[#E8EFE6]/70 border border-[#C5D6C1] text-[#2D4526]">
          <span className="font-bold block mb-1">🟢 Kuadran Tangguh (EPI Rendah, RCI Tinggi):</span>
          <p className="text-[11px] text-stone-600">Tekanan terkendali didukung fasilitas pemulihan & KTB yang baik.</p>
        </div>
      </div>
    </div>
  );
};
