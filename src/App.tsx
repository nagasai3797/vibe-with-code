import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen scanlines crt-flicker flex flex-col items-center justify-center p-4 relative">
      {/* Background decorative elements */}
      <div className="absolute top-4 left-4 text-xl md:text-2xl text-[#00ffff] flex flex-col gap-1 pointer-events-none font-bold">
        <span className="glitch" data-text="OS_VERSION: 9.4.2-GLITCH">OS_VERSION: 9.4.2-GLITCH</span>
        <span className="glitch" data-text="MEM_ALLOC: 4096MB">MEM_ALLOC: 4096MB</span>
        <span className="glitch" data-text="SEC_PROTOCOL: DISABLED">SEC_PROTOCOL: DISABLED</span>
      </div>
      <div className="absolute bottom-4 right-4 text-[10px] text-[#ff00ff]/50 flex flex-col gap-1 text-right pointer-events-none">
        <span>SYS.OP.1192</span>
        <span>AWAITING_INPUT...</span>
      </div>

      <header className="mb-8 text-center z-10">
        <h1 className="text-5xl font-bold mb-2 glitch uppercase tracking-tighter" data-text="NEURAL_SNAKE">
          NEURAL_SNAKE
        </h1>
        <p className="text-[#ff00ff] text-sm tracking-widest">AUDIO_VISUAL_SYNC_ESTABLISHED</p>
      </header>

      <main className="flex flex-col lg:flex-row gap-12 items-start justify-center w-full max-w-6xl z-10">
        <div className="flex-1 w-full flex justify-center lg:justify-end">
          <SnakeGame />
        </div>
        
        <div className="flex-1 w-full flex flex-col gap-8 items-center lg:items-start pt-8">
          <div className="max-w-md border-l-2 border-[#ff00ff] pl-4 py-2 bg-[#00ffff]/5">
            <div className="text-xl md:text-2xl text-[#00ffff] font-bold glitch" data-text="WARNING: Prolonged exposure to neural audio streams may cause temporal displacement. Proceed with caution.">
              WARNING: Prolonged exposure to neural audio streams may cause temporal displacement. Proceed with caution.
            </div>
          </div>
          <MusicPlayer />
        </div>
      </main>
    </div>
  );
}
