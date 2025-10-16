import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StudyDay, StudyGoal, PomodoroSession, Achievement } from '@/lib/types';

interface StudyStore {
  studyPlan: StudyDay[];
  completedTasks: StudyGoal[];
  pomodoroSessions: PomodoroSession[];
  studyStreak: number;
  totalStudyHours: number;
  lastStudyDate: string;
  achievements: Achievement[];
  darkMode: boolean;
  favoritePlaylists: number[];
  
  setStudyPlan: (plan: StudyDay[]) => void;
  toggleTaskComplete: (date: string, goalId: string) => void;
  addPomodoroSession: (session: PomodoroSession) => void;
  updateStudyStreak: () => void;
  toggleDarkMode: () => void;
  unlockAchievement: (achievementId: string) => void;
  toggleFavoritePlaylist: (playlistId: number) => void;
}

export const useStore = create<StudyStore>()(
  persist(
    (set, get) => ({
      studyPlan: [],
      completedTasks: [],
      pomodoroSessions: [],
      studyStreak: 0,
      totalStudyHours: 0,
      lastStudyDate: '',
      achievements: [],
      darkMode: false,
      favoritePlaylists: [],

      setStudyPlan: (plan) => set({ studyPlan: plan }),

      toggleTaskComplete: (date, goalId) => set((state) => {
        const updatedPlan = state.studyPlan.map((day) => {
          if (day.date === date) {
            // Check if goals is an array of StudyGoal objects
            if (Array.isArray(day.goals) && day.goals.length > 0 && typeof day.goals[0] === 'object') {
              return {
                ...day,
                goals: (day.goals as StudyGoal[]).map((goal) =>
                  goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
                ),
              };
            }
          }
          return day;
        });
        return { studyPlan: updatedPlan };
      }),

      addPomodoroSession: (session) => set((state) => ({
        pomodoroSessions: [...state.pomodoroSessions, session],
      })),

      updateStudyStreak: () => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        if (state.lastStudyDate === yesterday) {
          return { studyStreak: state.studyStreak + 1, lastStudyDate: today };
        } else if (state.lastStudyDate === today) {
          return state;
        } else {
          return { studyStreak: 1, lastStudyDate: today };
        }
      }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      unlockAchievement: (achievementId) => set((state) => ({
        achievements: state.achievements.map((achievement) =>
          achievement.id === achievementId
            ? { ...achievement, unlocked: true, unlockedAt: new Date() }
            : achievement
        ),
      })),

      toggleFavoritePlaylist: (playlistId) => set((state) => {
        const favorites = state.favoritePlaylists.includes(playlistId)
          ? state.favoritePlaylists.filter((id) => id !== playlistId)
          : [...state.favoritePlaylists, playlistId];
        return { favoritePlaylists: favorites };
      }),
    }),
    {
      name: 'study-orchestrator-storage',
    }
  )
);
