import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Plus } from 'lucide-react';
import './ProjectCard.css';

const ProjectCard = ({ project, index, isAddCard }) => {
  const cardRef = useRef(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  // 3D Tilt effect values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (isAddCard) {
    return (
      <motion.div
        ref={cardRef}
        variants={itemVariants}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="project-card add-card"
      >
        <div className="add-card-content" style={{ transform: "translateZ(30px)" }}>
          <div className="add-icon">
            <Plus size={24} />
          </div>
          <p>Agregar proyecto</p>
        </div>
      </motion.div>
    );
  }

  const getThemeClass = (id) => {
    switch (id) {
      case 'restaurante-carta-digital': return 'theme-green-orange';
      case 'tienda-agropecuaria': return 'theme-blue-white';
      case 'agrogamer':
      case 'gimnasio-plataforma': return 'theme-black-white';
      case 'iphonebank': return 'theme-gold-white';
      case 'envios-ya': return 'theme-violet-cyan';
      default: return '';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      variants={itemVariants}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card ${getThemeClass(project.id)}`}
    >
      <div className="card-content" style={{ transform: "translateZ(30px)" }}>
        {project.category && (
          <div className={`tag tag-${project.categoryColor}`}>
            {project.category}
          </div>
        )}
        
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        
        <div className="project-tags">
          {project.tags.map((tag, i) => (
            <span key={i} className="tech-tag">{tag}</span>
          ))}
        </div>
        
        <div className="project-footer">
          <div className="status">
            <span className="status-dot"></span>
            {project.status}
          </div>
          <Link to={`/proyecto/${project.id}`} className="view-project">
            Ver proyecto <ExternalLink size={14} className="ml-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
