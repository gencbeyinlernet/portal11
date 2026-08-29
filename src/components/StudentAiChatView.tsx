import React, { useState, useRef, useEffect } from "react";
import { UserProfile, ChatMessage } from "../types";
import { Bot, Send, User, Sparkles, Smile, Frown, Flame, Heart, RefreshCw, Loader2, Volume2, Shield } from "lucide-react";

interface Props {
  currentUser: UserProfile;
}

export const StudentAiChatView: React.FC<Props> = ({ currentUser }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m-welcome",
      sender: "ai",
      text: `Merhaba ${currentUser.name}! 🌟 Bugün nasılsın? Aklına takılan bir ders konusu, proje fikri ya da sadece sohbet etmek istediğin bir şey varsa buradayım. Seni dinliyorum!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mood: "mutlu",
      moodColor: "#10b981",
      moodEmoji: "😊"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentMood, setCurrentMood] = useState<string>("mutlu");
  const [currentMoodColor, setCurrentMoodColor] = useState<string>("#10b981");
  const [currentMoodEmoji, setCurrentMoodEmoji] = useState<string>("😊");
  const [encouragement, setEncouragement] = useState<string>("Güne harika bir enerjiyle başlıyorsun!");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      // Build conversation history
      const history = messages.slice(-8).map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      const response = await fetch("/api/gemini/student-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: currentUser.name,
          userMessage: userText,
          chatHistory: history
        }),
      });

      if (!response.ok) {
        throw new Error("Sohbet yanıtı alınamadı.");
      }

      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mood: data.detectedMood,
        moodColor: data.moodColorHex,
        moodEmoji: data.moodEmoji
      };

      setMessages((prev) => [...prev, aiMsg]);
      setCurrentMood(data.detectedMood);
      setCurrentMoodColor(data.moodColorHex);
      setCurrentMoodEmoji(data.moodEmoji);
      setEncouragement(data.encouragementNote);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "ai",
        text: "Bağlantıda bir aksaklık oldu ama yanındayım, lütfen tekrar dener misin?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mood: "nötr",
        moodColor: "#64748b",
        moodEmoji: "🤖"
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const getMoodBackgroundStyle = () => {
    // Dynamic theme atmospheric glow based on detected student mood
    return {
      borderColor: currentMoodColor,
      boxShadow: `0 10px 30px -10px ${currentMoodColor}40`
    };
  };

  return (
    <div className="space-y-6">
      {/* Header & Mood Spectrum Card */}
      <div
        className="rounded-3xl p-6 sm:p-8 text-white transition-all duration-700 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, #0f172a 0%, ${currentMoodColor}dd 100%)`
        }}
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              DUYGU & RUH HALİNE DUYARLI AKILLI ASİSTAN
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif tracking-tight">
              Yapay Zeka ile Birebir Rehberlik & Öğrenme Sohbeti
            </h1>
            <p className="text-white/90 text-xs sm:text-sm mt-1">
              Yapay zeka mesajlarındaki duygu durumunu (mutlu, üzgün, kızgın, endişeli, motive vb.) analiz eder, buna göre şefkatli ve destekleyici bir tonla yanıt verir.
            </p>
          </div>

          {/* Current Detected Mood Gauge */}
          <div className="bg-black/30 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex items-center gap-4 shrink-0 shadow-lg">
            <div className="text-4xl animate-bounce">{currentMoodEmoji}</div>
            <div>
              <span className="text-[11px] font-bold text-white/75 uppercase tracking-wider block">
                Algılanan Ruh Hali
              </span>
              <span className="text-lg font-black text-white capitalize">{currentMood}</span>
              <p className="text-[11px] text-white/80 max-w-[180px] truncate">{encouragement}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mood Color Guide Explanation Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200 text-xs shadow-2xs">
        <span className="font-bold text-slate-700 flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-blue-600" />
          Ruh Hali Renk Spektrumu:
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Çok Mutlu / Neşeli (Yeşil)
          </span>
          <span className="flex items-center gap-1 font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Kızgın / Öfkeli (Kırmızı)
          </span>
          <span className="flex items-center gap-1 font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Üzgün / Durgun (Mavi)
          </span>
          <span className="flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Endişeli / Kaygılı (Turuncu)
          </span>
          <span className="flex items-center gap-1 font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Heyecanlı / Motive (Mor)
          </span>
        </div>
      </div>

      {/* Chat Area Container */}
      <div
        className="bg-white rounded-3xl border-2 shadow-md flex flex-col h-[560px] overflow-hidden transition-all duration-500"
        style={getMoodBackgroundStyle()}
      >
        {/* Messages Scroll Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gradient-to-b from-slate-50/50 to-white">
          {messages.map((msg) => {
            const isMe = msg.sender === "user";

            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${isMe ? "justify-end" : "justify-start"}`}
              >
                {!isMe && (
                  <div
                    className="w-9 h-9 rounded-2xl flex items-center justify-center text-white shadow-sm shrink-0 font-bold text-xs"
                    style={{ backgroundColor: msg.moodColor || "#3b82f6" }}
                  >
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div className={`max-w-[80%] sm:max-w-[70%] space-y-1`}>
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isMe
                        ? "bg-slate-900 text-white rounded-br-xs"
                        : "bg-slate-100 text-slate-900 border border-slate-200/80 rounded-bl-xs shadow-2xs"
                    }`}
                    style={
                      !isMe && msg.moodColor
                        ? {
                            borderLeft: `4px solid ${msg.moodColor}`,
                            backgroundColor: `${msg.moodColor}0a`
                          }
                        : {}
                    }
                  >
                    {!isMe && msg.mood && (
                      <div className="flex items-center gap-1.5 text-[11px] font-bold pb-1.5 mb-1.5 border-b border-slate-200/60" style={{ color: msg.moodColor }}>
                        <span>{msg.moodEmoji}</span>
                        <span className="capitalize">Ruh Hali: {msg.mood}</span>
                      </div>
                    )}

                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>

                  <div className={`text-[10px] text-slate-400 px-1 ${isMe ? "text-right" : "text-left"}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {isMe && (
                  <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    {currentUser.name[0]}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs p-3 bg-slate-50 rounded-2xl w-fit border border-slate-200">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span>Yapay zeka ruh halini analiz edip en doğru yanıtı hazırlıyor...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input Box */}
        <form onSubmit={handleSendMessage} className="p-3 sm:p-4 bg-white border-t border-slate-100 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Düşüncelerini, günün nasıl geçtiğini veya bir sorunu yaz..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:bg-white focus:outline-slate-800 transition-all font-medium"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-slate-900 hover:bg-slate-800 text-white p-3.5 rounded-2xl transition-all shadow-md hover:shadow-lg disabled:opacity-50 cursor-pointer shrink-0"
            style={{ backgroundColor: currentMoodColor }}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
