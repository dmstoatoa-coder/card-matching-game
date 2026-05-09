import { motion } from "motion/react";
import { Trophy, Timer, Hash, User } from "lucide-react";
import { GameScore } from "../types";

interface LeaderboardProps {
  scores: GameScore[];
  onClose: () => void;
}

export default function Leaderboard({ scores, onClose }: LeaderboardProps) {
  // Sort scores: fewer moves first, then faster time
  const sortedScores = [...scores].sort((a, b) => {
    if (a.moves !== b.moves) return a.moves - b.moves;
    return a.time - b.time;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
    >
      <div className="bg-emerald-500 p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Trophy className="text-zinc-950 w-8 h-8" />
          <h2 className="text-2xl font-display font-bold text-zinc-950">Hall of Fame</h2>
        </div>
        <button 
          onClick={onClose}
          className="bg-zinc-950/20 hover:bg-zinc-950/40 text-zinc-950 font-bold px-4 py-2 rounded-lg transition-colors text-sm"
        >
          Back to Game
        </button>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-4 gap-4 mb-4 px-4 text-xs font-mono uppercase tracking-widest text-zinc-500">
          <div className="flex items-center gap-1"><Hash className="w-3 h-3"/> Rank</div>
          <div className="flex items-center gap-1"><User className="w-3 h-3"/> Player</div>
          <div className="flex items-center gap-1">Moves</div>
          <div className="flex items-center gap-1"><Timer className="w-3 h-3"/> Time</div>
        </div>

        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          {sortedScores.length === 0 ? (
            <div className="text-center py-12 text-zinc-600 font-mono italic">
              No records yet. Be the first to join the legends!
            </div>
          ) : (
            sortedScores.map((score, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`grid grid-cols-4 gap-4 p-4 rounded-xl border border-transparent transition-all
                  ${index === 0 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-zinc-950/50 hover:border-zinc-800'}
                `}
              >
                <div className="flex items-center font-display font-bold text-lg">
                  {index === 0 && <Trophy className="w-4 h-4 text-yellow-500 mr-2" />}
                  #{index + 1}
                </div>
                <div className="font-medium text-white truncate">{score.name}</div>
                <div className="text-zinc-400 font-mono">{score.moves}</div>
                <div className="text-zinc-400 font-mono">
                  {Math.floor(score.time / 60)}:{(score.time % 60).toString().padStart(2, '0')}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <div className="p-4 bg-zinc-950/30 border-t border-zinc-800 flex justify-center">
        <p className="text-[10px] text-zinc-600 font-mono uppercase tracking-tighter">
          Global Protocol Synchronized
        </p>
      </div>
    </motion.div>
  );
}
