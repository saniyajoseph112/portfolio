import { useState } from 'react';
import '../style/Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm custom-navbar">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand" href="#home">
          <strong className="logo-text">
            Saniya Joseph
          </strong>
        </a>

        {/* Mobile Menu Toggle */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          onClick={toggleMenu}
          aria-controls="navbarNav" 
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <a className="nav-link px-3 py-2 rounded" href="#home" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3 py-2 rounded" href="#about" onClick={closeMenu}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3 py-2 rounded" href="#projects" onClick={closeMenu}>
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3 py-2 rounded" href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link resume-btn px-4 py-2 text-white rounded d-inline-flex align-items-center gap-2"
                href="#resume" 
                onClick={closeMenu}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}