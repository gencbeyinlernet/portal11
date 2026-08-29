import React, { useState } from "react";
import { Rocket, ShieldCheck, Award, Sparkles, CheckCircle2, AlertTriangle, FileText, Loader2, Lightbulb, TrendingUp, Layers, HelpCircle } from "lucide-react";

export const TubitakTeknofestView: React.FC = () => {
  const [projectType, setProjectType] = useState("TÜBİTAK 2204-A (Lise)");
  const [category, setCategory] = useState("Yapay Zeka ve Yazılım");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [targetAudience, setTargetAudience] = useState("Ortaöğretim ve Üniversite Öğrencileri");
  const [problemStatement, setProblemStatement] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"proposal" | "uniqueness" | "enhancement" | "referee">("proposal");

  const categories = [
    "Yapay Zeka ve Yazılım",
    "Akıllı Ulaşım ve Havacılık",
    "Biyoteknoloji ve Sağlık Teknolojileri",
    "Tarımsal Teknolojiler ve Çevre",
    "Eğitim Teknolojileri ve Engelsiz Yaşam",
    "Robotik ve Endüstriyel Otomasyon",
    "Değerler Eğitimi ve Sosyoloji",
    "Enerji ve Sürdürülebilirlik"
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !summary) {
      alert("Lütfen en azından Proje Başlığı ve Özet / Fikir alanlarını doldurunuz.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/gemini/tubitak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType,
          category,
          title,
          summary,
          targetAudience,
          problemStatement
        }),
      });

      if (!response.ok) {
        throw new Error("Proje analizi oluşturulurken bir hata oluştu.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      alert(err.message || "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const fillSample = () => {
    setProjectType("TÜBİTAK 2204-A (Lise)");
    setCategory("Yapay Zeka ve Yazılım");
    setTitle("Görme Engelliler İçin Yapay Zeka Destekli Akıllı Çevre ve Metin Tanıma Asistanı");
    setSummary("Giyilebilir gözlük kamerası ve mikrodenetleyici modülü ile görme engelli bireylerin önlerindeki engelleri, tabelaları ve kitap sayfalarını sesli olarak betimleyen derin öğrenme modeli.");
    setProblemStatement("Görme engellilerin bağımsız hareket ederken karşılaştığı beklenmedik engeller ve basılı metinlere anlık erişim zorluğu.");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-sky-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-3">
            <Rocket className="w-3.5 h-3.5" />
            TÜBİTAK 2204 A/B & TEKNOFEST
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Akıllı Proje Oluşturucu, Özgünlük ve Hakem Değerlendirme Sistemi
          </h1>
          <p className="text-blue-100 text-sm sm:text-base mt-2">
            Öğrenci proje fikrini bilimsel metodolojiye göre yapılandırır, intihal ve özgünlük araştırması yapar, inovatif geliştirme önerileri sunar ve jüri puanlaması gerçekleştirir.
          </p>
        </div>
      </div>

      {/* Form & Results Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" /> Proje Parametreleri
            </h2>
            <button
              type="button"
              onClick={fillSample}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium bg-blue-50 px-2.5 py-1 rounded-md"
            >
              Örnek Fikir Doldur
            </button>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Proje Programı
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-blue-600 font-medium"
              >
                <option value="TÜBİTAK 2204-A (Lise Öğrencileri Araştırma Projeleri)">TÜBİTAK 2204-A (Lise)</option>
                <option value="TÜBİTAK 2204-B (Ortaokul Öğrencileri Araştırma Projeleri)">TÜBİTAK 2204-B (Ortaokul)</option>
                <option value="TEKNOFEST Havacılık, Uzay ve Teknoloji Festivali">TEKNOFEST Teknoloji Yarışmaları</option>
                <option value="TÜBİTAK 2204-C (Kutup Araştırmaları)">TÜBİTAK 2204-C (Kutup Araştırmaları)</option>
                <option value="TÜBİTAK 2204-D (İklim Değişikliği)">TÜBİTAK 2204-D (İklim Değişikliği)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Alan / Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-blue-600 font-medium"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Proje Başlığı / Taslak İsim *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Akıllı Tarım Sensör Ağı ve Verim Tahmini"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Proje Fikri & Özeti *
              </label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={4}
                placeholder="Öğrencinin aklındaki fikir, hedeflenen çalışma ve geliştirmek istediği sistem..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:bg-white focus:outline-blue-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Çözülmek İstenen Problem
              </label>
              <textarea
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                rows={2}
                placeholder="Bu proje toplumda/bilimde hangi somut sorunu çözüyor?"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:bg-white focus:outline-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Yapay Zeka Analiz Ediyor & Jüri Raporu Hazırlanıyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Projeyi Oluştur, Özgünlüğü Araştır ve Değerlendir
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Results Dashboard */}
        <div className="lg:col-span-7 space-y-4">
          {!result && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
                <Rocket className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Hazır Bir Proje Taslağı Oluşturun</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Sol taraftaki formu doldurarak TÜBİTAK / TEKNOFEST başvuru metnini, özgünlük araştırmasını, inovasyon önerilerini ve hakem puanlamasını tek tıkla edinebilirsiniz.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-600 space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
                <Sparkles className="w-6 h-6 text-amber-500 absolute inset-0 m-auto" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Bilimsel Literatür & Jüri Değerlendirmesi Yapılıyor...</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Özgünlük puanı hesaplanıyor, benzer çalışmalar taranıyor ve 100 puanlık hakem rubriği hazırlanıyor.
              </p>
            </div>
          )}

          {result && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
              {/* Navigation Tabs */}
              <div className="flex border-b border-slate-100 bg-slate-50/70 p-1.5 gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("proposal")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "proposal"
                      ? "bg-white text-blue-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  1. Proje Metni & Çıktılar
                </button>

                <button
                  onClick={() => setActiveTab("uniqueness")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "uniqueness"
                      ? "bg-white text-emerald-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  2. Özgünlük & Benzerlik
                  <span className="ml-1 bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    %{result.uniquenessAnalysis?.originalityScore || 85}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab("enhancement")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "enhancement"
                      ? "bg-white text-amber-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  3. Fikir Geliştirme & İnovasyon
                </button>

                <button
                  onClick={() => setActiveTab("referee")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "referee"
                      ? "bg-white text-indigo-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  4. Hakem / Jüri Değerlendirmesi
                  <span className="ml-1 bg-indigo-100 text-indigo-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {result.refereeEvaluation?.totalScore || 90}/100
                  </span>
                </button>
              </div>

              {/* Tab 1: Full Proposal */}
              {activeTab === "proposal" && result.projectDetails && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Resmi Başvuru Başlığı</span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {result.projectDetails.formalTitle}
                    </h3>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Proje Özeti (Abstract)</h4>
                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                      {result.projectDetails.abstract}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Projenin Amacı ve Hedefleri</h4>
                    <ul className="space-y-1.5">
                      {result.projectDetails.purposeAndGoals?.map((goal: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Bilimsel Yöntem ve Metodoloji</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-blue-50/40 p-3.5 rounded-xl border border-blue-100">
                      {result.projectDetails.methodology}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Beklenen Somut Çıktılar & Katma Değer</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {result.projectDetails.expectedOutputs}
                    </p>
                  </div>

                  {result.projectDetails.workPackages && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">İş Paketleri ve Zaman Planı</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {result.projectDetails.workPackages.map((wp: any, i: number) => (
                          <div key={i} className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-semibold text-xs text-slate-800">{wp.name}</span>
                              <span className="text-[11px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-medium">{wp.duration}</span>
                            </div>
                            <p className="text-xs text-slate-600">{wp.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Uniqueness & Plagiarism Check */}
              {activeTab === "uniqueness" && result.uniquenessAnalysis && (
                <div className="p-5 sm:p-6 space-y-6">
                  {/* Score Card */}
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Özgünlük Seviyesi</span>
                      <h3 className="text-2xl font-black text-emerald-900 mt-0.5">
                        %{result.uniquenessAnalysis.originalityScore} - {result.uniquenessAnalysis.status}
                      </h3>
                      <p className="text-xs text-emerald-700 mt-1">
                        Mevcut patent ve TÜBİTAK/TEKNOFEST arşiv taraması tamamlandı.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                      %{result.uniquenessAnalysis.originalityScore}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Mevcut Çalışmalar ve Benzer Projeler Analizi</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                      {result.uniquenessAnalysis.similarProjectsReview}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Projeyi Emsallerinden Ayıran 3-4 Kritik Nokta</h4>
                    <div className="space-y-2">
                      {result.uniquenessAnalysis.differentiators?.map((diff: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-sm text-slate-800 font-medium">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{diff}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Patent & İntihal Riski Değerlendirmesi</h4>
                    <p className="text-xs text-slate-600 bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{result.uniquenessAnalysis.patentAndAcademicRisk}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 3: Idea Enhancement */}
              {activeTab === "enhancement" && result.ideaEnhancement && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Projeyi Bir Üst Seviyeye Taşıyacak İnovasyon Önerileri
                    </h4>
                    <div className="space-y-2.5">
                      {result.ideaEnhancement.innovationTips?.map((tip: string, idx: number) => (
                        <div key={idx} className="p-3.5 bg-amber-50/60 border border-amber-200 rounded-xl text-sm text-slate-800">
                          <span className="font-bold text-amber-900 mr-2">Öneri {idx + 1}:</span>
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-blue-600" />
                      Önerilen Modern Teknoloji & Donanım Yığını
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.ideaEnhancement.technologyStackSuggestions?.map((tech: string, idx: number) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-lg text-xs font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-purple-600" />
                      Disiplinlerarası Entegrasyon Fikirleri
                    </h4>
                    <ul className="space-y-1.5">
                      {result.ideaEnhancement.interdisciplinaryLinks?.map((link: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 bg-purple-50/40 p-2.5 rounded-lg border border-purple-100">
                          <Lightbulb className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                          <span>{link}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 4: Referee Evaluation */}
              {activeTab === "referee" && result.refereeEvaluation && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="bg-gradient-to-r from-indigo-900 to-blue-900 text-white rounded-2xl p-5 flex items-center justify-between shadow-md">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Jüri Baş Değerlendirmesi</span>
                      <h3 className="text-2xl font-extrabold mt-1">
                        Toplam Puan: {result.refereeEvaluation.totalScore} / 100
                      </h3>
                      <p className="text-xs text-indigo-200 mt-0.5">
                        Nihai Karar: <span className="font-bold text-white bg-indigo-700/80 px-2 py-0.5 rounded-md ml-1">{result.refereeEvaluation.finalVerdict}</span>
                      </p>
                    </div>
                    <Award className="w-12 h-12 text-amber-400 shrink-0" />
                  </div>

                  {/* Rubric Breakdown */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Resmi Jüri Değerlendirme Kriterleri</h4>
                    <div className="space-y-3">
                      {result.refereeEvaluation.rubrics?.map((rub: any, idx: number) => (
                        <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-800">{rub.criterion}</span>
                            <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md">
                              {rub.score} / {rub.maxScore} Puan
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">{rub.feedback}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200">
                      <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Jürinin Beğendiği Güçlü Yönler
                      </h5>
                      <ul className="text-xs text-slate-700 space-y-1.5">
                        {result.refereeEvaluation.strengths?.map((str: string, i: number) => (
                          <li key={i}>• {str}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
                      <h5 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                        Geliştirilmesi Gereken Noktalar
                      </h5>
                      <ul className="text-xs text-slate-700 space-y-1.5">
                        {result.refereeEvaluation.weaknessesAndRecommendations?.map((rec: string, i: number) => (
                          <li key={i}>• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
