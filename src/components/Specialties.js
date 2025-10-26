import React from 'react';
import '../styles/Specialties.css';

function Specialties() {
  return (
    <section className="specialties-section">
      <h2>WHY TIFFIN BOX</h2>
      <h4>OUR SPECIALTIES</h4>
      <div className="specialties-wrapper">
        <div className="specialties-circle">
          <img
            src={`${process.env.PUBLIC_URL}/assets/specialty-dish.png`}
            alt="South Indian Dish"
            className="center-image"
          />
          <div className="specialty-item top-left">
            <h5>AUTHENTIC SOUTH INDIAN CUISINE</h5>
            <p>Traditional recipes that deliver true South Indian flavor.</p>
          </div>
          <div className="specialty-item top-right">
            <h5>EXPERT CHEFS</h5>
            <p>Years of experience crafting exquisite dishes.</p>
          </div>
          <div className="specialty-item middle-left">
            <h5>FRESH, QUALITY INGREDIENTS</h5>
            <p>Only the finest ingredients in every bite.</p>
          </div>
          <div className="specialty-item middle-right">
            <h5>COMFORTABLE DINING EXPERIENCE</h5>
            <p>Warm ambiance for relaxed dining.</p>
          </div>
          <div className="specialty-item bottom-left">
            <h5>HEALTH-CONSCIOUS OPTIONS</h5>
            <p>Vegetarian and gluten-free choices available.</p>
          </div>
          <div className="specialty-item bottom-right">
            <h5>SEAMLESS ONLINE ORDERING & DELIVERY</h5>
            <p>Easy ordering and fast delivery to your doorstep.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Specialties;
