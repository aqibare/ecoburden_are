import React, { useState, useEffect } from 'react';
import { SEMARANG_KELURAHAN_DATABASE } from './data/semarangData';
import { computeAllKelurahanCERI, computeKelurahanCERI } from './engine/ceri';
import { runInterventionSimulation } from './engine/simulation';
import { SimulationParams } from './types';
import { OFFICIAL_SOURCES } from './research/sourceRegistry';
import { AIBriefResponse } from './services/geminiService';
import { 
  fetchKelurahanDataFromSupabase, 
  upsertKelurahanToSupabase, 
  isSupabaseConfigured 
} from './lib/supabase';

// Components
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ResilienceScoreCard } from './components/ResilienceScoreCard';
import { EcoHealthSummaryCard } from './components/EcoHealthSummaryCard';
import { RiskPressureCard } from './components/RiskPressureCard';
import { RecoveryCapacityCard } from './components/RecoveryCapacityCard';
import { ResilienceMap } from './components/ResilienceMap';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { ResilienceGapCard } from './components/ResilienceGapCard';
import { RiskRecoveryQuadrant } from './components/RiskRecoveryQuadrant';
import { InterventionSimulator } from './components/InterventionSimulator';
import { AIBrief } from './components/AIBrief';
import { MethodologyPanel } from './components/MethodologyPanel';
import { DataGapIndicator } from './components/DataGapIndicator';
import { PolicyBriefModal } from './components/PolicyBriefModal';
import { KelurahanComparisonModal } from './components/KelurahanComparisonModal';
import { PublicValidationModal } from './components/PublicValidationModal';
import { BudgetOptimizerPanel } from './components/BudgetOptimizerPanel';
import { SpatialClusteringPanel } from './components/SpatialClusteringPanel';
import { MapPin, ShieldAlert, Activity, Database, Sliders, FileText, Info } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedKelurahanId, setSelectedKelurahanId] = useState<string>('3374-tanjung-mas');
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);

  // Simulation Parameters State
  const [simulationParams, setSimulationParams] = useState<SimulationParams>({
    floodMitigationBoost: 0,
    greenInfrastructureBoost: 0,
    airQualityImprovement: 0,
    ktbPreparednessUpgrade: 0,
    healthcareFacilityExpansion: 0,
    infrastructureFortification: 0
  });

  const isSimulationActive = Object.values(simulationParams).some(val => typeof val === 'number' && val > 0);

  const handleResetSimulationParams = () => {
    setSimulationParams({
      floodMitigationBoost: 0,
      greenInfrastructureBoost: 0,
      airQualityImprovement: 0,
      ktbPreparednessUpgrade: 0,
      healthcareFacilityExpansion: 0,
      infrastructureFortification: 0
    });
  };

  // Reset AI Brief cache when active Kelurahan changes
  React.useEffect(() => {
    setCurrentAIBrief(null);
  }, [selectedKelurahanId]);

  // Dynamic state for Kelurahan Database (allowing simulated public data updates)
  const [kelurahanList, setKelurahanList] = useState(SEMARANG_KELURAHAN_DATABASE);

  // Load from Supabase on mount if available
  useEffect(() => {
    async function loadSupabaseData() {
      if (isSupabaseConfigured()) {
        const dbKelurahan = await fetchKelurahanDataFromSupabase(SEMARANG_KELURAHAN_DATABASE);
        setKelurahanList(dbKelurahan);
      }
    }
    loadSupabaseData();
  }, []);

  // Evidence Drawer state
  const [isEvidenceDrawerOpen, setIsEvidenceDrawerOpen] = useState<boolean>(false);
  const [evidenceIndicatorName, setEvidenceIndicatorName] = useState<string>('Banjir & Genangan Rob');

  // Policy Brief Modal state
  const [isPolicyBriefOpen, setIsPolicyBriefOpen] = useState<boolean>(false);
  const [currentAIBrief, setCurrentAIBrief] = useState<AIBriefResponse | null>(null);

  // Side-by-Side Comparison Modal state
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);

  // Public Field Validation Modal state
  const [isPublicValidationOpen, setIsPublicValidationOpen] = useState<boolean>(false);
  const [validationIndicatorName, setValidationIndicatorName] = useState<string>('');

  // Compute baseline CERI scores for all Kelurahan
  const computedCERIList = computeAllKelurahanCERI(kelurahanList);

  const selectedKelurahan = kelurahanList.find(k => k.id === selectedKelurahanId) || kelurahanList[0];
  const selectedCERI = computeKelurahanCERI(selectedKelurahan);

  // Calculate real-time simulation result for selected Kelurahan
  const selectedSimulationResult = runInterventionSimulation(selectedKelurahan, simulationParams);

  const handleOpenEvidenceTrace = (indicatorName: string) => {
    setEvidenceIndicatorName(indicatorName);
    setIsEvidenceDrawerOpen(true);
  };

  const handleOpenPolicyBrief = (aiBrief?: AIBriefResponse | null) => {
    if (aiBrief !== undefined) {
      setCurrentAIBrief(aiBrief);
    }
    setIsPolicyBriefOpen(true);
  };

  const handleOpenPublicValidation = (indicatorName?: string) => {
    setValidationIndicatorName(indicatorName || '');
    setIsPublicValidationOpen(true);
  };

  const handleValidateDataSuccess = (kelurahanId: string, indicatorKey: string, newValue: number, newConfidence: string) => {
    setKelurahanList(prevList => {
      const updatedList = prevList.map(item => {
        if (item.id !== kelurahanId) return item;

        const updatedPressure = { ...item.pressure };
        const updatedRecovery = { ...item.recovery };

        if (indicatorKey in updatedPressure) {
          (updatedPressure as any)[indicatorKey] = newValue;
        } else if (indicatorKey in updatedRecovery) {
          (updatedRecovery as any)[indicatorKey] = newValue;
        }

        // Filter out filled data gap
        const updatedGaps = item.dataGaps.filter(gap => 
          !gap.toLowerCase().includes(indicatorKey.toLowerCase())
        );

        const resultItem: typeof item = {
          ...item,
          pressure: updatedPressure,
          recovery: updatedRecovery,
          confidence: (newConfidence as any) || 'HIGH',
          dataGaps: updatedGaps
        };

        // Sync to Supabase in background
        upsertKelurahanToSupabase(resultItem);

        return resultItem;
      });
      return updatedList;
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-slate-800 font-sans selection:bg-[#4A6741] selection:text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDemoMode={isDemoMode}
        setIsDemoMode={setIsDemoMode}
        selectedKelurahanName={selectedKelurahan.name}
        onOpenPolicyBrief={() => handleOpenPolicyBrief(null)}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onOpenPublicValidation={() => handleOpenPublicValidation()}
      />

      {/* Main Content View */}
      <main className="flex-1 pb-16">
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <HeroBanner
              onExploreClick={() => setActiveTab('map')}
              onMethodologyClick={() => setActiveTab('methodology')}
              onOptimizerClick={() => setActiveTab('optimizer')}
              onClusteringClick={() => setActiveTab('clustering')}
              verifiedSourcesCount={OFFICIAL_SOURCES.length}
              totalKelurahanCount={kelurahanList.length}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              {/* Simulation Banner when Active */}
              {isSimulationActive && (
                <div className="p-4 rounded-2xl bg-[#E8EFE6] border border-[#C5D6C1] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <div className="flex items-center space-x-2.5">
                    <Sliders className="w-5 h-5 text-[#2D4526] shrink-0 animate-bounce" />
                    <div>
                      <strong className="text-slate-900 font-extrabold text-sm block sm:inline">
                        ⚡ Mode Simulasi Intervensi Real-Time Terpasang:
                      </strong>
                      <span className="text-stone-700 font-medium ml-0 sm:ml-1">
                        Kel. {selectedKelurahan.name}: CERI Baseline <span className="font-mono font-bold">{selectedSimulationResult.baseline.ceriScore}</span> → Hasil Simulasi <strong className="text-[#2D4526] font-extrabold font-mono text-sm">{selectedSimulationResult.simulated.ceriScore} (+{selectedSimulationResult.ceriDelta} Poin)</strong> | Estimasi Anggaran: <strong className="text-stone-900 font-bold">Rp {selectedSimulationResult.estimatedBudgetMiliar} Miliar</strong>
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={() => setActiveTab('simulator')}
                      className="px-3 py-1.5 rounded-lg bg-[#2D4526] text-white font-bold text-xs hover:bg-[#23371e] transition-all cursor-pointer shadow-2xs"
                    >
                      Atur Intervensi →
                    </button>
                    <button
                      onClick={handleResetSimulationParams}
                      className="px-2.5 py-1.5 rounded-lg bg-white text-stone-700 font-bold text-xs hover:bg-stone-100 border border-stone-300 transition-all cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}

              {/* Quick Kelurahan Selector Bar */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#4A6741] shrink-0" />
                  <span className="font-bold text-slate-800">Pilih Wilayah Kelurahan Semarang:</span>
                </div>

                <div className="flex overflow-x-auto gap-2 w-full sm:w-auto py-1 no-scrollbar">
                  {kelurahanList.map(k => (
                    <button
                      key={k.id}
                      onClick={() => setSelectedKelurahanId(k.id)}
                      className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all text-xs font-semibold cursor-pointer ${
                        k.id === selectedKelurahanId
                          ? 'bg-[#4A6741] text-white font-bold shadow-xs'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border border-stone-200'
                      }`}
                    >
                      {k.name} ({k.kecamatan})
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Score & Status Card for Selected Kelurahan */}
              <ResilienceScoreCard
                ceriData={selectedCERI}
                simulatedCERI={selectedSimulationResult.simulated}
                isSimulationActive={isSimulationActive}
                onOpenEvidenceTrace={handleOpenEvidenceTrace}
                onOpenSimulator={() => setActiveTab('simulator')}
                onOpenPolicyBrief={() => handleOpenPolicyBrief(null)}
                onOpenComparison={() => setIsComparisonOpen(true)}
                onOpenPublicValidation={() => handleOpenPublicValidation()}
                onResetSimulation={handleResetSimulationParams}
              />

              {/* Eco-Health & Circular Economy Penyelamatan Lingkungan Summary Card */}
              <EcoHealthSummaryCard
                kelurahan={selectedKelurahan}
                simulatedKelurahan={selectedSimulationResult.simulated ? selectedKelurahan : null}
                isSimulationActive={isSimulationActive}
                onOpenEvidenceTrace={handleOpenEvidenceTrace}
              />

              {/* Grid: Risk/Pressure vs Recovery Capacity Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RiskPressureCard
                  kelurahan={selectedKelurahan}
                  computedCERI={isSimulationActive ? selectedSimulationResult.simulated : selectedCERI}
                  onOpenEvidenceTrace={handleOpenEvidenceTrace}
                  onOpenPublicValidation={handleOpenPublicValidation}
                />

                <RecoveryCapacityCard
                  kelurahan={selectedKelurahan}
                  computedCERI={isSimulationActive ? selectedSimulationResult.simulated : selectedCERI}
                  onOpenEvidenceTrace={handleOpenEvidenceTrace}
                  onOpenPublicValidation={handleOpenPublicValidation}
                />
              </div>

              {/* Quadrant & Resilience Gap Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RiskRecoveryQuadrant
                  computedCERIList={computedCERIList}
                  selectedKelurahanId={selectedKelurahanId}
                  onSelectKelurahan={setSelectedKelurahanId}
                  isSimulationActive={isSimulationActive}
                  selectedSimulationResult={selectedSimulationResult}
                />

                <ResilienceGapCard
                  computedCERIList={computedCERIList}
                  kelurahanList={kelurahanList}
                  onSelectKelurahan={setSelectedKelurahanId}
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RESILIENCE MAP */}
        {activeTab === 'map' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
            <ResilienceMap
              kelurahanList={kelurahanList}
              computedCERIList={computedCERIList}
              selectedKelurahanId={selectedKelurahanId}
              onSelectKelurahan={(id) => {
                setSelectedKelurahanId(id);
                setActiveTab('overview');
              }}
            />
          </div>
        )}

        {/* TAB 3: ENVIRONMENTAL PRESSURE */}
        {activeTab === 'pressure' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
            <RiskPressureCard
              kelurahan={selectedKelurahan}
              computedCERI={selectedCERI}
              onOpenEvidenceTrace={handleOpenEvidenceTrace}
            />
          </div>
        )}

        {/* TAB 4: RECOVERY CAPACITY */}
        {activeTab === 'recovery' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
            <RecoveryCapacityCard
              kelurahan={selectedKelurahan}
              computedCERI={selectedCERI}
              onOpenEvidenceTrace={handleOpenEvidenceTrace}
            />
          </div>
        )}

        {/* TAB 5: EVIDENCE & DATA GAP MAP */}
        {activeTab === 'evidence' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center space-x-2">
                <Database className="w-5 h-5 text-[#4A6741]" />
                <h2 className="text-lg font-bold text-slate-800">Matriks Bukti Data & Peta Data Gap</h2>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                Prinsip Non-Negotiable ECOBURDEN: <strong className="text-slate-800 font-bold">Evidence &gt; completeness</strong>. Apabila indikator tidak memiliki data resmi terpercaya, wilayah ditandai secara jujur sebagai <strong className="text-rose-600 font-bold">DATA GAP</strong> tanpa membuat angka palsu.
              </p>

              <div className="pt-4 border-t border-stone-200">
                <button
                  onClick={() => setIsEvidenceDrawerOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#4A6741] hover:bg-[#3d5635] text-white font-bold text-xs transition-all cursor-pointer shadow-2xs"
                >
                  Buka Penelusuran Provenansi Data ({selectedKelurahan.name}) →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ALGORITHMIC BUDGET & POLICY OPTIMIZER */}
        {activeTab === 'optimizer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <BudgetOptimizerPanel
              kelurahan={selectedKelurahan}
              allKelurahan={kelurahanList}
              onSelectKelurahan={setSelectedKelurahanId}
              onApplyOptimalParams={(params) => setSimulationParams(params)}
              onNavigateToSimulator={() => setActiveTab('simulator')}
              onOpenPolicyBrief={() => handleOpenPolicyBrief(null)}
            />
          </div>
        )}

        {/* TAB 4: SPATIAL CLUSTERING (IPCC AR6 4-QUADRANT MATRIX) */}
        {activeTab === 'clustering' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <SpatialClusteringPanel
              kelurahanList={kelurahanList}
              computedCERIList={computedCERIList}
              selectedKelurahanId={selectedKelurahanId}
              onSelectKelurahan={setSelectedKelurahanId}
              onNavigateToOptimizer={() => setActiveTab('optimizer')}
            />
          </div>
        )}

        {/* TAB 6: INTERVENTION SIMULATOR */}
        {activeTab === 'simulator' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <InterventionSimulator
              kelurahan={selectedKelurahan}
              computedCERI={selectedCERI}
              allKelurahan={kelurahanList}
              onSelectKelurahan={setSelectedKelurahanId}
              params={simulationParams}
              onParamsChange={setSimulationParams}
            />
          </div>
        )}

        {/* TAB 7: AI DECISION BRIEF */}
        {activeTab === 'aibrief' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <AIBrief
              kelurahan={selectedKelurahan}
              computedCERI={selectedCERI}
              onOpenPolicyBrief={(aiBrief) => handleOpenPolicyBrief(aiBrief)}
            />
          </div>
        )}

        {/* TAB 8: METHODOLOGY */}
        {activeTab === 'methodology' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <MethodologyPanel kelurahan={selectedKelurahan} />
          </div>
        )}
      </main>

      {/* Slide-over Evidence Trace Drawer */}
      <EvidenceDrawer
        isOpen={isEvidenceDrawerOpen}
        onClose={() => setIsEvidenceDrawerOpen(false)}
        indicatorName={evidenceIndicatorName}
        kelurahan={selectedKelurahan}
        computedCERI={selectedCERI}
      />

      {/* Formal Printable Policy Brief Modal */}
      <PolicyBriefModal
        isOpen={isPolicyBriefOpen}
        onClose={() => setIsPolicyBriefOpen(false)}
        kelurahan={selectedKelurahan}
        computedCERI={selectedCERI}
        initialAIBrief={currentAIBrief}
      />

      {/* Side-by-Side Kelurahan Comparison Modal */}
      <KelurahanComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        allKelurahan={kelurahanList}
        defaultKelurahanA={selectedKelurahan}
        onSelectKelurahan={(k) => setSelectedKelurahanId(k.id)}
      />

      {/* Public Field Validation Modal */}
      <PublicValidationModal
        isOpen={isPublicValidationOpen}
        onClose={() => setIsPublicValidationOpen(false)}
        kelurahan={selectedKelurahan}
        initialIndicatorName={validationIndicatorName}
        allKelurahan={kelurahanList}
        onSelectKelurahan={(k) => setSelectedKelurahanId(k.id)}
        onValidateDataSuccess={handleValidateDataSuccess}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 text-stone-600 text-xs py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-slate-800">ECOBURDEN</span>
            <span>•</span>
            <span>Intelijen Ketahanan Lingkungan Kota Semarang</span>
          </div>

          <p className="text-[11px] text-stone-500">
            Sumber Resmi: SIGAB, DLH, BPBD, BMKG, Dinkes, BPS Kota Semarang.
          </p>
        </div>
      </footer>
    </div>
  );
}
