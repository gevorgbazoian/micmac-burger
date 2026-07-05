import React from 'react';
import { motion } from 'framer-motion';

export default function OrbitCategories({ onSelectCategory }) {
  const categories = [
    { id: 'burgers', label: 'ANGUS BURGER', icon: '🍔', glow: 'shadow-[0_0_20px_rgba(255,199,0,0.4)] border-electricYellow' },
    { id: 'smash', label: 'SMASH BURGER', icon: '💥', glow: 'shadow-[0_0_20px_rgba(229,46,46,0.4)] border-juicyRed' },
    { id: 'pasta', label: 'PASTA', icon: '🍝', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.4)] border-purple-500' },
    { id: 'pizza', label: 'PIZZA', icon: '🍕', glow: 'shadow-[0_0_20px_rgba(249,115,22,0.4)] border-orange-500' },
    { id: 'sides', label: 'SIDES & SODA', icon: '🍟', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.4)] border-blue-500' },
  ];

  return (
    <div className="relative bg-burgerBlack py-12 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
        {/* Subtle grid accent background */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-dashed border-white/10 rounded-full animate-[spin_40s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-dotted border-white/10 rounded-full animate-[spin_60s_linear_infinite_reverse]" />
        </div>

        <h3 className="font-heading text-xs tracking-widest text-gray-400 mb-8 uppercase">
          CHOOSE YOUR ORBIT
        </h3>

        {/* Orbit Grid / Flex row */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {categories.map((cat, index) => {
            // Offset float speed for natural asynchronous movement
            const floatDuration = 4 + (index % 3) * 1.5;
            const floatDelay = index * 0.3;

            return (
              <motion.div
                key={cat.id}
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: floatDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: floatDelay,
                }}
                className="flex flex-col items-center"
              >
                <button
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-burgerGray border-2 border-white/10 flex items-center justify-center text-4xl sm:text-5xl transition-all duration-300 hover:scale-110 cursor-pointer relative group ${cat.glow}`}
                  aria-label={`Select category ${cat.label}`}
                >
                  {/* Floating particles or backdrop circles inside button */}
                  <span className="relative z-10 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
                    {cat.icon}
                  </span>
                  
                  {/* Rotating dashed active ring on hover */}
                  <div className="absolute inset-[-6px] border-2 border-dashed border-transparent group-hover:border-electricYellow rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-[spin_8s_linear_infinite]" />
                </button>

                <span className="mt-4 font-heading text-xs font-bold tracking-wider text-gray-300 group-hover:text-white uppercase transition-colors">
                  {cat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
