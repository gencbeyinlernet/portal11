import React, { useState } from "react";
import { Award, CheckCircle2, AlertTriangle, Sparkles, BookOpen, Clock, HelpCircle, Check, X, RotateCcw, Loader2, ArrowRight } from "lucide-react";

export const WeeklyExamDiagnosticsView: React.FC = () => {
  const [gradeLevel, setGradeLevel] = useState("8. Sınıf");
  const [subject, setSubject] = useState("LGS Genel Deneme (Matematik, Fen, Türkçe)");
  const [topicsCovered, setTopicsCovered] = useState("Üslü-Köklü İfadeler, DNA ve Genetik Kod, Paragrafta Anlam");
  const [questionCount, setQuestionCount] = useState(5);

  const [generating, setGenerating] = useState(false);
  const [examData, setExamData] = useState<any | null>(null);

  // Student active taking test state
  const [studentAnswers, setStudentAnswers] = useState<{ [key: number]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [analyzingResult, setAnalyzingResult] = useState(false);
  const [diagnosticReport, setDiagnosticReport] = useState<any | null>(null);

  const handleGenerateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setExamData(null);
    setStudentAnswers({});
    setIsSubmitted(false);
    setDiagnosticReport(null);

    try {
      const response = await fetch("/api/gemini/generate-weekly-exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gradeLevel,
          subject,
          topicsCovered,
          questionCount
        }),
      });

      if (!response.ok) throw new Error("Deneme sınavı oluşturulamadı.");
      const data = await response.json();
      setExamData(data);
    } catch (err: any) {
      alert(err.message || "Hata oluştu.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectAnswer = (qIndex: number, optionKey: string) => {
    if (isSubmitted) return;
    setStudentAnswers((prev) => ({
      ...prev,
      [qIndex]: optionKey
    }));
  };

  const handleSubmitExam = async () => {
    if (!examData || !examData.questions) return;

    if (Object.keys(studentAnswers).length < examData.questions.length) {
      if (!confirm("Tüm soruları işaretlemediniz. Yine de sınavı bitirmek istiyor musunuz?")) {
        return;
      }
    }

    setIsSubmitted(true);
    setAnalyzingResult(true);

    try {
      const studentResultPayload = examData.questions.map((q: any, idx: number) => ({
        questionId: q.id || idx + 1,
        questionTopic: q.topic,
        studentAnswer: studentAnswers[idx] || "Boş",
        correctAnswer: q.correctOption,
        isCorrect: studentAnswers[idx] === q.correctOption
      }));

      const response = await fetch("/api/gemini/diagnose-exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examTitle: examData.examTitle,
          studentResults: studentResultPayload
        }),
      });

      if (response.ok) {
        const report = await response.json();
        setDiagnosticReport(report);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingResult(false);
    }
  };

  const calculateScore = () => {
    if (!examData?.questions) return { correct: 0, wrong: 0, empty: 0, score: 0 };
    let correct = 0;
    let wrong = 0;
    let empty = 0;

    examData.questions.forEach((q: any, idx: number) => {
      const ans = studentAnswers[idx];
      if (!ans) {
        empty++;
      } else if (ans === q.correctOption) {
        correct++;
      } else {
        wrong++;
      }
    });

    const score = Math.round((correct / examData.questions.length) * 100);
    return { correct, wrong, empty, score };
  };

  const stats = calculateScore();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5" />
            HAFTALIK DENEME SINAVI & DÖNÜT MERKEZİ
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Yapay Zeka ile Haftalık Deneme Sınavı ve Akıllı Hata Analiz Dönütü
          </h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1">
            Öğrencinin seviyesine özel yeni nesil deneme sınavı üretin, ekranda anında çözün ve yapılan yanlışlara göre kişiselleştirilmiş eksik konu telafi planı alın.
          </p>
        </div>
      </div>

      {/* Generator Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <form onSubmit={handleGenerateExam} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Sınıf</label>
            <select
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <option value="5. Sınıf">5. Sınıf</option>
              <option value="6. Sınıf">6. Sınıf</option>
              <option value="7. Sınıf">7. Sınıf</option>
              <option value="8. Sınıf">8. Sınıf (LGS)</option>
              <option value="Lise (YKS/TYT)">Lise (YKS/TYT)</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Ders / Alan</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Kapsanan Konular</label>
            <input
              type="text"
              value={topicsCovered}
              onChange={(e) => setTopicsCovered(e.target.value)}
              placeholder="Örn: EBOB-EKOK, Hücre Bölünmeleri"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={generating}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 text-xs"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Sınavı Oluştur
            </button>
          </div>
        </form>
      </div>

      {/* Exam Interactive Screen */}
      {examData && examData.questions && (
        <div className="space-y-6">
          {/* Top Bar Score & Action */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{examData.targetGrade}</span>
              <h3 className="font-bold text-base text-slate-900">{examData.examTitle}</h3>
              <p className="text-xs text-slate-500">Süre: {examData.estimatedTimeMinutes || 20} Dakika • Toplam: {examData.questions.length} Soru</p>
            </div>

            {isSubmitted ? (
              <div className="flex items-center gap-3">
                <div className="flex gap-2 text-xs font-bold">
                  <span className="bg-emerald-100 text-emerald-900 px-3 py-1.5 rounded-lg flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-700" /> {stats.correct} Doğru
                  </span>
                  <span className="bg-rose-100 text-rose-900 px-3 py-1.5 rounded-lg flex items-center gap-1">
                    <X className="w-3.5 h-3.5 text-rose-700" /> {stats.wrong} Yanlış
                  </span>
                  <span className="bg-slate-100 text-slate-900 px-3 py-1.5 rounded-lg">
                    {stats.empty} Boş
                  </span>
                  <span className="bg-teal-700 text-white px-3.5 py-1.5 rounded-lg font-black text-sm">
                    {stats.score} Puan
                  </span>
                </div>
              </div>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Sınavı Bitir & Sonucumu Gör
              </button>
            )}
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {examData.questions.map((q: any, idx: number) => {
              const selected = studentAnswers[idx];
              const isCorrect = selected === q.correctOption;

              return (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                      Soru {idx + 1} • {q.topic}
                    </span>

                    {isSubmitted && (
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        isCorrect ? "bg-emerald-100 text-emerald-800" : selected ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-700"
                      }`}>
                        {isCorrect ? "✓ Doğru" : selected ? `✗ Yanlış (Doğru: ${q.correctOption})` : `Boş (Doğru: ${q.correctOption})`}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-900 font-medium leading-relaxed">{q.questionText}</p>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {Object.entries(q.options || {}).map(([key, val]) => {
                      const isOptionSelected = selected === key;
                      const isThisCorrect = q.correctOption === key;

                      let btnStyle = "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800";
                      if (!isSubmitted) {
                        if (isOptionSelected) btnStyle = "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-2 ring-emerald-400";
                      } else {
                        if (isThisCorrect) {
                          btnStyle = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                        } else if (isOptionSelected && !isThisCorrect) {
                          btnStyle = "bg-rose-100 border-rose-400 text-rose-950 line-through font-medium";
                        }
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSelectAnswer(idx, key)}
                          disabled={isSubmitted}
                          className={`p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 ${btnStyle}`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white border border-slate-300 text-slate-700 flex items-center justify-center font-bold text-[11px] shrink-0">
                            {key}
                          </span>
                          <span className="leading-relaxed">{String(val)}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Solution Explanation if Submitted */}
                  {isSubmitted && q.explanation && (
                    <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs text-blue-950 leading-relaxed">
                      <span className="font-bold text-blue-900 block mb-0.5">Çözüm Açıklaması:</span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Diagnostic Report (Requirement 12: "eksiklikleri tespit ederek dönüt verecek") */}
          {diagnosticReport && (
            <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 shadow-lg space-y-5">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Yapay Zeka Bireysel Tanı ve Telafi Raporu
              </div>

              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                <h4 className="font-bold text-sm text-emerald-950">Genel Performans Değerlendirmesi</h4>
                <p className="text-xs text-emerald-900 mt-1 leading-relaxed">{diagnosticReport.overallDiagnosis}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-2">
                  <h5 className="font-bold text-xs text-rose-900 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Tespit Edilen Eksik / Yanlış Konular
                  </h5>
                  <ul className="text-xs text-slate-800 space-y-1">
                    {diagnosticReport.weakTopics?.map((t: string, i: number) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
                  <h5 className="font-bold text-xs text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    Önerilen Telafi ve Çalışma Stratejisi
                  </h5>
                  <ul className="text-xs text-slate-800 space-y-1">
                    {diagnosticReport.studyPlanRecommendations?.map((r: string, i: number) => (
                      <li key={i}>• {r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
