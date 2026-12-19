import { Handshake, Trophy } from "lucide-react";
import { PLAYER_NAMES, type Player } from "@/lib/tic-tac-toe";

interface StatusBannerProps {
  winner: Player | null;
  isDraw: boolean;
  currentPlayer: Player;
}

/** Displays the current turn, winner, or draw state. */
export const StatusBanner = ({
  winner,
  isDraw,
  currentPlayer,
}: StatusBannerProps) => {
  if (winner) {
    return (
      <div
        role="status"
        className="animate-pop-in flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-center text-sm font-semibold text-emerald-800 shadow-xs dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
      >
        <Trophy className="h-4 w-4 shrink-0" />
        <span>{PLAYER_NAMES[winner]} ({winner}) wins! Congratulations!</span>
      </div>
    );
  }

  if (isDraw) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-sm font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
      >
        <Handshake className="h-4 w-4 shrink-0" />
        <span>It&apos;s a draw!</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-center text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
    >
      Turn:{" "}
      <span
        className={`font-bold ${
          currentPlayer === "X"
            ? "text-sky-600 dark:text-sky-400"
            : "text-rose-600 dark:text-rose-400"
        }`}
      >
        {PLAYER_NAMES[currentPlayer]} ({currentPlayer})
      </span>
    </div>
  );
};
