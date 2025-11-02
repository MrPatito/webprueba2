import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Chatbot from '@/components/Chatbot';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import AppointmentsPage from '@/pages/AppointmentsPage';

function App() {
  return (
    <>
      <Helmet>
        <title>HidroRima - Centro Digital | Servicios Petroleros e Industriales</title>
        <meta name="description" content="Líder en servicios petroleros e industriales. Mantenimiento integral, fabricación y soluciones especializadas para petróleo, gas, manufactura y más." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
        <WhatsAppWidget />
      </div>
    </>
  );
}

export default App;