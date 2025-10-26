import React from 'react';
import '../styles/AboutUs.css';

function AboutUs() {
  return (
    <section className="about-section">
      <div className="about-left">
        <img
          src={`${process.env.PUBLIC_URL}/assets/family.png`}
          alt="Tiffin Box Team"
          className="team-image"
        />
      </div>
      <div className="about-right">
        <h2>ABOUT US</h2>
        <p>
          EXPERIENCE AUTHENTIC SOUTH INDIAN FLAVORS AT THE TIFFIN BOX
        </p>
        <button className="know-more-btn">Know More &gt;</button>
      </div>
    </section>
  );
}

export default AboutUs;
