import React, { useState } from 'react';
import { Phone, Mail, Instagram, Send, MapPin, Clock, Sparkles, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { showToast } = useCart();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast("Please fill in all fields before submitting!");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast("Thank you! Your message has been sent successfully.");
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 4000);
    }, 1000);
  };

  return (
    <section id="Contact" className="relative py-28 bg-gradient-to-b from-[#120B08] via-[#1A100A] to-[#140C08] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-700/40 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-100 tracking-tight">
            Contact CoffeeHouse
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-amber-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-stretch">

          {/* Left Column: Café Branding & Hours */}
          <div className="md:col-span-4 bg-[#1C120C]/80 border border-amber-900/40 rounded-3xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex justify-center mb-6">
                <img
                  src="https://isaki-09.github.io/Coffeeps/images/coffee-hero-section.png"
                  alt="Coffee House"
                  className="w-48 h-48 object-cover rounded-full border-4 border-amber-700/40 shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h3 className="text-2xl font-bold font-serif text-amber-100 text-center mb-4">
                Visit Our Sanctuary
              </h3>

              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-[#251810]/60 border border-amber-900/30">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>123 Espresso Boulevard, Coffee City, CC 45678</span>
                </div>

                <div className="flex items-center space-x-3 p-3 rounded-xl bg-[#251810]/60 border border-amber-900/30">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Mon - Sun</p>
                    <p className="text-xs text-amber-200/60">07:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Links */}
            <div className="space-y-3 pt-6 border-t border-amber-900/30">
              <a
                href="tel:+919876043210"
                className="flex items-center space-x-3 text-amber-200 hover:text-amber-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium">+91 9876043210</span>
              </a>

              <a
                href="mailto:coffeehouse@gmail.com"
                className="flex items-center space-x-3 text-amber-200 hover:text-amber-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium">coffeehouse@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="md:col-span-8 bg-[#1C120C]/80 border border-amber-900/40 rounded-3xl p-8 md:p-10 shadow-xl flex flex-col justify-center">

            <h3 className="text-2xl font-bold font-serif text-white mb-2">
              Send Us a Message
            </h3>
            <p className="text-gray-300 text-sm mb-8">
              Have questions about catering, private events, or our coffee origin blends? Drop us a note!
            </p>

            {isSubmitted && (
              <div className="mb-6 p-4 rounded-2xl bg-amber-900/40 border border-amber-500/50 flex items-center space-x-3 text-amber-200 animate-fade-in">
                <CheckCircle className="w-6 h-6 text-amber-400 shrink-0" />
                <p className="text-sm font-medium">Thank you! We'll get back to you within 2 hours.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-amber-200/80 mb-2 uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#251810]/70 border border-amber-900/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-200/80 mb-2 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#251810]/70 border border-amber-900/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-amber-200/80 mb-2 uppercase tracking-wider">
                  Your Message
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Tell us what's on your mind..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#251810]/70 border border-amber-900/40 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-lg hover:shadow-amber-900/50 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Now</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
