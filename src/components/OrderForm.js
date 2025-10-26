import React, { useState } from 'react';
import '../styles/OrderForm.css';

function OrderForm({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', dish: '' });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="order-form-overlay">
      <div className="order-form-container">
        {submitted ? (
          <h3 className="success-msg">✅ Order Successfully Placed!</h3>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2>Place Your Order</h2>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            <input type="text" name="dish" placeholder="Dish Name" value={formData.dish} onChange={handleChange} required />
            <button type="submit">Submit Order</button>
            <button type="button" className="close-btn" onClick={onClose}>Cancel</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default OrderForm;
