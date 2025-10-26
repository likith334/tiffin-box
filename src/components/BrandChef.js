import React from 'react';
import '../styles/BrandChef.css';

function BrandChef() {
  return (
    <section className="chef-section">
      <div className="chef-header">
        <img src={`${process.env.PUBLIC_URL}/assets/chef-icon.png`} alt="Chef Icon" className="chef-icon" />
        <h2>OUR BRAND CHEF</h2>
      </div>
      <div className="chef-content">
        <div className="chef-image">
          <img src={`${process.env.PUBLIC_URL}/assets/chef-jomon.png`} alt="Chef Jomon" />
        </div>
        <div className="chef-text">
          <h3>CHEF JOMON</h3>
          <p className="subtitle">senior chef at tiffin box</p>
          <p>
            Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home. Order online for a quick and easy delivery straight to your doorstep. Our dishes are prepared fresh and delivered fast, ensuring a delicious experience every time.
          </p>
          <p className="signature">Chef Jomon.</p>
        </div>
      </div>
    </section>
  );
}

export default BrandChef;
