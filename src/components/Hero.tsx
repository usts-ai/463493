import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaApple, FaGooglePlay } from 'react-icons/fa';

const Hero: React.FC = () => {
  const [hoveredApp, setHoveredApp] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: -15 },
    visible: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        delay: 0.5
      }
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] min-h-screen flex items-center text-white overflow-hidden pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white bg-opacity-10"
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-20 md:py-24 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div
            className="flex-1 mb-12 md:mb-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              variants={itemVariants}
            >
              Paiement à la <span className="text-[#40E0D0]">livraison</span> <br />
              Simplifié et Sécurisé
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-lg opacity-90"
              variants={itemVariants}
            >
              Recevez vos commandes et payez uniquement à la livraison, en toute sécurité. La solution idéale pour vos achats en ligne.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4 mb-8"
              variants={itemVariants}
            >
              <motion.button
                className="bg-white text-[#007BFF] font-medium py-3 px-6 rounded-full flex items-center shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Créer un compte
                <FaArrowRight className="ml-2" />
              </motion.button>
              
              <motion.button
                className="bg-transparent border-2 border-white py-3 px-6 rounded-full font-medium hover:bg-white hover:text-[#007BFF] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comment ça marche
              </motion.button>
            </motion.div>
            
            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={itemVariants}
            >
              <p className="font-medium">Téléchargez notre application:</p>
              
              <motion.div 
                className="flex flex-wrap gap-3"
              >
                <motion.a
                  href="#"
                  className="flex items-center space-x-2 bg-black bg-opacity-80 py-2 px-4 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: '#000' }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setHoveredApp('apple')}
                  onMouseLeave={() => setHoveredApp(null)}
                >
                  <FaApple size={24} />
                  <div>
                    <div className="text-xs">Télécharger sur</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </motion.a>
                
                <motion.a
                  href="#"
                  className="flex items-center space-x-2 bg-black bg-opacity-80 py-2 px-4 rounded-lg"
                  whileHover={{ scale: 1.05, backgroundColor: '#000' }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setHoveredApp('google')}
                  onMouseLeave={() => setHoveredApp(null)}
                >
                  <FaGooglePlay size={22} />
                  <div>
                    <div className="text-xs">Disponible sur</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative w-full max-w-md">
              {/* Phone Mockup with App */}
              <motion.img
                src="https://images.pexels.com/photos/6802048/pexels-photo-6802048.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt="LiverPay Mobile App"
                className="rounded-3xl shadow-2xl w-full"
                initial={{ y: 20 }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }}
              />
              
              {/* Floating Badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-[#40E0D0] text-[#007BFF] font-bold py-2 px-5 rounded-full shadow-lg"
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 1, type: 'spring', stiffness: 120 }}
              >
                Nouveau !
              </motion.div>
              
              {/* Floating Stats */}
              <motion.div
                className="absolute -bottom-5 -left-5 bg-white text-gray-800 py-2 px-4 rounded-lg shadow-xl flex items-center space-x-2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, type: 'spring' }}
              >
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Livraison en temps réel</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
