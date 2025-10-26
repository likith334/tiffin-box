import React, { useState } from 'react';
import '../styles/OnlineOrder.css';
import OrderForm from './OrderForm';

function OnlineOrder() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="order-section">
      <div className="order-left">
        <h2>ONLINE ORDER</h2>
        <h4>FRESH SOUTH INDIAN FLAVORS DELIVERED!</h4>
        <p>
          Craving your favorite South Indian dishes? Enjoy the rich, authentic flavors of The Tiffin Box from the comfort of your home. Order online for a quick and easy delivery straight to your doorstep. Our dishes are prepared fresh and delivered fast, ensuring a delicious experience every time.
        </p>
        <button className="order-online-btn" onClick={() => setShowForm(true)}>Order Online &gt;</button>
        {showForm && <OrderForm onClose={() => setShowForm(false)} />}
      </div>

      <div className="order-right">
        <img
          src={`${process.env.PUBLIC_URL}/assets/dish-small.png`}
          alt="South Indian Dish"
          className="dish-small"
        />
        <img src={`${process.env.PUBLIC_URL}/assets/OIP.webp`} alt="Delivery Scooter" className="scooter-art" />

      </div>
    </section>
  );
}

export default OnlineOrder;
