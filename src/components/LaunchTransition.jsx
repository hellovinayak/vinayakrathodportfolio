import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Cpu, Wifi, Zap } from 'lucide-react';

const PHASES = {
  INIT: 'INIT',
  PREPARING: 'PREPARING',
  WARP: 'WARP'
};

const LaunchTransition = ({ isVisible, planetName, onComplete }) => {
  const [phase, setPhase] = useState(PHASES.INIT);
  const [status, setStatus] = useState("Mission Initializing...");
  const [statusIcon, setStatusIcon] = useState("Radio");

  useEffect(() => {
    if (!isVisible) return;

    const runSequence = async () => {
      // Phase 1: INIT (1.2s)
      setStatus("Mission Initializing...");
      setStatusIcon("Radio");
      await new Promise(r => setTimeout(r, 600));
      
      setStatus("Preparing Link to " + planetName.toUpperCase());
      setStatusIcon("Cpu");
      await new Promise(r => setTimeout(r, 600));
      
      // Phase 2: PREPARING (1s)
      setPhase(PHASES.PREPARING);
      setStatus("Establishing Quantum Tunnel...");
      setStatusIcon("Wifi");
      await new Promise(r => setTimeout(r, 1000));

      // Phase 3: WARP (1.2s)
      setPhase(PHASES.WARP);
      setStatus("Engaging Warp Drive...");
      await new Promise(r => setTimeout(r, 1200));

      onComplete();
    };

    runSequence();
  }, [isVisible, planetName, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[500] flex flex-col items-center justify-center overflow-hidden bg-black font-rajdhani">
      {/* Background Starfield */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            initial={{ 
              x: Math.random() * 2000, 
              y: Math.random() * 2000,
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              opacity: Math.random()
            }}
            animate={phase === PHASES.WARP ? {
              height: [2, 600],
              opacity: [0.5, 1, 0],
              y: [null, 3000]
            } : {
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={phase === PHASES.WARP ? {
              duration: 0.3,
              repeat: Infinity,
              delay: Math.random() * 0.3
            } : {
              duration: Math.random() * 3 + 2,
              repeat: Infinity
            }}
          />
        ))}
      </div>

      {/* HUD Frame */}
      <div className="absolute inset-0 border-[1px] border-white/5 pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 border-l-[1px] border-t-[1px] border-primary/20" />
        <div className="absolute top-10 right-10 w-40 h-40 border-r-[1px] border-t-[1px] border-primary/20" />
        <div className="absolute bottom-10 left-10 w-40 h-40 border-l-[1px] border-b-[1px] border-primary/20" />
        <div className="absolute bottom-10 right-10 w-40 h-40 border-r-[1px] border-b-[1px] border-primary/20" />
      </div>

      {/* Top Left Mission Data */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-12 left-12 flex flex-col gap-1 z-50"
      >
        <div className="text-primary/40 text-[10px] tracking-[0.5em] uppercase font-orbitron">MISSION_ID: 0X92-ALFA</div>
        <div className="text-white font-orbitron text-lg tracking-[0.2em]">{planetName.toUpperCase()} PROTOCOL</div>
        <div className="flex gap-2 items-center text-primary/60 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          SYSTEMS_ONLINE
        </div>
      </motion.div>

      {/* Central HUD Content */}
      <motion.div 
        className="flex flex-col items-center gap-12 z-10"
        animate={phase === PHASES.WARP ? { scale: 2, opacity: 0 } : { scale: 1, opacity: 1 }}
      >
        <div className="relative">
          <motion.div 
            className="w-48 h-48 rounded-full border border-primary/10 flex items-center justify-center relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            {/* Spinning Rings */}
            <motion.div 
              className="absolute inset-2 rounded-full border-t border-primary/40"
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={statusIcon}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
              >
                {statusIcon === "Radio" && <Radio className="w-12 h-12 text-primary" />}
                {statusIcon === "Cpu" && <Cpu className="w-12 h-12 text-primary" />}
                {statusIcon === "Wifi" && <Wifi className="w-12 h-12 text-primary" />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="text-center flex flex-col items-center gap-4">
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <h2 className="transition-status-title text-primary font-orbitron text-2xl tracking-[0.4em] uppercase">{status}</h2>
            <div className="w-48 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent mt-2" />
          </motion.div>
          
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-8 h-1 bg-primary/20 rounded-full"
                animate={{ 
                  backgroundColor: phase === PHASES.WARP ? ["rgba(0,210,255,0.2)", "rgba(0,210,255,1)", "rgba(0,210,255,0.2)"] : "rgba(0,210,255,0.2)" 
                }}
                transition={{ delay: i * 0.1, repeat: Infinity, duration: 1 }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom Status Grid */}
      <div className="absolute bottom-20 w-full max-w-4xl px-12 z-50 flex justify-between items-end border-t border-white/5 pt-8">
        <div className="flex gap-12">
          <div className="flex flex-col gap-2">
            <div className="text-primary/40 text-[9px] tracking-widest uppercase font-orbitron">Status</div>
            <div className="flex gap-4 items-center">
              <Zap className="w-4 h-4 text-primary/60" />
              <div className="text-white text-xs font-mono tracking-tighter">PWR: 100%</div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-primary/40 text-[9px] tracking-widest uppercase font-orbitron">Network</div>
            <div className="flex gap-4 items-center">
              <Wifi className="w-4 h-4 text-primary/60" />
              <div className="text-white text-xs font-mono tracking-tighter">LAT: 0.02ms</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="text-primary font-orbitron text-lg tracking-[0.3em]">
            {phase === PHASES.WARP ? "VELOCITY: C" : "STATUS: STANDBY"}
          </div>
          <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-primary"
               initial={{ width: "0%" }}
               animate={{ width: "100%" }}
               transition={{ duration: 3 }}
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaunchTransition;
