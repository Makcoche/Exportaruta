import React from 'react';
import { motion } from 'motion/react';
import { Anchor, Package, Truck, ShoppingCart, Stethoscope, Laptop, Drill, Sofa, Scissors, Ghost } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Services() {
  const mainCategories = [
    {
      title: 'Importación y Exportación',
      icon: Package,
      items: ['Gestión aduanera', 'Contenedores', 'Comercialización']
    },
    {
      title: 'Logística y Transporte',
      icon: Truck,
      items: ['Transporte terrestre', 'Transporte marítimo', 'Seguimiento de carga']
    },
    {
      title: 'Servicios Portuarios',
      icon: Anchor,
      items: ['Estibar', 'Desestibar', 'Manipulación de mercancía']
    }
  ];

  const commercialItems = [
    { name: 'Equipos biomédicos', icon: Stethoscope },
    { name: 'Tecnología', icon: Laptop },
    { name: 'Juguetería', icon: Ghost },
    { name: 'Maquinaria amarilla', icon: Drill },
    { name: 'Belleza y peluquería', icon: Scissors },
    { name: 'Muebles y accesorios', icon: Sofa },
  ];

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="py-20 px-6 bg-gray-deep">
        <div className="max-w-7xl mx-auto">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs mb-4 block">Nuestras Capacidades</span>
          <h1 className="text-5xl md:text-7xl mb-8">SERVICIOS <br /> GLOBALES</h1>
          <p className="max-w-2xl text-gray-400">
            Estructuramos operaciones logísticas robustas para cada sector, asegurando que su mercancía llegue a su destino con la máxima eficiencia.
          </p>
        </div>
      </section>

      {/* Main Categories Section */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto space-y-12">
          {mainCategories.map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row border border-white/5 group hover:border-gold/30 transition-all overflow-hidden"
            >
              <div className="w-full md:w-80 bg-gray-deep p-12 flex flex-col items-center justify-center text-gold group-hover:bg-gold group-hover:text-dark transition-colors shrink-0">
                <cat.icon size={64} className="mb-4" />
                <h3 className="text-xs uppercase tracking-widest font-extrabold text-center">{cat.title}</h3>
              </div>
              <div className="flex-grow p-12 bg-dark flex flex-col justify-center">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-4 text-gray-400 group-hover:text-white transition-colors">
                      <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <span className="text-lg font-light italic">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* International Commercialization */}
      <section className="py-24 px-6 bg-gray-deep">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl mb-6">Comercialización Internacional</h2>
            <p className="text-gray-400 text-sm uppercase tracking-widest">Contamos con experiencia en diversos sectores industriales</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {commercialItems.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-dark p-8 border border-white/5 text-center flex flex-col items-center justify-center gap-4 group"
              >
                <div className="text-gold group-hover:scale-125 transition-transform"><item.icon size={32} /></div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 group-hover:text-white">{item.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-deep p-10 md:p-16 border border-white/5 relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
            <h2 className="text-3xl mb-10">Solicitar Cotización</h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Nombre Completo</label>
                  <input type="text" className="w-full bg-dark border border-white/10 p-4 focus:border-gold outline-none text-sm transition-colors" placeholder="Su nombre..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email Corporativo</label>
                  <input type="email" className="w-full bg-dark border border-white/10 p-4 focus:border-gold outline-none text-sm transition-colors" placeholder="ejemplo@empresa.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Tipo de Servicio</label>
                <select className="w-full bg-dark border border-white/10 p-4 focus:border-gold outline-none text-sm transition-colors appearance-none">
                  <option>Importación / Exportación</option>
                  <option>Logística y Transporte</option>
                  <option>Servicios Portuarios</option>
                  <option>Comercialización Industrial</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Descripción de la Carga</label>
                <textarea rows={4} className="w-full bg-dark border border-white/10 p-4 focus:border-gold outline-none text-sm transition-colors" placeholder="Detalles de su mercancía, destino y origen..."></textarea>
              </div>

              <button className="w-full bg-gold text-dark font-extrabold uppercase tracking-[0.2em] py-5 text-sm hover:bg-white transition-colors">
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
