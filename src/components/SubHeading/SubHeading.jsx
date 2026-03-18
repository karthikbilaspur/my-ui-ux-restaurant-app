// src/components/SubHeading/SubHeading.jsx
import React from 'react';
// Assuming you have an images constant with your spoon icon, or you can import it directly
// import images from '../../constants/images';

const SubHeading = ({ title }) => (
  <div style={{ marginBottom: '1rem' }}>
    <p className="p__cormorant" style={{ color: '#AAAAAA' }}>{title}</p> {/* Use a global text style */}
    {/* If you have a spoon icon, uncomment and adjust path */}
    {/* <img src={images.spoon} alt="spoon_image" className="spoon__img" /> */}
  </div>
);

export default SubHeading;