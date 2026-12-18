import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { LevelId } from "@/data/types";

export type Goal = "exam" | "move" | "work" | "study" | "travel" | "fun";
export type DailyGoal = "casual" | "regular" | "intense";

export const DAILY_XP: Record<DailyGoal, number> = { casual: 20, regular: 40, intense: 70 };

export interface LessonRecord {
  score: number; // 0..1
  xp: number;
  at: string; // ISO date
}

export interface Progress {
  onboarded: boolean;
  name: string;
  goal: Goal | null;
  startLevel: LevelId;
  dailyGoal: DailyGoal;
  tts: boolean;
  xp: number;
  xpByDay: Record<string, number>; // "YYYY-MM-DD" → xp
  streak: number;
  lastActiveDay: string | null;
  completed: Record<string, LessonRecord>;
  words: Record<string, "learning" | "known">; // key: `${lessonId}::${de}`
  lifeChecks: Record<string, boolean>;
  levelTest: { level: LevelId; score: number; date: string } | null;
  joinedAt: string;
}

const STORAGE_KEY = "losgehts-progress-v1";

const defaultProgress = (): Progress => ({
  onboarded: false,
  name: "",
  goal: null,
  startLevel: "A1",
  dailyGoal: "regular",
  tts: true,
  xp: 0,
  xpByDay: {},
  streak: 0,
  lastActiveDay: null,
  completed: {},
  words: {},
  lifeChecks: {},
  levelTest: null,
  joinedAt: new Date().toISOString(),
});

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...(JSON.parse(raw) as Partial<Progress>) };
  } catch {
    return defaultProgress();
  }
}

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

interface Store {
  progress: Progress;
  setName: (name: string) => void;
  setGoal: (goal: Goal) => void;
  setStartLevel: (l: LevelId) => void;
  setDailyGoal: (g: DailyGoal) => void;
  setTts: (on: boolean) => void;
  finishOnboarding: () => void;
  completeLesson: (lessonId: string, score: number, xp: number, vocabKeys: string[]) => void;
  setWordStatus: (key: string, status: "learning" | "known") => void;
  toggleLifeCheck: (id: string) => void;
  saveLevelTest: (level: LevelId, score: number) => void;
  resetAll: () => void;
}

const Ctx = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* storage may be unavailable; app still works in-memory */
    }
  }, [progress]);

  const patch = useCallback((p: Partial<Progress> | ((prev: Progress) => Partial<Progress>)) => {
    setProgress((prev) => ({ ...prev, ...(typeof p === "function" ? p(prev) : p) }));
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, score: number, xp: number, vocabKeys: string[]) => {
      setProgress((prev) => {
        const today = todayKey();
        const yesterday = todayKey(new Date(Date.now() - 86400000));
        let streak = prev.streak;
        if (prev.lastActiveDay !== today) {
          streak = prev.lastActiveDay === yesterday ? prev.streak + 1 : 1;
        }
        const words = { ...prev.words };
        for (const k of vocabKeys) if (!words[k]) words[k] = "learning";
        const firstTime = !prev.completed[lessonId];
        return {
          ...prev,
          xp: prev.xp + (firstTime ? xp : Math.round(xp / 2)),
          xpByDay: { ...prev.xpByDay, [today]: (prev.xpByDay[today] ?? 0) + xp },
          streak,
          lastActiveDay: today,
          completed: {
            ...prev.completed,
            [lessonId]: {
              score: Math.max(score, prev.completed[lessonId]?.score ?? 0),
              xp,
              at: new Date().toISOString(),
            },
          },
          words,
        };
      });
    },
    []
  );

  const store = useMemo<Store>(
    () => ({
      progress,
      setName: (name) => patch({ name }),
      setGoal: (goal) => patch({ goal }),
      setStartLevel: (startLevel) => patch({ startLevel }),
      setDailyGoal: (dailyGoal) => patch({ dailyGoal }),
      setTts: (tts) => patch({ tts }),
      finishOnboarding: () => patch({ onboarded: true }),
      completeLesson,
      setWordStatus: (key, status) =>
        setProgress((prev) => ({ ...prev, words: { ...prev.words, [key]: status } })),
      toggleLifeCheck: (id) =>
        setProgress((prev) => ({
          ...prev,
          lifeChecks: { ...prev.lifeChecks, [id]: !prev.lifeChecks[id] },
        })),
      saveLevelTest: (level, score) =>
        patch({ levelTest: { level, score, date: new Date().toISOString() } }),
      resetAll: () => {
        const fresh = defaultProgress();
        fresh.onboarded = true;
        setProgress(fresh);
      },
    }),
    [progress, patch, completeLesson]
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used within ProgressProvider");
  return ctx;
}

/** XP earned today, for the daily-goal ring. */
export function xpToday(progress: Progress): number {
  return progress.xpByDay[todayKey()] ?? 0;
}
