import { useMemo } from "react";
import { ArrowRight, Flame, Zap, BookOpen, Layers, Trophy, Target, Sparkles, ClipboardCheck, ClipboardList, Compass } from "lucide-react";
import dackel from "@/assets/dackel.png";
import { DAILY_XP, useStore, xpToday, todayKey } from "@/lib/store";
import { allLessons, findLesson, levelStats, isLessonUnlocked, vocabPool } from "@/data/course";
import { LEVEL_META, Card, ProgressRing, ProgressBar, LevelChip, SpeakButton, Button } from "@/components/ui";
import type { View } from "@/components/Shell";

const GOAL_COPY: Record<string, { title: string; text: string }> = {
  exam: { title: "Exam mode on", text: "Checkpoint lessons mimic Goethe & telc format. Aim for 80% before the real thing." },
  move: { title: "Bürokratie, meet your friend", text: "The Bürgeramt and Life-in-Germany lessons get you through week one." },
  work: { title: "Career track", text: "B1's jobs unit covers applications, interviews and contract vocabulary." },
  study: { title: "Campus ready", text: "Steady A1→B1 progress plus the Behördendeutsch unit for semester paperwork." },
  travel: { title: "Zugbereit", text: "Bakery, directions and small talk live in the A1 Alltag unit." },
  fun: { title: "Sprachspaß", text: "No deadline, no pressure — just a language getting better every week." },
};

