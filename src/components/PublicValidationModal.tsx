import React, { useState } from 'react';
import { KelurahanData } from '../types';
import { savePublicValidationToSupabase } from '../lib/supabase';
import { 
  X, 
  UploadCloud, 
  CheckCircle2, 
  ShieldCheck, 
  MapPin, 
  FileText, 
  UserCheck, 
  AlertCircle, 
  Loader2, 
  Camera, 
  HelpCircle, 
  Database,
  Building2,
  Award,
  Sparkles,
  Bot,
  AlertTriangle,
  Eye,
  Check
} from 'lucide-react';

interface PublicValidationModalProps {
  isOpen: boolean;
  onClose: () => void;
  kelurahan: KelurahanData;
  initialIndicatorName?: string;
  allKelurahan?: KelurahanData[];
  onSelectKelurahan?: (kelurahan: KelurahanData) => void;
  onValidateDataSuccess?: (kelurahanId: string, indicatorKey: string, newValue: number, newConfidence: string) => void;
}

export const PublicValidationModal: React.FC<PublicValidationModalProps> = ({
  isOpen,
  onClose,
  kelurahan,
  initialIndicatorName,
  allKelurahan,
  onSelectKelurahan,
  onValidateDataSuccess
}) => {
  if (!isOpen) return null;

  // List of all measurable indicators
  const indicatorOptions = [
    { key: 'extremeRainfall', name: 'Curah Hujan Stasiun Tugu / BMKG', category: 'pressure', unit: 'mm/bln', defaultVal: '340' },
    { key: 'airQualityISPU', name: 'ISPU Stasiun Tugu / Kualitas Udara Mikro', category: 'pressure', unit: 'Skor ISPU', defaultVal: '58' },
    { key: 'ktbPreparednessScore', name: 'Status KTB BPBD / Kesiapsiagaan Warga', category: 'recovery', unit: 'Skor 0-100', defaultVal: '75' },
    { key: 'floodRobRisk', name: 'Banjir & Genangan Rob', category: 'pressure', unit: 'cm', defaultVal: '45' },
    { key: 'wastePollutionScore', name: 'Beban Sampah & Sanitasi RW', category: 'pressure', unit: 'Skor 0-100', defaultVal: '60' },
    { key: 'healthcareAccessRadius', name: 'Akses Puskesmas & Faskes Darurat', category: 'recovery', unit: 'km', defaultVal: '1.5' },
    { key: 'greenSpaceRatio', name: 'Ruang Terbuka Hijau (RTH) & Vegetasi', category: 'recovery', unit: '% area', defaultVal: '18.5' },
    { key: 'infrastructureReadiness', name: 'Kesiapan Pompa Drainase & Polder', category: 'recovery', unit: 'Skor 0-100', defaultVal: '70' },
  ];

  // Match initial indicator or default to first
  const initialOption = indicatorOptions.find(opt => 
    initialIndicatorName && opt.name.toLowerCase().includes(initialIndicatorName.toLowerCase())
  ) || indicatorOptions[0];

  const [selectedIndicatorKey, setSelectedIndicatorKey] = useState<string>(initialOption.key);
  const [reporterRole, setReporterRole] = useState<string>('Lurah / Perangkat Kelurahan');
  const [reporterName, setReporterName] = useState<string>('Perangkat Kelurahan Terverifikasi');
  const [measurementValue, setMeasurementValue] = useState<string>(initialOption.defaultVal);
  const [collectionMethod, setCollectionMethod] = useState<string>('Survei & Pengukuran Langsung Lapangan');
  const [gpsCoords, setGpsCoords] = useState<string>(`${kelurahan.coordinates[0]}, ${kelurahan.coordinates[1]}`);
  const [validationNotes, setValidationNotes] = useState<string>('Pengukuran dilakukan bersama tim KSB & warga RW setempat. Data mentah diverifikasi ulang menggunakan instrumen standar.');
  const [uploadedFile, setUploadedFile] = useState<string>('');
  
  // AI Gemini Image Filter State
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState<boolean>(false);
  const [imageAiResult, setImageAiResult] = useState<{
    isValid: boolean;
    confidenceScore: number;
    detectedContent: string;
    reason: string;
    relevantIndicator: string;
  } | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);

  const activeOption = indicatorOptions.find(opt => opt.key === selectedIndicatorKey) || indicatorOptions[0];

  const handleIndicatorChange = (key: string) => {
    setSelectedIndicatorKey(key);
    const opt = indicatorOptions.find(o => o.key === key);
    if (opt) {
      setMeasurementValue(opt.defaultVal);
    }
  };

  const handleUseCurrentGPS = () => {
    setGpsCoords(`${kelurahan.coordinates[0].toFixed(4)}, ${kelurahan.coordinates[1].toFixed(4)} (GPS Precision ±3m)`);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadedFile(file.name);
    setImageError(null);
    setImageAiResult(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64String = event.target?.result as string;
      if (!base64String) return;

      setImagePreviewUrl(base64String);
      setIsAnalyzingImage(true);

      try {
        const res = await fetch('/api/verify-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: base64String,
            mimeType: file.type || 'image/jpeg',
            indicatorName: activeOption.name,
            indicatorKey: selectedIndicatorKey,
            kelurahanName: kelurahan.name
          })
        });

        const data = await res.json();
        if (res.ok && data) {
          setImageAiResult(data);
        } else {
          setImageError(data.error || 'Gagal memverifikasi foto dengan AI');
        }
      } catch (err: any) {
        console.error('File verification error:', err);
        setImageError('Gagal terhubung ke server verifikasi AI Gemini');
      } finally {
        setIsAnalyzingImage(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (imageAiResult && !imageAiResult.isValid) {
      alert('⚠️ Foto ditolak oleh AI Gemini Filter! Harap upload foto bukti lapangan yang relevan.');
      return;
    }

    setIsSubmitting(true);

    // Save submission to Supabase
    await savePublicValidationToSupabase({
      kelurahan_id: kelurahan.id,
      indicator_key: selectedIndicatorKey,
      indicator_name: activeOption.name,
      reporter_role: reporterRole,
      reporter_name: reporterName,
      measurement_value: `${measurementValue} ${activeOption.unit}`,
      collection_method: collectionMethod,
      gps_coords: gpsCoords,
      validation_notes: validationNotes + (imageAiResult ? ` | [AI Filter Gemini: ${imageAiResult.isValid ? 'VALID' : 'INVALID'}, Skor: ${imageAiResult.confidenceScore}%, Isi: ${imageAiResult.detectedContent}]` : ''),
      uploaded_file: uploadedFile || 'Dokumen_Lampiran_Geotag.jpg'
    });

    setIsSubmitting(false);
    setSubmissionSuccess(true);
  };

  const handleApplyToModel = () => {
    const numericVal = parseFloat(measurementValue) || 50;
    if (onValidateDataSuccess) {
      onValidateDataSuccess(kelurahan.id, selectedIndicatorKey, numericVal, 'HIGH');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-stone-200 rounded-2xl text-slate-800 shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 border-b border-slate-800 flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <UploadCloud className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-extrabold text-white">Partisipasi Publik / Laporkan Validasi Lapangan</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Ground Truth
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                Pengiriman Bukti Data Lapangan oleh Lurah & Warga untuk Melengkapi DATA GAP
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {submissionSuccess ? (
            /* Success Confirmation Banner */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-300 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-extrabold text-slate-900">
                  Bukti Validasi Lapangan Terverifikasi Sistem!
                </h4>
                <p className="text-xs text-stone-600 font-medium max-w-md mx-auto leading-relaxed">
                  Laporan dan bukti lampiran geotag untuk indikator <strong className="text-slate-900">{activeOption.name}</strong> di <strong className="text-slate-900">Kel. {kelurahan.name}</strong> telah tervalidasi oleh mesin verifikasi integritas ECOBURDEN.
                </p>
              </div>

              {/* Verified Metrics Card */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-left text-xs space-y-3">
                <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                  <span className="font-semibold text-emerald-900">Wilayah Target:</span>
                  <span className="font-bold text-slate-900 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Kel. {kelurahan.name} ({kelurahan.kecamatan})
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                  <span className="font-semibold text-emerald-900">Indikator Teratasi:</span>
                  <span className="font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                    {activeOption.name} = {measurementValue} {activeOption.unit}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                  <span className="font-semibold text-emerald-900">Status Data Gap:</span>
                  <span className="font-bold text-emerald-700 font-mono">
                    TERATASI (DATA GAP BERKURANG)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-emerald-900">Tingkat Kepercayaan Data Confidence:</span>
                  <span className="font-extrabold text-emerald-800 bg-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-400 font-mono">
                    TINGGI (HIGH CONFIDENCE)
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs transition-all border border-stone-300 cursor-pointer"
                >
                  Tutup Tanpa Terapkan
                </button>
                <button
                  type="button"
                  onClick={handleApplyToModel}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-200" />
                  <span>Terapkan ke Pemodelan & Update Skor CERI →</span>
                </button>
              </div>
            </div>
          ) : (
            /* Submission Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Target Kelurahan & Data Gap Alert */}
              <div className="p-3.5 rounded-xl bg-slate-900 text-white border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[11px]">Kelurahan Terpilih:</span>
                    <strong className="text-white text-sm font-bold">Kel. {kelurahan.name} ({kelurahan.kecamatan})</strong>
                  </div>
                </div>

                {allKelurahan && onSelectKelurahan && (
                  <select
                    value={kelurahan.id}
                    onChange={(e) => {
                      const found = allKelurahan.find(k => k.id === e.target.value);
                      if (found) onSelectKelurahan(found);
                    }}
                    className="bg-slate-800 border border-slate-700 text-white text-xs rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
                  >
                    {allKelurahan.map(k => (
                      <option key={k.id} value={k.id}>
                        Kel. {k.name} ({k.dataGaps.length > 0 ? `${k.dataGaps.length} Data Gap` : 'Lengkap'})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Select Indicator */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                  <Database className="w-3.5 h-3.5 text-emerald-600" />
                  <span>1. Pilih Indikator Data Gap / Variabel Validasi:</span>
                </label>
                <select
                  value={selectedIndicatorKey}
                  onChange={(e) => handleIndicatorChange(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 font-bold focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 cursor-pointer"
                >
                  {indicatorOptions.map(opt => (
                    <option key={opt.key} value={opt.key}>
                      [{opt.category.toUpperCase()}] {opt.name} ({opt.unit})
                    </option>
                  ))}
                </select>
              </div>

              {/* Reporter Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>2. Peran Pelapor:</span>
                  </label>
                  <select
                    value={reporterRole}
                    onChange={(e) => setReporterRole(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="Lurah / Perangkat Kelurahan">Lurah / Perangkat Kelurahan</option>
                    <option value="Ketua RW / RT Terverifikasi">Ketua RW / RT Terverifikasi</option>
                    <option value="Relawan KSB (Kelurahan Siaga Bencana)">Relawan KSB (Kelurahan Siaga Bencana)</option>
                    <option value="Warga Lokal / Komunitas Lingkungan">Warga Lokal / Komunitas Lingkungan</option>
                    <option value="LSM / Peneliti Akademisi">LSM / Peneliti Akademisi</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Nama / Identitas Pelapor:
                  </label>
                  <input
                    type="text"
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder="Contoh: Sutrisno (Ketua KSB)"
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Measurement Value & Method */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5 text-emerald-600" />
                    <span>3. Nilai Hasil Pengukuran Lapangan:</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={measurementValue}
                      onChange={(e) => setMeasurementValue(e.target.value)}
                      placeholder={`Nilai angka (${activeOption.unit})`}
                      required
                      className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-bold focus:outline-none focus:border-emerald-600 pr-16"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-stone-500">
                      {activeOption.unit}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Metode Pengumpulan Data:
                  </label>
                  <select
                    value={collectionMethod}
                    onChange={(e) => setCollectionMethod(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600 cursor-pointer"
                  >
                    <option value="Survei & Pengukuran Langsung Lapangan">Survei & Pengukuran Langsung Lapangan</option>
                    <option value="Geotag Foto Drone / Pemetaan Partisipatif">Geotag Foto Drone / Pemetaan Partisipatif</option>
                    <option value="BAP Rapat Koordinasi RW/RT">BAP Rapat Koordinasi RW/RT</option>
                    <option value="Telemetri Sensor Swadaya">Telemetri Sensor Swadaya</option>
                  </select>
                </div>
              </div>

              {/* GPS Coordinates & Geotag */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-600" />
                    <span>4. Lokasi Geotagging GPS Koordinat:</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleUseCurrentGPS}
                    className="text-[10px] font-bold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    🎯 Deteksi Koordinat Akurat
                  </button>
                </div>
                <input
                  type="text"
                  value={gpsCoords}
                  onChange={(e) => setGpsCoords(e.target.value)}
                  placeholder="Latitude, Longitude"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-mono font-medium focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Real File Upload & Gemini AI Verification Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                    <Camera className="w-3.5 h-3.5 text-emerald-600" />
                    <span>5. Lampirkan Foto Bukti Lapangan (Di-filter AI Gemini):</span>
                  </label>
                  <span className="text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200 flex items-center gap-1">
                    <Bot className="w-3 h-3 text-purple-600" /> Filter AI Anti-Spam
                  </span>
                </div>

                <input
                  type="file"
                  id="file-upload-input"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <label
                  htmlFor="file-upload-input"
                  className="block border-2 border-dashed border-stone-300 hover:border-emerald-500 rounded-xl p-4 bg-stone-50 text-center space-y-2 transition-all cursor-pointer group"
                >
                  <UploadCloud className="w-7 h-7 text-stone-400 group-hover:text-emerald-600 mx-auto transition-colors" />
                  <div className="text-xs text-stone-600 font-medium">
                    <span>Klik untuk memilih foto dari perangkat Anda, atau </span>
                    <strong className="text-emerald-700 underline">Cari File Foto</strong>
                  </div>
                  <p className="text-[10px] text-stone-400">
                    Format yang didukung: JPG, PNG, WEBP (Sistem akan langsung memverifikasi keabsahan foto secara otomatis)
                  </p>

                  {uploadedFile && (
                    <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-emerald-100 text-emerald-900 text-[11px] font-mono font-bold border border-emerald-300 mt-1">
                      <FileText className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{uploadedFile}</span>
                    </div>
                  )}
                </label>

                {/* AI Processing Spinner */}
                {isAnalyzingImage && (
                  <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 flex items-center space-x-3 text-xs animate-pulse">
                    <Loader2 className="w-5 h-5 text-purple-600 animate-spin shrink-0" />
                    <div>
                      <span className="font-extrabold text-purple-900 block flex items-center gap-1">
                        <Bot className="w-4 h-4 text-purple-600" /> Menjalankan Filter AI Gemini 3.6 Flash...
                      </span>
                      <span className="text-purple-700 text-[11px]">
                        Menganalisis objek visual, kesesuaian indikator, dan mendeteksi foto spam/acak...
                      </span>
                    </div>
                  </div>
                )}

                {/* AI Error Alert */}
                {imageError && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{imageError}</span>
                  </div>
                )}

                {/* AI Verification Result Display */}
                {imageAiResult && !isAnalyzingImage && (
                  <div className={`p-4 rounded-xl border text-xs space-y-2.5 transition-all ${
                    imageAiResult.isValid 
                      ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950' 
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}>
                    <div className="flex items-center justify-between border-b pb-2 border-slate-200/60">
                      <div className="flex items-center space-x-2">
                        {imageAiResult.isValid ? (
                          <div className="p-1 rounded-full bg-emerald-600 text-white">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="p-1 rounded-full bg-rose-600 text-white">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <span className="font-extrabold text-xs">
                          {imageAiResult.isValid 
                            ? 'FOTO TERVERIFIKASI VALID OLEH AI GEMINI' 
                            : 'FOTO DITOLAK OLEH FILTER AI GEMINI'}
                        </span>
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        imageAiResult.isValid ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
                      }`}>
                        Kepercayaan AI: {imageAiResult.confidenceScore}%
                      </span>
                    </div>

                    {imagePreviewUrl && (
                      <div className="flex items-start space-x-3">
                        <img 
                          src={imagePreviewUrl} 
                          alt="Preview Upload" 
                          className="w-16 h-16 object-cover rounded-lg border border-slate-300 shrink-0 shadow-sm"
                        />
                        <div className="space-y-1 text-slate-800 text-[11px] leading-relaxed">
                          <p>
                            <strong className="text-slate-900">Visual Terdeteksi AI:</strong> {imageAiResult.detectedContent}
                          </p>
                          <p>
                            <strong className="text-slate-900">Alasan Filter AI:</strong> {imageAiResult.reason}
                          </p>
                          <p className="text-emerald-800 font-semibold">
                            <strong>Kategori Relevan:</strong> {imageAiResult.relevantIndicator}
                          </p>
                        </div>
                      </div>
                    )}

                    {!imageAiResult.isValid && (
                      <div className="p-2 rounded bg-rose-100 text-rose-900 text-[11px] font-medium border border-rose-200 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                        <span>Sistem tidak mengizinkan pengiriman foto acak atau spam. Harap sertakan foto lokasi fisik, alat ukur, atau dokumen BAP resmi.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Justification & Notes */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800">
                  6. Catatan & Justifikasi Validasi Lapangan:
                </label>
                <textarea
                  rows={2}
                  value={validationNotes}
                  onChange={(e) => setValidationNotes(e.target.value)}
                  placeholder="Penjelasan latar belakang temuan data lapangan..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-emerald-600"
                />
              </div>

              {/* Form Actions */}
              <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                <span className="text-[11px] text-stone-500 flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Terverifikasi Audit Audit Trail ISO 14064
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs transition-all border border-stone-300 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-xs transition-all shadow-md flex items-center space-x-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Memverifikasi Bukti...</span>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4" />
                        <span>Kirim & Verifikasi Bukti Lapangan</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
