import { useState } from "react";
import { clsx } from "clsx";
import { ClipboardCheck, ArrowRight, RotateCcw, Trophy, Check, X } from "lucide-react";
import { LEVEL_TEST, recommendLevel } from "@/data/levelTest";
import type { LevelId } from "@/data/types";
import { useStore } from "@/lib/store";
import { LEVEL_META, Card, Button, LevelChip } from "@/components/ui";
import type { View } from "@/components/Shell";

export default function LevelTest({ go }: { go: (v: View) => void }) {
  const { progress, saveLevelTest } = useStore();
  const [answers, setAnswers] = useState<(number | null)[]>(LEVEL_TEST.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const byLevel = () => {
    const acc: Record<LevelId, { right: number; total: number }> = {
      A1: { right: 0, total: 0 },
      A2: { right: 0, total: 0 },
      B1: { right: 0, total: 0 },
      B2: { right: 0, total: 0 },
    };
    LEVEL_TEST.forEach((q, i) => {
      acc[q.level].total += 1;
      if (answers[i] === q.answer) acc[q.level].right += 1;
    });
    return acc;
  };

  const allAnswered = answers.every((a) => a !== null);
  const score = LEVEL_TEST.filter((q, i) => answers[i] === q.answer).length;
  const recommended = recommendLevel(byLevel());

  const submit = () => {
    setSubmitted(true);
    saveLevelTest(recommended, score);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restart = () => {
    setAnswers(LEVEL_TEST.map(() => null));
    setSubmitted(false);
    window.scrollTo({ top: 0 });
  };

  if (submitted) {
    const acc = byLevel();
    const meta = LEVEL_META[recommended];
    return (
      <div className="animate-fade mx-auto max-w-2xl">
        <Card className="relative overflow-hidden p-8 text-center">
          <div className="absolute inset-x-0 top-0 h-2" style={{ backgroundColor: meta.color }} />
          <Trophy className="mx-auto h-12 w-12" style={{ color: meta.color }} />
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight">Your level: {recommended}</h1>
          <p className="mt-2 text-sm font-semibold text-ink-soft">
            You answered {score} of {LEVEL_TEST.length} questions correctly ({meta.label}).
          </p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2">
            {(["A1", "A2", "B1", "B2"] as LevelId[]).map((l) => (
              <div key={l} className="rounded-2xl border border-line bg-cream p-3">
                <LevelChip level={l} />
                <p className="mt-1.5 text-lg font-extrabold">
                  {acc[l].right}/{acc[l].total}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink-soft">
            We recommend starting at <b>{recommended}</b>. The course map has it ready — you can always jump to another
            level, nothing is locked behind this result.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="outline" onClick={restart}>
              <RotateCcw className="h-4 w-4" /> Retake test
            </Button>
            <Button onClick={() => go("course")}>
              Open the {recommended} course <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade mx-auto max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-100 text-pine-700">
          <ClipboardCheck className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Level test</h1>
          <p className="text-sm font-semibold text-muted">10 questions · about 5 minutes · from A1 to B2</p>
        </div>
      </div>

      {progress.levelTest && (
        <p className="mt-4 rounded-2xl bg-gold-100/70 px-4 py-3 text-xs font-bold text-gold-600">
          Last result: {progress.levelTest.level} ({progress.levelTest.score}/10) — retake any time.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {LEVEL_TEST.map((q, qi) => (
          <Card key={q.id} className="p-5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cream-dark text-[11px] font-extrabold text-ink-soft">
                {qi + 1}
              </span>
              <LevelChip level={q.level} />
            </div>
            <p className="font-display mt-3 text-lg font-bold">{q.question}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const picked = answers[qi] === oi;
                return (
                  <button
                    key={oi}
                    onClick={() => {
                      const next = [...answers];
                      next[qi] = oi;
                      setAnswers(next);
                    }}
                    className={clsx(
                      "rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-bold transition-all",
                      picked ? "border-pine-500 bg-pine-50 text-pine-800" : "border-line bg-card hover:border-pine-300"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            <div className={clsx("mt-3 hidden items-start gap-2 rounded-xl p-3 text-xs font-semibold leading-relaxed", answers[qi] !== null ? "flex" : "")}>
              {answers[qi] === q.answer ? (
                <>
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine-600" />
                  <span className="bg-pine-50 -m-1 rounded-lg p-1 text-pine-700">{q.explain}</span>
                </>
              ) : answers[qi] !== null ? (
                <>
                  <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay-500" />
                  <span className="bg-clay-100/70 -m-1 rounded-lg p-1 text-clay-600">
                    Correct: {q.options[q.answer]}. {q.explain}
                  </span>
                </>
              ) : null}
            </div>
          </Card>
        ))}
      </div>

      <div className="sticky bottom-20 z-10 mt-6 lg:bottom-4">
        <Button className="w-full !py-4 text-base" disabled={!allAnswered} onClick={submit}>
          {allAnswered ? (
            <>See my level <ArrowRight className="h-5 w-5" /></>
          ) : (
            <>Answer all questions ({answers.filter((a) => a !== null).length}/{LEVEL_TEST.length})</>
          )}
        </Button>
      </div>
    </div>
  );
}
