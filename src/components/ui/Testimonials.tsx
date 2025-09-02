import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Martine",
      role: "Cliente régulière",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
      text: "Chaque matin, c'est un plaisir de venir chercher mon pain. La baguette tradition est vraiment exceptionnelle, et le personnel est toujours souriant et accueillant !",
      rating: 5
    },
    {
      id: 2,
      name: "Thomas Dupuis",
      role: "Chef d'entreprise",
      image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
      text: "Je commande régulièrement des plateaux pour mes réunions professionnelles. La qualité est toujours au rendez-vous et mes collaborateurs sont ravis. Service impeccable !",
      rating: 5
    },
    {
      id: 3,
      name: "Marie Lefort",
      role: "Mère de famille",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      text: "Les gâteaux d'anniversaire sont magnifiques et délicieux. Ma fille a adoré sa pièce montée personnalisée pour ses 10 ans. Je recommande vivement !",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const testimonialVariants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      };
    },
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      };
    }
  };

  const [slideDirection, setSlideDirection] = useState(0);
  
  const nextTestimonial = () => {
    setSlideDirection(1);
    handleNext();
  };
  
  const prevTestimonial = () => {
    setSlideDirection(-1);
    handlePrev();
  };

  return (
    <section className="py-16 bg-[#FFF3E0]">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6F00] font-medium">Ce que disent nos clients</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Témoignages</h2>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative px-8 py-6">
            <AnimatePresence initial={false} custom={slideDirection}>
              <motion.div
                key={currentIndex}
                custom={slideDirection}
                variants={testimonialVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-lg shadow-lg"
              >
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <motion.div 
                      className="w-24 h-24 rounded-full overflow-hidden"
                      whileHover={{ scale: 1.1 }}
                    >
                      <img 
                        src={testimonials[currentIndex].image} 
                        alt={testimonials[currentIndex].name} 
                        className="w-full h-full object-cover" 
                      />
                    </motion.div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="mb-4 text-[#FF6F00]">
                      <FaQuoteLeft size={24} />
                    </div>
                    
                    <p className="text-gray-600 mb-6 italic">
                      "{testimonials[currentIndex].text}"
                    </p>
                    
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h4 className="font-bold text-lg">{testimonials[currentIndex].name}</h4>
                        <p className="text-gray-500">{testimonials[currentIndex].role}</p>
                      </div>
                      
                      <div className="flex items-center mt-2 md:mt-0">
                        {[...Array(5)].map((_, i) => (
                          <FaStar 
                            key={i} 
                            className={`${
                              i < testimonials[currentIndex].rating 
                                ? 'text-[#FFC107]' 
                                : 'text-gray-300'
                            } text-xl mr-1`} 
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            <div className="flex justify-center gap-4 mt-8">
              <motion.button
                onClick={prevTestimonial}
                className="bg-white h-10 w-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-[#FF6F00] hover:text-white hover:border-[#FF6F00] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronLeft />
              </motion.button>
              
              <motion.button
                onClick={nextTestimonial}
                className="bg-white h-10 w-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-[#FF6F00] hover:text-white hover:border-[#FF6F00] transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaChevronRight />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
