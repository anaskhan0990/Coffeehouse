import React, { useState } from 'react';
import { Search, Star, ShoppingBag, Plus, Sparkles, X, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

const menuData = [
  {
    id: 1,
    name: "Cappuccino Supreme",
    category: "Hot Coffee",
    price: 4.99,
    rating: 4.9,
    reviews: 128,
    badge: "Bestseller",
    description: "Rich espresso layered with thick micro-foam, cocoa dusting, and steamed whole milk.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Creamy Caramel Latte",
    category: "Hot Coffee",
    price: 5.49,
    rating: 4.8,
    reviews: 95,
    badge: "Popular",
    description: "Smooth espresso with steamed milk and infused house-made vanilla bean caramel drizzles.",
    image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    name: "Single-Origin Espresso",
    category: "Hot Coffee",
    price: 3.99,
    rating: 4.9,
    reviews: 160,
    badge: "Signature",
    description: "Intense, full-bodied double shot extracted from high-altitude Ethiopian Yirgacheffe beans.",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Vanilla Cold Foam Brew",
    category: "Cold Brews",
    price: 5.99,
    rating: 4.9,
    reviews: 84,
    badge: "Chef's Special",
    description: "Slow-steeped 20-hour cold brew topped with velvety sweet vanilla cream cold foam.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 5,
    name: "Mocha Frappuccino Blend",
    category: "Cold Brews",
    price: 6.29,
    rating: 4.7,
    reviews: 110,
    badge: "Refresh",
    description: "Decadent dark chocolate mocha blended with cold brew ice, whipped cream, and fudge.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 6,
    name: "Artisan Butter Croissant",
    category: "Pastries",
    price: 4.49,
    rating: 4.8,
    reviews: 74,
    badge: "Fresh Baked",
    description: "Flaky, golden French butter croissant baked fresh every morning in our bakery.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalItem, setActiveModalItem] = useState(null);
  const { addToCart } = useCart();

  const categories = ["All", "Hot Coffee", "Cold Brews", "Pastries"];

  const filteredItems = menuData.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="Menu" className="relative py-28 bg-[#120B08] text-white overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-700/40 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Crafted Selection</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-100 tracking-tight">
            Our Coffee Menu
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Category Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 bg-[#1C120C] p-1.5 rounded-2xl border border-amber-900/40 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-amber-700 to-amber-600 text-white shadow-lg shadow-amber-900/30'
                    : 'text-amber-200/70 hover:text-amber-100 hover:bg-amber-950/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-amber-400/60" />
            <input
              type="text"
              placeholder="Search drinks or snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1C120C] border border-amber-900/40 rounded-2xl pl-11 pr-4 py-2.5 text-sm text-amber-100 placeholder-amber-200/40 focus:outline-none focus:border-amber-600 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-400/60 hover:text-amber-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-[#1C120C]/80 backdrop-blur-md rounded-3xl overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-950/50 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C120C] via-transparent to-transparent opacity-80" />

                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-amber-950/90 text-amber-300 border border-amber-700/50 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {item.badge}
                  </span>

                  {/* Quick Detail View Trigger */}
                  <button
                    onClick={() => setActiveModalItem(item)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-amber-600"
                    title="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold font-serif text-amber-100 group-hover:text-amber-400 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-xl font-extrabold text-amber-400 font-sans ml-2">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 mb-3">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-amber-200">{item.rating}</span>
                      <span className="text-xs text-gray-400">({item.reviews} reviews)</span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-6 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-800 to-amber-700 hover:from-amber-700 hover:to-amber-600 text-white font-semibold text-sm flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-amber-900/40 active:scale-98"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Order</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#1C120C]/40 rounded-3xl border border-amber-900/30">
            <p className="text-amber-200/80 text-lg">No coffee or pastry found matching your search.</p>
            <button
              onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
              className="mt-4 px-5 py-2 rounded-xl bg-amber-700 text-white text-sm font-semibold hover:bg-amber-600 transition"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Item Detail Lightbox Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#1C120C] border border-amber-800/40 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-fade-in relative">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-amber-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeModalItem.image}
              alt={activeModalItem.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-900/60 text-amber-300 border border-amber-700/40">
                  {activeModalItem.badge}
                </span>
                <span className="text-2xl font-bold text-amber-400 font-sans">
                  ${activeModalItem.price.toFixed(2)}
                </span>
              </div>

              <h3 className="text-2xl font-bold font-serif text-white mb-2">
                {activeModalItem.name}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {activeModalItem.description}
              </p>

              <button
                onClick={() => {
                  addToCart(activeModalItem);
                  setActiveModalItem(null);
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-600 text-white font-bold text-base flex items-center justify-center space-x-2 shadow-lg hover:from-amber-600 hover:to-amber-500 transition"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Add Item for ${activeModalItem.price.toFixed(2)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
