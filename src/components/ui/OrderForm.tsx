import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaCheck } from 'react-icons/fa';

const OrderForm: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simuler l'envoi du formulaire
    setIsSubmitted(true);
    
    // Réinitialiser après 3 secondes
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };
  
  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };
  
  const successVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { 
        type: "spring",
        stiffness: 200,
        damping: 10
      }
    }
  };

  return (
    <section id="commander" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6F00] font-medium">Passez commande</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Commander en ligne</h2>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Commandez rapidement en ligne et récupérez vos produits sans attendre ou faites-vous livrer à domicile.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-[#FFF8E1] rounded-lg shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                {!isSubmitted ? (
                  <motion.form 
                    onSubmit={handleSubmit}
                    variants={formVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.h3 
                      className="text-2xl font-bold mb-6 flex items-center"
                      variants={itemVariants}
                    >
                      <FaShoppingBag className="mr-2 text-[#FF6F00]" /> 
                      Votre commande
                    </motion.h3>

                    <motion.div className="mb-4" variants={itemVariants}>
                      <label className="block text-gray-700 font-medium mb-2">
                        Nom complet
                      </label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00]"
                        placeholder="Votre nom"
                        required
                      />
                    </motion.div>

                    <motion.div className="mb-4" variants={itemVariants}>
                      <label className="block text-gray-700 font-medium mb-2">
                        Téléphone
                      </label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00]"
                        placeholder="Votre numéro de téléphone"
                        required
                      />
                    </motion.div>

                    <motion.div className="mb-4" variants={itemVariants}>
                      <label className="block text-gray-700 font-medium mb-2">
                        Email
                      </label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00]"
                        placeholder="Votre adresse email"
                        required
                      />
                    </motion.div>

                    <motion.div className="mb-6" variants={itemVariants}>
                      <label className="block text-gray-700 font-medium mb-2">
                        Instructions spéciales
                      </label>
                      <textarea 
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF6F00]"
                        placeholder="Instructions de livraison, allergies, etc."
                        rows={3}
                      ></textarea>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                      <motion.button
                        type="submit"
                        className="w-full bg-[#FF6F00] text-white py-3 px-6 rounded-lg font-medium text-lg hover:bg-[#E65100] transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Commander maintenant
                      </motion.button>
                    </motion.div>
                  </motion.form>
                ) : (
                  <motion.div 
                    className="h-full flex flex-col items-center justify-center py-8"
                    variants={successVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                      <FaCheck className="text-white text-2xl" />
                    </div>
                    <h3 className="text-2xl font-bold text-green-500 mb-2">Commande reçue !</h3>
                    <p className="text-gray-600 text-center">
                      Merci pour votre commande. Nous vous contacterons rapidement pour confirmer les détails.
                    </p>
                  </motion.div>
                )}
              </div>
              
              <div 
                className="hidden md:block bg-cover bg-center" 
                style={{ backgroundImage: 'url(https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg)' }}
              ></div>
            </div>
          </div>
          
          <motion.div 
            className="mt-8 bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { delay: 0.4 } }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold mb-2">Informations de livraison</h4>
            <p className="text-gray-600 text-sm">
              La livraison est disponible pour les commandes de plus de 15€ dans un rayon de 5km autour de la boulangerie.
              Délai moyen de livraison: 30-45 minutes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
