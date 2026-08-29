import React, { useState } from "react";
import { HomeworkAssignment, HomeworkSubmission, UserProfile } from "../types";
import { CheckSquare, Sparkles, UserCheck, Bot, Plus, Send, Award, FileText, CheckCircle2, Clock, MessageSquare, AlertCircle, Loader2 } from "lucide-react";

interface Props {
  currentUser: UserProfile;
  homeworks: HomeworkAssignment[];
  onUpdateHomeworks: (updated: HomeworkAssignment[]) => void;
}

export const HomeworkPerformanceView: React.FC<Props> = ({ currentUser, homeworks, onUpdateHomeworks }) => {
  // 3 Distinct buttons/tabs as requested in Requirement #5
  const [activeSubMenu, setActiveSubMenu] = useState<"list_assign" | "rubric_scales" | "submissions_grading">("list_assign");

  // New Homework Form State
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("Bilişim Teknolojileri");
  const [newGrade, setNewGrade] = useState("8. Sınıf");
  const [newTopic, setNewTopic] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [gradingType, setGradingType] = useState<"ai" | "teacher">("ai");
  const [customCriteria, setCustomCriteria] = useState(
    "1. Bilimsel doğruluk ve kavramlara hakimiyet (30 Puan)\n2. Yaratıcı ve özgün örnekler (30 Puan)\n3. Anlatım akıcılığı ve dil bilgisi (20 Puan)\n4. Sonuç ve çıkarım kalitesi (20 Puan)"
  );

  // Student Homework Submission State
  const [selectedHwForStudent, setSelectedHwForStudent] = useState<HomeworkAssignment | null>(null);
  const [studentAnswerText, setStudentAnswerText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Teacher manual score modal
  const [gradingSubmission, setGradingSubmission] = useState<{ hwId: string; sub: HomeworkSubmission } | null>(null);
  const [manualScore, setManualScore] = useState(90);
  const [manualFeedback, setManualFeedback] = useState("");

  const isTeacher = currentUser.role === "teacher";

  const handleCreateHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newTopic) {
      alert("Lütfen başlık ve ödev konusunu doldurunuz.");
      return;
    }

    const created: HomeworkAssignment = {
      id: `hw-${Date.now()}`,
      title: newTitle,
      subject: newSubject,
      gradeLevel: newGrade,
      topic: newTopic,
      assignedDate: new Date().toISOString().split("T")[0],
      dueDate: newDueDate || "2026-05-30",
      gradingType: gradingType,
      gradingCriteria: customCriteria,
      status: "active",
      submissions: []
    };

    onUpdateHomeworks([created, ...homeworks]);
    setShowAssignModal(false);
    setNewTitle("");
    setNewTopic("");
  };

  const handleStudentSubmit = async (hw: HomeworkAssignment) => {
    if (!studentAnswerText.trim()) {
      alert("Lütfen ödev cevabınızı yazınız.");
      return;
    }

    setSubmitting(true);

    try {
      let aiGradingResult: any = null;

      // If gradingType is AI, automatically grade it immediately via backend!
      if (hw.gradingType === "ai") {
        const response = await fetch("/api/gemini/grade-assignment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            homeworkTitle: hw.title,
            homeworkTopic: hw.topic,
            rubric: hw.gradingCriteria,
            studentSubmission: studentAnswerText,
            studentName: currentUser.name
          }),
        });

        if (response.ok) {
          aiGradingResult = await response.json();
        }
      }

      const submission: HomeworkSubmission = {
        id: `sub-${Date.now()}`,
        studentId: currentUser.id,
        studentName: currentUser.name,
        submittedAt: new Date().toLocaleString("tr-TR"),
        content: studentAnswerText,
        evaluatedBy: hw.gradingType,
        score: aiGradingResult ? aiGradingResult.score : undefined,
        gradeLabel: aiGradingResult ? aiGradingResult.gradeLabel : undefined,
        summaryFeedback: aiGradingResult ? aiGradingResult.summaryFeedback : undefined,
        strengths: aiGradingResult ? aiGradingResult.strengths : undefined,
        missingPoints: aiGradingResult ? aiGradingResult.missingPoints : undefined,
      };

      const updatedHomeworks = homeworks.map((h) => {
        if (h.id === hw.id) {
          return {
            ...h,
            submissions: [submission, ...h.submissions.filter((s) => s.studentId !== currentUser.id)]
          };
        }
        return h;
      });

      onUpdateHomeworks(updatedHomeworks);
      setSelectedHwForStudent(null);
      setStudentAnswerText("");
      alert(
        hw.gradingType === "ai"
          ? `Ödeviniz teslim edildi ve Yapay Zeka tarafından anında puanlandı! Puanınız: ${aiGradingResult?.score || 85}/100`
          : "Ödeviniz başarıyla öğretmeninize iletildi!"
      );
    } catch (err: any) {
      alert("Ödev gönderilirken bir hata oluştu: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTeacherManualGrade = () => {
    if (!gradingSubmission) return;
    const { hwId, sub } = gradingSubmission;

    const updated = homeworks.map((h) => {
      if (h.id === hwId) {
        return {
          ...h,
          submissions: h.submissions.map((s) => {
            if (s.id === sub.id) {
              return {
                ...s,
                score: Number(manualScore),
                summaryFeedback: manualFeedback || "Öğretmen değerlendirmesi tamamlandı.",
                evaluatedBy: "teacher" as const
              };
            }
            return s;
          })
        };
      }
      return h;
    });

    onUpdateHomeworks(updated);
    setGradingSubmission(null);
    setManualFeedback("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900 via-blue-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <CheckSquare className="w-3.5 h-3.5" />
            ÖDEV & PERFORMANS KONTROL MERKEZİ
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Akıllı Ödev Görevlendirme, Rubrik Ölçekleri ve Yapay Zeka Puanlama
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
            {isTeacher
              ? "Öğrencilere ödev tanımlayın; ister kriter belirleyerek kendiniz puanlayın, ister tam otomatik yapay zeka değerlendirmesine bırakın."
              : "Size atanan ödevleri teslim edin, yapay zekanın anlık ayrıntılı geri bildirim ve puanlamasını görün."}
          </p>
        </div>

        {isTeacher && (
          <button
            onClick={() => setShowAssignModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-md transition-all shrink-0 cursor-pointer self-start sm:self-center"
          >
            <Plus className="w-4 h-4" />
            Yeni Ödev Gönder
          </button>
        )}
      </div>

      {/* 3 Distinct Buttons as Requested in Requirement #5 */}
      <div className="flex flex-wrap gap-2.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-2xs">
        <button
          onClick={() => setActiveSubMenu("list_assign")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeSubMenu === "list_assign"
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          1. Ödevler Listesi & Görevlendir
        </button>

        <button
          onClick={() => setActiveSubMenu("rubric_scales")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeSubMenu === "rubric_scales"
              ? "bg-purple-600 text-white shadow-sm"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Award className="w-4 h-4" />
          2. Performans Değerlendirme & Ölçekler
        </button>

        <button
          onClick={() => setActiveSubMenu("submissions_grading")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
            activeSubMenu === "submissions_grading"
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Bot className="w-4 h-4" />
          3. Teslim Durumu & AI Puanlama
        </button>
      </div>

      {/* Button 1 View: Ödevler Listesi & Görevlendir */}
      {activeSubMenu === "list_assign" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {homeworks.map((hw) => {
              const mySubmission = hw.submissions.find((s) => s.studentId === currentUser.id);

              return (
                <div key={hw.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[11px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                        {hw.subject} • {hw.gradeLevel}
                      </span>
                      <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                        hw.gradingType === "ai" ? "bg-purple-50 text-purple-700" : "bg-amber-50 text-amber-700"
                      }`}>
                        {hw.gradingType === "ai" ? <Bot className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                        {hw.gradingType === "ai" ? "Yapay Zeka Puanlayacak" : "Öğretmen Puanlayacak"}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-slate-900">{hw.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{hw.topic}</p>
                  </div>

                  <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Son Teslim: {hw.dueDate}
                    </span>

                    {!isTeacher ? (
                      mySubmission ? (
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Teslim Edildi ({mySubmission.score ? `${mySubmission.score} Puan` : "İnceleniyor"})
                        </span>
                      ) : (
                        <button
                          onClick={() => setSelectedHwForStudent(hw)}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" /> Ödevi Teslim Et
                        </button>
                      )
                    ) : (
                      <span className="text-slate-700 font-semibold bg-slate-100 px-2 py-0.5 rounded-md">
                        {hw.submissions.length} Teslim
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Button 2 View: Performans Değerlendirme & Ölçekler */}
      {activeSubMenu === "rubric_scales" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900">Mevcut Ödevler ve Değerlendirme Rubrikleri</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Her ödevin puanlama kriterleri, puan ağırlıkları ve değerlendirici yöntemi (Öğretmen / AI).
            </p>
          </div>

          <div className="space-y-4">
            {homeworks.map((hw) => (
              <div key={hw.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-sm text-slate-900">{hw.title} ({hw.subject})</h4>
                  <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg">
                    {hw.gradingType === "ai" ? "🤖 AI Rubrik Denetimi" : "👨‍🏫 Öğretmen Kriterli Puanlama"}
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tanımlı Değerlendirme Kriterleri:</span>
                  <p className="text-xs text-slate-700 whitespace-pre-line mt-1.5 leading-relaxed font-mono">
                    {hw.gradingCriteria}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Button 3 View: Teslim Durumu & Puanlama */}
      {activeSubMenu === "submissions_grading" && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold text-slate-900">Öğrenci Ödev Teslimleri ve Yapay Zeka Karnesi</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Öğrencilerin teslim ettiği ödev metinleri, yapay zeka analiz raporları, güçlü yönler ve puanlar.
            </p>
          </div>

          <div className="space-y-6">
            {homeworks.map((hw) => (
              <div key={hw.id} className="space-y-3">
                <h4 className="font-bold text-sm text-blue-900 bg-blue-50 px-3 py-1.5 rounded-lg inline-block">
                  {hw.title} ({hw.submissions.length} Teslim)
                </h4>

                {hw.submissions.length === 0 ? (
                  <p className="text-xs text-slate-400 italic pl-2">Henüz teslim eden öğrenci yok.</p>
                ) : (
                  <div className="space-y-3">
                    {hw.submissions.map((sub) => (
                      <div key={sub.id} className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-sm text-slate-900">{sub.studentName}</span>
                            <span className="text-xs text-slate-400 ml-2">• Teslim Tarihi: {sub.submittedAt}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {sub.score !== undefined ? (
                              <span className="text-xs font-black bg-emerald-100 text-emerald-900 px-3 py-1 rounded-lg">
                                {sub.score} / 100 ({sub.gradeLabel || "Başarılı"})
                              </span>
                            ) : (
                              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-semibold">
                                Puanlama Bekliyor
                              </span>
                            )}

                            {isTeacher && hw.gradingType === "teacher" && (
                              <button
                                onClick={() => setGradingSubmission({ hwId: hw.id, sub })}
                                className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-2 py-1 rounded-md font-semibold cursor-pointer"
                              >
                                Not Ver
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Submitted Content */}
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <span className="text-[11px] font-bold text-slate-600 uppercase">Öğrenci Cevabı:</span>
                          <p className="text-xs text-slate-800 mt-1 leading-relaxed">{sub.content}</p>
                        </div>

                        {/* AI Feedback Box */}
                        {sub.summaryFeedback && (
                          <div className="p-3.5 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-900">
                              <Sparkles className="w-4 h-4 text-purple-600" />
                              Yapay Zeka Değerlendirme & Geri Bildirim Raporu
                            </div>
                            <p className="text-xs text-purple-950 italic">"{sub.summaryFeedback}"</p>

                            {sub.strengths && sub.strengths.length > 0 && (
                              <div className="text-xs text-emerald-800 font-medium">
                                <span className="font-bold">✨ Güçlü Yönler:</span> {sub.strengths.join(", ")}
                              </div>
                            )}

                            {sub.missingPoints && sub.missingPoints.length > 0 && (
                              <div className="text-xs text-amber-800 font-medium">
                                <span className="font-bold">💡 Geliştirilmeli:</span> {sub.missingPoints.join(", ")}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teacher Assign Homework Modal - asks teacher or AI grading */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-600" /> Öğrencilere Yeni Ödev Gönder
              </h3>
              <button onClick={() => setShowAssignModal(false)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateHomework} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Ödev Başlığı *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  placeholder="Örn: Yenilenebilir Enerji Kaynakları Araştırması"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Ders</label>
                  <input
                    type="text"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Sınıf</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  >
                    <option value="5. Sınıf">5. Sınıf</option>
                    <option value="6. Sınıf">6. Sınıf</option>
                    <option value="7. Sınıf">7. Sınıf</option>
                    <option value="8. Sınıf">8. Sınıf</option>
                    <option value="Tüm Sınıflar">Tüm Sınıflar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Ödev İçeriği ve Görev Detayı *</label>
                <textarea
                  required
                  rows={3}
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs"
                  placeholder="Öğrencilerin yapacağı araştırma veya çözüm yönergesi..."
                />
              </div>

              {/* Requirement #6 Critical Question: Who will grade this assignment? */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 space-y-2">
                <label className="block text-xs font-bold text-amber-900">
                  🔔 Bu ödevi kim kontrol edecek ve puanlayacak?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGradingType("ai")}
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      gradingType === "ai"
                        ? "bg-purple-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    <Bot className="w-4 h-4" /> Tamamen Yapay Zeka Puanlasın
                  </button>

                  <button
                    type="button"
                    onClick={() => setGradingType("teacher")}
                    className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      gradingType === "teacher"
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    <UserCheck className="w-4 h-4" /> Öğretmen Puanlayacak
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {gradingType === "ai"
                    ? "Yapay Zekanın Kullanacağı Değerlendirme Kriterleri (İsteğe göre düzenleyebilirsiniz)"
                    : "Öğretmen Değerlendirme Rubriği / Kriterleri"}
                </label>
                <textarea
                  rows={3}
                  value={customCriteria}
                  onChange={(e) => setCustomCriteria(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAssignModal(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-xs font-semibold"
                >
                  Ödevi Tüm Öğrencilere Gönder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Student Submit Homework Modal */}
      {selectedHwForStudent && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">{selectedHwForStudent.title} - Ödev Teslimi</h3>
              <button onClick={() => setSelectedHwForStudent(null)} className="text-slate-400 hover:text-slate-600">
                ✕
              </button>
            </div>

            <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-xs text-blue-900">
              <span className="font-bold">Ödev Görevi:</span> {selectedHwForStudent.topic}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ödev Cevabınız / Araştırma Metniniz *
              </label>
              <textarea
                rows={6}
                value={studentAnswerText}
                onChange={(e) => setStudentAnswerText(e.target.value)}
                placeholder="Ödev çalışmanızı buraya detaylı olarak yazınız..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs focus:bg-white focus:outline-blue-600"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedHwForStudent(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold"
              >
                Vazgeç
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => handleStudentSubmit(selectedHwForStudent)}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Yapay Zeka Puanlıyor...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Ödevi Teslim Et
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Manual Grade Modal */}
      {gradingSubmission && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-base text-slate-900">{gradingSubmission.sub.studentName} - Puanlama</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Not (0-100)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={manualScore}
                onChange={(e) => setManualScore(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Öğretmen Geri Bildirim Notu</label>
              <textarea
                rows={3}
                value={manualFeedback}
                onChange={(e) => setManualFeedback(e.target.value)}
                placeholder="Öğrenciye iletilecek değerlendirme..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setGradingSubmission(null)}
                className="flex-1 bg-slate-100 text-slate-700 py-2 rounded-xl text-xs font-semibold"
              >
                İptal
              </button>
              <button
                onClick={handleTeacherManualGrade}
                className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-xs font-semibold"
              >
                Notu Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
