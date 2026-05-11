import React from 'react';
import { Ship, Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-gray-400">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Ship className="text-gold w-8 h-8" />
            <span className="text-2xl font-extrabold tracking-tighter text-white">EXPORTA<span className="text-gold">RUTA</span></span>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            Conectamos destinos, abrimos mercados. Soluciones logísticas integrales para el comercio internacional.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-gold transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest mb-6">Navegación</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-gold transition-colors">Inicio</Link></li>
            <li><Link to="/nosotros" className="hover:text-gold transition-colors">Nosotros</Link></li>
            <li><Link to="/servicios" className="hover:text-gold transition-colors">Servicios</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest mb-6">Servicios</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/servicios" className="hover:text-gold transition-colors">Importación</Link></li>
            <li><Link to="/servicios" className="hover:text-gold transition-colors">Exportación</Link></li>
            <li><Link to="/servicios" className="hover:text-gold transition-colors">Logística</Link></li>
            <li><Link to="/servicios" className="hover:text-gold transition-colors">Servicios Portuarios</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest mb-6">Contacto</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-gold" />
              <span>Colombia</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-gold" />
              <span>+57 XXX XXX XXXX</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-gold" />
              <span>contacto@exportaruta.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em]">
        <p>EXPORTA RUTA © 2026 Todos los derechos reservados.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Términos y condiciones</a>
          <a href="#" className="hover:text-white transition-colors">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
