import React from 'react';
import './Goats.css';

const Goats = () => {
  const goats = [
    {
      id: 1,
      name: 'Healthy Goat 1',
      image: 'https://via.placeholder.com/300x200?text=Goat+1',
      weight: 45,
      age: '2 years',
      price: 45000
    },
    {
      id: 2,
      name: 'Healthy Goat 2',
      image: 'https://via.placeholder.com/300x200?text=Goat+2',
      weight: 52,
      age: '2.5 years',
      price: 52000
    },
    {
      id: 3,
      name: 'Healthy Goat 3',
      image: 'https://via.placeholder.com/300x200?text=Goat+3',
      weight: 38,
      age: '1.5 years',
      price: 38000
    },
    {
      id: 4,
      name: 'Healthy Goat 4',
      image: 'https://via.placeholder.com/300x200?text=Goat+4',
      weight: 48,
      age: '2 years',
      price: 48000
    },
    {
      id: 5,
      name: 'Healthy Goat 5',
      image: 'https://via.placeholder.com/300x200?text=Goat+5',
      weight: 55,
      age: '3 years',
      price: 55000
    },
    {
      id: 6,
      name: 'Healthy Goat 6',
      image: 'https://via.placeholder.com/300x200?text=Goat+6',
      weight: 42,
      age: '1.8 years',
      price: 42000
    }
  ];

  return (
    <div className="goats">
      <div className="container page-shell">
        <h1 className="page-title">Available Goats</h1>
        <p className="page-subtitle">Choose from our selection of healthy, halal goats for Eid-ul-Adha</p>
        
        <div className="goats-grid">
          {goats.map(goat => (
            <div key={goat.id} className="goat-card">
              <div className="goat-image-container">
                <img src={goat.image} alt={goat.name} className="goat-image" />
              </div>
              <div className="goat-info">
                <h3 className="goat-name">{goat.name}</h3>
                <div className="goat-details">
                  <div className="detail-item">
                    <span className="detail-label">Weight:</span>
                    <span className="detail-value">{goat.weight} kg</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Age:</span>
                    <span className="detail-value">{goat.age}</span>
                  </div>
                  <div className="detail-item price-item">
                    <span className="detail-label">Price:</span>
                    <span className="detail-value price">PKR {goat.price.toLocaleString()}</span>
                  </div>
                </div>
                <button className="buy-button">Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Goats;

