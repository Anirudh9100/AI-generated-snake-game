import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'SYS.AUDIO.T-01',
    artist: 'GEN_AI.SYNTH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'SYS.AUDIO.T-02',
    artist: 'GEN_AI.CYBER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
  },
  {
    id: 3,
    title: 'SYS.AUDIO.T-03',
    artist: 'GEN_AI.GLITCH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.error("Audio playback error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-black p-4 border-2 border-fuchsia-600 shadow-[0_0_15px_rgba(255,0,255,0.4)] flex flex-col gap-4 relative z-10 px-4">
      {/* Tape-style background element */}
      <div className="absolute top-0 right-0 w-8 h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxwb2x5Z29uIHBvaW50cz0iMCwwIDgsMCAwLDgiIGZpbGw9IiM4MDgwODAiIGZpbGwtb3BhY2l0eT0iMC4xNSIvPjwvc3ZnPg==')] opacity-50" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
      
      <div className="flex items-start justify-between border-b border-fuchsia-600/50 pb-4 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-black border-2 border-cyan-400 flex items-center justify-center relative overflow-hidden ring-2 ring-transparent group neon-glow-cyan">
            {/* Raw fake visualizer */}
            <div className={`absolute inset-0 flex items-end justify-center gap-1 p-2 ${isPlaying ? 'animate-pulse' : 'opacity-30'}`}>
              <div className="w-2 bg-fuchsia-500 h-1/4" />
              <div className="w-2 bg-fuchsia-500 h-3/4" />
              <div className="w-2 bg-cyan-400 h-2/4" />
              <div className="w-2 bg-cyan-400 h-full" />
            </div>
            {/* Crosshair Overlay */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxwb2x5Z29uIHBvaW50cz0iMCwwIDgsMCAwLDgiIGZpbGw9IiM4MDgwODAiIGZpbGwtb3BhY2l0eT0iMC4yIi8+PC9zdmc+')] mix-blend-screen" />
          </div>
          <div className="flex flex-col">
            <h3 className="text-lg md:text-xl font-mono text-cyan-400 uppercase tracking-widest font-bold">
              {currentTrack.title}
            </h3>
            <p className="text-sm text-fuchsia-400 font-pixel mt-1">
              {currentTrack.artist}
            </p>
          </div>
        </div>
        <div className="text-cyan-400 text-2xl font-mono self-start border border-cyan-400 px-2 py-1 bg-cyan-400/10">
          [{currentTrackIndex + 1}/3]
        </div>
      </div>

      <div className="space-y-4 font-mono text-lg relative z-10 w-full mt-2">
        <div className="h-4 bg-black border border-cyan-500/50 p-[2px]">
          <div 
            className="h-full bg-cyan-400 shadow-[0_0_10px_#0ff] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between items-center bg-black/60 pt-2 border-t border-fuchsia-600/30">
          <button 
            onClick={handlePrev}
            className="px-4 py-2 text-cyan-500 border border-cyan-500 hover:bg-cyan-500 hover:text-black transition-colors cursor-pointer active:scale-95 uppercase tracking-widest text-sm"
          >
            &lt;&lt; PREV
          </button>
          
          <button 
            onClick={handlePlayPause}
            className={`px-8 py-2 font-pixel text-sm uppercase transition-all shadow-md active:scale-95 cursor-pointer ${
              isPlaying 
                ? 'bg-fuchsia-500 text-black border-2 border-fuchsia-500 shadow-[0_0_15px_#f0f]' 
                : 'bg-black text-cyan-400 border-2 border-cyan-400 shadow-[0_0_15px_#0ff]'
            }`}
          >
            {isPlaying ? '■ PAUSE' : '► EXEC'}
          </button>
          
          <button 
            onClick={handleNext}
            className="px-4 py-2 text-cyan-500 border border-cyan-500 hover:bg-cyan-500 hover:text-black transition-colors cursor-pointer active:scale-95 uppercase tracking-widest text-sm"
          >
            NEXT &gt;&gt;
          </button>
        </div>
      </div>
    </div>
  );
}
