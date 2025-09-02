import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/ui/Hero';
import FeaturedProducts from '../components/ui/FeaturedProducts';
import Services from '../components/ui/Services';
import Testimonials from '../components/ui/Testimonials';
import OrderForm from '../components/ui/OrderForm';
import Stats from '../components/ui/Stats';

const HomePage: React.FC = () => {
  // Effet pour faire défiler en douceur vers les ancres
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
    
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', function() {});
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <Hero />
        <FeaturedProducts />
        <Services />
        <Stats />
        <Testimonials />
        <OrderForm />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
