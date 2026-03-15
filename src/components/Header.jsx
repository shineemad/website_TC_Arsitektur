import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import content from '../data/content.json';
import './Header.css';

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    // Simple appear animation for header
    gsap.fromTo(headerRef.current, 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 1.5 }
    );
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner container">
        <div className="logo-container">
          <a href="#" className="logo">
            {content.logo.type === 'text' ? (
              <span className="logo-text">{content.logo.text}</span>
            ) : (
              <img src={content.logo.imageUrl} alt="Site Logo" className="logo-image" />
            )}
          </a>
        </div>
        
        <nav className="site-nav">
          <ul className="nav-list">
            {content.navigation.map((item, index) => (
              <li key={index} className="nav-item">
                <a href={item.href} className="nav-link">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
