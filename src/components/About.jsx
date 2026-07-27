import React, { useState } from 'react';
import { Award, Bean, Flame, Heart, Sparkles, Instagram, Facebook, Phone } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState('story');

  const tabContents = {
    story: "We are passionate about coffee and believe that every cup has a story to tell. Our café is designed to be a warm and welcoming space where friends, families, and coffee lovers can come together and create memorable moments.",
    beans: "We source 100% single-origin Arabica beans from sustainable, high-altitude farms across Ethiopia, Colombia, and Guatemala. Every bean undergoes rigorous quality checks before reaching our roastery.",
    roast: "Our master roasters roast small batches daily using custom heat profiles. This preserves the natural floral notes, rich caramel sweetness, and velvety smooth finish that makes our coffee unforgettable."
  };

  return (
    <section id="About" className="relative py-28 bg-gradient-to-b from-[#180E0A] via-[#1F140E] to-[#140B08] text-white overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-700/40 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Our Legacy</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-100 tracking-tight">
            About CoffeeHouse
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-12 gap-12 items-center">

          {/* Left Column: Stylized Image & Floating Badges */}
          <div className="md:col-span-5 flex justify-center relative">
            <div className="relative group">
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-amber-600/30 to-amber-900/40 blur-xl group-hover:scale-105 transition-transform duration-500" />

              {/* Main Image */}
              <img
                src="https://images.pexels.com/photos/5910751/pexels-photo-5910751.jpeg"
                alt="Couple Coffee"
                className="relative z-10 w-72 md:w-84 h-72 md:h-84 object-cover rounded-full shadow-2xl border-4 border-amber-800/40 transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating Badge 1 */}
              <div className="absolute top-2 -right-4 z-20 bg-[#2C1810]/90 backdrop-blur-md border border-amber-600/30 p-3 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-700/40 flex items-center justify-center text-amber-400">
                  <Bean className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-amber-200/70 font-medium">Beans Source</p>
                  <p className="text-sm font-bold text-white">100% Organic</p>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -bottom-4 -left-4 z-20 bg-[#2C1810]/90 backdrop-blur-md border border-amber-600/30 p-3 rounded-2xl shadow-xl flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-amber-700/40 flex items-center justify-center text-amber-400">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-amber-200/70 font-medium">Crafted with</p>
                  <p className="text-sm font-bold text-white">Pure Passion</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Content & Stats */}
          <div className="md:col-span-7 space-y-8 text-left">

            {/* Interactive Tabs */}
            <div className="flex space-x-2 bg-[#2C1810]/80 p-1.5 rounded-xl border border-amber-900/40 max-w-md">
              <button
                onClick={() => setActiveTab('story')}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'story'
                    ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-md'
                    : 'text-amber-200/70 hover:text-amber-100 hover:bg-amber-950/40'
                }`}
              >
                Our Story
              </button>
              <button
                onClick={() => setActiveTab('beans')}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'beans'
                    ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-md'
                    : 'text-amber-200/70 hover:text-amber-100 hover:bg-amber-950/40'
                }`}
              >
                Organic Beans
              </button>
              <button
                onClick={() => setActiveTab('roast')}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'roast'
                    ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-md'
                    : 'text-amber-200/70 hover:text-amber-100 hover:bg-amber-950/40'
                }`}
              >
                Artisan Roast
              </button>
            </div>

            {/* Tab Description */}
            <div className="bg-[#2C1810]/50 p-6 rounded-2xl border border-amber-900/30 min-h-[130px] flex items-center">
              <p className="text-gray-300 leading-relaxed text-base md:text-lg">
                {tabContents[activeTab]}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="bg-[#2C1810]/60 p-4 rounded-xl border border-amber-800/30 text-center">
                <span className="text-2xl md:text-3xl font-extrabold text-amber-400 font-serif">10+</span>
                <p className="text-xs text-gray-400 mt-1">Years Experience</p>
              </div>
              <div className="bg-[#2C1810]/60 p-4 rounded-xl border border-amber-800/30 text-center">
                <span className="text-2xl md:text-3xl font-extrabold text-amber-400 font-serif">50K+</span>
                <p className="text-xs text-gray-400 mt-1">Coffee Lovers</p>
              </div>
              <div className="bg-[#2C1810]/60 p-4 rounded-xl border border-amber-800/30 text-center">
                <span className="text-2xl md:text-3xl font-extrabold text-amber-400 font-serif">100%</span>
                <p className="text-xs text-gray-400 mt-1">Arabica Beans</p>
              </div>
            </div>

            {/* Social Connections */}
            <div className="pt-4 border-t border-amber-900/40 flex items-center space-x-6">
              <span className="text-sm font-medium text-amber-200/80">Connect with us:</span>
              <div className="flex space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-amber-950/80 border border-amber-800/50 flex items-center justify-center text-gray-300 hover:text-pink-400 hover:border-pink-500/50 hover:bg-pink-950/30 transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://wa.me/919876043210"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-amber-950/80 border border-amber-800/50 flex items-center justify-center text-gray-300 hover:text-green-400 hover:border-green-500/50 hover:bg-green-950/30 transition-all duration-300 hover:scale-110"
                >
                  <i className="fab fa-whatsapp text-lg"></i>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-amber-950/80 border border-amber-800/50 flex items-center justify-center text-gray-300 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-950/30 transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
