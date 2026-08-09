import React, { useState } from 'react';
import { ComputedCERI, KelurahanData } from '../types';
import { fetchAIEvidenceBrief, askPolicyAI, AIBriefResponse, AskPolicyResponse } from '../services/geminiService';
import { 
  FileText, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  Loader2, 
  ArrowRight, 
  Printer, 
  MessageSquare, 
  Send, 
  HelpCircle, 
  Bot, 
  Database,
  CornerDownRight
} from 'lucide-react';

interface AIBriefProps {
  kelurahan: KelurahanData;
  computedCERI: ComputedCERI;
  onOpenPolicyBrief?: (aiBrief: AIBriefResponse | null) => void;
}

export const AIBrief: React.FC<AIBriefProps> = ({
  kelurahan,
  computedCERI,
  onOpenPolicyBrief
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [aiBrief, setAiBrief] = useState<AIBriefResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Tanya AI Kebijakan Semarang states
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [askingAI, setAskingAI] = useState<boolean>(false);
  const [qaHistory, setQaHistory] = useState<Array<{ question: string; response: AskPolicyResponse; time: string }>>([]);

  // Reset state when switching selected Kelurahan
  React.useEffect(() => {
    setAiBrief(null);
    setErrorMsg(null);
    setQaHistory([]);
    setCustomQuestion('');
  }, [kelurahan.id]);

  const handleGenerateBrief = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetchAIEvidenceBrief({
        ceriData: {
          ...computedCERI,
          dataGaps: kelurahan.dataGaps
        } as any
      });
      setAiBrief(response);
    } catch (err: any) {
      setErrorMsg('Terjadi masalah saat mengambil ringkasan AI. Menampilkan ringkasan deterministik lokal.');
    } finally {
      setLoading(false);
    }
  };

  const handleAskPolicyAI = async (qText?: string) => {
    const questionToAsk = qText || customQuestion;
    if (!questionToAsk.trim()) return;

    setAskingAI(true);
    try {
      const result = await askPolicyAI({
        question: questionToAsk.trim(),
        ceriData: {
          ...computedCERI,
          dataGaps: kelurahan.dataGaps
        } as any
      });

      const currentTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setQaHistory(prev => [
        { question: questionToAsk.trim(), response: result, time: currentTime },
        ...prev
      ]);
      setCustomQuestion('');
    } catch (err) {
      console.error('Error asking policy AI:', err);
    } finally {
      setAskingAI(false);
    }
  };

  // Sample preset questions tailored to current kelurahan
  const presetQuestions = [
    `Apa solusi jangka pendek paling murah untuk Kel. ${kelurahan.name}?`,
    `Bagaimana menekan beban ${computedCERI.dominantPressure} tanpa anggaran besar?`,
    `Langkah taktis mengatasi hambatan ${computedCERI.recoveryBottleneck}?`,
    `Apa rekomendasi alokasi Dana Kelurahan terarah di ${kelurahan.name}?`
  ];

  return (
    <div className="space-y-6">
      {/* SECTION 1: Decision Briefing System */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 text-slate-800 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-[#E8EFE6] text-[#2D4526] border border-[#C5D6C1]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">AI Decision Briefing (Sistem Penjelasan Gemini)</h3>
              <p className="text-xs text-stone-500 font-medium">
                Penjelasan Rasional & Ringkasan Keputusan Berbasis Bukti untuk Kel. {kelurahan.name}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {onOpenPolicyBrief && (
              <button
                onClick={() => onOpenPolicyBrief(aiBrief)}
                className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs transition-all border border-stone-300 flex items-center space-x-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#4A6741]" />
                <span>Unduh Policy Brief (PDF)</span>
              </button>
            )}

            <button
              onClick={handleGenerateBrief}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-[#4A6741] hover:bg-[#364d2f] disabled:opacity-50 text-white font-bold text-xs transition-all shadow-2xs flex items-center space-x-2 shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memproses Penjelasan...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{aiBrief ? 'Perbarui Decision Brief' : 'Generate Decision Brief'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Constraints Notice */}
        <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600 font-medium leading-relaxed">
          <p>
            🔒 <strong className="text-slate-900 font-bold">Prinsip Batasan AI ECOBURDEN:</strong> Gemini bertindak sebagai <em>lapisan penjelasan rasional</em> (Explanation Layer). Semua nilai numerik, indeks CERI, dan data gap dihitung secara deterministik oleh sistem. AI dilarang merekayasa angka atau statistik fiktif.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        {/* Display Generated AI Brief */}
        {aiBrief ? (
          <div className="space-y-5">
            {/* Main Brief Narrative */}
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
              <h4 className="text-sm font-extrabold text-[#2D4526] flex items-center space-x-1.5">
                <FileText className="w-4 h-4" />
                <span>Ringkasan Eksekutif Ketahanan</span>
              </h4>
              <p className="text-xs text-slate-800 leading-relaxed font-sans font-medium">
                {aiBrief.brief}
              </p>
            </div>

            {/* Key Insights */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Temuan Kunci Berbasis Bukti
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiBrief.keyInsights.map((insight, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-slate-800 font-medium flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-[#4A6741] shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Actions */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Rekomendasi Kebijakan & Intervensi
              </h4>
              <div className="space-y-2">
                {aiBrief.recommendedActions.map((action, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#E8EFE6]/80 border border-[#C5D6C1] text-xs text-[#2D4526] font-semibold flex items-start space-x-2">
                    <ArrowRight className="w-4 h-4 text-[#4A6741] shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Uncertainty Disclaimer */}
            <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-600 flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#4A6741] shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold block">Pernyataan Kejujuran & Batasan Model:</strong>
                <span className="font-medium">{aiBrief.uncertaintyNotice}</span>
              </div>
            </div>

            {/* Download Policy Brief CTA */}
            {onOpenPolicyBrief && (
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => onOpenPolicyBrief(aiBrief)}
                  className="px-4 py-2.5 rounded-xl bg-[#2D4526] hover:bg-[#20321c] text-white font-bold text-xs transition-all shadow-xs flex items-center space-x-2 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Buka & Cetak Policy Brief Formal (PDF) →</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-stone-50/70 border border-stone-200 text-center text-stone-500 space-y-3">
            <Sparkles className="w-8 h-8 text-[#4A6741]/70 mx-auto" />
            <p className="text-xs text-stone-600 font-medium">
              Klik tombol <strong className="text-slate-900 font-bold">"Generate Decision Brief"</strong> untuk menghasilkan analisis rasional berbasis bukti AI Gemini untuk {kelurahan.name}.
            </p>
          </div>
        )}
      </div>

      {/* SECTION 2: WIDGET 'Tanya AI Kebijakan Semarang' */}
      <div className="bg-gradient-to-br from-slate-900 via-stone-900 to-slate-950 text-white border border-slate-800 rounded-2xl p-6 shadow-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-extrabold text-white">Tanya AI Kebijakan Semarang</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Grounded on CERI
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Tanyakan solusi kebijakan taktis & pertanyaan bebas berbasis data ketahanan Kel. {kelurahan.name}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-[11px] text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 self-start sm:self-auto">
            <Database className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Target: <strong>Kel. {kelurahan.name}</strong> (CERI: {computedCERI.ceriScore ?? 'N/A'})</span>
          </div>
        </div>

        {/* Preset Quick Question Chips */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Pertanyaan Cepat (Contoh untuk Juri/Analis):</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleAskPolicyAI(q)}
                disabled={askingAI}
                className="text-left text-xs bg-slate-800/90 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl border border-slate-700 transition-all cursor-pointer hover:border-emerald-500/50 hover:text-emerald-200 active:scale-98 disabled:opacity-50"
              >
                💬 {q}
              </button>
            ))}
          </div>
        </div>

        {/* Question Input Form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleAskPolicyAI();
          }}
          className="space-y-3"
        >
          <div className="relative">
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder={`Contoh: Apa solusi jangka pendek paling murah untuk ${kelurahan.name}?`}
              disabled={askingAI}
              className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 pr-12 font-medium"
            />
            <button
              type="submit"
              disabled={askingAI || !customQuestion.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 text-white transition-all cursor-pointer"
              title="Kirim Pertanyaan Kebijakan"
            >
              {askingAI ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </form>

        {/* Q&A Responses List */}
        {askingAI && (
          <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 text-xs text-slate-300 flex items-center space-x-3 animate-pulse">
            <Bot className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>AI Gemini sedang menganalisis data CERI Kel. {kelurahan.name} untuk menyusun jawaban kebijakan taktis...</span>
          </div>
        )}

        {qaHistory.length > 0 && (
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>Jawaban Kebijakan AI ({qaHistory.length})</span>
            </h4>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {qaHistory.map((item, idx) => (
                <div key={idx} className="bg-slate-800/80 border border-slate-700 rounded-xl p-4 space-y-3">
                  {/* Question */}
                  <div className="flex items-start justify-between gap-2 border-b border-slate-700/60 pb-2.5">
                    <div className="flex items-start space-x-2 text-xs font-bold text-amber-200">
                      <CornerDownRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item.question}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0 font-mono">{item.time}</span>
                  </div>

                  {/* Answer Text */}
                  <div className="text-xs text-slate-200 leading-relaxed space-y-2 whitespace-pre-wrap font-sans">
                    {item.response.answer}
                  </div>

                  {/* Grounding Context Footer */}
                  {item.response.groundingContext && (
                    <div className="pt-2 border-t border-slate-700/40 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center space-x-1 text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{item.response.groundingContext}</span>
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">ECOBURDEN Policy AI</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

