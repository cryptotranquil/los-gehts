import type { ReactNode } from "react";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Flame,
  ClipboardCheck,
  Compass,
  Calculator,
  Settings,
  Zap,
  ClipboardList,
} from "lucide-react";
import { useStore, xpToday } from "@/lib/store";

export type View =
  | "dashboard"
  | "course"
  | "lesson"
  | "review"
  | "life"
  | "exams"
  | "leveltest"
  | "tools"
  | "settings";

const NAV: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "course", label: "Courses", icon: BookOpen },
  { id: "review", label: "Review", icon: Layers },
  { id: "exams", label: "Exam practice", icon: ClipboardList },
  { id: "life", label: "Life in Germany", icon: Compass },
  { id: "leveltest", label: "Level test", icon: ClipboardCheck },
  { id: "tools", label: "Salary calculator", icon: Calculator },
  { id: "settings", label: "Settings", icon: Settings },
];

const MOBILE_NAV: View[] = ["dashboard", "course", "review", "exams", "life", "tools"];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-pine-700">
        <span className="absolute top-1.5 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-ink/90" />
        <span className="absolute top-3.5 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-clay-500" />
        <span className="absolute bottom-1.5 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-gold-400" />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="font-display block text-lg font-bold tracking-tight">Los Geht's</span>
          <span className="block text-[10px] font-bold tracking-[0.18em] text-muted uppercase">Deutsch A1–B2</span>
        </span>
      )}
    </div>
  );
}

export function Sidebar({ view, go }: { view: View; go: (v: View) => void }) {
  const { progress } = useStore();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-card lg:flex">
      <div className="px-6 pt-7 pb-5">
        <button onClick={() => go("dashboard")} className="cursor-pointer">
          <Logo />
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => go(item.id)}
            className={clsx(
              "flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors",
              view === item.id || (item.id === "course" && view === "lesson")
                ? "bg-pine-700 text-white"
                : "text-ink-soft hover:bg-cream-dark"
            )}
          >
            <item.icon className="h-[18px] w-[18px]" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="m-3 rounded-2xl bg-cream p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-extrabold text-clay-500">
            <Flame className="h-4 w-4" /> {progress.streak} day{progress.streak === 1 ? "" : "s"}
          </span>
          <span className="flex items-center gap-1.5 text-sm font-extrabold text-gold-600">
            <Zap className="h-4 w-4" /> {xpToday(progress)} XP
          </span>
        </div>
        <p className="mt-2 text-xs leading-snug text-muted">
          {progress.name ? `Weiter so, ${progress.name}!` : "Keep the streak alive — one lesson a day."}
        </p>
      </div>
    </aside>
  );
}

export function MobileHeader({ go }: { go: (v: View) => void }) {
  const { progress } = useStore();
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
      <button onClick={() => go("dashboard")} className="cursor-pointer">
        <Logo />
      </button>
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-clay-100 px-2.5 py-1 text-xs font-extrabold text-clay-500">
          <Flame className="h-3.5 w-3.5" /> {progress.streak}
        </span>
        <span className="flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-xs font-extrabold text-gold-600">
          <Zap className="h-3.5 w-3.5" /> {xpToday(progress)}
        </span>
        <button
          onClick={() => go("settings")}
          aria-label="Settings"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-ink-soft"
        >
          <Settings className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

export function MobileNav({ view, go }: { view: View; go: (v: View) => void }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-md">
        {MOBILE_NAV.map((id) => {
          const item = NAV.find((n) => n.id === id)!;
          const active = view === id || (id === "course" && view === "lesson");
          return (
            <button
              key={id}
              onClick={() => go(id)}
              className={clsx(
                "flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-bold transition-colors",
                active ? "text-pine-700" : "text-muted"
              )}
            >
              <item.icon className={clsx("h-5 w-5", active && "scale-110")} />
              {item.label === "Life in Germany" ? "Life" : item.label === "Salary calculator" ? "Tools" : item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function Main({ children, view, go }: { children: ReactNode; view: View; go: (v: View) => void }) {
  return (
    <div className="lg:pl-64">
      <MobileHeader go={go} />
      <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-28 sm:px-6 lg:pb-10">{children}</main>
      <MobileNav view={view} go={go} />
    </div>
  );
}
