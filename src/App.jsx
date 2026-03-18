// src/App.js
import React from 'react';
import { Navbar } from './components'; // Import Navbar from components
import { AboutUs, Chef, FindUs, Gallery, Header, Intro, Laurel, Menu, Footer } from './container'; // Adjust the path based on your project structure
import './App.css'; 


const App = () => (
  <div>
    <Navbar />
    <Header />
    <AboutUs />
    <Menu />
    <Chef />
    <Intro />
    <Laurel />
    <Gallery />
    <FindUs />
    <Footer />
  </div>
);

export default App;