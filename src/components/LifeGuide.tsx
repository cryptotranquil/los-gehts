import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Compass, Check, ChevronDown, CalendarClock, FileText } from "lucide-react";
import { LIFE_SECTIONS } from "@/data/life";
import { useStore } from "@/lib/store";
import { Card, ProgressRing, SpeakButton } from "@/components/ui";

export default function LifeGuide() {
  const { progress, toggleLifeCheck } = useStore();
  const [open, setOpen] = useState<string | null>(LIFE_SECTIONS[0].id);

  const allItems = useMemo(() => LIFE_SECTIONS.flatMap((s) => s.items), []);
  const doneCount = allItems.filter((i) => progress.lifeChecks[i.id]).length;
  const pct = Math.round((doneCount / allItems.length) * 100);

  return (
    <div className="animate-fade space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-100 text-pine-700">
          <Compass className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Life in Germany</h1>
          <p className="text-sm font-semibold text-muted">
            The bureaucracy playbook — from Anmeldung to Einbürgerung, in the order it hits you
          </p>
        </div>
      </div>

      <Card className="flex items-center gap-6 p-6">
        <ProgressRing pct={pct} size={86} stroke={9} color="#1c5437">
          <div className="text-center leading-none">
            <p className="text-lg font-extrabold">{doneCount}</p>
            <p className="text-[9px] font-bold text-muted">/{allItems.length} DONE</p>
          </div>
        </ProgressRing>
        <div>
          <h2 className="font-display text-xl font-bold">Your arrival checklist</h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-ink-soft">
            Tick things off as you complete them — your progress is saved in this browser. The order below is the real
            dependency chain: the Anmeldung unlocks the bank account, which unlocks the phone contract, which makes job
            applications easier…
          </p>
        </div>
      </Card>

      <div className="space-y-4">
        {LIFE_SECTIONS.map((section, si) => {
          const sectionDone = section.items.filter((i) => progress.lifeChecks[i.id]).length;
          const isOpen = open === section.id;
          return (
            <Card key={section.id} className="overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : section.id)}
                className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-cream/60"
              >
                <span
                  className={clsx(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold",
                    sectionDone === section.items.length ? "bg-pine-600 text-white" : "bg-cream-dark text-ink-soft"
                  )}
                >
                  {sectionDone === section.items.length ? <Check className="h-5 w-5" /> : si + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold">
                    {section.title} <span className="ml-1 text-xs font-bold text-muted">· {section.de}</span>
                  </p>
                  <p className="truncate text-xs font-semibold text-muted">{section.summary}</p>
                </div>
                <span className="shrink-0 rounded-full bg-cream px-2.5 py-1 text-[11px] font-extrabold text-ink-soft">
                  {sectionDone}/{section.items.length}
                </span>
                <ChevronDown className={clsx("h-5 w-5 shrink-0 text-muted transition-transform", isOpen && "rotate-180")} />
              </button>

              {isOpen && (
                <div className="animate-rise space-y-3 border-t border-line-soft bg-cream/40 p-5">
                  {section.items.map((item) => {
                    const checked = !!progress.lifeChecks[item.id];
                    return (
                      <div
                        key={item.id}
                        className={clsx(
                          "flex items-start gap-3 rounded-2xl border-2 bg-card p-4 transition-all",
                          checked ? "border-pine-200 bg-pine-50/60" : "border-line-soft"
                        )}
                      >
                        <button
                          onClick={() => toggleLifeCheck(item.id)}
                          aria-label={checked ? "Mark as not done" : "Mark as done"}
                          className={clsx(
                            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all",
                            checked ? "border-pine-600 bg-pine-600 text-white" : "border-line bg-card hover:border-pine-400"
                          )}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className={clsx("text-sm font-extrabold", checked && "text-pine-700 line-through decoration-pine-300")}>
                              {item.title}
                            </p>
                            <span className="inline-flex items-center gap-1 rounded-md bg-cream-dark px-1.5 py-0.5 text-[10px] font-extrabold text-ink-soft">
                              <FileText className="h-2.5 w-2.5" /> {item.de}
                            </span>
                            {item.deadline && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-clay-100 px-1.5 py-0.5 text-[10px] font-extrabold text-clay-600">
                                <CalendarClock className="h-2.5 w-2.5" /> {item.deadline}
                              </span>
                            )}
                            <SpeakButton text={item.de} enabled={progress.tts} size="sm" />
                          </div>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{item.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <p className="pb-2 text-center text-xs font-semibold text-muted">
        Rules change and cities differ — this guide teaches you the vocabulary and the sequence, always verify deadlines with
        your local Amt.
      </p>
    </div>
  );
}
