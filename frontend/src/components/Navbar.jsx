import React, { useState, useEffect } from 'react';
import './Navbar.css';


const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        AKHIL A
      </div>

      <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
        <ul className="nav-links">
          <li>
            <a href="#home" className={activeSection === 'home' ? 'nav-link active' : 'nav-link'} onClick={closeMobileMenu}>Home</a>
          </li>
          <li>
            <a href="#about" className={activeSection === 'about' ? 'nav-link active' : 'nav-link'} onClick={closeMobileMenu}>About</a>
          </li>
          <li>
            <a href="#skills" className={activeSection === 'skills' ? 'nav-link active' : 'nav-link'} onClick={closeMobileMenu}>Skills</a>
          </li>
          <li>
            <a href="#projects" className={activeSection === 'projects' ? 'nav-link active' : 'nav-link'} onClick={closeMobileMenu}>Projects</a>
          </li>
          <li>
            <a href="#contact" className={activeSection === 'contact' ? 'nav-link active' : 'nav-link'} onClick={closeMobileMenu}>Contact</a>
          </li>
        </ul>
        <a href="https://drive.google.com/file/d/1y8Hkd_-CzQtnNRSEsUif36QtPK15FT45/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="resume-btn mobile-resume" onClick={closeMobileMenu}>Resume</a>
      </div>

      <div className="nav-actions">
        <a href="https://drive.google.com/file/d/1y8Hkd_-CzQtnNRSEsUif36QtPK15FT45/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="resume-btn desktop-resume">Resume</a>
        <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
