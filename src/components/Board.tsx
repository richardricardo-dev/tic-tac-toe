import type { BoardState } from "@/lib/tic-tac-toe";
import { Square } from "./Square";

interface BoardProps {
  board: BoardState;
  winningLine?: readonly number[] | null;
  disabled?: boolean;
  onSquareClick: (index: number) => void;
}

/** Reusable 3x3 Tic-Tac-Toe board grid. */
export const Board = ({
  board,
  winningLine = null,
  disabled = false,
  onSquareClick,
}: BoardProps) => {
  return (
    <div
      role="grid"
      aria-label="Tic-Tac-Toe Board"
      className="grid grid-cols-3 gap-2.5 rounded-2xl bg-zinc-100 p-3 shadow-inner dark:bg-zinc-950 sm:gap-3 sm:p-4"
    >
      {board.map((cell, index) => (
        <Square
          key={index}
          index={index}
          value={cell}
          isWinning={winningLine?.includes(index) ?? false}
          disabled={disabled}
          onClick={() => onSquareClick(index)}
        />
      ))}
    </div>
  );
};
