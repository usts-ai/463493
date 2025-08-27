import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaMoneyCheck, FaClock, FaMobileAlt, FaMapMarkedAlt, FaRegCreditCard } from 'react-icons/fa';

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { name: 'Pour les clients', icon: <FaMobileAlt /> },
    { name: 'Pour les commerces', icon: <FaMoneyCheck /> },
  ];

  const features = [
    // Client features
    [
      {
        icon: <FaShieldAlt size={24} />,
        title: 'Sécurité garantie',
        description: 'Payez uniquement lorsque vous recevez et vérifiez vos articles, éliminant tout risque de fraude.'
      },
      {
        icon: <FaClock size={24} />,
        title: 'Suivi en temps réel',
        description: 'Suivez votre commande en direct et recevez des notifications sur son statut en temps réel.'
      },
      {
        icon: <FaRegCreditCard size={24} />,
        title: 'Options de paiement flexibles',
        description: 'Payez en espèces ou par carte bancaire à la livraison, selon votre préférence du moment.'
      },
      {
        icon: <FaMapMarkedAlt size={24} />,
        title: 'Livraison partout en France',
        description: 'Profitez de notre service dans plus de 200 villes en France, avec livraison rapide.'
      }
    ],
    // Merchant features
    [
      {
        icon: <FaMoneyCheck size={24} />,
        title: 'Augmentation des ventes',
        description: 'Augmentez votre taux de conversion en offrant la flexibilité du paiement à la livraison.'
      },
      {
        icon: <FaShieldAlt size={24} />,
        title: 'Transactions sécurisées',
        description: 'Notre système assure la sécurité des transactions et réduit les risques de fraude.'
      },
      {
        icon: <FaMobileAlt size={24} />,
        title: 'Application dédiée',
        description: 'Gérez vos commandes, suivez les livraisons et contrôlez les paiements depuis notre application.'
      },
      {
        icon: <FaClock size={24} />,
        title: 'Versement rapide',
        description: 'Recevez vos fonds rapidement après chaque transaction confirmée, en 24h maximum.'
      }
    ]
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 50
      }
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Fonctionnalités <span className="text-[#007BFF]">Principales</span>
          </h2>
          <p className="max-w-xl mx-auto text-gray-600">
            LiverPay transforme l'expérience du paiement à la livraison pour les clients et les commerçants
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-full inline-flex">
            {tabs.map((tab, index) => (
              <motion.button
                key={index}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm md:text-base font-medium ${
                  activeTab === index 
                    ? 'bg-[#007BFF] text-white shadow-lg' 
                    : 'text-gray-700 hover:text-[#007BFF]'
                } transition-all`}
                onClick={() => setActiveTab(index)}
                whileHover={{ scale: activeTab !== index ? 1.05 : 1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features[activeTab].map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all group"
              variants={itemVariants}
            >
              <div className="mb-4 text-[#007BFF] bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-[#007BFF] group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 group-hover:text-[#007BFF] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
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
            En savoir plus
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
