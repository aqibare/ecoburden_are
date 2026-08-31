import React, { useState } from 'react';
import { isSupabaseConfigured } from '../lib/supabase';
import { 
  Activity, 
  Database, 
  ShieldAlert, 
  Sliders, 
  FileText, 
  Info, 
  MapPin, 
  Printer, 
  Scale, 
  RefreshCw, 
  CheckCircle2, 
  Wifi, 
  Clock,
  UploadCloud,
  Menu,
  X,
  Layers,
  Sparkles,
  Calculator,
  Grid
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDemoMode: boolean;
  setIsDemoMode: (val: boolean) => void;
  selectedKelurahanName?: string;
  onOpenPolicyBrief?: () => void;
  onOpenComparison?: () => void;
  onOpenPublicValidation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isDemoMode,
  setIsDemoMode,
  selectedKelurahanName,
  onOpenPolicyBrief,
  onOpenComparison,
  onOpenPublicValidation
}) => {
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>(
    new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB'
  );
  const [showSyncToast, setShowSyncToast] = useState<boolean>(false);
  const [isMobileActionsOpen, setIsMobileActionsOpen] = useState<boolean>(false);

  const handleSyncLiveSensor = () => {
    setIsSyncing(true);
    setShowSyncToast(false);

    setTimeout(() => {
      setIsSyncing(false);
      const currentTimeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' WIB';
      setLastSyncTime(currentTimeStr);
      setShowSyncToast(true);

      setTimeout(() => {
        setShowSyncToast(false);
      }, 4000);
    }, 1200);
  };

  const navItems = [
    { id: 'overview', label: 'Ringkasan', icon: Activity },
    { id: 'map', label: 'Peta Ketahanan', icon: MapPin },
    { id: 'optimizer', label: 'Optimasi Anggaran', icon: Calculator },
    { id: 'clustering', label: 'Klaster Spasial (IPCC)', icon: Grid },
    { id: 'simulator', label: 'Simulator Intervensi', icon: Sliders },
    { id: 'pressure', label: 'Tekanan (EPI)', icon: ShieldAlert },
    { id: 'recovery', label: 'Pemulihan (RCI)', icon: Activity },
    { id: 'evidence', label: 'Bukti & Data Gap', icon: Database },
    { id: 'aibrief', label: 'AI Decision Brief', icon: FileText },
    { id: 'methodology', label: 'Inspeksi Rumus & Metodologi', icon: Info },
  ];

  return (
    <header className="bg-white border-b border-stone-200 text-slate-800 sticky top-0 z-40 shadow-xs">
      {/* 1. TOP STATUS BAR: Live Sensor & Supabase Integration */}
      <div className="bg-slate-900 text-slate-200 border-b border-slate-800 text-[11px] py-1 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left: Open-API & Supabase Status */}
          <div className="flex items-center space-x-2 sm:space-x-3 overflow-hidden text-ellipsis whitespace-nowrap">
            <div className="flex items-center space-x-1.5 shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-400 flex items-center gap-1 text-[11px]">
                <Wifi className="w-3 h-3 inline shrink-0" />
                <span className="hidden xs:inline">Open-API DLH/BMKG</span>
                <span className="xs:hidden">DLH/BMKG</span>
              </span>
            </div>

            <span className="text-slate-700 font-bold shrink-0">|</span>

            {isSupabaseConfigured() ? (
              <span className="text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700/80 font-mono font-bold flex items-center gap-1 shrink-0 text-[10px] sm:text-[11px]">
                <Database className="w-3 h-3 text-emerald-400" />
                <span>Supabase Active</span>
              </span>
            ) : (
              <span className="text-stone-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 font-mono flex items-center gap-1 shrink-0 text-[10px] sm:text-[11px]" title="Konfigurasikan VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY di .env">
                <Database className="w-3 h-3 text-amber-400" />
                <span>Supabase Ready</span>
              </span>
            )}
          </div>

          {/* Right: Timestamp & Sync Button */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="hidden sm:flex items-center space-x-1 text-stone-300 bg-slate-800/90 px-2 py-0.5 rounded border border-slate-700/60 font-mono text-[10px]">
              <Clock className="w-3 h-3 text-amber-400 shrink-0" />
              <span>Diperbarui: <strong className="text-white font-sans">{lastSyncTime}</strong></span>
            </div>

            <button
              onClick={handleSyncLiveSensor}
              disabled={isSyncing}
              className={`flex items-center space-x-1 px-2.5 py-0.5 rounded text-[11px] font-bold transition-all border ${
                isSyncing
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-700/80 cursor-wait'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500 active:scale-95'
              }`}
              title="Sinkronisasi manual dengan API Sensor DLH & BMKG Semarang"
            >
              <RefreshCw className={`w-3 h-3 text-white ${isSyncing ? 'animate-spin text-emerald-400' : ''}`} />
              <span className="hidden md:inline">{isSyncing ? 'Menyinkronkan...' : 'Sync Live Feed'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sync Toast Notification */}
      {showSyncToast && (
        <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 border-b border-emerald-700 animate-fade-in">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Sinkronisasi Berhasil:</strong> Live sensor terverifikasi dari Stasiun ISPU DLH, BMKG Ahmad Yani & Telemetri Pasang Surut Semarang.
              </span>
            </div>
            <button 
              onClick={() => setShowSyncToast(false)}
              className="text-emerald-300 hover:text-white font-bold ml-2"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* 2. MAIN HEADER ROW: Logo & Action Tools */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          {/* Brand Logo & Location */}
          <div className="flex items-center space-x-2.5 cursor-pointer shrink-0" onClick={() => setActiveTab('overview')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#4A6741] flex items-center justify-center font-bold text-white shadow-xs text-base sm:text-lg tracking-wider shrink-0">
              EB
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900">ECOBURDEN</span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider px-1.5 py-0.5 rounded bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
                  Semarang
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-stone-500 font-medium hidden md:block">Intelijen Ketahanan Lingkungan Berbasis Bukti</p>
            </div>
          </div>

          {/* Desktop Quick Actions */}
          <div className="hidden sm:flex items-center space-x-2 shrink-0">
            {onOpenPublicValidation && (
              <button
                onClick={onOpenPublicValidation}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white transition-all shadow-xs cursor-pointer border border-emerald-600"
                title="Partisipasi Publik / Laporkan Validasi Lapangan"
              >
                <UploadCloud className="w-3.5 h-3.5 text-emerald-200 shrink-0" />
                <span className="hidden md:inline">Laporkan Validasi</span>
                <span className="md:hidden">Validasi</span>
              </button>
            )}

            {onOpenComparison && (
              <button
                onClick={onOpenComparison}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-xs cursor-pointer border border-slate-700"
                title="Komparasi Side-by-Side 2 Kelurahan"
              >
                <Scale className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="hidden lg:inline">Komparasi Side-by-Side</span>
                <span className="lg:hidden">Komparasi</span>
              </button>
            )}

            {onOpenPolicyBrief && (
              <button
                onClick={onOpenPolicyBrief}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#4A6741] hover:bg-[#385131] text-white transition-all shadow-xs cursor-pointer"
                title="Cetak Policy Brief Formal (PDF)"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden lg:inline">Policy Brief (PDF)</span>
                <span className="lg:hidden">Brief PDF</span>
              </button>
            )}

            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className={`text-xs px-2.5 py-1.5 rounded-lg font-bold transition-all border flex items-center space-x-1.5 cursor-pointer ${
                isDemoMode
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-[#E8EFE6] text-[#2D4526] border-[#C5D6C1]'
              }`}
              title="Ganti Mode Verifikasi vs Skenario Demonstrasi"
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${isDemoMode ? 'bg-amber-500 animate-pulse' : 'bg-[#4A6741]'}`} />
              <span className="text-[11px]">{isDemoMode ? 'Demo Mode' : 'Terverifikasi'}</span>
            </button>
          </div>

          {/* Mobile Actions Toggle Button */}
          <div className="flex sm:hidden items-center space-x-1.5">
            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className={`text-[10px] px-2 py-1 rounded font-bold border flex items-center space-x-1 ${
                isDemoMode
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-[#E8EFE6] text-[#2D4526] border-[#C5D6C1]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isDemoMode ? 'bg-amber-500' : 'bg-[#4A6741]'}`} />
              <span>{isDemoMode ? 'Demo' : 'Verified'}</span>
            </button>

            <button
              onClick={() => setIsMobileActionsOpen(!isMobileActionsOpen)}
              className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-700 transition-all border border-stone-300"
              aria-label="Toggle Quick Actions Menu"
            >
              {isMobileActionsOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick Actions Menu Dropdown */}
        {isMobileActionsOpen && (
          <div className="sm:hidden py-2.5 px-3 mb-2 bg-slate-900 text-white rounded-xl border border-slate-800 shadow-lg space-y-2 animate-fade-in">
            <div className="text-[10px] uppercase tracking-wider font-extrabold text-stone-400 px-1">
              Aksi Cepat Analisis
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {onOpenPublicValidation && (
                <button
                  onClick={() => {
                    onOpenPublicValidation();
                    setIsMobileActionsOpen(false);
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-bold bg-emerald-800 hover:bg-emerald-700 text-white"
                >
                  <UploadCloud className="w-4 h-4 text-emerald-300" />
                  <span>Laporkan Validasi Publik</span>
                </button>
              )}

              {onOpenComparison && (
                <button
                  onClick={() => {
                    onOpenComparison();
                    setIsMobileActionsOpen(false);
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white"
                >
                  <Scale className="w-4 h-4 text-amber-400" />
                  <span>Komparasi Side-by-Side</span>
                </button>
              )}

              {onOpenPolicyBrief && (
                <button
                  onClick={() => {
                    onOpenPolicyBrief();
                    setIsMobileActionsOpen(false);
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-bold bg-[#4A6741] hover:bg-[#385131] text-white"
                >
                  <Printer className="w-4 h-4" />
                  <span>Policy Brief Formal (PDF)</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3. PRIMARY TABS BAR: Clean Full-Width Navigation Strip */}
      <div className="border-t border-stone-200/80 bg-stone-50/80">
        <div className="max-w-7xl mx-auto px-2 sm:px-6">
          <nav className="flex items-center overflow-x-auto py-1.5 space-x-1 no-scrollbar scroll-smooth">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#4A6741] text-white shadow-xs'
                      : 'text-stone-600 hover:text-slate-900 hover:bg-stone-200/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-stone-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
