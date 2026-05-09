import React, { useState } from "react";
import { motion } from "motion/react";
import { Gamepad2, ArrowRight } from "lucide-react";

interface LoginProps {
  onLogin: (name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[radial-gradient(circle_at_50%_50%,rgba(39,39,42,1)_0%,rgba(9,9,11,1)_100%)]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Gamepad2 className="text-zinc-950 w-10 h-10" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">Memory Master</h1>
          <p className="text-zinc-400 mt-2">Enter your name to start the challenge</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-zinc-500 ml-1">Player Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: PixelMaster"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500 transition-colors"
              autoFocus
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 text-zinc-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            Start Game
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </form>

        <div className="mt-8 pt-8 border-t border-zinc-800">
          <p className="text-center text-xs text-zinc-600 font-mono">© 2026 FLIP MASTER PROTOCOL</p>
        </div>
      </motion.div>
    </div>
  );
}
