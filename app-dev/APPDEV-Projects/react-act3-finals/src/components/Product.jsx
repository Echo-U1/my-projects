import React from 'react';
import { Link } from 'react-router-dom';
const ProductOverview = () => {
  return (
   <>
    <div>
      <h1>Welcome to the KB-X1000 Documentation</h1>
      <nav>
        <ul>
        <li><Link to="/">Home</Link></li>
          <li><Link to="/product-overview">Product Overview</Link></li>
          <li><Link to="/specifications">Specifications</Link></li>
          <li><Link to="/in-the-box">In the Box</Link></li>
          <li><Link to="/key-features">Key Features</Link></li>
          <li><Link to="/setup-instructions">Setup Instructions</Link></li>
          <li><Link to="/troubleshooting">Troubleshooting</Link></li>
          <li><Link to="/maintenance-care">Maintenance & Care</Link></li>
          <li><Link to="/warranty-support">Warranty & Support</Link></li>
        </ul>
      </nav>
    </div>
    <div>
      <h2>Product Overview</h2>
      <p>The KB-X1000 is a high-performance mechanical keyboard designed for gamers, professionals, and everyday users who demand precision and comfort...</p>
      <p>Features: Customizable RGB backlighting, mechanical switches, programmable keys, and more!</p>
      <img className='float3' src="https://assets.razerzone.com/press/blackwidow/razer-blackwidow-chroma-v2.png" alt="" />
    </div>
  

   </>
  );
};

export default ProductOverview;
