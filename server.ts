import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Helper to get GoogleGenAI client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 1. TÜBİTAK 2204A/B & TEKNOFEST Generator + Uniqueness + Referee
app.post("/api/gemini/tubitak", async (req, res) => {
  try {
    const { projectType, category, title, summary, targetAudience, problemStatement } = req.body;
    const ai = getGeminiClient();
    
    if (!ai) {
      return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });
    }

    const prompt = `Sen Türkiye'nin en deneyimli TÜBİTAK (2204-A Lise / 2204-B Ortaokul) ve TEKNOFEST baş jüri üyesi ve proje danışmanısın.
Kullanıcı şu proje bilgilerini girdi:
- Proje Türü: ${projectType || "TÜBİTAK 2204-A"}
- Alan / Kategori: ${category || "Yazılım / Yapay Zeka"}
- Proje Başlığı: ${title || "Belirtilmemiş"}
- Proje Özeti / Fikir: ${summary || "Belirtilmemiş"}
- Hedef Kitle: ${targetAudience || "Öğrenciler / Genel"}
- Problem Tanımı: ${problemStatement || "Belirtilmemiş"}

Lütfen şu 4 ana başlığı kapsayan eksiksiz, profesyonel, detaylı bir JSON formatında çıktı üret:
1. "projectDetails": {
     "formalTitle": "Çarpıcı ve akademik proje adı",
     "abstract": "Detaylı proje özeti (Amaç, Kapsam, Yöntem)",
     "purposeAndGoals": ["Madde madde amaçlar"],
     "methodology": "Adım adım bilimsel yöntem, veri toplama ve uygulama süreçleri",
     "expectedOutputs": "Somut çıktılar, prototip ve kazanımlar",
     "literatureContext": "Literatürdeki yeri ve mevcut çözümlerden farkı",
     "workPackages": [{"name": "İş Paketi 1", "duration": "4 Hafta", "description": "Açıklama"}]
   }
2. "uniquenessAnalysis": {
     "originalityScore": 88, // 0-100 arası sayı
     "status": "Yüksek Özgünlük" / "Orta Özgünlük" / "Geliştirilmeli",
     "similarProjectsReview": "Mevcut literatür, TEKNOFEST ve TÜBİTAK arşivlerindeki benzer çalışmaların analizi",
     "differentiators": ["Bu projeyi diğerlerinden ayıran en can alıcı 3-4 benzersiz nokta"],
     "patentAndAcademicRisk": "Patent veya intihal riski değerlendirmesi"
   }
3. "ideaEnhancement": {
     "innovationTips": ["Projeyi bir üst seviyeye taşıyacak inovatif öneriler"],
     "technologyStackSuggestions": ["Önerilen modern teknolojiler, sensörler, algoritmalar"],
     "interdisciplinaryLinks": ["Farklı disiplinlerle (örn. Matematik, Biyoloji) entegrasyon fikirleri"]
   }
4. "refereeEvaluation": {
     "totalScore": 92, // 100 üzerinden
     "rubrics": [
       {"criterion": "Özgün Değer ve Yenilikçi Yönü", "score": 23, "maxScore": 25, "feedback": "Detaylı geri bildirim"},
       {"criterion": "Yöntem ve Uygulanabilirlik", "score": 22, "maxScore": 25, "feedback": "Detaylı geri bildirim"},
       {"criterion": "Proje Yönetimi ve İş Takvimi", "score": 24, "maxScore": 25, "feedback": "Detaylı geri bildirim"},
       {"criterion": "Yaygın Etki ve Katma Değer", "score": 23, "maxScore": 25, "feedback": "Detaylı geri bildirim"}
     ],
     "strengths": ["Jürinin en çok beğendiği güçlü yönler"],
     "weaknessesAndRecommendations": ["Eksik veya geliştirilmesi şart olan yönler ve çözüm yolları"],
     "finalVerdict": "Kabul Edilebilir / Bölge Sergisine Aday / Geliştirildikten Sonra Başvurulmalı"
   }

Yanıtı SADECE geçerli JSON olarak ver, hiçbir markdown kod bloğu dışı metin ekleme.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("TÜBİTAK API Error:", error);
    res.status(500).json({ error: error.message || "TÜBİTAK analizi oluşturulamadı." });
  }
});

// 2. Erasmus+ Project Generator + Uniqueness + Evaluator
app.post("/api/gemini/erasmus", async (req, res) => {
  try {
    const { actionType, field, title, mainGoal, targetGroup, partnerCountries } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const prompt = `Sen Avrupa Birliği Erasmus+ (KA122, KA210, KA220 vb.) kıdemli proje değerlendiricisi ve uzman yazarı olarak görev yapıyorsun.
Proje Bilgileri:
- Eylem Türü: ${actionType || "KA210 - Küçük Ölçekli Ortaklıklar"}
- Alan: ${field || "Okul Eğitimi / Mesleki Eğitim"}
- Proje Başlığı: ${title || "Belirtilmemiş"}
- Temel Amaç ve İhtiyaç: ${mainGoal || "Belirtilmemiş"}
- Hedef Kitle: ${targetGroup || "Öğrenciler ve Öğretmenler"}
- Ortak Ülkeler: ${partnerCountries || "Türkiye, İtalya, İspanya, Almanya"}

Lütfen şu 4 ana başlığı içeren eksiksiz bir JSON döndür:
1. "erasmusProposal": {
     "englishTitle": "Akademik İngilizce Başlık ve Akronim",
     "projectSummaryTr": "Türkçe proje özeti",
     "projectSummaryEn": "English project summary",
     "europeanAddedValue": "Avrupa Katma Değeri ve AB Öncelikleriyle (Dijitalleşme, Yeşil Dönüşüm, Kapsayıcılık) uyumu",
     "objectivesAndNeeds": ["Somut hedefler"],
     "activities": [{"title": "LTTA / Faaliyet 1", "location": "İtalya", "duration": "5 Gün", "description": "Detaylı içerik"}],
     "impactAndDissemination": "Beklenen etki ve yaygınlaştırma stratejisi"
   }
2. "uniquenessAnalysis": {
     "originalityScore": 85,
     "status": "Yüksek / Orta / Düşük",
     "euRelevance": "Erasmus+ 2021-2027 öncelikleriyle örtüşme derecesi",
     "similarEuProjects": "Daha önce fonlanmış Erasmus+ projeleriyle benzerlik ve farklar"
   }
3. "ideaEnhancement": {
     "innovationTips": ["Projeyi komisyon gözünde öne çıkaracak inovatif metodolojiler"],
     "inclusionStrategy": "Özel ihtiyaçları veya dezavantajlı katılımcıları dahil etme stratejisi",
     "sustainabilityPlan": "Proje bittikten sonra sonuçların yaşatılması planı"
   }
4. "evaluatorReview": {
     "overallScore": 91,
     "criteriaScores": [
       {"criterion": "Projenin İlgililiği (Relevance)", "score": 28, "maxScore": 30, "feedback": "..."},
       {"criterion": "Proje Tasarımı ve Uygulama Kalitesi (Quality of Design)", "score": 18, "maxScore": 20, "feedback": "..."},
       {"criterion": "Ortaklık ve İşbirliği Düzenlemelerinin Kalitesi", "score": 18, "maxScore": 20, "feedback": "..."},
       {"criterion": "Etki ve Yaygınlaştırma (Impact)", "score": 27, "maxScore": 30, "feedback": "..."}
     ],
     "strengths": ["Güçlü yönler"],
     "recommendations": ["Hibe alma şansını %99'a çıkaracak tavsiyeler"],
     "conclusion": "Hibe Almaya Çok Uygun / Revizyon Gerekli"
   }

SADECE geçerli JSON formatında dön.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Erasmus API Error:", error);
    res.status(500).json({ error: error.message || "Erasmus projesi oluşturulamadı." });
  }
});

