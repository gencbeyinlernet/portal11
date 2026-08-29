import React from "react";
import { MotivationalQuote } from "../types";
import { Sparkles, RefreshCw } from "lucide-react";
import { MOTIVATIONAL_QUOTES } from "../data/initialData";

interface Props {
  currentQuote: MotivationalQuote;
  onRefreshQuote?: () => void;
  studentName?: string;
}

export const MotivationBanner: React.FC<Props> = ({ currentQuote, onRefreshQuote, studentName }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-emerald-500/10 border border-amber-200/60 rounded-2xl p-5 shadow-sm mb-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl sm:text-4xl p-2 bg-white rounded-xl shadow-xs border border-amber-100 flex items-center justify-center">
            {currentQuote.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Günün Motivasyon Notu {studentName ? `• Hoş Geldin ${studentName}` : ""}
              </span>
              <span className="text-xs text-slate-500 hidden sm:inline">({currentQuote.category})</span>
            </div>
            <p className="text-slate-800 font-medium text-base sm:text-lg mt-1 italic">
              "{currentQuote.quote}"
            </p>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              — {currentQuote.author}
            </p>
          </div>
        </div>

        {onRefreshQuote && (
          <button
            onClick={onRefreshQuote}
            title="Yeni Motivasyon Sözü Getir"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white/80 transition-colors shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
