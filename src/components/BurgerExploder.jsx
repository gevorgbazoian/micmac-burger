import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BurgerExploder() {
  const containerRef = useRef(null);
  const topBunRef = useRef(null);
  const sauceRef = useRef(null);
  const lettuceTomatoRef = useRef(null);
  const cheeseRef = useRef(null);
  const pattyRef = useRef(null);
  const bottomBunRef = useRef(null);

  // Label refs
  const labelTopRef = useRef(null);
  const labelSauceRef = useRef(null);
  const labelVeggiesRef = useRef(null);
  const labelCheeseRef = useRef(null);
  const labelPattyRef = useRef(null);
  const labelBottomRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main timeline for the burger separation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 35%',
          end: 'bottom 10%',
          scrub: 1.5,
          // markers: false
        }
      });

      // Animate layers apart
      tl.to(topBunRef.current, { y: -190, rotate: -3 }, 0)
        .to(sauceRef.current, { y: -110, rotate: 2 }, 0)
        .to(lettuceTomatoRef.current, { y: -30, rotate: -2 }, 0)
        .to(cheeseRef.current, { y: 40, rotate: 1 }, 0)
        .to(pattyRef.current, { y: 120, rotate: -1 }, 0)
        .to(bottomBunRef.current, { y: 190, rotate: 3 }, 0);

      // Animate labels fading in
      tl.to([
        labelTopRef.current,
        labelSauceRef.current,
        labelVeggiesRef.current,
        labelCheeseRef.current,
        labelPattyRef.current,
        labelBottomRef.current
      ], {
        opacity: 1,
        x: 0,
        stagger: 0.05,
        duration: 0.5
      }, 0.2);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full min-h-[750px] flex items-center justify-center py-20 px-4 overflow-visible"
    >
      {/* BURGER STACK CONTAINER */}
      <div className="relative w-[340px] h-[340px] flex items-center justify-center scale-90 sm:scale-100 select-none">
        
        {/* Layer 1: Top Bun */}
        <div ref={topBunRef} className="absolute z-40 w-full transition-transform duration-200 ease-out filter drop-shadow-[0_10px_15px_rgba(255,199,0,0.2)]">
          <svg viewBox="0 0 300 120" className="w-full">
            <defs>
              <radialGradient id="bunGrad" cx="50%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFA629" />
                <stop offset="60%" stopColor="#C97010" />
                <stop offset="100%" stopColor="#8A4600" />
              </radialGradient>
            </defs>
            {/* Bun Body */}
            <path d="M10 80 C 10 20, 290 20, 290 80 C 290 92, 270 95, 150 95 C 30 95, 10 92, 10 80 Z" fill="url(#bunGrad)" />
            <path d="M15 82 C 15 88, 285 88, 285 82" stroke="#FFD899" strokeWidth="2" fill="none" opacity="0.3" />
            {/* Sesame Seeds */}
            <ellipse cx="60" cy="50" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(-15 60 50)" />
            <ellipse cx="100" cy="40" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(10 100 40)" />
            <ellipse cx="150" cy="35" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(-5 150 35)" />
            <ellipse cx="190" cy="45" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(25 190 45)" />
            <ellipse cx="230" cy="55" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(-20 230 55)" />
            <ellipse cx="140" cy="60" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(15 140 60)" />
            <ellipse cx="90" cy="70" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(-10 90 70)" />
            <ellipse cx="200" cy="72" rx="3" ry="1.5" fill="#FFFDF0" transform="rotate(5 200 72)" />
          </svg>
        </div>

        {/* Layer 2: Special Sauce */}
        <div ref={sauceRef} className="absolute z-35 w-[92%] transition-transform duration-200 ease-out filter drop-shadow-[0_4px_6px_rgba(229,46,46,0.3)]">
          <svg viewBox="0 0 280 40" className="w-full">
            <defs>
              <linearGradient id="sauceGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B80F0F" />
                <stop offset="35%" stopColor="#E52E2E" />
                <stop offset="65%" stopColor="#FFC700" />
                <stop offset="100%" stopColor="#C21A1A" />
              </linearGradient>
            </defs>
            {/* Sauce ripples */}
            <path d="M 5,10 
                     C 15,10 20,30 35,30 
                     C 50,30 55,8 70,8 
                     C 85,8 90,32 105,32 
                     C 120,32 125,5 140,5 
                     C 155,5 160,35 175,35 
                     C 190,35 195,12 210,12 
                     C 225,12 230,28 245,28 
                     C 260,28 265,10 275,10 
                     C 285,10 280,30 270,30
                     C 250,30 240,10 220,10
                     C 200,10 190,38 165,38
                     C 140,38 135,15 115,15
                     C 95,15 90,35 70,35
                     C 50,35 45,15 25,15
                     L 5,10 Z" fill="url(#sauceGrad)" />
          </svg>
        </div>

        {/* Layer 3: Lettuce & Tomatoes */}
        <div ref={lettuceTomatoRef} className="absolute z-30 w-[96%] transition-transform duration-200 ease-out filter drop-shadow-[0_6px_10px_rgba(34,197,94,0.25)]">
          <svg viewBox="0 0 290 80" className="w-full">
            <defs>
              <linearGradient id="lettuceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="100%" stopColor="#166534" />
              </linearGradient>
              <radialGradient id="tomatoGrad" cx="40%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#FF4D4D" />
                <stop offset="85%" stopColor="#B30000" />
                <stop offset="100%" stopColor="#800000" />
              </radialGradient>
            </defs>
            {/* Tomato Slices (Background behind lettuce folds) */}
            <circle cx="80" cy="45" r="28" fill="url(#tomatoGrad)" stroke="#FF8080" strokeWidth="1.5" />
            <circle cx="210" cy="40" r="30" fill="url(#tomatoGrad)" stroke="#FF8080" strokeWidth="1.5" />
            {/* Tomato seeds details inside slices */}
            <circle cx="70" cy="38" r="3" fill="#FFE600" opacity="0.8" />
            <circle cx="90" cy="52" r="3" fill="#FFE600" opacity="0.8" />
            <circle cx="200" cy="32" r="3.5" fill="#FFE600" opacity="0.8" />
            <circle cx="222" cy="48" r="3.5" fill="#FFE600" opacity="0.8" />
            
            {/* Wavy Lettuce Ribbon */}
            <path d="M 5,45 
                     Q 20,20 40,42 
                     Q 60,65 80,40 
                     Q 100,15 120,45 
                     Q 140,75 160,40 
                     Q 180,5 200,45 
                     Q 220,85 240,40 
                     Q 260,-5 285,45
                     C 285,55 270,58 250,55
                     Q 230,52 210,58
                     Q 190,64 170,55
                     Q 150,46 130,55
                     Q 110,64 90,52
                     Q 70,40 50,55
                     C 30,70 10,60 5,45 Z" fill="url(#lettuceGrad)" />
            {/* Lettuce Leaf Veins */}
            <path d="M 40,42 Q 45,35 48,28" stroke="#86EFAC" strokeWidth="1" fill="none" />
            <path d="M 120,45 Q 125,30 122,20" stroke="#86EFAC" strokeWidth="1" fill="none" />
            <path d="M 200,45 Q 205,35 208,25" stroke="#86EFAC" strokeWidth="1" fill="none" />
          </svg>
        </div>

        {/* Layer 4: Melted Cheese */}
        <div ref={cheeseRef} className="absolute z-20 w-[95%] transition-transform duration-200 ease-out filter drop-shadow-[0_8px_12px_rgba(255,199,0,0.3)]">
          <svg viewBox="0 0 290 60" className="w-full">
            <defs>
              <linearGradient id="cheeseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF200" />
                <stop offset="60%" stopColor="#FFA600" />
                <stop offset="100%" stopColor="#D97200" />
              </linearGradient>
            </defs>
            {/* Melting Cheddar Plate */}
            <path d="M 10,10 
                     L 280,10
                     C 280,10 275,35 260,35
                     C 250,35 245,20 230,20
                     C 215,20 210,55 190,55
                     C 175,55 170,25 140,25
                     C 110,25 105,58 85,58
                     C 70,58 65,30 50,30
                     C 35,30 30,45 15,45
                     C 5,45 10,10 10,10 Z" fill="url(#cheeseGrad)" />
          </svg>
        </div>

        {/* Layer 5: Angus Beef Patty */}
        <div ref={pattyRef} className="absolute z-10 w-[98%] transition-transform duration-200 ease-out filter drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]">
          <svg viewBox="0 0 300 90" className="w-full">
            <defs>
              <linearGradient id="pattyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5E3829" />
                <stop offset="50%" stopColor="#3B2217" />
                <stop offset="100%" stopColor="#21120B" />
              </linearGradient>
            </defs>
            {/* Textured Grilled Patty */}
            <path d="M 8,40 
                     C 8,25 35,15 150,15 
                     C 265,15 292,25 292,40
                     C 292,58 275,75 150,75
                     C 25,75 8,58 8,40 Z" fill="url(#pattyGrad)" />
            {/* Rough textured edges */}
            <path d="M 12,42 C 10,50 18,52 24,54 C 36,58 50,56 60,60 C 90,70 120,68 150,68 C 180,68 210,70 240,60 C 255,54 275,58 284,50 C 290,44 286,38 288,34" stroke="#2B160E" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
            {/* Grill Marks */}
            <line x1="80" y1="28" x2="110" y2="60" stroke="#170A05" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            <line x1="120" y1="26" x2="150" y2="62" stroke="#170A05" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            <line x1="160" y1="26" x2="190" y2="62" stroke="#170A05" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            <line x1="200" y1="28" x2="230" y2="60" stroke="#170A05" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
            {/* Glistening spots (juiciness) */}
            <ellipse cx="140" cy="40" rx="4" ry="2" fill="#FFAA66" opacity="0.25" />
            <ellipse cx="95" cy="46" rx="5" ry="2" fill="#FFAA66" opacity="0.2" />
            <ellipse cx="195" cy="44" rx="4" ry="1.5" fill="#FFAA66" opacity="0.2" />
          </svg>
        </div>

        {/* Layer 6: Bottom Bun */}
        <div ref={bottomBunRef} className="absolute z-0 w-[95%] transition-transform duration-200 ease-out filter drop-shadow-[0_8px_12px_rgba(0,0,0,0.5)]">
          <svg viewBox="0 0 290 90" className="w-full">
            <defs>
              <linearGradient id="bottomBunGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C97010" />
                <stop offset="70%" stopColor="#9C4C00" />
                <stop offset="100%" stopColor="#6E3300" />
              </linearGradient>
            </defs>
            {/* Bottom Bun flat base */}
            <path d="M 5,25 
                     C 5,25 20,10 145,10
                     C 270,10 285,25 285,25
                     C 285,25 290,55 270,70
                     C 250,82 180,85 145,85
                     C 110,85 40,82 20,70
                     C 0,55 5,25 5,25 Z" fill="url(#bottomBunGrad)" />
            {/* Toast outline */}
            <path d="M 12,24 C 30,17 260,17 278,24" stroke="#FFA629" strokeWidth="2.5" fill="none" opacity="0.4" />
          </svg>
        </div>

      </div>

      {/* PARALLAX INGREDIENTS LABELS (Positioned left & right, fading in) */}
      
      {/* LEFT COLUMN LABELS */}
      <div className="absolute left-[3%] sm:left-[8%] md:left-[12%] lg:left-[18%] top-0 bottom-0 flex flex-col justify-between py-16 pointer-events-none select-none">
        
        {/* Label 1: Bun */}
        <div 
          ref={labelTopRef}
          style={{ opacity: 0, transform: 'translateX(-40px)' }}
          className="flex items-center gap-3 text-left translate-y-[-100px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-electricYellow" />
          <div>
            <span className="text-[10px] text-electricYellow font-bold tracking-widest block uppercase font-body">01 / TOP SHIELD</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">SESAME SEED BUN</h4>
          </div>
        </div>

        {/* Label 3: Veggies */}
        <div 
          ref={labelVeggiesRef}
          style={{ opacity: 0, transform: 'translateX(-40px)' }}
          className="flex items-center gap-3 text-left translate-y-[-10px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-green-500" />
          <div>
            <span className="text-[10px] text-green-500 font-bold tracking-widest block uppercase font-body">03 / GARDEN CELL</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">LETTUCE &amp; TOMATO</h4>
          </div>
        </div>

        {/* Label 5: Patty */}
        <div 
          ref={labelPattyRef}
          style={{ opacity: 0, transform: 'translateX(-40px)' }}
          className="flex items-center gap-3 text-left translate-y-[90px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-red-500" />
          <div>
            <span className="text-[10px] text-red-500 font-bold tracking-widest block uppercase font-body">05 / CORE DRIVE</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">100% ANGUS BEEF</h4>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN LABELS */}
      <div className="absolute right-[3%] sm:right-[8%] md:right-[12%] lg:right-[18%] top-0 bottom-0 flex flex-col justify-between py-16 pointer-events-none select-none text-right items-end">
        
        {/* Label 2: Sauce */}
        <div 
          ref={labelSauceRef}
          style={{ opacity: 0, transform: 'translateX(40px)' }}
          className="flex items-center flex-row-reverse gap-3 translate-y-[-50px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-juicyRed" />
          <div>
            <span className="text-[10px] text-juicyRed font-bold tracking-widest block uppercase font-body">02 / COSMIC FLUX</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">SECRET MIC MAC SAUCE</h4>
          </div>
        </div>

        {/* Label 4: Cheese */}
        <div 
          ref={labelCheeseRef}
          style={{ opacity: 0, transform: 'translateX(40px)' }}
          className="flex items-center flex-row-reverse gap-3 translate-y-[40px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-electricYellow" />
          <div>
            <span className="text-[10px] text-electricYellow font-bold tracking-widest block uppercase font-body">04 / PLASMA LINK</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">MELTED CHEDDAR</h4>
          </div>
        </div>

        {/* Label 6: Bottom Bun */}
        <div 
          ref={labelBottomRef}
          style={{ opacity: 0, transform: 'translateX(40px)' }}
          className="flex items-center flex-row-reverse gap-3 translate-y-[150px]"
        >
          <div className="w-10 sm:w-16 h-[2px] bg-amber-600" />
          <div>
            <span className="text-[10px] text-amber-600 font-bold tracking-widest block uppercase font-body">06 / GROUND ENGINE</span>
            <h4 className="font-heading text-sm sm:text-base font-black text-white leading-none">TOASTED POTATO BASE</h4>
          </div>
        </div>

      </div>

    </div>
  );
}
