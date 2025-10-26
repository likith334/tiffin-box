import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <img src={`${process.env.PUBLIC_URL}/assets/tiffn box logo.png`} alt="The Tiffin Box Logo" className="footer-logo" />
        
      </div>

      <div className="footer-contact">
        <p>📞 0151 345 5500</p>
        <p>📧 INFO@THETIFFINBOX.CO.UK</p>
        <p>📍 ALBERTDOCK, LIVERPOOL L3 4AE</p>
      </div>

      <nav className="footer-nav">
        <a href="#">MENU</a>
        <a href="#">ORDER ONLINE</a>
        <a href="#">BOOK A TABLE</a>
        <a href="#">ABOUT US</a>
        <a href="#">CONTACT US</a>
      </nav>
    </footer>
  );
}

export default Footer;
