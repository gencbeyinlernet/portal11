import { MotivationalQuote, StudentRecord, InternshipRecord, HomeworkAssignment, CalendarEvent, WeeklyExamItem } from "../types";

export const MOTIVATIONAL_QUOTES: MotivationalQuote[] = [
  {
    quote: "Gelecek, hayallerinin güzelliğine inananlarındır.",
    author: "Eleanor Roosevelt",
    emoji: "🚀",
    category: "Gelişim & Vizyon"
  },
  {
    quote: "Hayatta en hakiki mürşit ilimdir, fendir.",
    author: "Mustafa Kemal Atatürk",
    emoji: "🌟",
    category: "Bilim & Akıl"
  },
  {
    quote: "Büyük başarılar, küçük adımların her gün kararlılıkla tekrarlanmasıyla doğar.",
    author: "Robert Collier",
    emoji: "🎯",
    category: "Azim & Çalışma"
  },
  {
    quote: "Bugün öğrendiğin her yeni bilgi, yarın kuracağın dünyanın yapı taşıdır.",
    author: "Eğitim Rehberi",
    emoji: "💡",
    category: "Öğrenme Aşkı"
  },
  {
    quote: "Zorluklar seni yıldırmasın; elmas, en yüksek basınca dayandığı için parlar!",
    author: "Anonim",
    emoji: "💎",
    category: "Motivasyon"
  },
  {
    quote: "Bilginin efendisi olmak için çalışmanın uşağı olmak gerekir.",
    author: "Honoré de Balzac",
    emoji: "📚",
    category: "Disiplin"
  },
  {
    quote: "Yarın bambaşka bir sen olabilirsin; bugünkü emeğine güven ve başla!",
    author: "Gelişim Notları",
    emoji: "🔥",
    category: "Cesaret"
  }
];

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "std-1",
    studentNo: "101",
    name: "Ahmet",
    surname: "Yılmaz",
    gradeLevel: "8",
    branch: "A",
    parentContact: "0532 111 2233",
    absenceDays: 2,
    absenceDates: ["2026-03-10", "2026-04-12"],
    performanceScores: [
      { term: "1. Dönem", score: 92, topic: "TÜBİTAK Fen Deneyi & Sunum", date: "2026-01-15" },
      { term: "2. Dönem", score: 88, topic: "Matematik Problem Çözüm Becerisi", date: "2026-04-20" }
    ],
    behaviorNotes: [
      { id: "b1", date: "2026-03-15", note: "Ders içi katılımı ve grup çalışması liderliği takdir edildi.", type: "positive" }
    ]
  },
  {
    id: "std-2",
    studentNo: "102",
    name: "Zeynep",
    surname: "Kaya",
    gradeLevel: "8",
    branch: "A",
    parentContact: "0544 222 3344",
    absenceDays: 1,
    absenceDates: ["2026-02-18"],
    performanceScores: [
      { term: "1. Dönem", score: 96, topic: "Robotik Kodlama Projesi", date: "2026-01-18" },
      { term: "2. Dönem", score: 95, topic: "LGS Deneme Performansı", date: "2026-04-25" }
    ],
    behaviorNotes: [
      { id: "b2", date: "2026-02-20", note: "Arkadaşlarına derslerde yardımsever ve örnek bir öğrenci.", type: "positive" }
    ]
  },
  {
    id: "std-3",
    studentNo: "103",
    name: "Mehmet",
    surname: "Demir",
    gradeLevel: "7",
    branch: "B",
    parentContact: "0555 333 4455",
    absenceDays: 4,
    absenceDates: ["2026-01-12", "2026-02-05", "2026-03-18", "2026-04-02"],
    performanceScores: [
      { term: "1. Dönem", score: 78, topic: "Sosyal Bilgiler Tarih Posteri", date: "2026-01-10" },
      { term: "2. Dönem", score: 82, topic: "Türkçe Kitap İncelemesi", date: "2026-04-14" }
    ],
    behaviorNotes: [
      { id: "b3", date: "2026-03-01", note: "Ödev teslimlerinde daha dikkatli olması rica edildi.", type: "improvement" }
    ]
  },
  {
    id: "std-4",
    studentNo: "104",
    name: "Elif",
    surname: "Çelik",
    gradeLevel: "6",
    branch: "C",
    parentContact: "0505 444 5566",
    absenceDays: 0,
    absenceDates: [],
    performanceScores: [
      { term: "1. Dönem", score: 98, topic: "Fen Bilimleri Hücre Modeli", date: "2026-01-20" },
      { term: "2. Dönem", score: 100, topic: "İngilizce Diyalog Canlandırma", date: "2026-04-18" }
    ],
    behaviorNotes: [
      { id: "b4", date: "2026-04-05", note: "Sorumluluk bilinci çok yüksek ve sınıf temsilcisi.", type: "positive" }
    ]
  },
  {
    id: "std-5",
    studentNo: "105",
    name: "Emre",
    surname: "Şahin",
    gradeLevel: "5",
    branch: "A",
    parentContact: "0533 555 6677",
    absenceDays: 3,
    absenceDates: ["2026-02-14", "2026-03-22", "2026-04-10"],
    performanceScores: [
      { term: "1. Dönem", score: 85, topic: "Bilişim Teknolojileri Scratch Oyunu", date: "2026-01-14" }
    ],
    behaviorNotes: [
      { id: "b5", date: "2026-02-15", note: "Bilgisayar dersinde çok hevesli ve pratik zekalı.", type: "positive" }
    ]
  }
];

