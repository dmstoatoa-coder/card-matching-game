import { useState, useEffect, useCallback } from "react";
import { 
  Ghost, 
  Flame, 
  Zap, 
  Snowflake, 
  Heart, 
  Star, 
  Crown, 
  Rocket 
} from "lucide-react";
import confetti from "canvas-confetti";
import { CardData } from "../types";

const ICONS_CONFIG = [
  { id: 'ghost', Icon: Ghost },
  { id: 'flame', Icon: Flame },
  { id: 'zap', Icon: Zap },
  { id: 'snowflake', Icon: Snowflake },
  { id: 'heart', Icon: Heart },
  { id: 'star', Icon: Star },
  { id: 'crown', Icon: Crown },
  { id: 'rocket', Icon: Rocket },
];

export function useGame() {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [gameStatus, setGameStatus] = useState<"idle" | "playing" | "won">("idle");
  const [time, setTime] = useState(0);

  const initializeGame = useCallback(() => {
    const deck: CardData[] = [...ICONS_CONFIG, ...ICONS_CONFIG].map((config, index) => ({
      id: index,
      value: config.id,
      isFlipped: false,
      isMatched: false,
    })).sort(() => Math.random() - 0.5);

    // Re-assign IDs after shuffle to ensure they match their array index
    const finalizedDeck = deck.map((card, index) => ({ ...card, id: index }));

    setCards(finalizedDeck);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setGameStatus("playing");
    setTime(0);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameStatus === "playing") {
      timer = setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameStatus]);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || gameStatus !== "playing") return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [firstId, secondId] = newFlipped;

      if (cards[firstId].value === cards[secondId].value) {
        // Match!
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstId].isMatched = true;
            updated[secondId].isMatched = true;
            return updated;
          });
          setMatches(prev => {
            const newMatches = prev + 1;
            if (newMatches === ICONS_CONFIG.length) {
              setGameStatus("won");
              confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#10b981', '#ffffff', '#34d399']
              });
            }
            return newMatches;
          });
          setFlippedCards([]);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => {
            const updated = [...prev];
            updated[firstId].isFlipped = false;
            updated[secondId].isFlipped = false;
            return updated;
          });
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return {
    cards,
    moves,
    time,
    gameStatus,
    handleCardClick,
    initializeGame,
    matches,
    totalPairs: ICONS_CONFIG.length,
  };
}
