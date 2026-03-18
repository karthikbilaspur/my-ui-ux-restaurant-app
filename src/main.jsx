// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App'; // Import your main App component
import './index.css'; // Import your global styles

// Get the root DOM element where your React app will be mounted
const rootElement = document.getElementById('root');

// Create a root and render your App component
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);