import React from 'react';
import { motion } from 'framer-motion';
import { Flame, ShieldAlert, Zap, Compass } from 'lucide-react';

export default function WhyMicMac() {
  const values = [
    {
      icon: <Flame className="w-8 h-8 text-juicyRed" />,
      title: '100% Black Angus Beef',
      quote: '“No compromises on meat quality.”',
      desc: 'Only fresh, premium locally-sourced Black Angus beef. Ground daily, never frozen, ensuring every bite is rich, juicy, and packed with authentic flavor.',
      color: 'border-juicyRed/30 hover:border-juicyRed'
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-electricYellow" />,
      title: 'Obsessive Cleanliness',
      quote: '“Cleanliness is our ultimate religion!”',
      desc: 'Every Sunday, we execute a complete, obsessive deep cleaning of our entire kitchen and dining space. Hygeine and health are non-negotiable.',
      color: 'border-electricYellow/30 hover:border-electricYellow'
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: 'Hyper-Fast Delivery',
      quote: '“Straight from the grill to your door.”',
      desc: 'Our specialized courier fleet uses high-tech insulated thermal bags to lock in the heat and crispiness. Delivered blazing hot, right on time.',
      color: 'border-blue-500/30 hover:border-blue-500'
    },
    {
      icon: <Compass className="w-8 h-8 text-purple-500" />,
      title: 'Prime Space Locations',
      quote: '“Find us at the heart of the action.”',
      desc: 'Whether you want a high-octane city vibe at Northern Avenue or a spacious pitstop at Proshyan Highway, we have the perfect space waiting for you.',
      color: 'border-purple-500/30 hover:border-purple-500'
    }
  ];

  return (
    <section id="about" className="relative bg-burgerBlack py-24 border-b border-white/5 overflow-hidden">
      
      {/* Background neon flares */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-30">
        <div className="absolute top-1/2 left-[5%] w-[300px] h-[300px] bg-purple-500 rounded-full filter blur-[140px]" />
        <div className="absolute top-1/3 right-[5%] w-[250px] h-[250px] bg-blue-500 rounded-full filter blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-electricYellow font-heading text-xs font-black tracking-widest uppercase">
            BRAND FOUNDATIONS
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter">
            WHY MIC MAC BURGER?
          </h2>
          <div className="w-20 h-[3px] bg-juicyRed mx-auto" />
        </div>

        {/* Scroll Reveal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`bg-burgerGray border rounded-xl p-8 flex flex-col gap-5 hover:bg-burgerGray/85 transition-all duration-300 group cyber-card ${val.color}`}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-burgerBlack border border-white/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {val.icon}
                </div>
                <div>
                  <h3 className="font-heading text-xl font-black text-white group-hover:text-electricYellow transition-colors">
                    {val.title}
                  </h3>
                  <span className="text-xs italic text-gray-500 font-body">
                    {val.quote}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-300 font-body leading-relaxed">
                {val.desc}
              </p>

              {/* Bottom Decorative Cyber Tag */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                <span className="text-[10px] font-heading font-black text-gray-600 group-hover:text-electricYellow/40 transition-colors uppercase tracking-widest">
                  SYS.VAL // 0{index + 1}
                </span>
                <span className="text-xs text-electricYellow opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  LEARN MORE &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
