import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Layers, RotateCw, Check, BookOpen, PartyPopper } from "lucide-react";
import dackel from "@/assets/dackel.png";
import { vocabPool } from "@/data/course";
import { DRIVE_WORDS } from "@/data/driveMaterials";
import { useStore } from "@/lib/store";
import { ARTICLE_COLORS, LevelChip, SpeakButton, Card, Button } from "@/components/ui";
import type { View } from "@/components/Shell";

type DeckCard = { key: string; de: string; en: string; level: "A1" | "A2" | "B1" | "B2"; lessonId: string; sourceTitle?: string; example?: { de: string; en: string }; status: "learning" | "known" };

export default function Review({ go }: { go: (v: View) => void }) {
  const { progress, setWordStatus } = useStore();
  const pool = useMemo(vocabPool, []);

  const deck = useMemo<DeckCard[]>(() => {
    const cards: DeckCard[] = [];
    for (const w of pool) {
      const key = `${w.lessonId}::${w.de}`;
      const status = progress.words[key];
      if (!status) continue;
      cards.push({ key, de: w.de, en: w.en, level: w.level, lessonId: w.lessonId, example: w.example, status });
    }
    for (const w of DRIVE_WORDS) {
      const key = `drive::${w.id}`;
      cards.push({
        key,
        de: w.de,
        en: w.en,
        level: w.level,
        lessonId: w.chapterId,
        sourceTitle: w.chapterTitle,
        example: { de: w.exampleDe, en: w.exampleEn },
        status: progress.words[key] ?? "learning",
      });
    }
    // Keep order fixed while the learner answers; status changes won't shift cards.
    return cards;
  }, [pool, progress.words]);

  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  const card = deck[idx];
  const learningCount = deck.filter((c) => c.status === "learning").length;

  const answer = (status: "learning" | "known") => {
    if (!card) return;
    setWordStatus(card.key, status);
    setFlipped(false);
    setSessionDone((n) => n + 1);
    if (idx + 1 >= deck.length) setIdx(deck.length);
    else setIdx(idx + 1);
  };

  if (deck.length === 0) {
    return (
      <div className="animate-fade mx-auto max-w-md py-10 text-center">
        <img src={dackel} alt="" className="mx-auto h-40 w-40 animate-float object-contain opacity-90" />
        <h1 className="font-display mt-4 text-3xl font-bold">Your deck is empty</h1>
        <p className="mt-2 text-sm font-semibold text-ink-soft">
          Finish a lesson and its vocabulary lands here automatically — ready for spaced review until every word sticks.
        </p>
        <Button className="mt-6" onClick={() => go("course")}>
          <BookOpen className="h-4 w-4" /> Browse courses
        </Button>
      </div>
    );
  }

  if (idx >= deck.length) {
    return (
      <div className="animate-fade mx-auto max-w-md py-10 text-center">
        <PartyPopper className="mx-auto h-12 w-12 text-gold-500" />
        <h1 className="font-display mt-3 text-3xl font-bold">Session complete!</h1>
        <p className="mt-2 text-sm font-semibold text-ink-soft">
          You reviewed {sessionDone} card{sessionDone === 1 ? "" : "s"}. Words you marked „known“ stay in your vault — come
          back tomorrow to keep the streak burning.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="outline" onClick={() => { setIdx(0); setSessionDone(0); }}>
            <RotateCw className="h-4 w-4" /> Another round
          </Button>
          <Button onClick={() => go("dashboard")}>Back to dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade mx-auto max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Review</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {learningCount} word{learningCount === 1 ? "" : "s"} still learning · {deck.length - learningCount} in your vault
          </p>
        </div>
        <span className="rounded-full bg-card border border-line px-3 py-1.5 text-xs font-extrabold text-muted">
          {idx + 1} / {deck.length}
        </span>
      </div>

      {/* progress ticks */}
      <div className="mt-4 flex gap-1">
        {deck.map((_, i) => (
          <span key={i} className={clsx("h-1.5 flex-1 rounded-full", i < idx ? "bg-pine-500" : i === idx ? "bg-gold-400" : "bg-line")} />
        ))}
      </div>

      <div className="mt-6" style={{ perspective: "1200px" }}>
        <button
          onClick={() => setFlipped((f) => !f)}
          className="block w-full cursor-pointer text-left"
          aria-label="Flip card"
        >
          <div
            className="relative min-h-[300px] w-full transition-transform duration-500"
            style={{ transformStyle: "preserve-3d", transform: flipped ? "rotateY(180deg)" : undefined }}
          >
            {/* front */}
            <div
              className="card-shadow absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border-2 border-pine-100 bg-card p-8 text-center"
              style={{ backfaceVisibility: "hidden" }}
            >
              <LevelChip level={card.level} />
              <p className="font-display mt-4 text-4xl font-bold break-words">{card.de}</p>
              <p className="mt-3 text-xs font-bold tracking-widest text-muted uppercase">Tap to reveal</p>
              <span onClick={(e) => e.stopPropagation()}>
                <SpeakButton text={card.de} enabled={progress.tts} className="mt-4 !h-11 !w-11" />
              </span>
            </div>
            {/* back */}
            <div
              className="card-shadow absolute inset-0 flex flex-col items-center justify-center rounded-[2rem] border-2 border-gold-200 bg-gold-100/60 p-8 text-center"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <LevelChip level={card.level} />
              <p className="font-display mt-4 text-3xl font-bold">{card.en}</p>
              <p className="mt-1.5 text-sm font-semibold text-muted">{card.de}</p>
              {card.example && (
                <div className="mt-4 rounded-2xl bg-card/80 px-4 py-3">
                  <p className="text-sm font-bold text-pine-800">„{card.example.de}“</p>
                  <p className="mt-0.5 text-xs text-muted">{card.example.en}</p>
                </div>
              )}
              <p className="mt-3 text-[11px] font-semibold text-muted">
                from {card.sourceTitle ?? "your course"}
              </p>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => answer("learning")}
          disabled={!flipped}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-clay-100 bg-clay-100/60 px-5 py-4 text-sm font-extrabold text-clay-600 transition hover:bg-clay-100 disabled:opacity-40"
        >
          <RotateCw className="h-4 w-4" /> Still learning
        </button>
        <button
          onClick={() => answer("known")}
          disabled={!flipped}
          className="btn-shadow inline-flex items-center justify-center gap-2 rounded-2xl bg-pine-700 px-5 py-4 text-sm font-extrabold text-white transition hover:bg-pine-600 disabled:opacity-40 disabled:shadow-none"
        >
          <Check className="h-4 w-4" /> Got it!
        </button>
      </div>
      {!flipped && <p className="mt-3 text-center text-xs font-semibold text-muted">Flip the card first, then judge yourself honestly 😉</p>}

      <Card className="mt-8 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pine-100 text-pine-700">
            <Layers className="h-5 w-5" />
          </span>
          <p className="text-xs leading-relaxed font-semibold text-ink-soft">
            <b>How this works:</b> every lesson adds its words to this deck. „Still learning“ keeps a word in the active
            queue; „Got it“ moves it to your vault. Review a little every day — that's spaced repetition, the same idea
            behind flashcard apps.
          </p>
        </div>
      </Card>

      <div className="mt-6 flex flex-wrap gap-2">
        {Object.entries(ARTICLE_COLORS).map(([art, color]) => (
          <span key={art} className="flex items-center gap-1.5 rounded-full bg-card border border-line px-3 py-1 text-[11px] font-bold text-muted">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} /> {art}
          </span>
        ))}
      </div>
    </div>
  );
}
