import { useState } from "react";
import { Award, BookOpenCheck, Clock3, Headphones, RotateCcw, Volume2, ArrowRight, Check, X } from "lucide-react";
import { DRIVE_CHAPTERS, DRIVE_EXAMS, A1_LISTENING_PREVIEW } from "@/data/driveMaterials";
import { Card, LevelChip, Button } from "@/components/ui";
import { speak } from "@/lib/speech";
import type { View } from "@/components/Shell";

export default function ExamPrep({ go }: { go: (v: View) => void }) {
  const [selectedExam, setSelectedExam] = useState("start-deutsch-1");
  const [questionIndex, setQuestionIndex] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [finished, setFinished] = useState(false);
  const exam = DRIVE_EXAMS.find((item) => item.id === selectedExam)!;
  const question = questionIndex === null ? null : A1_LISTENING_PREVIEW[questionIndex];

  const begin = () => {
    setQuestionIndex(0);
    setPicked(null);
    setScore(0);
    setAnswered(0);
    setFinished(false);
  };
  const choose = (optionIndex: number) => {
    if (picked !== null || !question) return;
    setPicked(optionIndex);
    setAnswered((n) => n + 1);
    if (optionIndex === question.answer) setScore((n) => n + 1);
  };
  const next = () => {
    if (questionIndex === null) return;
    if (questionIndex >= A1_LISTENING_PREVIEW.length - 1) setFinished(true);
    else setQuestionIndex(questionIndex + 1);
    setPicked(null);
  };
  const reset = () => { setQuestionIndex(null); setFinished(false); setPicked(null); };

  return (
    <div className="animate-fade space-y-7">
      <header>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-100 text-pine-700"><BookOpenCheck className="h-5 w-5" /></span>
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">Exam practice</h1>
            <p className="text-sm font-semibold text-muted">Exam formats and a first listening preview from your Drive export.</p>
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <section className="space-y-3">
          <div className="flex items-end justify-between gap-3">
            <div><h2 className="font-display text-xl font-bold">Exam formats in your folder</h2><p className="text-xs font-semibold text-muted">7 structured exam files · Goethe/telc · A1–B2</p></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DRIVE_EXAMS.map((item) => (
              <button key={item.id} onClick={() => { setSelectedExam(item.id); reset(); }} className={`rounded-3xl border-2 p-4 text-left transition ${selectedExam === item.id ? "border-pine-500 bg-pine-50/60 shadow-sm" : "border-line bg-card hover:border-pine-300"}`}>
                <div className="flex items-start justify-between gap-2"><LevelChip level={item.level} /><span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-extrabold text-muted">{item.family}</span></div>
                <h3 className="mt-3 text-sm font-extrabold">{item.name}</h3>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold text-muted"><Clock3 className="h-3.5 w-3.5" />{item.minutes} minutes</p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-soft">{item.overview}</p>
              </button>
            ))}
          </div>
        </section>

        <Card className="p-5 sm:p-6">
          {questionIndex === null && !finished && (
            <>
              <p className="text-xs font-extrabold uppercase tracking-widest text-gold-600">Selected format</p>
              <h2 className="font-display mt-2 text-2xl font-bold">{exam.name}</h2>
              <div className="mt-3 flex flex-wrap gap-2">{exam.modules.map((module) => <span key={module} className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-ink-soft">{module}</span>)}</div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">{exam.overview}</p>
              {selectedExam === "start-deutsch-1" ? (
                <>
                  <div className="mt-5 rounded-2xl bg-pine-800 p-4 text-white">
                    <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-gold-300 uppercase"><Headphones className="h-4 w-4" /> A1 listening · 6 questions</div>
                    <p className="mt-2 text-xs leading-relaxed text-pine-100">A sample listening set from the Start Deutsch 1 exam data. Playback here uses your browser's German speech voice, not the original recording.</p>
                  </div>
                  <Button className="mt-5 w-full" onClick={begin}>Start listening preview <ArrowRight className="h-4 w-4" /></Button>
                </>
              ) : (
                <div className="mt-5 rounded-2xl border border-line bg-cream p-4 text-xs font-semibold leading-relaxed text-ink-soft">The format and module overview are imported. The app currently includes question-level interactive practice for the A1 listening preview; the remaining Drive test banks have not yet been imported into the player.</div>
              )}
            </>
          )}

          {question && !finished && (
            <div>
              <div className="flex items-center justify-between"><span className="rounded-full bg-pine-100 px-3 py-1 text-xs font-extrabold text-pine-700">Listening preview</span><span className="text-xs font-extrabold text-muted">{questionIndex! + 1} / {A1_LISTENING_PREVIEW.length}</span></div>
              <div className="mt-4 h-1.5 rounded-full bg-cream-dark"><div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${((questionIndex! + 1) / A1_LISTENING_PREVIEW.length) * 100}%` }} /></div>
              <button onClick={() => speak(question.audio, 0.82)} className="mt-5 flex w-full items-center gap-3 rounded-2xl bg-pine-800 p-4 text-left text-white transition hover:bg-pine-700">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-400 text-pine-900"><Volume2 className="h-5 w-5" /></span>
                <span><span className="block text-sm font-extrabold">Play German audio</span><span className="block text-[11px] text-pine-100">Synthesized from the exam script</span></span>
              </button>
              <p className="font-display mt-5 text-xl font-bold">{question.prompt}</p>
              <p className="mt-1 text-xs font-semibold text-muted">{question.gloss}</p>
              <div className="mt-4 space-y-2">{question.options.map((option, i) => {
                const isCorrect = picked !== null && i === question.answer;
                const isWrongPick = picked === i && i !== question.answer;
                return <button key={i} disabled={picked !== null} onClick={() => choose(i)} className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3 text-left text-sm font-bold transition ${isCorrect ? "border-pine-500 bg-pine-50 text-pine-800" : isWrongPick ? "border-clay-400 bg-clay-100 text-clay-600" : "border-line bg-card hover:border-pine-300"}`}>
                  {option}{isCorrect && <Check className="h-4 w-4 text-pine-600" />}{isWrongPick && <X className="h-4 w-4 text-clay-500" />}
                </button>;
              })}</div>
              {picked !== null && <div className="mt-4 rounded-xl bg-cream p-3 text-xs font-semibold text-ink-soft">{picked === question.answer ? "Richtig!" : `Not quite. Correct answer: ${question.options[question.answer]}`}</div>}
              <Button disabled={picked === null} className="mt-4 w-full" onClick={next}>{questionIndex === A1_LISTENING_PREVIEW.length - 1 ? "See result" : "Next question"}<ArrowRight className="h-4 w-4" /></Button>
            </div>
          )}

          {finished && (
            <div className="py-6 text-center">
              <Award className="mx-auto h-12 w-12 text-gold-500" />
              <p className="font-display mt-3 text-3xl font-bold">{score} / {A1_LISTENING_PREVIEW.length}</p>
              <p className="mt-1 text-sm font-semibold text-ink-soft">Listening preview complete</p>
              <p className="mt-3 text-xs text-muted">{answered === A1_LISTENING_PREVIEW.length ? "Your answers are ready for a review." : "You can try this set again whenever you like."}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2"><Button variant="outline" onClick={begin}><RotateCcw className="h-4 w-4" /> Try again</Button><Button onClick={reset}>Back to exam formats</Button></div>
            </div>
          )}
        </Card>
      </div>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3"><div><h2 className="font-display text-xl font-bold">Chapter and vocabulary samples</h2><p className="text-xs font-semibold text-muted">A starter import from two A1 chapter vocabulary files</p></div><Button variant="outline" onClick={() => go("review")}>Open word review <ArrowRight className="h-4 w-4" /></Button></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {DRIVE_CHAPTERS.map((chapter) => <Card key={chapter.id} className="p-5"><div className="flex items-center justify-between"><LevelChip level={chapter.level} /><span className="flex items-center gap-1 text-xs font-bold text-muted"><Clock3 className="h-3.5 w-3.5" />{chapter.estimatedMinutes} min</span></div><h3 className="font-display mt-3 text-lg font-bold">{chapter.title}</h3><p className="mt-1 text-xs leading-relaxed text-ink-soft">{chapter.importedWordCount} of {chapter.sourceWordCount} source words are in the review deck.</p><div className="mt-3 h-1.5 rounded-full bg-cream-dark"><div className="h-full rounded-full bg-pine-500" style={{ width: `${(chapter.importedWordCount / chapter.sourceWordCount) * 100}%` }} /></div></Card>)}
        </div>
      </section>
      <p className="pb-3 text-center text-[11px] font-semibold text-muted">Imported from your Google Drive folder “Ankomo / ankommo_export”. This is a starter integration, not a full course or full mock-exam import.</p>
    </div>
  );
}
