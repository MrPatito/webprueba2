import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Factory, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const features = [
    {
      icon: <Wrench className="h-8 w-8" />,
      title: 'Mantenimiento Integral',
      description: 'Soluciones completas para equipos industriales'
    },
    {
      icon: <Factory className="h-8 w-8" />,
      title: 'Fabricación Especializada',
      description: 'Diseño y construcción de componentes a medida'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Seguridad Garantizada',
      description: 'Cumplimiento de estándares internacionales'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: '+20 Años de Experiencia',
      description: 'Líderes en el sector petrolero e industrial'
    }
  ];

  return (
    <>
      <Helmet>
        <title>HidroRima - Centro Digital | Inicio</title>
        <meta name="description" content="Servicios petroleros e industriales de excelencia. Mantenimiento, fabricación y soluciones especializadas para tu industria." />
      </Helmet>

      <section className="relative bg-gradient-to-br from-ocean-blue via-ocean-blue-light to-ocean-blue-dark text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Soluciones Industriales de Excelencia
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              Líderes en servicios petroleros e industriales con tecnología de punta y experiencia comprobada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/services">
                <Button size="lg" className="bg-orange-accent hover:bg-orange-accent-light text-white w-full sm:w-auto">
                  Nuestros Servicios
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="bg-white text-ocean-blue hover:bg-gray-100 w-full sm:w-auto">
                  Contáctenos
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-blue mb-4">
              ¿Por Qué Elegirnos?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Combinamos experiencia, tecnología y compromiso para ofrecer soluciones que superan expectativas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all"
              >
                <div className="text-orange-accent mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-ocean-blue mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-ocean-blue mb-6">
                Experiencia que Transforma Industrias
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Con más de dos décadas sirviendo a las industrias más exigentes, HidroRima se ha consolidado como el socio estratégico de confianza para proyectos de mantenimiento, fabricación y servicios especializados.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Nuestro equipo de ingenieros certificados y técnicos especializados trabaja con los más altos estándares de calidad y seguridad.
              </p>
              <Link to="/about">
                <Button className="bg-ocean-blue hover:bg-ocean-blue-light">
                  Conoce Más Sobre Nosotros
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                className="rounded-lg shadow-2xl w-full h-auto" 
                alt="Equipo de ingenieros trabajando en planta industrial"
               src="https://images.unsplash.com/photo-1616510172676-71b8e4cf0f5e" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ocean-blue text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Listo para Comenzar tu Proyecto?
            </h2>
            <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
              Nuestro equipo está preparado para ayudarte a alcanzar tus objetivos industriales
            </p>
            <Link to="/appointments">
              <Button size="lg" className="bg-orange-accent hover:bg-orange-accent-light text-white">
                Agenda una Consulta Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;