import { useEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { X, ArrowRight, ArrowLeft, Zap, Target, RotateCcw, Lightbulb, BookOpen, Layers } from "lucide-react";
import dackel from "@/assets/dackel.png";
import { findLesson, nextLessonId } from "@/data/course";
import type { Block, Vocab } from "@/data/types";
import { ARTICLE_COLORS, LevelChip, SpeakButton, Confetti } from "@/components/ui";
import { ExerciseRunner } from "@/components/Exercises";
import { useStore } from "@/lib/store";
import { speak } from "@/lib/speech";
import type { View } from "@/components/Shell";

type Step =
  | { t: "intro" }
  | { t: "block"; i: number }
  | { t: "vocab" }
  | { t: "exercise"; i: number }
  | { t: "summary" };

export default function LessonPlayer({
  lessonId,
  close,
  go,
  openLesson,
}: {
  lessonId: string;
  close: () => void;
  go: (v: View) => void;
  openLesson: (id: string) => void;
}) {
  const found = useMemo(() => findLesson(lessonId), [lessonId]);
  const { progress, completeLesson } = useStore();
  const [stepIdx, setStepIdx] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [attempt, setAttempt] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const steps: Step[] = useMemo(() => {
    if (!found) return [];
    const { lesson } = found;
    const s: Step[] = [{ t: "intro" }];
    lesson.blocks.forEach((_, i) => s.push({ t: "block", i }));
    if (lesson.vocab.length > 0) s.push({ t: "vocab" });
    lesson.exercises.forEach((_, i) => s.push({ t: "exercise", i }));
    s.push({ t: "summary" });
    return s;
  }, [found]);

  const step = steps[stepIdx];

  useEffect(() => {
    topRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0 });
  }, [stepIdx]);

  if (!found) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <p className="text-lg font-bold">Lesson not found.</p>
        <button onClick={close} className="font-bold text-pine-600 underline">Back to the course</button>
      </div>
    );
  }

  const { lesson, level } = found;
  const vocabKeys = lesson.vocab.map((v) => `${lesson.id}::${v.de}`);
  const exerciseCount = lesson.exercises.length;
  const doneExercises = results.length;
  const correct = results.filter(Boolean).length;
  const score = exerciseCount > 0 ? correct / exerciseCount : 1;

  const advance = () => {
    const next = steps[stepIdx + 1];
    if (next?.t === "summary") {
      const xpEarned = lesson.xp + Math.round(score * 10);
      completeLesson(lesson.id, score, xpEarned, vocabKeys);
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 3200);
    }
    setStepIdx((i) => Math.min(i + 1, steps.length - 1));
  };

  const handleExerciseResult = (ok: boolean) => {
    setResults((r) => [...r, ok]);
    if (step.t === "exercise" && lesson.exercises[step.i].kind === "match") {
      // matching auto-advances after a short pause
      setTimeout(() => advance(), 1200);
    }
  };

  const pct = Math.round((stepIdx / (steps.length - 1)) * 100);
  const nxtId = nextLessonId(lesson.id);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-cream">
      <Confetti show={celebrate} />
      {/* Header */}
      <div className="border-b border-line bg-card px-4 py-3">
        <div className="mx-auto flex max-w-3xl items-center gap-4">
          <button
            onClick={close}
            aria-label="Close lesson"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-cream-dark hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-cream-dark">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pine-500 to-pine-700 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="shrink-0 text-xs font-extrabold text-muted">{pct}%</span>
          <LevelChip level={level.id} />
        </div>
      </div>

      {/* Body */}
      <div ref={topRef} className="flex-1 overflow-y-auto px-4 py-6 sm:py-10">
        <div className="mx-auto max-w-3xl">
          {step.t === "intro" && (
            <div className="animate-rise text-center">
              <img src={dackel} alt="" className="mx-auto h-32 w-32 animate-float object-contain" />
              <h1 className="font-display mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{lesson.title}</h1>
              <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-ink-soft">{lesson.subtitle}</p>
              <div className="mt-6 flex items-center justify-center gap-3 text-xs font-bold text-muted">
                <span className="rounded-full bg-card px-3 py-1.5 border border-line">⏱ {lesson.minutes} min</span>
                <span className="rounded-full bg-card px-3 py-1.5 border border-line">
                  📖 {lesson.blocks.length} explanation{lesson.blocks.length === 1 ? "" : "s"}
                </span>
                <span className="rounded-full bg-card px-3 py-1.5 border border-line">✍️ {exerciseCount} exercises</span>
                <span className="rounded-full bg-gold-100 px-3 py-1.5 text-gold-600">⚡ {lesson.xp} XP</span>
              </div>
              <button
                onClick={advance}
                className="btn-shadow mt-8 inline-flex items-center gap-2 rounded-2xl bg-pine-700 px-8 py-4 text-base font-extrabold text-white transition hover:bg-pine-600"
              >
                Let's go <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {step.t === "block" && (
            <BlockSlide block={lesson.blocks[step.i]} tts={progress.tts} onNext={advance} onBack={stepIdx > 0 ? () => setStepIdx(stepIdx - 1) : undefined} />
          )}

          {step.t === "vocab" && (
            <VocabSlide vocab={lesson.vocab} tts={progress.tts} onNext={advance} onBack={() => setStepIdx(stepIdx - 1)} />
          )}

          {step.t === "exercise" && (
            <div className="card-shadow rounded-[2rem] border border-line bg-card p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-muted uppercase">
                  <Target className="h-3.5 w-3.5" /> Practice {step.i + 1} / {exerciseCount}
                </span>
                <span className="text-xs font-bold text-muted">
                  {doneExercises > 0 ? `${results.filter(Boolean).length}/${doneExercises} correct so far` : ""}
                </span>
              </div>
              <ExerciseRunner
                key={`${step.i}-${attempt}`}
                exercise={lesson.exercises[step.i]}
                onResult={handleExerciseResult}
                onDone={advance}
              />
            </div>
          )}

          {step.t === "summary" && (
            <div className="animate-rise text-center">
              <img src={dackel} alt="" className="mx-auto h-36 w-36 object-contain" />
              <h1 className="font-display mt-3 text-4xl font-bold tracking-tight">
                {score >= 0.8 ? "Sehr gut!" : score >= 0.5 ? "Gut gemacht!" : "Fast geschafft!"}
              </h1>
              <p className="mt-2 text-sm font-semibold text-ink-soft">
                You finished „{lesson.title}“ with {Math.round(score * 100)}% accuracy.
              </p>

              <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
                <div className="card-shadow rounded-2xl border border-line bg-card p-4">
                  <Zap className="mx-auto h-5 w-5 text-gold-500" />
                  <p className="mt-1.5 text-xl font-extrabold">+{lesson.xp + Math.round(score * 10)}</p>
                  <p className="text-[10px] font-bold text-muted">XP EARNED</p>
                </div>
                <div className="card-shadow rounded-2xl border border-line bg-card p-4">
                  <Target className="mx-auto h-5 w-5 text-pine-600" />
                  <p className="mt-1.5 text-xl font-extrabold">{correct}/{exerciseCount}</p>
                  <p className="text-[10px] font-bold text-muted">CORRECT</p>
                </div>
                <div className="card-shadow rounded-2xl border border-line bg-card p-4">
                  <Layers className="mx-auto h-5 w-5 text-der" />
                  <p className="mt-1.5 text-xl font-extrabold">{lesson.vocab.length}</p>
                  <p className="text-[10px] font-bold text-muted">NEW WORDS</p>
                </div>
              </div>

              {score < 0.8 && (
                <button
                  onClick={() => {
                    setResults([]);
                    setAttempt((a) => a + 1);
                    setStepIdx(steps.findIndex((s) => s.t === "exercise"));
                  }}
                  className="mx-auto mt-6 inline-flex items-center gap-2 rounded-2xl border-2 border-line bg-card px-5 py-3 text-sm font-bold text-ink-soft transition hover:border-gold-400 hover:bg-gold-100/50"
                >
                  <RotateCcw className="h-4 w-4" /> Retry the exercises
                </button>
              )}

              <div className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
                <button
                  onClick={() => go("review")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-line bg-card px-5 py-3.5 text-sm font-extrabold text-ink-soft transition hover:border-pine-300 hover:bg-pine-50"
                >
                  <Layers className="h-4 w-4" /> Review words
                </button>
                {nxtId && (
                  <button
                    onClick={() => openLesson(nxtId)}
                    className="btn-shadow inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-pine-700 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-pine-600"
                  >
                    <BookOpen className="h-4 w-4" /> Next lesson <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                {!nxtId && (
                  <button
                    onClick={close}
                    className="btn-shadow inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-pine-700 px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-pine-600"
                  >
                    Back to course <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- explanation slide ---------------- */

function BlockSlide({ block, tts, onNext, onBack }: { block: Block; tts: boolean; onNext: () => void; onBack?: () => void }) {
  return (
    <div className="animate-rise card-shadow rounded-[2rem] border border-line bg-card p-6 sm:p-8">
      {block.kind === "tip" ? (
        <div className="rounded-2xl bg-gold-100/70 p-5">
          <p className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-gold-600 uppercase">
            <Lightbulb className="h-4 w-4" /> Merksatz — Good to know
          </p>
          <p className="mt-2 text-[15px] leading-relaxed font-semibold text-ink">{block.text}</p>
        </div>
      ) : (
        <>
          <h2 className="font-display text-2xl font-bold tracking-tight">{block.heading}</h2>

          {block.kind === "text" && <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{block.body}</p>}

          {block.kind === "list" && (
            <div className="mt-3">
              {block.intro && <p className="text-[15px] leading-relaxed text-ink-soft">{block.intro}</p>}
              <ul className="mt-3 space-y-2">
                {block.items.map((it, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[15px] font-semibold">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {block.kind === "examples" && (
            <div className="mt-3 space-y-2.5">
              {block.intro && <p className="text-[15px] leading-relaxed text-ink-soft">{block.intro}</p>}
              {block.items.map((ex, i) => (
                <div key={i} className="flex items-start justify-between gap-3 rounded-2xl bg-cream p-4">
                  <div>
                    <p className="text-[15px] font-bold text-pine-800">„{ex.de}“</p>
                    <p className="mt-0.5 text-sm text-muted">{ex.en}</p>
                  </div>
                  <SpeakButton text={ex.de} enabled={tts} size="sm" />
                </div>
              ))}
            </div>
          )}

          {block.kind === "table" && (
            <div className="mt-3">
              {block.intro && <p className="mb-3 text-[15px] leading-relaxed text-ink-soft">{block.intro}</p>}
              <div className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-pine-800 text-white">
                      {block.headers.map((h, i) => (
                        <th key={i} className="px-4 py-2.5 text-xs font-extrabold tracking-wide uppercase">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, ri) => (
                      <tr key={ri} className={clsx("border-t border-line-soft", ri % 2 === 0 ? "bg-card" : "bg-cream/60")}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={clsx(
                              "px-4 py-2.5 align-top",
                              ci === 0 && "font-extrabold text-pine-800",
                              ci === 1 && "font-semibold text-ink",
                              ci > 1 && "text-muted"
                            )}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {block.caption && <p className="mt-2.5 text-xs leading-relaxed font-semibold text-muted">💡 {block.caption}</p>}
            </div>
          )}
        </>
      )}

      <div className="mt-7 flex items-center gap-2">
        {onBack && (
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line px-4 py-2.5 text-sm font-bold text-ink-soft transition hover:bg-cream-dark"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
        <button
          onClick={onNext}
          className="btn-shadow ml-auto inline-flex items-center gap-2 rounded-xl bg-pine-700 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-pine-600"
        >
          Weiter <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------------- vocab slide ---------------- */

function VocabSlide({ vocab, tts, onNext, onBack }: { vocab: Vocab[]; tts: boolean; onNext: () => void; onBack: () => void }) {
  const speakAll = () => {
    vocab.forEach((v, i) => setTimeout(() => speak(v.de, 0.8), i * 1800));
  };
  return (
    <div className="animate-rise card-shadow rounded-[2rem] border border-line bg-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">New vocabulary</h2>
          <p className="mt-1 text-sm text-ink-soft">Tap 🔊 to hear each word. These go straight into your review deck.</p>
        </div>
        {tts && (
          <button
            onClick={speakAll}
            className="inline-flex items-center gap-2 rounded-xl bg-pine-50 px-4 py-2.5 text-sm font-extrabold text-pine-700 transition hover:bg-pine-100"
          >
            ▶ Play all
          </button>
        )}
      </div>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {vocab.map((v) => (
          <div key={v.de} className="rounded-2xl border border-line-soft bg-cream p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  {v.article && (
                    <span
                      className="rounded-md px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white uppercase"
                      style={{ backgroundColor: ARTICLE_COLORS[v.article] }}
                    >
                      {v.article}
                    </span>
                  )}
                  <p className="truncate text-[15px] font-extrabold">{v.de}</p>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-muted">{v.en}</p>
              </div>
              <SpeakButton text={v.de} enabled={tts} size="sm" />
            </div>
            {v.example && (
              <div className="mt-2.5 border-t border-line-soft pt-2.5">
                <p className="text-xs font-semibold text-pine-800">„{v.example.de}“</p>
                <p className="text-[11px] text-muted">{v.example.en}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-7 flex items-center gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line px-4 py-2.5 text-sm font-bold text-ink-soft transition hover:bg-cream-dark"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <button
          onClick={onNext}
          className="btn-shadow ml-auto inline-flex items-center gap-2 rounded-xl bg-gold-400 px-6 py-2.5 text-sm font-extrabold text-pine-900 transition hover:bg-gold-300"
        >
          Start practice <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