// Generates 20 sample vocational students and 20 sample internship companies
export function generate20VocationalStudentsAndCompanies(): InternshipRecord[] {
  const names = [
    "Barış Alper", "Cemre Yıldız", "Doruk Özkan", "Ece Aydın", "Furkan Koç",
    "Gizem Arslan", "Hakan Güler", "İrem Aksoy", "Kaan Öztürk", "Leyla Doğan",
    "Mert Sönmez", "Nisa Polat", "Oğuzhan Kurt", "Pelin Erdem", "Rüzgar Çetin",
    "Selin Yalçın", "Taha Bulut", "Umut Keskin", "Yağmur Şen", "Zafer Karaca"
  ];

  const fields = [
    "Bilişim Teknolojileri (Yazılım & Ağ)",
    "Elektrik - Elektronik Teknolojisi",
    "Makine ve Tasarım Teknolojisi",
    "Endüstriyel Otomasyon Sistemleri",
    "Biyomedikal Cihaz Teknolojileri"
  ];

  const companies = [
    { name: "Aselsan Teknoloji ve Ar-Ge Merkezi", addr: "Teknopark Ankara Blok 4", mentor: "Engin Yılmaz", phone: "0312 592 1000" },
    { name: "Baykar Savunma ve Havacılık", addr: "Hadımköy İstanbul Tesisleri", mentor: "Serkan Taş", phone: "0212 867 0900" },
    { name: "Havelsan Yazılım ve Siber Güvenlik", addr: "ODTÜ Teknokent Binası", mentor: "Banu Korkmaz", phone: "0312 219 5780" },
    { name: "Roketsan Uydu ve Mekatronik Lab", addr: "Elmadağ Tesisleri Ankara", mentor: "Kemal Deniz", phone: "0312 860 5500" },
    { name: "TUSAŞ Türk Havacılık ve Uzay Sanayii", addr: "Kazan Ankara Yerleşkesi", mentor: "Derya Doğan", phone: "0312 811 1800" },
    { name: "Arçelik İnovasyon ve Akıllı Cihazlar", addr: "Çayırova Kocaeli Fabrikası", mentor: "Tolga Eren", phone: "0262 678 7000" },
    { name: "Vestel Beyaz Eşya ve Elektronik Ar-Ge", addr: "Manisa Organize Sanayi", mentor: "Gülşah Vural", phone: "0236 226 3000" },
    { name: "Turkcell Veri Merkezi ve Bulut Altyapı", addr: "Gebze Veri Üssü", mentor: "Onur Akın", phone: "0216 532 0000" },
    { name: "Vodafone Ağ ve Telekomünikasyon Lab", addr: "Maslak No 1 İstanbul", mentor: "Sinem Çelik", phone: "0212 367 0000" },
    { name: "Türk Telekom Siber Güvenlik Merkezi", addr: "Aydınlıkevler Ankara", mentor: "Murat Öz", phone: "0312 555 1111" },
    { name: "Siemens Türkiye Otomasyon Sistemleri", addr: "Kartal İstanbul Kampüsü", mentor: "Cihan Tezcan", phone: "0216 459 2000" },
    { name: "Bosch Rexroth Endüstriyel Çözümler", addr: "Bursa OSB 2. Cadde", mentor: "Ayşenur Kara", phone: "0224 270 3000" },
    { name: "Ford Otosan Robotik Üretim Hattı", addr: "Gölcük Kocaeli Fabrikası", mentor: "Ali Rıza Can", phone: "0262 435 5000" },
    { name: "Tofaş Türk Otomobil Fabrikası Ar-Ge", addr: "Yalova Yolu Bursa", mentor: "Burcu Aydın", phone: "0224 261 0350" },
    { name: "Kordsa Global Kompozit Teknolojileri", addr: "Teknopark İstanbul", mentor: "Ercan Şimşek", phone: "0216 300 1000" },
    { name: "Şişecam Dijital Dönüşüm Merkezi", addr: "Tuzla İstanbul", mentor: "Hande Yavuz", phone: "0850 206 5000" },
    { name: "Eczacıbaşı Bilişim ve Sistem Çözümleri", addr: "Levent İstanbul", mentor: "Volkan Er", phone: "0212 371 7000" },
    { name: "Softtech Dijital Bankacılık ve Fintek", addr: "İTÜ Arı Teknokent 3", mentor: "Melis Güneş", phone: "0212 365 4000" },
    { name: "Logo Yazılım ERP & Bulut Çözümleri", addr: "Gebze Bilişim Vadisi", mentor: "Koray Tunç", phone: "0262 679 8000" },
    { name: "Getir Teknoloji ve Lojistik Çözümleri", addr: "Etiler İstanbul", mentor: "Zehra Duman", phone: "0212 355 9000" }
  ];

  return names.map((name, i) => {
    const comp = companies[i % companies.length];
    const field = fields[i % fields.length];
    return {
      id: `intern-${i + 1}`,
      studentNo: `${300 + i + 1}`,
      studentName: name,
      vocationalField: field,
      companyName: comp.name,
      companyAddress: comp.addr,
      mentorName: comp.mentor,
      mentorPhone: comp.phone,
      weeklyChecklist: [
        {
          weekNumber: 1,
          dateRange: "1-5 Ekim 2026",
          occupationalSafetyDone: true,
          attendanceRate: 100,
          tasksCompletedRate: 95,
          mentorGrade: 95,
          coordinatorVisitDone: true,
          notes: "İş sağlığı ve güvenliği oryantasyonunu başarıyla tamamladı. Donanım ve sunucu odalarını tanıdı."
        },
        {
          weekNumber: 2,
          dateRange: "8-12 Ekim 2026",
          occupationalSafetyDone: true,
          attendanceRate: 100,
          tasksCompletedRate: 90,
          mentorGrade: 92,
          coordinatorVisitDone: false,
          notes: "Verilen teknik görevleri vaktinde teslim etti, mentoründen olumlu geri bildirim aldı."
        },
        {
          weekNumber: 3,
          dateRange: "15-19 Ekim 2026",
          occupationalSafetyDone: true,
          attendanceRate: 95,
          tasksCompletedRate: 88,
          mentorGrade: 90,
          coordinatorVisitDone: true,
          notes: "Haftalık staj defteri dolduruldu ve koordinatör öğretmen tarafından imzalandı."
        }
      ]
    };
  });
}

