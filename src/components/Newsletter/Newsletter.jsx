// src/components/Newsletter/Newsletter.jsx
import React from 'react';
import './Newsletter.css';

// Assuming you have a SubHeading component, adjust if not.
// For now, let's keep it simple or create a placeholder.
const SubHeading = ({ title }) => (
  <p className="p__cormorant" style={{ marginBottom: '1rem' }}>{title}</p>
);

const Newsletter = () => {
  return (
    <div className="app__newsletter">
      <div className="app__newsletter-heading">
        <SubHeading title="Newsletter" />
        <h1 className="headtext__cormorant">Subscribe To Our Newsletter</h1>
        <p className="p__opensans">And never miss latest Updates!</p>
      </div>
      <div className="app__newsletter-input flex__center">
        <input type="email" placeholder="Enter your email address" />
        <button type="button" className="custom__button">Subscribe</button>
      </div>
    </div>
  );
};

export default Newsletter;