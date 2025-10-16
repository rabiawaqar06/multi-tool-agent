export interface Exam {
  name: string;
  date: string;
  time: string;
  location: string;
  weightage: number;
  topics: string[];
}

export interface Assignment {
  name: string;
  dueDate: string;
  weightage: number;
  description: string;
}

export interface SyllabusData {
  courseName: string;
  courseCode: string;
  exams: Exam[];
  assignments: Assignment[];
  readings: string[];
}

export interface StudyGoal {
  id: string;
  topic: string;
  duration: number;
  priority: 'high' | 'medium' | 'low';
  method: string;
  completed: boolean;
}

export interface StudyDay {
  day?: number;
  date: string;
  topic?: string;
  goals: StudyGoal[] | string[];
  practiceProblems?: string[];
  learningTechnique?: string;
  estimatedHours?: number;
}

export interface StudyPlan {
  studyPlan: StudyDay[];
  summary: {
    totalStudyHours: number;
    topicsToReview: number;
    estimatedReadiness: string;
  };
}

export interface PomodoroSession {
  id: string;
  startTime: Date;
  endTime: Date;
  type: 'work' | 'shortBreak' | 'longBreak';
  completed: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface FocusPlaylist {
  id: number;
  name: string;
  description: string;
  spotifyUrl: string;
  embedUrl: string;
  genre: string;
  mood: string;
  thumbnail: string;
  duration: string;
}
