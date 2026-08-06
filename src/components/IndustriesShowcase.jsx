import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { industries, goals } from '../data/industries';
import './IndustriesShowcase.css';

// Dynamic Lucide Icon Component
const LucideIcon = ({ name, size = 20, className = '' }) => {
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent size={size} className={className} />;
};

const IndustriesShowcase = () => {
  const [activeMode, setActiveMode] = useState('carousel'); // 'carousel' | 'glass' | 'saas' | 'map' | 'goals'
  
  // States for different views
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [saasActiveId, setSaasActiveId] = useState('restaurantes');
  const [mapActiveNode, setMapActiveNode] = useState(null);
  const [activeGoalId, setActiveGoalId] = useState('vender');

  // Autoplay for Carousel
  useEffect(() => {
    if (activeMode !== 'carousel') return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % industries.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeMode]);

  // Card Mouse Move spotlight effect (for Modo 2 Glass Cards)
  const cardRefs = useRef({});
  const handleCardMouseMove = (e, id) => {
    const card = cardRefs.current[id];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  // Helper navigation for Carousel
  const nextSlide = () => {
    setCarouselIndex((prev) => (prev + 1) % industries.length);
  };
  const prevSlide = () => {
    setCarouselIndex((prev) => (prev - 1 + industries.length) % industries.length);
  };

  // Switch to specific industry inside another mode
  const viewIndustryDetails = (id) => {
    // Jump to saas view and select that industry
    setSaasActiveId(id);
    setActiveMode('saas');
    // Scroll to section smoothly
    const section = document.getElementById('industries-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    exit: { 
      opacity: 0, 
      y: -15,
      transition: { duration: 0.3, ease: 'easeIn' }
    }
  };

  const slideVariants = {
    initial: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' }
    })
  };

  // Coordinates mapping for Connected Node Map (Modo 4)
  const nodePositions = {
    restaurantes: { x: '75%', y: '25%' },
    ecommerce: { x: '82%', y: '60%' },
    gimnasios: { x: '50%', y: '84%' },
    finanzas: { x: '18%', y: '60%' },
    agropecuaria: { x: '25%', y: '25%' },
    'envios-ya': { x: '50%', y: '16%' }
  };

  return (
    <div className="industries-showcase-wrapper" id="industries-section">
      {/* 🚀 MODE SELECTOR CONTROL DOCK */}
      <div className="showcase-control-dock">
        <button 
          onClick={() => setActiveMode('carousel')} 
          className={`dock-btn ${activeMode === 'carousel' ? 'active' : ''}`}
        >
          <span className="dock-icon"><LucideIcon name="Compass" size={16} /></span>
          <span>Inmersivo</span>
        </button>
        <button 
          onClick={() => setActiveMode('glass')} 
          className={`dock-btn ${activeMode === 'glass' ? 'active' : ''}`}
        >
          <span className="dock-icon"><LucideIcon name="LayoutGrid" size={16} /></span>
          <span>Tarjetas Glass</span>
        </button>
        <button 
          onClick={() => setActiveMode('saas')} 
          className={`dock-btn ${activeMode === 'saas' ? 'active' : ''}`}
        >
          <span className="dock-icon"><LucideIcon name="Layers" size={16} /></span>
          <span>Panel SaaS</span>
        </button>
        <button 
          onClick={() => setActiveMode('map')} 
          className={`dock-btn ${activeMode === 'map' ? 'active' : ''}`}
        >
          <span className="dock-icon"><LucideIcon name="Network" size={16} /></span>
          <span>Mapa Nodos</span>
        </button>
        <button 
          onClick={() => setActiveMode('goals')} 
          className={`dock-btn ${activeMode === 'goals' ? 'active' : ''}`}
        >
          <span className="dock-icon"><LucideIcon name="Target" size={16} /></span>
          <span>Por Objetivo</span>
        </button>
      </div>

      {/* 🔄 DYNAMIC VIEWPORT AREA */}
      <AnimatePresence mode="wait">
        {activeMode === 'carousel' && (
          <motion.div 
            key="carousel"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="showcase-view-container"
          >
            {/* CAROUSEL MODE */}
            <div className="carousel-view">
              <div className="carousel-bg-wrapper">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={carouselIndex}
                    src={industries[carouselIndex].image} 
                    alt={industries[carouselIndex].name} 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="carousel-bg-image"
                  />
                </AnimatePresence>
                <div className="carousel-overlay"></div>
                <div 
                  className="carousel-glow"
                  style={{ 
                    background: `radial-gradient(circle, ${industries[carouselIndex].colorTheme}33 0%, transparent 70%)`,
                    top: '10%', 
                    left: '5%' 
                  }}
                />
              </div>

              {/* Slider Controls */}
              <button className="carousel-nav-btn carousel-nav-btn-prev" onClick={prevSlide}>
                <LucideIcon name="ChevronLeft" size={24} />
              </button>
              <button className="carousel-nav-btn carousel-nav-btn-next" onClick={nextSlide}>
                <LucideIcon name="ChevronRight" size={24} />
              </button>

              <div className="carousel-slide-content">
                {/* Left: Headline & Actions */}
                <div className="carousel-text-box">
                  <span 
                    className="carousel-category-tag"
                    style={{ 
                      color: industries[carouselIndex].colorTheme,
                      background: `${industries[carouselIndex].colorTheme}15`,
                      borderColor: `${industries[carouselIndex].colorTheme}30`
                    }}
                  >
                    {industries[carouselIndex].name}
                  </span>
                  
                  <h3 className="carousel-title">{industries[carouselIndex].title}</h3>
                  <p className="carousel-desc">{industries[carouselIndex].fullDesc}</p>
                  
                  <div className="showcase-actions">
                    <button 
                      onClick={() => viewIndustryDetails(industries[carouselIndex].id)} 
                      className="btn-premium"
                      style={{ background: `linear-gradient(135deg, ${industries[carouselIndex].colorTheme}, ${industries[carouselIndex].colorTheme}cc)` }}
                    >
                      <span>Ver soluciones</span>
                      <LucideIcon name="ArrowRight" size={16} />
                    </button>
                  </div>
                </div>

                {/* Right: Premium Glass Details */}
                <div className="carousel-details-box">
                  <div className="carousel-metric-container">
                    <span 
                      className="carousel-metric-value" 
                      style={{ color: industries[carouselIndex].colorTheme }}
                    >
                      {industries[carouselIndex].metric.value}
                    </span>
                    <div className="carousel-metric-card">
                      <span className="carousel-metric-label">{industries[carouselIndex].metric.label}</span>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.75rem', color: '#a0aec0' }}>
                      Beneficios Clave
                    </h4>
                    <ul className="carousel-benefits-list">
                      {industries[carouselIndex].benefits.map((benefit, i) => (
                        <li key={i}>
                          <span className="benefit-bullet" style={{ color: industries[carouselIndex].colorTheme }}>✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Dots navigation */}
              <div className="carousel-dots">
                {industries.map((_, i) => (
                  <span 
                    key={i} 
                    className={`carousel-dot ${i === carouselIndex ? 'active' : ''}`}
                    style={i === carouselIndex ? { backgroundColor: industries[carouselIndex].colorTheme } : {}}
                    onClick={() => setCarouselIndex(i)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeMode === 'glass' && (
          <motion.div 
            key="glass"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="showcase-view-container"
          >
            {/* GLASS CARDS GRID MODE */}
            <div className="glass-grid-view">
              {industries.map((ind, index) => (
                <div 
                  key={ind.id}
                  ref={el => cardRefs.current[ind.id] = el}
                  onMouseMove={(e) => handleCardMouseMove(e, ind.id)}
                  onMouseEnter={() => setHoveredCard(ind.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="glass-card-premium"
                >
                  {/* Glowing ambient backing */}
                  <div 
                    className="card-glowing-glow" 
                    style={{ background: `radial-gradient(circle, ${ind.colorTheme}44 0%, transparent 70%)` }}
                  />

                  <div>
                    {/* Header: Icon & Category */}
                    <div className="glass-card-header">
                      <div 
                        className="glass-card-icon-wrapper"
                        style={{ 
                          background: `${ind.colorTheme}15`, 
                          color: ind.colorTheme,
                          border: `1px solid ${ind.colorTheme}30`
                        }}
                      >
                        <LucideIcon name={ind.iconName} size={22} />
                      </div>
                      <span 
                        className="glass-card-tag"
                        style={{ color: ind.colorTheme, background: `${ind.colorTheme}08` }}
                      >
                        {ind.name}
                      </span>
                    </div>

                    {/* Body: Title & Features */}
                    <div className="glass-card-body">
                      <h3 className="glass-card-title">{ind.title}</h3>
                      <p className="glass-card-desc">{ind.shortDesc}</p>
                      
                      <ul className="glass-card-benefits">
                        {ind.benefits.slice(0, 2).map((b, idx) => (
                          <li key={idx}>
                            <span className="glass-card-benefits-bullet" style={{ backgroundColor: ind.colorTheme }} />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer: Metric & Action */}
                  <div className="glass-card-footer">
                    <div className="glass-card-metric">
                      <div className="glass-card-metric-val" style={{ color: ind.colorTheme }}>
                        {ind.metric.value}
                      </div>
                      <div className="glass-card-metric-lbl">
                        {ind.metric.label}
                      </div>
                    </div>

                    <button 
                      onClick={() => viewIndustryDetails(ind.id)}
                      className="glass-card-cta"
                    >
                      <span>Explorar</span>
                      <LucideIcon name="ChevronRight" size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeMode === 'saas' && (
          <motion.div 
            key="saas"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="showcase-view-container"
          >
            {/* SIDE MENU + PREVIEW MODE (SAAS PANEL) */}
            <div className="saas-view-panel">
              {/* Left Column: Menu */}
              <div className="saas-menu-side">
                <span className="saas-menu-title-lbl">Sectores / Industrias</span>
                {industries.map((ind) => (
                  <div 
                    key={ind.id} 
                    onClick={() => setSaasActiveId(ind.id)}
                    className={`saas-menu-item ${saasActiveId === ind.id ? 'active' : ''}`}
                  >
                    <div className="saas-menu-item-left">
                      <span className="saas-menu-icon">
                        <LucideIcon name={ind.iconName} size={18} />
                      </span>
                      <span className="saas-menu-item-name">{ind.name}</span>
                    </div>
                    {saasActiveId === ind.id ? (
                      <span 
                        className="saas-active-indicator"
                        style={{ backgroundColor: ind.colorTheme, boxShadow: `0 0 8px ${ind.colorTheme}` }}
                      />
                    ) : (
                      <LucideIcon name="ChevronRight" size={14} className="text-muted" style={{ opacity: 0.3 }} />
                    )}
                  </div>
                ))}
              </div>

              {/* Right Column: Preview Area */}
              <div className="saas-preview-side">
                {industries.filter(i => i.id === saasActiveId).map((activeInd) => (
                  <div key={activeInd.id} className="saas-preview-layout">
                    {/* Details content */}
                    <div className="saas-preview-info">
                      <span 
                        className="saas-preview-badge"
                        style={{ color: activeInd.colorTheme, background: `${activeInd.colorTheme}10` }}
                      >
                        <span 
                          className="saas-preview-badge-dot" 
                          style={{ backgroundColor: activeInd.colorTheme }}
                        />
                        Solución Destacada
                      </span>

                      <h3 className="saas-preview-title">{activeInd.title}</h3>
                      <p className="saas-preview-desc">{activeInd.fullDesc}</p>

                      <div className="saas-preview-metrics-row">
                        <div className="saas-preview-metric-card">
                          <span className="saas-preview-metric-num" style={{ color: activeInd.colorTheme }}>
                            {activeInd.metric.value}
                          </span>
                          <span className="saas-preview-metric-txt">{activeInd.metric.label}</span>
                        </div>
                        <div className="saas-preview-metric-card">
                          <span className="saas-preview-metric-num" style={{ color: '#fff' }}>
                            100%
                          </span>
                          <span className="saas-preview-metric-txt">Adaptable / Cloud</span>
                        </div>
                      </div>

                      <div className="saas-feature-tags">
                        {activeInd.features.map((feat, idx) => (
                          <span key={idx} className="saas-feature-tag">
                            {feat}
                          </span>
                        ))}
                      </div>

                      <div className="showcase-actions" style={{ marginTop: '0.5rem' }}>
                        <a 
                          href="https://wa.me/50212345678" // Sample mock contact
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn-premium"
                          style={{ background: `linear-gradient(135deg, ${activeInd.colorTheme}, ${activeInd.colorTheme}cc)` }}
                        >
                          <span>Cotizar Solución</span>
                          <LucideIcon name="ExternalLink" size={14} />
                        </a>
                      </div>
                    </div>

                    {/* Media mockup */}
                    <div className="saas-preview-media">
                      <img 
                        src={activeInd.image} 
                        alt={activeInd.title} 
                        className="saas-preview-img"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeMode === 'map' && (
          <motion.div 
            key="map"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="showcase-view-container"
          >
            {/* SOLUTION MAP VIEW (CONNECTED NODES) */}
            <div className="map-view-canvas">
              {/* Connected Lines SVG Layer */}
              <svg className="map-connections-svg">
                {industries.map((ind) => {
                  const pos = nodePositions[ind.id];
                  const isActive = mapActiveNode === ind.id;
                  return (
                    <line 
                      key={ind.id}
                      x1="50%" 
                      y1="45%" 
                      x2={pos.x} 
                      y2={pos.y} 
                      className={`svg-animated-path ${isActive ? 'svg-active-path' : ''}`}
                      style={isActive ? { stroke: ind.colorTheme } : {}}
                    />
                  );
                })}
              </svg>

              {/* Central core node */}
              <div 
                className="map-node map-node-core"
                style={{ left: '50%', top: '45%' }}
              >
                <div className="node-anchor">
                  <LucideIcon name="Compass" size={32} />
                  <span className="node-pulse-radar" style={{ '--node-color-rgb': '59, 130, 246' }} />
                </div>
                <div className="node-label">Web Core</div>
              </div>

              {/* Orbiting sector nodes */}
              <div className="map-nodes-container">
                {industries.map((ind) => {
                  const pos = nodePositions[ind.id];
                  const isActive = mapActiveNode === ind.id;
                  
                  // Convert color theme to rgb for raw css properties
                  let rgbValue = '59, 130, 246'; // default blue
                  if (ind.id === 'restaurantes') rgbValue = '239, 68, 68'; // red
                  if (ind.id === 'gimnasios') rgbValue = '16, 185, 129'; // emerald green
                  if (ind.id === 'finanzas') rgbValue = '245, 158, 11'; // amber gold
                  if (ind.id === 'agropecuaria') rgbValue = '16, 185, 129'; // green

                  return (
                    <div 
                      key={ind.id}
                      className={`map-node ${isActive ? 'active' : ''}`}
                      style={{ 
                        left: pos.x, 
                        top: pos.y,
                        '--node-color-rgb': rgbValue
                      }}
                      onMouseEnter={() => setMapActiveNode(ind.id)}
                      onMouseLeave={() => setMapActiveNode(null)}
                      onClick={() => setMapActiveNode(isActive ? null : ind.id)}
                    >
                      <div className="node-anchor">
                        <LucideIcon name={ind.iconName} size={20} />
                        {isActive && <span className="node-pulse-radar" style={{ '--node-color-rgb': rgbValue }} />}
                      </div>
                      <div className="node-label">{ind.name}</div>
                    </div>
                  );
                })}
              </div>

              {/* Floating Hover Glass Card popover */}
              <AnimatePresence>
                {mapActiveNode && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="map-popover-card"
                    style={{ 
                      // Float strategically depending on node position
                      left: mapActiveNode === 'finanzas' || mapActiveNode === 'agropecuaria' ? '40%' : '10%',
                      top: '25%'
                    }}
                  >
                    {industries.filter(i => i.id === mapActiveNode).map((activeNode) => (
                      <React.Fragment key={activeNode.id}>
                        <div className="map-popover-header">
                          <div 
                            className="map-popover-icon"
                            style={{ background: `${activeNode.colorTheme}15`, color: activeNode.colorTheme }}
                          >
                            <LucideIcon name={activeNode.iconName} size={20} />
                          </div>
                          <span className="map-popover-title">{activeNode.title}</span>
                        </div>

                        <p className="map-popover-body">{activeNode.shortDesc}</p>

                        <ul className="map-popover-benefits">
                          {activeNode.benefits.slice(0, 2).map((b, i) => (
                            <li key={i}>
                              <span className="map-popover-bullet" style={{ backgroundColor: activeNode.colorTheme }} />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="map-popover-footer">
                          <div className="map-popover-metric">
                            <span className="map-popover-metric-val" style={{ color: activeNode.colorTheme }}>
                              {activeNode.metric.value}
                            </span>
                            <span className="map-popover-metric-lbl"> {activeNode.metric.label}</span>
                          </div>
                          
                          <button 
                            onClick={() => viewIndustryDetails(activeNode.id)}
                            className="map-popover-cta"
                            style={{ color: activeNode.colorTheme }}
                          >
                            <span>Soluciones</span>
                            <LucideIcon name="ArrowRight" size={12} />
                          </button>
                        </div>
                      </React.Fragment>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {activeMode === 'goals' && (
          <motion.div 
            key="goals"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="showcase-view-container"
          >
            {/* OBJECTIVE-BASED GROUPING MODE */}
            <div className="goals-view-panel">
              {/* Goals list */}
              <div className="goals-tabs-grid">
                {goals.map((g) => (
                  <div 
                    key={g.id} 
                    onClick={() => setActiveGoalId(g.id)}
                    className={`goal-tab-card ${activeGoalId === g.id ? 'active' : ''}`}
                  >
                    <span className="goal-tab-emoji">{g.emoji}</span>
                    <h4 className="goal-tab-title">{g.title}</h4>
                    <span className="goal-tab-metric-hint">{g.metric.split(':')[0]}</span>
                  </div>
                ))}
              </div>

              {/* Goal detailed pane */}
              <div className="goal-detail-pane">
                {goals.filter(g => g.id === activeGoalId).map((activeGoal) => (
                  <React.Fragment key={activeGoal.id}>
                    {/* Left: Info */}
                    <div className="goal-detail-info">
                      <span className="goal-detail-badge">
                        Objetivo Comercial
                      </span>
                      <h3 className="goal-detail-title">
                        {activeGoal.emoji} {activeGoal.title}
                      </h3>
                      <p className="goal-detail-desc">
                        {activeGoal.desc}
                      </p>

                      <div className="goal-detail-conversion-box">
                        <span className="goal-detail-conversion-emoji">📈</span>
                        <span className="goal-detail-conversion-text">
                          {activeGoal.metric}
                        </span>
                      </div>
                    </div>

                    {/* Right: Associated Industries list */}
                    <div className="goal-detail-solutions">
                      <span className="goal-detail-solutions-title">Sectores Sugeridos</span>
                      <div className="goal-associated-cards-list">
                        {industries
                          .filter(ind => activeGoal.industriesAssociated.includes(ind.id))
                          .map((ind) => (
                            <div 
                              key={ind.id}
                              onClick={() => viewIndustryDetails(ind.id)}
                              className="goal-associated-card"
                              style={{ borderColor: `${ind.colorTheme}20` }}
                            >
                              <div className="goal-associated-card-left">
                                <div 
                                  className="goal-associated-card-icon"
                                  style={{ background: `${ind.colorTheme}15`, color: ind.colorTheme }}
                                >
                                  <LucideIcon name={ind.iconName} size={18} />
                                </div>
                                <div>
                                  <h4 className="goal-associated-card-name">{ind.name}</h4>
                                  <span className="goal-associated-card-desc">{ind.metric.value} {ind.metric.label}</span>
                                </div>
                              </div>
                              <LucideIcon name="ArrowRight" size={16} className="goal-associated-card-arrow" />
                            </div>
                          ))}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IndustriesShowcase;
