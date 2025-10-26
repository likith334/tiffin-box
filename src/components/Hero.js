import React from 'react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <img src={`${process.env.PUBLIC_URL}/assets/tiffn box logo.png`} alt="The Tiffin Box Logo" className="logo" />
        <h1>AUTHENTIC SOUTH INDIAN CUISINE</h1>
        <button className="order-btn">Order Now →</button>
      </div>

      <div className="hero-right">
        <button
  className="view-menu-btn"
  onClick={() => {
    const section = document.getElementById('featured-menu');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }}
>
  View Menu
</button>
        <div className="dish-wrapper">
          <img src={`${process.env.PUBLIC_URL}/assets/dish.png`} alt="Dish" className="dish-image" />
          <div className="social-icons">
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
