import React from 'react';
import { useSnakeGame } from './useSnakeGame';
import { Play } from 'lucide-react';

export function SnakeGame() {
  const { snake, food, isGameOver, isPaused, score, resetGame, GRID_SIZE } = useSnakeGame();

  const renderGrid = () => {
    const cells = [];
    const cellSize = 100 / GRID_SIZE;

    // Render Food
    cells.push(
      <div
        key="food"
        className="bg-fuchsia-500 z-10 rounded-none neon-glow-accent opacity-90 animate-pulse"
        style={{
          width: `${cellSize}%`,
          height: `${cellSize}%`,
          position: 'absolute',
          left: `${food.x * cellSize}%`,
          top: `${food.y * cellSize}%`,
          boxShadow: 'inset 0 0 0 2px black'
        }}
      />
    );

    // Render Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      const cellClass = isHead
        ? 'bg-cyan-400 z-20 rounded-none neon-glow-cyan opacity-100'
        : 'bg-cyan-600 z-10 rounded-none opacity-80';

      cells.push(
        <div
          key={`snake-${index}`}
          className={cellClass}
          style={{
            width: `${cellSize}%`,
            height: `${cellSize}%`,
            position: 'absolute',
            left: `${segment.x * cellSize}%`,
            top: `${segment.y * cellSize}%`,
            boxShadow: 'inset 0 0 0 2px black'
          }}
        />
      );
    });

    return cells;
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto px-4 z-10">
      <div className="flex items-center justify-between w-full mb-4 px-2">
        <h2 
          className="text-2xl md:text-3xl font-pixel font-bold uppercase tracking-widest text-cyan-400 neon-glow-primary glitch-text"
          data-text="SYS:SNAKE"
        >
          SYS:SNAKE
        </h2>
        <div className="text-xl md:text-2xl font-mono neon-text-accent font-bold text-fuchsia-400">
          [ {score.toString().padStart(4, '0')} ]
        </div>
      </div>

      <div className="relative w-full aspect-square bg-[#050505] border-2 border-cyan-500/50 shadow-2xl backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,255,0.2)]"
           style={{
             backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
             backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
           }}>
        {renderGrid()}

        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 z-20 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm border-4 border-fuchsia-600/50">
            {isGameOver ? (
              <>
                <h3 className="text-xl md:text-3xl font-pixel font-bold text-fuchsia-500 mb-2 neon-glow-accent tracking-widest uppercase glitch-text" data-text="SYSTEM FAILURE">
                  SYSTEM FAILURE
                </h3>
                <p className="text-cyan-400 font-mono text-xl mb-6 neon-glow-primary">ERR_SCORE: {score}</p>
                <button
                  onClick={resetGame}
                  className="px-6 py-3 bg-black hover:bg-magenta-950/20 border-2 border-fuchsia-500 text-fuchsia-400 font-pixel uppercase text-sm transition-all shadow-[0_0_15px_rgba(255,0,255,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
                >
                  REBOOT_SEQ
                </button>
              </>
            ) : (
              isPaused && (
                <>
                  <div className="w-16 h-16 border-4 border-cyan-400 flex items-center justify-center mb-6 neon-glow-cyan animate-pulse">
                    <div className="w-4 h-8 bg-cyan-400 mx-1"></div>
                    <div className="w-4 h-8 bg-cyan-400 mx-1"></div>
                  </div>
                  <h3 className="text-xl font-pixel font-bold text-cyan-400 tracking-[0.2em] uppercase neon-glow-primary">
                    SYS.HALTED
                  </h3>
                  <p className="text-fuchsia-400 text-lg mt-4 font-mono uppercase glitch-text" data-text="AWAITING INPUT [SPACE]">AWAITING INPUT [SPACE]</p>
                </>
              )
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-sm md:text-base font-mono text-cyan-500 flex justify-between w-full px-2 border-t border-cyan-500/30 pt-2 bg-black/60">
        <span>&gt; MOV [ARROWS]</span>
        <span>&gt; HALT [SPACE]</span>
      </div>
    </div>
  );
}
