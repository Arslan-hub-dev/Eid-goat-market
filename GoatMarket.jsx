import React, { useState } from 'react';
import './GoatMarket.css';
import Home from './Home';
import Goats from './Goats';
import Contact from './Contact';

const GoatMarket = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigateToGoats={() => setCurrentPage('goats')} />;
      case 'goats':
        return <Goats />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigateToGoats={() => setCurrentPage('goats')} />;
    }
  };

  return (
    <div className="goat-market">
      <header className="header">
        <div className="container">
          <h1 className="logo">Eid Goat Market</h1>
          <nav className="nav">
            <button 
              className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
              onClick={() => setCurrentPage('home')}
            >
              Home
            </button>
            <button 
              className={currentPage === 'goats' ? 'nav-link active' : 'nav-link'}
              onClick={() => setCurrentPage('goats')}
            >
              Goats
            </button>
            <button 
              className={currentPage === 'contact' ? 'nav-link active' : 'nav-link'}
              onClick={() => setCurrentPage('contact')}
            >
              Contact
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {renderPage()}
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Eid Goat Market</p>
          <p className="contact-info">Contact: info@eidgoatmarket.com | +92-XXX-XXXXXXX</p>
        </div>
      </footer>
    </div>
  );
};

export default GoatMarket;

