import React, { useState } from "react";
import { GraduationCap, Search, Sparkles, BookOpen, ExternalLink, Loader2, FileText, CheckCircle2, BookmarkPlus } from "lucide-react";

export const LiteratureSearchView: React.FC = () => {
  const [searchTopic, setSearchTopic] = useState("");
  const [academicDatabase, setAcademicDatabase] = useState("all");
  const [yearRange, setYearRange] = useState("2020-2026");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTopic) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/gemini/literature-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: searchTopic,
          sourceType: academicDatabase,
          yearRange: yearRange
        }),
      });

      if (!response.ok) {
        throw new Error("Akademik tarama sırasında hata oluştu.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      alert(err.message || "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const sampleSearch = (term: string) => {
    setSearchTopic(term);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-800 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            AKADEMİK LİTERATÜR & TEZ TARAMA MOTORU
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Akademik Siteler, Makale ve Tez Taraması & Türkçe Özet Asistanı
          </h1>
          <p className="text-teal-100 text-xs sm:text-sm mt-1">
            YÖK Tez Merkezi, Google Scholar, IEEE, DergiPark ve PubMed kaynaklarını tarayarak Türkçe bilimsel sentez, temel bulgular ve atıf bibliyografyası üretir.
          </p>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <form onSubmit={handleSearch} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTopic}
                onChange={(e) => setSearchTopic(e.target.value)}
                placeholder="Örn: Yapay Zekanın Ortaokul Fen Eğitimine Etkisi veya Öğrenme Güçlüğü..."
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-teal-600 font-medium"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-60 shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Taranıyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Akademik Tara & Özetle
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-semibold">Taranacak Dizin:</span>
              <select
                value={academicDatabase}
                onChange={(e) => setAcademicDatabase(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700 font-medium"
              >
                <option value="all">Tüm Akademik Veritabanları</option>
                <option value="yok_tez">YÖK Ulusal Tez Merkezi</option>
                <option value="dergipark">TÜBİTAK ULAKBİM DergiPark</option>
                <option value="scholar">Google Akademik (Scholar)</option>
                <option value="ieee_springer">IEEE & ScienceDirect</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1 text-slate-500">
              <span>Popüler Konular:</span>
              <button
                type="button"
                onClick={() => sampleSearch("Oyunlaştırma (Gamification) ile Matematik Başarısı")}
                className="text-teal-700 bg-teal-50 hover:bg-teal-100 px-2 py-0.5 rounded-md font-medium"
              >
                Oyunlaştırma & Matematik
              </button>
              <button
                type="button"
                onClick={() => sampleSearch("Ters Yüz Öğrenme (Flipped Classroom) Modeli")}
                className="text-teal-700 bg-teal-50 hover:bg-teal-100 px-2 py-0.5 rounded-md font-medium"
              >
                Ters Yüz Öğrenme
              </button>
              <button
                type="button"
                onClick={() => sampleSearch("Öğretmenlerin Yapay Zeka Okuryazarlığı Düzeyleri")}
                className="text-teal-700 bg-teal-50 hover:bg-teal-100 px-2 py-0.5 rounded-md font-medium"
              >
                Yapay Zeka Okuryazarlığı
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Results View */}
      {loading && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-600 space-y-4">
          <Loader2 className="w-12 h-12 text-teal-600 animate-spin mx-auto" />
          <h3 className="font-semibold text-slate-800 text-lg">YÖK Tez, DergiPark ve Uluslararası Makaleler Taranıyor...</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Metinler taranıyor, Türkçe akademik sentez ve metodoloji analizleri yapılıyor.
          </p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          {/* Main Turkish Executive Summary */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-xs uppercase tracking-wider">
              <FileText className="w-4 h-4 text-teal-600" />
              Kapsamlı Türkçe Literatür Sentezi
            </div>
            <h2 className="text-xl font-bold text-slate-900">{result.turkishSynthesis?.topicTitle}</h2>
            <div className="p-4 bg-teal-50/50 rounded-xl border border-teal-100 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {result.turkishSynthesis?.executiveSummary}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Öne Çıkan Temel Bulgular</h4>
                <ul className="space-y-1 text-xs text-slate-700">
                  {result.turkishSynthesis?.keyFindings?.map((kf: string, i: number) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{kf}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Gelecek Araştırma / Proje Fırsatları</h4>
                <ul className="space-y-1 text-xs text-slate-700">
                  {result.turkishSynthesis?.researchGaps?.map((rg: string, i: number) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{rg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Individual Articles / Theses Cards */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-600" />
              Taranan Akademik Kaynaklar, Makaleler ve Tezler ({result.relevantStudies?.length || 0})
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {result.relevantStudies?.map((study: any, idx: number) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                        {study.sourceType} • {study.year}
                      </span>
                      <h4 className="font-bold text-base text-slate-900 mt-1">{study.title}</h4>
                      <p className="text-xs text-slate-500">Yazarlar: {study.authors} • {study.journalOrUniversity}</p>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900 block mb-1">Türkçe Özeti ve Sonucu:</span>
                    {study.turkishSummary}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 border-t border-slate-100">
                    <span className="text-slate-500 font-mono">
                      Metodoloji: <strong className="text-slate-700">{study.methodology}</strong>
                    </span>
                    <span className="text-slate-400 font-mono text-[11px]">
                      APA Atıfı: {study.apaCitation}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
