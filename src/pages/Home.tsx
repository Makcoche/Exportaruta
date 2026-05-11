import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Plane, Ship, Truck, HardHat, TrendingUp, ShieldCheck, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { icon: Ship, title: 'Importación', desc: 'Gestión eficiente para traer tus productos al país.' },
  { icon: Plane, title: 'Exportación', desc: 'Llevamos tu marca a mercados internacionales.' },
  { icon: Truck, title: 'Transporte', desc: 'Logística terrestre y marítima nacional e internacional.' },
  { icon: HardHat, title: 'Servicios Portuarios', desc: 'Operaciones especializadas en puertos principales.' },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-dark via-dark/70 to-transparent" />
        
        {/* Background Image / Video Placeholder */}
        <img 
          src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2670&auto=format&fit=crop"
          alt="Port Logistics"
          className="absolute inset-0 w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4">
              Líderes en Logística Internacional
            </span>
            <h1 className="text-6xl md:text-8xl font-extrabold leading-none mb-6">
              EXPORTA <br />
              <span className="text-gold">RUTA</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light mb-8 max-w-lg italic">
              Conectamos destinos, abrimos mercados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/servicios"
                className="bg-gold text-dark px-8 py-4 font-extrabold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-white transition-all group shadow-2xl"
              >
                Solicitar Cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/servicios"
                className="border border-white/30 text-white px-8 py-4 font-extrabold uppercase tracking-widest text-sm backdrop-blur-sm hover:bg-white hover:text-dark transition-all flex items-center justify-center"
              >
                Nuestros Servicios
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/50">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* Services Summary */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl border-l-4 border-gold pl-6 mb-4">Servicios Destacados</h2>
              <p className="text-gray-400 font-medium tracking-wide">
                Ofrecemos soluciones de transporte y logística a medida para empresas que buscan expandirse globalmente.
              </p>
            </div>
            <Link to="/servicios" className="text-gold font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:translate-x-2 transition-transform">
              Ver todos los servicios <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 bg-gray-deep border border-white/5 hover:border-gold/50 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-dark rounded-sm flex items-center justify-center mb-6 text-gold group-hover:bg-gold group-hover:text-dark transition-colors">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-gray-deep">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <img 
              src="https://images.unsplash.com/photo-1494412574041-067df04da732?q=80&w=2670&auto=format&fit=crop"
              alt="International Shipping"
              className="w-full aspect-[4/5] object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 flex flex-col gap-10">
            <h2 className="text-4xl md:text-6xl leading-tight">¿Por qué <br /> elegirnos?</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="text-gold"><ShieldCheck size={32} /></div>
                <div>
                  <h4 className="text-xl mb-2 italic">Seguridad Garantizada</h4>
                  <p className="text-gray-400 text-sm">Protocolos rigurosos para el cuidado su mercancía en cada etapa.</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="text-gold"><Globe2 size={32} /></div>
                <div>
                  <h4 className="text-xl mb-2 italic">Cobertura Internacional</h4>
                  <p className="text-gray-400 text-sm">Presencia estratégica en los puertos más importantes del mundo.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-gold"><TrendingUp size={32} /></div>
                <div>
                  <h4 className="text-xl mb-2 italic">Logística Eficiente</h4>
                  <p className="text-gray-400 text-sm">Optimización de tiempos y costos mediante tecnología avanzada.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage / Map Placeholder */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Red Global</span>
          <h2 className="text-4xl md:text-5xl mb-12">Cobertura Estratégica</h2>
          <div className="relative aspect-video w-full bg-gray-deep/50 rounded-sm border border-white/5 flex items-center justify-center overflow-hidden group">
             {/* Map Background Illustration Overlay */}
             <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg viewBox="0 0 1000 500" className="w-full h-full fill-white">
                  <path d="M150,150 Q400,50 800,200 T900,400" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
                  {/* Simplistic world map shapes would go here - using text as placeholder for visual style */}
                </svg>
             </div>
             <Globe2 className="w-32 h-32 text-gold opacity-10 animate-pulse" />
             <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 px-12">
                <div>
                  <p className="text-3xl font-extrabold text-gold">24+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Países</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gold">50+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Puertos</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gold">10k+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Contenedores</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gold">15y+</p>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">Experiencia</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-gold relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-dark text-4xl md:text-6xl mb-8 leading-tight">Lleva tu negocio a mercados internacionales.</h2>
          <Link 
            to="/servicios"
            className="inline-block bg-dark text-gold px-12 py-5 font-extrabold uppercase tracking-widest text-sm hover:bg-white hover:text-dark transition-all"
          >
            CONTACTAR AHORA
          </Link>
        </motion.div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </section>
    </div>
  );
}
