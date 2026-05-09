import { motion } from "motion/react";
import { 
  Ghost, 
  Flame, 
  Zap, 
  Snowflake, 
  Heart, 
  Star, 
  Crown, 
  Rocket,
  LucideIcon 
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  ghost: Ghost,
  flame: Flame,
  zap: Zap,
  snowflake: Snowflake,
  heart: Heart,
  star: Star,
  crown: Crown,
  rocket: Rocket,
};

interface CardProps {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: (id: number) => void;
}

export default function Card({ id, value, isFlipped, isMatched, onClick }: CardProps) {
  const Icon = ICON_MAP[value];

  return (
    <div 
      className="relative aspect-square w-full perspective-1000 cursor-pointer"
      onClick={() => !isFlipped && !isMatched && onClick(id)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front of Card (Face down) */}
        <div className="absolute inset-0 backface-hidden bg-zinc-800 border-2 border-zinc-700 rounded-xl flex items-center justify-center shadow-lg">
          <div className="w-12 h-12 rounded-full bg-zinc-700/50 flex items-center justify-center">
            <span className="text-zinc-500 font-display text-2xl font-bold">?</span>
          </div>
        </div>

        {/* Back of Card (Face up) */}
        <div 
          className={`absolute inset-0 backface-hidden rotate-y-180 border-2 rounded-xl flex flex-col items-center justify-center shadow-xl
            ${isMatched ? 'bg-emerald-500/20 border-emerald-500' : 'bg-zinc-100 border-zinc-300'}
          `}
        >
          {Icon ? (
            <Icon className={`w-10 h-10 ${isMatched ? 'text-emerald-400' : 'text-zinc-900'}`} />
          ) : (
            <span className="text-zinc-900 font-bold text-xs uppercase">{value}</span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
