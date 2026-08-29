import React, { useState } from "react";
import { HelpCircle, CheckCircle2, AlertTriangle, Sparkles, FileText, Camera, Upload, BookOpen, Layers, CheckSquare, Loader2, ArrowRight } from "lucide-react";

export const QuestionSolverExamView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<"single_question" | "bulk_exam">("single_question");

  // Tab 9: Single Question Solver State
  const [questionText, setQuestionText] = useState("");
  const [questionSubject, setQuestionSubject] = useState("Matematik");
  const [solving, setSolving] = useState(false);
  const [solutionResult, setSolutionResult] = useState<any | null>(null);

  // Tab 10: Bulk Exam Grading State
  const [examTitle, setExamTitle] = useState("8. Sınıf Fen Bilimleri 1. Dönem 2. Yazılı Sınavı");
  const [rubricText, setRubricText] = useState(
    "Soru 1 (25 Puan): DNA ve Genetik Kod yapısını açıklayınız.\nSoru 2 (25 Puan): Mitoz ve Mayoz arasındaki 3 temel farkı yazınız.\nSoru 3 (25 Puan): Basınç formülü ve günlük hayattan 2 örnek veriniz.\nSoru 4 (25 Puan): Periyodik tablodaki metal ve ametal özellikleri."
  );
  const [papersText, setPapersText] = useState(
    `[Öğrenci 1 - Ahmet Yılmaz]:
S1: DNA çift zincirli sarmal yapıdır, nükleotitlerden oluşur (Adenin, Timin, Guanin, Sitozin).
S2: Mitozda 2 hücre oluşur kromozom sayısı değişmez, mayozda 4 hücre oluşur parça değişimi olur.
S3: Katı basıncı P=F/S'dir. Bıçakların bilenmesi, kar ayakkabıları.
S4: Metaller ısıyı iyi iletir, ametaller kırılgandır.

[Öğrenci 2 - Elif Demir]:
S1: DNA hücrenin yönetici molekülüdür.
S2: Mitoz vücut hücrelerinde, mayoz üreme ana hücrelerinde görülür.
S3: Basınç kuvvet/yüzey alanıdır.
S4: Metaller parlaktır ama ametalleri tam hatırlayamadım.`
  );
  const [grading, setGrading] = useState(false);
  const [bulkGradingResult, setBulkGradingResult] = useState<any | null>(null);

  const handleSolveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;

    setSolving(true);
    setSolutionResult(null);

    try {
      const response = await fetch("/api/gemini/solve-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionText,
          subject: questionSubject,
          gradeLevel: "8. Sınıf"
        }),
      });

      if (!response.ok) throw new Error("Soru çözülemedi.");
      const data = await response.json();
      setSolutionResult(data);
    } catch (err: any) {
      alert(err.message || "Hata oluştu.");
    } finally {
      setSolving(false);
    }
  };

  const handleGradeBulkExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!papersText.trim() || !rubricText.trim()) return;

    setGrading(true);
    setBulkGradingResult(null);

    try {
      const response = await fetch("/api/gemini/grade-exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examTitle,
          answerKeyOrRubric: rubricText,
          studentPapersText: papersText
        }),
      });

      if (!response.ok) throw new Error("Toplu sınav kağıtları okunamadı.");
      const data = await response.json();
      setBulkGradingResult(data);
    } catch (err: any) {
      alert(err.message || "Hata oluştu.");
    } finally {
      setGrading(false);
    }
  };

  const fillSampleQuestion = () => {
    setQuestionSubject("Matematik");
    setQuestionText("Bir kenar uzunluğu (2x + 3) cm olan bir karenin alanını veren cebirsel ifade nedir? Ayrıca x = 4 için karenin alanı kaç cm² olur?");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-900 via-purple-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            SORU ÇÖZÜMÜ & TOPLU SINAV KAĞIDI OKUYUCU
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Adım Adım Soru Çözümü ve Yapay Zeka Toplu Sınav Okuma
          </h1>
          <p className="text-violet-200 text-xs sm:text-sm mt-1">
            Öğrenci sorularını adım adım çözerek pedagojik konu özeti ve benzer alıştırma soruları çıkarın; sınıfın tüm sınav kağıtlarını tek tıkla okutup eksik konu analizlerini görün.
          </p>
        </div>
      </div>

      {/* 2 Tabs */}
      <div className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs">
        <button
          onClick={() => setActiveSubTab("single_question")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeSubTab === "single_question"
              ? "bg-violet-700 text-white shadow-sm"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          9. Soru Çözümü & Konu Özeti Çıkarıcı
        </button>

        <button
          onClick={() => setActiveSubTab("bulk_exam")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeSubTab === "bulk_exam"
              ? "bg-indigo-700 text-white shadow-sm"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          10. Toplu Sınav Kağıdı Okuma & Eksik Konu Tespiti
        </button>
      </div>

      {/* Tab 9: Soru Çözümü */}
      {activeSubTab === "single_question" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-violet-600" /> Soru Metni Girişi
              </h3>
              <button
                onClick={fillSampleQuestion}
                className="text-xs text-violet-600 hover:text-violet-700 font-medium bg-violet-50 px-2 py-0.5 rounded-md"
              >
                Örnek Soru
              </button>
            </div>

            <form onSubmit={handleSolveQuestion} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Ders</label>
                <select
                  value={questionSubject}
                  onChange={(e) => setQuestionSubject(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                >
                  <option value="Matematik">Matematik</option>
                  <option value="Fen Bilimleri">Fen Bilimleri</option>
                  <option value="Türkçe">Türkçe</option>
                  <option value="Sosyal Bilgiler / İnkılap Tarihi">Sosyal Bilgiler / İnkılap Tarihi</option>
                  <option value="İngilizce">İngilizce</option>
                  <option value="Fizik / Kimya / Biyoloji">Fizik / Kimya / Biyoloji</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Çözülmesini İstediğiniz Soru *
                </label>
                <textarea
                  rows={5}
                  required
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Sorunun tamamını buraya yazın veya yapıştırın..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:bg-white focus:outline-violet-600"
                />
              </div>

              <button
                type="submit"
                disabled={solving}
                className="w-full bg-violet-700 hover:bg-violet-800 text-white font-semibold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-xs"
              >
                {solving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Adım Adım Çözülüyor & Özetleniyor...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Soruyu Çöz ve Konuyu Özetle
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Solution Box */}
          <div className="lg:col-span-7">
            {solutionResult ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full">
                    {solutionResult.relatedTopic}
                  </span>
                  <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-lg">
                    Doğru Cevap: {solutionResult.finalAnswer}
                  </span>
                </div>

                {/* Step by Step Solution */}
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                    Adım Adım Pedagojik Çözüm
                  </h4>
                  <div className="space-y-2">
                    {solutionResult.stepByStepSolution?.map((step: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                        <span className="w-5 h-5 rounded-full bg-violet-700 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Topic Summary (Requirement 9: "konuyu özetlesin") */}
                <div className="bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-200 rounded-xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-violet-900 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-violet-700" />
                    Bu Soruyla İlgili Bilmen Gereken Konu Özeti
                  </h4>
                  <p className="text-xs text-violet-950 leading-relaxed whitespace-pre-line">
                    {solutionResult.topicSummary}
                  </p>
                </div>

                {/* Similar Practice Question */}
                {solutionResult.similarPracticeQuestion && (
                  <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
                    <span className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                      🎯 Kendini Dene: Benzer Alıştırma Sorusu
                    </span>
                    <p className="text-xs text-slate-800 font-medium">{solutionResult.similarPracticeQuestion.question}</p>
                    <details className="text-xs text-slate-600 cursor-pointer pt-1">
                      <summary className="font-semibold text-amber-800">İpucu ve Cevabı Göster</summary>
                      <p className="mt-1 p-2 bg-white rounded-md border border-amber-100 text-amber-950">
                        {solutionResult.similarPracticeQuestion.answer}
                      </p>
                    </details>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                Sol taraftan bir soru girerek çözümü ve konu özetini görüntüleyin.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 10: Toplu Sınav Kağıdı Okuma */}
      {activeSubTab === "bulk_exam" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
                <FileText className="w-4 h-4 text-indigo-600" /> Toplu Sınav Okuma Verileri
              </h3>

              <form onSubmit={handleGradeBulkExam} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Sınav Adı</label>
                  <input
                    type="text"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Cevap Anahtarı & Soru Puan Dağılımı *
                  </label>
                  <textarea
                    rows={4}
                    value={rubricText}
                    onChange={(e) => setRubricText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Öğrenci Cevap Kağıtları Metni (Toplu) *
                  </label>
                  <textarea
                    rows={6}
                    value={papersText}
                    onChange={(e) => setPapersText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={grading}
                  className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 text-xs"
                >
                  {grading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Tüm Kağıtlar Okunuyor & Analiz Ediliyor...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Toplu Kağıtları Oku ve Eksik Konuları Tespit Et
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Exam Grading Dashboard */}
            <div className="lg:col-span-7">
              {bulkGradingResult ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
                  {/* Summary Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-indigo-900 to-purple-900 text-white p-4 rounded-2xl">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-indigo-300 font-bold">Toplu Sınav Değerlendirmesi</span>
                      <h4 className="font-bold text-base mt-0.5">{bulkGradingResult.examSummary?.title}</h4>
                      <p className="text-xs text-indigo-200">Okunan Kağıt: {bulkGradingResult.studentResults?.length} Öğrenci</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-indigo-300 block">Sınıf Ortalaması</span>
                      <span className="text-2xl font-black text-amber-300">{bulkGradingResult.examSummary?.classAverageScore}</span>
                    </div>
                  </div>

                  {/* Class-wide Missing Topics (Requirement 10: "eksik konuları söylesin") */}
                  <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
                    <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      Sınıf Genelinde En Çok Hata Yapılan / Eksik Kalan Konular
                    </h5>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {bulkGradingResult.examSummary?.commonMissingTopics?.map((topic: string, idx: number) => (
                        <span key={idx} className="bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-lg text-xs font-semibold">
                          ⚠️ {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Individual Student Scores */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Öğrenci Puanları ve Bireysel Eksikler
                    </h5>

                    <div className="space-y-3">
                      {bulkGradingResult.studentResults?.map((res: any, idx: number) => (
                        <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-sm text-slate-900">{res.studentName}</span>
                            <span className="font-black text-sm bg-indigo-100 text-indigo-900 px-3 py-0.5 rounded-md">
                              {res.score} / 100
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="font-bold text-emerald-800 block mb-0.5">Güçlü Olduğu Konular:</span>
                              <span className="text-slate-700">{res.strongTopics?.join(", ") || "-"}</span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="font-bold text-rose-800 block mb-0.5">Eksik Kalan / Tekrar Gereken:</span>
                              <span className="text-slate-700">{res.missingTopics?.join(", ") || "-"}</span>
                            </div>
                          </div>

                          <p className="text-xs text-slate-600 italic bg-white p-2 rounded-lg border border-slate-100">
                            Öğretmen Notu: "{res.briefFeedback}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                  Sol taraftan sınav ve kağıt metinlerini girip toplu değerlendirmeyi başlatın.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
