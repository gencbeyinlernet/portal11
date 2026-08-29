import React, { useState } from "react";
import { StudentRecord } from "../types";
import { BarChart3, LineChart, PieChart, TrendingUp, Users, Award, ShieldAlert } from "lucide-react";

interface Props {
  students: StudentRecord[];
}

export const AnalyticsChartsView: React.FC<Props> = ({ students }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>("all");

  // Calculate statistics
  const totalStudents = students.length;
  const totalAbsences = students.reduce((acc, s) => acc + s.absenceDays, 0);
  const avgAbsence = totalStudents ? (totalAbsences / totalStudents).toFixed(1) : 0;

  // Collect all performance scores
  const allPerformanceScores: number[] = [];
  students.forEach((s) => s.performanceScores.forEach((p) => allPerformanceScores.push(p.score)));
  const classAvgScore = allPerformanceScores.length
    ? Math.round(allPerformanceScores.reduce((a, b) => a + b, 0) / allPerformanceScores.length)
    : 0;

  // Grade distributions
  const gradeDistribution = {
    "90-100 (Pekiyi)": allPerformanceScores.filter((s) => s >= 90).length,
    "70-89 (İyi)": allPerformanceScores.filter((s) => s >= 70 && s < 90).length,
    "50-69 (Orta)": allPerformanceScores.filter((s) => s >= 50 && s < 70).length,
    "0-49 (Geliştirilmeli)": allPerformanceScores.filter((s) => s < 50).length
  };

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            ÖĞRENCİ GELİŞİM GRAFİKLERİ & ANALİTİK
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Öğrenci Değerlendirme ve Performans Veri Grafikleri
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Sınıf ve bireysel düzeyde not ortalamaları, devamsızlık karşılaştırmaları, rubrik başarı dağılımları ve akademik gelişim trendleri.
          </p>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kayıtlı Öğrenci</span>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{totalStudents}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sınıf Not Ortalaması</span>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">{classAvgScore} / 100</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ortalama Devamsızlık</span>
            <h3 className="text-2xl font-black text-amber-600 mt-1">{avgAbsence} Gün</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter / Student Selector */}
      <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <label className="text-xs font-bold text-slate-700">Grafik Filtresi:</label>
        <select
          value={selectedStudentId}
          onChange={(e) => setSelectedStudentId(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-800"
        >
          <option value="all">Tüm Sınıfın Genel Grafiği</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} {s.surname} (No: {s.studentNo})
            </option>
          ))}
        </select>
      </div>

      {/* Dynamic Visual Graphs */}
      {selectedStudentId === "all" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Performance Distribution Bar Visualizer */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-600" /> Sınıf Not Dağılımı (Bar Grafiği)
            </h3>
            <div className="space-y-3 pt-2">
              {Object.entries(gradeDistribution).map(([range, count]) => {
                const percentage = allPerformanceScores.length ? Math.round((count / allPerformanceScores.length) * 100) : 0;
                return (
                  <div key={range} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">{range}</span>
                      <span className="text-slate-900">{count} Kayıt (%{percentage})</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chart 2: Student Absence Comparison */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600" /> Öğrenci Devamsızlık Karşılaştırması
            </h3>
            <div className="space-y-3 pt-2">
              {students.map((s) => {
                const maxBar = 15;
                const pct = Math.min(100, Math.round((s.absenceDays / maxBar) * 100));
                return (
                  <div key={s.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-800">{s.name} {s.surname}</span>
                      <span className="text-amber-700 font-bold">{s.absenceDays} Gün</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-500 h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Single Student Performance Visualizer */
        selectedStudent && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-slate-900">{selectedStudent.name} {selectedStudent.surname} - Gelişim Karnesi</h3>
                <p className="text-xs text-slate-500">No: {selectedStudent.studentNo} • {selectedStudent.gradeLevel}. Sınıf</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider">Performans Notları Geçmişi</h4>
                {selectedStudent.performanceScores.length === 0 ? (
                  <p className="text-xs text-slate-400">Kayıtlı not bulunamadı.</p>
                ) : (
                  selectedStudent.performanceScores.map((p, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-800">{p.topic}</span>
                        <span className="text-blue-700 font-bold">{p.score} Puan</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div
                          className="bg-blue-600 h-full rounded-full transition-all duration-700"
                          style={{ width: `${p.score}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider">Rehberlik & Davranış Dağılımı</h4>
                <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-emerald-700 font-semibold">Olumlu / Takdir Notları:</span>
                    <span className="font-bold text-slate-900">{selectedStudent.behaviorNotes.filter((b) => b.type === "positive").length} Adet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-amber-700 font-semibold">Geliştirilmeli / Uyarı:</span>
                    <span className="font-bold text-slate-900">{selectedStudent.behaviorNotes.filter((b) => b.type === "improvement").length} Adet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
