import React, { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

interface ActiveServiceHudProps {
  onComplete: () => void;
}

export const ActiveServiceHud: React.FC<ActiveServiceHudProps> = ({ onComplete }) => {
  // CONFIGURATION
  // 1 hour = 3600 seconds.
  const TOTAL_DURATION = 3600; 
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  
  const STAGES = [
    { name: "Hidro-Lavado", color: "text-cyan-400", hex: "#22d3ee", bg: "from-cyan-950 to-blue-950", border: "border-cyan-500/50" },
    { name: "Espuma Activa", color: "text-purple-400", hex: "#c084fc", bg: "from-purple-950 to-fuchsia-950", border: "border-purple-500/50" },
    { name: "Curado Cerámico", color: "text-amber-400", hex: "#fbbf24", bg: "from-amber-950 to-yellow-950", border: "border-amber-500/50" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => {
        if (prev >= TOTAL_DURATION) {
          clearInterval(timer);
          
          // --- NOTIFICATION TRIGGER ---
          // Notify user that car is ready
          if ('Notification' in window && Notification.permission === 'granted') {
             try {
                 new Notification("🏁 ¡Tu auto está listo!", {
                     body: "El servicio iWash ha finalizado. Tu vehículo te espera impecable en la zona de entrega.",
                     icon: "https://cdn-icons-png.flaticon.com/512/744/744465.png", // Generic placeholder or app icon
                     tag: 'iwash-completion',
                     requireInteraction: true
                 });
             } catch (e) {
                 console.log("Notification error:", e);
             }
          }
          
          // Also vibrate the device if supported (Navigator API)
          if (navigator.vibrate) {
              navigator.vibrate([200, 100, 200]);
          }

          onComplete();
          return prev;
        }
        // Speed up factor: 1 real sec = 20 simulation seconds
        return prev + 20; 
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Calculate current stage
  const currentStageIndex = Math.min(Math.floor(elapsedSeconds / 1200), 2);
  const currentStage = STAGES[currentStageIndex];
  const progressPercent = (elapsedSeconds / TOTAL_DURATION) * 100;
  
  const formatTime = (secs: number) => {
    const remaining = Math.max(0, TOTAL_DURATION - secs);
    const m = Math.floor(remaining / 60);
    const s = remaining % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // --- SVG CONSTANTS ---
  const CAR_PATH_D = "M30,120 Q35,110 55,108 L90,105 Q110,75 140,75 L190,77 Q220,80 240,105 L255,107 Q260,110 260,120 L250,120 Q250,110 240,110 L210,110 L210,120 L80,120 L80,110 L50,110 Q40,110 40,120 Z";
  
  // Reusable Worker Parts
  const WorkerBody = ({ color }: { color: string }) => (
    <g>
        {/* Legs - Animated via CSS skew/translate in parent to simulate walking */}
        <path d="M5,50 L5,70 M15,50 L15,70" stroke="#0f172a" strokeWidth="4" />
        {/* Torso */}
        <rect x="0" y="20" width="20" height="30" rx="4" fill={color} />
        {/* Head */}
        <circle cx="10" cy="10" r="6" fill="#cbd5e1" />
        <path d="M4,8 Q10,2 16,8 L18,10 L4,10 Z" fill="#0ea5e9" /> {/* Cap */}
    </g>
  );

  return (
    <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] max-h-[400px] rounded-[2.5rem] overflow-hidden group select-none shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10 bg-[#020617]">
        
        {/* --- ANIMATION STYLES --- */}
        <style>{`
          /* Worker Movement: Patrol from left (40px) to right (240px) and back */
          @keyframes patrol-walk {
            0% { transform: translateX(20px); }
            50% { transform: translateX(240px); }
            100% { transform: translateX(20px); }
          }
          
          /* Bobbing effect for walking */
          @keyframes worker-bob {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-2px); }
            50% { transform: translateY(0); }
            75% { transform: translateY(-2px); }
          }

          /* Arm aiming up and down to cover car height */
          @keyframes arm-aim {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-15deg); }
          }

          /* Water Stream Flow */
          @keyframes water-flow {
            from { stroke-dashoffset: 20; }
            to { stroke-dashoffset: 0; }
          }

          /* Buffing Circular Motion */
          @keyframes buffing-circle {
            from { transform: rotate(0deg) translateX(2px) rotate(0deg); }
            to { transform: rotate(360deg) translateX(2px) rotate(-360deg); }
          }

          /* Car Suspension/Wobble */
          @keyframes car-idle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(1px); }
          }

          .worker-patrol { animation: patrol-walk 12s ease-in-out infinite; }
          .worker-body-bob { animation: worker-bob 1s linear infinite; }
          .arm-working { transform-origin: 15px 25px; animation: arm-aim 3s ease-in-out infinite; }
          .water-stream { stroke-dasharray: 4 2; animation: water-flow 0.2s linear infinite; }
          .buff-motion { animation: buffing-circle 0.5s linear infinite; }
        `}</style>

        {/* --- BACKGROUND --- */}
        <div className={`absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#020617]`}>
            {/* Ambient Lighting based on stage */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1/2 bg-gradient-to-b ${currentStage.bg.replace('from-', 'from-').replace('to-', 'to-transparent ')} opacity-20 blur-3xl rounded-full`}></div>
        </div>

        {/* --- MAIN SCENE --- */}
        <div className="absolute inset-0 z-10 p-4 flex flex-col justify-between">
            
            {/* Header */}
            <div className="flex justify-between items-center animate-slide-up relative z-20">
                 <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: currentStage.hex }}></div>
                    <span className={`text-xs font-black uppercase tracking-widest ${currentStage.color} drop-shadow-md`}>{currentStage.name}</span>
                 </div>
                 <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center">
                    <Timer size={12} className="text-slate-400 mr-2" />
                    <span className="font-mono text-sm font-bold text-white tabular-nums">{formatTime(elapsedSeconds)}</span>
                 </div>
            </div>

            {/* SVG STAGE */}
            <div className="relative flex-1 w-full flex items-center justify-center">
                <svg className="w-full h-full max-w-[500px]" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <linearGradient id="carBodyPaint" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#334155" />
                            <stop offset="40%" stopColor="#475569" />
                            <stop offset="50%" stopColor="#1e293b" />
                            <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                        
                        {/* Clip path for fluids to hit the car exactly */}
                        <clipPath id="carShape">
                            <path d={CAR_PATH_D} />
                        </clipPath>

                        {/* Foam Texture */}
                        <filter id="foamRoughness">
                             <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" />
                             <feDisplacementMap in="SourceGraphic" scale="2" />
                        </filter>
                    </defs>

                    {/* 1. CAR LAYER */}
                    <g className="animate-[car-idle_2s_ease-in-out_infinite]">
                        {/* Shadow */}
                        <ellipse cx="150" cy="125" rx="110" ry="8" fill="black" opacity="0.5" filter="blur(4px)" />

                        {/* Body */}
                        <path d={CAR_PATH_D} fill="url(#carBodyPaint)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                        <path d="M100,102 L190,83 Q210,85 225,102 Z" fill="#0f172a" stroke="#475569" strokeWidth="0.5" />
                        
                        {/* Wheels */}
                        <g transform="translate(65, 120)">
                            <circle r="13" fill="#020617" />
                            <circle r="11" fill="none" stroke="#334155" strokeWidth="3" strokeDasharray="1 3" className="animate-[spin_4s_linear_infinite]" />
                        </g>
                        <g transform="translate(225, 120)">
                            <circle r="13" fill="#020617" />
                            <circle r="11" fill="none" stroke="#334155" strokeWidth="3" strokeDasharray="1 3" className="animate-[spin_4s_linear_infinite]" />
                        </g>

                        {/* Branding Neon Underglow */}
                        <ellipse cx="145" cy="130" rx="100" ry="5" fill={currentStage.hex} opacity="0.3" filter="blur(8px)" className="animate-pulse" />
                    </g>


                    {/* 2. DYNAMIC EFFECTS LAYER (Behind Workers, On Car) */}
                    
                    {/* Phase 2: Accumulated Foam on Car */}
                    {currentStageIndex === 1 && (
                        <g clipPath="url(#carShape)" opacity="0.9">
                            <rect x="0" y="0" width="320" height="200" fill="white" opacity="0.2" />
                            <path d={CAR_PATH_D} fill="white" filter="url(#foamRoughness)" opacity="0.5" />
                        </g>
                    )}

                    {/* Phase 3: Shine on Car */}
                    {currentStageIndex === 2 && (
                         <g clipPath="url(#carShape)">
                            <rect x="0" y="0" width="30" height="200" fill="white" opacity="0.3" filter="blur(5px)" className="animate-[shimmer_3s_linear_infinite]" />
                         </g>
                    )}


                    {/* 3. WORKER LAYER */}
                    
                    {/* The Worker Group - Moves Left <-> Right */}
                    <g className="worker-patrol">
                        
                        {/* --- PHASE 1: HIDRO-LAVADO --- */}
                        {currentStageIndex === 0 && (
                            <g>
                                {/* Water Stream (Clipped to car shape to look like it hits) */}
                                <g clipPath="url(#carShape)">
                                    <line x1="30" y1="35" x2="30" y2="150" stroke="#22d3ee" strokeWidth="3" className="water-stream arm-working" />
                                    {/* Splash Particles at impact point (Simulated by drawing them along the stream line but masked) */}
                                    <circle cx="30" cy="110" r="10" fill="#a5f3fc" filter="blur(5px)" opacity="0.6" className="animate-pulse" />
                                </g>

                                {/* The Worker */}
                                <g className="worker-body-bob">
                                    <WorkerBody color="#334155" />
                                    {/* Arm & Hose */}
                                    <g className="arm-working">
                                        <path d="M15,25 L35,35" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                                        {/* Lance */}
                                        <line x1="25" y1="30" x2="45" y2="40" stroke="#94a3b8" strokeWidth="2" />
                                        <line x1="45" y1="40" x2="55" y2="80" stroke="#22d3ee" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" /> {/* Aim Guide */}
                                    </g>
                                </g>

                                {/* Impact Splash (Unclipped for glow) */}
                                <g transform="translate(45, 100)">
                                     <circle r="3" fill="#22d3ee" className="animate-ping" />
                                </g>
                            </g>
                        )}


                        {/* --- PHASE 2: ESPUMA ACTIVA --- */}
                        {currentStageIndex === 1 && (
                            <g>
                                {/* Foam Cone Spray */}
                                <path d="M40,35 L120,80 L120,130 L40,45 Z" fill="url(#foamGrad)" opacity="0.8" className="arm-working" />
                                <defs>
                                    <linearGradient id="foamGrad" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="white" stopOpacity="0.9"/>
                                        <stop offset="100%" stopColor="white" stopOpacity="0"/>
                                    </linearGradient>
                                </defs>

                                {/* The Worker */}
                                <g className="worker-body-bob">
                                    <WorkerBody color="#4c1d95" />
                                    {/* Arm & Cannon */}
                                    <g className="arm-working">
                                        <path d="M15,25 L35,35" stroke="#4c1d95" strokeWidth="4" strokeLinecap="round" />
                                        {/* Cannon Bottle */}
                                        <rect x="30" y="30" width="10" height="15" fill="white" rx="2" />
                                        <line x1="30" y1="30" x2="45" y2="35" stroke="white" strokeWidth="3" />
                                    </g>
                                </g>
                            </g>
                        )}


                        {/* --- PHASE 3: CURADO CERÁMICO --- */}
                        {currentStageIndex === 2 && (
                            <g>
                                {/* The Worker */}
                                <g className="worker-body-bob">
                                    <WorkerBody color="#b45309" />
                                    {/* Buffing Arm */}
                                    <g className="arm-working">
                                        <path d="M15,25 L35,40" stroke="#b45309" strokeWidth="4" strokeLinecap="round" />
                                        {/* Buffer Machine */}
                                        <g transform="translate(35, 40)" className="buff-motion">
                                            <circle r="6" fill="#1e293b" />
                                            <circle r="8" fill="white" opacity="0.3" stroke="#fbbf24" strokeWidth="1" />
                                        </g>
                                    </g>
                                </g>

                                {/* Sparkles trailing the worker */}
                                <g transform="translate(-20, 40)">
                                    <path d="M10,0 L12,-2 L14,0 L12,2 Z" fill="white" className="animate-pulse" />
                                    <path d="M0,10 L2,8 L4,10 L2,12 Z" fill="#fbbf24" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                                </g>
                            </g>
                        )}
                        
                    </g>
                </svg>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-slate-800/50 rounded-full h-1 mt-2 overflow-hidden">
                <div 
                    className={`h-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor] ${currentStage.bg.replace('from-', 'bg-').split(' ')[0]}`} 
                    style={{ width: `${progressPercent}%` }}
                ></div>
            </div>
        </div>
    </div>
  );
};