import React, { useState } from "react";
import { BookOpen, Gamepad2, Sparkles, HelpCircle, CheckCircle2, Clock, Volume2, Trophy, Loader2, ArrowRight } from "lucide-react";

export const ReadingExercisesView: React.FC = () => {
  const [readingLevel, setReadingLevel] = useState("6-8. Sınıf (Ortaokul)");
  const [theme, setTheme] = useState("Bilim, Uzay ve Geleceğin Teknolojileri");
  const [wordCount, setWordCount] = useState(250);

  const [generating, setGenerating] = useState(false);
  const [storyData, setStoryData] = useState<any | null>(null);

  const [activeTab, setActiveTab] = useState<"passage" | "questions" | "activities_games">("passage");
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  const [showAnswerResults, setShowAnswerResults] = useState(false);

  const handleGenerateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setStoryData(null);
    setUserAnswers({});
    setShowAnswerResults(false);

    try {
      const response = await fetch("/api/gemini/reading-exercise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          readingLevel,
          theme,
          wordCount
        }),
      });

      if (!response.ok) throw new Error("Okuma parçası oluşturulamadı.");
      const data = await response.json();
      setStoryData(data);
    } catch (err: any) {
      alert(err.message || "Hata oluştu.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectOption = (qIdx: number, opt: string) => {
    if (showAnswerResults) return;
    setUserAnswers((prev) => ({ ...prev, [qIdx]: opt }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-800 via-blue-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            OKUMA ANLAMA, ETKİNLİK & OYUN MERKEZİ
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Akıllı Okuma Parçası, Kavrama Soruları ve Eğitsel Oyunlar
          </h1>
          <p className="text-sky-100 text-xs sm:text-sm mt-1">
            Öğrenci düzeyine uygun sürükleyici metinler oluşturun; metinden türetilen çoktan seçmeli/açık uçlu sorular ve sınıf içi interaktif kelime oyunları oynayın.
          </p>
        </div>
      </div>

      {/* Generator Form */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <form onSubmit={handleGenerateStory} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Seviye</label>
            <select
              value={readingLevel}
              onChange={(e) => setReadingLevel(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <option value="5. Sınıf">5. Sınıf</option>
              <option value="6. Sınıf">6. Sınıf</option>
              <option value="7. Sınıf">7. Sınıf</option>
              <option value="8. Sınıf (LGS)">8. Sınıf (LGS)</option>
              <option value="Lise Seviyesi">Lise Seviyesi</option>
            </select>
          </div>

          <div className="sm:col-span-6">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Metin Teması / Konusu</label>
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              placeholder="Örn: Mars Kolonisi, Doğa Sevgisi, Yapay Zeka ve İnsanlık"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={generating}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 text-xs"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Metin ve Oyunları Üret
            </button>
          </div>
        </form>
      </div>

      {storyData && (
        <div className="space-y-4">
          {/* Sub Navigation */}
          <div className="flex gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto">
            <button
              onClick={() => setActiveTab("passage")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "passage" ? "bg-blue-600 text-white shadow-sm" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              15a. Okuma Parçası
            </button>

            <button
              onClick={() => setActiveTab("questions")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "questions" ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              15b. Anlama & Kavrama Soruları ({storyData.comprehensionQuestions?.length || 0})
            </button>

            <button
              onClick={() => setActiveTab("activities_games")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "activities_games" ? "bg-pink-600 text-white shadow-sm" : "bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              16. Parçadan Türetilen Oyunlar & Etkinlikler
            </button>
          </div>

          {/* Tab 1: Passage */}
          {activeTab === "passage" && storyData.readingPassage && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  {storyData.readingPassage.targetAudience}
                </span>
                <h3 className="text-2xl font-bold font-serif text-slate-900 mt-1">
                  {storyData.readingPassage.title}
                </h3>
              </div>

              <div className="prose max-w-none text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                {storyData.readingPassage.text}
              </div>

              {/* Vocabulary Keywords */}
              {storyData.readingPassage.vocabularyKeywords && (
                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                    🔑 Metinde Geçen Anahtar Kelimeler & Kavramlar:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {storyData.readingPassage.vocabularyKeywords.map((kw: string, i: number) => (
                      <span key={i} className="bg-sky-50 text-sky-800 border border-sky-200 px-3 py-1 rounded-lg text-xs font-medium">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Questions */}
          {activeTab === "questions" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h4 className="font-bold text-base text-slate-900">Metinle İlgili Soruları Cevaplayın</h4>
                <button
                  onClick={() => setShowAnswerResults(!showAnswerResults)}
                  className="text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  {showAnswerResults ? "Cevapları Gizle" : "Cevap Anahtarını Göster"}
                </button>
              </div>

              <div className="space-y-4">
                {storyData.comprehensionQuestions?.map((q: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                    <span className="text-xs font-bold bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md">
                      Soru {idx + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-900">{q.question}</p>

                    {q.options && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {Object.entries(q.options).map(([optKey, optVal]) => {
                          const isSelected = userAnswers[idx] === optKey;
                          const isCorrect = q.correctOption === optKey;

                          let style = "bg-white border-slate-200 text-slate-800";
                          if (isSelected) style = "bg-indigo-50 border-indigo-400 text-indigo-900 font-bold";
                          if (showAnswerResults) {
                            if (isCorrect) style = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold";
                          }

                          return (
                            <button
                              key={optKey}
                              type="button"
                              onClick={() => handleSelectOption(idx, optKey)}
                              className={`p-2.5 rounded-xl border text-xs text-left transition-all ${style}`}
                            >
                              <strong>{optKey})</strong> {String(optVal)}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {showAnswerResults && q.explanation && (
                      <p className="text-xs text-emerald-900 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                        💡 <strong>Çözüm:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Activities & Games (Requirement 16) */}
          {activeTab === "activities_games" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Derived Activities */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  Metinden Türetilen Sınıf İçi Etkinlikler
                </h4>
                <div className="space-y-3">
                  {storyData.derivedActivities?.map((act: any, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5 text-xs">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-slate-900">{act.activityName}</span>
                        <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md">{act.type}</span>
                      </div>
                      <p className="text-slate-600">{act.instruction}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Derived Educational Games */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <h4 className="font-bold text-sm text-pink-900 flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-pink-600" />
                  Metin Odaklı Eğitsel Oyunlar
                </h4>
                <div className="space-y-3">
                  {storyData.derivedGames?.map((game: any, idx: number) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-pink-200 bg-pink-50/50 space-y-1.5 text-xs">
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-pink-950">{game.gameTitle}</span>
                        <span className="bg-pink-100 text-pink-800 px-2 py-0.5 rounded-md">Oyun</span>
                      </div>
                      <p className="text-slate-700"><strong>Kurallar:</strong> {game.rules}</p>
                      {game.materials && <p className="text-slate-500"><strong>Materyaller:</strong> {game.materials}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
