import React from 'react';
import { Phone, Compass, MapPin, ArrowUp } from 'lucide-react';

const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);


export default function Footer({ onScrollToSection }) {
  
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="relative bg-burgerDarkGray pt-20 pb-28 md:pb-20 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
            
            {/* Branding Column */}
            <div className="space-y-4 md:col-span-1">
              <div 
                onClick={() => onScrollToSection('hero')}
                className="flex items-center gap-2 cursor-pointer group w-max"
              >
                <div className="text-3xl select-none">🍔</div>
                <span className="font-heading text-2xl font-black tracking-tighter text-white">
                  MIC<span className="text-electricYellow">MAC</span>
                </span>
              </div>
              <p className="text-xs text-gray-400 font-body leading-relaxed max-w-xs">
                The Center of the Burger Universe. Smashed Angus beef, sizzling toppings, and highway vibes served around the clock.
              </p>
              
              {/* Social icons */}
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href="https://instagram.com/micmac_burger" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-burgerBlack border border-white/10 hover:border-electricYellow hover:text-electricYellow rounded transition-colors"
                  aria-label="Instagram Page"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-burgerBlack border border-white/10 hover:border-electricYellow hover:text-electricYellow rounded transition-colors"
                  aria-label="Facebook Page"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation links */}
            <div className="space-y-4">
              <h4 className="font-heading text-xs font-black tracking-widest text-electricYellow uppercase">
                CRITICAL LINKS
              </h4>
              <ul className="space-y-2 text-sm text-gray-400 font-body">
                <li>
                  <button onClick={() => onScrollToSection('menu')} className="hover:text-white transition-colors">
                    Universe Menu
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('about')} className="hover:text-white transition-colors">
                    About Brand
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('locations')} className="hover:text-white transition-colors">
                    Geolocations
                  </button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('delivery')} className="hover:text-white transition-colors">
                    Delivery Zones
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <h4 className="font-heading text-xs font-black tracking-widest text-electricYellow uppercase">
                BURGER COMMS
              </h4>
              <ul className="space-y-3 text-sm text-gray-400 font-body">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-juicyRed" />
                  <a href="tel:077117118" className="hover:text-white transition-colors font-bold text-white">
                    077 117118
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-juicyRed mt-0.5" />
                  <span>
                    Northern Ave 1, Yerevan <br />
                    Gevorg Chaush 2413, Proshyan
                  </span>
                </li>
              </ul>
            </div>

            {/* Work times */}
            <div className="space-y-4">
              <h4 className="font-heading text-xs font-black tracking-widest text-electricYellow uppercase">
                ORBIT HOURS
              </h4>
              <p className="text-sm text-gray-400 font-body leading-relaxed">
                Open Daily: <span className="text-white font-semibold">12:00 PM - 02:00 AM</span>
                <br />
                Hyper-fast deliveries during operational hours.
              </p>
            </div>

          </div>

          {/* Copyright details */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-body gap-4">
            <span>&copy; {currentYear} MIC MAC BURGER. Developed for the Center of the Burger Universe.</span>
            
            <button
              onClick={() => onScrollToSection('hero')}
              className="p-2.5 bg-burgerBlack border border-white/10 hover:border-electricYellow rounded transition-colors flex items-center gap-1 hover:text-white"
              aria-label="Scroll to top"
            >
              <span>Back to Orbit</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </footer>

      {/* MOBILE STICKY ACTION BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-burgerBlack/95 border-t border-white/10 px-4 py-3 flex gap-2 backdrop-blur-md pb-safe">
        
        {/* Call Now */}
        <a
          href="tel:077117118"
          className="flex-1 py-3 bg-burgerGray border border-white/15 text-white font-heading font-black text-[11px] uppercase tracking-wider text-center flex items-center justify-center gap-1.5 hover:bg-electricYellow hover:text-burgerBlack rounded"
        >
          <Phone className="w-3.5 h-3.5 text-electricYellow fill-current" />
          Call Now
        </a>

        {/* Order Online */}
        <button
          onClick={() => onScrollToSection('menu')}
          className="flex-1.5 py-3 bg-electricYellow text-burgerBlack font-heading font-black text-[11px] uppercase tracking-wider text-center flex items-center justify-center gap-1.5 rounded yellow-glow"
        >
          🍔 Order Online
        </button>

        {/* Navigate */}
        <a
          href="https://maps.google.com/?q=Northern+Avenue+1,+Yerevan,+Armenia"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 bg-burgerGray border border-white/15 text-white font-heading font-black text-[11px] uppercase tracking-wider text-center flex items-center justify-center gap-1.5 hover:bg-juicyRed hover:text-white rounded"
        >
          <Compass className="w-3.5 h-3.5 text-juicyRed" />
          Navigate
        </a>

      </div>
    </>
  );
}