// 3. 5,6,7,8. Sınıf Ders Planı, Etkileşimli Aktiviteler, Oyunlar & Çalışma Kağıdı
app.post("/api/gemini/lesson-plan", async (req, res) => {
  try {
    const { gradeLevel, subject, topic, includeWorksheet, additionalNotes } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const prompt = `Sen MEB müfredatına son derece hakim, yaratıcı ve pedagojik formasyona sahip uzman bir öğretmen ve eğitim teknolojileri uzmanısın.
Bilgiler:
- Sınıf Düzeyi: ${gradeLevel || "7"}. Sınıf
- Ders: ${subject || "Fen Bilimleri"}
- Konu: ${topic || "Hücre ve Organeller"}
- Çalışma Kağıdı İstendi mi: ${includeWorksheet ? "Evet" : "Hayır"}
- Ek Notlar / Dosya İçeriği: ${additionalNotes || "Yok"}

Lütfen şu formatta JSON döndür:
{
  "lessonHeader": {
    "title": "Ders Adı ve Konu",
    "grade": "${gradeLevel || "7"}. Sınıf",
    "duration": "40 + 40 Dakika (2 Ders Saati)",
    "learningOutcomes": ["Kazanım 1 (MEB kodlu)", "Kazanım 2"],
    "materials": ["Kullanılacak materyaller"]
  },
  "interactiveActivities": [
    {
      "name": "Etkinlik Adı (örn: Dijital Kaşifler İstasyonu)",
      "type": "Grup Çalışması / Bireysel / İstasyon Tekniği",
      "duration": "15 Dk",
      "stepByStepGuide": "Öğretmen ve öğrencilerin yapacağı adım adım yönergeler",
      "expectedStudentOutcome": "Öğrenci ne kazanacak?"
    }
  ],
  "classroomGames": [
    {
      "gameName": "Eğitsel Oyun Adı (Örn: Bilgi Çarkı / Hızlı Cevap Tabusu)",
      "gameRules": "Oyunun kuralları ve puanlama sistemi",
      "gameQuestionsOrCards": ["Örnek soru / ipucu kartı 1", "Örnek soru / ipucu kartı 2", "Örnek soru 3"],
      "rewardIdea": "Tebrik / rozet fikri"
    }
  ],
  "lessonPlan5E": {
    "giris_Engage": "Öğrencilerin dikkatini çekecek can alıcı soru veya video/görsel senaryosu",
    "kesfetme_Explore": "Öğrencilerin deney yapacağı veya araştıracağı aşama",
    "aciklama_Explain": "Kavramların tanımlandığı ve öğretmen rehberliğindeki aşama",
    "derinlestirme_Elaborate": "Günlük hayatla bağlantı ve problem çözme",
    "degerlendirme_Evaluate": "Biçimlendirici değerlendirme teknikleri"
  },
  "worksheet": {
    "title": "Konu Pekiştirme Çalışma Kağıdı",
    "instructions": "Öğrenci yönergesi",
    "sections": [
      {
        "sectionTitle": "Bölüm A: Doğru / Yanlış & Boşluk Doldurma",
        "questions": ["1. Soru...", "2. Soru..."]
      },
      {
        "sectionTitle": "Bölüm B: Eşleştirme ve Kavram Haritası",
        "questions": ["Eşleştirme maddeleri..."]
      },
      {
        "sectionTitle": "Bölüm C: Çoktan Seçmeli ve Beceri Temelli Sorular",
        "questions": ["1. Yeni nesil soru metni ve şıklar..."]
      }
    ],
    "answerKey": "Öğretmen için cevap anahtarı"
  }
}
SADECE JSON döndür.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Lesson Plan API Error:", error);
    res.status(500).json({ error: error.message || "Ders planı oluşturulamadı." });
  }
});

// 6. Assignment AI Grading & Feedback
app.post("/api/gemini/grade-assignment", async (req, res) => {
  try {
    const { homeworkTitle, homeworkTopic, rubric, studentSubmission, studentName } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const prompt = `Sen adil, yapıcı ve teşvik edici bir öğretmen ve AI değerlendiricisisin.
Ödev Bilgileri:
- Ödev Başlığı: ${homeworkTitle}
- Konu / Açıklama: ${homeworkTopic}
- Değerlendirme Kriterleri / Rubrik: ${rubric || "Genel doğruluk, anlatım dili, kavrayış ve özgünlük"}
- Öğrenci Adı: ${studentName || "Öğrenci"}
- Öğrencinin Teslim Ettiği Cevap / Metin:
"""
${studentSubmission}
"""

Lütfen bu ödevi ayrıntılı olarak incele ve şu JSON formatında puanla:
{
  "score": 85, // 0-100 arası tam sayı puan
  "gradeLabel": "Çok İyi / Başarılı / Geliştirilmeli / Mükemmel",
  "summaryFeedback": "Öğrenciye hitap eden 2-3 cümlelik yapıcı ve motive edici genel değerlendirme",
  "criteriaEvaluations": [
    {
      "criterion": "Kriter 1 Adı",
      "scoreGiven": 25,
      "maxScore": 30,
      "comment": "Neden bu puan verildi?"
    }
  ],
  "strengths": ["Öğrencinin çok iyi yaptığı 2-3 nokta"],
  "missingPoints": ["Eksik veya geliştirilmesi gereken 2-3 nokta"],
  "recommendationsForStudent": ["Gelecek ödevler için somut çalışma tavsiyesi"],
  "suggestedNextTopic": "Öğrencinin pekiştirmesi gereken bir sonraki kavram"
}

SADECE JSON döndür.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Grading API Error:", error);
    res.status(500).json({ error: error.message || "Ödev değerlendirilemedi." });
  }
});