export const INITIAL_HOMEWORKS: HomeworkAssignment[] = [
  {
    id: "hw-1",
    title: "Yapay Zeka ve Makine Öğrenmesi Temel İlkeleri",
    topic: "Yapay zekanın günlük hayattaki kullanım alanları, etik boyutları ve eğitimdeki rolü hakkında 300-500 kelimelik özgün bir araştırma metni hazırlayınız.",
    subject: "Bilişim Teknolojileri & Yapay Zeka",
    gradeLevel: "8. Sınıf",
    assignedDate: "2026-04-10",
    dueDate: "2026-05-15",
    gradingType: "ai",
    gradingCriteria: "1. Konuya hakimiyet ve bilimsel doğruluk (30 Puan)\n2. Özgün fikirler ve yaratıcı örnekler (30 Puan)\n3. Yazım kuralları, dil ve anlatım akıcılığı (20 Puan)\n4. Etik tartışma ve sonuç çıkarımı (20 Puan)",
    status: "active",
    submissions: [
      {
        id: "sub-1",
        studentId: "std-1",
        studentName: "Ahmet Yılmaz",
        submittedAt: "2026-04-15 14:30",
        content: "Yapay zeka günümüzde sağlık, ulaşım ve eğitim gibi birçok alanda insan hayatını kolaylaştırmaktadır. Özellikle görüntü işleme teknolojileri sayesinde erken teşhis konulabilmekte, otonom araçlar ile trafik kazaları azaltılabilmektedir. Ancak veri gizliliği ve algoritmik önyargılar gibi etik konular dikkatle ele alınmalıdır. Eğitimde ise her öğrencinin hızına göre özelleştirilmiş öğrenme ortamları sunması en büyük avantajıdır.",
        score: 92,
        gradeLabel: "Mükemmel",
        summaryFeedback: "Harika bir çalışma Ahmet! Hem teknolojinin faydalarını somut örneklerle açıklamışsın hem de etik sorunlara değinerek derinlik katmışsın.",
        strengths: ["Güncel örneklerin yerindeliği", "Etik farkındalık ve akıcı Türkçe kullanımı"],
        missingPoints: ["Gelecek vizyonuna dair 1-2 cümle daha eklenebilirdi."],
        evaluatedBy: "ai"
      }
    ]
  },
  {
    id: "hw-2",
    title: "Hücre Bölünmeleri ve Mitoz Evreleri Modeli",
    topic: "Mitoz bölünmenin profaz, metafaz, anafaz ve telofaz evrelerini şematize ederek her evrede gerçekleşen temel genetik olayları açıklayınız.",
    subject: "Fen Bilimleri",
    gradeLevel: "7. Sınıf",
    assignedDate: "2026-04-12",
    dueDate: "2026-05-20",
    gradingType: "ai",
    gradingCriteria: "1. Evrelerin doğru sıralanması (25 Puan)\n2. Kromozom davranışlarının doğru tasviri (35 Puan)\n3. Bölünme sonucu oluşan hücrelerin genetik özelliklerinin belirtilmesi (20 Puan)\n4. Sunum düzeni (20 Puan)",
    status: "active",
    submissions: []
  }
];

