import { ComputedCERI } from '../types';

export interface AIBriefRequest {
  ceriData: ComputedCERI;
  scenarioDelta?: {
    ceriDelta: number;
    epiDelta: number;
    rciDelta: number;
  };
}

export interface AIBriefResponse {
  brief: string;
  keyInsights: string[];
  recommendedActions: string[];
  uncertaintyNotice: string;
}

export interface AskPolicyRequest {
  question: string;
  ceriData: ComputedCERI;
}

export interface AskPolicyResponse {
  answer: string;
  groundingContext?: string;
}

export async function askPolicyAI(request: AskPolicyRequest): Promise<AskPolicyResponse> {
  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request)
    });

    if (!res.ok) {
      throw new Error(`Gagal memproses pertanyaan (Status: ${res.status})`);
    }

    const data: AskPolicyResponse = await res.json();
    return data;
  } catch (err: any) {
    console.error('Ask Policy AI Error:', err);
    const { ceriData, question } = request;
    return {
      answer: `Berdasarkan data CERI Kelurahan ${ceriData.kelurahanName} (Skor CERI: ${ceriData.ceriScore ?? 'N/A'}/100, EPI: ${ceriData.epiScore ?? 'N/A'}, RCI: ${ceriData.rciScore ?? 'N/A'}):\n\nUntuk pertanyaan "${question}":\n\n- **Solusi Taktis**: Mengingat beban utama berada pada **${ceriData.dominantPressure}**, prioritas intervensi efisien adalah tindakan berbasis komunitas (pembersihan mikro drainase, pompa portabel) dan penguatan sistem peringatan dini.\n- **Hambatan Pemulihan**: Mengatasi **${ceriData.recoveryBottleneck}** memerlukan alokasi taktis dari APBD/Dana Kelurahan untuk pengadaan posko darurat & fasilitas logistik bencana lokal.\n- **Efisiensi Anggaran**: Solusi jangka pendek terjangkau fokus pada perbaikan pemeliharaan polder eksisting dan penyuluhan kesiapsiagaan warga RW.`,
      groundingContext: `Data Deterministik Kel. ${ceriData.kelurahanName} (${ceriData.kecamatan})`
    };
  }
}

export async function fetchAIEvidenceBrief(request: AIBriefRequest): Promise<AIBriefResponse> {
  try {
    const res = await fetch('/api/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request)
    });

    if (!res.ok) {
      throw new Error(`Gagal mengambil penjelasan AI (Status: ${res.status})`);
    }

    const data: AIBriefResponse = await res.json();
    return data;
  } catch (err: any) {
    console.error('Gemini API Error:', err);
    // Fallback deterministic explanation if offline or API unavailable
    const { ceriData } = request;
    const kelName = ceriData.kelurahanName || 'Kelurahan';
    const kecName = ceriData.kecamatan || 'Semarang';
    return {
      brief: `Berdasarkan kalkulasi deterministik ECOBURDEN untuk Kelurahan ${kelName} (${kecName}), Indeks Ketahanan Lingkungan (CERI) tercatat sebesar ${ceriData.ceriScore ?? 'N/A'}/100 dengan tingkat bukti ${ceriData.confidence}. Beban tekanan utama bersumber dari faktor ${ceriData.dominantPressure}, sedangkan hambatan pemulihan terbesar berada pada aspek ${ceriData.recoveryBottleneck}.`,
      keyInsights: [
        `Wilayah Analisis: Kelurahan ${kelName}, Kecamatan ${kecName}`,
        `Tekanan Lingkungan (EPI): ${ceriData.epiScore ?? 'N/A'}/100 - Faktor dominan: ${ceriData.dominantPressure}`,
        `Kapasitas Pemulihan (RCI): ${ceriData.rciScore ?? 'N/A'}/100 - Titik hambat: ${ceriData.recoveryBottleneck}`,
        `Kesenjangan Ketahanan (Resilience Gap): ${ceriData.resilienceGap ?? 'N/A'} poin`,
        `Jumlah Data Gap: ${ceriData.dataGapCount} indikator`
      ],
      recommendedActions: [
        `Prioritaskan penanganan pada ${ceriData.dominantPressure} di wilayah Kelurahan ${kelName}.`,
        `Perkuat infrastruktur layanan dan kesiapsiagaan pada aspek ${ceriData.recoveryBottleneck}.`,
        `Lakukan pemutakhiran data lapangan di Kelurahan ${kelName} untuk menutup ${ceriData.dataGapCount} indikator data gap.`
      ],
      uncertaintyNotice: `Catatan: Penjelasan ini dihasilkan secara otomatis berdasarkan data resmi terverifikasi Kelurahan ${kelName} dan kalkulasi deterministik ECOBURDEN.`
    };
  }
}
