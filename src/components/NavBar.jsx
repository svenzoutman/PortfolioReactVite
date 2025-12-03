import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Standard Navbar */}
      <nav className="desktop-navbar">
        <div className="container">
          <ul className="desktop-navbar-logo">
            <li>
              <Link to="/"><img src="images/logos/logoportfolionew.svg" alt="Logo"/></Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link to="/skills">Skills</Link>
            </li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li>
              <Link to="/certificates">Certificates</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hamburger Icon */}
      <nav className="hamburger-navbar">
        <div className="hamburger" onClick={toggleMenu}>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </div>
      </nav>

      {/* Side Menu */}
      <div className={`side-menu ${isMenuOpen ? 'open' : ''}`}>
        <button className="close-menu" onClick={toggleMenu}>
          &times;
        </button>
        <ul className="menu-links">
          <li>
            <Link to="/" onClick={toggleMenu}>Home</Link>
          </li>
          <li>
            <Link to="/skills" onClick={toggleMenu}>Skills</Link>
          </li>
          <li>
            <Link to="/projects" onClick={toggleMenu}>Projects</Link>
          </li>
          <li>
            <Link to="/certificates" onClick={toggleMenu}>Certificates</Link>
          </li>
          <li>
            <Link to="/about" onClick={toggleMenu}>About</Link>
          </li>
          <li>
            <Link to="/contact" onClick={toggleMenu}>Contact</Link>
          </li>
        </ul>
      </div>
    </>
  );
};


export default Navbar;
