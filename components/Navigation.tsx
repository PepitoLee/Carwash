import React from 'react';
import { Home, Calendar, MapPin, User, Crown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppRoute } from '../types';

export const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (route: string) => location.pathname === route;

  const navItems = [
    { icon: Home, route: AppRoute.HOME, label: 'Inicio', ariaLabel: 'Ir a inicio' },
    { icon: Calendar, route: AppRoute.BOOKING, label: 'Reservar', ariaLabel: 'Hacer una reserva' },
    { icon: Crown, route: AppRoute.MEMBERSHIP, label: 'Club', highlight: true, ariaLabel: 'Ver membresías del club' },
    { icon: MapPin, route: AppRoute.LOCATION, label: 'Mapa', ariaLabel: 'Ver ubicaciones en el mapa' },
    { icon: User, route: AppRoute.PROFILE, label: 'Perfil', ariaLabel: 'Ver mi perfil' },
  ];

  return (
    <>
      {/* Cinematic Fade Gradient to ensure content fades out smoothly before hitting the bar */}
      <div
        className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent pointer-events-none z-40"
        aria-hidden="true"
      />

      {/* Premium Anchored Navigation Dock */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up delay-300 pointer-events-none"
        role="navigation"
        aria-label="Navegación principal"
      >
        {/* Glass Container - Responsive Max Width & Centering */}
        <div className="mx-auto w-full max-w-lg relative pointer-events-auto">
          <div className="bg-[#0b1121]/90 backdrop-blur-xl border-t sm:border-x sm:border-white/5 sm:rounded-t-[2.5rem] border-white/5 pb-6 pt-3 px-6 rounded-t-[2.5rem] shadow-[0_-10px_50px_-10px_rgba(0,0,0,1)]">

            {/* Top Neon Accent Line (Subtle Luxury Detail) */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.5)]"
              aria-hidden="true"
            />

            <ul className="flex justify-between items-end max-w-md mx-auto relative z-10 list-none m-0 p-0" role="menubar">
              {navItems.map((item) => {
                const active = isActive(item.route);
                const Icon = item.icon;

                return (
                  <li key={item.route} role="none">
                    <button
                      onClick={() => navigate(item.route)}
                      className="group relative flex flex-col items-center justify-center w-12 h-14 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1121] rounded-xl"
                      aria-label={item.ariaLabel}
                      aria-current={active ? 'page' : undefined}
                      role="menuitem"
                    >
                      {/* Active Indicator Spotlight (Upwards) */}
                      <div
                        className={`absolute bottom-0 w-12 h-12 bg-cyan-500/20 blur-xl rounded-full transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0'}`}
                        aria-hidden="true"
                      />

                      {/* Icon Wrapper */}
                      <div className={`relative transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${
                        active ? '-translate-y-3 scale-110' : 'translate-y-0 group-hover:-translate-y-1'
                      }`}>
                        <div className={`p-2.5 rounded-2xl transition-all duration-300 ${
                          active
                            ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-[0_5px_15px_-5px_rgba(6,182,212,0.5)] text-white ring-2 ring-[#0b1121]'
                            : item.highlight
                              ? 'text-amber-500/80'
                              : 'text-slate-500 group-hover:text-slate-300'
                        }`}>
                          <Icon
                            size={active ? 20 : 22}
                            strokeWidth={active ? 2.5 : 2}
                            fill={active ? "currentColor" : "none"}
                            className={active ? "opacity-100" : ""}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      {/* Label (Visible only when active) */}
                      <span
                        className={`absolute bottom-0 text-[9px] font-bold tracking-widest uppercase transition-all duration-300 ${
                          active ? 'text-white opacity-100 translate-y-1' : 'text-slate-500 opacity-0 translate-y-2'
                        }`}
                        aria-hidden="true"
                      >
                        {active ? item.label : ''}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};