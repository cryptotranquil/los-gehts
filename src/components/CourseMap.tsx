import { useState } from "react";
import { clsx } from "clsx";
import { Lock, CheckCircle2, Play, Clock, Zap, ChevronRight, Star } from "lucide-react";
import { LEVELS, levelStats, isLessonUnlocked } from "@/data/course";
import type { LevelId } from "@/data/types";
import { LEVEL_META, Card, ProgressBar, LevelChip } from "@/components/ui";
import { useStore } from "@/lib/store";

export default function CourseMap({ openLesson }: { openLesson: (id: string) => void }) {
  const { progress } = useStore();
  const [active, setActive] = useState<LevelId>(progress.startLevel);
  const level = LEVELS.find((l) => l.id === active)!;
  const meta = LEVEL_META[active];
  const stats = levelStats(level, progress.completed);

  return (
    <div className="animate-fade space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Course map</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Four CEFR levels, {LEVELS.reduce((n, l) => n + l.units.length, 0)} units,{" "}
          {LEVELS.reduce((n, l) => n + l.units.flatMap((u) => u.lessons).length, 0)} interactive lessons. Finish a lesson to
          unlock the next.
        </p>
      </div>

      {/* Level tabs */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {LEVELS.map((l) => {
          const m = LEVEL_META[l.id];
          const st = levelStats(l, progress.completed);
          const isActive = l.id === active;
          return (
            <button
              key={l.id}
              onClick={() => setActive(l.id)}
              className={clsx(
                "flex min-w-[150px] flex-1 flex-col gap-2 rounded-2xl border-2 p-4 text-left transition-all",
                isActive ? "bg-card shadow-md" : "border-line bg-card/60 hover:bg-card"
              )}
              style={isActive ? { borderColor: m.color } : undefined}
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                  style={{ backgroundColor: m.color }}
                >
                  {l.id}
                </span>
                {st.done === st.total && st.total > 0 ? (
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                ) : (
                  <span className="text-xs font-bold text-muted">{st.pct}%</span>
                )}
              </div>
              <span>
                <span className="block text-sm font-extrabold">{l.name}</span>
                <span className="block text-xs text-muted">{st.done}/{st.total} lessons</span>
              </span>
              <ProgressBar pct={st.pct} color={m.color} className="h-1.5" />
            </button>
          );
        })}
      </div>

      {/* Level header */}
      <Card className="relative overflow-hidden p-6" >
        <div
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ background: `linear-gradient(90deg, ${meta.color} ${stats.pct}%, #ece5d6 ${stats.pct}%)` }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <LevelChip level={active} size="md" />
              <h2 className="font-display text-2xl font-bold">{level.name}</h2>
            </div>
            <p className="mt-1 max-w-xl text-sm text-ink-soft">{level.tagline}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-extrabold tracking-tight" style={{ color: meta.color }}>
              {stats.pct}%
            </p>
            <p className="text-xs font-semibold text-muted">complete</p>
          </div>
        </div>
      </Card>

      {/* Units */}
      <div className="space-y-8">
        {level.units.map((unit, ui) => {
          const unitDone = unit.lessons.filter((l) => progress.completed[l.id]).length;
          return (
            <section key={unit.id}>
              <div className="mb-3 flex items-baseline gap-3">
                <span
                  className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: meta.color }}
                >
                  {ui + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{unit.title}</h3>
                  <p className="text-xs font-semibold text-muted">
                    {unit.subtitle} · {unitDone}/{unit.lessons.length} done
                  </p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {unit.lessons.map((lesson) => {
                  const done = progress.completed[lesson.id];
                  const unlocked = isLessonUnlocked(lesson.id, progress.completed);
                  return (
                    <button
                      key={lesson.id}
                      disabled={!unlocked}
                      onClick={() => openLesson(lesson.id)}
                      className={clsx(
                        "group card-shadow relative flex flex-col rounded-3xl border p-5 text-left transition-all",
                        unlocked ? "bg-card hover:-translate-y-1 hover:shadow-lg" : "cursor-not-allowed border-dashed bg-card/50 opacity-70",
                        unlocked ? "border-line" : "border-line"
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={clsx(
                            "flex h-10 w-10 items-center justify-center rounded-2xl",
                            done ? "text-white" : unlocked ? "bg-cream-dark text-ink-soft" : "bg-cream-dark text-muted"
                          )}
                          style={done ? { backgroundColor: meta.color } : undefined}
                        >
                          {done ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : unlocked ? (
                            <Play className="h-4 w-4" />
                          ) : (
                            <Lock className="h-4 w-4" />
                          )}
                        </span>
                        {done && (
                          <span className="rounded-full bg-cream px-2 py-1 text-[10px] font-extrabold text-pine-700">
                            {Math.round(done.score * 100)}%
                          </span>
                        )}
                      </div>
                      <h4 className="mt-3 text-sm leading-snug font-extrabold">{lesson.title}</h4>
                      <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-muted">{lesson.subtitle}</p>
                      <div className="mt-3 flex items-center gap-3 text-[11px] font-bold text-muted">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {lesson.minutes} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3" /> {lesson.xp} XP
                        </span>
                        <span className="ml-auto flex items-center gap-0.5 text-pine-600 opacity-0 transition group-hover:opacity-100">
                          {done ? "Repeat" : unlocked ? "Start" : "Locked"} <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {active !== "B2" && (
        <div className="pt-2 text-center">
          <button
            onClick={() => {
              const order: LevelId[] = ["A1", "A2", "B1", "B2"];
              setActive(order[order.indexOf(active) + 1]);
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-bold text-ink-soft transition hover:border-pine-300 hover:text-pine-700"
          >
            Next level: {(["A1", "A2", "B1", "B2"] as LevelId[])[(["A1", "A2", "B1", "B2"] as LevelId[]).indexOf(active) + 1]}{" "}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
