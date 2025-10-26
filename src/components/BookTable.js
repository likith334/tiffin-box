import React, { useState } from 'react';
import '../styles/BookTable.css';
import TableForm from './TableForm';

function BookTable() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="book-section">
      <div className="book-left">
        <img
          src={`${process.env.PUBLIC_URL}/assets/dining-setup.png`}
          alt="Elegant Dining Setup"
          className="dining-image"
        />
      </div>
      <div className="book-right">
        <div className="book-content">
          <h2>BOOK TABLE</h2>
          <h4>PLANNING A MEAL AT THE TIFFIN BOX?</h4>
          <p>
            Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box in a warm, elegant setting. Whether it's a romantic dinner or a festive gathering, reserve your table and let us serve you a memorable experience.
          </p>
          <button className="book-btn" onClick={() => setShowForm(true)}>Book Table &gt;</button>
          {showForm && <TableForm onClose={() => setShowForm(false)} />}
        </div>
      </div>
    </section>
  );
}

export default BookTable;
