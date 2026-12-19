export type Player = "X" | "O";
export type CellValue = Player | null;
export type BoardState = CellValue[];

export const PLAYER_NAMES: Record<Player, string> = {
  X: "Nova",
  O: "Blaze",
};

export interface WinResult {
  winner: Player;
  line: [number, number, number];
}

export const WINNING_LINES: readonly [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/** Create a fresh 3x3 empty board. */
export const createEmptyBoard = (): BoardState => {
  return Array<CellValue>(9).fill(null);
};

/** Return the winning player and 3-cell line, or null if there is no winner yet. */
export const calculateWinner = (board: BoardState): WinResult | null => {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const first = board[a];
    if (first && first === board[b] && first === board[c]) {
      return { winner: first, line };
    }
  }
  return null;
};

/** Return true when all 9 squares are filled. */
export const isBoardFull = (board: BoardState): boolean => {
  return board.every((cell) => cell !== null);
};

/** Randomly pick which player goes first. */
export const getRandomPlayer = (): Player => {
  return Math.random() < 0.5 ? "X" : "O";
};

export const WIN_TAUNTS: readonly string[] = [
  "Too easy! Want to try again?",
  "Skill issue? Just kidding!",
  "Is that all you've got? Warm-up round!",
  "GG EZ! Don't cry now!",
  "Lost again? Better practice first!",
];

/** Pick a playful random taunt for the winning character. */
export const getRandomTaunt = (): string => {
  return WIN_TAUNTS[Math.floor(Math.random() * WIN_TAUNTS.length)];
};
