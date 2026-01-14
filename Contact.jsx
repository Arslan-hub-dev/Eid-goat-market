import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <div className="container page-shell">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">Get in touch with us for inquiries about our goats</p>
        
        <div className="contact-content">
          <div className="contact-info-section">
            <div className="info-card">
              <h3>Phone</h3>
              <p>+92-XXX-XXXXXXX</p>
            </div>
            <div className="info-card">
              <h3>Email</h3>
              <p>info@eidgoatmarket.com</p>
            </div>
            <div className="info-card">
              <h3>Address</h3>
              <p>Karachi, Pakistan</p>
            </div>
            <div className="info-card">
              <h3>Business Hours</h3>
              <p>Monday - Sunday: 9:00 AM - 8:00 PM</p>
            </div>
          </div>

          <div className="contact-form-section">
            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" placeholder="Your name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" placeholder="Your email" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" placeholder="Your phone number" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" placeholder="Your message"></textarea>
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

