import React, { useState, useEffect } from 'react';
import { ShoppingCart, Flame, Menu as MenuIcon, X } from 'lucide-react';

export default function Header({ cartCount, onCartClick, onScrollToSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Menu', target: 'menu' },
    { name: 'About', target: 'about' },
    { name: 'Locations', target: 'locations' },
    { name: 'Delivery', target: 'delivery' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-burgerBlack/90 backdrop-blur-md border-b border-white/10'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => onScrollToSection('hero')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="text-3xl transition-transform duration-700 ease-out group-hover:rotate-[360deg] select-none">
            🍔
          </div>
          <span className="font-heading text-2xl font-black tracking-tighter select-none">
            MIC<span className="text-electricYellow group-hover:text-juicyRed transition-colors duration-200">MAC</span>
          </span>
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => onScrollToSection(link.target)}
              className="font-body text-sm font-semibold tracking-wide uppercase hover:text-electricYellow transition-colors duration-200 relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-electricYellow transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <button
            onClick={onCartClick}
            className="relative p-2.5 bg-burgerGray hover:bg-electricYellow hover:text-burgerBlack transition-all duration-300 rounded-full border border-white/10 hover:border-transparent group"
            aria-label="Open Cart"
          >
            <ShoppingCart className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-juicyRed text-white text-xs font-black w-5 h-5 flex items-center justify-center rounded-full border border-burgerBlack animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Order Now CTA */}
          <button
            onClick={() => onScrollToSection('menu')}
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-electricYellow hover:bg-juicyRed text-burgerBlack hover:text-white font-heading font-black tracking-wider uppercase transition-all duration-300 text-sm cyber-button animate-pulse-fast yellow-glow hover:red-glow"
          >
            <Flame className="w-4 h-4 fill-current" />
            Order Now
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 bg-burgerGray border border-white/10 rounded-full hover:bg-electricYellow hover:text-burgerBlack transition-colors duration-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-burgerBlack/95 backdrop-blur-lg border-b border-white/10 px-6 py-8 flex flex-col gap-6 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                onScrollToSection(link.target);
                setMobileMenuOpen(false);
              }}
              className="text-left font-heading text-xl tracking-wider hover:text-electricYellow transition-colors py-1 border-b border-white/5"
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => {
              onScrollToSection('menu');
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 w-full py-4 bg-electricYellow text-burgerBlack font-heading font-black tracking-wider uppercase text-center cyber-button"
          >
            <Flame className="w-5 h-5 fill-current" />
            Order Now
          </button>
        </div>
      )}
    </header>
  );
}
