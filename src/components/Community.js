import React from 'react';
import '../styles/Community.css';

function Community() {
  return (
    <section className="community-section">
      <div className="community-header">
        <span className="label">INSTAGRAM</span>
        <h2>JOIN OUR COMMUNITY</h2>
      </div>

      <div className="gallery-grid">
        <img src={`${process.env.PUBLIC_URL}/assets/event.png`} alt="Event" />
        <img src={`${process.env.PUBLIC_URL}/assets/people.png`} alt="People" />
        <img src={`${process.env.PUBLIC_URL}/assets/family.png`} alt="Family" />
        <img src={`${process.env.PUBLIC_URL}/assets/food.png`} alt="Food" />
      </div>

      <div className="newsletter">
        <img src={`${process.env.PUBLIC_URL}/assets/logo.png`} alt="Tiffin Box Logo" className="logo" />
        <h4>SUBSCRIBE TO OUR NEWSLETTER</h4>
        <form className="subscribe-form">
          <input type="email" placeholder="EMAIL ADDRESS" />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Community;