// 7. Literature & Academic Research Search with Turkish Summaries
app.post("/api/gemini/literature-search", async (req, res) => {
  try {
    const { query, language, field } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const prompt = `Kullanıcı araştırma konusu veya makale istemi girdi:
"${query}"
Alan: ${field || "Genel Bilim / Eğitim / Mühendislik"}

Lütfen bu konuyla ilgili en güncel, saygın ve kritik öneme sahip 5 akademik makale/literatür taraması hazırla.
Her makale için gerçekçi veya mevcut akademik kaynak bağlantıları (Google Scholar, DergiPark, arXiv, IEEE, Springer, PubMed, TÜBİTAK ULAKBİM gibi arama/erişim linkleri) üret ve her birinin kapsamlı TÜRKÇE ÖZETİNİ hazırla.

JSON formatında döndür:
{
  "searchQuery": "${query}",
  "totalResultsFound": 5,
  "academicOverview": "Konuyla ilgili literatürdeki genel eğilim ve durum özeti (3-4 cümle)",
  "papers": [
    {
      "title": "Makale Tam Başlığı",
      "authors": "Yazar Adları (Yıl)",
      "journalOrSource": "Dergi / Konferans Adı (örn. DergiPark / IEEE / Springer)",
      "url": "https://scholar.google.com/scholar?q=...", // Tıklanabilir geçerli web linki
      "turkishSummary": "Makalenin Türkçe detaylı özeti (Amaç, Kullanılan Metodoloji, Önemli Bulgular ve Sonuç)",
      "keyContributions": ["Temel katkı 1", "Temel katkı 2"],
      "relevanceScore": "95%",
      "tags": ["Yapay Zeka", "Eğitim"]
    }
  ],
  "suggestedResearchKeywords": ["Literatürü derinleştirmek için 4 adet arama terimi"]
}

SADECE JSON döndür.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Literature API Error:", error);
    res.status(500).json({ error: error.message || "Literatür taraması yapılamadı." });
  }
});

// 9. Curriculum Outcome Worksheets (Easy/Medium/Hard) & Teacher Daily Document Evaluation
app.post("/api/gemini/worksheet", async (req, res) => {
  try {
    const { mode, outcome, difficulty, subject, grade, documentText, documentType } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    if (mode === "evaluate_document") {
      const prompt = `Sen MEB Maarif Müfettişi ve Kıdemli Okul Zümre Başkanısın.
Öğretmen şu günlük evrakı / ders planını / zümre tutanağını yükledi:
Evrak Türü: ${documentType || "Günlük Plan / Zümre Tutanağı"}
İçerik:
"""
${documentText}
"""

Lütfen evrakı mevzuata, pedagojik ilkelere, MEB kazanımlarına uygunluk açısından değerlendir.
JSON döndür:
{
  "complianceScore": 92, // 100 üzerinden
  "documentSummary": "Evrakın özeti",
  "positiveAspects": ["Mevzuata ve pedagojiye uygun güçlü yönler"],
  "deficiencies": ["Eksik veya güncellenmesi gereken hususlar"],
  "inspectorRecommendations": ["Müfettiş tavsiyeleri ve iyileştirme adımları"],
  "officialApprovalStatus": "Uygun / Düzeltme İle Uygun / Yeniden Düzenlenmeli"
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });
      return res.json(JSON.parse(response.text || "{}"));
    } else {
      // Generate worksheet by difficulty
      const prompt = `Öğretmen için ders kazanımlarına tam uyumlu çalışma kağıdı üret:
- Ders: ${subject || "Matematik"}
- Sınıf: ${grade || "8"}. Sınıf
- Kazanım / Konu: ${outcome || "Üslü İfadeler"}
- Zorluk Düzeyi: ${difficulty || "Orta"} (Kolay: Kavrama ve temel tanım, Orta: Uygulama ve pekiştirme, Zor: Beceri temelli LGS/YKS tarzı yeni nesil problem)

JSON döndür:
{
  "worksheetTitle": "${subject} - ${grade}. Sınıf Çalışma Kağıdı (${difficulty})",
  "outcome": "${outcome}",
  "difficulty": "${difficulty}",
  "estimatedTime": "30 Dakika",
  "questions": [
    {
      "qNumber": 1,
      "type": "Klasik / Çoktan Seçmeli / Yeni Nesil",
      "question": "Soru metni...",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."], // Varsa
      "hint": "Öğrenciye takıldığında verilebilecek ipucu",
      "solution": "Adım adım çözüm",
      "correctAnswer": "A veya Çözüm sonucu"
    }
  ],
  "teacherNotes": "Öğretmenin dikkat etmesi gereken kritik kavram yanılgıları"
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });
      return res.json(JSON.parse(response.text || "{}"));
    }
  } catch (error: any) {
    console.error("Worksheet API Error:", error);
    res.status(500).json({ error: error.message || "İşlem başarısız." });
  }
});

// 10 & 17. Adaptive Student Chat, Level Diagnosis, Resource Recommendations & Mood Tracking
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, studentInfo } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const conversationHistory = (messages || []).map((m: any) => `${m.sender === "student" ? "Öğrenci" : "Rehber Asistan"}: ${m.text}`).join("\n");

    const prompt = `Sen öğrencilere arkadaş canlısı, son derece zeki, sabırlı ve destekleyici bir "Sokratik Öğrenme Rehberisin".
Öğrencinin girdiği mesajları dikkatle analiz et:
1. Öğrencinin anlama ve bilişsel seviyesini tahmin et (örn. 6. Sınıf Başlangıç Seviyesi, 8. Sınıf İleri Seviye, Meraklı Araştırmacı vb.).
2. Öğrencinin konuşmadaki ruh halini ve duygusal durumunu analiz et (örn. Heyecanlı, Kaygılı/Stresli, Yorulmuş, Motive, Kararsız, Mutlu).
3. Öğrenciye onun seviyesine ve duygusal tonuna uygun, sıcak ve ilgi çekici bir yanıt ver. Direkt cevapları vermek yerine düşündür ve rehberlik et.
4. Öğrenciye özel 2-3 adet gelişim içeriği/etkinlik veya kaynak öner.

Öğrenci Profil Bilgisi: ${JSON.stringify(studentInfo || {})}
Sohbet Geçmişi:
${conversationHistory}

Lütfen şu formatta JSON döndür:
{
  "reply": "Öğrenciye vereceğin sıcak, seviyesine uygun Türkçe yanıt",
  "diagnosedLevel": "Öğrencinin tahmin edilen seviyesi (örn. 7. Sınıf Orta-İleri Düzey)",
  "detectedMood": {
    "mood": "Motive / Kaygılı / Yorgun / Meraklı / Mutlu / Sıkılmış",
    "intensity": "Yüksek / Orta / Düşük",
    "sentimentScore": 85, // 0 (aşırı negatif/üzgün) ile 100 (çok pozitif) arası
    "alertForTeacher": false, // Eğer aşırı kaygı, tükenmişlik veya olumsuzluk varsa true yap
    "teacherNote": "Öğretmen için 1 cümlelik duygu durumu gözlem notu"
  },
  "recommendedContent": [
    {
      "title": "Önerilen Konu / Alıştırma",
      "type": "Etkileşimli Simülasyon / Soru Çözümü / Hızlı Okuma / Mini Oyun",
      "reason": "Neden bu önerildi?"
    }
  ]
}

SADECE JSON döndür.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Chat API Error:", error);
    res.status(500).json({ error: error.message || "Sohbet yanıtı oluşturulamadı." });
  }
});

