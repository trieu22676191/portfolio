import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';
import logo from '../assets/logo.png';
import homeLogo from '../assets/logo-transparent.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = useLocation().pathname;
  const usesNewDesign = ['/', '/about', '/project', '/contact'].includes(pathname) || pathname.startsWith('/project/');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`portfolio-header${usesNewDesign ? ' home-header' : ''}`}>
      <div className="header-content">
        <Link to="/" className="header-logo" onClick={closeMenu}>
          {usesNewDesign ? <span className="home-logo"><span className="home-logo-mark"><img src={homeLogo} alt="PT logo" /></span><span>PORTFOLIO <span className="home-logo-year">/ 2026</span></span></span> : <img src={logo} alt="Logo" />}
        </Link>

        <button className="menu-toggle" onClick={toggleMenu} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/project" onClick={closeMenu}>Project</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
