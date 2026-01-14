import React from 'react';
import './Home.css';

const Home = ({ onNavigateToGoats }) => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Buy Healthy Goats for Eid-ul-Adha</h1>
            <p className="hero-subtitle">Trusted sellers • Halal • Home delivery</p>
            <button className="cta-button" onClick={onNavigateToGoats}>View Goats</button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>100% Halal</h3>
              <p>All our goats are raised and prepared according to Islamic guidelines</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Vet-checked Animals</h3>
              <p>Every goat is examined by certified veterinarians for health assurance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Affordable Prices</h3>
              <p>Competitive pricing to make Eid celebrations accessible for everyone</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Delivery before Eid</h3>
              <p>Guaranteed timely delivery to ensure your goat arrives before Eid</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

