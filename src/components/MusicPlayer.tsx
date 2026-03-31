import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: '0x01', title: 'NEURAL_AWAKENING.dat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: '0x02', title: 'CYBER_DRIFTER.dat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: '0x03', title: 'VOID_WALKER.dat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => {
        console.error("Audio playback failed:", e);
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  return (
    <div className="neon-border-magenta p-4 bg-black/80 backdrop-blur flex flex-col gap-4 w-full max-w-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-magenta/20">
        <div className="h-full bg-[#ff00ff] transition-all duration-200" style={{ width: `${progress}%` }} />
      </div>
      
      <div className="flex justify-between items-center border-b border-[#ff00ff]/30 pb-2">
        <span className="text-lg md:text-xl font-bold text-[#ff00ff] tracking-widest glitch" data-text="AUDIO_SUBSYSTEM">AUDIO_SUBSYSTEM</span>
        <Volume2 className="w-6 h-6 text-[#00ffff]" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm md:text-base font-bold text-gray-500 glitch" data-text="CURRENT_STREAM:">CURRENT_STREAM:</span>
        <h3 className="text-3xl md:text-4xl font-bold text-[#00ffff] glitch" data-text={TRACKS[currentTrack].title}>
          {TRACKS[currentTrack].title}
        </h3>
        <span className="text-sm md:text-base font-bold text-[#ff00ff] glitch" data-text={`ID: ${TRACKS[currentTrack].id}`}>ID: {TRACKS[currentTrack].id}</span>
      </div>

      <div className="flex items-center justify-between mt-2">
        <button onClick={prevTrack} className="p-2 hover:bg-[#ff00ff]/20 text-[#00ffff] transition-colors border border-transparent hover:border-[#ff00ff]">
          <SkipBack className="w-5 h-5" />
        </button>
        <button onClick={togglePlay} className="p-3 bg-[#00ffff]/10 hover:bg-[#00ffff]/30 text-[#ff00ff] neon-border-cyan transition-all">
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
        </button>
        <button onClick={nextTrack} className="p-2 hover:bg-[#ff00ff]/20 text-[#00ffff] transition-colors border border-transparent hover:border-[#ff00ff]">
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
    </div>
  );
}
