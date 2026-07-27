import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CheckCircle } from 'lucide-react';

function ToastContainer() {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-[#2C1810] border border-amber-600/50 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 animate-slide-up backdrop-blur-md">
      <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
      <span className="text-sm font-medium">{toastMessage}</span>
    </div>
  );
}

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#120B08] text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/about" element={<MainLayout />} />
          <Route path="/menu" element={<MainLayout />} />
          <Route path="/testimonials" element={<MainLayout />} />
          <Route path="/gallery" element={<MainLayout />} />
          <Route path="/contact" element={<MainLayout />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}
