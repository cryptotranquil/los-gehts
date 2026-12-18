import type { Level, LevelId, Lesson, Unit } from "./types";
import { A1 } from "./a1";
import { A2 } from "./a2";
import { B1 } from "./b1";
import { B2 } from "./b2";

export const LEVELS: Level[] = [A1, A2, B1, B2];

export function allLessons(): { level: Level; unit: Unit; lesson: Lesson }[] {
  const out: { level: Level; unit: Unit; lesson: Lesson }[] = [];
  for (const level of LEVELS) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        out.push({ level, unit, lesson });
      }
    }
  }
  return out;
}

export function findLesson(id: string): { level: Level; unit: Unit; lesson: Lesson } | undefined {
  return allLessons().find((x) => x.lesson.id === id);
}

/** The lesson that comes after `id` in the flattened course order, if any. */
export function nextLessonId(id: string): string | undefined {
  const flat = allLessons();
  const i = flat.findIndex((x) => x.lesson.id === id);
  return i >= 0 && i < flat.length - 1 ? flat[i + 1].lesson.id : undefined;
}

/** A lesson is unlocked when it's the first lesson of its level or the previous lesson (course-wide) is done. */
export function isLessonUnlocked(id: string, completed: Record<string, unknown>): boolean {
  const flat = allLessons();
  const i = flat.findIndex((x) => x.lesson.id === id);
  if (i < 0) return false;
  const { level, unit } = flat[i];
  const isFirstOfUnit = unit.lessons[0].id === id;
  const isFirstOfLevel = isFirstOfUnit && level.units[0].id === unit.id;
  if (isFirstOfLevel) return true;
  const prev = flat[i - 1];
  if (completed[prev.lesson.id]) return true;
  // Also allow the first lesson of a unit once the previous unit is fully done
  if (isFirstOfUnit) {
    const prevUnitLessons = prev.unit.lessons;
    return prevUnitLessons.every((l) => completed[l.id]);
  }
  return false;
}

export function levelStats(level: Level, completed: Record<string, unknown>) {
  const lessons = level.units.flatMap((u) => u.lessons);
  const done = lessons.filter((l) => completed[l.id]).length;
  return { total: lessons.length, done, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0 };
}

export const LEVEL_IDS: LevelId[] = ["A1", "A2", "B1", "B2"];

/** Vocabulary pool with level tags, used by review & word-of-the-day. */
export type PoolWord = { de: string; en: string; level: LevelId; lessonId: string; example?: { de: string; en: string } };

export function vocabPool(): PoolWord[] {
  const out: PoolWord[] = [];
  for (const level of LEVELS) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        for (const v of lesson.vocab) {
          out.push({ de: v.de, en: v.en, level: level.id, lessonId: lesson.id, example: v.example });
        }
      }
    }
  }
  return out;
}
