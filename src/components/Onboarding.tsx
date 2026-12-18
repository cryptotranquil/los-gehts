import { useState } from "react";
import { clsx } from "clsx";
import { ArrowRight, ArrowLeft, Plane, Briefcase, GraduationCap, Trophy, Map, Sparkles, Check } from "lucide-react";
import dackel from "@/assets/dackel.png";
import { useStore } from "@/lib/store";
import type { DailyGoal, Goal } from "@/lib/store";
import type { LevelId } from "@/data/types";
import { LEVEL_META } from "@/components/ui";

const GOALS: { id: Goal; title: string; sub: string; icon: typeof Plane }[] = [
  { id: "exam", title: "Pass an exam", sub: "Goethe or telc A1–B2", icon: Trophy },
  { id: "move", title: "Move to Germany", sub: "Anmeldung, Ämter, Alltag", icon: Plane },
  { id: "work", title: "Work in Germany", sub: "Applications, interviews, contracts", icon: Briefcase },
  { id: "study", title: "Study in Germany", sub: "University & Ausbildung German", icon: GraduationCap },
  { id: "travel", title: "Travel & get by", sub: "Trains, bakeries, small talk", icon: Map },
  { id: "fun", title: "Just for fun", sub: "A language is a beautiful thing", icon: Sparkles },
];

const GOAL_STEPS: { id: DailyGoal; title: string; sub: string; xp: string }[] = [
  { id: "casual", title: "Casual", sub: "~5 minutes a day", xp: "20 XP / day" },
  { id: "regular", title: "Regular", sub: "~10 minutes a day", xp: "40 XP / day" },
  { id: "intense", title: "Serious", sub: "~20 minutes a day", xp: "70 XP / day" },
];

const START_LEVELS: { id: LevelId; label: string; sub: string }[] = [
  { id: "A1", label: "Complete beginner", sub: "Start from „Guten Tag“" },
  { id: "A2", label: "I know a little", sub: "Basics done, past tense next" },
  { id: "B1", label: "Intermediate", sub: "I can handle daily situations" },
  { id: "B2", label: "Upper intermediate", sub: "News, work, nuance" },
];

export default function Onboarding() {
  const store = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(store.progress.name);

  const next = () => setStep((s) => s + 1);

  return (
    <div className="paper-grain flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        {/* Step dots */}
        <div className="mb-6 flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={clsx(
                "h-1.5 flex-1 rounded-full transition-all duration-300",
                i <= step ? "bg-pine-600" : "bg-line"
              )}
            />
          ))}
        </div>

        <div className="card-shadow animate-rise rounded-[2rem] border border-line bg-card p-8 sm:p-10">
          {step === 0 && (
            <div className="text-center">
              <img src={dackel} alt="Dackel mascot with a pretzel" className="mx-auto h-40 w-40 animate-float object-contain" />
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="font-display text-4xl font-bold tracking-tight">Los Geht's</span>
                <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-extrabold tracking-widest text-gold-600 uppercase">DE</span>
              </div>
              <p className="mt-3 text-ink-soft">
                Structured German from <b>A1 to B2</b> — explained in plain English, built for real life
                in Germany: the bakery, the Bürgeramt, the payslip, the exam.
              </p>
              <div className="mt-8 text-left">
                <label className="mb-2 block text-sm font-bold">What should we call you?</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-2xl border-2 border-line bg-cream px-4 py-3.5 text-base font-semibold outline-none transition focus:border-pine-400"
                  onKeyDown={(e) => e.key === "Enter" && next()}
                  autoFocus
                />
              </div>
              <button
                onClick={next}
                disabled={!name.trim()}
                className="btn-shadow mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-pine-700 py-4 text-base font-bold text-white transition hover:bg-pine-600 disabled:opacity-40 disabled:shadow-none"
              >
                Los geht's! <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="animate-rise">
              <h2 className="font-display text-2xl font-bold">Why are you learning German, {name.trim() || "friend"}?</h2>
              <p className="mt-1 text-sm text-muted">This shapes your dashboard — you can change it later.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      store.setGoal(g.id);
                      next();
                    }}
                    className={clsx(
                      "flex items-center gap-3 rounded-2xl border-2 border-line bg-cream p-4 text-left transition-all hover:-translate-y-0.5 hover:border-pine-400 hover:bg-pine-50"
                    )}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pine-100 text-pine-700">
                      <g.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{g.title}</span>
                      <span className="block text-xs text-muted">{g.sub}</span>
                    </span>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(0)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="animate-rise">
              <h2 className="font-display text-2xl font-bold">Where are you starting?</h2>
              <p className="mt-1 text-sm text-muted">Pick honestly — the level test can fine-tune this later.</p>
              <div className="mt-6 grid gap-3">
                {START_LEVELS.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => {
                      store.setStartLevel(l.id);
                      next();
                    }}
                    className="flex items-center gap-4 rounded-2xl border-2 border-line bg-cream p-4 text-left transition-all hover:-translate-y-0.5 hover:border-pine-400 hover:bg-pine-50"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                      style={{ backgroundColor: LEVEL_META[l.id].color }}
                    >
                      {l.id}
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{l.label}</span>
                      <span className="block text-xs text-muted">{l.sub}</span>
                    </span>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="animate-rise">
              <h2 className="font-display text-2xl font-bold">Your daily goal</h2>
              <p className="mt-1 text-sm text-muted">Small and consistent beats heroic and abandoned.</p>
              <div className="mt-6 grid gap-3">
                {GOAL_STEPS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      store.setDailyGoal(g.id);
                      if (name.trim()) store.setName(name.trim());
                      store.finishOnboarding();
                    }}
                    className="flex items-center justify-between rounded-2xl border-2 border-line bg-cream p-4 text-left transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-100/50"
                  >
                    <span>
                      <span className="block text-sm font-bold">{g.title}</span>
                      <span className="block text-xs text-muted">{g.sub}</span>
                    </span>
                    <span className="flex items-center gap-2 text-xs font-extrabold text-gold-600">
                      {g.xp}
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-pine-900">
                        <Check className="h-4 w-4" />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Your progress is saved privately in this browser. 30 interactive lessons · 6 exercise types · exam checkpoints included.
        </p>
      </div>
    </div>
  );
}
