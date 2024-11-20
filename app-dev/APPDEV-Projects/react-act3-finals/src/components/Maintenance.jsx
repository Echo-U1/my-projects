import React from 'react';
import { Link } from 'react-router-dom';
const MaintenanceCare = () => {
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
      <h2>Maintenance & Care</h2>
      <h3>Cleaning</h3>
      <p>Disconnect the keyboard from the computer...</p>
      <h3>Storage</h3>
      <p>Store the keyboard in a cool, dry place...</p>
    </div>
    </>
    
  );
};

export default MaintenanceCare;
