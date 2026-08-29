import React, { useState, useEffect } from "react";
import { UserProfile, StudentRecord, HomeworkAssignment, CalendarEvent, MotivationalQuote } from "./types";
import { INITIAL_STUDENTS, INITIAL_HOMEWORKS, INITIAL_CALENDAR_EVENTS, MOTIVATIONAL_QUOTES } from "./data/initialData";
import { LoginModal } from "./components/LoginModal";
import { TubitakTeknofestView } from "./components/TubitakTeknofestView";
import { ErasmusView } from "./components/ErasmusView";
import { LessonPlannerView } from "./components/LessonPlannerView";
import { StudentTrackingView } from "./components/StudentTrackingView";
import { HomeworkPerformanceView } from "./components/HomeworkPerformanceView";
import { LiteratureSearchView } from "./components/LiteratureSearchView";
import { StudentAiChatView } from "./components/StudentAiChatView";
import { QuestionSolverExamView } from "./components/QuestionSolverExamView";
import { WeeklyExamDiagnosticsView } from "./components/WeeklyExamDiagnosticsView";
import { CalendarScheduleView } from "./components/CalendarScheduleView";
import { AnalyticsChartsView } from "./components/AnalyticsChartsView";
import { ReadingExercisesView } from "./components/ReadingExercisesView";

