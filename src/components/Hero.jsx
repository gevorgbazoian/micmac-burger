import React from 'react';
import BurgerExploder from './BurgerExploder';
import { Flame, Star } from 'lucide-react';

export default function Hero({ onScrollToMenu }) {
  return (
    <section id="hero" className="relative bg-burgerBlack min-h-screen flex flex-col justify-center pt-24 overflow-hidden border-b border-white/5">
      
      {/* GLOWING AMBIENT BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-40">
        <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] bg-juicyRed rounded-full filter blur-[150px] animate-[pulse_8s_infinite]" />
        <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-electricYellow rounded-full filter blur-[180px] animate-[pulse_10s_infinite_reverse]" />
        
        {/* Subtle grid mesh overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(rgba(255, 199, 0, 0.08) 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      {/* CORE TEXT CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-6 pt-10">
        {/* Spark Badges */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-juicyRed/15 border border-juicyRed/45 text-juicyRed rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-bounce">
          <Flame className="w-4 h-4 fill-current" />
          <span>CYBER-STREET FOOD LEADER</span>
        </div>

        {/* Heading */}
        <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl font-black leading-[0.95] tracking-tighter text-white uppercase">
          THE CENTER OF <br />
          <span className="text-electricYellow text-shadow-yellow glitch-text">THE BURGER</span> <br />
          UNIVERSE
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-body font-light leading-relaxed">
          Welcome to the high-energy gravity of taste. We smash premium <span className="text-white font-bold">100% Black Angus Beef</span> on searing flat-tops, layered with molten cheddar and custom craft sauces. Delivered blazing hot.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onScrollToMenu}
            className="w-full sm:w-auto px-8 py-4 bg-electricYellow hover:bg-juicyRed text-burgerBlack hover:text-white font-heading font-black tracking-wider uppercase transition-all duration-300 text-base cyber-button yellow-glow hover:red-glow flex items-center justify-center gap-2"
          >
            ENTER THE ORBIT
            <Flame className="w-5 h-5 fill-current" />
          </button>
          
          <div className="flex items-center gap-1.5 py-3 px-6 bg-burgerGray/80 border border-white/10 rounded-lg text-sm text-gray-300">
            <Star className="w-4 h-4 text-electricYellow fill-current" />
            <span>4.9/5 from 4,000+ burger lovers</span>
          </div>
        </div>
      </div>

      {/* HERO BURGER PARALLAX EXPLODER */}
      <div className="relative z-10 w-full mt-[-60px] md:mt-[-80px] pointer-events-none">
        <BurgerExploder />
      </div>

    </section>
  );
}
