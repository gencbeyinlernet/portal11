import React, { useState } from "react";
import { StudentRecord } from "../types";
import { Users, UserPlus, FileDown, Trash2, Edit3, Plus, Search, Calendar, Award, MessageSquare, Check, X, ShieldAlert } from "lucide-react";
import { exportStudentRecordToPDF } from "../utils/pdfExport";

interface Props {
  students: StudentRecord[];
  onUpdateStudents: (students: StudentRecord[]) => void;
}

export const StudentTrackingView: React.FC<Props> = ({ students, onUpdateStudents }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [activeStudent, setActiveStudent] = useState<StudentRecord | null>(students[0] || null);

  // New Student Modal / Form state
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({
    studentNo: "",
    name: "",
    surname: "",
    gradeLevel: "8",
    branch: "A",
    parentContact: ""
  });

  // Adding logs state for active student
  const [newAbsenceDate, setNewAbsenceDate] = useState("");
  const [newPerfScore, setNewPerfScore] = useState({ term: "2. Dönem", score: 90, topic: "" });
  const [newBehaviorNote, setNewBehaviorNote] = useState({ note: "", type: "positive" as "positive" | "improvement" | "neutral" });

  const filteredStudents = students.filter((s) => {
    const matchesSearch = `${s.name} ${s.surname} ${s.studentNo}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === "all" || s.gradeLevel === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.surname || !newStudent.studentNo) {
      alert("Lütfen öğrenci no, ad ve soyad alanlarını doldurunuz.");
      return;
    }

    const created: StudentRecord = {
      id: `std-${Date.now()}`,
      studentNo: newStudent.studentNo,
      name: newStudent.name,
      surname: newStudent.surname,
      gradeLevel: newStudent.gradeLevel,
      branch: newStudent.branch,
      parentContact: newStudent.parentContact || "Belirtilmemiş",
      absenceDays: 0,
      absenceDates: [],
      performanceScores: [],
      behaviorNotes: []
    };

    const updated = [created, ...students];
    onUpdateStudents(updated);
    setActiveStudent(created);
    setIsAddingStudent(false);
    setNewStudent({ studentNo: "", name: "", surname: "", gradeLevel: "8", branch: "A", parentContact: "" });
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("Bu öğrenci kaydını ve tüm gelişim geçmişini silmek istediğinize emin misiniz?")) {
      const updated = students.filter((s) => s.id !== id);
      onUpdateStudents(updated);
      if (activeStudent?.id === id) {
        setActiveStudent(updated[0] || null);
      }
    }
  };

  const handleAddAbsence = () => {
    if (!activeStudent || !newAbsenceDate) return;
    if (activeStudent.absenceDates.includes(newAbsenceDate)) {
      alert("Bu tarih zaten kayıtlı.");
      return;
    }
    const updatedStudent: StudentRecord = {
      ...activeStudent,
      absenceDays: activeStudent.absenceDays + 1,
      absenceDates: [newAbsenceDate, ...activeStudent.absenceDates]
    };
    updateStudentRecord(updatedStudent);
    setNewAbsenceDate("");
  };

  const handleRemoveAbsence = (dateToRemove: string) => {
    if (!activeStudent) return;
    const updatedDates = activeStudent.absenceDates.filter((d) => d !== dateToRemove);
    const updatedStudent: StudentRecord = {
      ...activeStudent,
      absenceDays: Math.max(0, updatedDates.length),
      absenceDates: updatedDates
    };
    updateStudentRecord(updatedStudent);
  };

  const handleAddPerformance = () => {
    if (!activeStudent || !newPerfScore.topic) {
      alert("Lütfen performans konusu giriniz.");
      return;
    }
    const updatedStudent: StudentRecord = {
      ...activeStudent,
      performanceScores: [
        {
          term: newPerfScore.term,
          score: Number(newPerfScore.score),
          topic: newPerfScore.topic,
          date: new Date().toISOString().split("T")[0]
        },
        ...activeStudent.performanceScores
      ]
    };
    updateStudentRecord(updatedStudent);
    setNewPerfScore({ term: "2. Dönem", score: 90, topic: "" });
  };

  const handleDeletePerformance = (index: number) => {
    if (!activeStudent) return;
    const updatedList = [...activeStudent.performanceScores];
    updatedList.splice(index, 1);
    updateStudentRecord({ ...activeStudent, performanceScores: updatedList });
  };

  const handleAddBehavior = () => {
    if (!activeStudent || !newBehaviorNote.note) {
      alert("Lütfen gözlem notu yazınız.");
      return;
    }
    const updatedStudent: StudentRecord = {
      ...activeStudent,
      behaviorNotes: [
        {
          id: `b-${Date.now()}`,
          date: new Date().toISOString().split("T")[0],
          note: newBehaviorNote.note,
          type: newBehaviorNote.type
        },
        ...activeStudent.behaviorNotes
      ]
    };
    updateStudentRecord(updatedStudent);
    setNewBehaviorNote({ note: "", type: "positive" });
  };

  const handleDeleteBehavior = (id: string) => {
    if (!activeStudent) return;
    updateStudentRecord({
      ...activeStudent,
      behaviorNotes: activeStudent.behaviorNotes.filter((b) => b.id !== id)
    });
  };

  const updateStudentRecord = (updated: StudentRecord) => {
    const newStudents = students.map((s) => (s.id === updated.id ? updated : s));
    onUpdateStudents(newStudents);
    setActiveStudent(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            ÖĞRENCİ BİLGİ & GELİŞİM YÖNETİMİ
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Öğrenci Takibi, Devamsızlık ve Performans Değerlendirme
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
            Tüm öğrenci bilgilerini, devamsızlık geçmişini, performans ödevlerini ve rehberlik gözlemlerini yönetin; anlık resmi PDF raporu indirin.
          </p>
        </div>

        <button
          onClick={() => setIsAddingStudent(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-md transition-all shrink-0 cursor-pointer self-start sm:self-center"
        >
          <UserPlus className="w-4 h-4" />
          Yeni Öğrenci Ekle
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Student List & Search */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4 h-fit">
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Öğrenci adı, no veya soyad ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-blue-600"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              {["all", "5", "6", "7", "8", "9", "10", "11", "12"].map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGrade(g)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors shrink-0 ${
                    selectedGrade === g
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {g === "all" ? "Tümü" : `${g}. Sınıf`}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100 max-h-[550px] overflow-y-auto pr-1">
            {filteredStudents.length === 0 ? (
              <p className="text-center text-xs text-slate-400 py-6">Kayıtlı öğrenci bulunamadı.</p>
            ) : (
              filteredStudents.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setActiveStudent(s)}
                  className={`p-3 rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                    activeStudent?.id === s.id
                      ? "bg-blue-50/80 border border-blue-200"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center">
                      {s.name[0]}{s.surname[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-slate-900">
                        {s.name} {s.surname}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        No: {s.studentNo} • {s.gradeLevel}/{s.branch} • Devamsızlık: {s.absenceDays}G
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Active Student Details & Actions */}
        <div className="lg:col-span-8">
          {activeStudent ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
              {/* Top Banner with PDF Download */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-lg flex items-center justify-center shadow-md">
                    {activeStudent.name[0]}{activeStudent.surname[0]}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {activeStudent.name} {activeStudent.surname}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Okul No: <span className="text-slate-800 font-semibold">{activeStudent.studentNo}</span> • Sınıf: <span className="text-slate-800 font-semibold">{activeStudent.gradeLevel}. Sınıf / {activeStudent.branch} Şubesi</span> • Veli: {activeStudent.parentContact}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => exportStudentRecordToPDF(activeStudent)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    PDF Olarak İndir
                  </button>

                  <button
                    onClick={() => handleDeleteStudent(activeStudent.id)}
                    title="Öğrenciyi Sil"
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Devamsızlık Takibi Bölümü */}
              <div className="bg-slate-50/70 rounded-2xl p-4 border border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-amber-600" /> Devamsızlık Takibi (Toplam: {activeStudent.absenceDays} Gün)
                  </h4>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="date"
                    value={newAbsenceDate}
                    onChange={(e) => setNewAbsenceDate(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-700"
                  />
                  <button
                    onClick={handleAddAbsence}
                    className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Devamsızlık Tarihi Ekle
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeStudent.absenceDates.length === 0 ? (
                    <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                      Tebrikler, bu öğrencinin kayıtlı devamsızlığı bulunmamaktadır.
                    </span>
                  ) : (
                    activeStudent.absenceDates.map((date) => (
                      <span
                        key={date}
                        className="inline-flex items-center gap-1 text-xs bg-white text-slate-700 border border-slate-200 px-2.5 py-1 rounded-lg shadow-2xs font-medium"
                      >
                        {date}
                        <button
                          onClick={() => handleRemoveAbsence(date)}
                          className="text-slate-400 hover:text-rose-600 ml-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Performans & Ödev Notları Bölümü */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-600" /> Performans & Proje Notları
                  </h4>
                </div>

                {/* Add new performance */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <select
                    value={newPerfScore.term}
                    onChange={(e) => setNewPerfScore({ ...newPerfScore, term: e.target.value })}
                    className="sm:col-span-3 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs"
                  >
                    <option value="1. Dönem">1. Dönem</option>
                    <option value="2. Dönem">2. Dönem</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Performans Konusu / Proje Adı"
                    value={newPerfScore.topic}
                    onChange={(e) => setNewPerfScore({ ...newPerfScore, topic: e.target.value })}
                    className="sm:col-span-5 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={newPerfScore.score}
                    onChange={(e) => setNewPerfScore({ ...newPerfScore, score: Number(e.target.value) })}
                    className="sm:col-span-2 bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-center font-bold"
                  />
                  <button
                    onClick={handleAddPerformance}
                    className="sm:col-span-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold py-1.5 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Kaydet
                  </button>
                </div>

                {/* List of performance scores */}
                <div className="space-y-2">
                  {activeStudent.performanceScores.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">Henüz performans notu girilmedi.</p>
                  ) : (
                    activeStudent.performanceScores.map((p, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="font-bold text-blue-700 mr-2">[{p.term}]</span>
                          <span className="text-slate-800 font-medium">{p.topic}</span>
                          <span className="text-slate-400 ml-2">({p.date})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-black text-slate-900 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                            {p.score} Puan
                          </span>
                          <button
                            onClick={() => handleDeletePerformance(idx)}
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Rehberlik & Davranış Notları */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-purple-600" /> Öğretmen Gözlem & Rehberlik Notları
                </h4>

                <div className="flex flex-col sm:flex-row gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <select
                    value={newBehaviorNote.type}
                    onChange={(e: any) => setNewBehaviorNote({ ...newBehaviorNote, type: e.target.value })}
                    className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
                  >
                    <option value="positive">Olumlu / Takdir</option>
                    <option value="improvement">Geliştirilmeli / Uyarı</option>
                    <option value="neutral">Genel Gözlem</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Gözlem notunuzu yazınız..."
                    value={newBehaviorNote.note}
                    onChange={(e) => setNewBehaviorNote({ ...newBehaviorNote, note: e.target.value })}
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
                  />
                  <button
                    onClick={handleAddBehavior}
                    className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold px-4 py-1.5 flex items-center justify-center gap-1 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" /> Ekle
                  </button>
                </div>

                <div className="space-y-2">
                  {activeStudent.behaviorNotes.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">Kayıtlı rehberlik gözlemi bulunmuyor.</p>
                  ) : (
                    activeStudent.behaviorNotes.map((b) => (
                      <div
                        key={b.id}
                        className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                          b.type === "positive"
                            ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
                            : b.type === "improvement"
                            ? "bg-amber-50/50 border-amber-200 text-amber-950"
                            : "bg-slate-50 border-slate-200 text-slate-800"
                        }`}
                      >
                        <div>
                          <span className="text-[11px] font-bold opacity-75 mr-2">[{b.date}]</span>
                          <span className="font-medium">{b.note}</span>
                        </div>
                        <button
                          onClick={() => handleDeleteBehavior(b.id)}
                          className="text-slate-400 hover:text-rose-600 ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
              Sol taraftan bir öğrenci seçiniz.
            </div>
          )}
        </div>
      </div>

      {/* New Student Modal */}
      {isAddingStudent && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" /> Yeni Öğrenci Kaydı
              </h3>
              <button onClick={() => setIsAddingStudent(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Ad *</label>
                  <input
                    type="text"
                    required
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                    placeholder="Örn: Ayşe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Soyad *</label>
                  <input
                    type="text"
                    required
                    value={newStudent.surname}
                    onChange={(e) => setNewStudent({ ...newStudent, surname: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                    placeholder="Örn: Yıldırım"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Okul No *</label>
                  <input
                    type="text"
                    required
                    value={newStudent.studentNo}
                    onChange={(e) => setNewStudent({ ...newStudent, studentNo: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                    placeholder="Örn: 205"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Sınıf</label>
                  <select
                    value={newStudent.gradeLevel}
                    onChange={(e) => setNewStudent({ ...newStudent, gradeLevel: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs"
                  >
                    <option value="5">5. Sınıf</option>
                    <option value="6">6. Sınıf</option>
                    <option value="7">7. Sınıf</option>
                    <option value="8">8. Sınıf</option>
                    <option value="9">9. Sınıf</option>
                    <option value="10">10. Sınıf</option>
                    <option value="11">11. Sınıf</option>
                    <option value="12">12. Sınıf</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Şube</label>
                  <input
                    type="text"
                    value={newStudent.branch}
                    onChange={(e) => setNewStudent({ ...newStudent, branch: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase"
                    placeholder="A"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Veli İletişim Telefonu</label>
                <input
                  type="text"
                  value={newStudent.parentContact}
                  onChange={(e) => setNewStudent({ ...newStudent, parentContact: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  placeholder="05XX XXX XX XX"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddingStudent(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl text-xs font-semibold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-xs font-semibold"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
