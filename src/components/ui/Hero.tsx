import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollY = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrollY * 0.5}px)`;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background parallax image */}
      <div 
        ref={parallaxRef} 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '120%',
          width: '100%',
          top: '-10%'
        }}
      />
      
      {/* Overlay gradient */}
      <div 
        className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-black/50 to-transparent"
      />
      
      {/* Hero content */}
      <div className="relative z-20 h-full container mx-auto px-4 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#FF6F00] font-medium mb-2"
          >
            Bienvenue chez Pain&amp;Délices
          </motion.p>
          
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Des saveurs <span className="text-[#FF6F00]">authentiques</span> faites avec passion
          </motion.h1>
          
          <motion.p 
            className="text-lg text-gray-300 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Découvrez notre sélection de pains artisanaux, viennoiseries, pâtisseries et sandwiches préparés chaque jour avec des ingrédients frais et de qualité.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <motion.a 
              href="#commander"
              className="bg-[#FF6F00] text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-[#E65100] transition-colors shadow-lg flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Commander Maintenant
            </motion.a>
            <motion.a 
              href="#menu"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-white hover:text-[#FF6F00] transition-colors flex items-center justify-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir le Menu
            </motion.a>
          </motion.div>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <p className="text-white text-sm mb-2">Découvrir</p>
          <motion.div 
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center items-start p-1"
            animate={{ 
              y: [0, 10, 0],
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 1.5,
              repeatType: "reverse"
            }}
          >
            <div className="bg-white h-2 w-2 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
