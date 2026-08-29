export type UserRole = "teacher" | "student";

export interface UserProfile {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  gradeLevel?: string;
  studentNo?: string;
  avatarUrl?: string;
  moodStatus?: {
    currentMood: string;
    lastUpdated: string;
    sentimentScore: number;
    intensity: string;
    teacherAlert?: boolean;
  };
}

export interface MotivationalQuote {
  quote: string;
  author: string;
  emoji: string;
  category: string;
}

export interface StudentRecord {
  id: string;
  studentNo: string;
  name: string;
  surname: string;
  gradeLevel: string; // 5, 6, 7, 8, 9, 10, 11, 12
  branch: string; // A, B, C...
  parentContact: string;
  absenceDays: number;
  absenceDates: string[];
  performanceScores: {
    term: string;
    score: number;
    topic: string;
    date: string;
  }[];
  behaviorNotes: {
    id: string;
    date: string;
    note: string;
    type: "positive" | "improvement" | "neutral";
  }[];
}

export interface HomeworkAssignment {
  id: string;
  title: string;
  topic: string;
  subject: string;
  gradeLevel: string;
  assignedDate: string;
  dueDate: string;
  gradingType: "teacher" | "ai";
  gradingCriteria: string; // Rubrik / Kriterler
  status: "active" | "completed";
  submissions: HomeworkSubmission[];
}

export interface HomeworkSubmission {
  id: string;
  studentId: string;
  studentName: string;
  submittedAt: string;
  content: string;
  fileAttachment?: string;
  score?: number;
  gradeLabel?: string;
  summaryFeedback?: string;
  strengths?: string[];
  missingPoints?: string[];
  evaluatedBy: "ai" | "teacher";
}

export interface InternshipRecord {
  id: string;
  studentNo: string;
  studentName: string;
  vocationalField: string; // Bilişim, Elektrik-Elektronik, Makine, Sağlık, Muhasebe vb.
  companyName: string;
  companyAddress: string;
  mentorName: string;
  mentorPhone: string;
  weeklyChecklist: {
    weekNumber: number;
    dateRange: string;
    occupationalSafetyDone: boolean;
    attendanceRate: number; // 0-100
    tasksCompletedRate: number; // 0-100
    mentorGrade: number; // 1-100
    coordinatorVisitDone: boolean;
    notes: string;
  }[];
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: "project" | "exam" | "event" | "homework_deadline" | "meeting" | "general";
  category?: "project" | "exam" | "event" | "homework_deadline" | "meeting" | "general";
  date: string; // YYYY-MM-DD
  time?: string;
  description: string;
  googleCalendarUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  mood?: string;
  moodColor?: string;
  moodEmoji?: string;
}

export interface WeeklyExamItem {
  id: string;
  title: string;
  topic: string;
  durationMinutes: number;
  createdAt: string;
  questions: {
    id: number;
    questionText: string;
    options: { key: string; text: string }[];
    correctKey: string;
    topicOutcome: string;
    explanation: string;
  }[];
  studentResults: {
    studentId: string;
    studentName: string;
    score: number;
    timeSpent: string;
    completedAt: string;
    deficiencies: {
      topicOutcome: string;
      questionNumber: number;
      studentMistakeAnalysis: string;
      remedialAction: string;
    }[];
  }[];
}

export interface TeacherMoodNotification {
  id: string;
  studentName: string;
  timestamp: string;
  mood: string;
  intensity: string;
  sentimentScore: number;
  teacherNote: string;
  alert: boolean;
  recommendedAction?: string;
}
