import React, { useState } from "react";
import { Globe2, ShieldCheck, Award, Sparkles, CheckCircle2, FileText, Loader2, Lightbulb, Users2 } from "lucide-react";

export const ErasmusView: React.FC = () => {
  const [actionType, setActionType] = useState("KA210-SCH - Okul Eğitiminde Küçük Ölçekli Ortaklıklar");
  const [field, setField] = useState("Okul Eğitimi / Dijital ve Yeşil Dönüşüm");
  const [title, setTitle] = useState("");
  const [mainGoal, setMainGoal] = useState("");
  const [targetGroup, setTargetGroup] = useState("Öğretmenler, Ortaokul/Lise Öğrencileri ve Okul İdarecileri");
  const [partnerCountries, setPartnerCountries] = useState("Türkiye, İtalya, İspanya, Portekiz");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"proposal" | "uniqueness" | "enhancement" | "evaluator">("proposal");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !mainGoal) {
      alert("Lütfen Proje Başlığı ve Temel Amaç / İhtiyaç alanlarını doldurunuz.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/gemini/erasmus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          actionType,
          field,
          title,
          mainGoal,
          targetGroup,
          partnerCountries
        }),
      });

      if (!response.ok) {
        throw new Error("Erasmus projesi oluşturulurken bir hata oluştu.");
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
    setActionType("KA210-SCH - Okul Eğitiminde Küçük Ölçekli Ortaklıklar");
    setField("Dijitalleşme & STEM Eğitimi");
    setTitle("GreenTech & AI in Classrooms: Empowering Youth for Sustainable Future");
    setMainGoal("Ortaöğretim öğrencilerinin çevre koruma bilincini yapay zeka ve IoT sensörleri ile harmanlayarak sınır ötesi yeşil beceriler kazanmalarını sağlamak.");
    setPartnerCountries("Türkiye (Koordinatör), İtalya, Yunanistan, Litvanya");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-3">
            <Globe2 className="w-3.5 h-3.5" />
            AB ERASMUS+ PROJE MERKEZİ
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Erasmus+ Proje Yazma, Özgünlük ve Dış Değerlendirici Raporlama
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base mt-2">
            KA122, KA210 ve KA220 formatlarına tam uyumlu teklif metni üretir, AB öncelikleriyle uyumu ve özgünlüğü analiz eder, hibe alma şansını artıran hakem değerlendirmesi yapar.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs h-fit space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" /> Erasmus+ Başvuru Formu
            </h2>
            <button
              type="button"
              onClick={fillSample}
              className="text-xs text-emerald-700 hover:text-emerald-800 font-medium bg-emerald-50 px-2.5 py-1 rounded-md"
            >
              Örnek Erasmus Projesi
            </button>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Eylem Türü (Action Type)
              </label>
              <select
                value={actionType}
                onChange={(e) => setActionType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-emerald-600 font-medium"
              >
                <option value="KA210-SCH - Okul Eğitiminde Küçük Ölçekli Ortaklıklar">KA210-SCH - Küçük Ölçekli Ortaklıklar (30.000€ / 60.000€)</option>
                <option value="KA220-SCH - Okul Eğitiminde İşbirliği Ortaklıkları">KA220-SCH - İşbirliği Ortaklıkları</option>
                <option value="KA122-SCH - Okul Eğitimi Öğrenici ve Personel Hareketliliği">KA122-SCH - Kısa Dönemli Hareketlilik</option>
                <option value="KA122-VET - Mesleki Eğitim Öğrenici ve Personel Hareketliliği">KA122-VET - Mesleki Eğitim Hareketliliği</option>
                <option value="KA210-YOU - Gençlik Alanında Küçük Ölçekli Ortaklıklar">KA210-YOU - Gençlik Ortaklıkları</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Öncelikli Alan
              </label>
              <input
                type="text"
                value={field}
                onChange={(e) => setField(e.target.value)}
                placeholder="Örn: Dijital Dönüşüm, Yeşil Beceriler, Kapsayıcılık"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Proje Başlığı / Çalışma Adı *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn: Future Minds: AI in Special Education"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-emerald-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Temel Amaç ve İhtiyaç Analizi *
              </label>
              <textarea
                value={mainGoal}
                onChange={(e) => setMainGoal(e.target.value)}
                rows={4}
                placeholder="Okulun veya öğrencilerin çözmek istediği Avrupa boyutu olan ihtiyaç ve hedefler..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:bg-white focus:outline-emerald-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                Ortak Ülkeler & Konsorsiyum
              </label>
              <input
                type="text"
                value={partnerCountries}
                onChange={(e) => setPartnerCountries(e.target.value)}
                placeholder="Örn: Türkiye, İtalya, İspanya, Polonya"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-emerald-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  AB Kriterleri Taranıyor & Proje Yazılıyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Erasmus Projesini Üret ve Değerlendir
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Dashboard */}
        <div className="lg:col-span-7 space-y-4">
          {!result && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                <Globe2 className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Erasmus+ Başvurunuzu Hazırlayın</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Sol formdan hedeflerinizi belirtin; sistem AB standartlarında İngilizce/Türkçe teklif metnini, faaliyet planlarını ve bağımsız hakem puanlamasını oluştursun.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-600 space-y-4">
              <div className="relative w-16 h-16 mx-auto">
                <Loader2 className="w-16 h-16 text-emerald-600 animate-spin" />
                <Sparkles className="w-6 h-6 text-cyan-500 absolute inset-0 m-auto" />
              </div>
              <h3 className="font-semibold text-slate-800 text-lg">Erasmus+ Proje Taslağı Hazırlanıyor...</h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto">
                Avrupa Komisyonu hibe rehberi ve dış değerlendirici rubriğine göre puanlanıyor.
              </p>
            </div>
          )}

          {result && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
              <div className="flex border-b border-slate-100 bg-slate-50/70 p-1.5 gap-1.5 overflow-x-auto">
                <button
                  onClick={() => setActiveTab("proposal")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "proposal"
                      ? "bg-white text-emerald-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  1. Erasmus Teklif Metni & Faaliyetler
                </button>

                <button
                  onClick={() => setActiveTab("uniqueness")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "uniqueness"
                      ? "bg-white text-teal-700 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  2. AB Özgünlük & Öncelikler
                  <span className="ml-1 bg-teal-100 text-teal-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    %{result.uniquenessAnalysis?.originalityScore || 88}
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
                  3. Fikir Geliştirme & Kapsayıcılık
                </button>

                <button
                  onClick={() => setActiveTab("evaluator")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeTab === "evaluator"
                      ? "bg-white text-cyan-800 shadow-xs border border-slate-200"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  4. Dış Hakem / Değerlendirici Raporu
                  <span className="ml-1 bg-cyan-100 text-cyan-900 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {result.evaluatorReview?.overallScore || 92}/100
                  </span>
                </button>
              </div>

              {/* Tab 1 */}
              {activeTab === "proposal" && result.erasmusProposal && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div>
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">İngilizce Başlık ve Akronim</span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1">
                      {result.erasmusProposal.englishTitle}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Türkçe Proje Özeti</h4>
                      <p className="text-xs text-slate-700 leading-relaxed">{result.erasmusProposal.projectSummaryTr}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">English Project Summary</h4>
                      <p className="text-xs text-slate-700 leading-relaxed italic">{result.erasmusProposal.projectSummaryEn}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Avrupa Katma Değeri (European Added Value)</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100">
                      {result.erasmusProposal.europeanAddedValue}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Hedefler ve İhtiyaçlar</h4>
                    <ul className="space-y-1.5">
                      {result.erasmusProposal.objectivesAndNeeds?.map((obj: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {result.erasmusProposal.activities && (
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Users2 className="w-4 h-4 text-emerald-600" />
                        Ulusötesi Öğrenme / Hareketlilik Faaliyetleri (LTTA)
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {result.erasmusProposal.activities.map((act: any, i: number) => (
                          <div key={i} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-semibold text-xs text-slate-900">{act.title}</span>
                              <div className="flex gap-2">
                                <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-semibold">{act.location}</span>
                                <span className="text-[11px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-medium">{act.duration}</span>
                              </div>
                            </div>
                            <p className="text-xs text-slate-600">{act.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Beklenen Etki ve Yaygınlaştırma (Impact & Dissemination)</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {result.erasmusProposal.impactAndDissemination}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 2: Uniqueness & EU Relevance */}
              {activeTab === "uniqueness" && result.uniquenessAnalysis && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-2xl p-5 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">Avrupa Boyutu & Özgünlük Skoru</span>
                      <h3 className="text-2xl font-black text-teal-900 mt-0.5">
                        %{result.uniquenessAnalysis.originalityScore} - {result.uniquenessAnalysis.status}
                      </h3>
                      <p className="text-xs text-teal-700 mt-1">
                        Erasmus+ 2021-2027 hibe öncelikleriyle tam uyumluluk doğrulaması.
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                      %{result.uniquenessAnalysis.originalityScore}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">AB Öncelikleriyle İlgililik Derecesi</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                      {result.uniquenessAnalysis.euRelevance}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Mevcut Erasmus+ Fonlanmış Projeleriyle Karşılaştırma</h4>
                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                      {result.uniquenessAnalysis.similarEuProjects}
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 3: Enhancement */}
              {activeTab === "enhancement" && result.ideaEnhancement && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Projeyi Öne Çıkaracak İnovatif Metodolojiler
                    </h4>
                    <div className="space-y-2.5">
                      {result.ideaEnhancement.innovationTips?.map((tip: string, idx: number) => (
                        <div key={idx} className="p-3.5 bg-amber-50/60 border border-amber-200 rounded-xl text-sm text-slate-800">
                          <span className="font-bold text-amber-900 mr-2">Strateji {idx + 1}:</span>
                          {tip}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200">
                      <h5 className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">Kapsayıcılık ve Fırsat Eşitliği Stratejisi</h5>
                      <p className="text-xs text-slate-700 leading-relaxed">{result.ideaEnhancement.inclusionStrategy}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
                      <h5 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">Sürdürülebilirlik & Çıktıların Yaşatılması</h5>
                      <p className="text-xs text-slate-700 leading-relaxed">{result.ideaEnhancement.sustainabilityPlan}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Evaluator Review */}
              {activeTab === "evaluator" && result.evaluatorReview && (
                <div className="p-5 sm:p-6 space-y-6">
                  <div className="bg-gradient-to-r from-teal-900 to-cyan-900 text-white rounded-2xl p-5 flex items-center justify-between shadow-md">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">Dış Değerlendirici Notu</span>
                      <h3 className="text-2xl font-extrabold mt-1">
                        Toplam Hibe Puanı: {result.evaluatorReview.overallScore} / 100
                      </h3>
                      <p className="text-xs text-teal-200 mt-0.5">
                        Ulusal Ajans Kararı: <span className="font-bold text-white bg-teal-700 px-2 py-0.5 rounded-md ml-1">{result.evaluatorReview.conclusion}</span>
                      </p>
                    </div>
                    <Award className="w-12 h-12 text-amber-400 shrink-0" />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Avrupa Komisyonu Resmi Kriter Puanları</h4>
                    <div className="space-y-3">
                      {result.evaluatorReview.criteriaScores?.map((cs: any, idx: number) => (
                        <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                          <div className="flex justify-between items-center text-xs font-bold">
                            <span className="text-slate-800">{cs.criterion}</span>
                            <span className="bg-cyan-100 text-cyan-900 px-2 py-0.5 rounded-md">
                              {cs.score} / {cs.maxScore} Puan
                            </span>
                          </div>
                          <p className="text-xs text-slate-600">{cs.feedback}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                    <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">Hibe Alma Şansını Artıracak Hakem Tavsiyeleri</h5>
                    <ul className="text-xs text-slate-700 space-y-1.5">
                      {result.evaluatorReview.recommendations?.map((rec: string, i: number) => (
                        <li key={i}>• {rec}</li>
                      ))}
                    </ul>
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
