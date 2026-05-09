import { LucideIcon } from "lucide-react";

export interface CardData {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}


export interface GameScore {
  name: string;
  moves: number;
  time: number;
  date: number;
}
