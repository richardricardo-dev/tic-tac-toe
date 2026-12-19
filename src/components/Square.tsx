import { Circle, X } from "lucide-react";
import type { CellValue } from "@/lib/tic-tac-toe";

interface SquareProps {
  index: number;
  value: CellValue;
  onClick: () => void;
  isWinning?: boolean;
  disabled?: boolean;
}

/** Single Tic-Tac-Toe cell button. */
export const Square = ({
  index,
  value,
  onClick,
  isWinning = false,
  disabled = false,
}: SquareProps) => {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;

  const valueColor =
    value === "X"
      ? "text-sky-600 dark:text-sky-400"
      : value === "O"
        ? "text-rose-600 dark:text-rose-400"
        : "";

  const stateClasses = isWinning
    ? "animate-pop-in border-emerald-500 bg-emerald-50 shadow-sm dark:border-emerald-400 dark:bg-emerald-950/50"
    : "border-zinc-200 bg-white hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:bg-zinc-800/80";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={`Row ${row}, Column ${col}${value ? `, ${value}` : ", empty"}`}
      className={`flex aspect-square w-full items-center justify-center rounded-xl border-2 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 disabled:cursor-default ${
        !disabled && value === null ? "cursor-pointer active:scale-95" : ""
      } ${stateClasses} ${valueColor}`}
    >
      {value === "X" && <X className="h-11 w-11 stroke-[2.75] sm:h-13 sm:w-13" />}
      {value === "O" && <Circle className="h-10 w-10 stroke-[2.75] sm:h-12 sm:w-12" />}
    </button>
  );
};
