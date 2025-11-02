import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ocean-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-2xl font-bold mb-4 block">HidroRima</span>
            <p className="text-gray-light text-sm">
              Líder en servicios petroleros e industriales con más de 20 años de experiencia.
            </p>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Enlaces Rápidos</span>
            <nav className="space-y-2">
              <Link to="/services" className="block text-gray-light hover:text-orange-accent transition-colors text-sm">
                Servicios
              </Link>
              <Link to="/about" className="block text-gray-light hover:text-orange-accent transition-colors text-sm">
                Nosotros
              </Link>
              <Link to="/contact" className="block text-gray-light hover:text-orange-accent transition-colors text-sm">
                Contacto
              </Link>
              <Link to="/appointments" className="block text-gray-light hover:text-orange-accent transition-colors text-sm">
                Agendar Cita
              </Link>
            </nav>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contacto</span>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-orange-accent flex-shrink-0 mt-0.5" />
                <p className="text-gray-light text-sm">Zona Industrial, Venezuela</p>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-orange-accent flex-shrink-0" />
                <p className="text-gray-light text-sm">info@hidrorima.com</p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-orange-accent flex-shrink-0" />
                <p className="text-gray-light text-sm">+58 424 123 4567</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-ocean-blue-light mt-8 pt-8 text-center">
          <p className="text-gray-light text-sm">
            © 2025 HidroRima. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;