export const INITIAL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "cal-1",
    title: "TÜBİTAK 2204-A Proje Son Başvuru Günü",
    type: "project",
    date: "2026-05-10",
    time: "17:00",
    description: "TÜBİTAK BİDEB sistemine öğrenci projelerinin sisteme yüklenmesi ve danışman onaylarının verilmesi.",
    googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=TUBITAK+2204A+Son+Basvuru&dates=20260510T140000Z/20260510T170000Z&details=Proje+yuklemeleri+ve+onaylari"
  },
  {
    id: "cal-2",
    title: "Erasmus+ KA210 Konsorsiyum Toplantısı",
    type: "meeting",
    date: "2026-05-18",
    time: "14:00",
    description: "İtalya ve İspanya ortaklarıyla çevrimiçi bütçe ve yaygınlaştırma planlaması toplantısı.",
    googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Erasmus+KA210+Toplantisi&dates=20260518T110000Z/20260518T123000Z&details=Ortaklarla+butce+gorusmesi"
  },
  {
    id: "cal-3",
    title: "8. Sınıflar LGS Genel Deneme Sınavı",
    type: "exam",
    date: "2026-05-22",
    time: "09:30",
    description: "Tüm şubelerin katılacağı optik formlu Türkiye geneli LGS prova sınavı.",
    googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=LGS+Genel+Deneme+Sinavi&dates=20260522T063000Z/20260522T090000Z&details=Optik+sinav"
  },
  {
    id: "cal-4",
    title: "TEKNOFEST Kritik Tasarım Raporu Teslimi",
    type: "project",
    date: "2026-05-28",
    time: "23:59",
    description: "Eğitim Teknolojileri ve Akıllı Ulaşım kategorisi KTR raporlarının yüklenmesi.",
    googleCalendarUrl: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=TEKNOFEST+KTR+Teslimi&dates=20260528T180000Z/20260528T210000Z&details=KTR+Raporu"
  }
];

export const INITIAL_WEEKLY_EXAMS: WeeklyExamItem[] = [
  {
    id: "wexam-1",
    title: "Fen Bilimleri - Işığın Kırılması ve Mercekler",
    topic: "Işığın saydam ortamlarda kırılması, kırılma indisleri, ince ve kalın kenarlı merceklerde görüntü oluşumu",
    durationMinutes: 15,
    createdAt: "2026-04-20",
    questions: [
      {
        id: 1,
        questionText: "Işık ışını az yoğun ortamdan (hava) çok yoğun ortama (cam) geçerken doğrultusunu nasıl değiştirir?",
        options: [
          { key: "A", text: "Normale yaklaşarak kırılır ve hızı azalır." },
          { key: "B", text: "Normalden uzaklaşarak kırılır ve hızı artar." },
          { key: "C", text: "Kırılmadan aynı hızla yoluna devam eder." },
          { key: "D", text: "Tam yansıma yaparak geri döner." }
        ],
        correctKey: "A",
        topicOutcome: "F.7.5.1 - Işığın Kırılması",
        explanation: "Az yoğun ortamdan çok yoğun ortama geçen ışık normale yaklaşarak kırılır, yoğun ortamda ışığın yayılma sürati azalır."
      },
      {
        id: 2,
        questionText: "Hipermetrop göz kusurunun düzeltilmesinde hangi mercek türü kullanılır?",
        options: [
          { key: "A", text: "Kalın Kenarlı (Iraksak) Mercek" },
          { key: "B", text: "İnce Kenarlı (Yakınsak) Mercek" },
          { key: "C", text: "Silindirik Mercek" },
          { key: "D", text: "Düzlem Ayna" }
        ],
        correctKey: "B",
        topicOutcome: "F.7.5.2 - Merceklerin Kullanım Alanları",
        explanation: "Hipermetrop hastaları yakını net göremez ve görüntü retinanın arkasına düşer; ince kenarlı mercek ışığı toplayarak görüntüyü retinaya odaklar."
      }
    ],
    studentResults: []
  }
];

