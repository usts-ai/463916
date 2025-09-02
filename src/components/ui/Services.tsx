import React from 'react';
import { motion } from 'framer-motion';
import { FaTruck, FaUtensils, FaMobileAlt, FaClipboardCheck } from 'react-icons/fa';

const Services: React.FC = () => {
  const services = [
    {
      icon: <FaMobileAlt size={28} />,
      title: "Commande en ligne",
      description: "Passez votre commande facilement depuis notre application ou site web pour un retrait sans attente."
    },
    {
      icon: <FaTruck size={28} />,
      title: "Livraison à domicile",
      description: "Nous livrons vos produits préférés directement chez vous, frais et dans les meilleurs délais."
    },
    {
      icon: <FaUtensils size={28} />,
      title: "Service traiteur",
      description: "Pour vos événements, nous proposons des plateaux et formules adaptés à vos besoins."
    },
    {
      icon: <FaClipboardCheck size={28} />,
      title: "Commandes personnalisées",
      description: "Gâteaux et pièces montées sur mesure pour vos célébrations spéciales."
    }
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6F00] font-medium">Nos prestations</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Services Proposés</h2>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Découvrez les différents services que nous proposons pour répondre à tous vos besoins.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-[#FFF8E1] p-8 rounded-lg text-center hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <motion.div 
                className="w-16 h-16 bg-[#FF6F00] text-white rounded-full flex items-center justify-center mx-auto mb-4"
                whileHover={{ 
                  rotate: 360, 
                  backgroundColor: "#E65100",
                  transition: { duration: 0.8 }
                }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <a 
            href="#contact"
            className="inline-block bg-[#FF6F00] text-white font-medium py-3 px-8 rounded-full hover:bg-[#E65100] transition-colors"
          >
            Nous Contacter
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
