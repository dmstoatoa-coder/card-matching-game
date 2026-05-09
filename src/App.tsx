import { useState, useEffect } from "react";
import Login from "./components/Login";
import GameBoard from "./components/GameBoard";
import Leaderboard from "./components/Leaderboard";
import { useGame } from "./hooks/useGame";
import { scoreService } from "./services/scoreService";
import { GameScore } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboardData, setLeaderboardData] = useState<GameScore[]>([]);

  const {
    cards,
    moves,
    time,
    gameStatus,
    handleCardClick,
    initializeGame,
    matches,
    totalPairs
  } = useGame();

  // Load name from local storage on mount
  useEffect(() => {
    const savedName = localStorage.getItem("playerName");
    if (savedName) setPlayerName(savedName);
  }, []);

  // Fetch leaderboard when requested
  useEffect(() => {
    if (showLeaderboard) {
      scoreService.getLeaderboard().then(setLeaderboardData);
    }
  }, [showLeaderboard]);

  // Handle Game Over
  useEffect(() => {
    if (gameStatus === "won" && playerName) {
      scoreService.saveScore({
        name: playerName,
        moves,
        time
      });
    }
  }, [gameStatus, playerName, moves, time]);

  const handleLogin = (name: string) => {
    setPlayerName(name);
    localStorage.setItem("playerName", name);
    initializeGame();
  };

  const handleLogout = () => {
    setPlayerName(null);
    localStorage.removeItem("playerName");
  };

  if (!playerName) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="relative">
      <GameBoard
        cards={cards}
        moves={moves}
        time={time}
        matches={matches}
        totalPairs={totalPairs}
        onCardClick={handleCardClick}
        onRestart={initializeGame}
        onViewLeaderboard={() => setShowLeaderboard(true)}
        playerName={playerName}
      />

      <AnimatePresence>
        {showLeaderboard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/60">
            <Leaderboard 
              scores={leaderboardData} 
              onClose={() => setShowLeaderboard(false)} 
            />
          </div>
        )}
      </AnimatePresence>

      {/* Win Modal Overlay */}
      <AnimatePresence>
        {gameStatus === "won" && !showLeaderboard && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-900 border border-zinc-800 p-12 rounded-3xl text-center max-w-sm shadow-[0_0_50px_rgba(16,185,129,0.2)]"
            >
              <h2 className="text-5xl font-display font-bold text-white mb-4">You Won!</h2>
              <p className="text-zinc-400 mb-8 font-mono">Mission Accomplished. Data Synced to High Table.</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <div className="text-xs font-mono uppercase text-zinc-500 mb-1">Moves</div>
                  <div className="text-2xl font-bold text-emerald-400">{moves}</div>
                </div>
                <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                  <div className="text-xs font-mono uppercase text-zinc-500 mb-1">Time</div>
                  <div className="text-2xl font-bold text-white">
                    {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={initializeGame}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold py-4 rounded-xl transition-all"
                >
                  Play Again
                </button>
                <button
                  onClick={() => setShowLeaderboard(true)}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-4 rounded-xl transition-all"
                >
                  View Leaderboard
                </button>
                <button
                  onClick={handleLogout}
                  className="text-zinc-600 hover:text-zinc-400 text-xs font-mono uppercase tracking-widest mt-4 transition-colors"
                >
                  Switch User
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
