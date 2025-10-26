import React, { useState } from 'react';
import '../styles/TableForm.css';

function TableForm({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '', guests: '' });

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
    <div className="table-form-overlay">
      <div className="table-form-container">
        {submitted ? (
          <h3 className="success-msg">✅ Table successfully booked!</h3>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2>Reserve Your Table</h2>
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            <input type="date" name="date" value={formData.date} onChange={handleChange} required />
            <input type="time" name="time" value={formData.time} onChange={handleChange} required />
            <input type="number" name="guests" placeholder="Number of Guests" value={formData.guests} onChange={handleChange} required />
            <button type="submit">Confirm Booking</button>
            <button type="button" className="close-btn" onClick={onClose}>Cancel</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default TableForm;
