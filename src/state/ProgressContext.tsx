import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { modules, badges } from '../data/curriculum';
import type { ModuleId } from '../types';

interface ProgressState {
  completedLessons: Record<string, boolean>;
  completedActivities: Record<string, boolean>;
  lessonCompletedAt: Record<string, string>;
  activityCompletedAt: Record<string, string>;
  finalMilestones: Record<string, boolean>;
  finalSubmitted: boolean;
  finalSubmittedAt?: string;
  reflections: Record<string, string>;
  welcomeStarted: boolean;
  profileName: string;
  profileColor: string;
}

const STORAGE_KEY = 'hub-ocean-academy-progress-v1';

const seedState: ProgressState = {
  welcomeStarted: true,
  profileName: 'Ocean Explorer',
  profileColor: '#2B5876',
  completedLessons: {
    'explore-1': true,
    'explore-2': true,
    'explore-3': true,
    'explore-4': true,
    'analyze-1': true,
    'analyze-2': true,
  },
  completedActivities: {
    'explore-quiz': true,
    'explore-scavenger': true,
    'explore-reflection': true,
    'analyze-challenge': true,
  },
  lessonCompletedAt: {
    'explore-1': '2026-06-18T09:12:00.000Z',
    'explore-2': '2026-06-18T09:40:00.000Z',
    'explore-3': '2026-06-19T14:05:00.000Z',
    'explore-4': '2026-06-19T14:26:00.000Z',
    'analyze-1': '2026-06-25T10:02:00.000Z',
    'analyze-2': '2026-06-25T10:31:00.000Z',
  },
  activityCompletedAt: {
    'explore-quiz': '2026-06-19T14:35:00.000Z',
    'explore-scavenger': '2026-06-20T11:10:00.000Z',
    'explore-reflection': '2026-06-20T11:20:00.000Z',
    'analyze-challenge': '2026-06-26T09:50:00.000Z',
  },
  finalMilestones: {},
  finalSubmitted: false,
  reflections: {
    'explore-reflection':
      'I want to understand how shipping lanes overlap with marine protected areas near my coastline, and whether traffic has increased in the last five years.',
  },
};

type Action =
  | { type: 'COMPLETE_LESSON'; lessonId: string }
  | { type: 'COMPLETE_ACTIVITY'; activityId: string }
  | { type: 'SET_REFLECTION'; activityId: string; text: string }
  | { type: 'TOGGLE_FINAL_MILESTONE'; milestoneId: string }
  | { type: 'SUBMIT_FINAL' }
  | { type: 'START_WELCOME' }
  | { type: 'SET_PROFILE'; name?: string; color?: string }
  | { type: 'RESET' };

function reducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case 'COMPLETE_LESSON':
      return {
        ...state,
        completedLessons: { ...state.completedLessons, [action.lessonId]: true },
        lessonCompletedAt: state.lessonCompletedAt[action.lessonId]
          ? state.lessonCompletedAt
          : { ...state.lessonCompletedAt, [action.lessonId]: new Date().toISOString() },
      };
    case 'COMPLETE_ACTIVITY':
      return {
        ...state,
        completedActivities: { ...state.completedActivities, [action.activityId]: true },
        activityCompletedAt: state.activityCompletedAt[action.activityId]
          ? state.activityCompletedAt
          : { ...state.activityCompletedAt, [action.activityId]: new Date().toISOString() },
      };
    case 'SET_REFLECTION':
      return { ...state, reflections: { ...state.reflections, [action.activityId]: action.text } };
    case 'TOGGLE_FINAL_MILESTONE':
      return { ...state, finalMilestones: { ...state.finalMilestones, [action.milestoneId]: !state.finalMilestones[action.milestoneId] } };
    case 'SUBMIT_FINAL':
      return { ...state, finalSubmitted: true, finalSubmittedAt: new Date().toISOString() };
    case 'START_WELCOME':
      return { ...state, welcomeStarted: true };
    case 'SET_PROFILE':
      return {
        ...state,
        profileName: action.name ?? state.profileName,
        profileColor: action.color ?? state.profileColor,
      };
    case 'RESET':
      return seedState;
    default:
      return state;
  }
}

function loadInitial(): ProgressState {
  if (typeof window === 'undefined') return seedState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState;
    return { ...seedState, ...JSON.parse(raw) };
  } catch {
    return seedState;
  }
}

const moduleXpTotal = (moduleId: ModuleId) => {
  const mod = modules.find((m) => m.id === moduleId);
  if (!mod) return 0;
  return mod.lessons.reduce((s, l) => s + l.xp, 0) + mod.activities.reduce((s, a) => s + a.xp, 0);
};

const FINAL_PROJECT_XP = 120;
const TOTAL_XP = modules.reduce((sum, m) => sum + moduleXpTotal(m.id), 0) + FINAL_PROJECT_XP;

