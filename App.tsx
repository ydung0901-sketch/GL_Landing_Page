import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <Process />
        <WhyChooseUs />
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;