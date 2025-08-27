import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaChevronRight, FaChevronLeft } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sophie Martin",
      role: "Cliente régulière",
      avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      stars: 5,
      text: "LiverPay a transformé ma façon de faire mes achats en ligne. Je peux désormais commander sans inquiétude, sachant que je ne paie qu'à la réception après avoir vérifié mes articles."
    },
    {
      id: 2,
      name: "Thomas Dubois",
      role: "Propriétaire de boutique",
      avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      stars: 5,
      text: "Depuis que j'offre l'option de paiement à la livraison via LiverPay, mes ventes ont augmenté de 35%. Le système est fiable et mes clients sont ravis."
    },
    {
      id: 3,
      name: "Léa Bernard",
      role: "Utilisatrice de l'application",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      stars: 4,
      text: "L'application est super intuitive et le suivi des livraisons en temps réel est incroyable. J'adore pouvoir voir exactement où se trouve ma commande!"
    }
  ];

  const stats = [
    { value: "98%", label: "Satisfaction client" },
    { value: "+20k", label: "Livraisons par jour" },
    { value: "200+", label: "Villes couvertes" },
    { value: "3000+", label: "Commerçants partenaires" }
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (autoplay) {
      timer = setInterval(() => {
        setDirection(1);
        setCurrent((prevCurrent) => (prevCurrent + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(timer);
  }, [autoplay, testimonials.length]);

  const nextTestimonial = () => {
    setAutoplay(false);
    setDirection(1);
    setCurrent((prevCurrent) => (prevCurrent + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setAutoplay(false);
    setDirection(-1);
    setCurrent((prevCurrent) => (prevCurrent - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -200 : 200,
      opacity: 0
    })
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Ce que nos <span className="text-[#007BFF]">utilisateurs</span> disent
          </h2>
          <p className="max-w-xl mx-auto text-gray-600">
            Découvrez pourquoi nos clients et partenaires commerciaux adorent notre solution de paiement à la livraison
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="relative max-w-4xl mx-auto mb-20">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="relative p-8 md:p-12">
              <FaQuoteLeft className="absolute top-8 left-8 text-4xl text-blue-100" />
              
              <div className="min-h-[200px] flex items-center justify-center">
                <AnimatePresence custom={direction} initial={false} mode="wait">
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className="text-center"
                  >
                    <div className="w-20 h-20 mx-auto mb-6">
                      <img 
                        src={testimonials[current].avatar} 
                        alt={testimonials[current].name}
                        className="w-full h-full object-cover rounded-full border-4 border-blue-50" 
                      />
                    </div>
                    
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`${
                            i < testimonials[current].stars ? 'text-yellow-400' : 'text-gray-300'
                          } text-xl mx-0.5`} 
                        />
                      ))}
                    </div>
                    
                    <blockquote className="text-xl text-gray-700 italic mb-6">
                      "{testimonials[current].text}"
                    </blockquote>
                    
                    <div className="font-bold text-lg">{testimonials[current].name}</div>
                    <div className="text-[#007BFF]">{testimonials[current].role}</div>
                  </motion.div>
                </AnimatePresence>
              </div>
              
              {/* Navigation Dots */}
              <div className="flex justify-center space-x-2 mt-8">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setAutoplay(false);
                      setDirection(index > current ? 1 : -1);
                      setCurrent(index);
                    }}
                    className={`w-3 h-3 rounded-full ${
                      index === current ? 'bg-[#007BFF]' : 'bg-gray-300'
                    } transition-colors`}
                    aria-label={`Aller au témoignage ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Navigation Arrows */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors z-10"
            aria-label="Témoignage précédent"
          >
            <FaChevronLeft />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-[#007BFF] hover:bg-[#007BFF] hover:text-white transition-colors z-10"
            aria-label="Témoignage suivant"
          >
            <FaChevronRight />
          </button>
        </div>

        {/* Stats Counter */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="text-center"
              variants={itemVariants}
            >
              <motion.div 
                className="text-4xl md:text-5xl font-bold text-[#007BFF] mb-2"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8,
                  delay: index * 0.2,
                  type: "spring", 
                  stiffness: 50
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
