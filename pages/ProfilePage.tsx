import React, { useState, useEffect } from 'react';
import { MOCK_USER } from '../constants';
import { Settings, LogOut, Award, DollarSign, Droplets, ChevronRight, CreditCard, Activity, Crown, User, Hexagon, ScanLine, Wand2, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { UserProfile } from '../types';
import toast from 'react-hot-toast';

export const ProfilePage: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [user, setUser] = useState<UserProfile>(MOCK_USER);
  const [userAvatar, setUserAvatar] = useState(MOCK_USER.avatarUrl);

  // Load user data from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('iwash_user');
    if (storedUser) {
      const userData = JSON.parse(storedUser) as UserProfile;
      setUser(userData);
      setUserAvatar(userData.avatarUrl);
    }

    // Listen for storage changes
    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem('iwash_user');
      if (updatedUser) {
        const userData = JSON.parse(updatedUser) as UserProfile;
        setUser(userData);
        setUserAvatar(userData.avatarUrl);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Integration of Gemini 2.5 Flash Image ("Nano Banana")
  const generateAIAvatar = async () => {
    try {
      setIsGenerating(true);
      toast.loading('Generando avatar con IA...', { id: 'avatar-gen' });

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = "A hyper-realistic close-up portrait of a cool futuristic car driver, male, wearing a leather jacket, cinematic neon lighting, cyberpunk city background, 8k resolution, highly detailed, professional photography";

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });

      // Extract image from response
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          const imageUrl = `data:image/png;base64,${base64EncodeString}`;
          setUserAvatar(imageUrl);
          toast.success('¡Avatar generado exitosamente!', { id: 'avatar-gen' });
          break;
        }
      }
    } catch (error) {
      console.error("Error generating avatar:", error);
      toast.error('No se pudo generar el avatar. Verifica tu API Key.', { id: 'avatar-gen' });
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('iwash_user');
    window.dispatchEvent(new Event('storage'));
    toast.success('Sesión cerrada exitosamente');
    window.location.hash = '#/onboarding';
  };

  return (
    <main className="min-h-screen relative overflow-hidden pb-32 bg-[#020617] text-white selection:bg-cyan-500/30" aria-label="Perfil de usuario">
      {/* Animated Background - Cyber Grid & Particles */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="grid-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0)" />
              <stop offset="50%" stopColor="rgba(6, 182, 212, 0.2)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0)" />
            </linearGradient>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="url(#grid-grad)" strokeWidth="0.5"/>
              <circle cx="60" cy="60" r="1" fill="#22d3ee" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Floating Particles */}
          {[...Array(5)].map((_, i) => (
            <circle key={i} r={Math.random() * 2 + 1} fill={i % 2 === 0 ? "#22d3ee" : "#3b82f6"} className="animate-pulse" opacity="0.6">
              <animate attributeName="cx" values={`${Math.random() * 100}%;${Math.random() * 100}%`} dur={`${10 + Math.random() * 10}s`} repeatCount="indefinite" />
              <animate attributeName="cy" values={`${Math.random() * 100}%;${Math.random() * 100}%`} dur={`${10 + Math.random() * 10}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      </div>

      {/* Top Header */}
      <div className="relative z-10 pt-8 px-6">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-black text-white tracking-tight uppercase flex items-center gap-2">
            <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20" aria-hidden="true">
              <User size={18} className="text-cyan-400" />
            </div>
            <span>Perfil de Piloto</span>
          </h1>
          <button
            className="w-10 h-10 rounded-full bg-slate-800/50 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-white transition-all border border-white/5 hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] group"
            aria-label="Abrir configuración"
          >
            <Settings size={20} className="group-hover:rotate-90 transition-transform duration-500" aria-hidden="true" />
          </button>
        </header>

        {/* Main Interactive Profile Card */}
        <section className="relative w-full group perspective-1000 mb-8" aria-labelledby="profile-name">
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-white/10 rounded-[2.5rem] p-8 overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_50px_-10px_rgba(6,182,212,0.15)]">

            {/* Dynamic Background SVG Pattern */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
              <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,100 Q100,50 200,100 T400,100" fill="none" stroke="#22d3ee" strokeWidth="1" strokeDasharray="10 10" className="animate-[shimmer_20s_linear_infinite]" />
                <path d="M0,150 Q150,100 250,150 T400,150" fill="none" stroke="#3b82f6" strokeWidth="1" opacity="0.5" />
                <circle cx="350" cy="50" r="100" fill="url(#blue-grad)" opacity="0.1" />
                <defs>
                  <radialGradient id="blue-grad">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            {/* Profile Content */}
            <div className="flex flex-col items-center relative z-10">

              {/* Complex Avatar HUD */}
              <div className="relative mb-6 group/avatar">
                {/* Outer Spinning Ring */}
                <div className={`absolute -inset-4 rounded-full border border-dashed border-cyan-500/30 ${isGenerating ? 'animate-[spin_0.5s_linear_infinite]' : 'animate-[spin-slow_10s_linear_infinite]'}`} aria-hidden="true"></div>
                {/* Inner Counter-Spinning Ring */}
                <div className={`absolute -inset-2 rounded-full border border-t-transparent border-l-transparent border-r-blue-500/50 border-b-blue-500/50 ${isGenerating ? 'animate-[spin_1s_linear_infinite_reverse]' : 'animate-[spin_3s_linear_infinite_reverse]'}`} aria-hidden="true"></div>

                <div className="w-28 h-28 rounded-full p-1.5 relative z-10 bg-slate-950/50 backdrop-blur-sm border border-white/10">
                  <img src={userAvatar} className="w-full h-full object-cover rounded-full border-2 border-slate-800 shadow-2xl transition-transform duration-500" alt={`Foto de perfil de ${user.name}`} />
                </div>

                {/* AI Generation Button */}
                <button
                  onClick={generateAIAvatar}
                  disabled={isGenerating}
                  className="absolute -right-2 top-0 w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(236,72,153,0.5)] hover:scale-110 active:scale-90 transition-all z-30"
                  aria-label={isGenerating ? 'Generando avatar con IA...' : 'Generar nuevo avatar con IA'}
                  aria-busy={isGenerating}
                >
                  {isGenerating ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Wand2 size={14} aria-hidden="true" />}
                </button>

                {/* Animated Level Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20 hover:scale-110 transition-transform" aria-label="Nivel 12">
                  <div className="relative flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" aria-hidden="true">
                    <Hexagon className="text-slate-950 fill-slate-900" size={48} strokeWidth={0} />
                    <Hexagon className="absolute text-amber-500" size={48} strokeWidth={1.5} />
                    {/* Inner spinning hexagon */}
                    <Hexagon className="absolute text-amber-500/30 animate-[spin_10s_linear_infinite]" size={36} strokeWidth={1} />

                    <div className="absolute flex flex-col items-center justify-center pt-0.5">
                      <span className="text-[8px] font-bold text-amber-500 uppercase leading-none mb-0.5 tracking-widest">Lvl</span>
                      <span className="text-lg font-black text-white leading-none">12</span>
                    </div>
                  </div>
                </div>
              </div>

              <h2 id="profile-name" className="text-3xl font-black text-white mt-4 tracking-tight">{user.name}</h2>
              <div className="flex items-center gap-2 mt-2 mb-6">
                <Crown size={14} className="text-amber-400" fill="currentColor" aria-hidden="true" />
                <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.25em]">{user.membershipTier === 'Free' ? 'Miembro' : 'Miembro Elite'}</p>
              </div>

              {/* Interactive XP Bar */}
              <div className="w-full max-w-[240px] group/xp" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso de experiencia: 750 de 1000 XP">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
                  <span className="group-hover/xp:text-cyan-400 transition-colors">Progreso</span>
                  <span className="text-white">750 <span className="text-slate-600">/</span> 1000 XP</span>
                </div>
                <div className="h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-white/5 p-[1px]" aria-hidden="true">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 w-[75%] relative overflow-hidden group-hover/xp:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-300">
                    <div className="absolute inset-0 bg-white/30 skew-x-[-20deg] animate-[shimmer_2s_infinite] w-full translate-x-[-100%]"></div>
                  </div>
                </div>
                <p className="text-[9px] text-center text-slate-500 mt-2 font-mono opacity-0 group-hover/xp:opacity-100 transition-opacity" aria-hidden="true">
                  250 XP para el siguiente nivel
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Dashboard with Sparkline SVGs */}
        <section className="grid grid-cols-2 gap-4 mb-8" aria-label="Estadísticas del usuario">
          <article className="glass-panel p-5 rounded-3xl relative overflow-hidden group hover:bg-slate-800/80 transition-colors border-t border-t-white/5">
            {/* SVG Sparkline Background */}
            <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10 group-hover:opacity-20 transition-opacity" aria-hidden="true">
              <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,40 L10,30 L20,35 L30,20 L40,25 L50,10 L60,15 L70,5 L80,10 L90,0 L100,40 Z" fill="url(#green-grad)" />
                <path d="M0,40 L10,30 L20,35 L30,20 L40,25 L50,10 L60,15 L70,5 L80,10 L90,0" fill="none" stroke="#4ade80" strokeWidth="2" />
                <defs>
                  <linearGradient id="green-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ade80" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 border border-green-500/20 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                  <DollarSign size={20} />
                </div>
                <div className="px-2 py-0.5 bg-green-500/10 rounded text-[9px] font-bold text-green-400 border border-green-500/20" aria-label="Incremento del 12%">
                  +12%
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Ahorro Total</p>
              <p className="text-3xl font-black text-white tracking-tight" aria-label={`${user.totalSavings} soles de ahorro total`}>S/{user.totalSavings}</p>
            </div>
          </article>

          <article className="glass-panel p-5 rounded-3xl relative overflow-hidden group hover:bg-slate-800/80 transition-colors border-t border-t-white/5">
            {/* SVG Sparkline Background */}
            <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10 group-hover:opacity-20 transition-opacity" aria-hidden="true">
              <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,40 L20,35 L40,38 L60,20 L80,25 L100,10 L100,40 Z" fill="url(#blue-grad-stats)" />
                <path d="M0,40 L20,35 L40,38 L60,20 L80,25 L100,10" fill="none" stroke="#3b82f6" strokeWidth="2" />
                <defs>
                  <linearGradient id="blue-grad-stats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                  <Droplets size={20} />
                </div>
                <div className="px-2 py-0.5 bg-blue-500/10 rounded text-[9px] font-bold text-blue-400 border border-blue-500/20" aria-label="Incremento de 3 lavados">
                  +3
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Lavados</p>
              <p className="text-3xl font-black text-white tracking-tight" aria-label={`${user.washesCount} lavados realizados`}>{user.washesCount}</p>
            </div>
          </article>
        </section>

            {/* Interactive Digital Wallet Card */}
            <section aria-labelledby="wallet-heading" className="mb-8">
              <h3 id="wallet-heading" className="sr-only">Tarjeta de Membresía Digital</h3>
              <button
                type="button"
                className="w-full glass-card-premium rounded-[2rem] p-1 transform hover:scale-[1.01] transition-transform duration-300 text-left"
                onClick={() => setIsScanning(!isScanning)}
                aria-label={isScanning ? 'Detener escaneo del código QR' : 'Escanear código QR de membresía'}
                aria-pressed={isScanning}
              >
                <div className="bg-slate-950 rounded-[1.8rem] p-6 relative overflow-hidden">
                    {/* Circuit Pattern */}
                    <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <pattern id="circuit" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                            <path d="M10,10 L40,10 L40,40 L10,40 Z" fill="none" stroke="#64748b" strokeWidth="1" />
                            <circle cx="10" cy="10" r="2" fill="#64748b" />
                            <path d="M40,10 L50,10" stroke="#64748b" strokeWidth="1" />
                        </pattern>
                        <rect width="100%" height="100%" fill="url(#circuit)" />
                    </svg>

                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/20 blur-[50px] rounded-full" aria-hidden="true"></div>

                    <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="flex items-center space-x-3">
                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md" aria-hidden="true">
                                <CreditCard size={20} className="text-white" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Saldo iWash</p>
                                <p className="text-white font-black text-xl tracking-tight" aria-label="Saldo disponible: 0 soles">S/ 0.00</p>
                            </div>
                        </div>
                        <div className="px-2.5 py-1 rounded-lg border border-green-500/30 bg-green-500/10 text-green-400 text-[10px] font-bold uppercase tracking-wide flex items-center shadow-[0_0_10px_rgba(74,222,128,0.2)]" aria-label="Estado de cuenta: Activo">
                            <Activity size={12} className="mr-1.5" aria-hidden="true" />
                            Activo
                        </div>
                    </div>

                    <div className="relative z-10 flex justify-between items-end">
                        <div className="text-[10px] text-slate-500 font-mono flex flex-col">
                            <span className="text-slate-600 mb-0.5">MEMBER ID</span>
                            <span className="text-white font-bold tracking-widest" aria-label="Identificador de miembro: 8829-XJ-22">8829-XJ-22</span>
                        </div>

                        <div className="relative group/qr" aria-hidden="true">
                            <div className="p-1 bg-white rounded-lg">
                                <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=IWASH-MEMBER-8829" className="w-12 h-12 mix-blend-multiply" alt="Código QR de membresía" />
                            </div>
                            {/* Scanning Laser Effect */}
                            {isScanning && (
                                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-[scan_2s_linear_infinite]" aria-hidden="true"></div>
                            )}
                            {!isScanning && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg backdrop-blur-[1px] opacity-0 group-hover/qr:opacity-100 transition-opacity">
                                    <ScanLine size={20} className="text-white" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
              </button>
            </section>

            {/* Action Menu */}
            <nav aria-label="Menú de acciones del perfil" className="space-y-3">
                {[
                    { icon: Award, label: 'Mis Recompensas', sub: '2 disponibles', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', ariaLabel: 'Ver mis recompensas, 2 disponibles' },
                    { icon: Settings, label: 'Configuración', sub: 'Privacidad, Notificaciones', color: 'text-slate-400', bg: 'bg-slate-800/50', border: 'border-white/5', ariaLabel: 'Abrir configuración de privacidad y notificaciones' }
                ].map((item, i) => (
                    <button
                      key={i}
                      type="button"
                      className="w-full glass-panel p-4 rounded-2xl flex items-center group active:scale-[0.98] transition-transform hover:bg-white/5 border border-white/5 hover:border-white/10"
                      aria-label={item.ariaLabel}
                    >
                        <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} mr-4 border ${item.border} backdrop-blur-md group-hover:scale-110 transition-transform duration-300`} aria-hidden="true">
                            <item.icon size={22} />
                        </div>
                        <div className="flex-1 text-left">
                            <p className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors">{item.label}</p>
                            <p className="text-xs text-slate-500">{item.sub}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center" aria-hidden="true">
                             <ChevronRight size={16} className="text-slate-500 group-hover:text-white transition-colors" />
                        </div>
                    </button>
                ))}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full p-4 mt-8 rounded-2xl flex items-center justify-center text-red-400 hover:bg-red-500/10 transition-colors border border-transparent hover:border-red-500/20 text-xs font-bold uppercase tracking-widest group"
                  aria-label="Cerrar sesión y salir de la cuenta"
                >
                    <LogOut size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                    Cerrar Sesión
                </button>
            </nav>
        </div>

        <style>{`
            @keyframes shimmer {
                0% { transform: translateX(-150%) skewX(-20deg); }
                100% { transform: translateX(150%) skewX(-20deg); }
            }
            @keyframes scan {
                0% { top: 0; opacity: 1; }
                50% { opacity: 0.5; }
                100% { top: 100%; opacity: 1; }
            }
        `}</style>
    </main>
  );
};
