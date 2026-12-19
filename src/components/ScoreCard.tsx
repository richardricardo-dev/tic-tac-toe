interface ScoreCardProps {
  label: string;
  score: number;
  accent?: "x" | "o" | "neutral";
  isActive?: boolean;
}

const ACCENT_CLASSES = {
  x: "text-sky-600 dark:text-sky-400",
  o: "text-rose-600 dark:text-rose-400",
  neutral: "text-zinc-600 dark:text-zinc-400",
};

/** Reusable score card for player/draw tallying. */
export const ScoreCard = ({
  label,
  score,
  accent = "neutral",
  isActive = false,
}: ScoreCardProps) => {
  return (
    <div
      className={`flex flex-col items-center rounded-xl border px-3 py-2.5 transition-colors ${
        isActive
          ? "border-zinc-900 bg-zinc-50 dark:border-zinc-200 dark:bg-zinc-800/80"
          : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      <span
        className={`text-xs font-semibold uppercase tracking-wider ${ACCENT_CLASSES[accent]}`}
      >
        {label}
      </span>
      <span className="mt-0.5 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        {score}
      </span>
    </div>
  );
};
