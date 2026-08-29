import React, { useState } from "react";
import { CalendarEvent } from "../types";
import { Calendar as CalendarIcon, Plus, ExternalLink, Trash2, Clock, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

interface Props {
  events: CalendarEvent[];
  onUpdateEvents: (events: CalendarEvent[]) => void;
}

export const CalendarScheduleView: React.FC<Props> = ({ events, onUpdateEvents }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("10:00");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<"exam" | "project" | "meeting" | "general">("project");

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date) return;

    // Helper to generate Google Calendar Web Add Event Link
    const startDateTime = `${date.replace(/-/g, "")}T${time.replace(":", "")}00`;
    const endDateTime = `${date.replace(/-/g, "")}T${(Number(time.split(":")[0]) + 1).toString().padStart(2, "0")}${time.split(":")[1]}00`;
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDateTime}/${endDateTime}&details=${encodeURIComponent(description)}`;

    const newEvent: CalendarEvent = {
      id: `evt-${Date.now()}`,
      title,
      type: category,
      category,
      date,
      time,
      description,
      googleCalendarUrl: gCalUrl
    };

    onUpdateEvents([newEvent, ...events]);
    setShowAddModal(false);
    setTitle("");
    setDescription("");
  };

  const handleDeleteEvent = (id: string) => {
    onUpdateEvents(events.filter((e) => e.id !== id));
  };

  const openGoogleCalendar = (evt: CalendarEvent) => {
    if (evt.googleCalendarUrl) {
      window.open(evt.googleCalendarUrl, "_blank");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold uppercase tracking-wider mb-2">
            <CalendarIcon className="w-3.5 h-3.5" />
            AKILLI ETKİNLİK & GOOGLE TAKVİM ENTEGRASYONU
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
            Önemli Tarihler, Sınav Takvimi ve Google Calendar
          </h1>
          <p className="text-blue-200 text-xs sm:text-sm mt-1 max-w-2xl">
            TÜBİTAK, TEKNOFEST, Erasmus teslim tarihleri ve sınavları takvime kaydedin; tek tıkla doğrudan Google Takvim hesabınıza senkronize edin.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 shadow-md transition-all shrink-0 cursor-pointer self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          Yeni Etkinlik Ekle
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((evt) => (
          <div key={evt.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  evt.category === "project"
                    ? "bg-blue-50 text-blue-700"
                    : evt.category === "exam"
                    ? "bg-rose-50 text-rose-700"
                    : evt.category === "meeting"
                    ? "bg-purple-50 text-purple-700"
                    : "bg-slate-100 text-slate-700"
                }`}>
                  {evt.category.toUpperCase()}
                </span>

                <button
                  onClick={() => handleDeleteEvent(evt.id)}
                  className="text-slate-300 hover:text-rose-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-bold text-base text-slate-900">{evt.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{evt.description}</p>
            </div>

            <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                <span className="font-semibold text-slate-800">{evt.date}</span> {evt.time && `• ${evt.time}`}
              </div>

              <button
                onClick={() => openGoogleCalendar(evt)}
                className="text-xs bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Google Takvime Ekle
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-base text-slate-900">Takvime Yeni Etkinlik Ekle</h3>
            <form onSubmit={handleAddEvent} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Etkinlik Başlığı *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  placeholder="Örn: TEKNOFEST Proje Ön Rapor Teslimi"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Tarih *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Saat</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Kategori</label>
                <select
                  value={category}
                  onChange={(e: any) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                >
                  <option value="project">Proje Teslimi</option>
                  <option value="exam">Sınav / Deneme</option>
                  <option value="meeting">Veli / Öğretmen Toplantısı</option>
                  <option value="general">Genel Etkinlik</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Açıklama</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-slate-100 text-slate-700 py-2.5 rounded-xl text-xs font-semibold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-xs font-semibold"
                >
                  Kaydet & Link Oluştur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
