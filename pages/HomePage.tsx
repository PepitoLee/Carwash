import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Star, Clock, ShieldCheck, ChevronRight, Bell, Scan, PlayCircle, History, Calendar, Trophy, AlertCircle, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppRoute, UserProfile } from '../types';
import { MOCK_USER, getUser, CAR_DATABASE } from '../constants';
import { ActiveServiceHudEnhanced } from '../components/ActiveServiceHudEnhanced';
import { PageTransition, ScrollReveal } from '../components/PageTransition';
import { RippleButton } from '../components/RippleButton';
import { useHapticFeedback } from '../hooks/useHapticFeedback';

const VehicleHud = ({ user, onStartService }: { user: UserProfile, onStartService: () => void }) => {
  // Safe image handling
  const [imgSrc, setImgSrc] = useState(user.vehicleImage);
  const haptic = useHapticFeedback();

  // Mock data for "Useful" stats
  const daysSinceLastWash = 5;
  const urgencyColor = daysSinceLastWash > 7 ? 'text-red-400' : (daysSinceLastWash > 3 ? 'text-amber-400' : 'text-emerald-400');

  useEffect(() => {
    setImgSrc(user.vehicleImage);
  }, [user.vehicleImage]);

  const handleImageError = () => {
      setImgSrc(CAR_DATABASE['Generic']);
  };

  const handleStartService = () => {
    haptic.mediumTap();
    onStartService();
  };

  return (
    <motion.div
      className="relative w-full aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9] max-h-[400px] lg:max-h-[500px] rounded-[2.5rem] overflow-hidden group select-none shadow-2xl border border-white/5 bg-[#02040a]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
        
        {/* 1. LUXURY SHOWROOM BACKGROUND */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            {/* Dark floor gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-[#050914] to-black"></div>
            
            {/* Ambient Top Light (Spotlight Effect) */}
            <div className="absolute -top-[60%] left-1/2 -translate-x-1/2 w-[140%] h-[120%] bg-gradient-to-b from-slate-700/10 via-blue-900/5 to-transparent blur-[90px]"></div>
            
            {/* Subtle Texture/Noise */}
            <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
        </div>

        {/* 2. CONTENT LAYER */}
        <div className="absolute inset-0 z-10 flex flex-col p-6 sm:p-8">
            
            {/* HEADER: Minimalist & Elegant */}
            <div className="flex justify-between items-start z-20">
                <div className="flex flex-col">
                    <div className="flex items-center space-x-2 mb-2">
                         <div className="h-[1px] w-8 bg-cyan-500/50"></div>
                         <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em]">Garage Personal</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-white leading-none tracking-wide drop-shadow-xl">
                        {user.vehicleBrand || 'Concept'}
                        <span className="block text-xl sm:text-2xl font-sans font-light text-slate-300 not-italic mt-1 opacity-80 tracking-normal">
                           {user.vehicleModel || 'Prototype'}
                        </span>
                    </h2>
                </div>
                
                {/* QR Button: Refined Glass */}
                <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center backdrop-blur-md transition-all active:scale-95 group/qr shadow-lg">
                    <Scan size={20} className="text-slate-300 group-hover/qr:text-white transition-colors" strokeWidth={1.5} />
                </button>
            </div>

            {/* MAIN STAGE */}
            <div className="flex-1 relative flex items-center justify-center my-4">
                
                {/* Car Image */}
                <div className="relative w-full max-w-[420px] lg:max-w-[500px] z-20 transform transition-transform duration-1000 group-hover:scale-105 group-hover:-translate-y-2">
                     <img 
                        src={imgSrc || CAR_DATABASE['Generic']} 
                        alt={user.vehicleModel}
                        onError={handleImageError}
                        className="w-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
                    />
                    {/* Floor Shadow/Reflection Fake */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[85%] h-12 bg-black blur-2xl rounded-[100%] opacity-80"></div>
                </div>

                {/* Floating Stats - Glass Pills on the right */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-30 perspective-500">
                    
                    {/* Stat 1 */}
                    <div className="group/stat relative pl-6 transition-transform hover:translate-x-[-5px]">
                        {/* Connecting Line */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-white/40"></div>
                        
                        <div className="bg-[#0b1121]/60 backdrop-blur-md border border-white/5 p-3 rounded-xl min-w-[110px] shadow-lg hover:bg-slate-800/60 transition-colors">
                            <div className="flex items-center space-x-2 mb-1">
                                <History size={12} className={urgencyColor} />
                                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Estado</span>
                            </div>
                            <div className="text-sm font-medium text-white">
                                {daysSinceLastWash} días <span className="text-[10px] text-slate-500 font-light">sin lavar</span>
                            </div>
                        </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="group/stat relative pl-6 transition-transform hover:translate-x-[-5px] delay-75">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-amber-500/40"></div>
                        
                        <div className="bg-[#0b1121]/60 backdrop-blur-md border border-white/5 p-3 rounded-xl min-w-[110px] shadow-lg hover:bg-slate-800/60 transition-colors">
                             <div className="flex items-center space-x-2 mb-1">
                                <Trophy size={12} className="text-amber-400" />
                                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Puntos</span>
                            </div>
                            <div className="text-sm font-medium text-white">
                                450 <span className="text-[10px] text-slate-500 font-light">pts</span>
                            </div>
                        </div>
                    </div>
                     
                     {/* Stat 3 */}
                    <div className="group/stat relative pl-6 transition-transform hover:translate-x-[-5px] delay-100">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-cyan-500/40"></div>
                        
                         <div className="bg-[#0b1121]/60 backdrop-blur-md border border-white/5 p-3 rounded-xl min-w-[110px] shadow-lg hover:bg-slate-800/60 transition-colors">
                             <div className="flex items-center space-x-2 mb-1">
                                <Calendar size={12} className="text-slate-400" />
                                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Agenda</span>
                            </div>
                            <div className="text-sm font-medium text-slate-400">
                                --:--
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* FOOTER ACTION */}
            <div className="flex items-center justify-between z-20">
                 {/* Placa minimalista */}
                <div className="px-3 py-1.5 rounded border border-white/5 bg-white/5 flex items-center backdrop-blur-sm">
                    <span className="text-[9px] font-bold text-slate-500 mr-2 border-r border-white/10 pr-2">PER</span>
                    <span className="text-xs font-mono text-slate-300 tracking-widest">AB-123-CD</span>
                </div>

                {/* Elegant Button */}
                <motion.button
                    onClick={(e) => {
                        e.stopPropagation();
                        handleStartService();
                    }}
                    className="flex items-center space-x-3 px-6 py-3 bg-white text-black rounded-full font-bold text-xs uppercase tracking-[0.15em] hover:bg-slate-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.2)] group/btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <PlayCircle size={14} fill="currentColor" className="group-hover/btn:scale-110 transition-transform"/>
                    <span>Iniciar</span>
                </motion.button>
            </div>

        </div>
    </motion.div>
  );
};

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [activeAd, setActiveAd] = useState(0);
  const [user, setUser] = useState<UserProfile>(getUser());
  const [isServiceActive, setIsServiceActive] = useState(false);
  const haptic = useHapticFeedback();

  // Listen for storage events to update user data when onboarding finishes
  useEffect(() => {
    const handleStorageChange = () => {
       setUser(getUser());
    };

    // Listen for both standard storage events and our custom event
    window.addEventListener('storage', handleStorageChange);

    return () => {
        window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveAd(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const ads = [
      { title: "Reserva Express", desc: "Tu tiempo vale oro. Agenda en 3 clicks.", color: "from-cyan-500 to-blue-600", icon: Clock },
      { title: "Personal Elite", desc: "Elige a los mejores especialistas.", color: "from-purple-500 to-pink-600", icon: Star },
      { title: "Club Premium", desc: "Ahorra hasta 40% con membresía.", color: "from-amber-400 to-orange-600", icon: Sparkles }
  ];

  return (
    <PageTransition className="min-h-screen pb-32 w-full max-w-5xl mx-auto">
       {/* Top Bar */}
       <div className="pt-6 px-6 flex justify-between items-center mb-6 animate-slide-up">
           <div className="flex items-center space-x-3">
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-900 p-[2px]">
                   <img src={user.avatarUrl} className="w-full h-full rounded-full object-cover border-2 border-slate-950" alt="Profile" />
               </div>
               <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bienvenido</p>
                   <p className="text-sm font-bold text-white">{user.name}</p>
               </div>
           </div>
           <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-300 relative">
               <Bell size={18} />
               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></span>
           </button>
       </div>

       {/* Main Content */}
       <div className="px-6 space-y-8">
            
            {/* HUD Status / Active Service */}
            <AnimatePresence mode="wait">
                {isServiceActive ? (
                    <motion.div
                        key="active-service"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                    >
                        <ActiveServiceHudEnhanced
                            onComplete={() => {
                                haptic.success();
                                setIsServiceActive(false);
                            }}
                            vehicleImage={user.vehicleImage}
                        />
                    </motion.div>
                ) : (
                    <motion.div
                        key="vehicle-hud"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                    >
                        <VehicleHud
                            user={user}
                            onStartService={() => {
                                // Request notification permission when user explicitly starts the service
                                if ('Notification' in window && Notification.permission !== 'granted') {
                                    Notification.requestPermission();
                                }
                                haptic.mediumTap();
                                setIsServiceActive(true);
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Carousel Promo */}
            <div className="animate-slide-up delay-200">
                <div className="flex justify-between items-center mb-4 px-2">
                     <h3 className="font-bold text-white text-lg">Novedades</h3>
                     <div className="flex space-x-1.5">
                         {ads.map((_, i) => (
                             <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === activeAd ? 'w-4 bg-white' : 'w-1.5 bg-slate-600'}`} />
                         ))}
                     </div>
                </div>
                
                <div className="relative w-full overflow-hidden h-32 rounded-[2rem]">
                    {ads.map((ad, i) => (
                         <div 
                            key={i}
                            onClick={() => {
                                setActiveAd(prev => (prev + 1) % ads.length);
                                if(i===0) navigate(AppRoute.BOOKING);
                                if(i===2) navigate(AppRoute.MEMBERSHIP);
                            }}
                            className={`absolute inset-0 bg-gradient-to-r ${ad.color} p-6 flex flex-col justify-center transition-all duration-500 ease-out cursor-pointer shadow-lg`}
                            style={{ 
                                opacity: i === activeAd ? 1 : 0, 
                                transform: `scale(${i === activeAd ? 1 : 0.95}) translateX(${i === activeAd ? 0 : 20}px)`,
                                pointerEvents: i === activeAd ? 'auto' : 'none'
                            }}
                        >
                            <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
                                <Star size={100} fill="currentColor" />
                            </div>
                            <h3 className="text-xl font-black text-white mb-1 relative z-10">{ad.title}</h3>
                            <p className="text-white/90 text-xs font-medium max-w-[70%] relative z-10">{ad.desc}</p>
                            <div className="absolute bottom-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-sm">
                                <ArrowRight size={16} className="text-white" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions Grid */}
            <ScrollReveal delay={0.2}>
                <div className="grid grid-cols-2 gap-4">
                    <motion.button
                        onClick={() => {
                            haptic.lightTap();
                            navigate(AppRoute.BOOKING);
                        }}
                        className="glass-card-premium p-5 rounded-3xl flex flex-col items-start group border-l-4 border-l-cyan-500 relative overflow-hidden"
                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(30, 41, 59, 0.8)' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent opacity-0"
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                        <motion.div
                            className="mb-4 bg-cyan-500/10 p-3 rounded-2xl text-cyan-400 relative z-10"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <Clock size={24} />
                        </motion.div>
                        <span className="font-bold text-white text-lg leading-tight relative z-10">Nueva<br/>Reserva</span>
                    </motion.button>
                    <motion.button
                        onClick={() => {
                            haptic.lightTap();
                            navigate(AppRoute.MEMBERSHIP);
                        }}
                        className="glass-card-premium p-5 rounded-3xl flex flex-col items-start group border-l-4 border-l-amber-500 relative overflow-hidden"
                        whileHover={{ scale: 1.02, backgroundColor: 'rgba(30, 41, 59, 0.8)' }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0"
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        />
                        <motion.div
                            className="mb-4 bg-amber-500/10 p-3 rounded-2xl text-amber-400 relative z-10"
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                        >
                            <ShieldCheck size={24} />
                        </motion.div>
                        <span className="font-bold text-white text-lg leading-tight relative z-10">Mi<br/>Membresía</span>
                    </motion.button>
                </div>
            </ScrollReveal>
            
            {/* Feedback Mini */}
            <ScrollReveal>
                <motion.div
                    onClick={() => {
                        haptic.lightTap();
                        navigate(AppRoute.FEEDBACK);
                    }}
                    className="bg-slate-900/50 border border-white/5 rounded-2xl p-4 flex items-center justify-between mb-6 cursor-pointer hover:bg-slate-800 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="flex items-center space-x-3">
                         <motion.div
                            className="bg-purple-500/20 p-2 rounded-lg text-purple-400"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                         >
                             <Star size={18} fill="currentColor" />
                         </motion.div>
                         <span className="text-sm font-medium text-slate-300">Danos tu opinión</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-500" />
                </motion.div>
            </ScrollReveal>

       </div>
    </PageTransition>
  );
};