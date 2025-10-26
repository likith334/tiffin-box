import React from 'react';
import '../styles/Locations.css';

function Locations() {
  return (
    <section className="locations-section">
      <div className="locations-left">
        <h2>OUR LOCATIONS</h2>
        <h4>FIND US AT THESE CONVENIENT LOCATIONS</h4>
        <button className="store-btn">Our Store &rarr;</button>
      </div>
      <div className="locations-right">
        <div className="map-container">
          <img
            src={`${process.env.PUBLIC_URL}/assets/uk-map.png`}
            alt="UK Map"
            className="map-image"
          />
          
        </div>
      </div>
    </section>
  );
}

export default Locations;