import {
  Rocket,
  Globe2,
  BookOpen,
  Users,
  CheckSquare,
  GraduationCap,
  MessageCircleHeart,
  HelpCircle,
  Award,
  Calendar,
  BarChart3,
  BookMarked,
  LogOut,
  Sparkles,
  School,
  Menu,
  X,
  Activity,
  Clock,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

export function App() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<UserProfile>({
    id: "teacher-1",
    name: "Burak Turgut",
    role: "teacher",
    username: "burakturgut"
  });
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Quote ticker state
  const [quoteIndex, setQuoteIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);
  const currentQuote: MotivationalQuote = MOTIVATIONAL_QUOTES[quoteIndex] || MOTIVATIONAL_QUOTES[0];

  // App-wide persistent state
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [homeworks, setHomeworks] = useState<HomeworkAssignment[]>(INITIAL_HOMEWORKS);
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_CALENDAR_EVENTS);

  // Navigation Active View
  const [activeMenu, setActiveMenu] = useState<string>("tubitak");

  // Navigation categories in High Density schema
  const navSections = [
    {
      category: "PROJE YÖNETİMİ",
      items: [
        { id: "tubitak", label: "TÜBİTAK & TEKNOFEST", icon: Rocket, roles: ["teacher", "student"], badge: "2204 A/B" },
        { id: "erasmus", label: "Erasmus+ Yazım Modülü", icon: Globe2, roles: ["teacher", "student"], badge: "KA1/KA2" },
        { id: "literature", label: "Literatür & Makale Tara", icon: GraduationCap, roles: ["teacher", "student"] },
      ]
    },
    {
      category: "EĞİTİM ARAÇLARI",
      items: [
        { id: "lesson_plan", label: "Ders Planı & Etkinlik", icon: BookOpen, roles: ["teacher"], badge: "5E" },
        { id: "questions_exam", label: "Soru & Sınav Okuma", icon: HelpCircle, roles: ["teacher", "student"] },
        { id: "weekly_exam", label: "Haftalık Deneme & Analiz", icon: Award, roles: ["teacher", "student"], badge: "LGS/YKS" },
        { id: "homework", label: "Ödev Takip & AI Puan", icon: CheckSquare, roles: ["teacher", "student"] },
        { id: "reading", label: "Hızlı Okuma & Oyun", icon: BookMarked, roles: ["teacher", "student"] },
      ]
    },
    {
      category: "YÖNETİM & REHBERLİK",
      items: [
        { id: "students", label: "Öğrenci Takip & PDF", icon: Users, roles: ["teacher"], badge: "Devamsızlık" },
        { id: "analytics", label: "Öğrenci Veri Grafikleri", icon: BarChart3, roles: ["teacher"] },
        { id: "calendar", label: "Google Takvim & İş Akışı", icon: Calendar, roles: ["teacher", "student"] },
        { id: "chat_mood", label: "Ruh Haline Duyarlı AI", icon: MessageCircleHeart, roles: ["student", "teacher"], badge: "Mood" },
      ]
    }
  ];

  const handleRoleToggle = () => {
    if (currentUser.role === "teacher") {
      setCurrentUser({
        id: "std-1",
        name: "Ahmet Yılmaz",
        role: "student",
        studentNo: "204",
        gradeLevel: "8. Sınıf"
      });
      setActiveMenu("chat_mood");
    } else {
      setCurrentUser({
        id: "teacher-1",
        name: "Burak Turgut",
        role: "teacher",
        username: "burakturgut"
      });
      setActiveMenu("tubitak");
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] font-sans text-slate-800 overflow-hidden antialiased select-auto">
      {/* High Density Dark Slate Sidebar */}
      <aside
        className={`w-64 bg-[#1e293b] text-white flex flex-col shrink-0 h-full border-r border-slate-800 z-40 transition-transform duration-300 ${
          isMobileMenuOpen ? "fixed inset-y-0 left-0 shadow-2xl" : "hidden lg:flex"
        }`}
      >
        {/* Brand Header */}
        <div className="p-4 border-b border-slate-700 bg-slate-900/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm font-bold">
              <School className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                EDU-PLATFORM <span className="text-blue-400 font-mono text-[10px] font-semibold bg-blue-950/80 px-1 py-0.5 rounded border border-blue-800">v2.0</span>
              </h1>
              <p className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold">Kurumsal Eğitim Paneli</p>
            </div>
          </div>
          {isMobileMenuOpen && (
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Categorized Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 space-y-4 text-xs select-none">
          {navSections.map((section, sIdx) => {
            const visibleItems = section.items.filter((i) => i.roles.includes(currentUser.role));
            if (visibleItems.length === 0) return null;

            return (
              <div key={sIdx} className="space-y-1">
                <div className="px-4 py-1 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                  {section.category}
                </div>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeMenu === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveMenu(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2 text-xs font-medium transition-all text-left cursor-pointer ${
                        isActive
                          ? "bg-blue-600 text-white font-bold border-r-4 border-white shadow-xs"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                          isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400 border border-slate-700"
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* User Footer in Sidebar */}
        <div className="p-3 bg-slate-900 border-t border-slate-700/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
              {currentUser.name.slice(0, 2).toUpperCase()}
            </div>
            <div className="text-xs min-w-0">
              <p className="font-semibold text-slate-200 truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-400 truncate">
                {currentUser.role === "teacher" ? "Öğretmen Paneli" : `${currentUser.gradeLevel || "Öğrenci"}`}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
            title="Giriş / Hesap Değiştir"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-10 gap-4">
          {/* Mobile Menu & Quote Ticker */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs truncate max-w-xl">
              <span className="text-base shrink-0">✨</span>
              <span className="italic text-slate-700 truncate font-serif">
                "{currentQuote.quote}"
              </span>
              <span className="text-slate-400 text-[11px] font-semibold hidden md:inline shrink-0">
                — {currentQuote.author}
              </span>
              <span className="text-blue-500 shrink-0">🚀</span>
            </div>
          </div>

          {/* Right Status Actions */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Live Mood Status Pill */}
            <div className="hidden sm:flex items-center gap-1.5 bg-orange-50 text-orange-800 px-2.5 py-1 rounded-full text-[11px] font-bold border border-orange-200">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span>Canlı Mood: %78 Pozitif</span>
            </div>

            {/* Quick Role Switcher */}
            <button
              onClick={handleRoleToggle}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                currentUser.role === "teacher"
                  ? "bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200"
                  : "bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden md:inline">
                {currentUser.role === "teacher" ? "👨‍🏫 Öğretmen Modu" : "🎓 Öğrenci Modu"}
              </span>
            </button>

            {/* Timestamp Ticker */}
            <div className="text-right hidden xl:block">
              <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Son Güncelleme</p>
              <p className="text-xs font-semibold text-slate-700 font-mono">10:42 (Her 10dk)</p>
            </div>
          </div>
        </header>

        {/* Scrollable View Area */}
        <section className="flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto">
            {activeMenu === "tubitak" && <TubitakTeknofestView />}
            {activeMenu === "erasmus" && <ErasmusView />}
            {activeMenu === "lesson_plan" && <LessonPlannerView />}
            {activeMenu === "students" && (
              <StudentTrackingView students={students} onUpdateStudents={setStudents} />
            )}
            {activeMenu === "homework" && (
              <HomeworkPerformanceView
                currentUser={currentUser}
                homeworks={homeworks}
                onUpdateHomeworks={setHomeworks}
              />
            )}
            {activeMenu === "literature" && <LiteratureSearchView />}
            {activeMenu === "chat_mood" && <StudentAiChatView currentUser={currentUser} />}
            {activeMenu === "questions_exam" && <QuestionSolverExamView />}
            {activeMenu === "weekly_exam" && <WeeklyExamDiagnosticsView />}
            {activeMenu === "calendar" && (
              <CalendarScheduleView events={events} onUpdateEvents={setEvents} />
            )}
            {activeMenu === "analytics" && <AnalyticsChartsView students={students} />}
            {activeMenu === "reading" && <ReadingExercisesView />}
          </div>
        </section>

        {/* High Density Status Footer */}
        <footer className="h-8 bg-slate-100 border-t border-slate-200 px-4 sm:px-6 flex items-center justify-between text-[11px] font-medium text-slate-500 shrink-0">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
            <span>Bağlantı Durumu: <strong className="text-slate-700">Güvenli</strong> • Sunucu: <strong className="text-slate-700">TR-CENTRAL-01</strong> • AI: <strong className="text-slate-700">Gemini 2.5 Active</strong></span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[10px] uppercase tracking-wider font-semibold text-slate-400">
            <span className="text-slate-600">MEB Maarif Uyumlu</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Sürüm Notları</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Yardım Merkezi</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Gizlilik</span>
          </div>
        </footer>
      </main>

      {/* Login / Switch Account Modal */}
      {isLoginModalOpen && (
        <LoginModal
          onLogin={(user) => {
            setCurrentUser(user);
            setIsLoginModalOpen(false);
            if (user.role === "student") {
              setActiveMenu("chat_mood");
            } else {
              setActiveMenu("tubitak");
            }
          }}
        />
      )}
    </div>
  );
}

export default App;

