import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showAboutUs, setShowAboutUs] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
    setShowAboutUs(false);
  };

  const handleShowAbout = () => {
    setShowAboutUs(true);
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1>Paradise Nursery</h1>
        <div>
          <button type="button" onClick={handleGetStarted}>
            Plants
          </button>
          <button type="button" onClick={handleShowAbout}>
            About Us
          </button>
        </div>
      </nav>

      {!showProductList && !showAboutUs && (
        <section className="landing-page">
          <h2>Welcome to Paradise Nursery</h2>
          <p>Where Green Meets Serenity</p>
          <button type="button" className="btn-primary" onClick={handleGetStarted}>
            Get Started
          </button>
        </section>
      )}

      {showAboutUs && <AboutUs />}
      {showProductList && <ProductList />}
    </div>
  );
}

export default App;
