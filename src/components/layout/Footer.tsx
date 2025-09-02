import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  
  const iconVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
    hover: { 
      scale: 1.2, 
      backgroundColor: "#FFFFFF",
      color: "#FF6F00",
      transition: { duration: 0.3 }
    }
  };

  return (
    <footer className="bg-[#7D3C03] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-xl font-bold mb-4 border-b border-[#FF6F00] pb-2 inline-block">
              À Propos
            </h3>
            <p className="mb-4 text-gray-200">
              Pain&amp;Délices est une boulangerie artisanale fondée en 2010, 
              proposant des produits frais et de qualité fabriqués chaque jour avec passion.
            </p>
            <div className="flex space-x-4 mt-4">
              {[
                { icon: <FaFacebookF />, href: "#facebook" },
                { icon: <FaInstagram />, href: "#instagram" },
                { icon: <FaTwitter />, href: "#twitter" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="bg-[#FF6F00] text-white h-10 w-10 rounded-full flex items-center justify-center hover:bg-white hover:text-[#FF6F00] transition-colors"
                  variants={iconVariants}
                  whileHover="hover"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-xl font-bold mb-4 border-b border-[#FF6F00] pb-2 inline-block">
              Liens Rapides
            </h3>
            <ul className="space-y-2">
              {[
                { text: "Accueil", href: "#accueil" },
                { text: "Notre Menu", href: "#menu" },
                { text: "Commander en ligne", href: "#commander" },
                { text: "Nos Services", href: "#services" },
                { text: "Mentions légales", href: "#mentions" },
                { text: "Politique de confidentialité", href: "#privacy" }
              ].map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href} className="text-gray-200 hover:text-white hover:underline transition-colors">
                    {link.text}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-xl font-bold mb-4 border-b border-[#FF6F00] pb-2 inline-block">
              Contact
            </h3>
            <ul className="space-y-4">
              {[
                { 
                  icon: <FaMapMarkerAlt />, 
                  text: "123 Rue du Pain, 75000 Paris, France" 
                },
                { 
                  icon: <FaPhoneAlt />, 
                  text: "+33 1 23 45 67 89" 
                },
                { 
                  icon: <FaEnvelope />, 
                  text: "contact@paindelices.fr" 
                }
              ].map((contact, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <span className="text-[#FF6F00]">{contact.icon}</span>
                  <span className="text-gray-200">{contact.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="border-t border-gray-600 pt-6 mt-8 text-center text-gray-300 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 1.2, duration: 0.8 } }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Pain&amp;Délices. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
