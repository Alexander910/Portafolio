import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IndustriesShowcase from '../components/IndustriesShowcase';
import './Home.css';

const services = [
];

const rotatingWords = [
  'Restaurantes',
  'Tiendas Online',
  'Gimnasios',
  'Negocios',
  'Startups',
  'Agropecuarias',
];

const Home = () => {
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.6,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
  };

  return (
    <div className="home-page-full">
      {/* Hero Section */}
      <section className="hero-full">
        <div className="hero-inner">
          <div className="hero-content-grid">
            {/* Left - Text content */}
            <div className="hero-text-side">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-badge"
              >
                <span className="badge-dot"></span>
                DESARROLLO WEB PROFESIONAL
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="hero-main-title"
              >
                Creamos experiencias
                <br />
                digitales para
              </motion.h1>

              <div className="rotating-word-wrapper">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[currentWord]}
                    initial={{ y: 40, opacity: 0, rotateX: -90 }}
                    animate={{ y: 0, opacity: 1, rotateX: 0 }}
                    exit={{ y: -40, opacity: 0, rotateX: 90 }}
                    transition={{ duration: 0.5 }}
                    className="rotating-word text-gradient-blue"
                  >
                    {rotatingWords[currentWord]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="hero-description"
              >
                Diseñamos y desarrollamos sitios web modernos, rápidos y funcionales
                que impulsan tu negocio al siguiente nivel.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="services-header"
          >
            <span className="services-tag">NUESTROS SERVICIOS</span>
            <h2 className="services-title">
              Soluciones web para <span className="text-gradient-blue">cada industria</span>
            </h2>
            <p className="services-desc">
              No importa tu sector, creamos la herramienta digital perfecta para tu negocio.
            </p>
          </motion.div>

          <IndustriesShowcase />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bottom-cta">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="cta-content"
        >
          <h2 className="cta-title">
            ¿Listo para tu próximo <span className="text-gradient-blue">proyecto?</span>
          </h2>
          <p className="cta-desc">
            Explora nuestro portafolio desde el menú superior y descubre lo que podemos crear juntos.
          </p>
          <div className="cta-arrow-hint">
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="scroll-arrow"
            >
              ↑
            </motion.span>
            <span className="cta-hint-text">PROYECTOS WEB en el menú</span>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
