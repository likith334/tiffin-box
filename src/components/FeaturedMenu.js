import React from 'react';
import '../styles/FeaturedMenu.css';

function FeaturedMenu() {
  return (
    <section id="featured-menu" className="featured-section">
      <h2>FEATURED MENU</h2>
      <p>DISCOVER OUR MOST POPULAR DISHES</p>
      <div className="menu-grid">
        <div className="menu-card">
          <img src={`${process.env.PUBLIC_URL}/assets/chicken-chettinad.png`} alt="Chicken Chettinad" />
          <h3>CHICKEN CHETTINAD</h3>
          <span>£9.99</span>
        </div>
        <div className="menu-card highlight">
          <img src={`${process.env.PUBLIC_URL}/assets/chicken-chettinad.png`} alt="Chicken Chettinad" />
          <h3>CHICKEN CHETTINAD</h3>
          <span>£9.99</span>
        </div>
        <div className="menu-card">
  <div className="image-wrapper">
    <img src="/assets/chicken-chettinad.png" alt=" Chicken Chettinad"/>
  </div>
  <h3>CHICKEN CHETTINAD</h3>
  <span>£9.99</span>
</div>

      </div>
      <button className="explore-btn">Explore Full Menu</button>
    </section>
  );
}

export default FeaturedMenu;
