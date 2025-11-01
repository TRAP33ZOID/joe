import React, { useState, useEffect } from 'react';
import './HeroSection.css';

export const HeroSection: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'team', 'company', 'features', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero" id="home">
      <nav>
        <div className="logo">
          <img src="/logo2-removebg-preview.png" alt="Logo" className="logo-icon" />
        </div>
        <ul className="nav-links">
          <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
          <li><a href="#services" className={activeSection === 'services' ? 'active' : ''}>Services</a></li>
          <li><a href="#team" className={activeSection === 'team' ? 'active' : ''}>Team</a></li>
          <li><a href="#company" className={activeSection === 'company' ? 'active' : ''}>Company</a></li>
          <li><a href="#features" className={activeSection === 'features' ? 'active' : ''}>Features</a></li>
          <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
        </ul>
      </nav>

      <div className="hero-content">
        <div className="hero-image-container">
          <img
            src="/02.webp"
            alt="Hero background image"
            className="hero-background-image"
          />
        </div>
        <h1>
          Smart Systems.<br />
          Real Relationships.<br />
          Reliable Results.
        </h1>
      </div>
    </section>
  );
};
