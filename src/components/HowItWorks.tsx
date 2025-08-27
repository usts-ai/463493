import React from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaMapMarkedAlt, FaMoneyBillWave, FaSmile } from 'react-icons/fa';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <FaShoppingCart size={32} />,
      title: "Commandez en ligne",
      description: "Choisissez vos produits préférés chez nos commerçants partenaires et passez votre commande."
    },
    {
      icon: <FaMapMarkedAlt size={32} />,
      title: "Suivez votre livraison",
      description: "Suivez en temps réel l'acheminement de votre commande jusqu'à votre domicile."
    },
    {
      icon: <FaMoneyBillWave size={32} />,
      title: "Payez à la livraison",
      description: "Réglez votre commande uniquement à la réception, en espèces ou par carte bancaire."
    },
    {
      icon: <FaSmile size={32} />,
      title: "Profitez de vos achats",
      description: "Vérifiez vos produits et profitez-en immédiatement, en toute tranquillité."
    }
  ];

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
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#007BFF]">Comment ça marche</h2>
          <p className="max-w-xl mx-auto text-gray-600">
            Notre service de paiement à la livraison vous simplifie la vie en 4 étapes simples et sécurisées
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              {/* Connection lines between steps */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -z-10">
                  <div className="absolute top-0 left-0 h-full bg-[#007BFF] animate-pulse" style={{ width: '100%' }}></div>
                </div>
              )}
              
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-[#007BFF] h-full">
                <div className="mb-4 text-[#007BFF] bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
              
              {/* Step number badge */}
              <div className="absolute -top-3 -right-3 bg-[#007BFF] text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                {index + 1}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="bg-[#007BFF] text-white py-3 px-8 rounded-full font-medium shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
