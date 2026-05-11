import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    { title: 'Compromiso', desc: 'Dedicación total a las metas de nuestros clientes.' },
    { title: 'Transparencia', desc: 'Claridad absoluta en cada paso del proceso.' },
    { title: 'Calidad', desc: 'Excelencia en servicios de transporte y logística.' },
    { title: 'Innovación', desc: 'Tecnología aplicada para la eficiencia global.' },
    { title: 'Responsabilidad', desc: 'Cuidado del entorno y los recursos asignados.' },
  ];

  const timeline = [
    { year: '2011', event: 'Fundación y primeros pasos en logística nacional.' },
    { year: '2015', event: 'Apertura de servicios para importación y gestión aduanera.' },
    { year: '2018', event: 'Expansión a mercados latinoamericanos y servicios portuarios.' },
    { year: '2023', event: 'Consolidación como proveedor integral de comercio internacional.' },
  ];

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="py-20 px-6 bg-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-end">
          <div className="flex-1">
            <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs mb-4 block">Nuestra Historia</span>
            <h1 className="text-5xl md:text-7xl mb-8">QUIÉNES <br /> SOMOS</h1>
          </div>
          <p className="flex-1 text-gray-400 text-lg leading-relaxed font-light italic">
            "En Exporta Ruta, no solo movemos carga; construimos puentes entre oportunidades y realidades comerciales para empresas visionarias."
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 px-6 bg-gray-deep">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-dark border-l-4 border-gold"
          >
            <h2 className="text-3xl mb-6">Misión</h2>
            <p className="text-gray-400 leading-relaxed italic">
              Brindar soluciones logísticas y comerciales eficientes a nivel nacional e internacional, facilitando el acceso a mercados globales con seguridad y profesionalismo.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-dark border-r-4 border-gold text-right"
          >
            <h2 className="text-3xl mb-6">Visión</h2>
            <p className="text-gray-400 leading-relaxed italic">
              Ser líderes en importación, exportación y logística en Latinoamérica, reconocidos por nuestra innovación, transparencia y excelencia en el servicio al cliente.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl">Nuestros Valores</h2>
            <div className="w-24 h-1 bg-gold mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="text-gold font-extrabold text-xs mb-4 opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                <h4 className="text-xl mb-3">{v.title}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest leading-loose">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-gray-deep overflow-hidden">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl mb-20 text-center uppercase tracking-widest">Línea de Tiempo</h2>
          
          <div className="relative border-l border-gold/30 pl-8 ml-4 space-y-12">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-10 top-0 w-4 h-4 bg-gold rounded-full border-4 border-dark" />
                <span className="block text-2xl font-extrabold text-gold mb-2">{item.year}</span>
                <p className="text-gray-400 font-medium italic">{item.event}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Authorities Section Mockup */}
      <section className="py-24 px-6 bg-dark">
        <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl mb-16">Autoridad Empresarial</h2>
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
              alt="Team" 
              className="w-full h-96 object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-80 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <p className="mt-12 text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Contamos con un equipo altamente calificado en comercio exterior y logística portuaria, comprometidos con el éxito de sus operaciones en cada continente.
            </p>
        </div>
      </section>
    </div>
  );
}
