import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Ship, Globe, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Servicios', path: '/servicios' },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-dark/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gold rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform">
            <Ship className="text-dark w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tighter text-white block leading-none">EXPORTA</span>
            <span className="text-xl font-extrabold tracking-tighter text-gold block leading-none">RUTA</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-bold uppercase tracking-widest transition-colors hover:text-gold",
                location.pathname === link.path ? "text-gold" : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/servicios" 
            className="bg-gold text-dark px-6 py-2 text-xs font-extrabold uppercase tracking-widest hover:bg-white transition-colors"
          >
            Cotizar
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-dark border-b border-white/10 px-6 py-8 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-bold uppercase tracking-widest",
                  location.pathname === link.path ? "text-gold" : "text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/servicios"
              onClick={() => setIsOpen(false)}
              className="bg-gold text-dark px-6 py-4 text-center text-sm font-extrabold uppercase tracking-widest"
            >
              Solicitar Cotización
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
