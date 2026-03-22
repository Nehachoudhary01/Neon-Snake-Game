import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function App() {
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "BOOT_SEQUENCE_INITIATED",
    "KERNEL_LOADED_0x00FF",
    "NEURAL_LINK_ESTABLISHED",
    "GRID_SYNC_COMPLETE",
    "AWAITING_COMMAND..."
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        "PACKET_LOSS_DETECTED_IN_SECTOR_4",
        "ENCRYPTING_USER_METRICS",
        "VOLTAGE_SPIKE_DETECTED",
        "BUFFER_OVERFLOW_IN_CORE",
        "SIGNAL_INTERFERENCE_DETECTED",
        "SYNCHRONIZING_TEMPORAL_FLUX"
      ];
      setSystemLogs(prev => [...prev.slice(-4), logs[Math.floor(Math.random() * logs.length)]]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black relative flex flex-col items-center py-12 px-4 selection:bg-neon-pink selection:text-black">
      {/* CRT Scanline Effect */}
      <div className="scanline" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="z-10 flex flex-col items-center gap-12 w-full max-w-6xl"
      >
        <div className="flex flex-col items-center gap-6 w-full">
          <header className="text-center space-y-8 group cursor-default border-4 border-double border-neon-cyan p-12 relative w-full max-w-4xl bg-black/40 backdrop-blur-sm">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-neon-pink -translate-x-2 -translate-y-2" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-neon-pink translate-x-2 -translate-y-2" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-neon-pink -translate-x-2 translate-y-2" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-neon-pink translate-x-2 translate-y-2" />

            <motion.h1 
              className="text-5xl md:text-7xl font-pixel tracking-tighter uppercase glitch-text leading-tight"
            >
              <span className="text-neon-cyan">NEON</span>
              <span className="text-white mx-4">SNAKE</span>
              <span className="text-neon-pink">& BEATS</span>
            </motion.h1>
            
            <div className="flex flex-col gap-2">
              <p className="text-neon-cyan font-mono text-sm uppercase tracking-[0.8em] animate-pulse">
                SYSTEM_STATUS: OPERATIONAL
              </p>
              <p className="text-white/20 font-mono text-[10px] uppercase tracking-[0.4em]">
                RETRO_FUTURIST_INTERFACE_v2.0.6
              </p>
            </div>
          </header>
        </div>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* Left Sidebar - System Specs */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-6">
            <div className="p-6 bg-black border-2 border-neon-cyan/40 relative group">
              <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h4 className="text-neon-pink text-xs font-pixel uppercase tracking-widest mb-6 border-b border-neon-pink/20 pb-2">PROTOCOL_01</h4>
              <ul className="space-y-4 text-xs font-mono tracking-wider text-neon-cyan/80">
                <li className="flex items-center gap-3">
                  <span className="text-neon-pink">&gt;&gt;</span>
                  CONSUME_DATA_NODES
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-neon-pink">&gt;&gt;</span>
                  AVOID_PERIMETER_BREACH
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-neon-pink">&gt;&gt;</span>
                  PREVENT_SELF_COLLISION
                </li>
              </ul>
            </div>
            
            <div className="p-6 bg-black border-2 border-neon-pink/40">
              <h4 className="text-neon-cyan text-xs font-pixel uppercase tracking-widest mb-6 border-b border-neon-cyan/20 pb-2">SYSTEM_LOG</h4>
              <p className="text-[10px] text-white/40 leading-relaxed font-mono uppercase">
                THE_GRID_IS_A_CONSTRUCT_OF_YOUR_OWN_MAKING. CHASE_THE_LIGHT. IGNORE_THE_VOID.
              </p>
            </div>
          </div>

          {/* Center - The Core */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute -inset-4 border border-neon-cyan/20 pointer-events-none" />
            <SnakeGame />
          </div>

          {/* Right Sidebar - Audio Engine */}
          <div className="lg:col-span-3 flex flex-col gap-8 items-center lg:items-end">
            <MusicPlayer />
            
            <div className="w-full p-6 bg-black border-2 border-neon-cyan/40 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-neon-cyan uppercase font-pixel tracking-tighter">AUDIO_LINK</span>
                <span className="text-[10px] font-bold text-neon-pink animate-pulse">ACTIVE</span>
              </div>
              <div className="flex gap-2 h-8 items-end">
                {[1,2,3,4,5,6,7,8].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ height: [4, 24, 4] }}
                    transition={{ repeat: Infinity, duration: 0.4, delay: i * 0.05 }}
                    className="flex-1 bg-neon-cyan"
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-16 w-full max-w-5xl space-y-8">
          {/* Machine Feed */}
          <div className="bg-black border-2 border-neon-pink/30 p-6 font-mono text-[11px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-pink/20" />
            <div className="flex flex-col gap-2">
              <AnimatePresence mode="popLayout">
                {systemLogs.map((log, i) => (
                  <motion.div
                    key={log + i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center gap-4"
                  >
                    <span className="text-neon-pink font-bold">CMD_ID_{i.toString().padStart(3, '0')}</span>
                    <span className="text-white/40">|</span>
                    <span className="text-neon-cyan tracking-widest">{log}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="text-center text-white/10 text-[9px] font-pixel uppercase tracking-[0.8em]">
            TERMINAL_ID_AIS_0922_2026
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
