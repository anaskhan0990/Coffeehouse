import React, { useState } from 'react';
import { Maximize2, Sparkles, X, Camera } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: "Artisan Pour Over Coffee",
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
    caption: "Fresh Ethiopian blend brewed through hand pour-over technique."
  },
  {
    id: 2,
    title: "Gourmet Artisan Burger",
    category: "Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    caption: "Juicy handcrafted beef patty with melted cheddar cheese."
  },
  {
    id: 3,
    title: "Cozy Café Ambience",
    category: "Ambience",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
    caption: "Warm lighting and peaceful seating for morning productivity."
  },
  {
    id: 4,
    title: "Belgian Waffle & Ice Cream",
    category: "Food",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800",
    caption: "Crispy waffle topped with vanilla ice cream and berry drizzle."
  },
  {
    id: 5,
    title: "Frothy Cappuccino Art",
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800",
    caption: "Micro-foam rosette pattern created by our master baristas."
  },
  {
    id: 6,
    title: "Fresh Baked Desserts",
    category: "Food",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
    caption: "Selection of artisanal pastries baked daily."
  }
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = ["All", "Coffee", "Food", "Ambience"];

  const filteredItems = galleryItems.filter(
    item => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section id="Gallery" className="relative py-28 bg-[#120B08] text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-700/40 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Moments</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-100 tracking-tight">
            Café Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/40'
                  : 'bg-[#1C120C] text-amber-200/70 border border-amber-900/40 hover:text-white hover:border-amber-700/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group relative h-72 rounded-3xl overflow-hidden border border-amber-900/30 cursor-pointer shadow-lg hover:shadow-2xl hover:border-amber-600/50 transition-all duration-500"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Hover Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-amber-600/90 text-white flex items-center justify-center shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>

                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold font-serif text-white mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Fullscreen Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1C120C] border border-amber-800/40 rounded-3xl overflow-hidden shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-amber-600 transition"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover max-h-[75vh]"
              />
            </div>

            <div className="p-6 bg-[#1C120C]">
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                {lightboxItem.category}
              </span>
              <h3 className="text-2xl font-bold font-serif text-white mt-1">
                {lightboxItem.title}
              </h3>
              <p className="text-gray-300 text-sm mt-2">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
