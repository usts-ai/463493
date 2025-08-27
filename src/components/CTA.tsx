import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheck } from 'react-icons/fa';

const CTA: React.FC = () => {
  const benefits = [
    "Aucun paiement avant réception",
    "Vérifiez avant d'accepter",
    "Suivi en temps réel",
    "Service client 24/7"
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à révolutionner votre façon de payer vos commandes?
            </h2>
            
            <p className="text-lg opacity-90 mb-8">
              Rejoignez les milliers d'utilisateurs qui profitent déjà de la tranquillité d'esprit offerte par notre service de paiement à la livraison.
            </p>
            
            <div className="mb-8">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center mb-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  <span className="bg-white bg-opacity-20 p-1 rounded-full mr-3 flex-shrink-0">
                    <FaCheck className="text-sm" />
                  </span>
                  <span>{benefit}</span>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <motion.button
                className="bg-white text-[#007BFF] font-medium py-3 px-6 rounded-full flex items-center shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'inscrire gratuitement
                <FaArrowRight className="ml-2" />
              </motion.button>
              
              <motion.button
                className="bg-transparent border-2 border-white py-3 px-6 rounded-full font-medium hover:bg-white hover:text-[#007BFF] transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contactez-nous
              </motion.button>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white p-8 rounded-xl shadow-2xl">
              <h3 className="text-[#007BFF] font-bold text-xl mb-6">Créer un compte</h3>
              
              <form className="space-y-4">
                <div className="space-y-2">
                  <label className="text-gray-700 block text-sm">Nom complet</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition"
                    placeholder="Votre nom"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-gray-700 block text-sm">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition"
                    placeholder="exemple@email.com"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-gray-700 block text-sm">Mot de passe</label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition"
                    placeholder="Créez un mot de passe sécurisé"
                  />
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-[#007BFF] text-white py-3 px-6 rounded-lg font-medium shadow-lg hover:bg-[#0056b3] transition"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Créer mon compte
                </motion.button>
                
                <p className="text-xs text-center text-gray-500 mt-4">
                  En créant un compte, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
