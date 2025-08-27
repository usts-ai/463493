import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUser, FaSearch, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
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

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled ? 'bg-[#007BFF] shadow-lg' : 'bg-transparent'
      } transition-all duration-300 ease-in-out`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <motion.h1 
              className="text-2xl md:text-3xl font-bold text-white cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              LiverPay
            </motion.h1>
          </motion.div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Accueil', 'Comment ça marche', 'Nos services', 'Télécharger l\'app'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="text-white hover:text-[#40E0D0] font-medium transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Icons - Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            <motion.div
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-white cursor-pointer"
            >
              <FaSearch size={18} />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-white cursor-pointer relative"
            >
              <FaShoppingCart size={18} />
              <span className="absolute -top-2 -right-2 bg-[#40E0D0] text-xs text-white rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-white cursor-pointer"
            >
              <FaUser size={18} />
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="text-white focus:outline-none"
            >
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[#007BFF] shadow-xl"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              {['Accueil', 'Comment ça marche', 'Nos services', 'Télécharger l\'app'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white font-medium py-2 block border-b border-blue-400 hover:text-[#40E0D0]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex items-center space-x-8 py-2">
                <div className="text-white cursor-pointer">
                  <FaSearch size={18} />
                </div>
                <div className="text-white cursor-pointer relative">
                  <FaShoppingCart size={18} />
                  <span className="absolute -top-2 -right-2 bg-[#40E0D0] text-xs text-white rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </div>
                <div className="text-white cursor-pointer">
                  <FaUser size={18} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
