import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const socialIcons = [
    { icon: <FaFacebookF />, href: '#' },
    { icon: <FaTwitter />, href: '#' },
    { icon: <FaInstagram />, href: '#' },
    { icon: <FaLinkedinIn />, href: '#' }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white">
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* About Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4">LiverPay</h3>
            <p className="text-sm leading-relaxed mb-4">
              Notre solution révolutionne le paiement à la livraison, en offrant un service sécurisé, rapide et pratique pour les clients comme pour les commerçants.
            </p>
            <div className="flex space-x-3">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 h-9 w-9 rounded-full flex items-center justify-center transition-all"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4">Liens Utiles</h3>
            <ul className="space-y-2">
              {['À propos', 'Comment ça marche', 'Nos services', 'Tarification', 'Blog', 'FAQ'].map((item, index) => (
                <li key={index}>
                  <motion.a
                    href="#"
                    className="text-sm hover:text-[#7B1FA2] transition-colors inline-block"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4">Nous contacter</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-[#7B1FA2] mt-1 flex-shrink-0" />
                <span className="text-sm">123 Avenue de l'Innovation, 75001 Paris, France</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-[#7B1FA2] flex-shrink-0" />
                <span className="text-sm">+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-[#7B1FA2] flex-shrink-0" />
                <span className="text-sm">contact@liverpay.fr</span>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-sm mb-4">
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités et offres spéciales.
            </p>
            <form className="relative">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-white bg-opacity-20 border border-white border-opacity-20 rounded-full py-2 px-4 pr-12 text-white placeholder-white placeholder-opacity-60 focus:outline-none focus:ring-2 focus:ring-[#7B1FA2] focus:border-transparent"
              />
              <motion.button
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-[#7B1FA2] rounded-full px-3 focus:outline-none"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-sm">OK</span>
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          className="border-t border-white border-opacity-20 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} LiverPay. Tous droits réservés.
          </p>
          <div className="flex mt-3 md:mt-0 space-x-4">
            <a href="#" className="text-sm hover:text-[#7B1FA2] transition-colors">
              Conditions d'utilisation
            </a>
            <a href="#" className="text-sm hover:text-[#7B1FA2] transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
