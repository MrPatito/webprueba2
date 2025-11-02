import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Wrench, Factory, Cog, Droplet, Zap, Shield, CheckCircle } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Mantenimiento Integral',
      description: 'Servicios completos de mantenimiento preventivo y correctivo para equipos industriales',
      benefits: [
        'Reducción de tiempos de inactividad',
        'Optimización de vida útil de equipos',
        'Planes personalizados de mantenimiento',
        'Disponibilidad 24/7'
      ]
    },
    {
      icon: <Factory className="h-12 w-12" />,
      title: 'Fabricación y Mecanizado',
      description: 'Diseño y fabricación de componentes industriales a medida con precisión',
      benefits: [
        'Ingeniería de diseño personalizado',
        'Fabricación con estándares internacionales',
        'Control de calidad riguroso',
        'Entrega en tiempo récord'
      ]
    },
    {
      icon: <Cog className="h-12 w-12" />,
      title: 'Reparación de Equipos',
      description: 'Reparación especializada de maquinaria pesada y equipos industriales',
      benefits: [
        'Diagnóstico técnico avanzado',
        'Repuestos originales y certificados',
        'Garantía extendida',
        'Servicio en sitio disponible'
      ]
    },
    {
      icon: <Droplet className="h-12 w-12" />,
      title: 'Sistemas Hidráulicos',
      description: 'Instalación, mantenimiento y reparación de sistemas hidráulicos industriales',
      benefits: [
        'Diseño de sistemas eficientes',
        'Detección de fugas y fallas',
        'Optimización de presión',
        'Modernización de sistemas'
      ]
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Servicios Eléctricos',
      description: 'Instalaciones eléctricas industriales y mantenimiento de sistemas de potencia',
      benefits: [
        'Instalaciones certificadas',
        'Mantenimiento preventivo',
        'Actualización de sistemas',
        'Cumplimiento normativo'
      ]
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: 'Inspección y Certificación',
      description: 'Inspecciones técnicas y certificaciones de equipos según normas internacionales',
      benefits: [
        'Inspecciones no destructivas',
        'Certificaciones ISO',
        'Reportes detallados',
        'Asesoría técnica especializada'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Servicios | HidroRima - Centro Digital</title>
        <meta name="description" content="Servicios especializados en mantenimiento, fabricación, reparación y más para industrias petroleras e industriales." />
      </Helmet>

      <section className="bg-gradient-to-br from-ocean-blue to-ocean-blue-light text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-gray-100">
              Soluciones integrales diseñadas para maximizar la eficiencia y productividad de tu operación industrial
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}
                className="bg-white rounded-lg shadow-lg overflow-hidden transition-all"
              >
                <div className="p-6">
                  <div className="text-orange-accent mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-ocean-blue mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-blue mb-6">
              Industrias que Servimos
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
              {['Petróleo y Gas', 'Manufactura', 'Naval', 'Construcción Pesada', 'Generación de Energía', 'Minería'].map((industry, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gray-50 p-6 rounded-lg border-2 border-ocean-blue hover:border-orange-accent transition-colors"
                >
                  <p className="font-semibold text-ocean-blue">{industry}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;