export default function Dashboard({ go, openLesson }: { go: (v: View) => void; openLesson: (id: string) => void }) {
  const { progress } = useStore();
  const flat = useMemo(allLessons, []);

  // Next lesson: first unfinished & unlocked lesson from the user's start level
  const next = useMemo(() => {
    const startIdx = flat.findIndex((x) => x.level.id === progress.startLevel);
    const from = startIdx >= 0 ? startIdx : 0;
    const ordered = [...flat.slice(from), ...flat.slice(0, Math.max(0, from))];
    const found = ordered.find((x) => !progress.completed[x.lesson.id] && isLessonUnlocked(x.lesson.id, progress.completed));
    if (found) return found;
    // everything unlocked is done: replay a completed lesson for half XP
    return ordered.find((x) => progress.completed[x.lesson.id] && x.level.id === progress.startLevel) ?? ordered[0];
  }, [flat, progress.completed, progress.startLevel]);

  const pool = useMemo(vocabPool, []);
  const wordOfDay = useMemo(() => {
    if (pool.length === 0) return null;
    const key = todayKey();
    let h = 0;
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  }, [pool]);

  const learnedWords = Object.keys(progress.words).length;
  const knownWords = Object.values(progress.words).filter((w) => w === "known").length;
  const dailyTarget = DAILY_XP[progress.dailyGoal];
  const todayXp = xpToday(progress);
  const totalLessons = flat.length;
  const doneLessons = Object.keys(progress.completed).length;
  const goalCopy = progress.goal ? GOAL_COPY[progress.goal] : GOAL_COPY.fun;

  const hour = new Date().getHours();
  const greeting = hour < 5 ? "Gute Nacht" : hour < 11 ? "Guten Morgen" : hour < 18 ? "Guten Tag" : "Guten Abend";

  return (
    <div className="animate-fade space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-[2rem] border border-pine-800 bg-pine-800 p-6 text-white sm:p-8">
        <div className="paper-grain absolute inset-0 opacity-20" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-bold tracking-wide text-gold-300">{greeting}, {progress.name || "willkommen"} 👋</p>
            <h1 className="font-display mt-1 text-3xl leading-tight font-bold sm:text-4xl">
              {doneLessons === 0 ? "Dein erstes Kapitel wartet." : "Kleine Schritte, große Wirkung."}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-pine-100">
              {goalCopy.title} — {goalCopy.text}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => openLesson(next.lesson.id)}
                className="btn-shadow-gold inline-flex items-center gap-2 rounded-2xl bg-gold-400 px-6 py-3.5 text-sm font-extrabold text-pine-900 transition hover:bg-gold-300"
              >
                <BookOpen className="h-4 w-4" />
                {progress.completed[next.lesson.id] ? "Repeat: " : ""}{next.lesson.title}
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-2 rounded-full bg-pine-700 px-4 py-2 text-xs font-bold text-pine-100">
                <LevelChip level={next.level.id} /> · {next.lesson.minutes} min · {next.lesson.xp} XP
              </span>
            </div>
          </div>
          <img
            src={dackel}
            alt="Dackel mascot"
            className="mx-auto hidden h-44 w-44 animate-float object-contain drop-shadow-xl sm:block"
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Flame, label: "Day streak", value: String(progress.streak), color: "text-clay-500", bg: "bg-clay-100" },
          { icon: Zap, label: "Total XP", value: progress.xp.toLocaleString(), color: "text-gold-600", bg: "bg-gold-100" },
          { icon: BookOpen, label: "Lessons done", value: `${doneLessons}/${totalLessons}`, color: "text-pine-600", bg: "bg-pine-100" },
          { icon: Layers, label: "Words learned", value: `${knownWords}/${learnedWords}`, color: "text-der", bg: "bg-[#e8eefb]" },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${s.bg} ${s.color}`}>
              <s.icon className="h-[18px] w-[18px]" />
            </span>
            <p className="mt-3 text-2xl font-extrabold tracking-tight">{s.value}</p>
            <p className="text-xs font-semibold text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: daily goal + level progress */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="flex items-center gap-6 p-6">
            <ProgressRing pct={(todayXp / dailyTarget) * 100} size={92} stroke={10} color="#e5b23c">
              <div className="text-center leading-none">
                <p className="text-xl font-extrabold">{todayXp}</p>
                <p className="text-[10px] font-bold text-muted">/ {dailyTarget} XP</p>
              </div>
            </ProgressRing>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-bold">Daily goal</h2>
              <p className="mt-1 text-sm text-ink-soft">
                {todayXp >= dailyTarget
                  ? "Ziel erreicht! Today's goal is done — anything extra is pure bonus XP. 🎉"
                  : `One lesson usually lands you there. ${dailyTarget - todayXp} XP to go.`}
              </p>
              <div className="mt-3 flex gap-1.5">
                {Array.from({ length: 7 }, (_, i) => {
                  const d = new Date(Date.now() - (6 - i) * 86400000);
                  const k = todayKey(d);
                  const hit = (progress.xpByDay[k] ?? 0) >= dailyTarget;
                  return (
                    <span
                      key={k}
                      title={`${k}: ${progress.xpByDay[k] ?? 0} XP`}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                        hit ? "bg-gold-400 text-pine-900" : "bg-cream-dark text-muted"
                      }`}
                    >
                      {["S", "M", "T", "W", "T", "F", "S"][d.getDay()]}
                    </span>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Your journey A1 → B2</h2>
              <button onClick={() => go("course")} className="inline-flex items-center gap-1 text-sm font-bold text-pine-600 hover:text-pine-700">
                Course map <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              {(["A1", "A2", "B1", "B2"] as const).map((id) => {
                const level = flat.find((x) => x.level.id === id)?.level;
                if (!level) return null;
                const st = levelStats(level, progress.completed);
                return (
                  <div key={id}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 font-bold">
                        <LevelChip level={id} size="md" />
                        <span className="hidden sm:inline text-ink-soft">{level.name}</span>
                      </span>
                      <span className="font-semibold text-muted">
                        {st.done}/{st.total} lessons · {st.pct}%
                      </span>
                    </div>
                    <ProgressBar pct={st.pct} color={LEVEL_META[id].color} />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right: word of the day, quick actions, level test result */}
        <div className="space-y-6">
          {wordOfDay && (
            <Card className="relative overflow-hidden p-6">
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gold-100" />
              <p className="relative flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-gold-600 uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Wort des Tages
              </p>
              <div className="relative mt-3 flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-2xl font-bold">{wordOfDay.de}</p>
                  <p className="mt-0.5 text-sm font-semibold text-muted">{wordOfDay.en}</p>
                </div>
                <SpeakButton text={wordOfDay.de} enabled={progress.tts} />
              </div>
              {wordOfDay.example && (
                <div className="relative mt-4 rounded-2xl bg-cream p-3.5">
                  <p className="text-sm font-semibold">„{wordOfDay.example.de}“</p>
                  <p className="mt-0.5 text-xs text-muted">{wordOfDay.example.en}</p>
                  <SpeakButton text={wordOfDay.example.de} enabled={progress.tts} size="sm" className="mt-2" />
                </div>
              )}
              <p className="relative mt-3 text-[11px] font-semibold text-muted">
                From {findLesson(wordOfDay.lessonId)?.level.id ?? "A1"} · {wordOfDay.lessonId && findLesson(wordOfDay.lessonId)?.lesson.title}
              </p>
            </Card>
          )}

          <Card className="p-6">
            <h2 className="font-display text-lg font-bold">Quick actions</h2>
            <div className="mt-3 grid gap-2">
              {[
                { icon: Layers, label: "Review flashcards", sub: `${learnedWords - knownWords} words due`, v: "review" as View },
                { icon: ClipboardCheck, label: "Level test", sub: "10 questions, 5 minutes", v: "leveltest" as View },
                { icon: ClipboardList, label: "Exam practice", sub: "Goethe & telc formats, A1–B2", v: "exams" as View },
                { icon: Compass, label: "Life in Germany", sub: "Anmeldung → Einbürgerung checklist", v: "life" as View },
                { icon: Target, label: "Salary calculator", sub: "Gross → net, German style", v: "tools" as View },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => go(a.v)}
                  className="flex items-center gap-3 rounded-2xl border border-line-soft bg-cream px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-pine-300 hover:bg-pine-50"
                >
                  <a.icon className="h-4.5 w-4.5 h-[18px] w-[18px] text-pine-600" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{a.label}</span>
                    <span className="block truncate text-xs text-muted">{a.sub}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted" />
                </button>
              ))}
            </div>
          </Card>

          {progress.levelTest && (
            <Card className="border-gold-300 bg-gold-100/50 p-6">
              <p className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-gold-600 uppercase">
                <Trophy className="h-4 w-4" /> Level test result
              </p>
              <p className="font-display mt-2 text-2xl font-bold">
                Your level: {progress.levelTest.level}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {progress.levelTest.score}/10 correct · {new Date(progress.levelTest.date).toLocaleDateString()}
              </p>
              <Button variant="outline" className="mt-4 w-full !py-2.5 text-xs" onClick={() => go("leveltest")}>
                Retake the test
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
