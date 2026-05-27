import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './Navbar.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          PORTA<span className="text-gradient-blue">FOLIO</span>
        </Link>
        <div className="navbar-links">
          <div 
            className="navbar-dropdown-wrapper"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className="navbar-link dropdown-trigger">
              PROYECTOS WEB <span className={`arrow ${isDropdownOpen ? 'up' : 'down'}`}>▾</span>
            </span>
            
            {isDropdownOpen && (
              <div className="navbar-dropdown">
                {projects.map((project) => (
                  <Link 
                    key={project.id} 
                    to={`/proyecto/${project.id}`} 
                    className="dropdown-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsDropdownOpen(false);
                    }}
                  >
                    <div className="dropdown-item-dot" style={{ backgroundColor: `var(--tag-${project.categoryColor}-text)` }}></div>
                    {project.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
