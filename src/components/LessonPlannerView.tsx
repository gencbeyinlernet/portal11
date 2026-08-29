import React, { useState } from "react";
import { BookOpen, Gamepad2, Sparkles, FileText, CheckCircle2, Loader2, Download, Printer, Upload, CheckSquare, Layers } from "lucide-react";

export const LessonPlannerView: React.FC = () => {
  const [gradeLevel, setGradeLevel] = useState("7");
  const [subject, setSubject] = useState("Fen Bilimleri");
  const [topic, setTopic] = useState("");
  const [includeWorksheet, setIncludeWorksheet] = useState(true);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"plan" | "activities" | "games" | "worksheet">("plan");

  const subjects = [
    "Fen Bilimleri",
    "Matematik",
    "Türkçe",
    "Sosyal Bilgiler",
    "İngilizce",
    "Bilişim Teknolojileri ve Yazılım",
    "Din Kültürü ve Ahlak Bilgisi"
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setAdditionalNotes((prev) => prev ? `${prev}\n\n[Yüklenen Dosya İçeriği - ${file.name}]:\n${text}` : `[Yüklenen Dosya İçeriği - ${file.name}]:\n${text}`);
      };
      reader.readAsText(file);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic && !additionalNotes) {
      alert("Lütfen ders konusunu yazınız veya konu dosyası yükleyiniz.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/gemini/lesson-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gradeLevel,
          subject,
          topic,
          includeWorksheet,
          additionalNotes
        }),
      });

      if (!response.ok) {
        throw new Error("Ders planı oluşturulurken hata meydana geldi.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      alert(err.message || "Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const fillSampleTopic = (sampleTopic: string, sampleSub: string, sampleGrade: string) => {
    setGradeLevel(sampleGrade);
    setSubject(sampleSub);
    setTopic(sampleTopic);
    setAdditionalNotes("Öğrenciler için günlük hayatla ilişkili, laboratuvar veya sınıfta kolayca uygulanabilir materyaller seçilsin.");
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-pink-700 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            5, 6, 7, 8. SINIF PEDAGOJİK DERS ASİSTANI
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Etkileşimli Aktiviteler, Eğitsel Oyunlar, 5E Ders Planı ve Çalışma Kağıdı
          </h1>
          <p className="text-purple-100 text-sm sm:text-base mt-2">
            MEB müfredatına tam uyumlu kazanım odaklı 5E ders planı, sınıf içi heyecan verici istasyon ve grup oyunları ile yazdırılabilir çalışma kağıtları üretin.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-600" /> Planlama Kriterleri
            </h2>
            <span className="text-xs text-slate-500 font-medium">MEB Maarif Modeli</span>
          </div>

          {/* Quick Presets */}
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              Hızlı Örnek Konular
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => fillSampleTopic("Hücre ve Organellerin Görevleri", "Fen Bilimleri", "7")}
                className="text-xs bg-purple-50 text-purple-700 hover:bg-purple-100 px-2.5 py-1 rounded-lg font-medium"
              >
                7. Sınıf Fen: Hücre
              </button>
              <button
                type="button"
                onClick={() => fillSampleTopic("EBOB-EKOK ve Yeni Nesil Problemler", "Matematik", "8")}
                className="text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-2.5 py-1 rounded-lg font-medium"
              >
                8. Sınıf Mat: EBOB-EKOK
              </button>
              <button
                type="button"
                onClick={() => fillSampleTopic("İklim ve Yaşam / Türkiye Haritası", "Sosyal Bilgiler", "6")}
                className="text-xs bg-pink-50 text-pink-700 hover:bg-pink-100 px-2.5 py-1 rounded-lg font-medium"
              >
                6. Sınıf Sosyal: İklim
              </button>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                  Sınıf Düzeyi
                </label>
                <select
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:bg-white focus:outline-purple-600 font-semibold"
                >
                  <option value="5">5. Sınıf</option>
                  <option value="6">6. Sınıf</option>
                  <option value="7">7. Sınıf</option>
                  <option value="8">8. Sınıf (LGS)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                  Ders
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:bg-white focus:outline-purple-600 font-semibold"
                >
                  {subjects.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Ders Konusu & Alt Kazanım *
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Örn: Güneş Sistemi ve Gezegenlerin Özellikleri"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-purple-600"
                required
              />
            </div>

            {/* File Upload / Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Konu Dosyası / Metin Yükle (İsteğe Bağlı)
              </label>
              <div className="relative border-2 border-dashed border-slate-200 rounded-xl p-3 text-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <input
                  type="file"
                  accept=".txt,.doc,.docx,.pdf,.json"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
                <div className="flex items-center justify-center gap-2 text-xs text-slate-600">
                  <Upload className="w-4 h-4 text-purple-600" />
                  <span>{fileName ? `Yüklendi: ${fileName}` : "Dosya seçin veya sürükleyin (TXT, PDF, Word)"}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Öğretmen Özel Notları / İstekleri
              </label>
              <textarea
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                rows={2}
                placeholder="Örn: Görsel materyal ağırlıklı olsun, 4 kişilik grup oyunları içersin..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:bg-white focus:outline-purple-600"
              />
            </div>

            <div className="flex items-center gap-2 bg-purple-50/70 p-3 rounded-xl border border-purple-100">
              <input
                type="checkbox"
                id="worksheetToggle"
                checked={includeWorksheet}
                onChange={(e) => setIncludeWorksheet(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded-md cursor-pointer"
              />
              <label htmlFor="worksheetToggle" className="text-xs font-medium text-purple-900 cursor-pointer">
                Yazdırılabilir Öğrenci Çalışma Kağıdı & Cevap Anahtarı da Üretilsin
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Pedagojik Plan ve Oyunlar Oluşturuluyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Ders Planı, Oyunlar ve Çalışma Kağıdını Üret
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Dashboard */}
        <div className="lg:col-span-7 space-y-4">
          {!result && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-600 mx-auto flex items-center justify-center">
                <BookOpen className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Dersinizi Zenginleştirin</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Konunuzu girerek 5E modeline uygun adım adım ders akışı, sınıf içi eğitsel oyunlar ve öğrencilerin severek çözeceği çalışma kağıtları elde edin.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-600 space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <Loader2 className="w-16 h-16 text-purple-600 animate-spin" />
                <Gamepad2 className="w-6 h-6 text-pink-500 absolute inset-0 m-auto" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Eğitsel İçerikler ve Oyunlar Üretiliyor...</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                5E adımları yapılandırılıyor, kazanım odaklı eğitsel oyun ve çalışma kağıtları derleniyor.
              </p>
            </div>
          )}

          {result && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
              <div className="flex border-b border-slate-100 bg-slate-50/70 p-1.5 gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("plan")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "plan"
                      ? "bg-white text-purple-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  1. 5E Ders Planı & Kazanımlar
                </button>

                <button
                  onClick={() => setActiveTab("activities")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "activities"
                      ? "bg-white text-indigo-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  2. Etkileşimli Aktiviteler
                </button>

                <button
                  onClick={() => setActiveTab("games")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "games"
                      ? "bg-white text-pink-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  3. Sınıf İçi Eğitsel Oyunlar
                </button>

                {result.worksheet && (
                  <button
                    onClick={() => setActiveTab("worksheet")}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                      activeTab === "worksheet"
                        ? "bg-white text-emerald-700 shadow-xs border border-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    4. Çalışma Kağıdı & Cevaplar
                  </button>
                )}
              </div>

              {/* Tab 1: 5E Plan */}
              {activeTab === "plan" && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="border-b border-slate-100 pb-4 flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                        {result.lessonHeader?.grade} • {subject}
                      </span>
                      <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                        {result.lessonHeader?.title || topic}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Süre: {result.lessonHeader?.duration}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Hedeflenen MEB Kazanımları</h4>
                    <ul className="space-y-1.5">
                      {result.lessonHeader?.learningOutcomes?.map((out: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-800 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 5E Steps */}
                  {result.lessonPlan5E && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">5E Modeli Ders Aşamaları</h4>
                      
                      <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50">
                        <span className="font-bold text-xs text-amber-900 uppercase">1. Giriş (Engage)</span>
                        <p className="text-xs text-slate-700 mt-1">{result.lessonPlan5E.giris_Engage}</p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/50">
                        <span className="font-bold text-xs text-blue-900 uppercase">2. Keşfetme (Explore)</span>
                        <p className="text-xs text-slate-700 mt-1">{result.lessonPlan5E.kesfetme_Explore}</p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-purple-200 bg-purple-50/50">
                        <span className="font-bold text-xs text-purple-900 uppercase">3. Açıklama (Explain)</span>
                        <p className="text-xs text-slate-700 mt-1">{result.lessonPlan5E.aciklama_Explain}</p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
                        <span className="font-bold text-xs text-emerald-900 uppercase">4. Derinleştirme (Elaborate)</span>
                        <p className="text-xs text-slate-700 mt-1">{result.lessonPlan5E.derinlestirme_Elaborate}</p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50">
                        <span className="font-bold text-xs text-rose-900 uppercase">5. Değerlendirme (Evaluate)</span>
                        <p className="text-xs text-slate-700 mt-1">{result.lessonPlan5E.degerlendirme_Evaluate}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Interactive Activities */}
              {activeTab === "activities" && (
                <div className="p-5 sm:p-6 space-y-4">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sınıf İçi Etkileşimli Aktiviteler</h4>
                  <div className="space-y-4">
                    {result.interactiveActivities?.map((act: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                        <div className="flex justify-between items-center">
                          <h5 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs">
                              {idx + 1}
                            </span>
                            {act.name}
                          </h5>
                          <span className="text-xs bg-purple-100 text-purple-800 font-semibold px-2 py-0.5 rounded-md">
                            {act.duration} • {act.type}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-normal bg-white p-3 rounded-lg border border-slate-200">
                          {act.stepByStepGuide}
                        </p>
                        <p className="text-xs text-purple-700 font-medium">
                          🎯 Hedeflenen Çıktı: {act.expectedStudentOutcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Games */}
              {activeTab === "games" && (
                <div className="p-5 sm:p-6 space-y-4">
                  <h4 className="text-xs font-bold text-pink-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Gamepad2 className="w-4 h-4 text-pink-600" />
                    Eğlenceli Sınıf İçi Bilgi & Beceri Oyunları
                  </h4>
                  <div className="space-y-4">
                    {result.classroomGames?.map((game: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl border border-pink-200 bg-pink-50/40 space-y-3">
                        <div className="flex justify-between items-center">
                          <h5 className="font-bold text-sm text-pink-950">{game.gameName}</h5>
                          <span className="text-xs bg-pink-100 text-pink-800 font-semibold px-2.5 py-0.5 rounded-full">
                            Eğitsel Oyun
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-700">Oyun Kuralları:</span>
                          <p className="text-xs text-slate-700 mt-0.5">{game.gameRules}</p>
                        </div>
                        {game.gameQuestionsOrCards && (
                          <div className="bg-white p-3 rounded-lg border border-pink-100">
                            <span className="text-xs font-bold text-pink-800">Örnek Soru & İpucu Kartları:</span>
                            <ul className="text-xs text-slate-700 mt-1 space-y-1">
                              {game.gameQuestionsOrCards.map((q: string, i: number) => (
                                <li key={i}>• {q}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {game.rewardIdea && (
                          <p className="text-xs text-emerald-700 font-semibold">
                            🏆 Ödül / Rozet Fikri: {game.rewardIdea}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Printable Worksheet */}
              {activeTab === "worksheet" && result.worksheet && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{result.worksheet.title}</h4>
                      <p className="text-xs text-slate-500">{result.worksheet.instructions}</p>
                    </div>
                    <button
                      onClick={() => window.print()}
                      className="flex items-center gap-1.5 text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Yazdır / PDF Kaydet
                    </button>
                  </div>

                  <div className="space-y-4">
                    {result.worksheet.sections?.map((sec: any, idx: number) => (
                      <div key={idx} className="border border-slate-200 rounded-xl p-4 bg-white">
                        <h5 className="font-bold text-xs text-purple-900 uppercase tracking-wider mb-2">
                          {sec.sectionTitle}
                        </h5>
                        <ul className="space-y-2">
                          {sec.questions?.map((q: string, qIdx: number) => (
                            <li key={qIdx} className="text-xs text-slate-800 flex items-start gap-2">
                              <span className="font-bold text-slate-400">{qIdx + 1}.</span>
                              <span className="leading-relaxed">{q}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {result.worksheet.answerKey && (
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                      <h5 className="font-bold text-xs text-emerald-900 uppercase tracking-wider mb-1">
                        Öğretmen İçin Cevap Anahtarı
                      </h5>
                      <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                        {result.worksheet.answerKey}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
