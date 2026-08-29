import React, { useState } from "react";
import { UserProfile } from "../types";
import { Lock, User, GraduationCap, School, ShieldCheck, ArrowRight } from "lucide-react";

interface Props {
  onLogin: (user: UserProfile) => void;
}

export const LoginModal: React.FC<Props> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState<"teacher" | "student">("teacher");
  const [username, setUsername] = useState("burakturgut");
  const [password, setPassword] = useState("12345");
  const [studentName, setStudentName] = useState("Ahmet Yılmaz");
  const [studentNo, setStudentNo] = useState("204");
  const [error, setError] = useState("");

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "burakturgut" && password === "12345") {
      onLogin({
        id: "teacher-1",
        name: "Burak Turgut",
        role: "teacher",
        username: "burakturgut"
      });
    } else {
      setError("Hatalı kullanıcı adı veya şifre! (Öğretmen: burakturgut / 12345)");
    }
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !studentNo) {
      setError("Lütfen ad ve okul no giriniz.");
      return;
    }

    onLogin({
      id: `student-${studentNo}`,
      name: studentName,
      role: "student",
      studentNo: studentNo,
      gradeLevel: "8. Sınıf"
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-slate-200 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center text-white shadow-lg">
            <School className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold font-serif text-slate-900">Eğitim & Proje Portalı</h2>
          <p className="text-xs text-slate-500">Lütfen giriş yapmak istediğiniz kullanıcı türünü seçiniz</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setActiveTab("teacher");
              setError("");
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "teacher" ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Öğretmen Girişi
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("student");
              setError("");
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "student" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <User className="w-4 h-4" /> Öğrenci Girişi
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700 text-center">
            {error}
          </div>
        )}

        {activeTab === "teacher" ? (
          <form onSubmit={handleTeacherSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Kullanıcı Adı</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-blue-600 font-semibold"
                  placeholder="burakturgut"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Şifre</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-blue-600"
                  placeholder="12345"
                />
              </div>
            </div>

            <div className="p-2.5 bg-blue-50/70 rounded-xl text-[11px] text-blue-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Öğretmen yetkisiyle tam yönetim ve yapay zeka araçları açılır.</span>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
            >
              Öğretmen Olarak Giriş Yap <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleStudentSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Öğrenci Ad Soyad</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-indigo-600 font-semibold"
                  placeholder="Örn: Ahmet Yılmaz"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Okul / Öğrenci Numarası</label>
              <div className="relative">
                <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={studentNo}
                  onChange={(e) => setStudentNo(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-indigo-600 font-bold"
                  placeholder="204"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs"
            >
              Öğrenci Olarak Giriş Yap <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
