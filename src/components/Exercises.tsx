import { useEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import { Check, X, Volume2, RotateCcw, Lightbulb, Eye } from "lucide-react";
import type { Exercise } from "@/data/types";
import { ARTICLE_COLORS, SpeakButton } from "@/components/ui";
import { useStore } from "@/lib/store";
import { speak } from "@/lib/speech";

/* ---------- answer normalisation ---------- */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:„“”"']/g, "")
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/\s+/g, " ");
}

export function checkTyped(input: string, accepted: string[]): boolean {
  const n = normalize(input);
  return accepted.some((a) => normalize(a) === n);
}

/* ---------- shared pieces ---------- */

export function Feedback({
  state,
  explain,
  correctText,
  onContinue,
}: {
  state: "idle" | "correct" | "wrong";
  explain?: string;
  correctText?: string;
  onContinue: () => void;
}) {
  if (state === "idle") return null;
  const ok = state === "correct";
  return (
    <div
      className={clsx(
        "animate-rise mt-5 rounded-2xl border-2 p-4",
        ok ? "border-pine-300 bg-pine-50" : "border-clay-100 bg-clay-100/60"
      )}
    >
      <p className={clsx("flex items-center gap-2 text-sm font-extrabold", ok ? "text-pine-700" : "text-clay-600")}>
        {ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
        {ok ? "Richtig! Correct." : "Nicht ganz. Not quite."}
      </p>
      {!ok && correctText && (
        <p className="mt-1 text-sm font-bold text-clay-600">Correct answer: {correctText}</p>
      )}
      {explain && <p className="mt-1 text-sm leading-relaxed text-ink-soft">{explain}</p>}
      <button
        onClick={onContinue}
        className={clsx(
          "mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-extrabold text-white transition",
          ok ? "bg-pine-600 hover:bg-pine-700" : "bg-clay-500 hover:bg-clay-600"
        )}
      >
        Weiter <Check className="h-4 w-4" />
      </button>
    </div>
  );
}

/* ---------- multiple choice ---------- */

function ChoiceExercise({ ex, onResult, onDone }: { ex: Extract<Exercise, { kind: "choice" }>; onResult: (ok: boolean) => void; onDone: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const answered = picked !== null && state !== "idle";

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    const ok = i === ex.answer;
    setState(ok ? "correct" : "wrong");
    onResult(ok);
  };

  const isArticle = ex.options.length === 3 && ex.options.every((o) => o === "der" || o === "die" || o === "das");

  return (
    <div>
      <p className="text-xs font-extrabold tracking-widest text-muted uppercase">{ex.prompt}</p>
      <p className="font-display mt-2 text-2xl leading-snug font-bold">{ex.question}</p>
      <div className={clsx("mt-6 grid gap-3", ex.options.length > 3 ? "sm:grid-cols-2" : "")}>
        {ex.options.map((opt, i) => {
          const art = (["der", "die", "das"] as const).find((a) => opt.toLowerCase() === a);
          return (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={answered}
              className={clsx(
                "rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition-all",
                !answered && "border-line bg-card hover:-translate-y-0.5 hover:border-pine-400 hover:bg-pine-50",
                answered && i === ex.answer && "border-pine-500 bg-pine-50 text-pine-800",
                answered && i === picked && i !== ex.answer && "animate-shake border-clay-500 bg-clay-100 text-clay-600",
                answered && i !== picked && i !== ex.answer && "border-line-soft bg-card/50 text-muted",
                isArticle && art && "text-center text-lg"
              )}
              style={isArticle && art ? { color: answered && i === picked && i !== ex.answer ? undefined : ARTICLE_COLORS[art] } : undefined}
            >
              {opt}
            </button>
          );
        })}
      </div>
      <Feedback state={state} explain={ex.explain} onContinue={onDone} />
    </div>
  );
}

/* ---------- listening ---------- */

function ListenExercise({ ex, tts, onResult, onDone }: { ex: Extract<Exercise, { kind: "listen" }>; tts: boolean; onResult: (ok: boolean) => void; onDone: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const [revealed, setRevealed] = useState(false);
  const answered = picked !== null && state !== "idle";

  useEffect(() => {
    if (tts) speak(ex.audio, 0.8);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (i: number) => {
    if (answered) return;
    setPicked(i);
    const ok = i === ex.answer;
    setState(ok ? "correct" : "wrong");
    onResult(ok);
  };

  return (
    <div>
      <p className="text-xs font-extrabold tracking-widest text-muted uppercase">{ex.prompt}</p>
      <div className="mt-4 flex flex-col items-center gap-3 rounded-3xl bg-pine-800 p-8 text-white">
        <button
          onClick={() => speak(ex.audio, 0.8)}
          disabled={!tts}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-gold-400 text-pine-900 transition hover:scale-105 active:scale-95 disabled:opacity-40"
          aria-label="Play audio again"
        >
          <Volume2 className="h-9 w-9" />
        </button>
        <button
          onClick={() => speak(ex.audio, 0.55)}
          disabled={!tts}
          className="rounded-full bg-pine-700 px-4 py-1.5 text-xs font-bold text-pine-100 transition hover:bg-pine-600 disabled:opacity-40"
        >
          🐢 Slow replay
        </button>
        {!tts && <p className="text-xs text-pine-200">Audio needs a browser with speech synthesis.</p>}
        <button onClick={() => setRevealed((r) => !r)} className="flex items-center gap-1 text-[11px] font-semibold text-pine-300 underline decoration-dotted underline-offset-2">
          <Eye className="h-3 w-3" /> {revealed ? "Hide transcript" : "Can't hear it? Show transcript"}
        </button>
        {revealed && <p className="text-sm font-bold italic text-gold-200">„{ex.audio}“</p>}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {ex.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            disabled={answered}
            className={clsx(
              "rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition-all",
              !answered && "border-line bg-card hover:-translate-y-0.5 hover:border-pine-400 hover:bg-pine-50",
              answered && i === ex.answer && "border-pine-500 bg-pine-50 text-pine-800",
              answered && i === picked && i !== ex.answer && "animate-shake border-clay-500 bg-clay-100 text-clay-600",
              answered && i !== picked && i !== ex.answer && "border-line-soft bg-card/50 text-muted"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
      <Feedback state={state} explain={ex.explain} onContinue={onDone} />
    </div>
  );
}

/* ---------- word order ---------- */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function OrderExercise({ ex, onResult, onDone }: { ex: Extract<Exercise, { kind: "order" }>; onResult: (ok: boolean) => void; onDone: () => void }) {
  const bank = useMemo(() => shuffle([...ex.words, ...(ex.distractors ?? [])]), [ex]);
  const [placed, setPlaced] = useState<number[]>([]); // indexes into bank
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const answered = state !== "idle";

  const place = (bi: number) => {
    if (answered || placed.includes(bi)) return;
    setPlaced((p) => [...p, bi]);
  };
  const remove = (pos: number) => {
    if (answered) return;
    setPlaced((p) => p.filter((_, i) => i !== pos));
  };

  const check = () => {
    const attempt = placed.map((i) => bank[i]).join(" ");
    const ok = normalize(attempt) === normalize(ex.answer.join(" "));
    setState(ok ? "correct" : "wrong");
    onResult(ok);
  };

  return (
    <div>
      <p className="text-xs font-extrabold tracking-widest text-muted uppercase">{ex.prompt}</p>
      {ex.translation && <p className="font-display mt-2 text-xl leading-snug font-bold text-ink-soft">{ex.translation}</p>}

      {/* answer zone */}
      <div
        className={clsx(
          "mt-5 flex min-h-[64px] flex-wrap content-start items-center gap-2 rounded-2xl border-2 border-dashed p-3 transition-colors",
          state === "wrong" ? "animate-shake border-clay-400 bg-clay-100/40" : state === "correct" ? "border-pine-400 bg-pine-50" : "border-line bg-cream"
        )}
      >
        {placed.length === 0 && <span className="px-2 text-sm font-semibold text-muted">Tap the words in the right order…</span>}
        {placed.map((bi, pos) => (
          <button
            key={pos}
            onClick={() => remove(pos)}
            disabled={answered}
            className="animate-pop rounded-xl border-2 border-pine-200 bg-card px-3 py-2 text-sm font-bold text-pine-800 shadow-sm transition hover:border-clay-400"
          >
            {bank[bi]}
          </button>
        ))}
      </div>

      {/* word bank */}
      <div className="mt-4 flex flex-wrap gap-2">
        {bank.map((w, i) => (
          <button
            key={i}
            onClick={() => place(i)}
            disabled={answered || placed.includes(i)}
            className={clsx(
              "rounded-xl border-2 border-line bg-card px-3 py-2 text-sm font-bold transition-all",
              placed.includes(i) ? "invisible" : "hover:-translate-y-0.5 hover:border-pine-400 hover:bg-pine-50",
              answered && "opacity-60"
            )}
          >
            {w}
          </button>
        ))}
      </div>

      {!answered && (
        <div className="mt-5 flex gap-2">
          <button
            onClick={() => setPlaced([])}
            disabled={placed.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-line px-4 py-2.5 text-sm font-bold text-ink-soft transition hover:bg-cream-dark disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
          <button
            onClick={check}
            disabled={placed.length === 0}
            className="btn-shadow rounded-xl bg-pine-700 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-pine-600 disabled:opacity-40 disabled:shadow-none"
          >
            Check
          </button>
        </div>
      )}

      <Feedback state={state} explain={ex.explain} correctText={ex.answer.join(" ")} onContinue={onDone} />
    </div>
  );
}

/* ---------- typing ---------- */

function TypeExercise({ ex, onResult, onDone }: { ex: Extract<Exercise, { kind: "type" }>; onResult: (ok: boolean) => void; onDone: () => void }) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const answered = state !== "idle";

  useEffect(() => {
    inputRef.current?.focus();
  }, [ex]);

  const insert = (ch: string) => {
    if (answered) return;
    const el = inputRef.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + ch + value.slice(end);
    setValue(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  const check = () => {
    if (!value.trim() || answered) return;
    const ok = checkTyped(value, ex.answer);
    setState(ok ? "correct" : "wrong");
    onResult(ok);
  };

  const parts = ex.sentence.split("___");

  return (
    <div>
      <p className="text-xs font-extrabold tracking-widest text-muted uppercase">{ex.prompt}</p>
      <p className="font-display mt-3 text-xl leading-relaxed font-bold">
        {parts[0]}
        <span
          className={clsx(
            "mx-1 inline-block min-w-[90px] rounded-lg border-b-4 px-2 py-0.5 text-center align-baseline",
            state === "correct" ? "border-pine-500 bg-pine-50 text-pine-700" : state === "wrong" ? "animate-shake border-clay-500 bg-clay-100 text-clay-600" : "border-gold-400 bg-gold-100/50"
          )}
        >
          {answered ? (state === "correct" ? value : ex.answer[0]) : value || "\u00A0"}
        </span>
        {parts[1]}
      </p>

      {!answered && (
        <>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="Type in German…"
            className="mt-5 w-full rounded-2xl border-2 border-line bg-card px-4 py-3.5 text-base font-semibold outline-none transition focus:border-pine-400"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
          />
          <div className="mt-2 flex items-center gap-2">
            {["ä", "ö", "ü", "ß"].map((ch) => (
              <button
                key={ch}
                onClick={() => insert(ch)}
                className="h-9 w-9 rounded-lg border border-line bg-card text-sm font-bold text-ink-soft transition hover:border-pine-400 hover:bg-pine-50"
              >
                {ch}
              </button>
            ))}
            {ex.hint && (
              <button
                onClick={() => setShowHint(true)}
                className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-gold-600 hover:underline"
              >
                <Lightbulb className="h-3.5 w-3.5" /> Hint
              </button>
            )}
          </div>
          {showHint && ex.hint && (
            <p className="animate-rise mt-2 rounded-xl bg-gold-100 px-3 py-2 text-xs font-semibold text-gold-600">💡 {ex.hint}</p>
          )}
          <button
            onClick={check}
            disabled={!value.trim()}
            className="btn-shadow mt-4 rounded-xl bg-pine-700 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-pine-600 disabled:opacity-40 disabled:shadow-none"
          >
            Check
          </button>
        </>
      )}

      <Feedback state={state} explain={ex.explain} correctText={ex.answer[0]} onContinue={onDone} />
    </div>
  );
}

/* ---------- matching ---------- */

function MatchExercise({ ex, onResult }: { ex: Extract<Exercise, { kind: "match" }>; onResult: (ok: boolean) => void }) {
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongFlash, setWrongFlash] = useState<[number, number] | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const doneReported = useRef(false);

  const tryPair = (li: number | null, ri: number | null) => {
    if (li === null || ri === null) return;
    if (li === ri) {
      setMatched((m) => {
        const nm = new Set(m);
        nm.add(li);
        if (nm.size === ex.pairs.length && !doneReported.current) {
          doneReported.current = true;
          setTimeout(() => onResult(mistakes === 0), 350);
        }
        return nm;
      });
      setSelL(null);
      setSelR(null);
    } else {
      setWrongFlash([li, ri]);
      setMistakes((n) => n + 1);
      setTimeout(() => {
        setWrongFlash(null);
        setSelL(null);
        setSelR(null);
      }, 500);
    }
  };

  useEffect(() => {
    if (selL !== null && selR !== null) tryPair(selL, selR);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR]);

  const allDone = matched.size === ex.pairs.length;

  return (
    <div>
      <p className="text-xs font-extrabold tracking-widest text-muted uppercase">{ex.prompt}</p>
      <p className="mt-1 text-sm font-semibold text-muted">Tap one from each column to pair them.</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {left.map((pi) => {
            const isMatched = matched.has(pi);
            const isSel = selL === pi;
            const isWrong = wrongFlash?.[0] === pi;
            return (
              <button
                key={`l${pi}`}
                disabled={isMatched || allDone}
                onClick={() => !isMatched && setSelL(pi)}
                className={clsx(
                  "w-full rounded-xl border-2 px-3 py-2.5 text-left text-sm font-bold transition-all",
                  isMatched && "border-pine-300 bg-pine-50 text-pine-600 opacity-70",
                  isWrong && "animate-shake border-clay-500 bg-clay-100",
                  isSel && !isMatched && !isWrong && "border-pine-500 bg-pine-50 scale-[1.02]",
                  !isMatched && !isSel && !isWrong && "border-line bg-card hover:border-pine-300"
                )}
              >
                {ex.pairs[pi].a} {isMatched && "✓"}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {right.map((pi) => {
            const isMatched = matched.has(pi);
            const isSel = selR === pi;
            const isWrong = wrongFlash?.[1] === pi;
            return (
              <button
                key={`r${pi}`}
                disabled={isMatched || allDone}
                onClick={() => !isMatched && setSelR(pi)}
                className={clsx(
                  "w-full rounded-xl border-2 px-3 py-2.5 text-left text-sm font-bold transition-all",
                  isMatched && "border-pine-300 bg-pine-50 text-pine-600 opacity-70",
                  isWrong && "animate-shake border-clay-500 bg-clay-100",
                  isSel && !isMatched && !isWrong && "border-pine-500 bg-pine-50 scale-[1.02]",
                  !isMatched && !isSel && !isWrong && "border-line bg-card hover:border-pine-300"
                )}
              >
                {ex.pairs[pi].b} {isMatched && "✓"}
              </button>
            );
          })}
        </div>
      </div>
      {allDone && (
        <div className="animate-rise mt-5 rounded-2xl border-2 border-pine-300 bg-pine-50 p-4">
          <p className="flex items-center gap-2 text-sm font-extrabold text-pine-700">
            <Check className="h-4 w-4" /> Alle Paare gefunden! All pairs matched{mistakes > 0 ? ` (${mistakes} miss${mistakes === 1 ? "" : "es"})` : ""}.
          </p>
        </div>
      )}
    </div>
  );
}

/* ---------- router ---------- */

export function ExerciseRunner({
  exercise,
  onResult,
  onDone,
}: {
  exercise: Exercise;
  onResult: (ok: boolean) => void;
  onDone: () => void;
}) {
  const { progress } = useStore();
  const reported = useRef(false);

  const handleResult = (ok: boolean) => {
    if (reported.current) return;
    reported.current = true;
    onResult(ok);
  };

  // Reset the report guard whenever a new exercise is shown
  useEffect(() => {
    reported.current = false;
  }, [exercise]);

  const tts = progress.tts;
  const key = `${exercise.kind}-${JSON.stringify(exercise).slice(0, 40)}`;

  return (
    <div key={key} className="animate-rise">
      {exercise.kind === "choice" && <ChoiceExercise ex={exercise} onResult={handleResult} onDone={onDone} />}
      {exercise.kind === "listen" && <ListenExercise ex={exercise} tts={tts} onResult={handleResult} onDone={onDone} />}
      {exercise.kind === "order" && <OrderExercise ex={exercise} onResult={handleResult} onDone={onDone} />}
      {exercise.kind === "type" && <TypeExercise ex={exercise} onResult={handleResult} onDone={onDone} />}
      {exercise.kind === "match" && <MatchExercise ex={exercise} onResult={handleResult} />}
    </div>
  );
}

/** Small helper used by vocab slides */
export function VocabSpeak({ text, enabled }: { text: string; enabled: boolean }) {
  return <SpeakButton text={text} enabled={enabled} />;
}
