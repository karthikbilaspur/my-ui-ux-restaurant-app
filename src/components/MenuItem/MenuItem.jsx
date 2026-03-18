// src/components/MenuItem/MenuItem.jsx
import React from 'react';
import './MenuItem.css';
import { BsStarFill } from 'react-icons/bs'; // You'll need to install react-icons: npm install react-icons

const MenuItem = ({ title, price, tags, image, rating, onOrderClick }) => {
  const renderStars = (numStars) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <BsStarFill
          key={i}
          className={`app__menuitem-star ${i < numStars ? 'filled' : ''}`}
        />
      );
    }
    return stars;
  };

  return (
    <div className="app__menuitem">
      {image && ( // Only render image if provided
        <div className="app__menuitem-img">
          <img src={image} alt={title} />
        </div>
      )}

      <div className="app__menuitem-content">
        <div className="app__menuitem-head">
          <div className="app__menuitem-name">
            <p className="p__cormorant" style={{ color: '#DCCA87' }}>{title}</p>
          </div>
          <div className="app__menuitem-dash" />
          <div className="app__menuitem-price">
            <p className="p__cormorant">{price}</p>
          </div>
        </div>

        <div className="app__menuitem-sub">
          <p className="p__opensans" style={{ color: '#AAAAAA' }}>{tags}</p>
        </div>

        {(rating || onOrderClick) && ( // Show rating or button if available
          <div className="app__menuitem-footer">
            {rating && (
              <div className="app__menuitem-rating">
                {renderStars(rating)}
                <span className="p__opensans" style={{ marginLeft: '0.5rem', color: '#AAAAAA' }}>({rating}/5)</span>
              </div>
            )}
            {onOrderClick && (
              <button
                type="button"
                className="custom__button small" // Added 'small' class for a smaller button
                onClick={() => onOrderClick(title)} // Pass item title to click handler
              >
                Order Now
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;