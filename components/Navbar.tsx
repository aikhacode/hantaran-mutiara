'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Gift } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-offwhite/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 text-sage-900">
          <Gift className="w-6 h-6 text-champagne-dark" />
          <span className="font-playfair font-bold text-xl tracking-wide">Hantaran Mutiara</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#services" className="text-sm font-medium hover:text-sage-500 transition-colors">Layanan</a>
          <a href="#gallery" className="text-sm font-medium hover:text-sage-500 transition-colors">Galeri</a>
          <a href="#pricing" className="text-sm font-medium hover:text-sage-500 transition-colors">Harga</a>
          <a href="#contact" className="text-sm font-medium hover:text-sage-500 transition-colors">Kontak</a>
          <a href="#contact" className="bg-sage-600 hover:bg-sage-900 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors">
            Pesan Sekarang
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-sage-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-offwhite shadow-lg py-4 px-4 flex flex-col gap-4">
          <a href="#services" className="text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>Layanan</a>
          <a href="#gallery" className="text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>Galeri</a>
          <a href="#pricing" className="text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>Harga</a>
          <a href="#contact" className="text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>Kontak</a>
          <a href="#contact" className="bg-sage-600 text-white text-center px-5 py-2 rounded-full text-base font-medium" onClick={() => setIsMobileMenuOpen(false)}>
            Pesan Sekarang
          </a>
        </div>
      )}
    </header>
  );
}
