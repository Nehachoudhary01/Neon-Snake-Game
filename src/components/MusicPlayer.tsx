import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, List, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEON_DREAMS',
    artist: 'SYNTH_CORE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'CYBER_PULSE',
    artist: 'DIGITAL_ECHO',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400'
  },
  {
    id: '3',
    title: 'MIDNIGHT_DRIVE',
    artist: 'RETRO_FUTURE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [aiMood, setAiMood] = useState<string>('');
  const [isGeneratingMood, setIsGeneratingMood] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
    setAiMood('');
  };

  const generateMood = async () => {
    setIsGeneratingMood(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze sonic frequency of "${currentTrack.title}" by "${currentTrack.artist}". Provide a cryptic, machine-like vibe description. Max 10 words. Use uppercase and underscores.`,
      });
      setAiMood(response.text?.toUpperCase().replace(/\s+/g, '_') || 'NEON_PULSE_DETECTED');
    } catch (error) {
      setAiMood('GRID_HUM_STABLE');
    } finally {
      setIsGeneratingMood(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-black border-4 border-neon-pink p-6 flex flex-col gap-5 relative overflow-hidden">
      {/* Visualizer Background */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 opacity-20 pointer-events-none flex items-end gap-1 px-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [5, Math.random() * 60 + 10, 5] : 5 }}
            transition={{ repeat: Infinity, duration: 0.3, delay: i * 0.02 }}
            className="flex-1 bg-neon-cyan"
          />
        ))}
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      <div className="flex justify-between items-start z-10">
        <div className="flex gap-4 items-center">
          <div className="relative w-16 h-16 border-2 border-neon-cyan overflow-hidden">
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover grayscale brightness-150 contrast-125"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-neon-cyan/20 mix-blend-overlay" />
          </div>

          <div className="overflow-hidden">
            <h3 className="text-lg font-pixel text-white tracking-tighter glitch-text">
              {currentTrack.title}
            </h3>
            <p className="text-neon-cyan font-pixel text-[10px] uppercase tracking-widest opacity-80">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <button 
          onClick={() => setShowPlaylist(!showPlaylist)}
          className={`p-2 border-2 transition-colors ${showPlaylist ? 'bg-neon-cyan border-neon-cyan text-black' : 'border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan'}`}
        >
          <List size={18} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showPlaylist ? (
          <motion.div 
            key="playlist"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="space-y-1 z-10"
          >
            {DUMMY_TRACKS.map((track, idx) => (
              <button
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(idx);
                  setIsPlaying(true);
                  setAiMood('');
                }}
                className={`w-full flex items-center justify-between p-2 border-2 font-pixel text-[10px] transition-all ${
                  currentTrackIndex === idx 
                    ? 'bg-neon-cyan border-neon-cyan text-black' 
                    : 'bg-black border-neon-cyan/20 text-neon-cyan/60 hover:border-neon-cyan/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span>{idx + 1}</span>
                  <span className="uppercase">{track.title}</span>
                </div>
                {currentTrackIndex === idx && isPlaying && (
                  <div className="flex gap-0.5">
                    {[1,2,3].map(i => (
                      <motion.div key={i} animate={{ height: [2, 8, 2] }} transition={{ repeat: Infinity, duration: 0.2, delay: i * 0.05 }} className="w-0.5 bg-black" />
                    ))}
                  </div>
                )}
              </button>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="controls"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5 z-10"
          >
            {/* AI Mood Section */}
            <div className="bg-black border-2 border-neon-cyan/30 p-3 min-h-[50px] flex flex-col justify-center relative">
              {!aiMood && !isGeneratingMood ? (
                <button 
                  onClick={generateMood}
                  className="flex items-center gap-2 text-[9px] font-pixel text-neon-cyan uppercase tracking-[0.2em] mx-auto hover:text-white transition-colors"
                >
                  <Sparkles size={10} /> ANALYZE_SONIC_VIBE
                </button>
              ) : (
                <div className="text-center">
                  {isGeneratingMood ? (
                    <motion.div 
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ repeat: Infinity, duration: 0.5 }}
                      className="text-[9px] font-pixel text-neon-cyan uppercase tracking-widest"
                    >
                      SCANNING_FREQUENCIES...
                    </motion.div>
                  ) : (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-[10px] text-neon-pink font-pixel tracking-tighter glitch-text"
                    >
                      {aiMood}
                    </motion.p>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="relative h-2 bg-neon-cyan/20 border border-neon-cyan/30">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-neon-cyan"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", bounce: 0, duration: 0.1 }}
                />
              </div>
              <div className="flex justify-between text-[8px] font-pixel text-neon-cyan/60 uppercase">
                <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : 0}:{(audioRef.current ? Math.floor(audioRef.current.currentTime % 60) : 0).toString().padStart(2, '0')}</span>
                <span>{audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) : 0}:{(audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration % 60) : 0).toString().padStart(2, '0')}</span>
              </div>
            </div>

            <div className="flex justify-center items-center gap-10">
              <button 
                onClick={handlePrev}
                className="text-neon-cyan/60 hover:text-neon-cyan transition-colors"
              >
                <SkipBack size={20} />
              </button>
              
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-12 h-12 flex items-center justify-center bg-neon-cyan text-black border-2 border-white hover:bg-white transition-colors"
              >
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
              </button>

              <button 
                onClick={handleNext}
                className="text-neon-cyan/60 hover:text-neon-cyan transition-colors"
              >
                <SkipForward size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 px-4 py-2 bg-neon-cyan/10 border-2 border-neon-cyan/20 z-10">
        <button 
          onClick={() => setVolume(v => v === 0 ? 0.7 : 0)}
          className="transition-colors text-neon-cyan/40 hover:text-neon-cyan"
        >
          {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <div className="flex-1 relative h-1 bg-neon-cyan/20">
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan"
            animate={{ width: `${volume * 100}%` }}
            transition={{ type: "spring", bounce: 0, duration: 0.1 }}
          />
        </div>
      </div>
    </div>
  );
};
