import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Coffee, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#top', path: '/' },
    { name: 'About', href: '#About', path: '/about' },
    { name: 'Menu', href: '#Menu', path: '/menu' },
    { name: 'Testimonials', href: '#Testimonial', path: '/testimonials' },
    { name: 'Gallery', href: '#Gallery', path: '/gallery' },
    { name: 'Contact Us', href: '#Contact', path: '/contact' },
  ];

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href === '#top' ? 'body' : href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#2C1810]/95 backdrop-blur-md shadow-2xl border-b border-amber-900/30 py-3' 
        : 'bg-[#2C1810] py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => handleNavClick('#top')}
            className="flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-700 to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl md:text-3xl font-extrabold text-white tracking-wide font-serif">
              Coffee<span className="text-amber-500 font-sans font-medium text-lg ml-1">House</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-gray-200 hover:text-amber-400 font-medium text-sm lg:text-base tracking-wide transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Icons: Cart & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-amber-950/60 hover:bg-amber-800/60 text-amber-300 transition-all duration-300 border border-amber-800/40 hover:scale-105 active:scale-95"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-amber-950/50 text-amber-200 border border-amber-800/40 hover:bg-amber-900/50 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2C1810] border-b border-amber-900/50 px-6 py-4 space-y-3 animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              className="flex items-center justify-between px-4 py-3 rounded-lg text-gray-200 hover:bg-amber-900/40 hover:text-amber-300 font-medium transition duration-200"
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 text-amber-500/70" />
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
