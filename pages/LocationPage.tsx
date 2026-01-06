import React, { useEffect, useRef } from 'react';
import { MapPin, Navigation, Phone, Radar, Compass } from 'lucide-react';

// Declare global Leaflet variable from script tag
declare const L: any;

export const LocationPage: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Coordenadas aproximadas para Nuevo Chimbote (Av Pacifico area)
    // -9.1245, -78.5320
    const center: [number, number] = [-9.1245, -78.5320]; 

    const map = L.map(mapContainerRef.current, {
      center: center,
      zoom: 16,
      zoomControl: false,
      attributionControl: false
    });

    // CartoDB Dark Matter Tiles for the "Cyber" look
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20,
      subdomains: 'abcd',
    }).addTo(map);

    // Custom High-Tech HTML Marker
    const customIcon = L.divIcon({
      className: 'custom-map-marker',
      html: `
        <div class="relative flex items-center justify-center">
            <div class="absolute -inset-8 bg-cyan-500/20 rounded-full animate-ping"></div>
            <div class="absolute -inset-4 bg-cyan-500/40 rounded-full animate-pulse"></div>
            <div class="bg-slate-950 text-cyan-400 p-3 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.8)] border-2 border-cyan-400 z-10 relative">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3" fill="#0f172a"/></svg>
            </div>
            <div class="absolute top-full mt-4 bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 px-4 py-2 rounded-xl text-center shadow-2xl min-w-[120px]">
                <p class="text-[10px] text-slate-400 uppercase tracking-widest font-bold">iWashClub HQ</p>
                <p class="text-xs text-white font-bold">Nuevo Chimbote</p>
            </div>
        </div>
      `,
      iconSize: [0, 0], // CSS handles size
      iconAnchor: [0, 0] // Centered relative to latlng due to flex centering
    });

    L.marker(center, { icon: customIcon }).addTo(map);
    
    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative h-screen w-full bg-[#020617] overflow-hidden">
      {/* Real Map Container */}
      <div ref={mapContainerRef} className="absolute inset-0 z-0 bg-[#020617]" />

      {/* Decorative HUD Elements over map */}
      <div className="absolute inset-0 pointer-events-none z-10">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-950 via-slate-950/80 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
          
          {/* Scanning Line Animation */}
          <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
               <div className="w-full h-full border-[20px] border-cyan-500/5 rounded-[3rem]"></div>
          </div>
      </div>

      {/* Header Overlay */}
      <div className="absolute top-6 left-6 right-6 z-20 flex justify-between items-start pointer-events-none">
          <div className="bg-slate-950/40 backdrop-blur-md border border-white/5 rounded-full px-4 py-2 flex items-center pointer-events-auto">
             <Radar className="mr-2 text-cyan-400 animate-spin-slow" size={16} />
             <span className="text-xs font-bold text-white tracking-wide">Rastreo Satelital</span>
             <span className="ml-2 w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          </div>
          <div className="bg-slate-950/40 backdrop-blur-md border border-white/5 rounded-full p-2 pointer-events-auto text-slate-400">
             <Compass size={20} />
          </div>
      </div>

      {/* Floating Card for Location - Responsive Positioning */}
      <div className="absolute bottom-28 left-4 right-4 md:bottom-auto md:top-24 md:left-6 md:right-auto md:w-96 z-30 pointer-events-none">
        <div className="glass-card-premium rounded-[2rem] p-6 animate-slide-up pointer-events-auto">
            <div className="flex items-start space-x-4 mb-6">
                <div className="bg-cyan-500 w-12 h-12 rounded-2xl flex items-center justify-center text-slate-900 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                    <MapPin size={24} fill="currentColor" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">iWashClub HQ</h2>
                    <p className="text-slate-400 text-sm mb-2">Av. Pacífico 123, Nuevo Chimbote</p>
                    <div className="flex items-center space-x-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <p className="text-green-400 text-xs font-bold uppercase tracking-wide">Abierto ahora</p>
                        <span className="text-slate-600 text-xs">•</span>
                        <p className="text-slate-500 text-xs">Cierra 8:00 PM</p>
                    </div>
                </div>
            </div>
            
            <div className="flex space-x-3">
                <button className="flex-1 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center hover:bg-slate-200 transition-colors">
                    <Navigation size={16} className="mr-2" />
                    Cómo llegar
                </button>
                <button className="flex-1 py-3 bg-white/5 text-white rounded-xl font-bold text-sm border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                    <Phone size={16} className="mr-2" />
                    Llamar
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};