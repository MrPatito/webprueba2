import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Users, Award, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const AboutPage = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [testimonialData, setTestimonialData] = useState({
    clientName: '',
    industry: '',
    projectDescription: '',
    results: ''
  });
  const [generatedTestimonial, setGeneratedTestimonial] = useState('');
  const [isGeneratingTestimonial, setIsGeneratingTestimonial] = useState(false);
  const { toast } = useToast();

  const values = [
    {
      icon: <Target className="h-10 w-10" />,
      title: 'Excelencia',
      description: 'Compromiso con la calidad en cada proyecto'
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: 'Trabajo en Equipo',
      description: 'Colaboración y sinergia en cada desafío'
    },
    {
      icon: <Award className="h-10 w-10" />,
      title: 'Integridad',
      description: 'Transparencia y ética en todas nuestras acciones'
    },
    {
      icon: <Lightbulb className="h-10 w-10" />,
      title: 'Innovación',
      description: 'Soluciones creativas con tecnología de punta'
    }
  ];

  const industries = [
    'Petróleo y Gas',
    'Manufactura',
    'Naval',
    'Construcción Pesada',
    'Generación de Energía',
    'Minería'
  ];

  const handleGenerateContent = () => {
    if (!selectedIndustry) {
      toast({
        title: 'Selecciona una industria',
        description: 'Por favor selecciona una industria para generar contenido personalizado.',
        variant: 'destructive'
      });
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      const content = `HidroRima es líder en soluciones para la industria de ${selectedIndustry}, con más de 20 años de experiencia proporcionando servicios de mantenimiento integral, fabricación especializada y reparación de equipos críticos. Nuestro equipo de ingenieros certificados comprende los desafíos únicos del sector ${selectedIndustry} y ofrece soluciones personalizadas que maximizan la eficiencia operativa, reducen tiempos de inactividad y garantizan el cumplimiento de las normativas más estrictas. Trabajamos con tecnología de punta y metodologías probadas para asegurar que cada proyecto se complete con los más altos estándares de calidad y seguridad.`;
      
      setGeneratedContent(content);
      setIsGenerating(false);
      
      toast({
        title: '¡Contenido generado!',
        description: 'El contenido ha sido personalizado para tu industria.'
      });
    }, 2000);
  };

  const handleGenerateTestimonial = () => {
    if (!testimonialData.clientName || !testimonialData.industry || !testimonialData.projectDescription || !testimonialData.results) {
      toast({
        title: 'Completa todos los campos',
        description: 'Por favor completa todos los campos del formulario.',
        variant: 'destructive'
      });
      return;
    }

    setIsGeneratingTestimonial(true);
    
    setTimeout(() => {
      const testimonial = `"Trabajar con HidroRima fue una experiencia excepcional. Su equipo demostró un profundo conocimiento de la industria ${testimonialData.industry} y nos ayudó a ${testimonialData.projectDescription}. Los resultados fueron impresionantes: ${testimonialData.results}. Sin duda, son nuestro socio estratégico de confianza para futuros proyectos." - ${testimonialData.clientName}`;
      
      setGeneratedTestimonial(testimonial);
      setIsGeneratingTestimonial(false);
      
      toast({
        title: '¡Testimonio generado!',
        description: 'El testimonio ha sido creado exitosamente.'
      });
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Nosotros | HidroRima - Centro Digital</title>
        <meta name="description" content="Conoce la historia, valores y equipo de HidroRima. Más de 20 años liderando el sector de servicios petroleros e industriales." />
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
              Sobre Nosotros
            </h1>
            <p className="text-xl text-gray-100">
              Más de dos décadas construyendo confianza y excelencia en servicios industriales
            </p>
          </motion.div>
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
                Nuestra Historia
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Fundada en 2003, HidroRima nació con la visión de transformar la industria de servicios petroleros e industriales en Venezuela. Desde nuestros inicios, nos hemos comprometido con la excelencia técnica y la satisfacción del cliente.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                A lo largo de más de 20 años, hemos crecido desde un pequeño taller especializado hasta convertirnos en un referente nacional en mantenimiento integral, fabricación de componentes y servicios especializados para las industrias más exigentes.
              </p>
              <p className="text-lg text-gray-600">
                Hoy, nuestro equipo de más de 100 profesionales certificados trabaja día a día para ofrecer soluciones innovadoras que impulsan la productividad y eficiencia de nuestros clientes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                className="rounded-lg shadow-2xl w-full h-auto" 
                alt="Instalaciones modernas de HidroRima"
               src="https://images.unsplash.com/photo-1610891015188-5369212db097" />
            </motion.div>
          </div>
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
              Nuestros Valores
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada decisión y acción en HidroRima
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <div className="text-orange-accent mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-ocean-blue mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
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
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-blue mb-6 text-center">
              Contenido Personalizado por Industria
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-center">
              Descubre cómo HidroRima puede ayudar específicamente a tu industria
            </p>

            <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
              <div className="mb-6">
                <Label htmlFor="industry-select" className="text-ocean-blue font-semibold mb-2 block">
                  Selecciona tu Industria
                </Label>
                <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
                  <SelectTrigger id="industry-select" className="w-full">
                    <SelectValue placeholder="Elige una industria" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateContent}
                disabled={isGenerating}
                className="w-full bg-ocean-blue hover:bg-ocean-blue-light mb-6"
              >
                {isGenerating ? 'Generando...' : 'Generar Contenido'}
              </Button>

              {generatedContent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-6 rounded-lg border-2 border-ocean-blue"
                >
                  <p className="text-gray-700 leading-relaxed">{generatedContent}</p>
                </motion.div>
              )}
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
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-ocean-blue mb-6 text-center">
              Generador de Testimonios
            </h2>
            <p className="text-lg text-gray-600 mb-8 text-center">
              Crea testimonios profesionales basados en proyectos reales
            </p>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="client-name" className="text-ocean-blue font-semibold mb-2 block">
                    Nombre del Cliente
                  </Label>
                  <input
                    id="client-name"
                    type="text"
                    value={testimonialData.clientName}
                    onChange={(e) => setTestimonialData({...testimonialData, clientName: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                    placeholder="Ej: Juan Pérez, Gerente de Operaciones"
                  />
                </div>

                <div>
                  <Label htmlFor="testimonial-industry" className="text-ocean-blue font-semibold mb-2 block">
                    Industria
                  </Label>
                  <Select 
                    value={testimonialData.industry} 
                    onValueChange={(value) => setTestimonialData({...testimonialData, industry: value})}
                  >
                    <SelectTrigger id="testimonial-industry">
                      <SelectValue placeholder="Selecciona la industria" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="project-description" className="text-ocean-blue font-semibold mb-2 block">
                    Descripción del Proyecto
                  </Label>
                  <textarea
                    id="project-description"
                    value={testimonialData.projectDescription}
                    onChange={(e) => setTestimonialData({...testimonialData, projectDescription: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                    rows="3"
                    placeholder="Ej: optimizar el mantenimiento de nuestros equipos críticos"
                  />
                </div>

                <div>
                  <Label htmlFor="results" className="text-ocean-blue font-semibold mb-2 block">
                    Resultados Obtenidos
                  </Label>
                  <textarea
                    id="results"
                    value={testimonialData.results}
                    onChange={(e) => setTestimonialData({...testimonialData, results: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                    rows="3"
                    placeholder="Ej: reducción del 40% en tiempos de inactividad y ahorro de costos significativo"
                  />
                </div>

                <Button
                  onClick={handleGenerateTestimonial}
                  disabled={isGeneratingTestimonial}
                  className="w-full bg-orange-accent hover:bg-orange-accent-light"
                >
                  {isGeneratingTestimonial ? 'Generando Testimonio...' : 'Generar Testimonio'}
                </Button>

                {generatedTestimonial && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 p-6 rounded-lg border-2 border-orange-accent"
                  >
                    <p className="text-gray-700 leading-relaxed italic">{generatedTestimonial}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;