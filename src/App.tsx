import React from 'react';
import { SnakeGame } from './SnakeGame';
import { MusicPlayer } from './MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center py-10 px-4 md:py-20 relative overflow-x-hidden font-mono screen-tear">
      
      {/* Scanlines Overlay - Covers entire screen */}
      <div className="fixed inset-0 z-50 pointer-events-none scanlines opacity-60" />

      {/* Jarring Color Glare */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-fuchsia-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-cyan-400/20 shadow-[0_0_30px_rgba(0,255,255,0.4)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl flex flex-col md:flex-row gap-10 items-center justify-center">
        
        {/* Game Area */}
        <div className="w-full flex-grow flex items-center justify-center relative">
          <SnakeGame />
        </div>

      </div>

      {/* Music Player Area anchored below or part of the layout */}
      <div className="relative z-10 w-full max-w-3xl mt-8">
         <MusicPlayer />
      </div>

    </div>
  );
}
