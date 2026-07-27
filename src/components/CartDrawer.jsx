import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
    showToast
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    showToast("🎉 Order Placed Successfully! Your coffee is being prepared.");
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-0" onClick={() => setIsCartOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#180E0A] border-l border-amber-900/40 text-white shadow-2xl flex flex-col justify-between">

          {/* Cart Header */}
          <div className="p-6 border-b border-amber-900/30 flex justify-between items-center bg-[#24150F]">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="text-xl font-bold font-serif text-amber-100">Your Order</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-amber-900/40 transition"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 bg-[#24150F]/70 p-4 rounded-2xl border border-amber-900/30 shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-amber-700/30 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                    <p className="text-xs text-amber-400 font-semibold mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-lg bg-amber-950 border border-amber-800/40 flex items-center justify-center text-amber-300 hover:bg-amber-800 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-lg bg-amber-950 border border-amber-800/40 flex items-center justify-center text-amber-300 hover:bg-amber-800 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between self-stretch">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-500 hover:text-red-400 transition"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-amber-200">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16">
                <ShoppingBag className="w-16 h-16 text-amber-900/40 mx-auto mb-4" />
                <p className="text-gray-400 font-medium">Your cart is currently empty.</p>
                <p className="text-xs text-gray-500 mt-1">Explore our menu and add your favorite drinks!</p>
              </div>
            )}
          </div>

          {/* Cart Footer / Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-amber-900/30 bg-[#24150F] space-y-4">
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Estimated Taxes & Brew Service</span>
                  <span>$0.00 (Free)</span>
                </div>
                <div className="flex justify-between text-base font-bold text-amber-400 pt-2 border-t border-amber-900/30">
                  <span>Total Amount</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-lg transition"
              >
                <span>Checkout (${totalPrice.toFixed(2)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
