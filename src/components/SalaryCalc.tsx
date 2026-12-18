import { useMemo, useState } from "react";
import { clsx } from "clsx";
import { Calculator, Info, Wallet, PiggyBank, Receipt, Landmark } from "lucide-react";
import { calcPayslip, careRate, fmtEur, fmtEur2 } from "@/lib/tax";
import type { TaxClass } from "@/lib/tax";
import { Card } from "@/components/ui";

const CLASSES: { id: TaxClass; label: string; sub: string }[] = [
  { id: 1, label: "I", sub: "Single" },
  { id: 2, label: "II", sub: "Single parent" },
  { id: 3, label: "III", sub: "Married, higher earner" },
  { id: 4, label: "IV", sub: "Married, similar income" },
  { id: 5, label: "V", sub: "Married, lower earner" },
  { id: 6, label: "VI", sub: "Second job" },
];

export default function SalaryCalc() {
  const [annual, setAnnual] = useState(45000);
  const [taxClass, setTaxClass] = useState<TaxClass>(1);
  const [children, setChildren] = useState(0);
  const [church, setChurch] = useState(false);

  const slip = useMemo(() => calcPayslip({ annualGross: annual, taxClass, children, churchTax: church }), [annual, taxClass, children, church]);

  const monthly = annual / 12;

  return (
    <div className="animate-fade space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine-100 text-pine-700">
          <Calculator className="h-5 w-5" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Salary calculator</h1>
          <p className="text-sm font-semibold text-muted">Brutto → Netto: what a German job offer really pays</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Inputs */}
        <Card className="p-6 lg:col-span-2">
          <h2 className="text-sm font-extrabold tracking-widest text-muted uppercase">Your offer</h2>

          <div className="mt-5">
            <div className="flex items-baseline justify-between">
              <label className="text-sm font-bold">Annual gross (Brutto)</label>
              <span className="font-display text-xl font-extrabold text-pine-700">{fmtEur(annual)}</span>
            </div>
            <input
              type="range"
              min={15000}
              max={120000}
              step={1000}
              value={annual}
              onChange={(e) => setAnnual(Number(e.target.value))}
              className="slider-gold mt-3 w-full"
            />
            <div className="mt-1 flex justify-between text-[10px] font-bold text-muted">
              <span>€15k</span>
              <span>€120k</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {[36000, 45000, 55000, 70000].map((v) => (
                <button
                  key={v}
                  onClick={() => setAnnual(v)}
                  className={clsx(
                    "rounded-xl border px-2 py-2 text-xs font-extrabold transition",
                    annual === v ? "border-pine-500 bg-pine-50 text-pine-700" : "border-line bg-card text-muted hover:border-pine-300"
                  )}
                >
                  {v / 1000}k
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <label className="text-sm font-bold">Tax class (Steuerklasse)</label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {CLASSES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setTaxClass(c.id)}
                  className={clsx(
                    "rounded-xl border-2 px-2 py-2.5 text-center transition-all",
                    taxClass === c.id ? "border-pine-500 bg-pine-50" : "border-line bg-card hover:border-pine-300"
                  )}
                >
                  <span className={clsx("block text-sm font-extrabold", taxClass === c.id ? "text-pine-700" : "text-ink")}>{c.label}</span>
                  <span className="mt-0.5 block text-[9px] leading-tight font-semibold text-muted">{c.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between">
              <label className="text-sm font-bold">Children</label>
              <span className="text-xs font-semibold text-muted">affects nursing-care rate ({(careRate(children) * 100).toFixed(2)}%)</span>
            </div>
            <div className="mt-2 flex gap-2">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => setChildren(n)}
                  className={clsx(
                    "h-10 w-10 rounded-xl border-2 text-sm font-extrabold transition",
                    children === n ? "border-pine-500 bg-pine-50 text-pine-700" : "border-line bg-card text-muted hover:border-pine-300"
                  )}
                >
                  {n === 4 ? "4+" : n}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={() => setChurch((c) => !c)}
              className="flex w-full items-center justify-between rounded-2xl border-2 border-line bg-cream px-4 py-3.5 text-left transition hover:border-pine-300"
            >
              <span>
                <span className="block text-sm font-bold">Church tax (Kirchensteuer)</span>
                <span className="block text-xs text-muted">9% of wage tax — only if you're a registered church member</span>
              </span>
              <span
                className={clsx(
                  "relative h-7 w-12 shrink-0 rounded-full transition-colors",
                  church ? "bg-pine-600" : "bg-line"
                )}
              >
                <span
                  className={clsx(
                    "absolute top-1 h-5 w-5 rounded-full bg-card shadow transition-all",
                    church ? "left-6" : "left-1"
                  )}
                />
              </span>
            </button>
          </div>
        </Card>

        {/* Payslip */}
        <Card className="overflow-hidden lg:col-span-3">
          <div className="border-b border-line bg-pine-800 p-6 text-white">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-widest text-gold-300 uppercase">
                  <Wallet className="h-3.5 w-3.5" /> Monthly net
                </p>
                <p className="font-display mt-1 text-5xl font-bold tracking-tight">{fmtEur2(slip.netMonthly)}</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-pine-200">
                  from <b className="text-white">{fmtEur(monthly)}</b> gross
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-pine-700 px-3 py-1 text-xs font-extrabold text-gold-300">
                  <PiggyBank className="h-3.5 w-3.5" /> {slip.netPct}% lands in your account
                </p>
              </div>
            </div>
            {/* net bar */}
            <div className="mt-5 flex h-4 overflow-hidden rounded-full bg-pine-900">
              <div className="bg-gold-400 transition-all duration-500" style={{ width: `${slip.netPct}%` }} title="Net" />
              <div className="bg-clay-400 transition-all duration-500" style={{ width: `${((slip.taxMonthly / monthly) * 100).toFixed(1)}%` }} title="Tax" />
              <div className="bg-pine-400 transition-all duration-500" style={{ width: `${((slip.socialMonthly / monthly) * 100).toFixed(1)}%` }} title="Social" />
            </div>
            <div className="mt-2 flex gap-4 text-[11px] font-bold text-pine-100">
              <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-gold-400" /> Net {fmtEur(slip.netMonthly)}</span>
              <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-clay-400" /> Tax {fmtEur(slip.taxMonthly)}</span>
              <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-pine-400" /> Social {fmtEur(slip.socialMonthly)}</span>
            </div>
          </div>

          <div className="divide-y divide-line-soft">
            {slip.lines.map((line, i) => {
              const isTotal = i === 0;
              const isNet = i === slip.lines.length - 1;
              return (
                <div key={line.de} className={clsx("flex items-center justify-between px-6 py-3.5", isNet && "bg-pine-50")}>
                  <div className="flex items-center gap-3">
                    <span
                      className={clsx(
                        "flex h-8 w-8 items-center justify-center rounded-lg",
                        isNet ? "bg-pine-600 text-white" : isTotal ? "bg-gold-100 text-gold-600" : "bg-cream text-muted"
                      )}
                    >
                      {isNet ? <Landmark className="h-4 w-4" /> : isTotal ? <Receipt className="h-4 w-4" /> : <Info className="h-3.5 w-3.5" />}
                    </span>
                    <div>
                      <p className={clsx("text-sm font-bold", isNet && "text-pine-800")}>{line.label}</p>
                      <p className="text-[11px] font-semibold text-muted">{line.de}</p>
                    </div>
                  </div>
                  <p className={clsx("font-display text-base font-bold tabular-nums", line.amount < 0 ? "text-clay-500" : isNet ? "text-pine-700" : "text-ink")}>
                    {line.amount < 0 ? "−" : ""}{fmtEur2(Math.abs(line.amount))}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-line bg-cream p-5">
            <p className="text-[11px] leading-relaxed font-semibold text-muted">
              <b>Indicative estimate</b> (reference year 2025, employee share, class {taxClass}, {children} child{children === 1 ? "" : "ren"}
              {church ? ", with church tax" : ""}). Simplified model: no solidarity surcharge, no individual allowance details,
              flat-rate contribution ceilings. Your real payslip may differ by a few percent — use it to compare offers, not to
              file taxes. Annual view: <b>{fmtEur(annual)}</b> gross → <b>{fmtEur(slip.netAnnual)}</b> net.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
