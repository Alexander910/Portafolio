import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [direction, setDirection] = useState(0);
  
  const currentIndex = projects.findIndex(p => p.id === id);
  const project = projects[currentIndex];

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const goToPrev = () => {
    setDirection(-1);
    navigate(`/proyecto/${prevProject.id}`);
  };

  const goToNext = () => {
    setDirection(1);
    navigate(`/proyecto/${nextProject.id}`);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Cleanup previous themes first just in case
    document.body.classList.remove('theme-green-orange');
    document.body.classList.remove('theme-blue-white');
    document.body.classList.remove('theme-black-white');
    document.body.classList.remove('theme-gold-white');
    document.body.classList.remove('theme-violet-cyan');
    
    if (id === 'restaurante-carta-digital') {
      document.body.classList.add('theme-green-orange');
    } else if (id === 'tienda-agropecuaria') {
      document.body.classList.add('theme-blue-white');
    } else if (id === 'agrogamer' || id === 'gimnasio-plataforma') {
      document.body.classList.add('theme-black-white');
    } else if (id === 'iphonebank') {
      document.body.classList.add('theme-gold-white');
    } else if (id === 'envios-ya') {
      document.body.classList.add('theme-violet-cyan');
    }

    return () => {
      document.body.classList.remove('theme-green-orange');
      document.body.classList.remove('theme-blue-white');
      document.body.classList.remove('theme-black-white');
      document.body.classList.remove('theme-gold-white');
      document.body.classList.remove('theme-violet-cyan');
    };
  }, [id]);

  if (!project) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Proyecto no encontrado</h2>
        <Link to="/" className="back-link" style={{ marginTop: '2rem', display: 'inline-block' }}>
          Volver al inicio
        </Link>
      </div>
    );
  }

  // Book page-flip variants
  const pageVariants = {
    initial: (dir) => ({
      rotateY: dir >= 0 ? 90 : -90,
      opacity: 0,
      scale: 0.95,
      transformOrigin: dir >= 0 ? 'left center' : 'right center',
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
      transformOrigin: 'center center',
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    exit: (dir) => ({
      rotateY: dir >= 0 ? -90 : 90,
      opacity: 0,
      scale: 0.95,
      transformOrigin: dir >= 0 ? 'right center' : 'left center',
      transition: {
        duration: 0.4,
        ease: [0.55, 0.06, 0.68, 0.19],
      },
    }),
  };

  return (
    <motion.div 
      key={id}
      custom={direction}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="project-detail-page"
      style={{ perspective: '1200px' }}
    >
      {/* Left Arrow */}
      <button className="nav-arrow nav-arrow-left" onClick={goToPrev} title={prevProject.title}>
        <ChevronLeft size={28} />
        <span className="nav-arrow-label">{prevProject.title}</span>
      </button>

      {/* Right Arrow */}
      <button className="nav-arrow nav-arrow-right" onClick={goToNext} title={nextProject.title}>
        <span className="nav-arrow-label">{nextProject.title}</span>
        <ChevronRight size={28} />
      </button>

      <div className="container">
        <div className="project-content-grid">
          <div className="project-images-stack">
            {project.images ? (
              <div className="stacked-images-container">
                {project.images.slice(0, 3).map((imgUrl, idx) => (
                  <motion.div
                    key={idx}
                    className={`stacked-image stacked-image-${idx + 1}`}
                    whileHover={{ 
                      scale: 1.05, 
                      z: 20,
                      zIndex: 10 
                    }}
                    initial={{ opacity: 0, y: 30, rotateX: 10, rotateY: -10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
                    transition={{ delay: 0.2 + (idx * 0.2), duration: 0.6 }}
                  >
                    <img src={imgUrl} alt={idx === 0 && project.imageAlt ? project.imageAlt : `${project.title} - imagen ${idx + 1}`} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="project-image-container"
              >
                <img src={project.image} alt={project.title} className="project-image" />
              </motion.div>
            )}
          </div>

          <div className="project-detail-header">
            {project.category && (
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div className={`tag tag-${project.categoryColor}`} style={{ margin: '0 auto' }}>
                  {project.category}
                </div>
              </div>
            )}
            <h1 className="detail-title text-gradient-blue" style={{ paddingBottom: '0.2rem' }}>{project.title}</h1>
            <p className="detail-desc">{project.description}</p>
            
            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span key={i} className="tech-tag">{tag}</span>
              ))}
            </div>
            
            {project.modules ? (
              <div className="project-modules">
                <span className="modules-label">MÓDULOS DE LA PLATAFORMA</span>
                <div className="modules-grid">
                  {project.modules.map((module) => (
                    <a key={module.title} href={module.link} className="module-link" target="_blank" rel="noopener noreferrer">
                      <img src={module.image} alt={module.imageAlt} className="module-image" />
                      <span className="module-link-copy">
                        <strong>{module.title}</strong>
                        <small>{module.description}</small>
                      </span>
                      <ExternalLink size={17} />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a href={project.link} className="main-btn" target="_blank" rel="noopener noreferrer">
                Visitar Proyecto <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Page indicator */}
        <div className="page-indicator">
          {projects.map((p, i) => (
            <Link 
              key={p.id} 
              to={`/proyecto/${p.id}`}
              className={`page-dot ${i === currentIndex ? 'active' : ''}`}
              title={p.title}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
