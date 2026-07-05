import React, { useState } from 'react';
import { Flame, Sparkles, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';

const MENU_ITEMS = [
  // Burgers
  {
    id: 'supernova-angus',
    category: 'burgers',
    name: 'Supernova Angus',
    description: 'Double Angus beef patty, triple cheddar, caramelized onions, crispy bacon, space truffle sauce.',
    price: 5200,
    image: '/images/supernova_angus.png',
    spicy: false,
    rating: 4.9,
    tag: 'Bestseller'
  },
  {
    id: 'nebula-cheese',
    category: 'burgers',
    name: 'Nebula Cheese',
    description: 'Single Angus patty, melting red cheddar, crunchy gherkins, ketchup, mustard, fresh onions.',
    price: 3400,
    image: '/images/nebula_cheese.png',
    spicy: false,
    rating: 4.7
  },
  {
    id: 'solar-smash',
    category: 'smash',
    name: 'Solar Smash',
    description: 'Double smashed crispy beef patty, double american cheese, jalapeños, hot tomato relish.',
    price: 3800,
    image: '/images/solar_smash.png',
    spicy: true,
    rating: 4.8,
    tag: 'Spicy'
  },
  {
    id: 'pulsar-smash',
    category: 'smash',
    name: 'Pulsar Smash',
    description: 'Crispy smash patty, cheddar cheese, caramelized onions, garlic space mayo, toasted potato bun.',
    price: 3600,
    image: '/images/pulsar_smash.png',
    spicy: false,
    rating: 4.6
  },
  // Pasta
  {
    id: 'carbonara-drift',
    category: 'pasta',
    name: 'Carbonara Drift',
    description: 'Egg-rich creamy garlic base sauce, smoked pork belly bits, freshly grated parmesan cheese.',
    price: 4200,
    image: '/images/carbonara_drift.png',
    spicy: false,
    rating: 4.7
  },
  {
    id: 'pesto-orbit',
    category: 'pasta',
    name: 'Pesto Orbit',
    description: 'Spaghetti tossed in rich basil pesto cream, roasted cherry tomatoes, grilled chicken strips.',
    price: 3900,
    image: '/images/pesto_orbit.png',
    spicy: false,
    rating: 4.5
  },
  // Pizza
  {
    id: 'cyber-pepperoni',
    category: 'pizza',
    name: 'Cyber Pepperoni',
    description: 'Spicy pepperoni salami, heaps of mozzarella, tomato glaze, hot chili honey drizzle.',
    price: 4600,
    image: '/images/cyber_pepperoni.png',
    spicy: true,
    rating: 4.9,
    tag: 'Spicy Bestseller'
  },
  {
    id: 'volcano-four-cheese',
    category: 'pizza',
    name: 'Volcano 4 Cheese',
    description: 'Gorgonzola, cheddar, mozzarella, parmesan, spicy lava-red sauce base.',
    price: 4800,
    image: '/images/volcano_cheese.png',
    spicy: true,
    rating: 4.8
  },
  // Sides & Soda
  {
    id: 'asteroid-fries',
    category: 'sides',
    name: 'Asteroid Fries',
    description: 'Thick crispy fries with molten yellow cheddar cheese sauce and jalapeño crumbles.',
    price: 1800,
    image: '/images/asteroid_fries.png',
    spicy: true,
    rating: 4.8
  },
  {
    id: 'cosmic-onion-rings',
    category: 'sides',
    name: 'Cosmic Rings',
    description: 'Gourmet onion rings fried to absolute gold crunch, honey mustard glaze sauce.',
    price: 1500,
    image: '/images/onion_rings.png',
    spicy: false,
    rating: 4.4
  },
  {
    id: 'gravity-cola',
    category: 'sides',
    name: 'Gravity Cola',
    description: 'Cold artisanal local craft cola infusion served with fresh lime zest.',
    price: 900,
    image: '/images/gravity_cola.png',
    spicy: false,
    rating: 4.9
  }
];

export default function MenuGrid({ activeCategory, setActiveCategory, onAddToCart }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [tiltStyles, setTiltStyles] = useState({});

  const categories = [
    { id: 'all', label: 'All Foods' },
    { id: 'burgers', label: 'Angus Burgers' },
    { id: 'smash', label: 'Smash Burgers' },
    { id: 'pasta', label: 'Pasta' },
    { id: 'pizza', label: 'Pizza' },
    { id: 'sides', label: 'Sides & Sodas' }
  ];

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  // 3D Tilt calculation
  const handleMouseMove = (e, id) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rotateY = ((x - xc) / xc) * 12; // max tilt 12deg
    const rotateX = ((yc - y) / yc) * 12;

    setTiltStyles(prev => ({
      ...prev,
      [id]: {
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
        transition: 'transform 0.1s ease'
      }
    }));
  };

  const handleMouseLeave = (id) => {
    setTiltStyles(prev => ({
      ...prev,
      [id]: {
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: 'transform 0.5s ease'
      }
    }));
    setHoveredCard(null);
  };

  // Add to cart with confetti explosion from button origin
  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    onAddToCart(item);

    // Get button position for confetti burst
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      spread: 45,
      origin: { x, y },
      colors: ['#FFC700', '#E52E2E', '#FFFFFF']
    });
  };

  return (
    <section id="menu" className="relative bg-burgerDarkGray py-24 border-b border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-electricYellow font-heading text-xs font-black tracking-widest uppercase">
            THE MAIN ATTRACTION
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter">
            EXPLORE THE MENU
          </h2>
          <div className="w-20 h-[3px] bg-juicyRed mx-auto" />
        </div>

        {/* Categories Tab Control */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2.5 font-heading text-xs font-black uppercase tracking-wider transition-all duration-300 cyber-button ${
                activeCategory === cat.id
                  ? 'bg-electricYellow text-burgerBlack yellow-glow'
                  : 'bg-burgerBlack text-gray-400 hover:text-white hover:bg-burgerGray border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onMouseMove={(e) => handleMouseMove(e, item.id)}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => handleMouseLeave(item.id)}
              style={tiltStyles[item.id] || {}}
              className="bg-burgerBlack border border-white/10 rounded-xl p-6 flex flex-col justify-between relative overflow-visible group cursor-pointer transition-shadow hover:shadow-[0_10px_30px_rgba(255,199,0,0.15)] transform-style-3d select-none"
            >
              {/* Product Badge */}
              {item.tag && (
                <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-juicyRed text-white text-[10px] font-heading font-black uppercase tracking-wider rounded-sm flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3 h-3 fill-current" />
                  {item.tag}
                </span>
              )}

              {/* Product Overflow Image */}
              <div className="relative w-full h-52 flex items-center justify-center mb-6 overflow-visible transform-style-3d">
                
                {/* Neon Circular background grid behind food */}
                <div className={`absolute w-32 h-32 rounded-full border border-dashed transition-all duration-500 ${
                  hoveredCard === item.id 
                    ? 'border-electricYellow/40 w-36 h-36 rotate-45 scale-110' 
                    : 'border-white/5'
                }`} />

                {/* Simulated SVG Food Image fallback if PNG missing */}
                <div 
                  className="w-44 h-44 object-contain z-10 transition-transform duration-500 ease-out translate-z-10 group-hover:scale-115 group-hover:-translate-y-4 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] flex items-center justify-center text-7xl select-none"
                >
                  {/* We render a beautiful emoji matching the food, or a styled vector */}
                  {item.category === 'burgers' || item.category === 'smash' ? '🍔' : 
                   item.category === 'pasta' ? '🍝' : 
                   item.category === 'pizza' ? '🍕' : 
                   item.id === 'asteroid-fries' ? '🍟' : 
                   item.id === 'cosmic-onion-rings' ? '🧅' : '🥤'}
                </div>
              </div>

              {/* Product Specs */}
              <div className="space-y-3 z-10">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-black text-lg text-white group-hover:text-electricYellow transition-colors truncate">
                    {item.name}
                  </h3>
                  {item.spicy && (
                    <span className="flex items-center text-xs text-juicyRed bg-juicyRed/10 px-2 py-0.5 rounded border border-juicyRed/20" title="Spicy">
                      🌶️
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-400 font-body font-light line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-body">Cost</span>
                    <span className="text-xl font-heading font-black text-electricYellow tracking-tight">
                      {item.price} <span className="text-xs text-white">AMD</span>
                    </span>
                  </div>
                  
                  <button
                    onClick={(e) => handleAddToCart(e, item)}
                    className="p-3 bg-electricYellow hover:bg-juicyRed text-burgerBlack hover:text-white rounded-lg transition-all duration-300 transform group-hover:scale-105 active:scale-95 flex items-center justify-center gap-1 font-heading font-bold text-xs uppercase"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
