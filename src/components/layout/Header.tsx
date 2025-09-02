import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        staggerChildren: 0.1,
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const navLinks = [
    { name: "Accueil", href: "#accueil" },
    { name: "Notre Menu", href: "#menu" },
    { name: "Nos Services", href: "#services" },
    { name: "Commander", href: "#commander" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center"
        >
          <a href="#" className="flex items-center">
            <span className={`font-bold text-2xl ${scrolled ? 'text-[#FF6F00]' : 'text-white'}`}>
              Pain&amp;Délices
            </span>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.nav 
          className="hidden md:flex space-x-8 items-center"
          initial="hidden"
          animate="visible"
          variants={navVariants}
        >
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className={`font-medium hover:text-[#FF6F00] transition-colors ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              {link.name}
            </motion.a>
          ))}
          
          <motion.div 
            className="flex items-center space-x-4"
            variants={navVariants}
          >
            <motion.a
              href="#panier"
              className={`hover:text-[#FF6F00] transition-colors relative ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
            >
              <FaShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-[#FF6F00] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </motion.a>
            <motion.a
              href="#compte"
              className={`hover:text-[#FF6F00] transition-colors ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
            >
              <FaUserCircle size={22} />
            </motion.a>
          </motion.div>
        </motion.nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            className={`z-50 ${scrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className={`fixed inset-0 bg-[#FF6F00] z-40 md:hidden flex flex-col items-center justify-center ${
          mobileMenuOpen ? 'block' : 'hidden'
        }`}
        initial={{ opacity: 0 }}
        animate={mobileMenuOpen ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col items-center space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center space-x-6 mt-6">
            <a href="#panier" className="text-white relative" onClick={() => setMobileMenuOpen(false)}>
              <FaShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 bg-white text-[#FF6F00] text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </a>
            <a href="#compte" className="text-white" onClick={() => setMobileMenuOpen(false)}>
              <FaUserCircle size={24} />
            </a>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
