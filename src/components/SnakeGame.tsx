import React, { useState, useEffect, useCallback } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }
      
      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prev => {
        const head = prev[0];
        const newHead = { x: head.x + direction.x, y: head.y + direction.y };

        // Wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          generateFood();
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, 120);
    return () => clearInterval(interval);
  }, [direction, food, gameOver, isPaused, generateFood]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex justify-between w-full max-w-[400px] px-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-[#ff00ff]">SCORE_REGISTER</span>
          <span className="text-2xl text-[#00ffff] font-bold">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-[#ff00ff]">STATUS</span>
          <span className={`text-lg ${gameOver ? 'text-red-500 glitch' : isPaused ? 'text-yellow-500' : 'text-[#00ffff]'}`} data-text={gameOver ? 'FATAL_ERR' : isPaused ? 'SUSPENDED' : 'ACTIVE'}>
            {gameOver ? 'FATAL_ERR' : isPaused ? 'SUSPENDED' : 'ACTIVE'}
          </span>
        </div>
      </div>

      <div className="relative neon-border-cyan bg-black/90 p-1 w-full max-w-[400px] aspect-square">
        <div 
          className="grid bg-[#050505] w-full h-full" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full border-[0.5px] border-[#00ffff]/5 ${
                  isHead ? 'bg-[#ff00ff] shadow-[0_0_10px_#ff00ff] z-10' :
                  isBody ? 'bg-[#00ffff] shadow-[0_0_5px_#00ffff] opacity-80' :
                  isFood ? 'bg-white shadow-[0_0_8px_white] animate-pulse' :
                  'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm">
            <h2 className="text-4xl text-red-500 mb-2 glitch" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
            <p className="text-[#00ffff] mb-6">FINAL_SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-6 py-2 border border-[#ff00ff] text-[#ff00ff] hover:bg-[#ff00ff]/20 transition-colors uppercase tracking-widest text-sm"
            >
              Reboot_Sequence
            </button>
          </div>
        )}
      </div>
      
      <div className="text-xs text-gray-500 flex gap-4">
        <span>[W,A,S,D] / ARROWS : NAVIGATE</span>
        <span>[SPACE] : PAUSE</span>
      </div>
    </div>
  );
}
