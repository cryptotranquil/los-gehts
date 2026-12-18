import { useState } from "react";
import { clsx } from "clsx";
import { Settings, Volume2, VolumeX, Trash2, Flame, Zap, BookOpen, Layers } from "lucide-react";
import { useStore, DAILY_XP } from "@/lib/store";
import type { DailyGoal, Goal } from "@/lib/store";
import type { LevelId } from "@/data/types";
import { Card, Button, LEVEL_META } from "@/components/ui";
import dackel from "@/assets/dackel.png";

const GOALS: { id: Goal; label: string }[] = [
  { id: "exam", label: "Pass an exam" },
  { id: "move", label: "Move to Germany" },
  { id: "work", label: "Work in Germany" },
  { id: "study", label: "Study in Germany" },
  { id: "travel", label: "Travel & get by" },
  { id: "fun", label: "Just for fun" },
];

const DAILY: { id: DailyGoal; label: string; sub: string }[] = [
  { id: "casual", label: "Casual", sub: "~5 min/day · 20 XP" },
  { id: "regular", label: "Regular", sub: "~10 min/day · 40 XP" },
  { id: "intense", label: "Serious", sub: "~20 min/day · 70 XP" },
];

export default function SettingsView() {
  const { progress, setName, setGoal, setDailyGoal, setStartLevel, setTts, resetAll } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.name);

  const lessonsDone = Object.keys(progress.completed).length;
  const words = Object.keys(progress.words).length;

  return (
    <div className="animate-fade mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-100 text-pine-700">
          <Settings className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm font-semibold text-muted">Your profile, preferences and data</p>
        </div>
      </div>

      <Card className="p-6">
        <h2 className="text-sm font-extrabold tracking-widest text-muted uppercase">Profile</h2>
        <div className="mt-4 flex items-end gap-3">
          <div className="flex-1">
            <label className="mb-1.5 block text-xs font-bold">Display name</label>
            <input
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              className="w-full rounded-xl border-2 border-line bg-cream px-4 py-3 text-sm font-bold outline-none transition focus:border-pine-400"
            />
          </div>
          <Button
            onClick={() => setName(nameDraft.trim() || "Learner")}
            disabled={nameDraft.trim() === progress.name || !nameDraft.trim()}
            className="!py-3"
          >
            Save
          </Button>
        </div>

        <label className="mt-5 mb-1.5 block text-xs font-bold">Why I'm learning</label>
        <div className="flex flex-wrap gap-2">
          {GOALS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGoal(g.id)}
              className={clsx(
                "rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition",
                progress.goal === g.id ? "border-pine-600 bg-pine-600 text-white" : "border-line bg-card text-ink-soft hover:border-pine-300"
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <label className="mt-5 mb-1.5 block text-xs font-bold">Home level</label>
        <div className="grid grid-cols-4 gap-2">
          {(["A1", "A2", "B1", "B2"] as LevelId[]).map((l) => (
            <button
              key={l}
              onClick={() => setStartLevel(l)}
              className={clsx(
                "rounded-xl border-2 py-2.5 text-sm font-extrabold transition",
                progress.startLevel === l ? "text-white" : "border-line bg-card text-ink-soft hover:border-pine-300"
              )}
              style={progress.startLevel === l ? { backgroundColor: LEVEL_META[l].color, borderColor: LEVEL_META[l].color } : undefined}
            >
              {l}
            </button>
          ))}
        </div>

        <label className="mt-5 mb-1.5 block text-xs font-bold">Daily goal</label>
        <div className="grid gap-2 sm:grid-cols-3">
          {DAILY.map((d) => (
            <button
              key={d.id}
              onClick={() => setDailyGoal(d.id)}
              className={clsx(
                "rounded-xl border-2 p-3 text-left transition",
                progress.dailyGoal === d.id ? "border-gold-400 bg-gold-100/60" : "border-line bg-card hover:border-gold-300"
              )}
            >
              <p className="text-sm font-extrabold">{d.label}</p>
              <p className="mt-0.5 text-[11px] font-semibold text-muted">{d.sub}</p>
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] font-semibold text-muted">
          Current target: {DAILY_XP[progress.dailyGoal]} XP per day.
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="text-sm font-extrabold tracking-widest text-muted uppercase">Audio</h2>
        <button
          onClick={() => setTts(!progress.tts)}
          className="mt-4 flex w-full items-center justify-between rounded-2xl border-2 border-line bg-cream px-4 py-3.5 text-left transition hover:border-pine-300"
        >
          <span className="flex items-center gap-3">
            {progress.tts ? <Volume2 className="h-5 w-5 text-pine-600" /> : <VolumeX className="h-5 w-5 text-muted" />}
            <span>
              <span className="block text-sm font-bold">German audio (text-to-speech)</span>
              <span className="block text-xs text-muted">Plays vocabulary, examples and listening exercises</span>
            </span>
          </span>
          <span className={clsx("relative h-7 w-12 shrink-0 rounded-full transition-colors", progress.tts ? "bg-pine-600" : "bg-line")}>
            <span className={clsx("absolute top-1 h-5 w-5 rounded-full bg-card shadow transition-all", progress.tts ? "left-6" : "left-1")} />
          </span>
        </button>
      </Card>

      <Card className="p-6">
        <h2 className="text-sm font-extrabold tracking-widest text-muted uppercase">Your stats</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: Flame, label: "Streak", value: progress.streak },
            { icon: Zap, label: "Total XP", value: progress.xp },
            { icon: BookOpen, label: "Lessons", value: lessonsDone },
            { icon: Layers, label: "Words", value: words },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-cream p-4 text-center">
              <s.icon className="mx-auto h-4 w-4 text-pine-600" />
              <p className="mt-1.5 text-xl font-extrabold">{s.value}</p>
              <p className="text-[10px] font-bold text-muted">{s.label.toUpperCase()}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] font-semibold text-muted">
          Learning since {new Date(progress.joinedAt).toLocaleDateString()}. All data lives in this browser only — nothing is
          uploaded anywhere.
        </p>
      </Card>

      <Card className="border-clay-100 p-6">
        <h2 className="text-sm font-extrabold tracking-widest text-clay-500 uppercase">Danger zone</h2>
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border-2 border-clay-100 px-4 py-2.5 text-sm font-extrabold text-clay-500 transition hover:bg-clay-100/60"
          >
            <Trash2 className="h-4 w-4" /> Reset all progress
          </button>
        ) : (
          <div className="animate-rise mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-clay-100/60 p-4">
            <img src={dackel} alt="" className="h-12 w-12 object-contain" />
            <p className="flex-1 text-xs font-bold text-clay-600">
              This wipes XP, streak, completed lessons, vocabulary and checklist progress. Are you sure?
            </p>
            <Button variant="danger" className="!py-2.5 text-xs" onClick={() => { resetAll(); setConfirmReset(false); }}>
              Yes, wipe everything
            </Button>
            <Button variant="ghost" className="!py-2.5 text-xs" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        )}
      </Card>

      <p className="pb-4 text-center text-xs font-semibold text-muted">
        <span className="font-display font-bold">Los Geht's</span> — an original German course from A1 to B2. Made for people
        arriving in Germany. 🇩🇪
      </p>
    </div>
  );
}
