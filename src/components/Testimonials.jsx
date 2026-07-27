import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Architect & Coffee Lover",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    text: "The Cappuccino Supreme is hands down the best coffee in town. The rich flavor notes and cozy aesthetic make it my go-to spot for morning focus!",
  },
  {
    id: 2,
    name: "John Miller",
    role: "Software Developer",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    text: "Incredible vibe, ultra-fast Wi-Fi, and barista-crafted pour overs. CoffeeHouse has nailed both the taste and customer hospitality.",
  },
  {
    id: 3,
    name: "Emma Watson",
    role: "Digital Marketer",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    text: "Very cozy ambience! The cold foam brews are incredibly smooth. I bring all my clients here for casual meetings.",
  },
  {
    id: 4,
    name: "David Ross",
    role: "Photographer",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5,
    text: "Great service and warm hospitality! You can taste the quality of organic Arabica beans in every single cup.",
  },
  {
    id: 5,
    name: "Ayesha Malik",
    role: "Interior Designer",
    avatar: "https://randomuser.me/api/portraits/women/12.jpg",
    rating: 5,
    text: "Loved the caramel latte and fresh croissants! The music and warm lighting create an unbeatable atmosphere.",
  },
  {
    id: 6,
    name: "Ali Raza",
    role: "Entrepreneur",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 5,
    text: "Perfect place to start the day. Staff is friendly, and the espresso kick is pure perfection every single morning.",
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive items per view calculation
  const itemsPerPage = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1;
  const maxIndex = Math.ceil(testimonialsData.length / itemsPerPage) - 1;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  return (
    <section
      id="Testimonial"
      className="relative py-28 bg-gradient-to-b from-[#140B08] via-[#1F140E] to-[#120B08] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-700/40 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Community Love</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-100 tracking-tight">
            What Coffee Lovers Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Slider Controls */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-xs text-amber-200/60 font-medium">
            {isPaused ? "Paused on hover" : "Auto-playing community stories..."}
          </p>
          <div className="flex space-x-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-[#2C1810] border border-amber-800/40 text-amber-300 flex items-center justify-center hover:bg-amber-700 hover:text-white transition-all shadow-md active:scale-95"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-[#2C1810] border border-amber-800/40 text-amber-300 flex items-center justify-center hover:bg-amber-700 hover:text-white transition-all shadow-md active:scale-95"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData
            .slice(currentIndex * itemsPerPage, (currentIndex * itemsPerPage) + itemsPerPage)
            .map((item) => (
              <div
                key={item.id}
                className="bg-[#1C120C]/90 border border-amber-900/40 rounded-3xl p-8 shadow-xl hover:border-amber-600/40 transition-all duration-500 hover:-translate-y-1 relative flex flex-col justify-between"
              >
                <Quote className="w-10 h-10 text-amber-800/30 absolute top-6 right-6" />

                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-200 text-sm md:text-base leading-relaxed italic mb-6">
                    "{item.text}"
                  </p>
                </div>

                {/* User Info Header */}
                <div className="flex items-center space-x-4 pt-4 border-t border-amber-900/30">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-600/50 shadow-md"
                  />
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <h4 className="font-bold text-white text-base">{item.name}</h4>
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                    </div>
                    <p className="text-xs text-amber-200/60">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-10">
          {[...Array(maxIndex + 1)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? 'w-8 bg-amber-500'
                  : 'w-2.5 bg-amber-900/50 hover:bg-amber-800/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
