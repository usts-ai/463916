import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../../data/products';
import { FaShoppingCart } from 'react-icons/fa';

const FeaturedProducts: React.FC = () => {
  const popularProducts = products.filter(product => product.popular);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      }
    }
  };
  
  const productVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    hover: {
      y: -10,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  return (
    <section id="menu" className="py-16 bg-[#FFF8E1]">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6F00] font-medium">Nos spécialités</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Produits Populaires</h2>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Découvrez nos produits les plus appréciés, fabriqués chaque jour avec passion et des ingrédients de qualité.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {popularProducts.map((product) => (
            <motion.div 
              key={product.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg"
              variants={productVariants}
              whileHover="hover"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-0 right-0 bg-[#FF6F00] text-white text-sm font-medium py-1 px-3 rounded-bl-lg">
                  Populaire
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#FF6F00]">{product.price.toFixed(2)} €</span>
                  <motion.button
                    className="bg-[#FF6F00] text-white p-2 rounded-full hover:bg-[#E65100] transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaShoppingCart />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="text-center mt-12">
          <motion.a 
            href="#voir-plus"
            className="inline-block bg-transparent border-2 border-[#FF6F00] text-[#FF6F00] font-medium py-3 px-8 rounded-full hover:bg-[#FF6F00] hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir Tout Notre Menu
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
