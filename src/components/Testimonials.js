import React from 'react';
import '../styles/Testimonials.css';

const reviews = [
  { name: 'Anna Mathew', time: 'one day ago', image: 'anna.png' },
  { name: 'Gentin Tom', time: 'one day ago', image: 'gentin.png' },
  { name: 'Mery Elza', time: 'one day ago', image: 'mery.png' },
  { name: 'Mery Elza', time: 'one day ago', image: 'mery.png' },
];

function Testimonials() {
  return (
    <section className="testimonial-section">
      <h2>TESTIMONIAL</h2>
      <h4>WHAT OUR CUSTOMERS SAYS</h4>
      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div className="testimonial-card" key={index}>
            <img
              src={`${process.env.PUBLIC_URL}/assets/${review.image}`}
              alt={review.name}
              className="profile-pic"
            />
            <div className="reviewer-info">
              <h5>{review.name}</h5>
              <span>{review.time}</span>
            </div>
            <div className="stars">★★★★★</div>
            <p className="review-text">
              Bavette delivers an unforgettable steak experience! The food, service, and ambiance are second to none. We will definitely be coming back.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
