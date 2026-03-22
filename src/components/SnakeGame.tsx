import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState } from '../types';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';
const GAME_SPEED = 120;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState<GameState['direction']>(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [highScore, setHighScore] = useState(0);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check collisions
      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isPaused, isGameOver, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-8 p-10 bg-black border-4 border-neon-cyan relative">
      {/* Glitchy Border Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-neon-pink animate-pulse" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-neon-pink animate-pulse" />

      <div className="flex justify-between w-full px-2 items-center">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-widest text-neon-cyan font-pixel">DATA_SCORE</span>
          <span className="text-4xl font-bold text-white font-mono tracking-tighter">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] uppercase tracking-widest text-neon-pink font-pixel flex items-center gap-2">
            <Trophy size={10} /> PEAK_LEVEL
          </span>
          <span className="text-2xl font-bold text-neon-pink font-mono tracking-tighter">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-neon-cyan/50 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-10 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-neon-cyan" />
          ))}
        </div>

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            initial={false}
            animate={{ x: segment.x * 20, y: segment.y * 20 }}
            className={`absolute w-5 h-5 ${
              i === 0 ? 'bg-neon-cyan z-10' : 'bg-neon-cyan/40'
            }`}
          >
            {i === 0 && <div className="absolute inset-1 bg-white animate-pulse" />}
          </motion.div>
        ))}

        {/* Food */}
        <motion.div
          animate={{ 
            scale: [1, 1.5, 1],
            backgroundColor: ['#ff00ff', '#00ffff', '#ff00ff']
          }}
          transition={{ repeat: Infinity, duration: 0.2 }}
          className="absolute w-5 h-5 bg-neon-pink"
          style={{ left: food.x * 20, top: food.y * 20 }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center gap-8 z-20"
            >
              {isGameOver ? (
                <>
                  <h2 className="text-4xl font-pixel text-neon-pink uppercase tracking-tighter glitch-text">SYSTEM_FAILURE</h2>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-4 px-10 py-4 bg-neon-pink text-black font-pixel text-xs hover:bg-white transition-colors uppercase"
                  >
                    <RotateCcw size={16} /> REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-5xl font-pixel text-neon-cyan uppercase tracking-tighter glitch-text">HALTED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-4 px-12 py-5 bg-neon-cyan text-black font-pixel text-xs hover:bg-white transition-colors uppercase"
                  >
                    <Play size={16} fill="currentColor" /> RESUME_LINK
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-neon-cyan/60 text-[9px] uppercase tracking-[0.4em] font-pixel">
        INPUT_ARROWS: MOVE | SPACE: HALT
      </div>
    </div>
  );
};
