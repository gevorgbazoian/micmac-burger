import React from 'react';
import { MapPin, Clock, Compass, Navigation } from 'lucide-react';

export default function DoubleUniverse() {
  const locations = [
    {
      id: 'northern-ave',
      side: 'left',
      city: 'Yerevan Center',
      address: 'Northern Avenue 1',
      hours: '12:00 - 02:00 Daily',
      vibe: 'Lightning-fast urban rhythm, neon street lights, and energetic vibes.',
      mapUrl: 'https://maps.google.com/?q=Northern+Avenue+1,+Yerevan,+Armenia',
      bgGradient: 'from-electricYellow/20 via-transparent to-burgerBlack',
      borderGlow: 'hover:shadow-[0_0_40px_rgba(255,199,0,0.2)] hover:border-electricYellow/50',
      tagColor: 'text-electricYellow bg-electricYellow/10 border-electricYellow/30',
      btnColor: 'bg-electricYellow text-burgerBlack hover:bg-white'
    },
    {
      id: 'proshyan',
      side: 'right',
      city: 'Proshyan Space',
      address: 'Gevorg Chaush Str, Proshyan 2413',
      hours: '12:00 - 02:00 Daily',
      vibe: 'Highway atmosphere, large open space, perfect road trip pitstop.',
      mapUrl: 'https://maps.google.com/?q=Gevorg+Chaush+Str,+Proshyan,+Armenia',
      bgGradient: 'from-juicyRed/20 via-transparent to-burgerBlack',
      borderGlow: 'hover:shadow-[0_0_40px_rgba(229,46,46,0.2)] hover:border-juicyRed/50',
      tagColor: 'text-juicyRed bg-juicyRed/10 border-juicyRed/30',
      btnColor: 'bg-juicyRed text-white hover:bg-white hover:text-burgerBlack'
    }
  ];

  return (
    <section id="locations" className="relative bg-burgerDarkGray border-b border-white/5 overflow-hidden">
      
      {/* Outer Title container */}
      <div className="absolute top-10 left-0 right-0 z-20 text-center pointer-events-none">
        <span className="text-electricYellow font-heading text-xs font-black tracking-widest uppercase">
          OUR LOCATIONS
        </span>
        <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tighter mt-1">
          DOUBLE UNIVERSE
        </h2>
      </div>

      {/* Split Screen Columns */}
      <div className="flex flex-col md:flex-row min-h-[650px] pt-24">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className={`relative flex-1 flex flex-col justify-end p-8 md:p-16 overflow-hidden border-b md:border-b-0 ${
              loc.side === 'left' ? 'md:border-r' : ''
            } border-white/10 group transition-all duration-500 cursor-pointer ${loc.borderGlow}`}
          >
            
            {/* Background zoom image simulator */}
            <div className="absolute inset-0 z-0 bg-burgerBlack transition-transform duration-700 ease-out group-hover:scale-105">
              
              {/* Overlay styling for glowing grid/dots */}
              <div className={`absolute inset-0 bg-gradient-to-t ${loc.bgGradient} z-10 opacity-80`} />
              
              {/* City night scene representation (highly stylized vector/gradient backdrop) */}
              <div 
                className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${
                  loc.side === 'left' 
                    ? 'from-electricYellow/10 via-burgerBlack/80 to-burgerBlack' 
                    : 'from-juicyRed/10 via-burgerBlack/80 to-burgerBlack'
                }`} 
              />

              {/* Glowing vector grids to resemble highway lights / city streets */}
              <svg className="absolute bottom-0 w-full h-1/2 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 0,100 L 45,60 L 55,60 L 100,100" stroke={loc.side === 'left' ? '#FFC700' : '#E52E2E'} strokeWidth="1" fill="none" />
                <line x1="0" y1="90" x2="100" y2="90" stroke={loc.side === 'left' ? '#FFC700' : '#E52E2E'} strokeWidth="0.5" strokeDasharray="3" fill="none" />
                <line x1="0" y1="75" x2="100" y2="75" stroke={loc.side === 'left' ? '#FFC700' : '#E52E2E'} strokeWidth="0.5" strokeDasharray="3" fill="none" />
              </svg>
            </div>

            {/* Content card positioned at the bottom */}
            <div className="relative z-10 space-y-6">
              
              {/* Location Tag */}
              <div className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded border text-xs font-bold uppercase tracking-wider ${loc.tagColor}`}>
                <MapPin className="w-3.5 h-3.5" />
                <span>{loc.city}</span>
              </div>

              {/* Title Address */}
              <div className="space-y-1">
                <h3 className="text-3xl md:text-4xl font-heading font-black tracking-tight text-white group-hover:text-electricYellow transition-colors">
                  {loc.address}
                </h3>
                
                {/* Working hours */}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock className="w-4 h-4 text-electricYellow" />
                  <span className="font-semibold uppercase tracking-wider">{loc.hours}</span>
                </div>
              </div>

              {/* Vibe description */}
              <p className="text-sm text-gray-300 font-body max-w-md leading-relaxed">
                {loc.vibe}
              </p>

              {/* Direction Trigger CTA */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between flex-wrap gap-4">
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3 font-heading text-xs font-black uppercase tracking-wider rounded transition-all duration-300 flex items-center gap-2 ${loc.btnColor}`}
                >
                  <Navigation className="w-4 h-4 fill-current" />
                  Get Directions
                </a>
                
                <span className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1 font-body">
                  <Compass className="w-4 h-4" />
                  GPS LOCK: {loc.side === 'left' ? '40.1811° N, 44.5144° E' : '40.2315° N, 44.4022° E'}
                </span>
              </div>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}
