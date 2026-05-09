import { motion } from "motion/react";
import { Timer, RefreshCw, Trophy, RotateCcw } from "lucide-react";
import Card from "./Card";
import { CardData } from "../types";

interface GameBoardProps {
  cards: CardData[];
  moves: number;
  time: number;
  matches: number;
  totalPairs: number;
  onCardClick: (id: number) => void;
  onRestart: () => void;
  onViewLeaderboard: () => void;
  playerName: string;
}

export default function GameBoard({
  cards,
  moves,
  time,
  matches,
  totalPairs,
  onCardClick,
  onRestart,
  onViewLeaderboard,
  playerName
}: GameBoardProps) {
  const formatTime = (t: number) => {
    const mins = Math.floor(t / 60);
    const secs = t % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 md:p-8 flex flex-col items-center">
      {/* HUD / Header */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-6 mb-8 bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl shadow-xl">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-1">Active Player</span>
          <h2 className="text-2xl font-display font-bold text-white leading-none">{playerName}</h2>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-1">Moves</span>
            <span className="text-2xl font-mono font-bold text-emerald-400">{moves}</span>
          </div>
          <div className="h-8 w-px bg-zinc-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-1 flex items-center gap-1">
              <Timer className="w-3 h-3" /> Time
            </span>
            <span className="text-2xl font-mono font-bold text-white">{formatTime(time)}</span>
          </div>
          <div className="h-8 w-px bg-zinc-800"></div>
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-1">Pairs</span>
            <span className="text-2xl font-mono font-bold text-emerald-400">{matches}/{totalPairs}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewLeaderboard}
            className="p-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl transition-colors"
            title="Leaderboard"
          >
            <Trophy className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span className="hidden sm:inline">Reset</span>
          </motion.button>
        </div>
      </div>

      {/* Grid */}
      <div className="w-full max-w-4xl grid grid-cols-4 gap-3 md:gap-6 flex-1">
        {cards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            value={card.value}
            isFlipped={card.isFlipped}
            isMatched={card.isMatched}
            onClick={onCardClick}
          />
        ))}

      </div>

      {/* System Footer */}
      <div className="mt-12 text-center">
        <p className="text-[10px] font-mono text-zinc-700 uppercase tracking-[0.4em]">
          Memory Core v2.6.0 // Secure Connection Active
        </p>
      </div>
    </div>
  );
}
