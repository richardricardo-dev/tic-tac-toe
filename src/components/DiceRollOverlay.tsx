import { Circle, Dices, X } from "lucide-react";
import { PLAYER_NAMES, type Player } from "@/lib/tic-tac-toe";

interface DiceRollOverlayProps {
  isOpen: boolean;
  isRolling: boolean;
  result: Player | null;
  onClose: () => void;
}

/** Full-screen spinning dice overlay to reveal who goes first. */
export const DiceRollOverlay = ({
  isOpen,
  isRolling,
  result,
  onClose,
}: DiceRollOverlayProps) => {
  if (!isOpen) return null;

  const isX = result === "X";
  const accentText = isX
    ? "text-sky-600 dark:text-sky-400"
    : "text-rose-600 dark:text-rose-400";
  const accentBorder = isX
    ? "border-sky-400 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/60"
    : "border-rose-400 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/60";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rolling dice for first turn"
      onClick={!isRolling ? onClose : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div className="animate-pop-in flex w-full max-w-xs flex-col items-center rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        {isRolling ? (
          <>
            <div className="animate-dice-spin flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-zinc-300 bg-zinc-50 text-zinc-700 shadow-inner dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <Dices className="h-11 w-11 stroke-[1.75]" />
            </div>
            <p className="mt-5 text-base font-semibold text-zinc-900 dark:text-zinc-100">
              Rolling the dice...
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Deciding who goes first
            </p>
          </>
        ) : (
          <>
            <div
              className={`animate-pop-in flex h-24 w-24 items-center justify-center rounded-2xl border-2 shadow-sm ${accentBorder} ${accentText}`}
            >
              {isX ? (
                <X className="h-12 w-12 stroke-[2.75]" />
              ) : (
                <Circle className="h-11 w-11 stroke-[2.75]" />
              )}
            </div>
            <p className="mt-5 text-lg font-bold text-zinc-900 dark:text-zinc-100">
              <span className={accentText}>
                {result ? `${PLAYER_NAMES[result]} (${result})` : ""}
              </span>{" "}
              goes first!
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Click anywhere to start
            </p>
          </>
        )}
      </div>
    </div>
  );
};
