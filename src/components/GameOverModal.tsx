import { Handshake, RefreshCw, RotateCcw, X } from "lucide-react";
import { PLAYER_NAMES, type Player } from "@/lib/tic-tac-toe";
import { Button } from "./Button";
import { PixelSprite } from "./PixelCharacter";

interface GameOverModalProps {
  isOpen: boolean;
  winner: Player | null;
  isDraw: boolean;
  taunt?: string;
  onPlayAgain: () => void;
  onEndGame: () => void;
  onClose: () => void;
}

/** Reusable modal shown automatically when a round ends in a win or draw. */
export const GameOverModal = ({
  isOpen,
  winner,
  isDraw,
  taunt = "Too easy! Want to try again?",
  onPlayAgain,
  onEndGame,
  onClose,
}: GameOverModalProps) => {
  if (!isOpen || (!winner && !isDraw)) return null;

  const isWin = Boolean(winner);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isWin ? "Match Winner" : "Match Draw"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-pop-in relative w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-7 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {winner ? (
          <div className="flex flex-col items-center">
            <div className="relative mb-3 max-w-[260px] rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-800 shadow-xs dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
              &ldquo;{taunt}&rdquo;
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r border-b border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>
            <div className="animate-win-jump mt-1">
              <PixelSprite
                player={winner}
                mood="win"
                size={92}
                label={PLAYER_NAMES[winner]}
              />
            </div>
          </div>
        ) : (
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-400">
            <Handshake className="h-8 w-8" />
          </div>
        )}

        <h2 className="mt-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {winner
            ? `${PLAYER_NAMES[winner]} (${winner}) Wins!`
            : "It's a Draw!"}
        </h2>
        <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
          {winner
            ? "Great match! Want to play another round?"
            : "Well played by both sides. Ready for a rematch?"}
        </p>

        <div className="mt-6 flex gap-2.5">
          <Button
            variant="primary"
            className="flex-1 gap-2"
            onClick={onPlayAgain}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </Button>
          <Button
            variant="secondary"
            className="gap-2"
            onClick={onEndGame}
          >
            <RefreshCw className="h-4 w-4" />
            <span>Finish</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
