import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OrbitCategories from './components/OrbitCategories';
import MenuGrid from './components/MenuGrid';
import WhyMicMac from './components/WhyMicMac';
import DoubleUniverse from './components/DoubleUniverse';
import SocialWall from './components/SocialWall';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  // Handle adding item to cart
  const handleAddToCart = (item) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === item.id);
      if (existing) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
    // Optional: open cart drawer on add
    // setCartOpen(true);
  };

  // Handle changing item quantity inside cart drawer
  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((i) => i.id !== id));
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Scroll to section helper
  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle category selected from floating highlight orbits
  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    handleScrollToSection('menu');
  };

  const totalCartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="bg-burgerBlack min-h-screen relative text-white">
      
      {/* Dynamic Header */}
      <Header
        cartCount={totalCartCount}
        onCartClick={() => setCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Banner with GSAP Burger Parallax */}
        <Hero onScrollToMenu={() => handleScrollToSection('menu')} />

        {/* Orbit Category Highlights */}
        <OrbitCategories onSelectCategory={handleSelectCategory} />

        {/* Interactive Menu Grid */}
        <MenuGrid
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
        />

        {/* Brand Values Scroll Reveal */}
        <WhyMicMac />

        {/* Split Screen Geolocation */}
        <DoubleUniverse />

        {/* Live Instagram Feed Marquee */}
        <SocialWall />
      </main>

      {/* Footer & Mobile Sticky action panel */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Cart Sliding Drawer Overlay */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}

export default App;
