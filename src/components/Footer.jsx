import React, { useState } from 'react';
import { Coffee, Instagram, Facebook, Mail, ArrowRight, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { showToast } = useCart();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast("Subscribed! Check your inbox for 15% off your next order.");
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#0D0705] text-gray-400 border-t border-amber-900/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* Top Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-amber-900/20">

          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-amber-700 flex items-center justify-center text-white">
                <Coffee className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-white font-serif tracking-wide">
                Coffee<span className="text-amber-500 font-sans font-medium text-base ml-1">House</span>
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Crafting premium morning coffee, artisanal cold brews, and fresh daily pastries since 2016. Every cup is brewed to perfection with love.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#top" className="hover:text-amber-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#About" className="hover:text-amber-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#Menu" className="hover:text-amber-400 transition-colors">Our Menu</a>
              </li>
              <li>
                <a href="#Testimonial" className="hover:text-amber-400 transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#Gallery" className="hover:text-amber-400 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#Contact" className="hover:text-amber-400 transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter Signup */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-200">
              Join Our Coffee Club
            </h4>
            <p className="text-xs text-gray-400">
              Subscribe for weekly roast updates, secret menu alerts, and 15% off your first order!
            </p>

            <form onSubmit={handleSubscribe} className="flex items-center space-x-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-[#1A100A] border border-amber-900/40 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white transition shadow-md shrink-0"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">

          {/* Left: Email */}
          <div>
            <a
              href="mailto:coffeehouse@gmail.com"
              className="text-amber-200/80 hover:text-amber-400 transition-colors flex items-center space-x-2"
            >
              <Mail className="w-4 h-4 text-amber-500" />
              <span>coffeehouse@gmail.com</span>
            </a>
          </div>

          {/* Center Social Icons */}
          <div className="flex space-x-6 text-xl">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-pink-400 hover:scale-125 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="https://wa.me/91 1906043210"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-green-400 hover:scale-125 transition-all duration-300"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp text-lg"></i>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-500 hover:scale-125 transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          {/* Right Copyright */}
          <div className="text-gray-400 flex items-center space-x-1">
            <span>© 2026 All Rights Reserved | Crafted By Anas Khan</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          </div>

        </div>

      </div>
    </footer>
  );
}
