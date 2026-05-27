import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Portafolio Personal. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
