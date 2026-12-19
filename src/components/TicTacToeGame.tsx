"use client";

import { Dices, RefreshCw, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  calculateWinner,
  createEmptyBoard,
  getRandomPlayer,
  getRandomTaunt,
  isBoardFull,
  PLAYER_NAMES,
  type BoardState,
  type Player,
} from "@/lib/tic-tac-toe";
import { Board } from "./Board";
import { Button } from "./Button";
import { ConfettiBurst } from "./ConfettiBurst";
import { DiceRollOverlay } from "./DiceRollOverlay";
import { GameOverModal } from "./GameOverModal";
import { PixelCharacter, type CharacterMood } from "./PixelCharacter";
import { ScoreCard } from "./ScoreCard";
import { StatusBanner } from "./StatusBanner";

interface Scores {
  X: number;
  O: number;
  draws: number;
}

const INITIAL_SCORES: Scores = { X: 0, O: 0, draws: 0 };

/** Main interactive Tic-Tac-Toe game container. */
export const TicTacToeGame = () => {
  const [board, setBoard] = useState<BoardState>(createEmptyBoard);
  const [startingPlayer, setStartingPlayer] = useState<Player>("X");
  const [isXNext, setIsXNext] = useState(true);
  const [scores, setScores] = useState<Scores>(INITIAL_SCORES);
  const [diceOpen, setDiceOpen] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [diceResult, setDiceResult] = useState<Player | null>(null);
  const [endModalOpen, setEndModalOpen] = useState(false);
  const [winTaunt, setWinTaunt] = useState("");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearDiceTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearDiceTimers();
  }, []);

  const applyRandomStarter = () => {
    const first = getRandomPlayer();
    setStartingPlayer(first);
    setIsXNext(first === "X");
    return first;
  };

  const handleRollStarter = () => {
    clearDiceTimers();
    setDiceOpen(true);
    setIsRolling(true);
    setDiceResult(null);

    const rollTimer = setTimeout(() => {
      const winnerStarter = applyRandomStarter();
      setDiceResult(winnerStarter);
      setIsRolling(false);

      const closeTimer = setTimeout(() => {
        setDiceOpen(false);
      }, 1100);
      timersRef.current.push(closeTimer);
    }, 900);

    timersRef.current.push(rollTimer);
  };

  const handleCloseDice = () => {
    clearDiceTimers();
    setDiceOpen(false);
  };

  const winResult = calculateWinner(board);
  const winner = winResult?.winner ?? null;
  const isDraw = !winner && isBoardFull(board);
  const isGameOver = Boolean(winner || isDraw);
  const currentPlayer: Player = isXNext ? "X" : "O";

  const handleSquareClick = (index: number) => {
    if (board[index] !== null || isGameOver) return;

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const nextWin = calculateWinner(nextBoard);
    if (nextWin) {
      setScores((prev) => ({
        ...prev,
        [nextWin.winner]: prev[nextWin.winner] + 1,
      }));
      setWinTaunt(getRandomTaunt());
      const modalTimer = setTimeout(() => setEndModalOpen(true), 450);
      timersRef.current.push(modalTimer);
      return;
    }

    if (isBoardFull(nextBoard)) {
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      const modalTimer = setTimeout(() => setEndModalOpen(true), 450);
      timersRef.current.push(modalTimer);
      return;
    }

    setIsXNext((prev) => !prev);
  }

  const handleNewRound = () => {
    clearDiceTimers();
    setEndModalOpen(false);
    setBoard(createEmptyBoard());
    applyRandomStarter();
  };

  const handleResetScores = () => {
    clearDiceTimers();
    setEndModalOpen(false);
    setBoard(createEmptyBoard());
    applyRandomStarter();
    setScores(INITIAL_SCORES);
  };

  const hasMoves = board.some((cell) => cell !== null);

  const getCharacterMood = (player: Player): CharacterMood => {
    if (winner) return winner === player ? "win" : "lose";
    if (isDraw) return "idle";
    return currentPlayer === player ? "active" : "idle";
  }

  return (
    <>
      <ConfettiBurst active={Boolean(winner)} />
      <DiceRollOverlay
        isOpen={diceOpen}
        isRolling={isRolling}
        result={diceResult}
        onClose={handleCloseDice}
      />
      <GameOverModal
        isOpen={endModalOpen}
        winner={winner}
        isDraw={isDraw}
        taunt={winTaunt}
        onPlayAgain={handleNewRound}
        onEndGame={handleResetScores}
        onClose={() => setEndModalOpen(false)}
      />
      <div className="grid w-full max-w-5xl grid-cols-2 items-center justify-items-center gap-4 md:grid-cols-[190px_minmax(0,500px)_190px] md:justify-center md:gap-8">
        <div className="col-span-1 flex w-full justify-center md:col-start-1 md:row-start-1">
          <PixelCharacter
            player="X"
            label={PLAYER_NAMES.X}
            score={scores.X}
            mood={getCharacterMood("X")}
          />
        </div>

        <div className="col-span-1 flex w-full justify-center md:col-start-3 md:row-start-1">
          <PixelCharacter
            player="O"
            label={PLAYER_NAMES.O}
            score={scores.O}
            mood={getCharacterMood("O")}
          />
        </div>

        <section className="relative col-span-2 w-full max-w-lg overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-8 md:col-span-1 md:col-start-2 md:row-start-1">
          <header className="mb-5 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Tic-Tac-Toe
            </h1>
            <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              By Richard
            </p>
            <div className="mt-3 flex justify-center">
              <Button
                variant="secondary"
                size="sm"
                className="gap-2"
                onClick={handleRollStarter}
                disabled={hasMoves || isRolling}
                title="Roll the dice to decide who goes first"
              >
                <Dices className="h-4 w-4" />
                <span>First turn: {PLAYER_NAMES[startingPlayer]}</span>
              </Button>
            </div>
          </header>

          <div className="mb-4 grid grid-cols-3 gap-2.5">
            <ScoreCard
              label={`${PLAYER_NAMES.X} (X)`}
              score={scores.X}
              accent="x"
              isActive={!isGameOver && currentPlayer === "X"}
            />
            <ScoreCard label="Draws" score={scores.draws} accent="neutral" />
            <ScoreCard
              label={`${PLAYER_NAMES.O} (O)`}
              score={scores.O}
              accent="o"
              isActive={!isGameOver && currentPlayer === "O"}
            />
          </div>

        <div className="mb-4">
          <StatusBanner
            winner={winner}
            isDraw={isDraw}
            currentPlayer={currentPlayer}
          />
        </div>

        <Board
          board={board}
          winningLine={winResult?.line ?? null}
          disabled={isGameOver}
          onSquareClick={handleSquareClick}
        />

        <div className="mt-5 flex gap-2.5">
          <Button
            variant="primary"
            className="flex-1 gap-2"
            onClick={handleNewRound}
            disabled={!hasMoves}
          >
            <RotateCcw className="h-4 w-4" />
            <span>{isGameOver ? "Play Again" : "Restart Round"}</span>
          </Button>
          <Button
            variant="secondary"
            className="gap-2"
            onClick={handleResetScores}
            disabled={
              !hasMoves && scores.X === 0 && scores.O === 0 && scores.draws === 0
            }
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reset</span>
          </Button>
        </div>
      </section>
      </div>
    </>
  );
};
