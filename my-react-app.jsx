import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeCategory, setActiveCategory] = useState('houses');
  const [userType, setUserType] = useState('client');

  // Sample data for different categories
  const categoryData = {
    houses: [
      { id: 1, name: '3BHK Villa', price: '₹75,00,000', location: 'Ratibad Rd, Bhopal', discount: '5% off' },
      { id: 2, name: '2BHK Apartment', price: '₹45,00,000', location: 'Sikandarabad, Bhopal', discount: '3% off' },
      { id: 3, name: '4BHK Duplex', price: '₹1,20,00,000', location: 'MP Nagar, Bhopal', discount: '7% off' },
    ],
    engineers: [
      { id: 1, name: 'Rajesh Kumar', experience: '15 years', specialization: 'Structural Engineering', rating: '4.8' },
      { id: 2, name: 'Sneha Patel', experience: '10 years', specialization: 'Civil Engineering', rating: '4.7' },
      { id: 3, name: 'Amit Sharma', experience: '12 years', specialization: 'Construction Management', rating: '4.9' },
    ],
    architects: [
      { id: 1, name: 'Design Hub Architects', projects: '50+', specialization: 'Residential Designs', rating: '4.9' },
      { id: 2, name: 'Modern Spaces', projects: '35+', specialization: 'Villa Designs', rating: '4.7' },
      { id: 3, name: 'Green Build Designs', projects: '40+', specialization: 'Eco-Friendly Homes', rating: '4.8' },
    ],
    materials: [
      { id: 1, name: 'UltraTech Cement', price: '₹410/bag', discount: '10% off' },
      { id: 2, name: 'Kajaria Tiles', price: '₹95/sq.ft', discount: '15% off' },
      { id: 3, name: 'Jaquar Sanitary', price: '₹8,500', discount: '12% off' },
      { id: 4, name: 'Asian Paints', price: '₹650/ltr', discount: '8% off' },
    ]
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <div className="logo">RealEstateHub</div>
          <div className="user-toggle">
            <button 
              className={userType === 'client' ? 'active' : ''}
              onClick={() => setUserType('client')}
            >
              Client
            </button>
            <button 
              className={userType === 'partner' ? 'active' : ''}
              onClick={() => setUserType('partner')}
            >
              Partner
            </button>
          </div>
        </div>
        
        <div className="search-bar">
          <input type="text" placeholder="Search for houses, engineers, materials..." />
          <button>Search</button>
        </div>
      </header>

      {/* Navigation Categories */}
      <nav className="categories">
        <button 
          className={activeCategory === 'houses' ? 'active' : ''}
          onClick={() => setActiveCategory('houses')}
        >
          Houses
        </button>
        <button 
          className={activeCategory === 'engineers' ? 'active' : ''}
          onClick={() => setActiveCategory('engineers')}
        >
          Engineers
        </button>
        <button 
          className={activeCategory === 'architects' ? 'active' : ''}
          onClick={() => setActiveCategory('architects')}
        >
          Architects
        </button>
        <button 
          className={activeCategory === 'materials' ? 'active' : ''}
          onClick={() => setActiveCategory('materials')}
        >
          Materials
        </button>
      </nav>

      {/* Promotional Marquee */}
      <div className="marquee">
        <marquee behavior="scroll" direction="left">
          🏠 Special Offer: Get 5% discount on your first property booking! • 🛠️ Hire certified engineers at 15% off this month • 🎨 Free consultation with top architects • 🧱 Building materials at wholesale prices 
        </marquee>
      </div>

      {/* Main Content Area */}
      <main className="main-content">
        <h2>{activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}</h2>
        
        <div className="items-grid">
          {categoryData[activeCategory].map(item => (
            <div key={item.id} className="item-card">
              <div className="item-image">
                {/* Placeholder for image */}
                <div className="image-placeholder">
                  {activeCategory === 'houses' && '🏠'}
                  {activeCategory === 'engineers' && '👷'}
                  {activeCategory === 'architects' && '📐'}
                  {activeCategory === 'materials' && '🧱'}
                </div>
              </div>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p>{item.price || item.experience || item.projects}</p>
                <p>{item.location || item.specialization}</p>
                {item.discount && <span className="discount">{item.discount}</span>}
                {item.rating && <span className="rating">⭐ {item.rating}</span>}
                <button className="view-details">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="footer-nav">
        <button>Home</button>
        <button>Explore</button>
        <button>Account</button>
        <button>Cart</button>
      </footer>
    </div>
  );
}

export default App;