interface ProgressContextValue {
  state: ProgressState;
  completeLesson: (lessonId: string) => void;
  completeActivity: (activityId: string) => void;
  setReflection: (activityId: string, text: string) => void;
  toggleFinalMilestone: (milestoneId: string) => void;
  submitFinal: () => void;
  startWelcome: () => void;
  setProfile: (patch: { name?: string; color?: string }) => void;
  reset: () => void;
  xp: number;
  totalXp: number;
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  moduleProgress: (moduleId: ModuleId) => number;
  isLessonComplete: (lessonId: string) => boolean;
  isActivityComplete: (activityId: string) => boolean;
  isModuleUnlocked: (moduleId: ModuleId) => boolean;
  isModuleComplete: (moduleId: ModuleId) => boolean;
  earnedBadgeIds: string[];
  finalMilestoneCount: number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

const LEVEL_STEP = 150;

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<ProgressContextValue>(() => {
    const moduleProgress = (moduleId: ModuleId) => {
      if (moduleId === 'welcome') return state.welcomeStarted ? 100 : 0;
      if (moduleId === 'completion') return state.finalSubmitted ? 100 : 0;
      if (moduleId === 'final') {
        const total = 3;
        const done = Object.values(state.finalMilestones).filter(Boolean).length;
        if (state.finalSubmitted) return 100;
        return Math.round((done / total) * 100);
      }
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod) return 0;
      const totalItems = mod.lessons.length + mod.activities.length;
      const done =
        mod.lessons.filter((l) => state.completedLessons[l.id]).length +
        mod.activities.filter((a) => state.completedActivities[a.id]).length;
      return totalItems === 0 ? 0 : Math.round((done / totalItems) * 100);
    };

    const isModuleComplete = (moduleId: ModuleId) => moduleProgress(moduleId) === 100;

    const isModuleUnlocked = (moduleId: ModuleId) => {
      switch (moduleId) {
        case 'welcome':
        case 'explore':
          return true;
        case 'analyze':
          return isModuleComplete('explore');
        case 'contribute':
          return isModuleComplete('analyze');
        case 'final':
          return isModuleComplete('contribute');
        case 'completion':
          return isModuleComplete('final');
        default:
          return false;
      }
    };

    const xp =
      modules.reduce((sum, mod) => {
        const lessonXp = mod.lessons.reduce((s, l) => (state.completedLessons[l.id] ? s + l.xp : s), 0);
        const activityXp = mod.activities.reduce((s, a) => (state.completedActivities[a.id] ? s + a.xp : s), 0);
        return sum + lessonXp + activityXp;
      }, 0) + (state.finalSubmitted ? FINAL_PROJECT_XP : 0);

    const level = Math.floor(xp / LEVEL_STEP) + 1;
    const xpIntoLevel = xp % LEVEL_STEP;

    const earnedBadgeIds = badges
      .filter((b) => {
        if (b.id === 'first-steps') return state.completedLessons['explore-1'];
        if (b.id === 'navigator') return isModuleComplete('explore');
        if (b.id === 'data-diver') return state.completedActivities['analyze-challenge'];
        if (b.id === 'analyst') return isModuleComplete('analyze');
        if (b.id === 'creator') return state.completedActivities['contribute-assignment'];
        if (b.id === 'collaborator') return state.completedActivities['contribute-peer-review'];
        if (b.id === 'capstone') return state.finalSubmitted;
        if (b.id === 'ocean-guardian') return state.finalSubmitted;
        return false;
      })
      .map((b) => b.id);

    return {
      state,
      completeLesson: (lessonId: string) => dispatch({ type: 'COMPLETE_LESSON', lessonId }),
      completeActivity: (activityId: string) => dispatch({ type: 'COMPLETE_ACTIVITY', activityId }),
      setReflection: (activityId: string, text: string) => dispatch({ type: 'SET_REFLECTION', activityId, text }),
      toggleFinalMilestone: (milestoneId: string) => dispatch({ type: 'TOGGLE_FINAL_MILESTONE', milestoneId }),
      submitFinal: () => dispatch({ type: 'SUBMIT_FINAL' }),
      startWelcome: () => dispatch({ type: 'START_WELCOME' }),
      setProfile: (patch: { name?: string; color?: string }) => dispatch({ type: 'SET_PROFILE', ...patch }),
      reset: () => dispatch({ type: 'RESET' }),
      xp,
      totalXp: TOTAL_XP,
      level,
      xpIntoLevel,
      xpForNextLevel: LEVEL_STEP,
      moduleProgress,
      isLessonComplete: (lessonId: string) => Boolean(state.completedLessons[lessonId]),
      isActivityComplete: (activityId: string) => Boolean(state.completedActivities[activityId]),
      isModuleUnlocked,
      isModuleComplete,
      earnedBadgeIds,
      finalMilestoneCount: Object.values(state.finalMilestones).filter(Boolean).length,
    };
  }, [state]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