// 12. Step-by-Step Question Solver (Student) & Bulk Optical Exam Grading (Teacher)
app.post("/api/gemini/solve-question", async (req, res) => {
  try {
    const { questionText, subject, gradeLevel, imageBase64 } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    let contents: any = "";
    const promptText = `Sen uzman bir branş öğretmenisin. Öğrencinin sorduğu şu soruyu adım adım, pedagojik olarak, formülleri ve mantığı açıkça izah ederek çöz:
Ders: ${subject || "Genel"}
Sınıf Seviyesi: ${gradeLevel || "8. Sınıf"}
Soru Metni:
"""
${questionText || "Görseldeki soruyu çöz"}
"""

JSON döndür:
{
  "questionSubject": "Sorunun ait olduğu ana konu ve alt kazanım",
  "difficulty": "Kolay / Orta / Zor",
  "stepByStepSolution": [
    {"stepNumber": 1, "title": "Verilenlerin Tespiti ve Analiz", "explanation": "..."},
    {"stepNumber": 2, "title": "Uygulanacak Kural / Formül", "explanation": "..."},
    {"stepNumber": 3, "title": "İşlem ve Sonuca Ulaşma", "explanation": "..."}
  ],
  "finalAnswer": "Doğru seçenek veya nihai sayısal/kavramsal cevap",
  "keyTakeaway": "Öğrencinin bu sorudan çıkarması gereken altın kural veya püf noktası",
  "similarPracticeQuestion": "Öğrencinin kendini test etmesi için benzer 1 pratik soru ve cevabı"
}`;

    if (imageBase64) {
      const mimeType = imageBase64.startsWith("data:image/jpeg") ? "image/jpeg" : "image/png";
      const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      contents = {
        parts: [
          { inlineData: { mimeType, data: base64Data } },
          { text: promptText }
        ]
      };
    } else {
      contents = promptText;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Solve Question API Error:", error);
    res.status(500).json({ error: error.message || "Soru çözülemedi." });
  }
});

// 12. Bulk Exam Optical / Key Reader & Class Analytics
app.post("/api/gemini/optical-exam-grade", async (req, res) => {
  try {
    const { answerKey, studentSheets, examTitle } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    const prompt = `Sen gelişmiş bir optik sınav okuyucu ve ölçme-değerlendirme uzmanısın.
Sınav: ${examTitle || "Dönem Değerlendirme Sınavı"}
Cevap Anahtarı:
${JSON.stringify(answerKey)}

Öğrenci Kağıtları / Cevapları:
${JSON.stringify(studentSheets)}

Lütfen tüm öğrencilerin sınav kağıtlarını oku, doğruları/yanlışları/boşları hesapla, 100 üzerinden notlandır ve sınıf geneli başarı analizini oluştur.
JSON formatında döndür:
{
  "examSummary": {
    "totalStudents": 0,
    "classAverage": 0,
    "highestScore": 0,
    "lowestScore": 0,
    "passingRate": "85%"
  },
  "gradedStudents": [
    {
      "studentName": "Öğrenci Adı",
      "studentNo": "101",
      "correctCount": 18,
      "wrongCount": 2,
      "emptyCount": 0,
      "score": 90,
      "wrongQuestions": [4, 12],
      "performanceLabel": "Üstün Başarı / İyi / Orta / Zayıf"
    }
  ],
  "questionAnalysis": [
    {
      "qNumber": 1,
      "correctRate": "92%",
      "mostConfusedOption": "C",
      "topic": "Kazanım Konusu",
      "needsRevision": false
    }
  ],
  "teacherRecommendations": ["Sınıfta en çok hata yapılan konular ve tekrar önerileri"]
}

SADECE JSON döndür.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("Optical Exam Grade API Error:", error);
    res.status(500).json({ error: error.message || "Sınav okunamadı." });
  }
});

// 15. Weekly Exam Generator & Student Diagnostic Feedback
app.post("/api/gemini/weekly-exam", async (req, res) => {
  try {
    const { action, topic, questionCount, durationMinutes, studentAnswers, examData, studentName } = req.body;
    const ai = getGeminiClient();
    if (!ai) return res.status(500).json({ error: "GEMINI_API_KEY yapılandırılmamış." });

    if (action === "create_exam") {
      const prompt = `Öğretmen haftalık sınav oluşturmak istiyor:
- Konu / Dosya İçeriği: ${topic || "Haftalık MEB Kazanımları"}
- Soru Sayısı: ${questionCount || 10}
- Süre: ${durationMinutes || 20} Dakika

Lütfen kaliteli, ölçücü, çoktan seçmeli (A, B, C, D) haftalık sınav soruları üret.
JSON formatı:
{
  "title": "Haftalık Kazanım Değerlendirme Sınavı",
  "topic": "${topic}",
  "questionCount": ${questionCount || 10},
  "durationMinutes": ${durationMinutes || 20},
  "questions": [
    {
      "id": 1,
      "questionText": "Soru metni...",
      "options": [
        {"key": "A", "text": "..."},
        {"key": "B", "text": "..."},
        {"key": "C", "text": "..."},
        {"key": "D", "text": "..."}
      ],
      "correctKey": "A",
      "topicOutcome": "Kazanım Adı (örn: Cümlede Anlam / Üslü Sayılar)",
      "explanation": "Doğru cevabın izahı"
    }
  ]
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });
      return res.json(JSON.parse(response.text || "{}"));
    } else if (action === "diagnose_result") {
      // Diagnose student submission
      const prompt = `Öğrenci haftalık sınavı tamamladı.
Öğrenci: ${studentName || "Öğrenci"}
Sınav Soruları ve Doğru Cevaplar:
${JSON.stringify(examData)}

Öğrencinin Verdiği Cevaplar:
${JSON.stringify(studentAnswers)}

Lütfen sınavı değerlendir, yanlış yapılan soruların hangi eksik kazanımlara dayandığını analiz et ve öğretmene gönderilecek teşhis bildirim raporunu hazırla.
JSON formatı:
{
  "score": 80,
  "correctCount": 8,
  "wrongCount": 2,
  "timeSpent": "14 Dk",
  "diagnosedDeficiencies": [
    {
      "topicOutcome": "Eksik Kazanım Adı",
      "questionNumber": 3,
      "studentMistakeAnalysis": "Öğrencinin yaptığı kavram yanılgısı veya hata nedeni",
      "remedialAction": "Öğrencinin bu eksiği kapatması için yapması gereken özel çalışma"
    }
  ],
  "teacherReportNotification": {
    "title": "${studentName} - Haftalık Sınav Sonuç ve Eksik Analizi Raporu",
    "summary": "Öğretmene hitaben özet rapor metni",
    "urgency": "Normal / Dikkat Edilmeli / Acil Destek Gerekli",
    "recommendedIntervention": "Öğretmenin sınıfta veya birebirde uygulayabileceği pedagojik müdahale"
  }
}`;
      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });
      return res.json(JSON.parse(response.text || "{}"));
    }
  } catch (error: any) {
    console.error("Weekly Exam API Error:", error);
    res.status(500).json({ error: error.message || "Haftalık sınav işlemi başarısız." });
  }
});

// Vite middleware integration
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Eğitim & Proje Yönetim Sistemi sunucusu hazır: http://0.0.0.0:${PORT}`);
  });
}

start();
