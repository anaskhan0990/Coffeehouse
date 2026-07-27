import React from 'react';

export default function Hero() {
  const handleOrderClick = () => {
    const menuSection = document.getElementById('Menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('Contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#3E2723] text-white pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Left Column (Text) */}
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight font-serif">
              Fresh Coffee <br /> For Your Morning
            </h1>

            <p className="text-lg text-gray-300 mt-4 leading-relaxed">
              Wake up to the perfect cup of coffee crafted to energize your mornings. From the first sip to the last drop, experience smooth flavor, warm aroma, and a moment of pure relaxation in every cup.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={handleOrderClick}
                className="bg-amber-700 border border-amber-700 hover:bg-amber-800 text-white font-medium px-6 py-3 rounded-lg transition duration-300 shadow-lg hover:shadow-amber-900/40"
              >
                Order Now
              </button>
              <button
                onClick={handleContactClick}
                className="bg-transparent border border-amber-700 hover:bg-amber-800 text-white font-medium px-6 py-3 rounded-lg transition duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Column (Image) */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="https://www.creativefabrica.com/wp-content/uploads/2024/04/03/Coffee-HD-image-Ai-Generated-Graphics-94750179-1.jpg"
              alt="Coffee"
              className="rounded-2xl shadow-lg w-full max-w-md h-[400px] object-cover hover:scale-110 ease-in-out transition duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
