import type { Player } from "@/lib/tic-tac-toe";

export type CharacterMood = "idle" | "active" | "win" | "lose";

interface PixelCharacterProps {
  player: Player;
  label: string;
  score: number;
  mood: CharacterMood;
}

const PALETTE: Record<
  Player,
  { primary: string; secondary: string; visor: string; badge: string; ring: string }
> = {
  X: {
    primary: "#0284c7",
    secondary: "#38bdf8",
    visor: "#e0f2fe",
    badge: "text-sky-600 dark:text-sky-400",
    ring: "border-sky-400 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40",
  },
  O: {
    primary: "#e11d48",
    secondary: "#fb7185",
    visor: "#ffe4e6",
    badge: "text-rose-600 dark:text-rose-400",
    ring: "border-rose-400 bg-rose-50/70 dark:border-rose-500 dark:bg-rose-950/40",
  },
};

interface PixelSpriteProps {
  player: Player;
  mood: CharacterMood;
  size?: number;
  label?: string;
}

/** Reusable 8-bit pixel-art SVG sprite for Player X and Player O. */
export const PixelSprite = ({
  player,
  mood,
  size = 84,
  label = player,
}: PixelSpriteProps) => {
  const colors = PALETTE[player];
  const armsUp = mood === "win";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Pixel character for ${label}`}
    >
      {/* Crown on win, or antenna/ears */}
      {mood === "win" ? (
        <>
          <rect x="3" y="0" width="1" height="1" fill="#facc15" />
          <rect x="5" y="0" width="2" height="1" fill="#facc15" />
          <rect x="8" y="0" width="1" height="1" fill="#facc15" />
          <rect x="3" y="1" width="6" height="1" fill="#eab308" />
        </>
      ) : player === "X" ? (
        <>
          {/* Robot antenna */}
          <rect x="5" y="0" width="2" height="1" fill={colors.secondary} />
          <rect x="5" y="1" width="2" height="1" fill={colors.primary} />
        </>
      ) : (
        <>
          {/* Cat-like pixel ears */}
          <rect x="3" y="1" width="1" height="1" fill={colors.primary} />
          <rect x="8" y="1" width="1" height="1" fill={colors.primary} />
        </>
      )}

      {/* Head */}
      <rect x="3" y="2" width="6" height="4" fill={colors.primary} />
      <rect x="4" y="3" width="4" height="2" fill={colors.visor} />

      {/* Eyes */}
      {mood === "lose" ? (
        <>
          <rect x="4" y="4" width="1" height="1" fill="#18181b" />
          <rect x="7" y="4" width="1" height="1" fill="#18181b" />
        </>
      ) : (
        <>
          <rect x="4" y="3" width="1" height="2" fill="#18181b" />
          <rect x="7" y="3" width="1" height="2" fill="#18181b" />
        </>
      )}

      {/* Torso */}
      <rect x="3" y="6" width="6" height="3" fill={colors.secondary} />
      <rect x="5" y="7" width="2" height="1" fill={colors.visor} />

      {/* Arms (raised when winning!) */}
      {armsUp ? (
        <>
          <rect x="1" y="4" width="2" height="2" fill={colors.primary} />
          <rect x="9" y="4" width="2" height="2" fill={colors.primary} />
        </>
      ) : (
        <>
          <rect x="1" y="6" width="2" height="2" fill={colors.primary} />
          <rect x="9" y="6" width="2" height="2" fill={colors.primary} />
        </>
      )}

      {/* Legs */}
      <rect x="3" y="9" width="2" height="2" fill={colors.primary} />
      <rect x="7" y="9" width="2" height="2" fill={colors.primary} />
    </svg>
  );
};

/** Reusable 8-bit pixel-art character card for Player X and Player O. */
export const PixelCharacter = ({
  player,
  label,
  score,
  mood,
}: PixelCharacterProps) => {
  const colors = PALETTE[player];
  const isHighlighted = mood === "active" || mood === "win";

  return (
    <aside
      aria-label={`${label} (${player})`}
      className={`flex w-full max-w-[190px] flex-col items-center rounded-2xl border-2 p-4 transition-all duration-300 ${
        mood === "lose"
          ? "border-zinc-200 bg-zinc-100 opacity-55 grayscale dark:border-zinc-800 dark:bg-zinc-900/60"
          : isHighlighted
            ? `${colors.ring} shadow-sm`
            : "border-zinc-200 bg-white opacity-80 dark:border-zinc-800 dark:bg-zinc-900"
      }`}
    >
      <span className={`text-xs font-bold uppercase tracking-wider ${colors.badge}`}>
        {label} ({player})
      </span>

      <div
        className={`my-3 ${
          mood === "win"
            ? "animate-win-jump"
            : mood === "active"
              ? "animate-float"
              : ""
        }`}
      >
        <PixelSprite player={player} mood={mood} label={label} />
      </div>

      <span className="font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">
        {score}
      </span>
      <span className="mt-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
        {mood === "win"
          ? "Winner!"
          : mood === "active"
            ? "Your turn"
            : mood === "lose"
              ? "Nice try!"
              : "Waiting"}
      </span>
    </aside>
  );
};
