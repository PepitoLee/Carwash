import React, { useState } from 'react';
import { Check, Crown, Shield, Star, Sparkles, Gem } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../constants';

export const MembershipPage: React.FC = () => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('yearly');

  return (
    <div className="pt-8 pb-32 px-6 min-h-screen relative overflow-hidden w-full max-w-5xl mx-auto">
       {/* Background */}
       <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-950 to-slate-950 z-0 pointer-events-none"></div>

      <div className="text-center mb-10 relative z-10 animate-slide-up">
        <div className="inline-flex items-center justify-center p-4 rounded-full bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/30 text-amber-400 mb-4 shadow-[0_0_40px_rgba(245,158,11,0.2)] animate-float">
          <Crown size={32} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl font-black text-white mb-2 tracking-tight text-glow-amber">ELITE CLUB</h1>
        <p className="text-slate-400 max-w-xs mx-auto text-sm font-medium">Eleva tu experiencia. <br/>Accede a beneficios exclusivos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 animate-slide-up delay-100">
        {MEMBERSHIP_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            const isGold = plan.recommended;

            return (
                <div 
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`relative overflow-hidden rounded-[2.5rem] transition-all duration-500 cursor-pointer group ${
                    isSelected 
                        ? 'transform scale-100 opacity-100' 
                        : 'transform scale-95 opacity-60 hover:opacity-100 hover:scale-[0.97]'
                    } ${isGold ? 'shadow-[0_20px_60px_-15px_rgba(245,158,11,0.25)]' : 'shadow-2xl'}`}
                >
                    {/* Glowing Border Container */}
                    <div className={`absolute -inset-[2px] rounded-[2.5rem] ${isSelected ? (isGold ? 'bg-gradient-to-br from-amber-300 via-orange-500 to-purple-600' : 'bg-gradient-to-br from-cyan-300 via-blue-500 to-purple-600') : 'bg-white/10'}`} style={{ opacity: isSelected ? 1 : 0 }}></div>

                    {/* Main Card Content */}
                    <div className={`relative h-full rounded-[2.4rem] p-8 overflow-hidden ${isGold ? 'bg-[#1a1105]' : 'bg-[#0f172a]'}`}>
                        
                        {/* Mesh Gradient Background */}
                        <div className={`absolute inset-0 opacity-40 ${isGold ? 'bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-600/40 via-transparent to-transparent' : 'bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-600/40 via-transparent to-transparent'}`}></div>

                        {/* Top Label */}
                        {plan.recommended && (
                            <div className="absolute top-0 right-0 bg-gradient-to-bl from-amber-500 to-orange-600 px-4 py-2 rounded-bl-2xl text-[10px] font-black text-white uppercase tracking-widest shadow-lg z-20">
                                Recomendado
                            </div>
                        )}

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className={`text-xl font-bold mb-1 ${isGold ? 'text-amber-100' : 'text-slate-200'}`}>{plan.name}</h3>
                                    <div className="flex items-baseline">
                                        <span className={`text-5xl font-black ${isGold ? 'text-white' : 'text-white'}`}>S/{plan.price}</span>
                                        <span className={`text-xs ml-2 font-bold uppercase tracking-wider ${isGold ? 'text-amber-500' : 'text-slate-500'}`}>/ {plan.period}</span>
                                    </div>
                                </div>
                                <div className={`p-3 rounded-2xl backdrop-blur-md border ${isGold ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'}`}>
                                    {isGold ? <Gem size={24} /> : <Shield size={24} />}
                                </div>
                            </div>

                            <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold mb-8 border ${isGold ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-slate-800 border-white/10 text-slate-300'}`}>
                                <Sparkles size={12} className="mr-2" /> {plan.savingsText}
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                <li key={i} className={`flex items-start text-sm ${isGold ? 'text-amber-100/80' : 'text-slate-300'}`}>
                                    <div className={`mr-3 mt-0.5 rounded-full p-0.5 ${isGold ? 'bg-amber-500 text-black' : 'bg-cyan-500 text-black'}`}>
                                        <Check size={10} strokeWidth={4} />
                                    </div>
                                    {feature}
                                </li>
                                ))}
                            </ul>

                            <button 
                                className={`w-full py-4 rounded-2xl font-bold text-sm tracking-wide transition-all uppercase shadow-lg ${
                                isSelected 
                                    ? (isGold ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:scale-[1.02]' : 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:scale-[1.02]') 
                                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                                }`}
                            >
                                {isSelected ? 'Comenzar Ahora' : 'Ver Detalles'}
                            </button>
                        </div>
                    </div>
                </div>
            );
        })}
      </div>

      <div className="mt-12 text-center animate-slide-up delay-300 pb-8">
         <p className="text-[10px] text-slate-600 uppercase tracking-widest mb-2 font-bold">Sin compromiso</p>
         <p className="text-xs text-slate-500">Cancela cuando quieras.</p>
      </div>
    </div>
  );
};