export const SPEED_READING_TEXTS = [
  {
    id: "sr-1",
    title: "Yapay Zeka ve Bilim Tarihinin Dönüm Noktaları",
    category: "Bilim & Teknoloji",
    wordCount: 180,
    text: "İnsanlık tarihi boyunca bilimin ve teknolojinin gelişimi hayatımızı kökten değiştirmiştir. İlk mekanik hesaplayıcılardan modern kuantum bilgisayarlara uzanan bu yolculukta, yapay zeka en büyük devrimlerden biri olarak kabul edilmektedir. Yapay zeka, insanların karmaşık problemleri çözme, veri örüntülerini analiz etme ve hızlı karar alma süreçlerini desteklemektedir. Bilim insanları biyomedikal araştırmalardan uzay keşiflerine kadar pek çok alanda yapay zeka modellerinden faydalanmaktadır. Ancak teknolojinin asıl gücü, insan zekası ve etik değerlerle birleştiğinde ortaya çıkar. Geleceğin dünyasında başarılı olmak isteyen gençlerin hem teknolojik araçları etkin kullanması hem de analitik ve eleştirel düşünme becerilerini en üst seviyeye çıkarması büyük önem taşımaktadır.",
    quiz: [
      {
        question: "Metne göre yapay zekanın asıl gücü ne zaman ortaya çıkar?",
        options: [
          "A) Sadece kuantum bilgisayarlarla çalıştığında",
          "B) İnsan zekası ve etik değerlerle birleştiğinde",
          "C) İnsanların yerine tamamen karar verdiğinde",
          "D) İnternet bağlantısı kesintisiz olduğunda"
        ],
        correctAnswer: "B"
      },
      {
        question: "Metinde gençlerin geliştirmesi tavsiye edilen temel beceriler hangileridir?",
        options: [
          "A) Analitik ve eleştirel düşünme becerileri",
          "B) Yalnızca ezbere dayalı hafıza teknikleri",
          "C) Sadece mekanik tamir kabiliyetleri",
          "D) Geleneksel hesaplama yöntemleri"
        ],
        correctAnswer: "A"
      }
    ]
  },
  {
    id: "sr-2",
    title: "Merak Duygusu ve Bilimsel Keşiflerin Doğuşu",
    category: "Felsefe & İlham",
    wordCount: 160,
    text: "Merak, insanoğlunun en saf ve en güçlü itici kuvvetidir. Bir elmanın ağaçtan yere düşüşünü sıradan bir olay olarak görmek yerine 'Neden?' sorusunu soran Isaac Newton, kütle çekim yasasını keşfetmiştir. Bilim tarihi, cevabı önceden bilinmeyen soruların peşinden cesaretle giden araştırmacıların hikayeleriyle doludur. Öğrenmek sadece bilgiyi hafızada tutmak değil, o bilgiyi sorgulayabilmek ve yeni bağlantılar kurabilmektir. Bir problemi çözmek için gösterilen çaba, zihinsel kaslarımızı güçlendirir ve yaratıcılığımızı besler. Bu yüzden başarısızlıklar birer engel değil, doğru cevaba bir adım daha yaklaşmamızı sağlayan kıymetli deneyim basamaklarıdır.",
    quiz: [
      {
        question: "Metne göre Newton'ın kütle çekimini bulmasını sağlayan temel etken nedir?",
        options: [
          "A) Tesadüfen bahçede oturması",
          "B) 'Neden?' sorusunu sorarak merakının peşinden gitmesi",
          "C) Kitaplardaki tüm formülleri ezberlemesi",
          "D) Laboratuvar ortamında bulunması"
        ],
        correctAnswer: "B"
      }
    ]
  }
];
