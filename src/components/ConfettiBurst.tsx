interface ConfettiPiece {
  left: string;
  delay: string;
  color: string;
  size: string;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { left: "4%", delay: "0ms", color: "bg-sky-500", size: "h-3 w-2" },
  { left: "10%", delay: "140ms", color: "bg-emerald-500", size: "h-2.5 w-2.5" },
  { left: "16%", delay: "60ms", color: "bg-amber-400", size: "h-3.5 w-2" },
  { left: "22%", delay: "220ms", color: "bg-rose-500", size: "h-2.5 w-2" },
  { left: "28%", delay: "90ms", color: "bg-violet-500", size: "h-3 w-2.5" },
  { left: "34%", delay: "180ms", color: "bg-sky-400", size: "h-2.5 w-2" },
  { left: "40%", delay: "30ms", color: "bg-emerald-400", size: "h-3.5 w-2" },
  { left: "46%", delay: "250ms", color: "bg-amber-500", size: "h-2.5 w-2.5" },
  { left: "52%", delay: "110ms", color: "bg-rose-400", size: "h-3 w-2" },
  { left: "58%", delay: "200ms", color: "bg-violet-400", size: "h-2.5 w-2" },
  { left: "64%", delay: "50ms", color: "bg-sky-500", size: "h-3.5 w-2.5" },
  { left: "70%", delay: "160ms", color: "bg-emerald-500", size: "h-2.5 w-2" },
  { left: "76%", delay: "80ms", color: "bg-amber-400", size: "h-3 w-2" },
  { left: "82%", delay: "240ms", color: "bg-rose-500", size: "h-3 w-2.5" },
  { left: "88%", delay: "120ms", color: "bg-violet-500", size: "h-2.5 w-2" },
  { left: "94%", delay: "40ms", color: "bg-sky-400", size: "h-3.5 w-2" },
];

interface ConfettiBurstProps {
  active: boolean;
}

/** Full-screen reusable CSS confetti celebration overlay. */
export const ConfettiBurst = ({ active }: ConfettiBurstProps) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {CONFETTI_PIECES.map((piece, index) => (
        <span
          key={index}
          style={{ left: piece.left, animationDelay: piece.delay }}
          className={`animate-confetti absolute -top-4 rounded-xs ${piece.size} ${piece.color}`}
        />
      ))}
    </div>
  );
};
