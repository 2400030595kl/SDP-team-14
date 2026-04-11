import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface ConfettiPiece {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
  distance: number;
}

export function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const emojis = ['🎉', '🎊', '✨', '🌟', '⭐', '💫', '🎈'];
    const newPieces: ConfettiPiece[] = [];

    for (let i = 0; i < 28; i++) {
      newPieces.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        duration: 1 + Math.random() * 1.2,
        distance: 200 + Math.random() * 150,
      });
    }

    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ 
            opacity: 1, 
            y: -50, 
            x: `${piece.left}vw`,
            rotate: 0
          }}
          animate={{ 
            opacity: 0, 
            y: piece.distance,
            rotate: 360
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut"
          }}
          className="absolute text-2xl"
        >
          {piece.emoji}
        </motion.div>
      ))}
    </div>
  );
}
