import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, CreditCard, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart', 'details', 'cooking', 'success'
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', note: '' });
  const [cookingProgress, setCookingProgress] = useState(0);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 5000 || subtotal === 0 ? 0 : 500;
  const total = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) return;

    setCheckoutStep('cooking');
    setCookingProgress(0);

    // Simulate cooking countdown progress animation
    const interval = setInterval(() => {
      setCookingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setCheckoutStep('success');
          // Fire celebration confetti!
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#FFC700', '#E52E2E', '#FFFFFF'],
          });
          return 100;
        }
        return prev + 10;
      });
    }, 400);
  };

  const resetCheckout = () => {
    onClearCart();
    setCheckoutStep('cart');
    setFormData({ name: '', phone: '', address: '', note: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-body">
      {/* OVERLAY */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={checkoutStep === 'cooking' ? null : onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-burgerBlack border-l border-white/10 flex flex-col relative shadow-2xl">
          
          {/* HEADER */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <h2 className="text-xl font-heading font-black tracking-wider flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-electricYellow" />
              {checkoutStep === 'cart' && 'YOUR SPACE CART'}
              {checkoutStep === 'details' && 'LAUNCH DETAILS'}
              {checkoutStep === 'cooking' && 'FUELING ENGINES'}
              {checkoutStep === 'success' && 'MISSION SUCCESS'}
            </h2>
            {checkoutStep !== 'cooking' && (
              <button 
                onClick={onClose}
                className="p-1 hover:bg-burgerGray hover:text-juicyRed rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* STEP 1: CART ITEMS VIEW */}
          {checkoutStep === 'cart' && (
            <div className="flex-1 flex flex-col overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                  <div className="text-6xl animate-bounce">🛸</div>
                  <h3 className="font-heading text-lg font-bold">YOUR CART IS EMPTY</h3>
                  <p className="text-sm text-gray-400 max-w-xs">
                    The burger universe is full of delicious options. Head to the menu and fill your orbit!
                  </p>
                  <button 
                    onClick={onClose}
                    className="mt-4 px-6 py-3 bg-electricYellow text-burgerBlack font-heading font-black uppercase tracking-wider text-sm cyber-button hover:bg-juicyRed hover:text-white transition-colors"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex-1 space-y-4">
                    {cartItems.map((item) => (
                      <div 
                        key={item.id} 
                        className="flex items-center gap-4 p-4 bg-burgerGray rounded-lg border border-white/5 group hover:border-electricYellow/30 transition-all duration-300"
                      >
                        <div className="w-16 h-16 rounded-lg bg-burgerBlack border border-white/10 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-350 select-none filter drop-shadow-[0_4px_8px_rgba(255,199,0,0.2)]">
                          {item.category === 'burgers' || item.category === 'smash' ? '🍔' : 
                           item.category === 'pasta' ? '🍝' : 
                           item.category === 'pizza' ? '🍕' : 
                           item.id === 'asteroid-fries' ? '🍟' : 
                           item.id === 'cosmic-onion-rings' ? '🧅' : '🥤'}
                        </div>

                        <div className="flex-1">
                          <h4 className="font-heading font-bold text-sm leading-tight text-white group-hover:text-electricYellow transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-xs text-gray-400 mt-1">{item.price} AMD</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-1 bg-burgerBlack border border-white/10 hover:border-electricYellow rounded transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3 text-white" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 bg-burgerBlack border border-white/10 hover:border-electricYellow rounded transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3 text-white" />
                            </button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-heading font-black text-sm text-electricYellow">
                            {item.price * item.quantity} AMD
                          </p>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="mt-2 p-1.5 text-gray-500 hover:text-juicyRed transition-colors rounded hover:bg-burgerBlack"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* SUMMARY SECTION */}
                  <div className="border-t border-white/10 pt-6 mt-6 space-y-3">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Subtotal</span>
                      <span>{subtotal} AMD</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Delivery Fee</span>
                      <span>{deliveryFee === 0 ? 'FREE' : `${deliveryFee} AMD`}</span>
                    </div>
                    <div className="flex justify-between text-base font-heading font-bold pt-2 border-t border-white/5">
                      <span>Total Space Cost</span>
                      <span className="text-electricYellow text-lg">{total} AMD</span>
                    </div>
                    <button
                      onClick={() => setCheckoutStep('details')}
                      className="w-full py-4 mt-4 bg-electricYellow text-burgerBlack font-heading font-black uppercase tracking-wider text-center cyber-button hover:bg-juicyRed hover:text-white transition-colors duration-300 text-sm flex items-center justify-center gap-2 yellow-glow"
                    >
                      <CreditCard className="w-4 h-4" />
                      Proceed to Space Launch
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 2: CHECKOUT DETAILS FORM */}
          {checkoutStep === 'details' && (
            <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between p-6 overflow-y-auto">
              <div className="space-y-5">
                <h3 className="font-heading text-sm font-black tracking-wide text-electricYellow uppercase">
                  DELIVERY COORDINATES
                </h3>
                
                <div className="space-y-1">
                  <label htmlFor="name-input" className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Name</label>
                  <input
                    id="name-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-burgerGray border border-white/15 focus:border-electricYellow focus:ring-1 focus:ring-electricYellow rounded px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="phone-input" className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Phone Number</label>
                  <input
                    id="phone-input"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. +374 77 117118"
                    className="w-full bg-burgerGray border border-white/15 focus:border-electricYellow focus:ring-1 focus:ring-electricYellow rounded px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="address-input" className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Delivery Address</label>
                  <input
                    id="address-input"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="Street, Building, Apartment"
                    className="w-full bg-burgerGray border border-white/15 focus:border-electricYellow focus:ring-1 focus:ring-electricYellow rounded px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="note-input" className="text-xs font-bold uppercase tracking-wider text-gray-400 block">Special Order Notes</label>
                  <textarea
                    id="note-input"
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Spice preference, door code, instructions..."
                    rows="3"
                    className="w-full bg-burgerGray border border-white/15 focus:border-electricYellow focus:ring-1 focus:ring-electricYellow rounded px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="border-t border-white/10 pt-6 mt-6 space-y-3">
                <div className="flex justify-between text-base font-heading font-bold mb-4">
                  <span>Total Due</span>
                  <span className="text-electricYellow">{total} AMD</span>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-juicyRed hover:bg-electricYellow hover:text-burgerBlack text-white font-heading font-black uppercase tracking-wider text-center cyber-button transition-colors duration-300 text-sm flex items-center justify-center gap-2 red-glow hover:yellow-glow"
                >
                  <Flame className="w-4 h-4 fill-current animate-bounce" />
                  LAUNCH ROCKET (PLACE ORDER)
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="w-full py-3 bg-transparent border border-white/10 hover:border-white/35 hover:bg-burgerGray rounded text-center text-sm font-semibold transition-colors duration-200"
                >
                  Back to Cart
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: HIGH ENERGY COOKING / LOADING ANIMATION */}
          {checkoutStep === 'cooking' && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-6">
              {/* Rotating glowing orbits */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-dashed border-electricYellow rounded-full animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-2 border-2 border-solid border-juicyRed/50 rounded-full animate-[spin_4s_linear_infinite_reverse]" />
                
                {/* Center glowing Burger */}
                <div className="text-5xl animate-[bounce_1s_ease-in-out_infinite] filter drop-shadow-[0_0_15px_#FFC700]">
                  🍔
                </div>
                
                {/* Fire / sparks flying */}
                <div className="absolute top-2 left-4 text-xl animate-ping duration-1000">🔥</div>
                <div className="absolute bottom-2 right-4 text-xl animate-ping duration-700">⚡</div>
              </div>

              <div className="space-y-2 mt-4">
                <h3 className="font-heading text-2xl font-black tracking-wide text-electricYellow uppercase text-shadow-yellow">
                  COOKING IN SPACE
                </h3>
                <p className="text-xs text-gray-400 uppercase tracking-widest">
                  FLAMING THE GRILLS • PREPARING BUNS
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full max-w-xs bg-burgerGray h-3 rounded-full overflow-hidden border border-white/10 relative p-[1px]">
                <div 
                  className="bg-gradient-to-r from-electricYellow to-juicyRed h-full rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${cookingProgress}%` }}
                />
              </div>
              <span className="font-heading font-black text-electricYellow text-lg">{cookingProgress}%</span>
            </div>
          )}

          {/* STEP 4: ORDER SUCCESS VIEW */}
          {checkoutStep === 'success' && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-6">
              <div className="w-20 h-20 bg-green-500/20 border border-green-500 rounded-full flex items-center justify-center text-4xl shadow-[0_0_30px_rgba(34,197,94,0.3)] animate-bounce">
                🚀
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-2xl font-black tracking-wide text-green-500 uppercase">
                  ORDER LAUNCHED!
                </h3>
                <p className="text-sm text-gray-300">
                  Your order is flying directly to you from the burger universe!
                </p>
                <div className="bg-burgerGray border border-white/5 p-4 rounded-lg text-left mt-4 space-y-2 text-xs text-gray-400">
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">Commander:</span>
                    <span>{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">Orbit Coordinates:</span>
                    <span className="truncate max-w-[200px]">{formData.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-white">Hyper-Delivery Est:</span>
                    <span className="text-electricYellow font-bold">25 - 35 Mins</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 mt-4">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>Hyper-safe delivery guarantee activated.</span>
              </div>

              <button
                onClick={resetCheckout}
                className="w-full py-4 bg-electricYellow text-burgerBlack font-heading font-black uppercase tracking-wider text-center cyber-button hover:bg-juicyRed hover:text-white transition-colors duration-300 text-sm mt-6"
              >
                Return to Universe
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
