import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { Article, LevelId } from "@/data/types";

export const ARTICLE_COLORS: Record<Article, string> = {
  der: "#2e6be6",
  die: "#db2777",
  das: "#17924b",
};

export const LEVEL_META: Record<LevelId, { color: string; soft: string; label: string }> = {
  A1: { color: "#17924b", soft: "#e6f4ec", label: "Beginner" },
  A2: { color: "#2e6be6", soft: "#e8eefb", label: "Elementary" },
  B1: { color: "#d69a1e", soft: "#fbf0d8", label: "Intermediate" },
  B2: { color: "#c8503c", soft: "#fbe6e2", label: "Upper intermediate" },
};

export function LevelChip({ level, size = "sm" }: { level: LevelId; size?: "sm" | "md" }) {
  const m = LEVEL_META[level];
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full font-bold tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs"
      )}
      style={{ backgroundColor: m.soft, color: m.color }}
    >
      {level}
    </span>
  );
}

export function ArticleTag({ article }: { article?: Article }) {
  if (!article) return null;
  return (
    <span
      className="rounded-md px-1.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white"
      style={{ backgroundColor: ARTICLE_COLORS[article] }}
    >
      {article}
    </span>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  className,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "gold" | "ghost" | "outline" | "danger";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-all duration-150 select-none",
        "disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none",
        variant === "primary" && "btn-shadow bg-pine-700 text-white hover:bg-pine-600 disabled:hover:bg-pine-700",
        variant === "gold" && "btn-shadow-gold bg-gold-400 text-pine-900 hover:bg-gold-300",
        variant === "ghost" && "text-ink-soft hover:bg-cream-dark",
        variant === "outline" && "border-2 border-line bg-card text-ink hover:border-pine-300 hover:bg-pine-50",
        variant === "danger" && "bg-clay-500 text-white hover:bg-clay-600",
        className
      )}
    >
      {children}
    </button>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={clsx("card-shadow rounded-3xl border border-line bg-card", className)}>
      {children}
    </div>
  );
}

export function ProgressRing({
  pct,
  size = 72,
  stroke = 8,
  color = "#1c5437",
  track = "#ece5d6",
  children,
}: {
  pct: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

export function ProgressBar({ pct, color = "#1c5437", className }: { pct: number; color?: string; className?: string }) {
  return (
    <div className={clsx("h-2 w-full overflow-hidden rounded-full bg-cream-dark", className)}>
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${Math.max(0, Math.min(100, pct))}%`, backgroundColor: color }}
      />
    </div>
  );
}

export function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  const colors = ["#1c5437", "#e5b23c", "#c8503c", "#2e6be6", "#17924b"];
  const pieces = Array.from({ length: 40 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((i) => (
        <span
          key={i}
          className="absolute top-0 block animate-confetti"
          style={{
            left: `${(i * 97) % 100}%`,
            width: 8 + (i % 3) * 4,
            height: 8 + (i % 4) * 3,
            backgroundColor: colors[i % colors.length],
            borderRadius: i % 3 === 0 ? "50%" : 2,
            animationDelay: `${(i % 12) * 0.12}s`,
            animationDuration: `${2.2 + (i % 5) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}

export function SpeakButton({
  text,
  enabled,
  size = "md",
  className,
}: {
  text: string;
  enabled: boolean;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={`Play audio: ${text}`}
      disabled={!enabled}
      onClick={(e) => {
        e.stopPropagation();
        import("@/lib/speech").then((m) => m.speak(text));
      }}
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-pine-50 text-pine-700 transition hover:bg-pine-100 active:scale-90 disabled:opacity-30",
        size === "sm" ? "h-7 w-7" : "h-9 w-9",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"}
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    </button>
  );
}
