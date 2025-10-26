// components/Footer.jsx
import React from 'react';
import './Style/Home.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="sm-logo">
            <a href="/" className="logo-container">
              <div className="logo-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h4 className="logo-text" style={{color: 'white'}}>TOGETHER AID</h4>
            </a>
          </div>
          <p className="footer-copyright">© {new Date().getFullYear()} Together Aid. All rights reserved.</p>
        </div>
        
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/map">Map</a></li>
            <li><a href="/community">Community</a></li>
            <li><a href="/donation">Donation</a></li>
            <li><a href="/setting">Settings</a></li>
          </ul>
        </div>
        
        <div className="footer-legal">
          <h4>Legal</h4>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;