import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Building, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';

const AppointmentsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    date: '',
    time: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const services = [
    'Mantenimiento Integral',
    'Fabricación y Mecanizado',
    'Reparación de Equipos',
    'Sistemas Hidráulicos',
    'Servicios Eléctricos',
    'Inspección y Certificación',
    'Consultoría Técnica'
  ];

  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.date || !formData.time) {
      toast({
        title: 'Campos requeridos',
        description: 'Por favor completa todos los campos obligatorios.',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: '¡Cita agendada!',
        description: 'Recibirás un email de confirmación pronto.'
      });
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        date: '',
        time: '',
        notes: ''
      });
      
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <>
      <Helmet>
        <title>Agendar Cita | HidroRima - Centro Digital</title>
        <meta name="description" content="Agenda una cita con nuestros expertos. Consultoría gratuita para evaluar tus necesidades industriales." />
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
              Agenda tu Cita
            </h1>
            <p className="text-xl text-gray-100">
              Consultoría gratuita con nuestros expertos. Evaluaremos tus necesidades y te ofreceremos la mejor solución
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 md:p-12 rounded-lg shadow-lg"
            >
              <h2 className="text-2xl font-bold text-ocean-blue mb-8 text-center">
                Completa el Formulario
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <User className="h-4 w-4 mr-2" />
                      Nombre Completo *
                    </Label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      Email *
                    </Label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Teléfono *
                    </Label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                      placeholder="+58 424 123 4567"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <Building className="h-4 w-4 mr-2" />
                      Empresa
                    </Label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                      placeholder="Nombre de tu empresa"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="service" className="text-ocean-blue font-semibold mb-2 block">
                    Servicio de Interés *
                  </Label>
                  <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                    <SelectTrigger id="service">
                      <SelectValue placeholder="Selecciona un servicio" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="date" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      Fecha Preferida *
                    </Label>
                    <input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="time" className="text-ocean-blue font-semibold mb-2 flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Hora Preferida *
                    </Label>
                    <Select value={formData.time} onValueChange={(value) => setFormData({...formData, time: value})}>
                      <SelectTrigger id="time">
                        <SelectValue placeholder="Selecciona una hora" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes" className="text-ocean-blue font-semibold mb-2 block">
                    Notas Adicionales
                  </Label>
                  <textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean-blue"
                    rows="4"
                    placeholder="Cuéntanos más sobre tus necesidades..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-accent hover:bg-orange-accent-light text-white"
                  size="lg"
                >
                  {isSubmitting ? 'Agendando...' : 'Agendar Cita'}
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 bg-blue-50 border-l-4 border-ocean-blue p-6 rounded-lg"
            >
              <h3 className="text-lg font-semibold text-ocean-blue mb-2">
                ¿Qué esperar de tu consulta?
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-accent mr-2">•</span>
                  Evaluación detallada de tus necesidades industriales
                </li>
                <li className="flex items-start">
                  <span className="text-orange-accent mr-2">•</span>
                  Recomendaciones personalizadas de nuestros expertos
                </li>
                <li className="flex items-start">
                  <span className="text-orange-accent mr-2">•</span>
                  Cotización sin compromiso
                </li>
                <li className="flex items-start">
                  <span className="text-orange-accent mr-2">•</span>
                  Plan de acción adaptado a tu presupuesto y cronograma
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppointmentsPage;