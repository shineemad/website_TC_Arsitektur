import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import content from '../data/content.json';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer container" id="footer">
      <div className="footer-top">
        <h2 className="footer-title">Let's discuss your next project.</h2>
        <a href={`mailto:${content.contact.email}`} className="footer-email-link">
          {content.contact.email} <ArrowUpRight size={32} />
        </a>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-info">
          <p>{content.contact.address}</p>
          <p>{content.contact.phone}</p>
        </div>
        
        <ul className="footer-socials">
          {content.contact.socials.map((social, idx) => (
            <li key={idx}>
              <a href={social.url} target="_blank" rel="noopener noreferrer" className="social-link">
                {social.name}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="footer-copyright">
          <p>&copy; {new Date().getFullYear()} {content.logo.text}</p>
          <p>Designed by Antigravity</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
