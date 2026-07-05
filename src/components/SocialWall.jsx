import React from 'react';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';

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


const POSTS = [
  { id: 1, type: 'reels', emoji: '🍔🔥', likes: 1243, comments: 84, tag: 'Bacon Blast' },
  { id: 2, type: 'image', emoji: '🍟🍟', likes: 832, comments: 41, tag: 'Cheese Wave' },
  { id: 3, type: 'reels', emoji: '🍝✨', likes: 954, comments: 39, tag: 'Carbonara Drift' },
  { id: 4, type: 'image', emoji: '🍕🤤', likes: 1102, comments: 65, tag: 'Pepperoni Glow' },
  { id: 5, type: 'reels', emoji: '🥤⚡', likes: 721, comments: 19, tag: 'Artisanal Cola' },
  { id: 6, type: 'image', emoji: '🍔🧀', likes: 1404, comments: 112, tag: 'Melted Smash' },
];

export default function SocialWall() {
  // Duplicate list to ensure infinite continuous wrap marquee
  const marqueeItems = [...POSTS, ...POSTS, ...POSTS];

  return (
    <section id="delivery" className="relative bg-burgerBlack py-24 border-b border-white/5 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-12">
        <span className="text-electricYellow font-heading text-xs font-black tracking-widest uppercase flex items-center justify-center gap-1.5">
          <Instagram className="w-4 h-4 text-electricYellow" />
          Instagram Wall
        </span>
        <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter mt-2">
          JOIN THE BURGER FORCE
        </h2>
        <p className="text-xs text-gray-400 mt-2 uppercase tracking-widest">
          CONNECT WITH 4,077+ COMMANDERS ON SOCIALS
        </p>
      </div>

      {/* INFINITE RUNNING MARQUEE CONTAINER */}
      <div className="relative w-full overflow-hidden py-4 select-none">
        
        {/* Glow gradients left/right of screen to blend edges */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-burgerBlack to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-burgerBlack to-transparent z-10 pointer-events-none" />

        {/* Marquee Row */}
        <div className="flex w-max items-center gap-6 animate-marquee hover:[animation-play-state:paused]">
          {marqueeItems.map((post, idx) => (
            <div
              key={`${post.id}-${idx}`}
              className="w-64 h-64 bg-burgerGray border border-white/10 rounded-xl relative overflow-hidden group cursor-pointer"
            >
              {/* Graphic/Emoji display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-burgerDarkGray text-5xl">
                <span>{post.emoji}</span>
                <span className="text-xs font-heading font-black text-gray-500 uppercase tracking-widest mt-4">
                  {post.tag}
                </span>
              </div>

              {/* Instagram Type badge */}
              <div className="absolute top-3 right-3 z-20 p-1.5 bg-black/60 backdrop-blur rounded-full text-white text-xs">
                {post.type === 'reels' ? '⚡ REEL' : '📸 POST'}
              </div>

              {/* HOVER INTERACTION OVERLAY */}
              <div className="absolute inset-0 bg-juicyRed/90 backdrop-blur-xs z-10 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <Instagram className="w-8 h-8 text-white animate-bounce" />
                
                <div className="flex items-center gap-6 text-white font-heading font-black text-sm">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-5 h-5 fill-current" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>{post.comments}</span>
                  </div>
                </div>

                <span className="text-[10px] uppercase font-heading font-bold text-electricYellow tracking-widest mt-2">
                  @micmac_burger
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Social Join Action */}
      <div className="text-center mt-12">
        <a
          href="https://instagram.com/micmac_burger"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-burgerGray border border-white/10 hover:border-electricYellow hover:text-electricYellow transition-all duration-300 font-heading font-black text-xs uppercase tracking-widest cyber-button"
        >
          <Sparkles className="w-4 h-4 text-electricYellow" />
          FOLLOW THE ORBIT
        </a>
      </div>

    </section>
  );
}
